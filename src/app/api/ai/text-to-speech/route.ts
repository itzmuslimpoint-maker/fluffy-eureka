import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/ai/text-to-speech
 * Converts text to speech using ElevenLabs API
 * Returns audio buffer that can be streamed to Twilio
 * 
 * Supports:
 * - Multiple voice profiles
 * - Adjustable speed, stability, clarity
 * - Streaming for low-latency responses
 * - Fallback to OpenAI TTS if ElevenLabs is unavailable
 */
export async function POST(request: NextRequest) {
  try {
    const { text, voiceId, settings } = await request.json()

    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 })
    }

    const elevenLabsKey = process.env.ELEVENLABS_API_KEY
    const openaiKey = process.env.OPENAI_API_KEY

    // Voice ID mapping
    const voiceMap: Record<string, string> = {
      'emma_professional': process.env.ELEVENLABS_VOICE_EMMA || '21m00Tcm4TlvDq8ikWAM',
      'alex_confident': process.env.ELEVENLABS_VOICE_ALEX || 'ErXwobaYiN019PkySvjV',
      'maya_energetic': process.env.ELEVENLABS_VOICE_MAYA || 'MF3mGyEYCl7XYWbV9V6O',
      'sam_calm': process.env.ELEVENLABS_VOICE_SAM || 'yoZ06aMxZJJ28mfd3POQ',
    }

    const selectedVoiceId = voiceMap[voiceId || 'emma_professional'] || voiceMap['emma_professional']

    // Try ElevenLabs first (higher quality, more natural)
    if (elevenLabsKey) {
      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${selectedVoiceId}/stream`,
        {
          method: 'POST',
          headers: {
            'xi-api-key': elevenLabsKey,
            'Content-Type': 'application/json',
            'Accept': 'audio/mpeg',
          },
          body: JSON.stringify({
            text,
            model_id: 'eleven_turbo_v2', // Low latency model
            voice_settings: {
              stability: settings?.stability || 0.75,
              similarity_boost: settings?.clarity || 0.8,
              style: settings?.style || 0.5,
              use_speaker_boost: true,
            },
            // Optimize for telephony
            output_format: 'mp3_44100_128',
          }),
        }
      )

      if (response.ok) {
        const audioBuffer = await response.arrayBuffer()
        return new NextResponse(audioBuffer, {
          headers: {
            'Content-Type': 'audio/mpeg',
            'Content-Length': audioBuffer.byteLength.toString(),
          },
        })
      }
    }

    // Fallback to OpenAI TTS
    if (openaiKey) {
      const OpenAI = require('openai')
      const openai = new OpenAI({ apiKey: openaiKey })

      const openaiVoiceMap: Record<string, string> = {
        'emma_professional': 'nova',
        'alex_confident': 'onyx',
        'maya_energetic': 'shimmer',
        'sam_calm': 'echo',
      }

      const response = await openai.audio.speech.create({
        model: 'tts-1',
        voice: openaiVoiceMap[voiceId || 'emma_professional'] || 'nova',
        input: text,
        speed: settings?.speed || 1.0,
      })

      const audioBuffer = await response.arrayBuffer()
      return new NextResponse(audioBuffer, {
        headers: {
          'Content-Type': 'audio/mpeg',
          'Content-Length': audioBuffer.byteLength.toString(),
        },
      })
    }

    return NextResponse.json({ error: 'No TTS provider configured. Set ELEVENLABS_API_KEY or OPENAI_API_KEY' }, { status: 500 })
  } catch (error: any) {
    console.error('TTS error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
