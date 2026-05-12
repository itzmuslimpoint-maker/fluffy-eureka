/**
 * VoiceForge AI - WebSocket Server for Real-Time Call Processing
 * 
 * Deploy this separately on Railway, Fly.io, or Render
 * This handles the real-time audio streaming between Twilio, Deepgram, OpenAI, and ElevenLabs
 * 
 * DEPLOYMENT:
 * 1. Deploy this as a standalone Node.js service
 * 2. Set the WebSocket URL in your Vercel app's NEXT_PUBLIC_WS_URL
 * 3. Configure Twilio to stream to this WebSocket URL
 * 
 * npm install ws openai @deepgram/sdk
 * npx ts-node index.ts
 */

import WebSocket, { WebSocketServer } from 'ws'

const PORT = parseInt(process.env.PORT || '8080')
const wss = new WebSocketServer({ port: PORT })

console.log(`🎙️ VoiceForge WebSocket Server running on port ${PORT}`)

interface CallSession {
  callSid: string
  leadId: string
  campaignId: string
  voiceId: string
  scriptId: string
  transcript: { speaker: string; text: string; timestamp: number }[]
  deepgramWs?: WebSocket
  isProcessing: boolean
}

const activeSessions = new Map<string, CallSession>()

wss.on('connection', (ws: WebSocket) => {
  let session: CallSession | null = null

  ws.on('message', async (data: Buffer) => {
    const message = JSON.parse(data.toString())

    switch (message.event) {
      case 'connected':
        console.log(`[Stream] New connection`)
        break

      case 'start':
        // Initialize call session
        const streamSid = message.start.streamSid
        const params = message.start.customParameters || {}
        
        session = {
          callSid: message.start.callSid,
          leadId: params.leadId || '',
          campaignId: params.campaignId || '',
          voiceId: params.voiceId || 'emma_professional',
          scriptId: params.scriptId || 'default',
          transcript: [],
          isProcessing: false,
        }
        
        activeSessions.set(streamSid, session)
        console.log(`[Call Start] Lead: ${session.leadId}, Campaign: ${session.campaignId}`)
        
        // Connect to Deepgram for real-time transcription
        await connectDeepgram(session, ws, streamSid)
        
        // Send initial greeting
        await generateAndStreamResponse(session, ws, streamSid, 'CALL_START')
        break

      case 'media':
        // Forward audio to Deepgram for transcription
        if (session?.deepgramWs?.readyState === WebSocket.OPEN) {
          const audio = Buffer.from(message.media.payload, 'base64')
          session.deepgramWs.send(audio)
        }
        break

      case 'stop':
        console.log(`[Call End] ${session?.callSid}`)
        if (session?.deepgramWs) {
          session.deepgramWs.close()
        }
        // Process call completion
        await processCallCompletion(session)
        break
    }
  })

  ws.on('close', () => {
    if (session?.deepgramWs) {
      session.deepgramWs.close()
    }
  })
})

async function connectDeepgram(session: CallSession, twilioWs: WebSocket, streamSid: string) {
  const deepgramKey = process.env.DEEPGRAM_API_KEY
  if (!deepgramKey) {
    console.error('DEEPGRAM_API_KEY not set')
    return
  }

  const dgWs = new WebSocket(
    'wss://api.deepgram.com/v1/listen?model=nova-2&punctuate=true&interim_results=true&endpointing=300&utterance_end_ms=1000',
    { headers: { Authorization: `Token ${deepgramKey}` } }
  )

  dgWs.on('open', () => {
    console.log('[Deepgram] Connected')
    session.deepgramWs = dgWs
  })

  dgWs.on('message', async (data: Buffer) => {
    const result = JSON.parse(data.toString())
    
    if (result.type === 'Results' && result.is_final) {
      const transcript = result.channel?.alternatives?.[0]?.transcript
      
      if (transcript && transcript.trim()) {
        console.log(`[Lead]: ${transcript}`)
        
        // Add to conversation history
        session.transcript.push({
          speaker: 'lead',
          text: transcript,
          timestamp: Date.now(),
        })

        // Generate AI response (with debouncing to avoid interrupting)
        if (!session.isProcessing) {
          await generateAndStreamResponse(session, twilioWs, streamSid, transcript)
        }
      }
    }
  })

  dgWs.on('error', (err) => console.error('[Deepgram Error]', err))
}

async function generateAndStreamResponse(
  session: CallSession, 
  twilioWs: WebSocket, 
  streamSid: string,
  trigger: string
) {
  session.isProcessing = true

  try {
    // 1. Get AI response from OpenAI
    const openaiKey = process.env.OPENAI_API_KEY
    if (!openaiKey) return

    const OpenAI = require('openai')
    const openai = new OpenAI({ apiKey: openaiKey })

    const isCallStart = trigger === 'CALL_START'
    
    const systemPrompt = `You are an AI sales agent on a live cold call. Keep responses natural, concise (1-2 sentences), and human-like.
Campaign: ${session.campaignId}
Voice personality: ${session.voiceId}
${isCallStart ? 'Generate an opening greeting for the lead.' : 'Respond naturally to what the lead just said.'}
Only output what the AI should SAY. No annotations.`

    const messages = [
      { role: 'system', content: systemPrompt },
      ...session.transcript.map(t => ({
        role: t.speaker === 'ai' ? 'assistant' as const : 'user' as const,
        content: t.text,
      })),
    ]

    if (!isCallStart && trigger) {
      messages.push({ role: 'user', content: trigger })
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages,
      max_tokens: 100,
      temperature: 0.8,
    })

    const aiText = response.choices[0]?.message?.content || ''
    console.log(`[AI]: ${aiText}`)

    session.transcript.push({
      speaker: 'ai',
      text: aiText,
      timestamp: Date.now(),
    })

    // 2. Convert to speech using ElevenLabs
    const elevenLabsKey = process.env.ELEVENLABS_API_KEY
    const voiceMap: Record<string, string> = {
      'emma_professional': process.env.ELEVENLABS_VOICE_EMMA || '21m00Tcm4TlvDq8ikWAM',
      'alex_confident': process.env.ELEVENLABS_VOICE_ALEX || 'ErXwobaYiN019PkySvjV',
      'maya_energetic': process.env.ELEVENLABS_VOICE_MAYA || 'MF3mGyEYCl7XYWbV9V6O',
      'sam_calm': process.env.ELEVENLABS_VOICE_SAM || 'yoZ06aMxZJJ28mfd3POQ',
    }

    const voiceId = voiceMap[session.voiceId] || voiceMap['emma_professional']

    if (elevenLabsKey) {
      const ttsResponse = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/stream`,
        {
          method: 'POST',
          headers: {
            'xi-api-key': elevenLabsKey,
            'Content-Type': 'application/json',
            'Accept': 'audio/mpeg',
          },
          body: JSON.stringify({
            text: aiText,
            model_id: 'eleven_turbo_v2',
            voice_settings: { stability: 0.75, similarity_boost: 0.8, style: 0.5 },
            output_format: 'ulaw_8000', // Twilio-compatible format
          }),
        }
      )

      if (ttsResponse.ok && ttsResponse.body) {
        // Stream audio chunks to Twilio
        const reader = ttsResponse.body.getReader()
        
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          
          // Send audio to Twilio as base64
          const payload = Buffer.from(value).toString('base64')
          twilioWs.send(JSON.stringify({
            event: 'media',
            streamSid,
            media: { payload },
          }))
        }
      }
    }
  } catch (error) {
    console.error('[AI Response Error]', error)
  }

  session.isProcessing = false
}

async function processCallCompletion(session: CallSession | null) {
  if (!session) return

  // Post-call processing:
  // 1. Save full transcript
  // 2. Generate call summary
  // 3. Score the call
  // 4. Update lead status
  // 5. Schedule follow-up if needed

  const openaiKey = process.env.OPENAI_API_KEY
  if (!openaiKey || session.transcript.length === 0) return

  try {
    const OpenAI = require('openai')
    const openai = new OpenAI({ apiKey: openaiKey })

    const summary = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: 'Summarize this sales call. Return JSON: { "outcome": "converted|interested|not_interested|voicemail|no_answer", "summary": "string", "nextStep": "string", "sentiment": 0-100, "keyTopics": ["string"] }' },
        { role: 'user', content: JSON.stringify(session.transcript) },
      ],
      response_format: { type: 'json_object' },
    })

    const result = JSON.parse(summary.choices[0]?.message?.content || '{}')
    console.log(`[Call Summary] Outcome: ${result.outcome}, Sentiment: ${result.sentiment}`)
    
    // TODO: Save to database
    // await db.calls.create({ ...session, summary: result })
  } catch (error) {
    console.error('[Post-call processing error]', error)
  }
}
