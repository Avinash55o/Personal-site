import React from 'react'

interface AgentFabProps {
  onClick: () => void
}

// Floating circular trigger for the Agent chat, using the same robot art as the
// desktop "Agent Hologram" billboard so the two stay visually linked.
export const AgentFab: React.FC<AgentFabProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      aria-label="Chat with Avinash's AI agent"
      className="fixed bottom-6 right-5 z-30 w-16 h-16 rounded-full overflow-hidden border-2 border-slate-900/70 shadow-xl bg-slate-950 cursor-pointer active:scale-95 transition-transform"
    >
      <img src="/robo.png" alt="Chat with the agent" className="w-full h-full object-cover" />
    </button>
  )
}
