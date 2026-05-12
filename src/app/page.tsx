'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Topbar from '@/components/Topbar'
import Dashboard from '@/components/views/Dashboard'
import Campaigns from '@/components/views/Campaigns'
import Leads from '@/components/views/Leads'
import LiveCalls from '@/components/views/LiveCalls'
import ScriptBuilder from '@/components/views/ScriptBuilder'
import VoiceSetup from '@/components/views/VoiceSetup'
import Analytics from '@/components/views/Analytics'

export default function Home() {
  const [activeView, setActiveView] = useState('dashboard')

  const renderView = () => {
    switch (activeView) {
      case 'dashboard': return <Dashboard />
      case 'campaigns': return <Campaigns />
      case 'leads': return <Leads />
      case 'calls': return <LiveCalls />
      case 'builder': return <ScriptBuilder />
      case 'setup': return <VoiceSetup />
      case 'analytics': return <Analytics />
      default: return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen relative z-[1]">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar activeView={activeView} setActiveView={setActiveView} />
        <main className="flex-1 overflow-y-auto p-6">
          {renderView()}
        </main>
      </div>
    </div>
  )
}
