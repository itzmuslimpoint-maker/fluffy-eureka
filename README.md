# VoiceForge AI — Cold Calling Intelligence Platform

AI-powered cold calling platform that makes real outbound calls, handles conversations with GPT-4, and converts leads automatically.

## Tech Stack

| Component | Technology | Purpose |
|-----------|-----------|---------|
| Frontend | Next.js 14 + Tailwind CSS | Dashboard & Management UI |
| Conversation AI | OpenAI GPT-4 Turbo | Dynamic conversation handling |
| Voice Synthesis | ElevenLabs | Natural AI voice generation |
| Speech-to-Text | Deepgram Nova-2 | Real-time transcription |
| Telephony | Twilio | Outbound calling & streaming |
| Hosting | Vercel | Frontend & API routes |
| WebSocket | Railway/Fly.io | Real-time audio processing |

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CALL FLOW                                │
│                                                                 │
│  1. Campaign triggers call → Twilio dials lead's phone          │
│  2. Lead answers → Twilio streams audio to WebSocket server     │
│  3. Deepgram transcribes lead's speech in real-time            │
│  4. GPT-4 generates contextual AI response                     │
│  5. ElevenLabs converts response to natural speech             │
│  6. Audio streams back through Twilio to the lead              │
│  7. Loop continues until call ends or transfer requested       │
│  8. Post-call: summary, scoring, CRM update, follow-up        │
└─────────────────────────────────────────────────────────────────┘
```

## Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/your-repo/voiceforge-ai.git
cd voiceforge-ai
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env.local
```

Fill in your API keys:
- **Twilio**: Get Account SID, Auth Token, and a phone number from [console.twilio.com](https://console.twilio.com)
- **OpenAI**: Get an API key from [platform.openai.com](https://platform.openai.com/api-keys)
- **ElevenLabs**: Get an API key from [elevenlabs.io](https://elevenlabs.io/settings/api)
- **Deepgram**: Get an API key from [console.deepgram.com](https://console.deepgram.com)

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Deploy to Vercel

```bash
npx vercel deploy
```

Add all environment variables in Vercel Dashboard → Settings → Environment Variables.

### 5. Deploy WebSocket Server (Required for real calls)

```bash
cd websocket-server
# Deploy to Railway, Fly.io, or Render
# Set NEXT_PUBLIC_WS_URL in Vercel to point to this server
```

## Features

### Dashboard
- Real-time call monitoring with live transcripts
- Conversion analytics and AI performance metrics
- Campaign management with progress tracking

### AI Calling Engine
- Natural GPT-4 powered conversations
- Dynamic script following with branching logic
- Real-time sentiment analysis and coaching
- Automatic objection handling
- Smart call transfer to human agents

### Campaign Management
- Create and schedule calling campaigns
- Set concurrent call limits
- A/B test different scripts and voices
- Auto-pause on low sentiment

### Lead Management
- CSV bulk import
- AI-powered lead enrichment and scoring
- Smart prioritization
- CRM integration ready

### Script Builder
- Visual conversation flow builder
- AI-powered script generation
- Variable placeholders for personalization
- Branching logic for different responses

### Voice Configuration
- Multiple AI voice personalities
- Fine-tune speed, stability, clarity
- ElevenLabs + OpenAI TTS support
- Custom voice cloning support

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/calls/initiate` | POST | Start a new AI call |
| `/api/calls/:id/end` | POST | End an active call |
| `/api/calls/:id/transfer` | POST | Transfer to human |
| `/api/calls/status` | POST | Twilio status webhook |
| `/api/calls/test` | POST | Make a test call |
| `/api/ai/conversation` | POST | AI response generation |
| `/api/ai/text-to-speech` | POST | Text → Speech |
| `/api/ai/speech-to-text` | POST | Speech → Text |
| `/api/ai/generate-script` | POST | AI script generation |
| `/api/campaigns` | GET/POST | Campaign CRUD |
| `/api/campaigns/:id/start` | POST | Start campaign |
| `/api/campaigns/:id/pause` | POST | Pause campaign |
| `/api/leads` | GET/POST | Lead CRUD |
| `/api/leads/upload` | POST | CSV import |
| `/api/leads/:id/enrich` | POST | AI lead enrichment |
| `/api/settings/voice` | GET/POST | Voice settings |

## Costs Estimate

| Service | Cost | Notes |
|---------|------|-------|
| Twilio | ~$0.014/min outbound | Plus phone number ~$1/month |
| OpenAI GPT-4 | ~$0.01-0.03/call | Depends on conversation length |
| ElevenLabs | ~$0.005/call | With Pro plan |
| Deepgram | ~$0.005/min | Nova-2 model |
| **Total per call** | **~$0.03-0.06** | Varies by duration |

## License

MIT
