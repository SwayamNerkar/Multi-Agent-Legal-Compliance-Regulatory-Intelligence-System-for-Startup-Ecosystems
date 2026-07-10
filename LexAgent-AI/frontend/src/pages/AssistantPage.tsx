import { Bot, Sparkles, Zap } from 'lucide-react'
import { ChatPanel } from '../components/ChatPanel'

const suggestedPrompts = ['Summarize investor obligations', 'Surface non-standard clauses', 'Draft a board update']

export function AssistantPage() {
  return (
    <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
        <div className="flex items-center gap-2 text-fuchsia-200">
          <Bot className="h-4 w-4" />
          <p className="text-sm font-semibold">AI legal copilot</p>
        </div>
        <h2 className="mt-4 text-2xl font-semibold text-white">Ask anything about your legal stack.</h2>
        <p className="mt-3 text-sm text-slate-400">
          The assistant can explain obligations, compare clauses, and produce concise executive summaries for your team.
        </p>
        <div className="mt-6 space-y-3">
          {suggestedPrompts.map((prompt) => (
            <div key={prompt} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-slate-300">
              <Zap className="h-4 w-4 text-fuchsia-300" />
              {prompt}
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-[24px] border border-fuchsia-500/20 bg-fuchsia-500/10 p-4 text-sm text-slate-300">
          <div className="flex items-center gap-2 text-fuchsia-200">
            <Sparkles className="h-4 w-4" />
            Live insight
          </div>
          <p className="mt-2">Three advisory actions are highlighted by the latest risk scan.</p>
        </div>
      </div>

      <ChatPanel />
    </div>
  )
}
