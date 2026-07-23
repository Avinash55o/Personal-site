import React from 'react'
import type { GitHubProject } from '../utils/githubUtils'
import { ProjectsContent } from './modal-content/ProjectsContent'
import { ExperienceContent } from './modal-content/ExperienceContent'

interface MobileHomeSectionsProps {
  featuredProjects: GitHubProject[]
}

// Inline home-page sections for mobile — Projects and Experience live directly
// on the landing scroll instead of behind a menu, like a traditional portfolio page.
export const MobileHomeSections: React.FC<MobileHomeSectionsProps> = ({ featuredProjects }) => {
  return (
    <div className="relative z-10 bg-[#FAF5E8] px-5 pt-10 pb-8 flex flex-col gap-10">
      <ProjectsContent featuredProjects={featuredProjects} />
      <ExperienceContent />
    </div>
  )
}
