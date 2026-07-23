import React from 'react'

interface AboutContentProps {
  onNavigate?: (section: string) => void
}

export const AboutContent: React.FC<AboutContentProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col gap-5 text-slate-800">
      {/* Title with hand-drawn SVG double underline */}
      <div className="relative pb-2">
        <h2 className="text-3xl font-extrabold tracking-widest text-slate-950 uppercase font-mono">
          About Me
        </h2>
        <svg className="w-48 h-3 text-slate-900 mt-1" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 8C45 6.5 86 5 196 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 10C55 8.5 98 7.5 188 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-xl font-bold tracking-tight text-slate-950 font-mono">
          Hi, I'm Avinash.
        </h3>
        <p className="text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed font-sans font-medium">
          I build agentic AI systems. I focus on the engineering side of AI—stitching together language models, custom tooling, and robust full-stack architecture to create autonomous agents that actually solve real-world problems.
        </p>
      </div>

      {/* Hand-drawn sketchy horizontal line */}
      <div className="my-2 opacity-25">
        <svg className="w-full h-1 text-slate-900" viewBox="0 0 400 4" fill="none" preserveAspectRatio="none">
          <path d="M0 2C130 1.5 260 2.5 400 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="flex flex-wrap justify-between items-center gap-4">
        {/* Core Focus tags matching project tags */}
        <div className="flex flex-wrap gap-2">
          {['Agentic Systems', 'LLM Orchestration', 'Custom AI Tools', 'Full-Stack Architecture'].map((focus) => (
            <span
              key={focus}
              className="sketchy-tag sketchy-tag-hover text-[10px] text-slate-700 px-2.5 py-1 font-semibold font-mono"
            >
              #{focus.replace(/\s+/g, '')}
            </span>
          ))}
        </div>

        {/* Navigation Buttons inside the card footer styled as sketchy wobbly buttons */}
        {onNavigate && (
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('projects')}
              className="sketchy-tag sketchy-tag-hover px-3 py-1.5 text-xs font-bold text-slate-800 hover:text-teal-700 font-mono transition-colors cursor-pointer bg-white/40 active:scale-95 shadow-sm"
            >
              Projects →
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="sketchy-tag sketchy-tag-hover px-3 py-1.5 text-xs font-bold text-slate-800 hover:text-teal-700 font-mono transition-colors cursor-pointer bg-white/40 active:scale-95 shadow-sm"
            >
              Contact →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
