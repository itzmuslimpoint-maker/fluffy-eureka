import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/calls/initiate
 * Initiates an AI cold call using Twilio + OpenAI + ElevenLabs
 * 
 * Flow:
 * 1. Twilio makes outbound call to lead's phone
 * 2. When connected, streams audio to our WebSocket handler
 * 3. Deepgram transcribes lead's speech in real-time
 * 4. OpenAI generates AI response based on script + context
 * 5. ElevenLabs converts AI response to speech
 * 6. Audio streamed back to Twilio and played to lead
 */
export async function POST(request: NextRequest) {
  try {
    const { leadId, campaignId, phone, voiceId, scriptId } = await request.json()

    // Validate required fields
    if (!phone || !campaignId) {
      return NextResponse.json({ error: 'Missing required fields: phone, campaignId' }, { status: 400 })
    }

    // Initialize Twilio client
    const accountSid = process.env.TWILIO_ACCOUNT_SID
    const authToken = process.env.TWILIO_AUTH_TOKEN
    const twilioPhone = process.env.TWILIO_PHONE_NUMBER

    if (!accountSid || !authToken || !twilioPhone) {
      return NextResponse.json({ error: 'Twilio not configured. Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER' }, { status: 500 })
    }

    const twilio = require('twilio')(accountSid, authToken)
    
    // Create the TwiML for the call with media streaming
    const websocketUrl = `wss://${request.headers.get('host')}/api/calls/stream`
    
    const call = await twilio.calls.create({
      to: phone,
      from: twilioPhone,
      twiml: `
        <Response>
          <Connect>
            <Stream url="${websocketUrl}">
              <Parameter name="leadId" value="${leadId}" />
              <Parameter name="campaignId" value="${campaignId}" />
              <Parameter name="voiceId" value="${voiceId || 'emma_professional'}" />
              <Parameter name="scriptId" value="${scriptId || 'default'}" />
            </Stream>
          </Connect>
        </Response>
      `,
      statusCallback: `https://${request.headers.get('host')}/api/calls/status`,
      statusCallbackEvent: ['initiated', 'ringing', 'answered', 'completed'],
    })

    return NextResponse.json({
      success: true,
      callSid: call.sid,
      status: call.status,
      leadId,
      campaignId,
    })
  } catch (error: any) {
    console.error('Call initiation failed:', error)
    return NextResponse.json({ error: error.message || 'Failed to initiate call' }, { status: 500 })
  }
}
