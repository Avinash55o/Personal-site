import React from 'react'

interface MobilePageProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
}

// Full-screen inline page for mobile — deliberately not a popup/modal:
// no backdrop dim, no floating card, just the next "page" of the site.
export const MobilePage: React.FC<MobilePageProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-40 bg-[#FAF5E8] flex flex-col animate-fade-in">
      <div className="flex items-center px-5 pt-6 pb-3 shrink-0">
        <button
          onClick={onClose}
          className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-600 hover:text-teal-700 cursor-pointer"
        >
          <span className="text-base leading-none">←</span> Back
        </button>
      </div>
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-10">
        {children}
      </div>
    </div>
  )
}
