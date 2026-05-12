'use client'

import { useState } from 'react'

interface Lead {
  id: string
  name: string
  company: string
  title: string
  phone: string
  email: string
  status: 'new' | 'contacted' | 'interested' | 'converted' | 'not_interested'
  score: number
  lastContact: string
  notes: string
}

const mockLeads: Lead[] = [
  { id: '1', name: 'Sarah Mitchell', company: 'TechCorp Inc', title: 'VP of Sales', phone: '+1-555-0101', email: 'sarah@techcorp.com', status: 'converted', score: 92, lastContact: '2 min ago', notes: 'Very interested in enterprise plan' },
  { id: '2', name: 'James Rodriguez', company: 'CloudBase', title: 'CTO', phone: '+1-555-0102', email: 'james@cloudbase.io', status: 'interested', score: 78, lastContact: '5 min ago', notes: 'Wants a demo next week' },
  { id: '3', name: 'Emily Chen', company: 'DataFlow', title: 'Head of Ops', phone: '+1-555-0103', email: 'emily@dataflow.co', status: 'contacted', score: 45, lastContact: '1 hr ago', notes: 'Left voicemail' },
  { id: '4', name: 'Michael Park', company: 'StartupXYZ', title: 'CEO', phone: '+1-555-0104', email: 'michael@startupxyz.com', status: 'converted', score: 88, lastContact: '15 min ago', notes: 'Signed up for trial' },
  { id: '5', name: 'Lisa Thompson', company: 'MegaCorp', title: 'Director', phone: '+1-555-0105', email: 'lisa@megacorp.com', status: 'not_interested', score: 23, lastContact: '3 hrs ago', notes: 'Not the right time' },
  { id: '6', name: 'David Kim', company: 'InnoTech', title: 'VP Engineering', phone: '+1-555-0106', email: 'david@innotech.io', status: 'new', score: 65, lastContact: 'Never', notes: '' },
  { id: '7', name: 'Anna Wright', company: 'ScaleUp', title: 'COO', phone: '+1-555-0107', email: 'anna@scaleup.co', status: 'converted', score: 95, lastContact: '30 min ago', notes: 'Upgrading to enterprise' },
  { id: '8', name: 'Priya Sharma', company: 'FinServ Pro', title: 'CFO', phone: '+1-555-0108', email: 'priya@finserv.com', status: 'interested', score: 72, lastContact: '1 hr ago', notes: 'Checking budget' },
  { id: '9', name: 'Tom Baker', company: 'RetailMax', title: 'Head of Tech', phone: '+1-555-0109', email: 'tom@retailmax.com', status: 'new', score: 55, lastContact: 'Never', notes: '' },
  { id: '10', name: 'Rachel Green', company: 'MediaHub', title: 'CMO', phone: '+1-555-0110', email: 'rachel@mediahub.io', status: 'interested', score: 81, lastContact: '45 min ago', notes: 'Very engaged on call' },
]

export default function Leads() {
  const [filter, setFilter] = useState('all')
  const [showUpload, setShowUpload] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredLeads = mockLeads.filter(lead => {
    const matchesFilter = filter === 'all' || lead.status === filter
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const handleUploadCSV = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const formData = new FormData()
    formData.append('file', file)
    await fetch('/api/leads/upload', { method: 'POST', body: formData })
  }

  const handleAIEnrich = async (leadId: string) => {
    await fetch(`/api/leads/${leadId}/enrich`, { method: 'POST' })
  }

  return (
    <div className="animate-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold">Lead Manager</h2>
          <p className="text-xs text-muted font-mono">AI-enriched lead database with smart scoring</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setShowUpload(true)}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-muted border border-white/[0.12] hover:text-white transition-all"
          >
            📥 Import CSV
          </button>
          <button className="px-4 py-2 rounded-lg text-xs font-semibold bg-accent text-black hover:bg-[#00bcdc] transition-all">
            🤖 AI Lead Generator
          </button>
        </div>
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <div className="bg-surface border border-white/[0.06] rounded-xl p-6 mb-6">
          <h3 className="text-sm font-bold mb-3">Import Leads from CSV</h3>
          <p className="text-xs text-muted mb-4">Upload a CSV file with columns: name, company, title, phone, email</p>
          <div className="border-2 border-dashed border-white/[0.12] rounded-lg p-8 text-center">
            <input type="file" accept=".csv" onChange={handleUploadCSV} className="hidden" id="csv-upload" />
            <label htmlFor="csv-upload" className="cursor-pointer">
              <div className="text-2xl mb-2">📄</div>
              <div className="text-xs text-muted">Click to upload or drag & drop</div>
              <div className="text-[10px] text-dim font-mono mt-1">CSV files up to 10MB</div>
            </label>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={() => setShowUpload(false)} className="px-4 py-2 rounded-lg text-xs font-semibold text-muted border border-white/[0.12] hover:text-white transition-all">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Filters & Search */}
      <div className="flex items-center gap-3 mb-4">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search leads..."
          className="bg-surface2 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-accent transition-colors w-64"
        />
        <div className="flex gap-1 bg-surface border border-white/[0.06] rounded-lg p-1">
          {['all', 'new', 'contacted', 'interested', 'converted', 'not_interested'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-md text-[11px] font-semibold transition-all
                ${filter === f ? 'bg-surface3 text-white' : 'text-muted hover:text-white'}`}
            >
              {f === 'not_interested' ? 'Not Int.' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="ml-auto text-[10px] text-muted font-mono">
          {filteredLeads.length} leads
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
        <div className="overflow-y-auto max-h-[calc(100vh-280px)]">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="text-left text-[9px] text-dim uppercase tracking-wider font-mono font-normal px-4 py-3">Lead</th>
                <th className="text-left text-[9px] text-dim uppercase tracking-wider font-mono font-normal px-4 py-3">Title</th>
                <th className="text-left text-[9px] text-dim uppercase tracking-wider font-mono font-normal px-4 py-3">Phone</th>
                <th className="text-left text-[9px] text-dim uppercase tracking-wider font-mono font-normal px-4 py-3">Status</th>
                <th className="text-left text-[9px] text-dim uppercase tracking-wider font-mono font-normal px-4 py-3">AI Score</th>
                <th className="text-left text-[9px] text-dim uppercase tracking-wider font-mono font-normal px-4 py-3">Last Contact</th>
                <th className="text-left text-[9px] text-dim uppercase tracking-wider font-mono font-normal px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-white/[0.02] border-t border-white/[0.04]">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-surface3 flex items-center justify-center text-[11px] font-bold">
                        {lead.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="text-xs font-semibold">{lead.name}</div>
                        <div className="text-[10px] text-muted">{lead.company}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted">{lead.title}</td>
                  <td className="px-4 py-3 text-[11px] font-mono text-muted">{lead.phone}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[9px] font-semibold uppercase font-mono
                      ${lead.status === 'converted' ? 'bg-success/[0.12] text-success' : ''}
                      ${lead.status === 'interested' ? 'bg-accent/[0.12] text-accent' : ''}
                      ${lead.status === 'contacted' ? 'bg-warning/10 text-warning' : ''}
                      ${lead.status === 'new' ? 'bg-white/5 text-muted' : ''}
                      ${lead.status === 'not_interested' ? 'bg-danger/[0.12] text-danger' : ''}
                    `}>
                      {lead.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1 bg-surface3 rounded-full w-[50px] overflow-hidden">
                        <div className="h-full rounded-full" style={{
                          width: `${lead.score}%`,
                          background: lead.score > 70 ? '#00e5a0' : lead.score > 40 ? '#ffc107' : '#ff4757'
                        }} />
                      </div>
                      <span className="text-[10px] font-mono text-muted">{lead.score}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[11px] text-muted">{lead.lastContact}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <button className="px-2 py-1 rounded text-[9px] font-semibold text-accent border border-accent/30 hover:bg-accent/10 transition-all">
                        📞 Call
                      </button>
                      <button 
                        onClick={() => handleAIEnrich(lead.id)}
                        className="px-2 py-1 rounded text-[9px] font-semibold text-accent2 border border-accent2/30 hover:bg-accent2/10 transition-all"
                      >
                        🤖 Enrich
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
