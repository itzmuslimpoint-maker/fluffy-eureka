'use client'

interface TopbarProps {
  activeView: string
  setActiveView: (view: string) => void
}

const viewTitles: Record<string, { title: string; breadcrumb: string }> = {
  dashboard: { title: 'Overview Dashboard', breadcrumb: '/ home' },
  analytics: { title: 'Analytics', breadcrumb: '/ analytics' },
  campaigns: { title: 'Campaign Manager', breadcrumb: '/ campaigns' },
  builder: { title: 'AI Script Builder', breadcrumb: '/ builder' },
  leads: { title: 'Lead Manager', breadcrumb: '/ leads' },
  calls: { title: 'Live Call Monitor', breadcrumb: '/ calls' },
  setup: { title: 'AI Voice Setup', breadcrumb: '/ settings' },
}

export default function Topbar({ activeView, setActiveView }: TopbarProps) {
  const current = viewTitles[activeView] || viewTitles.dashboard

  return (
    <div className="px-7 h-[60px] flex items-center justify-between border-b border-white/[0.06] bg-surface flex-shrink-0">
      <div className="flex items-center gap-3">
        <h1 className="text-base font-bold">{current.title}</h1>
        <span className="text-[11px] text-muted font-mono">{current.breadcrumb}</span>
      </div>
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-1.5 text-[11px] text-success font-mono bg-success/[0.08] border border-success/20 px-2.5 py-1 rounded-full">
          <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-dot" />
          4 calls live
        </div>
        <button className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-muted border border-white/[0.12] hover:text-white hover:border-white/20 transition-all">
          ⟳ Sync Leads
        </button>
        <button 
          onClick={() => setActiveView('campaigns')}
          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-accent text-black hover:bg-[#00bcdc] transition-all"
        >
          + New Campaign
        </button>
      </div>
    </div>
  )
}
