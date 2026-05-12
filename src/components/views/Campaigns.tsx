'use client'

import { useState } from 'react'

interface Campaign {
  id: string
  name: string
  status: 'active' | 'paused' | 'completed' | 'draft'
  totalLeads: number
  called: number
  converted: number
  conversionRate: number
  script: string
  voiceId: string
  schedule: string
}

const mockCampaigns: Campaign[] = [
  {
    id: '1', name: 'SaaS Outreach Q1', status: 'active',
    totalLeads: 2400, called: 1284, converted: 407, conversionRate: 31.7,
    script: 'saas_pitch_v3', voiceId: 'emma_professional', schedule: 'Mon-Fri 9am-5pm EST'
  },
  {
    id: '2', name: 'Enterprise Pipeline', status: 'active',
    totalLeads: 850, called: 423, converted: 98, conversionRate: 23.2,
    script: 'enterprise_discovery', voiceId: 'alex_confident', schedule: 'Mon-Fri 10am-4pm EST'
  },
  {
    id: '3', name: 'Startup Blitz', status: 'active',
    totalLeads: 3200, called: 1876, converted: 562, conversionRate: 30.0,
    script: 'startup_value_prop', voiceId: 'maya_energetic', schedule: '24/7 Auto-dial'
  },
  {
    id: '4', name: 'Reactivation Campaign', status: 'paused',
    totalLeads: 1500, called: 890, converted: 178, conversionRate: 20.0,
    script: 'reactivation_v2', voiceId: 'emma_professional', schedule: 'Paused'
  },
]

export default function Campaigns() {
  const [showCreate, setShowCreate] = useState(false)
  const [newCampaign, setNewCampaign] = useState({
    name: '', script: '', voiceId: 'emma_professional', maxConcurrent: 5, schedule: 'business_hours'
  })

  const handleCreate = async () => {
    // This will call the API to create a new campaign
    const res = await fetch('/api/campaigns', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCampaign),
    })
    if (res.ok) {
      setShowCreate(false)
      setNewCampaign({ name: '', script: '', voiceId: 'emma_professional', maxConcurrent: 5, schedule: 'business_hours' })
    }
  }

  const handleStartCampaign = async (campaignId: string) => {
    await fetch(`/api/campaigns/${campaignId}/start`, { method: 'POST' })
  }

  const handlePauseCampaign = async (campaignId: string) => {
    await fetch(`/api/campaigns/${campaignId}/pause`, { method: 'POST' })
  }

  return (
    <div className="animate-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold">Campaign Manager</h2>
          <p className="text-xs text-muted font-mono">Manage AI calling campaigns with intelligent scheduling</p>
        </div>
        <button 
          onClick={() => setShowCreate(true)}
          className="px-4 py-2 rounded-lg text-xs font-semibold bg-accent text-black hover:bg-[#00bcdc] transition-all"
        >
          + Create Campaign
        </button>
      </div>

      {/* Create Campaign Modal */}
      {showCreate && (
        <div className="bg-surface border border-white/[0.06] rounded-xl p-6 mb-6">
          <h3 className="text-sm font-bold mb-4">New Campaign</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] text-muted font-mono uppercase tracking-wider mb-1">Campaign Name</label>
              <input
                type="text"
                value={newCampaign.name}
                onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })}
                className="w-full bg-surface2 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-accent transition-colors"
                placeholder="e.g. SaaS Outreach Q2"
              />
            </div>
            <div>
              <label className="block text-[10px] text-muted font-mono uppercase tracking-wider mb-1">AI Voice</label>
              <select
                value={newCampaign.voiceId}
                onChange={(e) => setNewCampaign({ ...newCampaign, voiceId: e.target.value })}
                className="w-full bg-surface2 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-accent transition-colors appearance-none"
              >
                <option value="emma_professional">Emma — Professional & Warm</option>
                <option value="alex_confident">Alex — Confident & Direct</option>
                <option value="maya_energetic">Maya — Energetic & Friendly</option>
                <option value="custom">Custom Voice Clone</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] text-muted font-mono uppercase tracking-wider mb-1">Script Template</label>
              <select
                value={newCampaign.script}
                onChange={(e) => setNewCampaign({ ...newCampaign, script: e.target.value })}
                className="w-full bg-surface2 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-accent transition-colors appearance-none"
              >
                <option value="">Select a script...</option>
                <option value="saas_pitch_v3">SaaS Pitch v3</option>
                <option value="enterprise_discovery">Enterprise Discovery</option>
                <option value="startup_value_prop">Startup Value Prop</option>
                <option value="reactivation_v2">Reactivation v2</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] text-muted font-mono uppercase tracking-wider mb-1">Schedule</label>
              <select
                value={newCampaign.schedule}
                onChange={(e) => setNewCampaign({ ...newCampaign, schedule: e.target.value })}
                className="w-full bg-surface2 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-accent transition-colors appearance-none"
              >
                <option value="business_hours">Business Hours (9am-5pm)</option>
                <option value="extended">Extended (8am-8pm)</option>
                <option value="24_7">24/7 Auto-dial</option>
                <option value="custom">Custom Schedule</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] text-muted font-mono uppercase tracking-wider mb-1">Max Concurrent Calls</label>
              <input
                type="number"
                value={newCampaign.maxConcurrent}
                onChange={(e) => setNewCampaign({ ...newCampaign, maxConcurrent: parseInt(e.target.value) })}
                className="w-full bg-surface2 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-accent transition-colors"
                min={1} max={50}
              />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={handleCreate} className="px-4 py-2 rounded-lg text-xs font-semibold bg-accent text-black hover:bg-[#00bcdc] transition-all">
              Launch Campaign
            </button>
            <button onClick={() => setShowCreate(false)} className="px-4 py-2 rounded-lg text-xs font-semibold text-muted border border-white/[0.12] hover:text-white transition-all">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Campaign Cards */}
      <div className="grid grid-cols-2 gap-4">
        {mockCampaigns.map((campaign) => (
          <div key={campaign.id} className="bg-surface border border-white/[0.06] rounded-xl p-5 hover:border-white/[0.12] transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="text-sm font-bold">{campaign.name}</div>
                <div className="text-[10px] text-muted font-mono mt-0.5">{campaign.schedule}</div>
              </div>
              <span className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-semibold uppercase font-mono
                ${campaign.status === 'active' ? 'bg-success/[0.12] text-success' : ''}
                ${campaign.status === 'paused' ? 'bg-warning/10 text-warning' : ''}
                ${campaign.status === 'completed' ? 'bg-accent/[0.12] text-accent' : ''}
                ${campaign.status === 'draft' ? 'bg-white/5 text-muted' : ''}
              `}>
                {campaign.status}
              </span>
            </div>

            {/* Progress */}
            <div className="mb-3">
              <div className="flex justify-between text-[10px] font-mono text-muted mb-1">
                <span>{campaign.called}/{campaign.totalLeads} called</span>
                <span>{Math.round((campaign.called / campaign.totalLeads) * 100)}%</span>
              </div>
              <div className="h-1 bg-surface3 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-accent to-success rounded-full transition-all"
                  style={{ width: `${(campaign.called / campaign.totalLeads) * 100}%` }}
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div>
                <div className="text-[13px] font-bold">{campaign.converted}</div>
                <div className="text-[9px] text-muted">Converted</div>
              </div>
              <div>
                <div className="text-[13px] font-bold text-success">{campaign.conversionRate}%</div>
                <div className="text-[9px] text-muted">Conv. Rate</div>
              </div>
              <div>
                <div className="text-[13px] font-bold">{campaign.totalLeads - campaign.called}</div>
                <div className="text-[9px] text-muted">Remaining</div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              {campaign.status === 'active' ? (
                <button 
                  onClick={() => handlePauseCampaign(campaign.id)}
                  className="flex-1 px-3 py-1.5 rounded-lg text-[10px] font-semibold text-warning border border-warning/30 hover:bg-warning/10 transition-all"
                >
                  ⏸ Pause
                </button>
              ) : (
                <button 
                  onClick={() => handleStartCampaign(campaign.id)}
                  className="flex-1 px-3 py-1.5 rounded-lg text-[10px] font-semibold text-success border border-success/30 hover:bg-success/10 transition-all"
                >
                  ▶ Resume
                </button>
              )}
              <button className="flex-1 px-3 py-1.5 rounded-lg text-[10px] font-semibold text-muted border border-white/[0.12] hover:text-white transition-all">
                ⚙ Settings
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
