import React from 'react'
import type { GitHubProject } from '../utils/githubUtils'

interface MobileProjectsCarouselProps {
  featuredProjects: GitHubProject[]
  onViewAll: () => void
}

// Horizontal swipeable strip for the mobile home page — a taste of the best
// projects instead of the full list, with a way to see everything if wanted.
export const MobileProjectsCarousel: React.FC<MobileProjectsCarouselProps> = ({
  featuredProjects,
  onViewAll,
}) => {
  const preview = featuredProjects.slice(0, 4)

  return (
    <div className="flex flex-col gap-3 text-slate-800">
      <div className="relative pb-2">
        <h2 className="text-3xl font-extrabold tracking-widest text-slate-950 uppercase font-mono">
          Projects
        </h2>
        <svg className="w-48 h-3 text-slate-900 mt-1" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 8C45 6.5 86 5 196 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 10C55 8.5 98 7.5 188 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      </div>

      {preview.length > 0 ? (
        <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-5 px-5 pb-1">
          {preview.map((proj) => (
            <a
              key={proj.id}
              href={proj.url}
              target="_blank"
              rel="noreferrer"
              className="sketchy-card sketchy-card-hover shrink-0 w-[78%] snap-start p-3 flex flex-col justify-between group/card"
            >
              <div>
                <div className="flex justify-between items-start gap-3">
                  <h3 className="text-sm font-bold tracking-tight text-slate-950 group-hover/card:text-teal-700 transition-colors font-mono">
                    {proj.title}
                  </h3>
                  {proj.stars > 0 && (
                    <span className="text-[9px] font-bold text-teal-700 bg-teal-50 border-2 border-slate-900 px-1.5 rounded-[120px_15px_100px_15px/15px_100px_15px_120px] flex items-center gap-1 shadow-[1.5px_2px_0px_0px_rgba(30,41,59,1)] font-mono shrink-0">
                      ★ {proj.stars}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-700 mt-1.5 leading-relaxed font-sans font-medium line-clamp-2">
                  {proj.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {proj.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="sketchy-tag sketchy-tag-hover text-[9px] text-slate-700 px-1.5 py-0.5 font-semibold font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="text-center py-6 text-slate-500 font-mono text-sm border-2 border-dashed border-slate-300 rounded-[15px] bg-white/20">
          No projects found.
        </div>
      )}

      <button
        onClick={onViewAll}
        className="self-start text-xs font-bold text-teal-700 hover:text-teal-800 font-mono cursor-pointer"
      >
        View all projects →
      </button>
    </div>
  )
}
