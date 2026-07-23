import { useState, useEffect } from 'react'
import {
  IMAGE_WIDTH,
  IMAGE_HEIGHT,
  INITIAL_BILLBOARDS,
  getWrapperStyle,
} from './utils/billboardUtils'
import type { BillboardConfig } from './utils/billboardUtils'
import { fetchGitHubRepos, FALLBACK_PROJECTS } from './utils/githubUtils'
import type { GitHubProject } from './utils/githubUtils'
import { BillboardOverlay, CalibrationPanel } from './components/BillboardSystem'
import { Header } from './components/Header'
import { MobileNav } from './components/MobileNav'
import { MobilePage } from './components/MobilePage'
import { MobileHomeSections } from './components/MobileHomeSections'
import { AgentFab } from './components/AgentFab'
import { Modal } from './components/Modal'
import { AboutContent } from './components/modal-content/AboutContent'
import { ProjectsContent } from './components/modal-content/ProjectsContent'
import { SkillsContent } from './components/modal-content/SkillsContent'
import { ContactContent } from './components/modal-content/ContactContent'
import { CertificatesContent } from './components/modal-content/CertificatesContent'
import { ExperienceContent } from './components/modal-content/ExperienceContent'
import { AgentChatContent } from './components/modal-content/AgentChatContent'

function useWindowSize() {
  const [size, setSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  })

  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight })
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return size
}

function App() {
  const [billboards, setBillboards] = useState<BillboardConfig[]>(INITIAL_BILLBOARDS)
  const [allRepos, setAllRepos] = useState<GitHubProject[]>([])

  // Certificates data for the modal viewer
  const CERTIFICATES = [
    {
      url: '/achievements/certificate-100dev.png',
      title: '100Devs Web Development Certificate',
      description: 'Full-stack software engineering certification covering modern web technologies.'
    },
    {
      url: '/achievements/IBM_Hackathon.jpg',
      title: 'IBM Hackathon Achievement',
      description: 'Awarded for developing innovative solutions during the IBM Hackathon.'
    },
    {
      url: '/achievements/ai-intern.jpg',
      title: 'Artificial Intelligence Internship',
      description: 'Completed internship specializing in AI agent orchestration and LLM pipelines.'
    },
    {
      url: '/achievements/web-dev-intern.jpg',
      title: 'Web Development Internship',
      description: 'Hands-on experience building responsive web interfaces and user experiences.'
    },
    {
      url: '/achievements/Galvinus.png',
      title: 'Galvinus Platform Certification',
      description: 'Certified specialist in Galvinus platform integrations and features.'
    },
    {
      url: '/achievements/gen-ai.png',
      title: 'Generative AI Certification',
      description: 'Certification in generative AI technologies and applications.'
    },
    {
      url: '/achievements/oracle.png',
      title: 'Oracle Certified Professional',
      description: 'Certification in Oracle database management and development.'
    }
  ]
  const [modalCertIdx, setModalCertIdx] = useState(0)
  
  // Selected repository IDs to showcase in the Projects billboard
  const [selectedRepoIds, setSelectedRepoIds] = useState<string[]>(() => {
    const envFeatured = import.meta.env.VITE_FEATURED_REPOS
    return envFeatured ? envFeatured.split(',').map((s: string) => s.trim().toLowerCase()) : []
  })

  // Dynamic GitHub integration features in React state
  const [useGithubApi, setUseGithubApi] = useState(() => {
    return import.meta.env.VITE_USE_GITHUB_API === 'true'
  })
  const [githubUsername, setGithubUsername] = useState(() => {
    return import.meta.env.VITE_GITHUB_USERNAME || 'avinashboruah'
  })
  const [fetchError, setFetchError] = useState<string | null>(null)

  const [activeSection, setActiveSection] = useState<string | null>(null)
  const [originRect, setOriginRect] = useState<DOMRect | null>(null)

  const openSection = (id: string | null, rect?: DOMRect) => {
    setOriginRect(rect ?? null)
    setActiveSection(id)
  }
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isLaptop, setIsLaptop] = useState(false)
  const size = useWindowSize()

  // Dev / Calibration Mode States
  const [devMode, setDevMode] = useState(false)
  const [calibratingId, setCalibratingId] = useState<string | null>(null)
  const [tempPoints, setTempPoints] = useState<{ x: number; y: number }[]>([])

  useEffect(() => {
    setIsLaptop(window.innerWidth >= 1024)
  }, [size.width])

  // Fetch repositories dynamically when feature flag or username is updated
  useEffect(() => {
    if (useGithubApi && githubUsername) {
      setFetchError(null)
      fetchGitHubRepos(githubUsername)
        .then(setAllRepos)
        .catch((err) => {
          console.error('Failed to load GitHub repos:', err)
          setFetchError(err instanceof Error ? err.message : String(err))
        })
    } else {
      setAllRepos([])
      setFetchError(null)
    }
  }, [useGithubApi, githubUsername])

  const wrapperStyle = getWrapperStyle(isLaptop, size.width, size.height)

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY })
  }

  // Handle clicking on background to set calibration coordinates
  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!devMode || !calibratingId) return

    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const clickY = e.clientY - rect.top

    const svgX = Math.round((clickX / rect.width) * IMAGE_WIDTH)
    const svgY = Math.round((clickY / rect.height) * IMAGE_HEIGHT)

    const newPoints = [...tempPoints, { x: svgX, y: svgY }]
    setTempPoints(newPoints)

    if (newPoints.length === 4) {
      const pointsStr = newPoints.map((p) => `${p.x},${p.y}`).join(' ')
      setBillboards((prev) =>
        prev.map((bb) => (bb.id === calibratingId ? { ...bb, points: pointsStr } : bb))
      )
      setTempPoints([])
    }
  }

  // Compute the featured projects to render in the modal
  const getFeaturedProjects = (): GitHubProject[] => {
    if (useGithubApi && allRepos.length > 0) {
      if (selectedRepoIds.length > 0) {
        return allRepos.filter((repo) => selectedRepoIds.includes(repo.id.toLowerCase()))
      }
      return allRepos.slice(0, 3) // Default to top 3 if none explicitly selected
    }
    return FALLBACK_PROJECTS
  }

  const featuredProjects = getFeaturedProjects()

  // Dynamically sync top 3 showcased projects to project_1, project_2, project_3 billboards
  const syncedBillboards = billboards.map((bb) => {
    if (bb.id === 'project_1' && featuredProjects[0]) {
      return {
        ...bb,
        label: featuredProjects[0].title,
        imageUrl: bb.imageUrl || '/projects/placeholder.png',
        url: featuredProjects[0].url,
      }
    }
    if (bb.id === 'project_2' && featuredProjects[1]) {
      return {
        ...bb,
        label: featuredProjects[1].title,
        imageUrl: bb.imageUrl || '/projects/placeholder.png',
        url: featuredProjects[1].url,
      }
    }
    if (bb.id === 'project_3' && featuredProjects[2]) {
      return {
        ...bb,
        label: featuredProjects[2].title,
        imageUrl: bb.imageUrl || '/projects/placeholder.png',
        url: featuredProjects[2].url,
      }
    }
    if (bb.id === 'agent' || bb.id === 'hologram') {
      return {
        ...bb,
        imageUrl: bb.imageUrl || '/robo.png',
      }
    }
    return bb
  })

  const renderContent = () => {
    switch (activeSection) {
      case 'about':
        return <AboutContent onNavigate={(section) => openSection(section)} />
      case 'projects':
        return <ProjectsContent featuredProjects={featuredProjects} />
      case 'skills':
        return <SkillsContent />
      case 'contact':
        return <ContactContent />
      case 'experience':
        return <ExperienceContent />
      case 'agent':
        return <AgentChatContent />
      case 'credentials___certifications':
      case 'certificates':
        return (
          <CertificatesContent
            certificates={CERTIFICATES}
            activeIdx={modalCertIdx}
            setActiveIdx={setModalCertIdx}
          />
        )
      default: {
        const customBb = billboards.find((bb) => bb.id === activeSection)
        return (
          <div className="flex flex-col gap-6 text-slate-800">
            <h2 className="text-3xl font-extrabold tracking-widest text-slate-950 uppercase border-b border-slate-900/10 pb-3">
              {customBb?.label || 'New Section'}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-700">
              This is the custom section content for <strong className="text-slate-950">{customBb?.label}</strong>. You can customize this content directly in your source code.
            </p>
          </div>
        )
      }
    }
  }

  return (
    <div className="relative min-h-screen w-full bg-custom-responsive flex flex-col lg:justify-between font-sans selection:bg-teal-500 selection:text-slate-900 overflow-hidden" onMouseMove={handleMouseMove}>

      {/* Title / Name Header */}
      <Header />

      {/* MOBILE: Projects & Experience live inline on the home page, like a traditional portfolio */}
      {!isLaptop && (
        <MobileHomeSections
          featuredProjects={featuredProjects}
          onViewAllProjects={() => openSection('projects')}
        />
      )}

      {/* LAPTOP VIEW: SVG Polygon Interactive Hotspots */}
      {isLaptop && (
        <div style={wrapperStyle} className="absolute inset-0">
          <BillboardOverlay
            billboards={syncedBillboards}
            devMode={devMode}
            calibratingId={calibratingId}
            tempPoints={tempPoints}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            onBillboardClick={(id, rect) => {
              if (devMode) {
                setCalibratingId(id)
                setTempPoints([])
              } else {
                const clickedBb = syncedBillboards.find((bb) => bb.id === id)
                if (clickedBb && (id === 'project_1' || id === 'project_2' || id === 'project_3')) {
                  if (clickedBb.url) {
                    window.open(clickedBb.url, '_blank')
                  }
                } else {
                  openSection(id, rect)
                }
              }
            }}
            onSvgClick={handleSvgClick}
          />
        </div>
      )}

      {/* Mouse-following Tooltip (Desktop) */}
      {isLaptop && hoveredId && !syncedBillboards.find((bb) => bb.id === hoveredId)?.hideTooltip && (
        <div
          className="fixed pointer-events-none z-40 bg-slate-950/95 text-[#00c2b2] text-[10px] font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-lg border border-teal-500/30 shadow-2xl transition-all duration-100 ease-out"
          style={{
            top: `${mousePos.y - 45}px`,
            left: `${mousePos.x}px`,
            transform: 'translateX(-50%)',
          }}
        >
          {syncedBillboards.find((bb) => bb.id === hoveredId)?.label}
        </div>
      )}

      {/* MOBILE VIEW: Hamburger navigation */}
      {!isLaptop && (
        <MobileNav activeSection={activeSection} onSelect={(id) => openSection(id)} />
      )}

      {/* DESKTOP: pop-up modal system (billboard scene stays a scene) */}
      {isLaptop && (
        <Modal
          isOpen={activeSection !== null}
          onClose={() => openSection(null)}
          originRect={originRect}
          size={
            activeSection === 'projects'
              ? '2xl'
              : activeSection === 'certificates' || activeSection === 'credentials___certifications' || activeSection === 'contact' || activeSection === 'experience' || activeSection === 'agent'
              ? 'xl'
              : 'md'
          }
        >
          {renderContent()}
        </Modal>
      )}

      {/* MOBILE: full inline page, not a pop-up */}
      {!isLaptop && (
        <MobilePage isOpen={activeSection !== null} onClose={() => openSection(null)}>
          {renderContent()}
        </MobilePage>
      )}

      {/* MOBILE: floating Agent trigger, using the same robot art as the desktop hologram billboard */}
      {!isLaptop && <AgentFab onClick={() => openSection('agent')} />}

      {/* DEVELOPER CALIBRATION PANEL (Draggable) — dev-only, stripped from production builds */}
      {import.meta.env.DEV && (
        <CalibrationPanel
          devMode={devMode}
          setDevMode={setDevMode}
          billboards={billboards}
          setBillboards={setBillboards}
          calibratingId={calibratingId}
          setCalibratingId={setCalibratingId}
          tempPoints={tempPoints}
          setTempPoints={setTempPoints}
          useGithubApi={useGithubApi}
          setUseGithubApi={setUseGithubApi}
          githubUsername={githubUsername}
          setGithubUsername={setGithubUsername}
          selectedRepoIds={selectedRepoIds}
          setSelectedRepoIds={setSelectedRepoIds}
          allRepos={allRepos}
          fetchError={fetchError}
          onOpenProjectsModal={() => setActiveSection('projects')}
        />
      )}

      {/* Footer matching background majority color */}
      <footer className="w-full bg-[#FAF5E8] py-6 text-center text-[10px] sm:text-xs tracking-widest uppercase text-slate-500 font-semibold z-10">
        <p>© {new Date().getFullYear()} Avinash Boruah</p>
      </footer>
    </div>
  )
}

export default App
