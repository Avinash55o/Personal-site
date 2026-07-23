import React, { useState, useRef, useEffect } from 'react'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

const SUGGESTED_PROMPTS = [
  'What has Avinash worked on recently?',
  "What's his tech stack?",
  'How can I get in touch?',
]

export const AgentChatContent: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: "Hey, I'm Avinash's site agent. Ask me anything about his experience, skills, or projects.",
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isLoading])

  const sendMessage = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || isLoading) return

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', content: trimmed }]
    setMessages(nextMessages)
    setInput('')
    setError(null)
    setIsLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      })

      let data: { reply?: string; error?: string }
      try {
        data = await res.json()
      } catch {
        throw new Error('The agent is temporarily unavailable.')
      }

      if (!res.ok || !data.reply) throw new Error(data.error || 'The agent is temporarily unavailable.')
      setMessages([...nextMessages, { role: 'assistant', content: data.reply }])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The agent is temporarily unavailable.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <div className="flex flex-col gap-4 text-slate-800">
      <div className="relative pb-2">
        <h2 className="text-3xl font-extrabold tracking-widest text-slate-950 uppercase font-mono">
          Agent
        </h2>
        <svg className="w-48 h-3 text-slate-900 mt-1" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 8C45 6.5 86 5 196 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 10C55 8.5 98 7.5 188 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        </svg>
        <p className="text-xs text-slate-500 mt-2 font-mono">
          Ask this agent anything about Avinash — it only knows what's public on this site.
        </p>
      </div>

      {/* Message history */}
      <div
        ref={scrollRef}
        className="flex flex-col gap-3 h-80 overflow-y-auto no-scrollbar border border-slate-900/10 rounded-sm bg-white/40 p-3"
      >
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`max-w-[85%] text-xs sm:text-sm leading-relaxed px-3 py-2 rounded-sm font-sans font-medium ${
              m.role === 'user'
                ? 'self-end bg-slate-950 text-teal-300'
                : 'self-start bg-slate-950/5 text-slate-800 border border-slate-900/10'
            }`}
          >
            {m.content}
          </div>
        ))}
        {isLoading && (
          <div className="self-start max-w-[85%] text-xs px-3 py-2 rounded-sm bg-slate-950/5 border border-slate-900/10 text-slate-500 font-mono animate-pulse">
            thinking…
          </div>
        )}
      </div>

      {error && (
        <p className="text-[11px] text-red-500 font-mono">{error}</p>
      )}

      {/* Suggested prompts (only before the conversation grows) */}
      {messages.length === 1 && (
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              onClick={() => sendMessage(prompt)}
              className="sketchy-tag sketchy-tag-hover text-[10px] text-slate-700 px-2.5 py-1 font-semibold font-mono cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Avinash…"
          disabled={isLoading}
          className="flex-grow px-3 py-2 bg-white border border-slate-900/15 rounded-sm text-xs sm:text-sm focus:outline-none focus:border-teal-500 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="px-4 py-2 bg-slate-950 text-teal-400 rounded-sm font-bold text-xs uppercase tracking-wider cursor-pointer hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Send
        </button>
      </form>
    </div>
  )
}
