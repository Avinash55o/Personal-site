import React from 'react'

export const SkillsContent: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 text-slate-800">
      <h2 className="text-3xl font-extrabold tracking-widest text-slate-950 uppercase border-b border-slate-900/10 pb-3">
        Tech Stack
      </h2>
      <div className="flex flex-col gap-5">
        <div>
          <h3 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase mb-2">Core AI & Data Science</h3>
          <div className="flex flex-wrap gap-2">
            {['Python', 'PyTorch', 'Large Language Models', 'LangChain', 'CrewAI', 'Vector Databases', 'HuggingFace'].map((s) => (
              <span key={s} className="text-xs font-medium bg-slate-950/5 text-slate-800 px-3 py-1 rounded-lg border border-slate-900/5">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase mb-2">Engineering & Frontend</h3>
          <div className="flex flex-wrap gap-2">
            {['TypeScript', 'React', 'Vite', 'Node.js', 'Go', 'Tailwind CSS', 'PostgreSQL', 'Docker'].map((s) => (
              <span key={s} className="text-xs font-medium bg-slate-950/5 text-slate-800 px-3 py-1 rounded-lg border border-slate-900/5">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-extrabold tracking-widest text-slate-400 uppercase mb-2">Creative & Tools</h3>
          <div className="flex flex-wrap gap-2">
            {['Stable Diffusion', 'Figma', 'Digital Sketching', 'Git', 'Linux'].map((s) => (
              <span key={s} className="text-xs font-medium bg-slate-950/5 text-slate-800 px-3 py-1 rounded-lg border border-slate-900/5">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
