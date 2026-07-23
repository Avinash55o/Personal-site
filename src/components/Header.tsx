import React from 'react'

export const Header: React.FC = () => {
  return (
    <div className="relative z-10 text-center flex flex-col items-center gap-3 px-4 sm:px-6 pt-16 sm:pt-20 pointer-events-none select-none">
      <h1 className="text-3xl sm:text-6xl md:text-7xl font-extrabold tracking-[0.12em] sm:tracking-[0.25em] text-slate-950 leading-tight sm:leading-none">
        AVINASH BORUAH
      </h1>
      <p className="text-[11px] sm:text-sm md:text-base font-semibold tracking-[0.25em] sm:tracking-[0.35em] text-[#00c2b2] uppercase">
        ai engineer . creator
      </p>
    </div>
  )
}
