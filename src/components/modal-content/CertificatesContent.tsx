import React from 'react'

interface Certificate {
  url: string
  title: string
  description: string
}

interface CertificatesContentProps {
  certificates: Certificate[]
  activeIdx: number
  setActiveIdx: (idx: number) => void
}

export const CertificatesContent: React.FC<CertificatesContentProps> = ({
  certificates,
  activeIdx,
  setActiveIdx,
}) => {
  return (
    <div className="flex flex-col gap-6 text-slate-800">
      <h2 className="text-3xl font-extrabold tracking-widest text-slate-950 uppercase border-b border-slate-900/10 pb-3">
        Credentials & Certifications
      </h2>
      
      {/* Active Certificate Showcase */}
      <div className="relative flex flex-col items-center bg-white/40 border border-slate-900/5 rounded-xl p-4 shadow-sm group">
        <div className="relative w-full aspect-[4/3] flex items-center justify-center bg-slate-950/5 rounded-lg overflow-hidden border border-slate-900/5">
          <img 
            src={certificates[activeIdx].url} 
            alt={certificates[activeIdx].title} 
            className="max-w-full max-h-full object-contain animate-fade-in"
          />
          
          {/* Left/Right Carousel Controls */}
          <button
            onClick={() => setActiveIdx((activeIdx - 1 + certificates.length) % certificates.length)}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-950/80 hover:bg-slate-950 text-white flex items-center justify-center cursor-pointer transition-colors shadow-md select-none text-sm font-bold"
          >
            ◀
          </button>
          <button
            onClick={() => setActiveIdx((activeIdx + 1) % certificates.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-950/80 hover:bg-slate-950 text-white flex items-center justify-center cursor-pointer transition-colors shadow-md select-none text-sm font-bold"
          >
            ▶
          </button>
        </div>

        {/* Title & Description */}
        <div className="mt-4 text-center px-2">
          <h3 className="font-bold text-slate-950 text-lg leading-tight">
            {certificates[activeIdx].title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
            {certificates[activeIdx].description}
          </p>
        </div>
      </div>

      {/* Thumbnails grid */}
      <div className="flex flex-col gap-2">
        <h4 className="text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">
          All Achievements ({certificates.length})
        </h4>
        <div className="grid grid-cols-5 gap-2">
          {certificates.map((cert, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`aspect-[4/3] rounded-lg overflow-hidden border bg-white/60 p-0.5 transition-all hover:scale-105 cursor-pointer flex items-center justify-center ${
                activeIdx === idx 
                  ? 'border-teal-500 ring-2 ring-teal-500/20 scale-102 shadow-sm' 
                  : 'border-slate-900/10 hover:border-slate-900/25'
              }`}
            >
              <img 
                src={cert.url} 
                alt={cert.title} 
                className="w-full h-full object-contain rounded-md"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
