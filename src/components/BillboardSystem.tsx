import React, { useState, useEffect, useRef } from 'react'
import {
  IMAGE_WIDTH,
  IMAGE_HEIGHT,
  calculateCenterAndAngle,
  getCopyCodeString,
} from '../utils/billboardUtils'
import type { BillboardConfig } from '../utils/billboardUtils'
import type { GitHubProject } from '../utils/githubUtils'

// Helper to calculate the bounding box of a polygon's points for SVG <image> layout
const getBoundingBox = (pointsStr: string) => {
  const coords = pointsStr.split(' ').map((p) => p.split(',').map(Number))
  if (coords.some((c) => c.length !== 2 || isNaN(c[0]) || isNaN(c[1]))) {
    return { x: 0, y: 0, width: 0, height: 0 }
  }
  const xs = coords.map((c) => c[0])
  const ys = coords.map((c) => c[1])
  const minX = Math.min(...xs)
  const maxX = Math.max(...xs)
  const minY = Math.min(...ys)
  const maxY = Math.max(...ys)
  return {
    x: minX,
    y: minY,
    width: maxX - minX,
    height: maxY - minY,
  }
}

// Helper to wrap text into lines based on maximum width/character limit
const getLabelLines = (label: string, fontSize: number, width: number): string[] => {
  // If the label explicitly contains "\n", "\\n", or " | ", split by that
  const explicitLines = label.split(/\\n|\n| \| /)
  if (explicitLines.length > 1) {
    return explicitLines
  }

  // Otherwise, wrap automatically based on bounding box width
  // Estimate character width as roughly fontSize * 0.7 (including tracking)
  const maxLineLength = Math.max(8, Math.floor(width / (fontSize * 0.7)))
  if (label.length <= maxLineLength) {
    return [label]
  }

  const words = label.split(' ')
  const lines: string[] = []
  let currentLine = ''

  for (const word of words) {
    if (!currentLine) {
      currentLine = word
    } else if (currentLine.length + 1 + word.length <= maxLineLength) {
      currentLine += ' ' + word
    } else {
      lines.push(currentLine)
      currentLine = word
    }
  }
  if (currentLine) {
    lines.push(currentLine)
  }
  return lines
}

// --- 1. BILLBOARD OVERLAY COMPONENT ---
interface BillboardOverlayProps {
  billboards: BillboardConfig[]
  devMode: boolean
  calibratingId: string | null
  tempPoints: { x: number; y: number }[]
  hoveredId: string | null
  setHoveredId: (id: string | null) => void
  onBillboardClick: (id: string, originRect?: DOMRect) => void
  onSvgClick: (e: React.MouseEvent<SVGSVGElement>) => void
}

export const BillboardOverlay: React.FC<BillboardOverlayProps> = ({
  billboards,
  devMode,
  calibratingId,
  tempPoints,
  hoveredId,
  setHoveredId,
  onBillboardClick,
  onSvgClick,
}) => {
  return (
    <svg
      viewBox={`0 0 ${IMAGE_WIDTH} ${IMAGE_HEIGHT}`}
      className={`w-full h-full ${
        devMode && calibratingId ? 'cursor-crosshair pointer-events-auto' : 'pointer-events-none'
      }`}
      onClick={onSvgClick}
    >
      <defs>
        {/* Generate a clipPath for each billboard that has an imageUrl */}
        {billboards.map((bb) => {
          if (!bb.imageUrl) return null
          return (
            <clipPath key={`clip-path-${bb.id}`} id={`clip-${bb.id}`}>
              <polygon points={bb.points} />
            </clipPath>
          )
        })}
      </defs>

      {/* Draw saved polygon groups */}
      {billboards.map((bb) => {
        const { xCenter, yCenter, angleDeg } = calculateCenterAndAngle(bb.points)
        if (xCenter === 0 && yCenter === 0) return null

        const finalAngle = angleDeg + (bb.textRotationOffset || 0)
        const isCalibrating = calibratingId === bb.id
        const { width, height } = getBoundingBox(bb.points)

        return (
          <g
            key={bb.id}
            onClick={(e) => {
              e.stopPropagation()
              onBillboardClick(bb.id, e.currentTarget.getBoundingClientRect())
            }}
            onMouseEnter={() => {
              setHoveredId(bb.id)
            }}
            onMouseLeave={() => {
              setHoveredId(null)
            }}
            className={`${
              calibratingId ? 'pointer-events-none' : 'pointer-events-auto'
            } cursor-pointer group`}
          >
            {/* Billboard Bounding Polygon (acts as borders/underlay) */}
            <polygon
              points={bb.points}
              className={`transition-all duration-300 ${
                devMode
                  ? isCalibrating
                    ? 'stroke-teal-400 stroke-2'
                    : 'stroke-teal-500/30 stroke-1.5'
                  : 'stroke-transparent group-hover:stroke-teal-400/60 stroke-[1.5]'
              }`}
              style={{
                fill: bb.imageUrl 
                  ? 'rgba(250, 245, 232, 0.95)' 
                  : devMode
                  ? isCalibrating
                    ? 'rgba(20, 184, 166, 0.25)' 
                    : 'rgba(20, 184, 166, 0.05)'
                  : 'transparent',
              }}
            />

            {/* Clipped Project Image if imageUrl is configured */}
            {bb.imageUrl && width > 0 && height > 0 && (
              bb.id === 'credentials___certifications' || bb.id === 'certificates' ? (
                <>
                  {/* 1. Ambient Glow (Blurred Background Cover) */}
                  <image
                    href={bb.imageUrl}
                    x={xCenter - width / 2}
                    y={yCenter - height / 2}
                    width={width}
                    height={height}
                    transform={`translate(${xCenter}, ${yCenter}) skewY(${finalAngle}) translate(${-xCenter}, ${-yCenter})`}
                    clipPath={`url(#clip-${bb.id})`}
                    preserveAspectRatio="xMidYMid slice"
                    style={{
                      opacity: 0.4,
                      filter: 'blur(6px) brightness(0.8)',
                      transition: 'opacity 0.3s ease-in-out',
                    }}
                  />
                  {/* 2. Sharp Readable Certificate (Contain Mode) */}
                  <image
                    href={bb.imageUrl}
                    x={xCenter - width / 2}
                    y={yCenter - height / 2}
                    width={width}
                    height={height}
                    transform={`translate(${xCenter}, ${yCenter}) skewY(${finalAngle}) translate(${-xCenter}, ${-yCenter})`}
                    clipPath={`url(#clip-${bb.id})`}
                    preserveAspectRatio="xMidYMid meet"
                    style={{
                      opacity: devMode
                        ? isCalibrating
                          ? 1.0
                          : bb.opacity !== undefined
                          ? bb.opacity
                          : 0.95
                        : hoveredId === bb.id
                        ? 0.98
                        : bb.opacity !== undefined
                        ? bb.opacity
                        : 0.95,
                      transition: 'opacity 0.3s ease-in-out',
                    }}
                  />
                </>
              ) : (
                <image
                  href={bb.imageUrl}
                  x={xCenter - width / 2}
                  y={yCenter - height / 2}
                  width={width}
                  height={height}
                  transform={`translate(${xCenter}, ${yCenter}) skewY(${finalAngle}) translate(${-xCenter}, ${-yCenter})`}
                  clipPath={`url(#clip-${bb.id})`}
                  preserveAspectRatio="xMidYMid slice"
                  style={{
                    opacity: devMode
                      ? isCalibrating
                        ? 1.0
                        : bb.opacity !== undefined
                        ? bb.opacity
                        : 0.8
                      : hoveredId === bb.id
                      ? 0.98
                      : bb.opacity !== undefined
                      ? bb.opacity
                      : 0.8,
                    transition: 'opacity 0.3s ease-in-out',
                  }}
                />
              )
            )}

            {/* Perspective Label (Always Visible unless hidden) */}
            {!bb.hideLabel && (
              <text
                x={xCenter}
                y={yCenter}
                textAnchor="middle"
                dominantBaseline="central"
                transform={`translate(${xCenter}, ${yCenter}) skewY(${finalAngle}) translate(${-xCenter}, ${-yCenter})`}
                fontSize={bb.fontSize || 12}
                className={`font-extrabold tracking-[0.2em] font-sans select-none transition-all duration-300 ${
                  devMode
                    ? 'fill-slate-700/85 pointer-events-none'
                    : 'fill-slate-900 group-hover:fill-teal-500'
                }`}
              >
                {getLabelLines(bb.label, bb.fontSize || 12, width).map((line, idx, arr) => (
                  <tspan
                    key={idx}
                    x={xCenter}
                    dy={idx === 0 ? `${-((arr.length - 1) / 2) * 1.2}em` : '1.2em'}
                  >
                    {line}
                  </tspan>
                ))}
              </text>
            )}
          </g>
        )
      })}

      {/* Calibration Preview points */}
      {devMode && calibratingId && tempPoints.length > 0 && (
        <>
          {tempPoints.map((pt, idx) => (
            <circle
              key={idx}
              cx={pt.x}
              cy={pt.y}
              r="6"
              className="fill-red-500 stroke-white stroke-2 shadow"
            />
          ))}
          {tempPoints.length > 1 && (
            <polyline
              points={tempPoints.map((p) => `${p.x},${p.y}`).join(' ')}
              className="fill-transparent stroke-red-500 stroke-2"
              style={{ strokeDasharray: '4' }}
            />
          )}
        </>
      )}
    </svg>
  )
}

// --- 2. DRAGGABLE CALIBRATION PANEL COMPONENT ---
interface CalibrationPanelProps {
  devMode: boolean
  setDevMode: (val: boolean) => void
  billboards: BillboardConfig[]
  setBillboards: React.Dispatch<React.SetStateAction<BillboardConfig[]>>
  calibratingId: string | null
  setCalibratingId: (id: string | null) => void
  tempPoints: { x: number; y: number }[]
  setTempPoints: (pts: { x: number; y: number }[]) => void
  useGithubApi: boolean
  setUseGithubApi: (val: boolean) => void
  githubUsername: string
  setGithubUsername: (val: string) => void
  selectedRepoIds: string[]
  setSelectedRepoIds: React.Dispatch<React.SetStateAction<string[]>>
  allRepos: GitHubProject[]
  fetchError: string | null
  onOpenProjectsModal: () => void
}

export const CalibrationPanel: React.FC<CalibrationPanelProps> = ({
  devMode,
  setDevMode,
  billboards,
  setBillboards,
  calibratingId,
  setCalibratingId,
  tempPoints,
  setTempPoints,
  useGithubApi,
  setUseGithubApi,
  githubUsername,
  setGithubUsername,
  selectedRepoIds,
  setSelectedRepoIds,
  allRepos,
  fetchError,
  onOpenProjectsModal,
}) => {
  const [panelPos, setPanelPos] = useState({ x: 20, y: 150 })
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef({ x: 0, y: 0 })
  const [newLabel, setNewLabel] = useState('')

  // Dragging event handlers for the panel header
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    dragStart.current = {
      x: e.clientX - panelPos.x,
      y: e.clientY - panelPos.y,
    }
  }

  useEffect(() => {
    const handleMouseMoveGlobal = (e: MouseEvent) => {
      if (!isDragging) return
      // Clamp panel position so it stays in the browser window
      const newX = Math.max(0, Math.min(window.innerWidth - 320, e.clientX - dragStart.current.x))
      const newY = Math.max(0, Math.min(window.innerHeight - 50, e.clientY - dragStart.current.y))
      setPanelPos({ x: newX, y: newY })
    }

    const handleMouseUpGlobal = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMoveGlobal)
      window.addEventListener('mouseup', handleMouseUpGlobal)
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMoveGlobal)
      window.removeEventListener('mouseup', handleMouseUpGlobal)
    }
  }, [isDragging])

  const handleAddBillboard = () => {
    if (!newLabel.trim()) return
    const newId = newLabel.trim().toLowerCase().replace(/[^a-z0-9]/g, '_')
    if (billboards.some((bb) => bb.id === newId)) {
      alert('A billboard with this ID already exists!')
      return
    }
    const newBb: BillboardConfig = {
      id: newId,
      label: newLabel.trim(),
      points: '800,400 900,400 900,500 800,500',
      textRotationOffset: 0,
      fontSize: 12,
      opacity: 1.0,
    }
    setBillboards([...billboards, newBb])
    setNewLabel('')
    setCalibratingId(newId)
    setTempPoints([])
  }

  const handleDeleteBillboard = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm(`Are you sure you want to delete "${id}"?`)) {
      setBillboards((prev) => prev.filter((bb) => bb.id !== id))
      if (calibratingId === id) {
        setCalibratingId(null)
        setTempPoints([])
      }
    }
  }

  const handleToggleRepo = (id: string) => {
    const lowerId = id.toLowerCase()
    setSelectedRepoIds((prev) =>
      prev.includes(lowerId)
        ? prev.filter((x) => x !== lowerId)
        : [...prev, lowerId]
    )
  }

  const handleRotationChange = (val: number) => {
    if (!calibratingId) return
    setBillboards((prev) =>
      prev.map((bb) => (bb.id === calibratingId ? { ...bb, textRotationOffset: val } : bb))
    )
  }

  const handleFontSizeChange = (val: number) => {
    if (!calibratingId) return
    setBillboards((prev) =>
      prev.map((bb) => (bb.id === calibratingId ? { ...bb, fontSize: val } : bb))
    )
  }

  const handleLabelChange = (val: string) => {
    if (!calibratingId) return
    setBillboards((prev) =>
      prev.map((bb) => (bb.id === calibratingId ? { ...bb, label: val } : bb))
    )
  }

  const handleOpacityChange = (val: number) => {
    if (!calibratingId) return
    setBillboards((prev) =>
      prev.map((bb) => (bb.id === calibratingId ? { ...bb, opacity: val } : bb))
    )
  }

  const handleImageUrlChange = (val: string) => {
    if (!calibratingId) return
    setBillboards((prev) =>
      prev.map((bb) => (bb.id === calibratingId ? { ...bb, imageUrl: val || undefined } : bb))
    )
  }

  const handleHideTooltipChange = (val: boolean) => {
    if (!calibratingId) return
    setBillboards((prev) =>
      prev.map((bb) => (bb.id === calibratingId ? { ...bb, hideTooltip: val || undefined } : bb))
    )
  }

  const handleHideLabelChange = (val: boolean) => {
    if (!calibratingId) return
    setBillboards((prev) =>
      prev.map((bb) => (bb.id === calibratingId ? { ...bb, hideLabel: val || undefined } : bb))
    )
  }

  const selectedBb = billboards.find((bb) => bb.id === calibratingId)

  // Construct copy-pasteable .env contents
  const getCopyEnvString = () => {
    return `# GitHub Integration Feature Flags\nVITE_USE_GITHUB_API=${useGithubApi}\nVITE_GITHUB_USERNAME=${githubUsername}\nVITE_FEATURED_REPOS=${selectedRepoIds.join(',')}`
  }

  // Get currently featured items to show a list preview
  const featuredReposList = allRepos.filter((repo) =>
    selectedRepoIds.includes(repo.id.toLowerCase())
  )

  return (
    <div
      className="fixed z-40 flex flex-col w-80 shadow-2xl rounded-xl border border-slate-900/15 overflow-hidden bg-[#FAF5E8]/95 backdrop-blur-md transition-shadow hover:shadow-teal-500/10"
      style={{
        left: `${panelPos.x}px`,
        top: `${panelPos.y}px`,
      }}
    >
      {/* Drag Handle Bar */}
      <div
        onMouseDown={handleMouseDown}
        className="cursor-move select-none bg-slate-900 text-teal-400 font-extrabold p-2 text-center text-[10px] tracking-wider uppercase border-b border-teal-500/15 flex items-center justify-between px-3"
      >
        <span className="flex items-center gap-1">🛠️ Calibration Panel</span>
        <button
          onClick={() => {
            setDevMode(!devMode)
            setCalibratingId(null)
            setTempPoints([])
          }}
          className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase transition-colors cursor-pointer ${
            devMode
              ? 'bg-red-500 text-white hover:bg-red-600'
              : 'bg-teal-500 text-slate-950 hover:bg-teal-400'
          }`}
        >
          {devMode ? 'Close' : 'Open'}
        </button>
      </div>

      {devMode && (
        <div className="p-4 flex flex-col gap-3.5 text-slate-800 text-xs max-h-[70vh] overflow-y-auto">
          {/* GitHub Config Section */}
          <div className="flex flex-col gap-2">
            <p className="font-extrabold text-slate-950 text-[10px] tracking-wider uppercase text-slate-400">
              1. GitHub API Setup
            </p>
            <div className="flex flex-col gap-2 bg-white/40 border border-slate-900/5 p-2.5 rounded-lg">
              <label className="flex items-center gap-2 text-[10px] font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useGithubApi}
                  onChange={(e) => setUseGithubApi(e.target.checked)}
                  className="accent-teal-500 cursor-pointer"
                />
                <span>Enable GitHub API Integration</span>
              </label>

              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase">Username:</label>
                <input
                  type="text"
                  value={githubUsername}
                  onChange={(e) => setGithubUsername(e.target.value)}
                  disabled={!useGithubApi}
                  className="w-full px-2 py-1 bg-white border border-slate-900/10 rounded text-[10px] focus:outline-none focus:border-teal-500 disabled:opacity-50"
                  placeholder="e.g. avinashboruah"
                />
              </div>
            </div>
          </div>

          {/* GitHub Showcase Selector */}
          <div className="flex flex-col gap-2 border-t border-slate-900/5 pt-3">
            <div className="flex justify-between items-center">
              <p className="font-extrabold text-slate-950 text-[10px] tracking-wider uppercase text-slate-400">
                2. Featured Repositories
              </p>
              {useGithubApi && (
                <button
                  onClick={onOpenProjectsModal}
                  className="text-[9px] font-bold text-teal-600 hover:underline cursor-pointer"
                >
                  Preview Modal
                </button>
              )}
            </div>

            {!useGithubApi ? (
              <p className="text-[10px] text-slate-500 italic bg-slate-950/5 p-2 rounded">
                GitHub API is disabled. Showing static project fallbacks.
              </p>
            ) : fetchError ? (
              <p className="text-[10px] text-red-500 italic bg-red-50 border border-red-200/50 p-2 rounded">
                ⚠️ {fetchError}
              </p>
            ) : allRepos.length === 0 ? (
              <p className="text-[10px] text-slate-500 italic bg-slate-950/5 p-2 rounded">
                Fetching username repositories...
              </p>
            ) : (
              <div className="flex flex-col gap-2 bg-white/40 border border-slate-900/5 p-2 rounded-lg">
                <p className="text-[9px] font-bold text-slate-500 uppercase">
                  Select Projects (Check to Feature):
                </p>
                <div className="flex flex-col gap-1 max-h-32 overflow-y-auto border border-slate-900/10 p-1.5 rounded bg-white/80">
                  {allRepos.map((repo) => {
                    const isChecked = selectedRepoIds.includes(repo.id.toLowerCase())
                    return (
                      <label
                        key={repo.id}
                        className="flex items-start gap-2 text-[10px] font-semibold text-slate-700 cursor-pointer hover:text-slate-900 py-0.5 border-b border-slate-900/5 last:border-0"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleRepo(repo.id)}
                          className="mt-0.5 accent-teal-500 cursor-pointer"
                        />
                        <span className="leading-tight select-none">
                          {repo.title}{' '}
                          <span className="text-[8px] text-slate-400">({repo.id})</span>
                        </span>
                      </label>
                    )
                  })}
                </div>

                <div className="text-[9px] text-slate-600 font-bold border-t border-slate-900/5 pt-1.5 mt-0.5 flex flex-col gap-0.5">
                  <span>Featured (Selected):</span>
                  <span className="text-teal-600 font-normal">
                    {featuredReposList.length > 0
                      ? featuredReposList.map((r) => r.title).join(', ')
                      : 'None (showing top 3)'}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Billboard Management */}
          <div className="flex flex-col gap-2 border-t border-slate-900/5 pt-3">
            <p className="font-extrabold text-slate-950 text-[10px] tracking-wider uppercase text-slate-400">
              3. Billboard Shapes
            </p>

            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-bold text-slate-500 uppercase">
                Select Billboard to Align:
              </label>
              <div className="flex flex-col gap-1 max-h-24 overflow-y-auto border border-slate-900/10 p-1.5 rounded bg-white/30">
                {billboards.map((bb) => (
                  <div
                    key={bb.id}
                    onClick={() => {
                      if (calibratingId === bb.id) {
                        setCalibratingId(null)
                      } else {
                        setCalibratingId(bb.id)
                      }
                      setTempPoints([])
                    }}
                    className={`flex items-center justify-between px-2 py-1 rounded text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                      calibratingId === bb.id
                        ? 'bg-teal-500 text-white'
                        : 'bg-slate-950/5 hover:bg-slate-950/10 text-slate-700'
                    }`}
                  >
                    <span>{bb.label}</span>
                    <button
                      onClick={(e) => handleDeleteBillboard(bb.id, e)}
                      className="text-[9px] px-1 hover:text-red-500 transition-colors"
                      title="Delete billboard"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Add Billboard Form */}
            <div className="flex gap-1 border-t border-slate-900/5 pt-2">
              <input
                type="text"
                placeholder="New Billboard Label..."
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                className="flex-grow px-2 py-1 bg-white border border-slate-900/10 rounded text-[10px] focus:outline-none"
              />
              <button
                onClick={handleAddBillboard}
                className="px-2.5 py-1 bg-slate-950 text-white rounded font-bold text-[9px] uppercase cursor-pointer hover:bg-slate-800"
              >
                Add
              </button>
            </div>
          </div>

          {/* Alignment controls for active billboard */}
          {calibratingId && selectedBb && (
            <div className="flex flex-col gap-2.5 border-t border-slate-900/5 pt-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-extrabold uppercase text-teal-600 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded">
                  Calibrating: {selectedBb.label}
                </span>
                <button
                  onClick={() => setTempPoints([])}
                  disabled={tempPoints.length === 0}
                  className="text-[8px] font-bold uppercase bg-slate-200 hover:bg-slate-300 text-slate-700 px-2 py-0.5 rounded disabled:opacity-50 cursor-pointer"
                >
                  Reset Clicks
                </button>
              </div>

              {/* Edit Label Input */}
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase">Rename Label:</label>
                <input
                  type="text"
                  value={selectedBb.label}
                  onChange={(e) => handleLabelChange(e.target.value)}
                  className="w-full px-2 py-1 bg-white border border-slate-900/10 rounded text-[10px] focus:outline-none focus:border-teal-500"
                />
              </div>

              {/* Clicks progress helper */}
              <div className="bg-slate-950/5 p-2 rounded border border-slate-900/5">
                <p className="font-bold text-slate-800 text-[10px] leading-tight">
                  Click 4 corners of target billboard shape in order:
                </p>
                <ol className="list-decimal list-inside text-[9px] text-slate-500 mt-1 leading-normal">
                  <li>Top-Left</li>
                  <li>Top-Right</li>
                  <li>Bottom-Right</li>
                  <li>Bottom-Left</li>
                </ol>
                <div className="flex justify-between items-center text-[10px] font-extrabold text-teal-600 mt-2 border-t border-slate-900/5 pt-1">
                  <span>Clicks Registered:</span>
                  <span className="bg-teal-100 text-teal-800 px-1.5 py-0.2 rounded font-mono">
                    {tempPoints.length} / 4
                  </span>
                </div>
              </div>

              {/* Text Rotation Offset Slider */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center text-[9px] font-bold text-slate-500 uppercase">
                  <span>Text Angle Offset:</span>
                  <span className="font-mono text-[10px] text-teal-600 font-bold">
                    {selectedBb.textRotationOffset || 0}°
                  </span>
                </div>
                <input
                  type="range"
                  min="-180"
                  max="180"
                  value={selectedBb.textRotationOffset || 0}
                  onChange={(e) => handleRotationChange(Number(e.target.value))}
                  className="w-full accent-teal-500 cursor-pointer"
                />
              </div>

              {/* Text Size Slider */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center text-[9px] font-bold text-slate-500 uppercase">
                  <span>Font Size:</span>
                  <span className="font-mono text-[10px] text-teal-600 font-bold">
                    {selectedBb.fontSize || 12}px
                  </span>
                </div>
                <input
                  type="range"
                  min="6"
                  max="36"
                  value={selectedBb.fontSize || 12}
                  onChange={(e) => handleFontSizeChange(Number(e.target.value))}
                  className="w-full accent-teal-500 cursor-pointer"
                />
              </div>

              {/* Opacity Slider */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-center text-[9px] font-bold text-slate-500 uppercase">
                  <span>Default Opacity:</span>
                  <span className="font-mono text-[10px] text-teal-600 font-bold">
                    {selectedBb.opacity !== undefined ? selectedBb.opacity : 1.0}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={selectedBb.opacity !== undefined ? selectedBb.opacity : 1.0}
                  onChange={(e) => handleOpacityChange(Number(e.target.value))}
                  className="w-full accent-teal-500 cursor-pointer"
                />
              </div>

              {/* Image URL Input */}
              <div className="flex flex-col gap-1">
                <label className="text-[9px] font-bold text-slate-500 uppercase">Image URL:</label>
                <input
                  type="text"
                  value={selectedBb.imageUrl || ''}
                  onChange={(e) => handleImageUrlChange(e.target.value)}
                  className="w-full px-2 py-1 bg-white border border-slate-900/10 rounded text-[10px] focus:outline-none focus:border-teal-500"
                  placeholder="e.g. /projects/placeholder.png"
                />
              </div>

              {/* Hide Hover Tooltip checkbox */}
              <label className="flex items-center gap-2 text-[10px] font-bold text-slate-700 cursor-pointer mt-1">
                <input
                  type="checkbox"
                  checked={!!selectedBb.hideTooltip}
                  onChange={(e) => handleHideTooltipChange(e.target.checked)}
                  className="accent-teal-500 cursor-pointer"
                />
                <span>Hide Tooltip on Hover</span>
              </label>

              {/* Hide Label checkbox */}
              <label className="flex items-center gap-2 text-[10px] font-bold text-slate-700 cursor-pointer mt-1">
                <input
                  type="checkbox"
                  checked={!!selectedBb.hideLabel}
                  onChange={(e) => handleHideLabelChange(e.target.checked)}
                  className="accent-teal-500 cursor-pointer"
                />
                <span>Hide Label Text</span>
              </label>
            </div>
          )}

          {/* Copy-paste Export boxes */}
          <div className="flex flex-col gap-2.5 border-t border-slate-900/5 pt-3">
            <p className="font-extrabold text-slate-950 text-[10px] tracking-wider uppercase text-slate-400">
              4. Export Configs
            </p>

            <div>
              <p className="font-bold text-slate-950 text-[10px] mb-1">
                Copy `.env` Configuration File Content:
              </p>
              <textarea
                readOnly
                value={getCopyEnvString()}
                className="w-full font-mono text-[9px] p-2 bg-slate-950 text-teal-400 rounded border border-teal-500/20 h-24 resize-none focus:outline-none"
                onClick={(e) => {
                  ;(e.target as HTMLTextAreaElement).select()
                }}
              />
              <span className="text-[8px] text-slate-400 leading-normal block mt-0.5">
                Paste inside `.env` to permanently save your username & project showcase selections.
              </span>
            </div>

            <div>
              <p className="font-bold text-slate-950 text-[10px] mb-1">
                Copy `INITIAL_BILLBOARDS` Array Code:
              </p>
              <textarea
                readOnly
                value={getCopyCodeString(billboards)}
                className="w-full font-mono text-[9px] p-2 bg-slate-950 text-teal-400 rounded border border-teal-500/20 h-24 resize-none focus:outline-none"
                onClick={(e) => {
                  ;(e.target as HTMLTextAreaElement).select()
                }}
              />
              <span className="text-[8px] text-slate-400 leading-normal block mt-0.5">
                Paste over `INITIAL_BILLBOARDS` in `src/utils/billboardUtils.ts` to save shapes.
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
