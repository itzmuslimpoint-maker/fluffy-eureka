import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/calls/:id/transfer
 * Transfers an active AI call to a human agent
 */
export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const callId = params.id
    const { transferTo } = await request.json().catch(() => ({ transferTo: process.env.TRANSFER_PHONE_NUMBER }))
    
    const accountSid = process.env.TWILIO_ACCOUNT_SID
    const authToken = process.env.TWILIO_AUTH_TOKEN
    
    if (!accountSid || !authToken) {
      return NextResponse.json({ error: 'Twilio not configured' }, { status: 500 })
    }

    const twilio = require('twilio')(accountSid, authToken)
    
    // Update the call with transfer TwiML
    await twilio.calls(callId).update({
      twiml: `
        <Response>
          <Say voice="alice">I'm transferring you to a team member who can help further. One moment please.</Say>
          <Dial>${transferTo || '+1-555-0000'}</Dial>
        </Response>
      `
    })
    
    return NextResponse.json({ success: true, callId, transferredTo: transferTo })
  } catch (error: any) {
    console.error('Transfer failed:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
