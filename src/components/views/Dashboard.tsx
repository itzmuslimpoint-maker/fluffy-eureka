'use client'

import { useState, useEffect } from 'react'

const stats = [
  { label: 'Total Calls Today', value: '1,284', change: '▲ 18.4% vs yesterday', up: true, icon: '📞', color: 'text-accent' },
  { label: 'Conversion Rate', value: '31.7%', change: '▲ 4.2% this week', up: true, icon: '✓', color: 'text-success' },
  { label: 'Avg Call Duration', value: '3:42', change: '▼ 0:18 vs target', up: false, icon: '⏱', color: 'text-accent3' },
  { label: 'Active Campaigns', value: '3', change: '▲ 1 launched today', up: true, icon: '🎯', color: 'text-accent2' },
]

const recentCalls = [
  { name: 'Sarah Mitchell', company: 'TechCorp Inc', campaign: 'SaaS Outreach', status: 'converted', duration: '4:23', sentiment: 92 },
  { name: 'James Rodriguez', company: 'CloudBase', campaign: 'Enterprise Q1', status: 'calling', duration: '2:11', sentiment: 78 },
  { name: 'Emily Chen', company: 'DataFlow', campaign: 'SaaS Outreach', status: 'voicemail', duration: '0:34', sentiment: 0 },
  { name: 'Michael Park', company: 'StartupXYZ', campaign: 'Startup Blitz', status: 'converted', duration: '5:47', sentiment: 88 },
  { name: 'Lisa Thompson', company: 'MegaCorp', campaign: 'Enterprise Q1', status: 'failed', duration: '1:02', sentiment: 23 },
  { name: 'David Kim', company: 'InnoTech', campaign: 'SaaS Outreach', status: 'pending', duration: '--', sentiment: 0 },
  { name: 'Anna Wright', company: 'ScaleUp', campaign: 'Startup Blitz', status: 'converted', duration: '3:56', sentiment: 95 },
]

const liveCalls = [
  { name: 'James Rodriguez', company: 'CloudBase', timer: '2:11', phase: 'Objection Handling', sentiment: 78 },
  { name: 'Priya Sharma', company: 'FinServ Pro', timer: '1:34', phase: 'Discovery Questions', sentiment: 65 },
  { name: 'Tom Baker', company: 'RetailMax', timer: '0:45', phase: 'Opening Pitch', sentiment: 55 },
  { name: 'Rachel Green', company: 'MediaHub', timer: '3:22', phase: 'Closing Attempt', sentiment: 85 },
]

const barData = [
  { calls: 80, converted: 28 },
  { calls: 95, converted: 35 },
  { calls: 72, converted: 22 },
  { calls: 88, converted: 30 },
  { calls: 100, converted: 38 },
  { calls: 65, converted: 20 },
  { calls: 45, converted: 15 },
]

export default function Dashboard() {
  const [time, setTime] = useState(0)
  
  useEffect(() => {
    const interval = setInterval(() => setTime(t => t + 1), 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="animate-in">
      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-3.5 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-surface border border-white/[0.06] rounded-xl p-5 relative overflow-hidden hover:border-white/[0.12] transition-colors">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-60" />
            <div className="absolute top-4 right-4 text-xl opacity-30">{stat.icon}</div>
            <div className="text-[10px] text-muted uppercase tracking-wider font-mono mb-2.5">{stat.label}</div>
            <div className={`text-[28px] font-extrabold leading-none mb-1.5 ${stat.color}`}>{stat.value}</div>
            <div className={`text-[10px] font-mono flex items-center gap-1 ${stat.up ? 'text-success' : 'text-danger'}`}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Bar Chart */}
        <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
            <div>
              <div className="text-[13px] font-bold flex items-center gap-2">📊 Call Volume — Last 7 Days</div>
              <div className="text-[10px] text-muted font-mono">calls vs converted</div>
            </div>
            <div className="flex gap-3 text-[10px] font-mono">
              <span className="text-accent">■ Calls</span>
              <span className="text-success">■ Converted</span>
            </div>
          </div>
          <div className="p-5">
            <div className="h-[120px] flex items-end gap-1">
              {barData.map((d, i) => (
                <div key={i} className="flex-1 flex gap-0.5 items-end">
                  <div className="flex-1 bg-accent/70 rounded-t min-h-[4px] hover:opacity-80 cursor-pointer transition-opacity" 
                       style={{ height: `${d.calls}%` }} />
                  <div className="flex-1 bg-success/90 rounded-t min-h-[4px] hover:opacity-80 cursor-pointer transition-opacity" 
                       style={{ height: `${d.converted}%` }} />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-1.5 text-[9px] text-dim font-mono">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-bold flex items-center gap-2">◎ Call Outcomes</div>
            <div className="text-[10px] text-muted font-mono">distribution by result</div>
          </div>
          <div className="p-5 flex items-center gap-5">
            <svg width="100" height="100" viewBox="0 0 100 100" className="flex-shrink-0">
              <circle cx="50" cy="50" r="38" fill="none" stroke="#1a2332" strokeWidth="14"/>
              <circle cx="50" cy="50" r="38" fill="none" stroke="#00e5a0" strokeWidth="14"
                strokeDasharray="75.8 162.7" strokeDashoffset="0" strokeLinecap="round"/>
              <circle cx="50" cy="50" r="38" fill="none" stroke="#00d4ff" strokeWidth="14"
                strokeDasharray="40.5 162.7" strokeDashoffset="-78.8" strokeLinecap="round"/>
              <circle cx="50" cy="50" r="38" fill="none" stroke="#ff4757" strokeWidth="14"
                strokeDasharray="24.4 162.7" strokeDashoffset="-121.5" strokeLinecap="round"/>
              <circle cx="50" cy="50" r="38" fill="none" stroke="#7b5ea7" strokeWidth="14"
                strokeDasharray="21.9 162.7" strokeDashoffset="-148.1" strokeLinecap="round"/>
              <text x="50" y="47" textAnchor="middle" fill="#e8edf5" fontFamily="Syne" fontSize="12" fontWeight="800">31.7%</text>
              <text x="50" y="58" textAnchor="middle" fill="#6b7a8d" fontFamily="JetBrains Mono" fontSize="7">convert</text>
            </svg>
            <div className="flex-1 space-y-2">
              {[
                { label: 'Converted', value: '407', color: 'bg-success', textColor: 'text-success' },
                { label: 'Interested', value: '218', color: 'bg-accent', textColor: 'text-accent' },
                { label: 'Not Interested', value: '314', color: 'bg-danger', textColor: 'text-danger' },
                { label: 'Voicemail', value: '281', color: 'bg-accent2', textColor: 'text-accent2' },
                { label: 'No Answer', value: '64', color: 'bg-dim', textColor: 'text-muted' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-sm ${item.color}`} />
                  <span className="text-[11px] text-muted flex-1">{item.label}</span>
                  <span className={`text-[11px] font-bold font-mono ${item.textColor}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Table + Live Calls */}
      <div className="grid grid-cols-[1fr_320px] gap-4">
        {/* Recent Calls Table */}
        <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
            <div>
              <div className="text-[13px] font-bold flex items-center gap-2">📋 Recent Calls</div>
              <div className="text-[10px] text-muted font-mono">last 50 calls · auto-refresh 5s</div>
            </div>
            <button className="px-2.5 py-1 rounded-lg text-[10px] font-semibold text-muted border border-white/[0.12] hover:text-white transition-all">
              View All
            </button>
          </div>
          <div className="overflow-y-auto max-h-[340px]">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left text-[9px] text-dim uppercase tracking-wider font-mono font-normal px-3 pb-2.5 pt-3">Lead</th>
                  <th className="text-left text-[9px] text-dim uppercase tracking-wider font-mono font-normal px-3 pb-2.5 pt-3">Campaign</th>
                  <th className="text-left text-[9px] text-dim uppercase tracking-wider font-mono font-normal px-3 pb-2.5 pt-3">Status</th>
                  <th className="text-left text-[9px] text-dim uppercase tracking-wider font-mono font-normal px-3 pb-2.5 pt-3">Duration</th>
                  <th className="text-left text-[9px] text-dim uppercase tracking-wider font-mono font-normal px-3 pb-2.5 pt-3">Sentiment</th>
                </tr>
              </thead>
              <tbody>
                {recentCalls.map((call, i) => (
                  <tr key={i} className="hover:bg-white/[0.02]">
                    <td className="px-3 py-2.5 border-t border-white/[0.06]">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-surface3 flex items-center justify-center text-[11px] font-bold">
                          {call.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="text-xs font-semibold">{call.name}</div>
                          <div className="text-[10px] text-muted">{call.company}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 border-t border-white/[0.06] text-xs text-muted">{call.campaign}</td>
                    <td className="px-3 py-2.5 border-t border-white/[0.06]">
                      <StatusBadge status={call.status} />
                    </td>
                    <td className="px-3 py-2.5 border-t border-white/[0.06] text-[11px] font-mono text-muted">{call.duration}</td>
                    <td className="px-3 py-2.5 border-t border-white/[0.06]">
                      {call.sentiment > 0 && (
                        <div className="flex items-center gap-2">
                          <div className="h-1 bg-surface3 rounded-full w-[60px] overflow-hidden">
                            <div className="h-full rounded-full" style={{ 
                              width: `${call.sentiment}%`,
                              background: call.sentiment > 70 ? '#00e5a0' : call.sentiment > 40 ? '#ffc107' : '#ff4757'
                            }} />
                          </div>
                          <span className="text-[10px] font-mono text-muted">{call.sentiment}%</span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Calls */}
        <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
            <div>
              <div className="text-[13px] font-bold flex items-center gap-2">🔴 Live Calls</div>
              <div className="text-[10px] text-muted font-mono">real-time monitor</div>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-success font-mono bg-success/[0.08] border border-success/20 px-2 py-0.5 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-dot" />
              4 active
            </div>
          </div>
          <div className="p-4 space-y-2.5 overflow-y-auto max-h-[340px]">
            {liveCalls.map((call, i) => (
              <div key={i} className="p-3.5 bg-surface2 border border-white/[0.06] rounded-xl cursor-pointer hover:border-accent/30 transition-colors relative overflow-hidden">
                <div className="absolute top-0 left-0 w-[3px] h-full bg-accent rounded-l" />
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="text-xs font-bold">{call.name}</div>
                    <div className="text-[10px] text-muted">{call.company}</div>
                  </div>
                  <div className="text-[11px] font-mono text-accent">{call.timer}</div>
                </div>
                <div className="text-[10px] text-muted flex items-center gap-1.5 mb-2">
                  <div className="w-[5px] h-[5px] rounded-full bg-accent animate-pulse-dot" />
                  {call.phase}
                </div>
                {/* Waveform */}
                <div className="flex items-center gap-[2px] h-5">
                  {Array.from({ length: 20 }).map((_, j) => (
                    <div 
                      key={j}
                      className="w-[3px] bg-accent/60 rounded-sm animate-wave"
                      style={{ 
                        height: `${Math.random() * 100}%`,
                        animationDelay: `${j * 0.05}s` 
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    converted: 'bg-success/[0.12] text-success',
    calling: 'bg-accent/[0.12] text-accent',
    failed: 'bg-danger/[0.12] text-danger',
    pending: 'bg-warning/10 text-warning',
    voicemail: 'bg-accent2/[0.15] text-[#a87dd4]',
  }

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wide font-mono ${styles[status] || ''}`}>
      {status}
    </span>
  )
}
