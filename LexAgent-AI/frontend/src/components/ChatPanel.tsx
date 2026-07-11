import { useState } from 'react'
import { motion } from 'framer-motion'
import { SendHorizonal, Sparkles } from 'lucide-react'

type Message = {
  id: number
  role: 'assistant' | 'user'
  text: string
}

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      text: 'I reviewed your latest funding docs. There are 3 clauses that need legal review before the next board meeting.',
    },
    {
      id: 2,
      role: 'user',
      text: 'Summarize the highest-risk items in plain English.',
    },
  ])
  const [draft, setDraft] = useState('')

  const handleSend = async () => {
    const userQuery = draft.trim()
    if (!userQuery) return

    const userMessageId = Date.now()
    const assistantMessageId = userMessageId + 1

    setMessages((prev) => [
      ...prev,
      { id: userMessageId, role: 'user', text: userQuery },
      { id: assistantMessageId, role: 'assistant', text: 'Thinking...' },
    ])
    setDraft('')

    try {
      const response = await fetch('http://127.0.0.1:8000/api/v1/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userQuery }),
      })
      if (!response.ok) {
        throw new Error('Copilot response error')
      }
      const data = await response.json()
      setMessages((prev) =>
        prev.map((msg) => (msg.id === assistantMessageId ? { ...msg, text: data.response } : msg))
      )
    } catch (error) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId ? { ...msg, text: 'Sorry, I encountered an error connecting to my server.' } : msg
        )
      )
    }
  }

  return (
    <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-4 shadow-[0_18px_50px_rgba(15,23,42,0.25)] backdrop-blur">
      <div className="mb-4 flex items-center gap-3 rounded-2xl border border-fuchsia-500/20 bg-fuchsia-500/10 p-3">
        <div className="rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-500 p-2 text-white">
          <Sparkles className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Compliance co-pilot</p>
          <p className="text-xs text-slate-400">Real-time policy reasoning</p>
        </div>
      </div>

      <div className="space-y-3">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
              message.role === 'assistant'
                ? 'bg-white/10 text-slate-100'
                : 'ml-auto bg-gradient-to-r from-fuchsia-500 to-violet-500 text-white'
            }`}
          >
            {message.text}
          </motion.div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-2">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => event.key === 'Enter' && handleSend()}
          className="flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none"
          placeholder="Ask about privacy, IP, or funding obligations"
        />
        <button onClick={handleSend} className="rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-500 p-2 text-white">
          <SendHorizonal className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
