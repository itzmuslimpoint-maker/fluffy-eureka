import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/ai/generate-script
 * Uses OpenAI to generate or improve call scripts
 * Can generate entire scripts or improve individual sections
 */
export async function POST(request: NextRequest) {
  try {
    const { prompt, existingScript, nodeType, targetIndustry, tone } = await request.json()

    const openaiKey = process.env.OPENAI_API_KEY
    if (!openaiKey) {
      return NextResponse.json({ error: 'OPENAI_API_KEY not configured' }, { status: 500 })
    }

    const OpenAI = require('openai')
    const openai = new OpenAI({ apiKey: openaiKey })

    const systemPrompt = `You are an expert cold calling script writer with 20 years of experience in B2B sales.

Your scripts are:
- Natural and conversational (not robotic)
- Focused on the prospect's pain points
- Include smart variable placeholders like {{lead_name}}, {{company}}, {{pain_area}}
- Follow proven sales frameworks (SPIN, Challenger, etc.)
- Include branching logic for different responses
- Optimized for AI voice delivery (short sentences, clear language)

${existingScript ? `EXISTING SCRIPT CONTEXT:\n${JSON.stringify(existingScript, null, 2)}` : ''}
${nodeType ? `SECTION TYPE: ${nodeType}` : ''}
${targetIndustry ? `TARGET INDUSTRY: ${targetIndustry}` : ''}
${tone ? `TONE: ${tone}` : 'TONE: Professional yet friendly'}`

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt },
      ],
      max_tokens: 500,
      temperature: 0.9,
    })

    const content = response.choices[0]?.message?.content || ''

    return NextResponse.json({
      content,
      tokensUsed: response.usage?.total_tokens || 0,
    })
  } catch (error: any) {
    console.error('Script generation error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
