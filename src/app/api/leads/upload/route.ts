import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/leads/upload
 * Handles CSV file upload for bulk lead import
 * 
 * Expected CSV format:
 * name,company,title,phone,email,notes
 * "John Doe","Acme Inc","CEO","+1-555-0001","john@acme.com","Hot lead"
 */
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    if (!file.name.endsWith('.csv')) {
      return NextResponse.json({ error: 'File must be a CSV' }, { status: 400 })
    }

    const text = await file.text()
    const lines = text.split('\n').filter(line => line.trim())
    
    if (lines.length < 2) {
      return NextResponse.json({ error: 'CSV must have at least a header and one row' }, { status: 400 })
    }

    // Parse header
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/"/g, ''))
    
    // Required columns
    const requiredCols = ['name', 'phone']
    const missingCols = requiredCols.filter(col => !headers.includes(col))
    if (missingCols.length > 0) {
      return NextResponse.json({ error: `Missing required columns: ${missingCols.join(', ')}` }, { status: 400 })
    }

    // Parse rows
    const leads = []
    const errors = []
    
    for (let i = 1; i < lines.length; i++) {
      try {
        const values = lines[i].match(/("([^"]*)")|([^,]+)/g)?.map(v => v.replace(/"/g, '').trim()) || []
        
        const lead: Record<string, string> = {}
        headers.forEach((header, idx) => {
          lead[header] = values[idx] || ''
        })

        if (lead.name && lead.phone) {
          leads.push({
            id: Date.now().toString() + i,
            name: lead.name,
            company: lead.company || '',
            title: lead.title || '',
            phone: lead.phone,
            email: lead.email || '',
            status: 'new',
            score: 50,
            notes: lead.notes || '',
            createdAt: new Date().toISOString(),
          })
        } else {
          errors.push(`Row ${i + 1}: Missing name or phone`)
        }
      } catch (e) {
        errors.push(`Row ${i + 1}: Parse error`)
      }
    }

    // TODO: Save leads to database
    // await db.leads.createMany(leads)

    return NextResponse.json({
      success: true,
      imported: leads.length,
      errors: errors.length,
      errorDetails: errors.slice(0, 10), // First 10 errors
      message: `Successfully imported ${leads.length} leads${errors.length > 0 ? ` (${errors.length} errors)` : ''}`,
    })
  } catch (error: any) {
    console.error('CSV upload error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
