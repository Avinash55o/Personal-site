import React, { useState } from 'react'

export const ContactContent: React.FC = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault()
    navigator.clipboard.writeText('contact@avinashboruah.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col gap-6 text-slate-800">
      {/* Title with hand-drawn SVG double underline */}
      <div className="relative pb-2">
        <h2 className="text-3xl font-extrabold tracking-widest text-slate-950 uppercase font-mono">
          Let's Connect
        </h2>
        <svg className="w-56 h-3 text-slate-900 mt-1" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 8C45 6.5 86 5 196 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 10C55 8.5 98 7.5 188 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      </div>

      <p className="text-sm sm:text-base leading-relaxed text-slate-700 font-sans font-medium">
        Always open for discussions about autonomous multi-agent engineering, LLM pipeline integrations, or general technology optimization. Reach out through any of these nodes.
      </p>

      {/* Grid of Social Channels (Sketchy Cards - 4 columns) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-2">
        {/* Email Card (with click-to-copy) */}
        <a
          href="mailto:contact@avinashboruah.com"
          onClick={handleCopyEmail}
          className="sketchy-card sketchy-card-hover p-4 flex flex-col items-center justify-center gap-3 text-center cursor-pointer group/card h-36"
        >
          <div className="text-slate-950 group-hover/card:text-teal-700 transition-colors">
            <svg className="w-8 h-8 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </div>
          <div>
            <h3 className="font-bold tracking-tight text-xs text-slate-950 font-mono">Email</h3>
            <p className="text-[10px] text-slate-500 font-mono truncate max-w-[120px] mt-1">
              {copied ? 'Copied! 📋' : 'Click to Copy'}
            </p>
          </div>
        </a>

        {/* GitHub Card */}
        <a
          href="https://github.com/avinashboruah"
          target="_blank"
          rel="noreferrer"
          className="sketchy-card sketchy-card-hover p-4 flex flex-col items-center justify-center gap-3 text-center cursor-pointer group/card h-36"
        >
          <div className="text-slate-950 group-hover/card:text-teal-700 transition-colors">
            <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
              <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
            </svg>
          </div>
          <div>
            <h3 className="font-bold tracking-tight text-xs text-slate-950 font-mono">GitHub</h3>
            <p className="text-[10px] text-slate-500 font-mono truncate max-w-[120px] mt-1">
              github/avinashboruah
            </p>
          </div>
        </a>

        {/* LinkedIn Card */}
        <a
          href="https://linkedin.com/in/avinashboruah"
          target="_blank"
          rel="noreferrer"
          className="sketchy-card sketchy-card-hover p-4 flex flex-col items-center justify-center gap-3 text-center cursor-pointer group/card h-36"
        >
          <div className="text-slate-950 group-hover/card:text-teal-700 transition-colors">
            <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </div>
          <div>
            <h3 className="font-bold tracking-tight text-xs text-slate-950 font-mono">LinkedIn</h3>
            <p className="text-[10px] text-slate-500 font-mono truncate max-w-[120px] mt-1">
              linkedin/avinashboruah
            </p>
          </div>
        </a>

        {/* Twitter/X Card */}
        <a
          href="https://x.com/avinash_boruah"
          target="_blank"
          rel="noreferrer"
          className="sketchy-card sketchy-card-hover p-4 flex flex-col items-center justify-center gap-3 text-center cursor-pointer group/card h-36"
        >
          <div className="text-slate-950 group-hover/card:text-teal-700 transition-colors">
            <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </div>
          <div>
            <h3 className="font-bold tracking-tight text-xs text-slate-950 font-mono">Twitter / X</h3>
            <p className="text-[10px] text-slate-500 font-mono truncate max-w-[120px] mt-1">
              x/avinash_boruah
            </p>
          </div>
        </a>
      </div>

      {/* Clean Footer diagnostics */}
      <div className="flex justify-between items-center text-[9px] font-mono border-t border-slate-900/10 pt-4 mt-1">
        <span className="text-slate-400 uppercase tracking-wider">Avinash Boruah © {new Date().getFullYear()}</span>
        <span className="text-slate-400">SECURE LINK: TLS 1.3</span>
      </div>
    </div>
  )
}
