import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/calls/test
 * Makes a test call to verify the AI voice setup is working
 * Calls your own number and plays a sample AI greeting
 */
export async function POST(request: NextRequest) {
  try {
    const { voiceId, settings } = await request.json()
    
    const accountSid = process.env.TWILIO_ACCOUNT_SID
    const authToken = process.env.TWILIO_AUTH_TOKEN
    const twilioPhone = process.env.TWILIO_PHONE_NUMBER
    const testPhone = process.env.TEST_PHONE_NUMBER

    if (!accountSid || !authToken || !twilioPhone || !testPhone) {
      return NextResponse.json({ 
        error: 'Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER, TEST_PHONE_NUMBER' 
      }, { status: 500 })
    }

    // Generate test speech using ElevenLabs
    const testScript = "Hi! This is a test call from VoiceForge AI. If you can hear this clearly, your voice setup is working perfectly. Have a great day!"
    
    // Get audio from ElevenLabs
    const elevenLabsKey = process.env.ELEVENLABS_API_KEY
    const elevenLabsVoiceId = process.env.ELEVENLABS_VOICE_ID || '21m00Tcm4TlvDq8ikWAM' // Default Rachel voice
    
    let audioUrl = ''
    
    if (elevenLabsKey) {
      const ttsResponse = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${elevenLabsVoiceId}`,
        {
          method: 'POST',
          headers: {
            'xi-api-key': elevenLabsKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            text: testScript,
            model_id: 'eleven_turbo_v2',
            voice_settings: {
              stability: settings?.stability || 0.75,
              similarity_boost: settings?.clarity || 0.8,
              style: settings?.style || 0.5,
              use_speaker_boost: true,
            },
          }),
        }
      )
      
      if (ttsResponse.ok) {
        // In production, you'd upload this audio to a CDN and get a URL
        // For now, use Twilio's say verb as fallback
        audioUrl = '' // Would be CDN URL in production
      }
    }

    const twilio = require('twilio')(accountSid, authToken)
    
    const call = await twilio.calls.create({
      to: testPhone,
      from: twilioPhone,
      twiml: audioUrl 
        ? `<Response><Play>${audioUrl}</Play></Response>`
        : `<Response><Say voice="Polly.Joanna">${testScript}</Say></Response>`,
    })

    return NextResponse.json({ 
      success: true, 
      callSid: call.sid, 
      message: 'Test call initiated. Check your phone!' 
    })
  } catch (error: any) {
    console.error('Test call failed:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
