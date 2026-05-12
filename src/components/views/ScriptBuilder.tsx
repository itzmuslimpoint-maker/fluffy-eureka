'use client'

import { useState } from 'react'

interface ScriptNode {
  id: string
  type: 'opening' | 'discovery' | 'pitch' | 'objection' | 'closing' | 'fallback'
  title: string
  content: string
  branches: { condition: string; nextNodeId: string }[]
}

const defaultScript: ScriptNode[] = [
  {
    id: 'opening',
    type: 'opening',
    title: 'Opening Pitch',
    content: 'Hi {{lead_name}}, this is {{ai_name}} from {{company}}. I noticed that {{company_trigger}} and wanted to reach out because...',
    branches: [
      { condition: 'Lead is receptive', nextNodeId: 'discovery' },
      { condition: 'Lead is busy', nextNodeId: 'fallback_busy' },
      { condition: 'Lead asks who this is', nextNodeId: 'intro_expand' },
    ]
  },
  {
    id: 'discovery',
    type: 'discovery',
    title: 'Discovery Questions',
    content: 'That\'s great to hear. I\'m curious — what does your current {{pain_area}} process look like? Are you using any tools for that today?',
    branches: [
      { condition: 'Has existing solution', nextNodeId: 'competitive' },
      { condition: 'No current solution', nextNodeId: 'pitch' },
      { condition: 'Not interested', nextNodeId: 'objection_not_interested' },
    ]
  },
  {
    id: 'pitch',
    type: 'pitch',
    title: 'Value Proposition',
    content: 'Based on what you\'ve shared, our platform could help {{company_name}} by {{value_prop}}. Companies similar to yours have seen {{social_proof_stat}}.',
    branches: [
      { condition: 'Interested in demo', nextNodeId: 'closing' },
      { condition: 'Price objection', nextNodeId: 'objection_price' },
      { condition: 'Timing objection', nextNodeId: 'objection_timing' },
    ]
  },
  {
    id: 'objection_price',
    type: 'objection',
    title: 'Price Objection Handler',
    content: 'I completely understand budget is important. Let me ask — if we could show you {{roi_metric}} in the first {{time_period}}, would that make the investment worthwhile?',
    branches: [
      { condition: 'Yes, proceed', nextNodeId: 'closing' },
      { condition: 'Still hesitant', nextNodeId: 'fallback_followup' },
    ]
  },
  {
    id: 'closing',
    type: 'closing',
    title: 'Closing / Next Steps',
    content: 'Excellent! I\'d love to get you set up with a {{offer_type}}. Would {{suggested_time}} work for a quick {{meeting_type}}? I\'ll send over a calendar invite right after this call.',
    branches: [
      { condition: 'Confirms meeting', nextNodeId: 'end_success' },
      { condition: 'Needs to check calendar', nextNodeId: 'fallback_followup' },
    ]
  },
]

export default function ScriptBuilder() {
  const [script, setScript] = useState<ScriptNode[]>(defaultScript)
  const [selectedNode, setSelectedNode] = useState<ScriptNode | null>(defaultScript[0])
  const [aiPrompt, setAiPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const handleAIGenerate = async () => {
    if (!aiPrompt.trim()) return
    setIsGenerating(true)
    
    try {
      const res = await fetch('/api/ai/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          prompt: aiPrompt,
          existingScript: script,
          nodeType: selectedNode?.type 
        }),
      })
      
      if (res.ok) {
        const data = await res.json()
        if (selectedNode && data.content) {
          setSelectedNode({ ...selectedNode, content: data.content })
          setScript(script.map(n => n.id === selectedNode.id ? { ...n, content: data.content } : n))
        }
      }
    } catch (err) {
      console.error('Generation failed:', err)
    }
    
    setIsGenerating(false)
    setAiPrompt('')
  }

  const handleNodeContentChange = (content: string) => {
    if (!selectedNode) return
    const updated = { ...selectedNode, content }
    setSelectedNode(updated)
    setScript(script.map(n => n.id === selectedNode.id ? updated : n))
  }

  const typeColors: Record<string, string> = {
    opening: 'border-accent text-accent',
    discovery: 'border-warning text-warning',
    pitch: 'border-success text-success',
    objection: 'border-danger text-danger',
    closing: 'border-accent2 text-accent2',
    fallback: 'border-muted text-muted',
  }

  return (
    <div className="animate-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold">AI Script Builder</h2>
          <p className="text-xs text-muted font-mono">Design dynamic conversation flows with AI-powered suggestions</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-lg text-xs font-semibold text-muted border border-white/[0.12] hover:text-white transition-all">
            📥 Import Script
          </button>
          <button className="px-4 py-2 rounded-lg text-xs font-semibold bg-accent text-black hover:bg-[#00bcdc] transition-all">
            💾 Save Script
          </button>
        </div>
      </div>

      <div className="grid grid-cols-[280px_1fr_300px] gap-4 h-[calc(100vh-200px)]">
        {/* Script Flow */}
        <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-white/[0.06]">
            <div className="text-[11px] font-bold">Conversation Flow</div>
            <div className="text-[9px] text-muted font-mono">click to edit nodes</div>
          </div>
          <div className="p-3 space-y-2 overflow-y-auto h-[calc(100%-60px)]">
            {script.map((node, i) => (
              <div key={node.id}>
                <div
                  onClick={() => setSelectedNode(node)}
                  className={`p-3 rounded-lg cursor-pointer border transition-all
                    ${selectedNode?.id === node.id ? 'bg-surface2 border-accent/40' : 'bg-surface2/50 border-white/[0.06] hover:border-white/[0.12]'}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded border ${typeColors[node.type]}`}>
                      {node.type}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold">{node.title}</div>
                  <div className="text-[9px] text-muted mt-1 line-clamp-2">{node.content.substring(0, 60)}...</div>
                </div>
                {i < script.length - 1 && (
                  <div className="flex justify-center py-1">
                    <div className="w-px h-4 bg-white/10" />
                  </div>
                )}
              </div>
            ))}
            <button className="w-full p-3 rounded-lg border border-dashed border-white/[0.12] text-[11px] text-muted hover:border-accent/40 hover:text-accent transition-all">
              + Add Node
            </button>
          </div>
        </div>

        {/* Editor */}
        <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-white/[0.06]">
            <div className="text-sm font-bold">{selectedNode?.title || 'Select a node'}</div>
            <div className="text-[10px] text-muted font-mono mt-0.5">
              Variables: {'{{lead_name}}, {{company}}, {{ai_name}}, {{pain_area}}'}
            </div>
          </div>
          <div className="flex-1 p-5">
            {selectedNode && (
              <>
                <label className="block text-[10px] text-muted font-mono uppercase tracking-wider mb-2">Script Content</label>
                <textarea
                  value={selectedNode.content}
                  onChange={(e) => handleNodeContentChange(e.target.value)}
                  className="w-full h-32 bg-surface2 border border-white/[0.12] rounded-lg px-4 py-3 text-xs text-white outline-none focus:border-accent transition-colors resize-none font-mono leading-relaxed"
                />

                <label className="block text-[10px] text-muted font-mono uppercase tracking-wider mb-2 mt-4">Branching Conditions</label>
                <div className="space-y-2">
                  {selectedNode.branches.map((branch, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 bg-surface2 border border-white/[0.06] rounded-lg">
                      <span className="text-[10px] text-muted">IF:</span>
                      <input
                        value={branch.condition}
                        className="flex-1 bg-transparent text-xs text-white outline-none"
                        readOnly
                      />
                      <span className="text-[10px] text-accent font-mono">→ {branch.nextNodeId}</span>
                    </div>
                  ))}
                </div>

                {/* Tone & Style Settings */}
                <div className="mt-4 pt-4 border-t border-white/[0.06]">
                  <label className="block text-[10px] text-muted font-mono uppercase tracking-wider mb-2">Tone Settings</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Professional', 'Friendly', 'Urgent'].map((tone) => (
                      <button key={tone} className="px-3 py-2 rounded-lg text-[10px] font-semibold bg-surface2 border border-white/[0.06] text-muted hover:border-accent/30 hover:text-white transition-all">
                        {tone}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* AI Assistant */}
        <div className="bg-surface border border-white/[0.06] rounded-xl overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-white/[0.06]">
            <div className="text-[11px] font-bold flex items-center gap-2">🤖 AI Script Assistant</div>
            <div className="text-[9px] text-muted font-mono">powered by GPT-4</div>
          </div>
          <div className="flex-1 p-4 flex flex-col">
            <div className="flex-1 space-y-3 overflow-y-auto mb-4">
              <div className="p-3 bg-accent/5 border border-accent/20 rounded-lg">
                <div className="text-[10px] text-accent font-mono mb-1">💡 Tip</div>
                <div className="text-xs text-white/80">Ask me to rewrite this script section, handle a specific objection, or generate variations for A/B testing.</div>
              </div>
              <div className="p-3 bg-surface2 border border-white/[0.06] rounded-lg">
                <div className="text-[10px] text-muted font-mono mb-1">Suggested prompts:</div>
                <div className="space-y-1.5 mt-2">
                  {[
                    'Make this more conversational',
                    'Add a sense of urgency',
                    'Handle "send me an email" objection',
                    'Generate 3 A/B variants',
                  ].map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => setAiPrompt(prompt)}
                      className="block w-full text-left px-2.5 py-1.5 rounded text-[10px] text-muted hover:text-white hover:bg-surface3 transition-all"
                    >
                      → {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAIGenerate()}
                placeholder="Ask AI to improve this script..."
                className="flex-1 bg-surface2 border border-white/[0.12] rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-accent transition-colors"
              />
              <button 
                onClick={handleAIGenerate}
                disabled={isGenerating}
                className="px-3 py-2 rounded-lg text-xs font-semibold bg-accent text-black hover:bg-[#00bcdc] transition-all disabled:opacity-50"
              >
                {isGenerating ? '...' : '✨'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
