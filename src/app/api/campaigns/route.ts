import { NextRequest, NextResponse } from 'next/server'

/**
 * Campaign Management API
 * GET /api/campaigns - List all campaigns
 * POST /api/campaigns - Create a new campaign
 */

// In-memory store (replace with database in production)
let campaigns = [
  {
    id: '1', name: 'SaaS Outreach Q1', status: 'active',
    totalLeads: 2400, called: 1284, converted: 407, conversionRate: 31.7,
    script: 'saas_pitch_v3', voiceId: 'emma_professional', 
    schedule: 'Mon-Fri 9am-5pm EST', maxConcurrent: 5,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2', name: 'Enterprise Pipeline', status: 'active',
    totalLeads: 850, called: 423, converted: 98, conversionRate: 23.2,
    script: 'enterprise_discovery', voiceId: 'alex_confident',
    schedule: 'Mon-Fri 10am-4pm EST', maxConcurrent: 3,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3', name: 'Startup Blitz', status: 'active',
    totalLeads: 3200, called: 1876, converted: 562, conversionRate: 30.0,
    script: 'startup_value_prop', voiceId: 'maya_energetic',
    schedule: '24/7 Auto-dial', maxConcurrent: 10,
    createdAt: new Date().toISOString(),
  },
]

export async function GET() {
  return NextResponse.json({ campaigns })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, script, voiceId, schedule, maxConcurrent } = body

    if (!name) {
      return NextResponse.json({ error: 'Campaign name is required' }, { status: 400 })
    }

    const newCampaign = {
      id: Date.now().toString(),
      name,
      status: 'draft' as const,
      totalLeads: 0,
      called: 0,
      converted: 0,
      conversionRate: 0,
      script: script || 'default',
      voiceId: voiceId || 'emma_professional',
      schedule: schedule || 'business_hours',
      maxConcurrent: maxConcurrent || 5,
      createdAt: new Date().toISOString(),
    }

    campaigns.push(newCampaign)
    return NextResponse.json({ campaign: newCampaign }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
