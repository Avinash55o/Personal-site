export interface GitHubProject {
  id: string
  title: string
  description: string
  tags: string[]
  stars: number
  url: string
  updatedAt: string
}

// Fallback projects in case of rate-limiting or network issues
export const FALLBACK_PROJECTS: GitHubProject[] = [
  {
    id: 'neurocity',
    title: 'NeuroCity',
    description: 'An agent-based city simulation using LLMs to model daily resident behaviors and smart grid optimization.',
    tags: ['Python', 'CrewAI', 'React', 'Simulation'],
    stars: 12,
    url: 'https://github.com',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'visioncraft',
    title: 'VisionCraft',
    description: 'A real-time image generation pipeline with responsive prompt optimization and style transfers.',
    tags: ['PyTorch', 'Diffusers', 'FastAPI', 'Generative'],
    stars: 8,
    url: 'https://github.com',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'agentflow',
    title: 'AgentFlow',
    description: 'A visual playground for building and orchestrating multi-agent LLM teams.',
    tags: ['TypeScript', 'Go', 'Tailwind', 'Orchestrator'],
    stars: 18,
    url: 'https://github.com',
    updatedAt: new Date().toISOString()
  }
]

/**
 * Fetches all public repositories for a given GitHub username.
 * Filters out forks, sorts by most recently pushed, and maps to GitHubProject shape.
 */
export async function fetchGitHubRepos(username: string): Promise<GitHubProject[]> {
  const response = await fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=60`)
  
  if (!response.ok) {
    throw new Error(`GitHub API error: ${response.statusText}`)
  }

  const repos = await response.json()

  if (!Array.isArray(repos)) {
    throw new Error('Invalid response from GitHub API')
  }

  return repos
    .filter((repo: any) => !repo.fork) // Exclude forks
    .map((repo: any) => {
      const title = repo.name
        .replace(/[-_]/g, ' ')
        .replace(/\b\w/g, (char: string) => char.toUpperCase())

      const tags: string[] = []
      if (repo.language) {
        tags.push(repo.language)
      }
      if (Array.isArray(repo.topics)) {
        tags.push(...repo.topics.slice(0, 3))
      }

      return {
        id: repo.name,
        title,
        description: repo.description || 'No description provided.',
        tags: Array.from(new Set(tags)),
        stars: repo.stargazers_count,
        url: repo.html_url,
        updatedAt: repo.pushed_at || repo.updated_at
      }
    })
}
