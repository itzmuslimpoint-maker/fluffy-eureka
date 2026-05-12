import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/ai/conversation
 * Core AI conversation engine using OpenAI GPT-4
 * Takes transcript context and generates the next AI response
 * 
 * This is the brain of the cold calling AI:
 * - Maintains conversation context
 * - Follows the assigned script dynamically
 * - Handles objections intelligently
 * - Detects sentiment and adjusts approach
 * - Knows when to close or gracefully end call
 */
export async function POST(request: NextRequest) {
  try {
    const { 
      transcript, 
      script, 
      leadInfo, 
      campaignContext,
      currentPhase,
      sentiment 
    } = await request.json()

    const openaiKey = process.env.OPENAI_API_KEY
    if (!openaiKey) {
      return NextResponse.json({ error: 'OPENAI_API_KEY not configured' }, { status: 500 })
    }

    const OpenAI = require('openai')
    const openai = new OpenAI({ apiKey: openaiKey })

    const systemPrompt = `You are an expert AI sales agent making a cold call. Your goal is to have a natural, persuasive conversation.

PERSONA & RULES:
- Speak naturally, like a real human sales rep
- Never reveal you are an AI unless directly asked
- Keep responses concise (1-3 sentences max)
- Listen actively and respond to what the prospect says
- Handle objections gracefully with empathy first, then value
- Know when to push and when to back off
- Always aim for a next step (meeting, trial, callback)

LEAD INFORMATION:
${leadInfo ? JSON.stringify(leadInfo, null, 2) : 'No lead data available'}

CAMPAIGN CONTEXT:
${campaignContext || 'General outreach campaign'}

CURRENT SCRIPT PHASE: ${currentPhase || 'opening'}

SCRIPT GUIDANCE:
${script || 'Use a standard cold calling approach: introduce yourself, ask discovery questions, present value, handle objections, and close.'}

CONVERSATION SENTIMENT: ${sentiment || 'neutral'} (adjust your tone accordingly)

IMPORTANT:
- If sentiment is very negative, offer to end the call politely
- If prospect seems busy, offer to call back at a better time
- If prospect is interested, move toward booking a meeting
- NEVER be pushy or aggressive
- Respond ONLY with what the AI should say next (no stage directions or annotations)`

    const messages = [
      { role: 'system', content: systemPrompt },
      ...(transcript || []).map((t: any) => ({
        role: t.speaker === 'ai' ? 'assistant' : 'user',
        content: t.text,
      })),
    ]

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages,
      max_tokens: 150,
      temperature: 0.8,
      presence_penalty: 0.3,
      frequency_penalty: 0.3,
    })

    const aiResponse = response.choices[0]?.message?.content || ''
    
    // Also analyze sentiment of the conversation
    const sentimentAnalysis = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: 'Analyze the sentiment of this sales conversation. Return a JSON object with: { "score": 0-100, "phase": "opening|discovery|pitch|objection|closing", "shouldTransfer": boolean, "nextAction": "string" }' },
        { role: 'user', content: JSON.stringify(transcript) },
      ],
      max_tokens: 100,
      response_format: { type: 'json_object' },
    })

    let sentimentData = { score: 50, phase: currentPhase, shouldTransfer: false, nextAction: 'continue' }
    try {
      sentimentData = JSON.parse(sentimentAnalysis.choices[0]?.message?.content || '{}')
    } catch {}

    return NextResponse.json({
      response: aiResponse,
      sentiment: sentimentData,
      tokensUsed: response.usage?.total_tokens || 0,
    })
  } catch (error: any) {
    console.error('AI conversation error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
