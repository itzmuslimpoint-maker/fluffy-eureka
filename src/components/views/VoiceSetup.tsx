'use client'

import { useState } from 'react'

interface VoiceProfile {
  id: string
  name: string
  description: string
  avatar: string
  provider: 'elevenlabs' | 'openai' | 'custom'
  traits: string[]
  previewUrl?: string
}

const voiceProfiles: VoiceProfile[] = [
  {
    id: 'emma_professional',
    name: 'Emma',
    description: 'Professional & warm. Perfect for B2B enterprise calls.',
    avatar: '👩‍💼',
    provider: 'elevenlabs',
    traits: ['Warm', 'Professional', 'Confident', 'Mid-pace'],
  },
  {
    id: 'alex_confident',
    name: 'Alex',
    description: 'Confident & direct. Great for time-pressed executives.',
    avatar: '👨‍💻',
    provider: 'elevenlabs',
    traits: ['Direct', 'Confident', 'Fast-paced', 'Authoritative'],
  },
  {
    id: 'maya_energetic',
    name: 'Maya',
    description: 'Energetic & friendly. Ideal for startup founders.',
    avatar: '👩‍🚀',
    provider: 'elevenlabs',
    traits: ['Energetic', 'Friendly', 'Upbeat', 'Casual'],
  },
  {
    id: 'sam_calm',
    name: 'Sam',
    description: 'Calm & reassuring. Best for sensitive topics or finance.',
    avatar: '🧑‍⚕️',
    provider: 'openai',
    traits: ['Calm', 'Reassuring', 'Slow-paced', 'Empathetic'],
  },
]

export default function VoiceSetup() {
  const [selectedVoice, setSelectedVoice] = useState<string>('emma_professional')
  const [settings, setSettings] = useState({
    speed: 1.0,
    pitch: 0,
    stability: 0.75,
    clarity: 0.8,
    style: 0.5,
    // AI Behavior
    maxCallDuration: 300,
    silenceTimeout: 5,
    interruptionHandling: 'polite',
    sentimentThreshold: 30,
    autoScheduleFollowup: true,
    recordCalls: true,
    transcribeRealtime: true,
    // Phone Settings
    callerId: '+1-555-0100',
    twilioRegion: 'us1',
  })

  const handleSave = async () => {
    await fetch('/api/settings/voice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ voiceId: selectedVoice, ...settings }),
    })
  }

  const handleTestCall = async () => {
    await fetch('/api/calls/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ voiceId: selectedVoice, settings }),
    })
  }

  return (
    <div className="animate-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold">AI Voice Setup</h2>
          <p className="text-xs text-muted font-mono">Configure AI voice, behavior, and telephony settings</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleTestCall}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-muted border border-white/[0.12] hover:text-white transition-all"
          >
            🔊 Test Call
          </button>
          <button 
            onClick={handleSave}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-accent text-black hover:bg-[#00bcdc] transition-all"
          >
            💾 Save Settings
          </button>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_360px] gap-4">
        {/* Main Settings */}
        <div className="space-y-4">
          {/* Voice Selection */}
          <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/[0.06]">
              <div className="text-[13px] font-bold">🎙️ Voice Selection</div>
              <div className="text-[10px] text-muted font-mono">Powered by ElevenLabs & OpenAI TTS</div>
            </div>
            <div className="p-5 grid grid-cols-2 gap-3">
              {voiceProfiles.map((voice) => (
                <div
                  key={voice.id}
                  onClick={() => setSelectedVoice(voice.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all
                    ${selectedVoice === voice.id 
                      ? 'border-accent bg-accent/5' 
                      : 'border-white/[0.06] hover:border-white/[0.12]'}`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-surface3 flex items-center justify-center text-lg">
                      {voice.avatar}
                    </div>
                    <div>
                      <div className="text-xs font-bold">{voice.name}</div>
                      <div className="text-[9px] text-muted font-mono">{voice.provider}</div>
                    </div>
                    {selectedVoice === voice.id && (
                      <div className="ml-auto w-5 h-5 rounded-full bg-accent flex items-center justify-center text-[10px] text-black font-bold">✓</div>
                    )}
                  </div>
                  <div className="text-[10px] text-muted mb-2">{voice.description}</div>
                  <div className="flex flex-wrap gap-1">
                    {voice.traits.map((trait) => (
                      <span key={trait} className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-surface3 text-muted border border-white/[0.06]">
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Voice Tuning */}
          <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/[0.06]">
              <div className="text-[13px] font-bold">🎛️ Voice Tuning</div>
              <div className="text-[10px] text-muted font-mono">Fine-tune voice parameters</div>
            </div>
            <div className="p-5 space-y-4">
              {[
                { label: 'Speed', key: 'speed', min: 0.5, max: 2.0, step: 0.1 },
                { label: 'Stability', key: 'stability', min: 0, max: 1, step: 0.05 },
                { label: 'Clarity + Enhancement', key: 'clarity', min: 0, max: 1, step: 0.05 },
                { label: 'Style Exaggeration', key: 'style', min: 0, max: 1, step: 0.05 },
              ].map((param) => (
                <div key={param.key}>
                  <div className="flex justify-between mb-1.5">
                    <label className="text-[10px] text-muted font-mono uppercase tracking-wider">{param.label}</label>
                    <span className="text-[10px] font-mono text-accent">{(settings as any)[param.key]}</span>
                  </div>
                  <input
                    type="range"
                    min={param.min}
                    max={param.max}
                    step={param.step}
                    value={(settings as any)[param.key]}
                    onChange={(e) => setSettings({ ...settings, [param.key]: parseFloat(e.target.value) })}
                    className="w-full h-1 bg-surface3 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* AI Behavior */}
          <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/[0.06]">
              <div className="text-[13px] font-bold">🧠 AI Behavior</div>
              <div className="text-[10px] text-muted font-mono">Configure how the AI handles conversations</div>
            </div>
            <div className="p-5 grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] text-muted font-mono uppercase tracking-wider mb-1">Max Call Duration (sec)</label>
                <input
                  type="number"
                  value={settings.maxCallDuration}
                  onChange={(e) => setSettings({ ...settings, maxCallDuration: parseInt(e.target.value) })}
                  className="w-full bg-surface2 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-accent transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] text-muted font-mono uppercase tracking-wider mb-1">Silence Timeout (sec)</label>
                <input
                  type="number"
                  value={settings.silenceTimeout}
                  onChange={(e) => setSettings({ ...settings, silenceTimeout: parseInt(e.target.value) })}
                  className="w-full bg-surface2 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-accent transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] text-muted font-mono uppercase tracking-wider mb-1">Interruption Handling</label>
                <select
                  value={settings.interruptionHandling}
                  onChange={(e) => setSettings({ ...settings, interruptionHandling: e.target.value })}
                  className="w-full bg-surface2 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-accent transition-colors appearance-none"
                >
                  <option value="polite">Polite (pause & listen)</option>
                  <option value="assertive">Assertive (finish point)</option>
                  <option value="adaptive">Adaptive (AI decides)</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-muted font-mono uppercase tracking-wider mb-1">Sentiment Threshold (%)</label>
                <input
                  type="number"
                  value={settings.sentimentThreshold}
                  onChange={(e) => setSettings({ ...settings, sentimentThreshold: parseInt(e.target.value) })}
                  className="w-full bg-surface2 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-accent transition-colors"
                  min={0} max={100}
                />
                <div className="text-[9px] text-dim mt-1">Alert when sentiment drops below this</div>
              </div>
            </div>
            <div className="px-5 pb-5 space-y-3">
              {[
                { label: 'Auto-schedule follow-ups', key: 'autoScheduleFollowup' },
                { label: 'Record all calls', key: 'recordCalls' },
                { label: 'Real-time transcription', key: 'transcribeRealtime' },
              ].map((toggle) => (
                <div key={toggle.key} className="flex items-center justify-between p-3 bg-surface2 border border-white/[0.06] rounded-lg">
                  <span className="text-xs">{toggle.label}</span>
                  <button
                    onClick={() => setSettings({ ...settings, [toggle.key]: !(settings as any)[toggle.key] })}
                    className={`w-10 h-5 rounded-full transition-colors relative
                      ${(settings as any)[toggle.key] ? 'bg-accent' : 'bg-surface3'}`}
                  >
                    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform
                      ${(settings as any)[toggle.key] ? 'translate-x-5' : 'translate-x-0.5'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel - Integration Status */}
        <div className="space-y-4">
          {/* API Status */}
          <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-white/[0.06]">
              <div className="text-[11px] font-bold">🔌 Integration Status</div>
            </div>
            <div className="p-4 space-y-3">
              {[
                { name: 'Twilio Voice', status: 'connected', icon: '📞' },
                { name: 'OpenAI GPT-4', status: 'connected', icon: '🧠' },
                { name: 'ElevenLabs TTS', status: 'connected', icon: '🗣️' },
                { name: 'Deepgram STT', status: 'connected', icon: '👂' },
                { name: 'Webhook (CRM)', status: 'not_configured', icon: '🔗' },
              ].map((integration) => (
                <div key={integration.name} className="flex items-center gap-3 p-3 bg-surface2 border border-white/[0.06] rounded-lg">
                  <span className="text-base">{integration.icon}</span>
                  <div className="flex-1">
                    <div className="text-[11px] font-semibold">{integration.name}</div>
                  </div>
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded
                    ${integration.status === 'connected' ? 'bg-success/[0.12] text-success' : 'bg-warning/10 text-warning'}`}>
                    {integration.status === 'connected' ? '● Connected' : '○ Setup'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Phone Settings */}
          <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-white/[0.06]">
              <div className="text-[11px] font-bold">📱 Phone Configuration</div>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <label className="block text-[10px] text-muted font-mono uppercase tracking-wider mb-1">Caller ID Number</label>
                <input
                  type="text"
                  value={settings.callerId}
                  onChange={(e) => setSettings({ ...settings, callerId: e.target.value })}
                  className="w-full bg-surface2 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-accent transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] text-muted font-mono uppercase tracking-wider mb-1">Twilio Region</label>
                <select
                  value={settings.twilioRegion}
                  onChange={(e) => setSettings({ ...settings, twilioRegion: e.target.value })}
                  className="w-full bg-surface2 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-accent transition-colors appearance-none"
                >
                  <option value="us1">US East (us1)</option>
                  <option value="us2">US West (us2)</option>
                  <option value="eu1">Europe (eu1)</option>
                  <option value="au1">Australia (au1)</option>
                  <option value="sg1">Singapore (sg1)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-white/[0.06]">
              <div className="text-[11px] font-bold">⚙️ Tech Stack</div>
            </div>
            <div className="p-4 flex flex-wrap gap-1.5">
              {[
                { name: 'Twilio', color: 'text-[#60a5fa] border-[#60a5fa]/30 bg-[#60a5fa]/5' },
                { name: 'OpenAI GPT-4', color: 'text-success border-success/30 bg-success/5' },
                { name: 'ElevenLabs', color: 'text-accent2 border-accent2/30 bg-accent2/5' },
                { name: 'Deepgram', color: 'text-accent3 border-accent3/30 bg-accent3/5' },
                { name: 'Next.js', color: 'text-accent border-accent/30 bg-accent/5' },
                { name: 'WebSockets', color: 'text-warning border-warning/30 bg-warning/5' },
                { name: 'Vercel', color: 'text-white border-white/20 bg-white/5' },
              ].map((tech) => (
                <span key={tech.name} className={`text-[10px] font-mono px-2 py-1 rounded border ${tech.color}`}>
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
