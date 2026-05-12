'use client'

export default function Analytics() {
  const hourlyData = [12, 28, 45, 67, 89, 102, 95, 87, 78, 65, 55, 42, 38, 52, 68, 85, 92, 88, 72, 55, 40, 28, 15, 8]
  const maxHourly = Math.max(...hourlyData)

  return (
    <div className="animate-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold">Analytics</h2>
          <p className="text-xs text-muted font-mono">AI performance metrics and call intelligence</p>
        </div>
        <div className="flex gap-2">
          <select className="bg-surface2 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-accent transition-colors appearance-none">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 90 Days</option>
            <option>Custom Range</option>
          </select>
          <button className="px-4 py-2 rounded-lg text-xs font-semibold text-muted border border-white/[0.12] hover:text-white transition-all">
            📊 Export Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-5 gap-3 mb-6">
        {[
          { label: 'Total Calls', value: '8,942', change: '+12.3%', up: true },
          { label: 'Avg Conversion', value: '31.7%', change: '+4.2%', up: true },
          { label: 'Revenue Generated', value: '$142K', change: '+28.5%', up: true },
          { label: 'Cost per Lead', value: '$2.14', change: '-18.7%', up: true },
          { label: 'AI Accuracy', value: '94.2%', change: '+1.8%', up: true },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-surface border border-white/[0.06] rounded-xl p-4">
            <div className="text-[9px] text-muted font-mono uppercase tracking-wider mb-2">{kpi.label}</div>
            <div className="text-xl font-extrabold mb-1">{kpi.value}</div>
            <div className={`text-[10px] font-mono ${kpi.up ? 'text-success' : 'text-danger'}`}>{kpi.change}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Hourly Call Volume */}
        <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-bold">📈 Hourly Call Volume</div>
            <div className="text-[10px] text-muted font-mono">calls per hour today</div>
          </div>
          <div className="p-5">
            <div className="h-[140px] flex items-end gap-[3px]">
              {hourlyData.map((val, i) => (
                <div 
                  key={i}
                  className="flex-1 bg-accent/60 rounded-t-sm hover:bg-accent transition-colors cursor-pointer min-h-[2px]"
                  style={{ height: `${(val / maxHourly) * 100}%` }}
                  title={`${i}:00 - ${val} calls`}
                />
              ))}
            </div>
            <div className="flex justify-between mt-2 text-[8px] text-dim font-mono">
              <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>23:00</span>
            </div>
          </div>
        </div>

        {/* Conversion Funnel */}
        <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-bold">🔥 Conversion Funnel</div>
            <div className="text-[10px] text-muted font-mono">lead → conversion pipeline</div>
          </div>
          <div className="p-5 space-y-3">
            {[
              { stage: 'Calls Attempted', value: 8942, pct: 100, color: 'bg-accent' },
              { stage: 'Connected', value: 6234, pct: 69.7, color: 'bg-[#60a5fa]' },
              { stage: 'Engaged (>1min)', value: 4521, pct: 50.6, color: 'bg-warning' },
              { stage: 'Interested', value: 2847, pct: 31.8, color: 'bg-accent3' },
              { stage: 'Meeting Booked', value: 1842, pct: 20.6, color: 'bg-accent2' },
              { stage: 'Converted', value: 892, pct: 10.0, color: 'bg-success' },
            ].map((stage) => (
              <div key={stage.stage} className="flex items-center gap-3">
                <div className="w-[100px] text-[10px] text-muted truncate">{stage.stage}</div>
                <div className="flex-1 h-5 bg-surface3 rounded overflow-hidden relative">
                  <div className={`h-full rounded ${stage.color} transition-all`} style={{ width: `${stage.pct}%` }} />
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-mono text-white/80">
                    {stage.value.toLocaleString()}
                  </span>
                </div>
                <div className="w-[40px] text-right text-[10px] font-mono text-muted">{stage.pct}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {/* Top Performing Scripts */}
        <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-bold">🏆 Top Scripts</div>
          </div>
          <div className="p-4 space-y-2">
            {[
              { name: 'SaaS Pitch v3', rate: '34.2%', calls: 2400 },
              { name: 'Startup Value Prop', rate: '30.0%', calls: 3200 },
              { name: 'Enterprise Discovery', rate: '23.2%', calls: 850 },
              { name: 'Reactivation v2', rate: '20.0%', calls: 1500 },
            ].map((script, i) => (
              <div key={script.name} className="flex items-center gap-3 p-2.5 bg-surface2 rounded-lg border border-white/[0.06]">
                <span className="text-[11px] font-bold text-accent w-5">#{i + 1}</span>
                <div className="flex-1">
                  <div className="text-[11px] font-semibold">{script.name}</div>
                  <div className="text-[9px] text-muted font-mono">{script.calls.toLocaleString()} calls</div>
                </div>
                <span className="text-[11px] font-bold text-success font-mono">{script.rate}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Objection Analysis */}
        <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-bold">🛡️ Objection Analysis</div>
          </div>
          <div className="p-4 space-y-2">
            {[
              { objection: 'Not interested right now', count: 324, winRate: '12%' },
              { objection: 'Send me an email', count: 287, winRate: '28%' },
              { objection: 'Too expensive', count: 198, winRate: '35%' },
              { objection: 'Using competitor', count: 156, winRate: '18%' },
              { objection: 'Need to talk to team', count: 142, winRate: '45%' },
            ].map((obj) => (
              <div key={obj.objection} className="flex items-center gap-3 p-2.5 bg-surface2 rounded-lg border border-white/[0.06]">
                <div className="flex-1">
                  <div className="text-[10px] font-semibold">{obj.objection}</div>
                  <div className="text-[9px] text-muted font-mono">{obj.count} occurrences</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold text-accent font-mono">{obj.winRate}</div>
                  <div className="text-[8px] text-muted">win rate</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Performance */}
        <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.06]">
            <div className="text-[13px] font-bold">🤖 AI Performance</div>
          </div>
          <div className="p-4 space-y-3">
            {[
              { metric: 'Speech Recognition Accuracy', value: '96.8%' },
              { metric: 'Response Latency (avg)', value: '340ms' },
              { metric: 'Natural Language Score', value: '9.2/10' },
              { metric: 'Objection Handle Rate', value: '78.4%' },
              { metric: 'Script Adherence', value: '91.5%' },
              { metric: 'Sentiment Detection Acc.', value: '89.1%' },
            ].map((metric) => (
              <div key={metric.metric} className="flex items-center justify-between p-2.5 bg-surface2 rounded-lg border border-white/[0.06]">
                <span className="text-[10px] text-muted">{metric.metric}</span>
                <span className="text-[11px] font-bold font-mono text-accent">{metric.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
