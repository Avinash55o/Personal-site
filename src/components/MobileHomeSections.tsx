import React from 'react'
import type { GitHubProject } from '../utils/githubUtils'
import { MobileProjectsCarousel } from './MobileProjectsCarousel'
import { ExperienceContent } from './modal-content/ExperienceContent'

interface MobileHomeSectionsProps {
  featuredProjects: GitHubProject[]
  onViewAllProjects: () => void
}

// Inline home-page sections for mobile — Projects and Experience live directly
// on the landing scroll instead of behind a menu, like a traditional portfolio page.
export const MobileHomeSections: React.FC<MobileHomeSectionsProps> = ({
  featuredProjects,
  onViewAllProjects,
}) => {
  return (
    <div className="relative z-10 bg-[#FAF5E8] px-5 pt-10 pb-28 flex flex-col gap-8">
      <MobileProjectsCarousel featuredProjects={featuredProjects} onViewAll={onViewAllProjects} />
      <ExperienceContent compact />
    </div>
  )
}
