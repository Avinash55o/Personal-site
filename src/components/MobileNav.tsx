import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

interface NavItem {
  id: string
  label: string
}

// Projects and Experience live inline on the mobile home page, and Agent has its
// own floating trigger — so the menu only needs the remaining sections.
const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Tech Stack' },
  { id: 'credentials___certifications', label: 'Credentials & Certifications' },
  { id: 'contact', label: 'Contact' },
]

interface MobileNavProps {
  activeSection: string | null
  onSelect: (id: string) => void
}

export const MobileNav: React.FC<MobileNavProps> = ({ activeSection, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Hamburger trigger */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed top-6 right-5 z-30 w-10 h-10 flex items-center justify-center rounded-sm bg-[#FAF5E8]/90 backdrop-blur-md border border-slate-900/15 shadow-md cursor-pointer"
        aria-label="Open navigation"
      >
        <Menu size={20} strokeWidth={2} className="text-slate-900" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-40 bg-[#FAF5E8] flex flex-col animate-fade-in">
          <div className="flex items-center justify-between px-5 pt-6 pb-4 border-b border-slate-900/10">
            <span className="text-xs font-extrabold tracking-widest uppercase text-slate-500">
              Navigate
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="blueprint-close w-8 h-8 flex items-center justify-center text-slate-600 hover:text-teal-700 cursor-pointer"
              aria-label="Close navigation"
            >
              <X size={16} strokeWidth={2} />
            </button>
          </div>

          <nav className="flex flex-col overflow-y-auto no-scrollbar">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setIsOpen(false)
                  onSelect(item.id)
                }}
                className={`text-left px-5 py-4 border-b border-slate-900/5 text-base font-bold tracking-wide uppercase transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? 'text-teal-700 bg-slate-950/5'
                    : 'text-slate-800 hover:bg-slate-950/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}
