'use client'

interface SidebarProps {
  activeView: string
  setActiveView: (view: string) => void
}

const navItems = [
  { label: 'Overview', items: [
    { id: 'dashboard', icon: '⬡', name: 'Dashboard' },
    { id: 'analytics', icon: '◈', name: 'Analytics' },
  ]},
  { label: 'Campaigns', items: [
    { id: 'campaigns', icon: '⚡', name: 'Campaigns', badge: '3' },
    { id: 'builder', icon: '✦', name: 'Script Builder' },
  ]},
  { label: 'Leads', items: [
    { id: 'leads', icon: '◎', name: 'Lead Manager' },
  ]},
  { label: 'Calls', items: [
    { id: 'calls', icon: '▶', name: 'Live Monitor', badge: '4' },
  ]},
  { label: 'AI Settings', items: [
    { id: 'setup', icon: '◇', name: 'AI Voice Setup' },
  ]},
]

export default function Sidebar({ activeView, setActiveView }: SidebarProps) {
  return (
    <aside className="w-[220px] bg-surface border-r border-white/[0.06] flex flex-col flex-shrink-0">
      {/* Logo */}
      <div className="p-5 border-b border-white/[0.06] flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-accent to-accent2 rounded-lg flex items-center justify-center text-sm">
          🎙️
        </div>
        <div className="text-sm font-bold tracking-wide">
          Voice<span className="text-accent">Forge</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-3 flex-1 overflow-y-auto">
        {navItems.map((group) => (
          <div key={group.label}>
            <div className="text-[9px] tracking-[0.15em] text-dim font-mono uppercase px-2 mb-1.5 mt-4 first:mt-0">
              {group.label}
            </div>
            {group.items.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg cursor-pointer text-[13px] font-medium transition-all relative
                  ${activeView === item.id 
                    ? 'bg-accent/[0.08] text-accent' 
                    : 'text-muted hover:bg-surface2 hover:text-white'
                  }`}
              >
                {activeView === item.id && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-[60%] bg-accent rounded-r" />
                )}
                <span className="text-sm w-[18px] text-center">{item.icon}</span>
                {item.name}
                {item.badge && (
                  <span className="ml-auto text-[9px] bg-accent3 text-white rounded px-1.5 py-0.5 font-mono">
                    {item.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-white/[0.06]">
        <div className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-surface2 cursor-pointer">
          <div className="w-[30px] h-[30px] rounded-full bg-gradient-to-br from-accent2 to-accent flex items-center justify-center text-[11px] font-bold">
            RK
          </div>
          <div className="flex-1">
            <div className="text-xs font-semibold">Rahul K.</div>
            <div className="text-[10px] text-muted">Pro · 2,400 credits</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
