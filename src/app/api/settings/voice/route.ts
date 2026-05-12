import { NextRequest, NextResponse } from 'next/server'

/**
 * Voice & AI Settings API
 * GET /api/settings/voice - Get current settings
 * POST /api/settings/voice - Update settings
 */

let voiceSettings = {
  voiceId: 'emma_professional',
  speed: 1.0,
  pitch: 0,
  stability: 0.75,
  clarity: 0.8,
  style: 0.5,
  maxCallDuration: 300,
  silenceTimeout: 5,
  interruptionHandling: 'polite',
  sentimentThreshold: 30,
  autoScheduleFollowup: true,
  recordCalls: true,
  transcribeRealtime: true,
  callerId: '+1-555-0100',
  twilioRegion: 'us1',
}

export async function GET() {
  return NextResponse.json({ settings: voiceSettings })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    voiceSettings = { ...voiceSettings, ...body }
    return NextResponse.json({ success: true, settings: voiceSettings })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
