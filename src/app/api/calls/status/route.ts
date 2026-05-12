import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/calls/status
 * Webhook endpoint for Twilio call status updates
 * Updates call status in database and triggers follow-up actions
 */
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    
    const callSid = formData.get('CallSid') as string
    const callStatus = formData.get('CallStatus') as string
    const duration = formData.get('CallDuration') as string
    const to = formData.get('To') as string
    const from = formData.get('From') as string

    console.log(`[Call Status] SID: ${callSid}, Status: ${callStatus}, Duration: ${duration}s`)

    // TODO: Update call record in database
    // await db.calls.update({ callSid }, { status: callStatus, duration: parseInt(duration) })

    // Handle completed calls
    if (callStatus === 'completed') {
      // Trigger post-call processing:
      // 1. Generate call summary using OpenAI
      // 2. Update lead status
      // 3. Schedule follow-up if needed
      // 4. Calculate sentiment score
      
      // Example: Generate call summary
      // const summary = await generateCallSummary(callSid)
      // await db.calls.update({ callSid }, { summary })
    }

    // Handle failed calls
    if (callStatus === 'failed' || callStatus === 'no-answer' || callStatus === 'busy') {
      // Schedule retry or move to next lead
      // await scheduleRetry(callSid, callStatus)
    }

    return NextResponse.json({ received: true })
  } catch (error: any) {
    console.error('Status webhook error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
