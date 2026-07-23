import React from 'react'

interface ExperienceEntry {
  role: string
  company: string
  period: string
  bullets: string[]
  tags: string[]
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    role: 'Software Engineer',
    company: 'Galvinus',
    period: 'Mar 2026 – Jun 2026',
    bullets: [
      'Built a scalable, cloud-based CRM platform that centralizes customer data and automates key business workflows.',
      'Handled full-stack development tasks, focusing on responsive UI components and robust backend services.',
    ],
    tags: ['React', 'Node.js', 'CRM', 'Full-Stack'],
  },
  {
    role: 'AI Research Intern',
    company: 'National Institute of Technology (NIT) Agartala',
    period: 'Jun 2025 – Jul 2025',
    bullets: [
      'Collaborated with a 9-member research team to develop "Fast-Track," an automated attendance system using Python and OpenCV.',
      'Contributed to the face detection module, writing scripts to capture real-time video feeds and match user data against a local database.',
      'Assisted in integrating software logic with Arduino hardware to provide physical feedback (LED indicators) upon successful attendance logging.',
    ],
    tags: ['Python', 'OpenCV', 'Arduino', 'Research'],
  },
  {
    role: 'Web Developer Intern',
    company: 'Gratia Technology Pvt. Ltd, Guwahati',
    period: 'Nov 2024 – Jan 2025',
    bullets: [
      'Built and delivered a Task Management Dashboard using React.js as a primary internship deliverable.',
      'Implemented core functionality including task creation, status updates, and deletion, ensuring smooth state management across the application.',
      'Designed a responsive UI to visualize workflow progress, demonstrating clean component architecture and prop-drilling logic.',
    ],
    tags: ['React.js', 'UI/UX', 'State Management'],
  },
]

interface ExperienceContentProps {
  /** Smaller cards for the mobile home page — desktop modal is unaffected. */
  compact?: boolean
}

export const ExperienceContent: React.FC<ExperienceContentProps> = ({ compact = false }) => {
  return (
    <div className="flex flex-col gap-6 text-slate-800">
      {/* Title with hand-drawn SVG double underline */}
      <div className="relative pb-2">
        <h2 className="text-3xl font-extrabold tracking-widest text-slate-950 uppercase font-mono">
          Experience
        </h2>
        <svg className="w-48 h-3 text-slate-900 mt-1" viewBox="0 0 200 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 8C45 6.5 86 5 196 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M12 10C55 8.5 98 7.5 188 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      </div>

      <div className={`flex flex-col ${compact ? 'gap-3' : 'gap-4'}`}>
        {EXPERIENCE.map((entry) => (
          <div
            key={`${entry.company}-${entry.period}`}
            className={`sketchy-card sketchy-card-hover flex flex-col ${compact ? 'p-3 gap-2' : 'p-5 gap-3'}`}
          >
            <div className="flex flex-wrap justify-between items-start gap-2">
              <div>
                <h3 className={`font-bold tracking-tight text-slate-950 font-mono ${compact ? 'text-sm' : 'text-lg'}`}>
                  {entry.role}
                </h3>
                <p className={`text-teal-700 font-semibold ${compact ? 'text-[11px]' : 'text-xs sm:text-sm'}`}>
                  {entry.company}
                </p>
              </div>
              <span className={`font-bold text-slate-500 font-mono uppercase tracking-wider bg-slate-950/5 rounded-lg whitespace-nowrap ${compact ? 'text-[9px] px-2 py-0.5' : 'text-[10px] px-2.5 py-1'}`}>
                {entry.period}
              </span>
            </div>

            <ul className={`flex flex-col list-disc pl-4 ${compact ? 'gap-1' : 'gap-1.5'}`}>
              {entry.bullets.map((bullet, idx) => (
                <li key={idx} className={`text-slate-700 font-sans font-medium ${compact ? 'text-[11px] leading-snug' : 'text-xs sm:text-sm leading-relaxed'}`}>
                  {bullet}
                </li>
              ))}
            </ul>

            <div className={`flex flex-wrap gap-2 ${compact ? '' : 'pt-1'}`}>
              {(compact ? entry.tags.slice(0, 3) : entry.tags).map((tag) => (
                <span
                  key={tag}
                  className={`sketchy-tag sketchy-tag-hover text-slate-700 font-semibold font-mono ${compact ? 'text-[9px] px-2 py-0.5' : 'text-[10px] px-2.5 py-1'}`}
                >
                  #{tag.replace(/\s+/g, '')}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
