import React from 'react'
import type { GitHubProject } from '../../utils/githubUtils'

interface ProjectsContentProps {
  featuredProjects: GitHubProject[]
}

export const ProjectsContent: React.FC<ProjectsContentProps> = ({ featuredProjects }) => {
  return (
    <div className="flex flex-col gap-5 text-slate-800">
      {/* Title with hand-drawn SVG double underline */}
      <div className="relative pb-2">
        <h2 className="text-3xl font-extrabold tracking-widest text-slate-950 uppercase font-mono">
        Projects
        </h2>
        <svg className="w-48 h-3 text-slate-900 mt-1" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 8C45 6.5 86 5 196 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 10C55 8.5 98 7.5 188 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      </div>

      {/* Projects Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-4">
        {featuredProjects.length > 0 ? (
          featuredProjects.map((proj) => (
            <a
              key={proj.id}
              href={proj.url}
              target="_blank"
              rel="noreferrer"
              className="sketchy-card sketchy-card-hover p-5 flex flex-col justify-between h-full group/card"
            >
              <div>
                <div className="flex justify-between items-start gap-4">
                  <h3 className="text-xl font-bold tracking-tight text-slate-950 group-hover/card:text-teal-700 transition-colors font-mono">
                    {proj.title}
                  </h3>
                  {proj.stars > 0 && (
                    <span className="text-[10px] font-bold text-teal-700 bg-teal-50 border-2 border-slate-900 px-2.5 py-0.5 rounded-[120px_15px_100px_15px/15px_100px_15px_120px] flex items-center gap-1 shadow-[1.5px_2px_0px_0px_rgba(30,41,59,1)] font-mono shrink-0">
                      ★ {proj.stars}
                    </span>
                  )}
                </div>
                
                <p className="text-xs sm:text-sm text-slate-700 mt-2.5 leading-relaxed font-sans font-medium">
                  {proj.description}
                </p>
              </div>

              <div>
                {/* Hand-drawn sketchy horizontal line */}
                <div className="my-3 opacity-25">
                  <svg className="w-full h-1 text-slate-900" viewBox="0 0 400 4" fill="none" preserveAspectRatio="none">
                    <path d="M0 2C130 1.5 260 2.5 400 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>

                <div className="flex flex-wrap justify-between items-center gap-3">
                  <div className="flex flex-wrap gap-2">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="sketchy-tag sketchy-tag-hover text-[10px] text-slate-700 px-2 py-0.5 font-semibold font-mono"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] text-slate-500 font-mono">
                      Updated {new Date(proj.updatedAt).toLocaleDateString()}
                    </span>
                    <span className="text-slate-800 group-hover/card:translate-x-1 transition-transform group-hover/card:text-teal-700 text-sm font-bold font-mono">
                      →
                    </span>
                  </div>
                </div>
              </div>
            </a>
          ))
        ) : (
          <div className="col-span-full text-center py-8 text-slate-500 font-mono text-sm border-2 border-dashed border-slate-300 rounded-[15px] p-6 bg-white/20">
            No projects found.
          </div>
        )}
      </div>
    </div>
  )
}


