'use client'

import { useState, useEffect } from 'react'

interface LiveCall {
  id: string
  leadName: string
  company: string
  phone: string
  campaign: string
  status: 'ringing' | 'connected' | 'closing' | 'completed'
  duration: number
  phase: string
  sentiment: number
  transcript: string[]
  aiSuggestions: string[]
}

const mockLiveCalls: LiveCall[] = [
  {
    id: '1', leadName: 'James Rodriguez', company: 'CloudBase', phone: '+1-555-0102',
    campaign: 'SaaS Outreach', status: 'connected', duration: 131, phase: 'Objection Handling',
    sentiment: 78,
    transcript: [
      'AI: Hi James, this is calling from VoiceForge. I noticed CloudBase recently expanded your engineering team...',
      'James: Yeah, we did. How did you know that?',
      'AI: We track growth signals to help companies like yours. I was wondering if you\'ve looked at automating your outbound...',
      'James: We\'ve considered it but it seems complex.',
      'AI: I completely understand. What if I told you we can get you set up in under 30 minutes?',
    ],
    aiSuggestions: ['Offer free trial', 'Mention case study: CloudTech 40% boost', 'Ask about current pain points']
  },
  {
    id: '2', leadName: 'Priya Sharma', company: 'FinServ Pro', phone: '+1-555-0108',
    campaign: 'Enterprise Pipeline', status: 'connected', duration: 94, phase: 'Discovery Questions',
    sentiment: 65,
    transcript: [
      'AI: Good afternoon Priya, I\'m reaching out because FinServ Pro might benefit from our AI calling solution.',
      'Priya: I\'m a bit busy right now...',
      'AI: I completely respect your time. Can I take just 60 seconds to explain why I called?',
      'Priya: Sure, go ahead.',
    ],
    aiSuggestions: ['Keep it concise', 'Focus on ROI numbers', 'Offer callback scheduling']
  },
  {
    id: '3', leadName: 'Tom Baker', company: 'RetailMax', phone: '+1-555-0109',
    campaign: 'Startup Blitz', status: 'ringing', duration: 12, phase: 'Connecting...',
    sentiment: 50, transcript: [], aiSuggestions: ['Prepare retail-specific pitch', 'Lead score: 55 - medium priority']
  },
  {
    id: '4', leadName: 'Rachel Green', company: 'MediaHub', phone: '+1-555-0110',
    campaign: 'SaaS Outreach', status: 'closing', duration: 202, phase: 'Closing Attempt',
    sentiment: 85,
    transcript: [
      'AI: Based on what you\'ve shared, Rachel, it sounds like our platform could save MediaHub about 40 hours per week.',
      'Rachel: That\'s impressive. What does pricing look like?',
      'AI: For a team your size, we typically see companies on our Pro plan at $299/month. Would you like me to set up a trial?',
      'Rachel: That sounds reasonable. Let me check with my team.',
      'AI: Absolutely! Can I schedule a follow-up call for Thursday at 2pm to discuss next steps?',
      'Rachel: That works for me.',
    ],
    aiSuggestions: ['Confirm meeting details', 'Send calendar invite', 'Mark as high-priority follow-up']
  },
]

export default function LiveCalls() {
  const [selectedCall, setSelectedCall] = useState<LiveCall | null>(mockLiveCalls[0])
  const [durations, setDurations] = useState<Record<string, number>>({})

  useEffect(() => {
    // Initialize durations
    const initial: Record<string, number> = {}
    mockLiveCalls.forEach(c => { initial[c.id] = c.duration })
    setDurations(initial)

    // Simulate ticking
    const interval = setInterval(() => {
      setDurations(prev => {
        const next = { ...prev }
        mockLiveCalls.forEach(c => {
          if (c.status === 'connected' || c.status === 'closing') {
            next[c.id] = (next[c.id] || c.duration) + 1
          }
        })
        return next
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  const handleEndCall = async (callId: string) => {
    await fetch(`/api/calls/${callId}/end`, { method: 'POST' })
  }

  const handleTransfer = async (callId: string) => {
    await fetch(`/api/calls/${callId}/transfer`, { method: 'POST' })
  }

  return (
    <div className="animate-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold">Live Call Monitor</h2>
          <p className="text-xs text-muted font-mono">Real-time AI conversation monitoring with live coaching</p>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-success font-mono bg-success/[0.08] border border-success/20 px-3 py-1.5 rounded-full">
          <div className="w-2 h-2 rounded-full bg-success animate-pulse-dot" />
          {mockLiveCalls.filter(c => c.status !== 'completed').length} Active Calls
        </div>
      </div>

      <div className="grid grid-cols-[320px_1fr] gap-4">
        {/* Call List */}
        <div className="space-y-2.5">
          {mockLiveCalls.map((call) => (
            <div
              key={call.id}
              onClick={() => setSelectedCall(call)}
              className={`p-4 bg-surface border rounded-xl cursor-pointer transition-all relative overflow-hidden
                ${selectedCall?.id === call.id ? 'border-accent/40' : 'border-white/[0.06] hover:border-white/[0.12]'}`}
            >
              <div className={`absolute top-0 left-0 w-[3px] h-full rounded-l
                ${call.status === 'ringing' ? 'bg-warning' : ''}
                ${call.status === 'connected' ? 'bg-accent' : ''}
                ${call.status === 'closing' ? 'bg-success' : ''}
                ${call.status === 'completed' ? 'bg-muted' : ''}
              `} />
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="text-xs font-bold">{call.leadName}</div>
                  <div className="text-[10px] text-muted">{call.company}</div>
                </div>
                <div className="text-[11px] font-mono text-accent">
                  {formatTime(durations[call.id] || call.duration)}
                </div>
              </div>
              <div className="text-[10px] text-muted flex items-center gap-1.5 mb-2">
                <div className={`w-[5px] h-[5px] rounded-full animate-pulse-dot
                  ${call.status === 'ringing' ? 'bg-warning' : 'bg-accent'}`} 
                />
                {call.phase}
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded
                  ${call.status === 'ringing' ? 'bg-warning/10 text-warning' : ''}
                  ${call.status === 'connected' ? 'bg-accent/[0.12] text-accent' : ''}
                  ${call.status === 'closing' ? 'bg-success/[0.12] text-success' : ''}
                `}>
                  {call.status}
                </span>
                <div className="flex items-center gap-1">
                  <span className="text-[9px] text-muted">Sentiment:</span>
                  <span className={`text-[10px] font-mono font-bold
                    ${call.sentiment > 70 ? 'text-success' : call.sentiment > 40 ? 'text-warning' : 'text-danger'}`}>
                    {call.sentiment}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call Detail */}
        {selectedCall && (
          <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
              <div>
                <div className="text-sm font-bold">{selectedCall.leadName} — {selectedCall.company}</div>
                <div className="text-[10px] text-muted font-mono">{selectedCall.phone} · {selectedCall.campaign}</div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleTransfer(selectedCall.id)}
                  className="px-3 py-1.5 rounded-lg text-[10px] font-semibold text-accent border border-accent/30 hover:bg-accent/10 transition-all"
                >
                  👤 Transfer to Human
                </button>
                <button 
                  onClick={() => handleEndCall(selectedCall.id)}
                  className="px-3 py-1.5 rounded-lg text-[10px] font-semibold text-danger border border-danger/30 hover:bg-danger/10 transition-all"
                >
                  ✕ End Call
                </button>
              </div>
            </div>

            <div className="grid grid-cols-[1fr_260px] h-[calc(100vh-340px)]">
              {/* Transcript */}
              <div className="p-5 overflow-y-auto border-r border-white/[0.06]">
                <div className="text-[10px] text-dim uppercase tracking-wider font-mono mb-3">Live Transcript</div>
                <div className="space-y-3">
                  {selectedCall.transcript.map((line, i) => {
                    const isAI = line.startsWith('AI:')
                    return (
                      <div key={i} className={`flex gap-3 ${isAI ? '' : 'flex-row-reverse'}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0
                          ${isAI ? 'bg-accent/20 text-accent' : 'bg-accent2/20 text-accent2'}`}>
                          {isAI ? '🤖' : '👤'}
                        </div>
                        <div className={`max-w-[80%] px-3 py-2 rounded-lg text-xs leading-relaxed
                          ${isAI ? 'bg-surface2 text-white' : 'bg-accent2/10 text-white'}`}>
                          {line.replace(/^(AI|[^:]+):/, '').trim()}
                        </div>
                      </div>
                    )
                  })}
                </div>
                
                {/* Waveform */}
                {selectedCall.status !== 'completed' && (
                  <div className="flex items-center gap-[2px] h-8 mt-4">
                    {Array.from({ length: 40 }).map((_, j) => (
                      <div 
                        key={j}
                        className="w-[3px] bg-accent/40 rounded-sm animate-wave"
                        style={{ 
                          height: `${Math.random() * 100}%`,
                          animationDelay: `${j * 0.04}s` 
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* AI Suggestions Panel */}
              <div className="p-4 overflow-y-auto">
                <div className="text-[10px] text-dim uppercase tracking-wider font-mono mb-3">AI Coaching</div>
                <div className="space-y-2">
                  {selectedCall.aiSuggestions.map((suggestion, i) => (
                    <div key={i} className="p-3 bg-surface2 border border-accent/20 rounded-lg">
                      <div className="text-[10px] text-accent font-mono mb-1">Suggestion {i + 1}</div>
                      <div className="text-xs text-white/80">{suggestion}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-white/[0.06]">
                  <div className="text-[10px] text-dim uppercase tracking-wider font-mono mb-2">Sentiment</div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-surface3 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{
                        width: `${selectedCall.sentiment}%`,
                        background: selectedCall.sentiment > 70 ? '#00e5a0' : selectedCall.sentiment > 40 ? '#ffc107' : '#ff4757'
                      }} />
                    </div>
                    <span className="text-xs font-mono font-bold">{selectedCall.sentiment}%</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/[0.06]">
                  <div className="text-[10px] text-dim uppercase tracking-wider font-mono mb-2">Quick Actions</div>
                  <div className="space-y-1.5">
                    <button className="w-full px-3 py-2 rounded-lg text-[10px] font-semibold text-left text-muted bg-surface2 border border-white/[0.06] hover:border-accent/30 hover:text-white transition-all">
                      📅 Schedule Follow-up
                    </button>
                    <button className="w-full px-3 py-2 rounded-lg text-[10px] font-semibold text-left text-muted bg-surface2 border border-white/[0.06] hover:border-accent/30 hover:text-white transition-all">
                      📧 Send Email Summary
                    </button>
                    <button className="w-full px-3 py-2 rounded-lg text-[10px] font-semibold text-left text-muted bg-surface2 border border-white/[0.06] hover:border-accent/30 hover:text-white transition-all">
                      📝 Add to CRM Notes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
