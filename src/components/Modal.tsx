import React, { useLayoutEffect, useRef } from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  size?: 'md' | 'xl' | '2xl'
  /** Screen-space rect of the billboard that was clicked, used to animate the
   *  panel outward from that point instead of a generic centered pop-up. */
  originRect?: DOMRect | null
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, size = 'md', originRect }) => {
  const panelRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const panel = panelRef.current
    if (!panel) return

    if (!originRect) {
      panel.classList.add('animate-scale-up')
      return
    }

    const finalRect = panel.getBoundingClientRect()
    const scaleX = originRect.width / finalRect.width
    const scaleY = originRect.height / finalRect.height
    const dx = (originRect.left + originRect.width / 2) - (finalRect.left + finalRect.width / 2)
    const dy = (originRect.top + originRect.height / 2) - (finalRect.top + finalRect.height / 2)

    panel.style.transition = 'none'
    panel.style.opacity = '0'
    panel.style.transform = `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})`
    // Force a reflow so the browser commits the initial transform before we animate away from it.
    void panel.offsetHeight

    requestAnimationFrame(() => {
      panel.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease-out'
      panel.style.opacity = '1'
      panel.style.transform = 'translate(0, 0) scale(1, 1)'
    })
  }, [originRect])

  if (!isOpen) return null

  const sizeClass = size === '2xl' ? 'max-w-6xl' : size === 'xl' ? 'max-w-4xl' : 'max-w-lg'

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 backdrop-blur-sm p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className={`blueprint-panel w-full p-6 sm:p-8 relative max-h-[85vh] overflow-y-auto no-scrollbar ${sizeClass}`}
        style={{ transformOrigin: 'center' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="blueprint-close absolute top-4 right-4 w-7 h-7 flex items-center justify-center text-slate-600 hover:text-teal-700 cursor-pointer font-mono text-xs"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  )
}

