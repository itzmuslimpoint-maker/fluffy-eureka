import { NextRequest, NextResponse } from 'next/server'

/**
 * Lead Management API
 * GET /api/leads - List leads with filtering
 * POST /api/leads - Add a new lead
 */

// In-memory store (replace with database in production)
let leads = [
  { id: '1', name: 'Sarah Mitchell', company: 'TechCorp Inc', title: 'VP of Sales', phone: '+1-555-0101', email: 'sarah@techcorp.com', status: 'converted', score: 92, notes: 'Very interested in enterprise plan', createdAt: new Date().toISOString() },
  { id: '2', name: 'James Rodriguez', company: 'CloudBase', title: 'CTO', phone: '+1-555-0102', email: 'james@cloudbase.io', status: 'interested', score: 78, notes: 'Wants a demo next week', createdAt: new Date().toISOString() },
  { id: '3', name: 'Emily Chen', company: 'DataFlow', title: 'Head of Ops', phone: '+1-555-0103', email: 'emily@dataflow.co', status: 'contacted', score: 45, notes: 'Left voicemail', createdAt: new Date().toISOString() },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')
  const search = searchParams.get('search')
  const limit = parseInt(searchParams.get('limit') || '50')
  const offset = parseInt(searchParams.get('offset') || '0')

  let filtered = [...leads]
  
  if (status && status !== 'all') {
    filtered = filtered.filter(l => l.status === status)
  }
  
  if (search) {
    const s = search.toLowerCase()
    filtered = filtered.filter(l => 
      l.name.toLowerCase().includes(s) || 
      l.company.toLowerCase().includes(s) ||
      l.email.toLowerCase().includes(s)
    )
  }

  return NextResponse.json({
    leads: filtered.slice(offset, offset + limit),
    total: filtered.length,
    limit,
    offset,
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, company, title, phone, email, notes } = body

    if (!name || !phone) {
      return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 })
    }

    const newLead = {
      id: Date.now().toString(),
      name,
      company: company || '',
      title: title || '',
      phone,
      email: email || '',
      status: 'new',
      score: 50, // Default score, will be updated by AI enrichment
      notes: notes || '',
      createdAt: new Date().toISOString(),
    }

    leads.push(newLead)
    return NextResponse.json({ lead: newLead }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
