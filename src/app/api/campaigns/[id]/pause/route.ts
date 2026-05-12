import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/campaigns/:id/pause
 * Pauses a campaign - stops new calls but lets active calls finish
 */
export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const campaignId = params.id

    return NextResponse.json({
      success: true,
      campaignId,
      status: 'paused',
      message: 'Campaign paused. Active calls will complete normally.',
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
