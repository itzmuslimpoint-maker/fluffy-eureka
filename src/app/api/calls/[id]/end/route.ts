import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/calls/:id/end
 * Ends an active call via Twilio
 */
export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const callId = params.id
    
    const accountSid = process.env.TWILIO_ACCOUNT_SID
    const authToken = process.env.TWILIO_AUTH_TOKEN
    
    if (!accountSid || !authToken) {
      return NextResponse.json({ error: 'Twilio not configured' }, { status: 500 })
    }

    const twilio = require('twilio')(accountSid, authToken)
    
    // End the call
    await twilio.calls(callId).update({ status: 'completed' })
    
    return NextResponse.json({ success: true, callId, status: 'ended' })
  } catch (error: any) {
    console.error('End call failed:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
