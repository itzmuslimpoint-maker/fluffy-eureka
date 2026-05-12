import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/ai/speech-to-text
 * Transcribes audio using Deepgram API
 * Used for:
 * - Real-time call transcription
 * - Post-call processing
 * - Voicemail transcription
 * 
 * For real-time streaming, use the WebSocket endpoint at /api/calls/stream
 * This endpoint handles batch/file transcription
 */
export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get('content-type') || ''
    let audioBuffer: ArrayBuffer

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData()
      const file = formData.get('audio') as File
      if (!file) {
        return NextResponse.json({ error: 'No audio file provided' }, { status: 400 })
      }
      audioBuffer = await file.arrayBuffer()
    } else {
      audioBuffer = await request.arrayBuffer()
    }

    const deepgramKey = process.env.DEEPGRAM_API_KEY
    const openaiKey = process.env.OPENAI_API_KEY

    // Try Deepgram first (optimized for real-time, lower latency)
    if (deepgramKey) {
      const response = await fetch(
        'https://api.deepgram.com/v1/listen?model=nova-2&smart_format=true&detect_language=true&diarize=true&punctuate=true&utterances=true',
        {
          method: 'POST',
          headers: {
            'Authorization': `Token ${deepgramKey}`,
            'Content-Type': 'audio/wav',
          },
          body: audioBuffer,
        }
      )

      if (response.ok) {
        const data = await response.json()
        const transcript = data.results?.channels?.[0]?.alternatives?.[0]?.transcript || ''
        const confidence = data.results?.channels?.[0]?.alternatives?.[0]?.confidence || 0
        const words = data.results?.channels?.[0]?.alternatives?.[0]?.words || []
        
        return NextResponse.json({
          transcript,
          confidence,
          words,
          language: data.results?.channels?.[0]?.detected_language || 'en',
          provider: 'deepgram',
        })
      }
    }

    // Fallback to OpenAI Whisper
    if (openaiKey) {
      const OpenAI = require('openai')
      const openai = new OpenAI({ apiKey: openaiKey })

      // Convert buffer to File for OpenAI API
      const file = new File([audioBuffer], 'audio.wav', { type: 'audio/wav' })
      
      const response = await openai.audio.transcriptions.create({
        model: 'whisper-1',
        file,
        response_format: 'verbose_json',
        timestamp_granularities: ['word'],
      })

      return NextResponse.json({
        transcript: response.text,
        confidence: 0.95, // Whisper doesn't provide confidence
        words: response.words || [],
        language: response.language || 'en',
        provider: 'openai_whisper',
      })
    }

    return NextResponse.json({ error: 'No STT provider configured. Set DEEPGRAM_API_KEY or OPENAI_API_KEY' }, { status: 500 })
  } catch (error: any) {
    console.error('STT error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
