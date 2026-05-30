import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'

export default function FloatingNav({ sections, activeId }) {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-6 left-1/2 z-40 w-[92%] max-w-6xl -translate-x-1/2">
      <div className="glass flex items-center justify-between rounded-full px-6 py-4 text-sm text-white">
        <div className="flex items-center gap-3">
          <span className="text-gradient font-display text-lg">COSMIC</span>
          <span className="hidden text-xs uppercase tracking-[0.35em] text-slate-400 sm:inline">
            Explorer
          </span>
        </div>

        <div className="hidden items-center gap-6 lg:flex">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="relative text-xs uppercase tracking-[0.35em] text-slate-300 transition hover:text-white"
            >
              {section.label}
              {activeId === section.id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-400"
                />
              )}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div className="glass mt-3 flex flex-col gap-3 rounded-2xl px-6 py-4 text-xs uppercase tracking-[0.3em] text-slate-200 lg:hidden">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="transition hover:text-white"
              onClick={() => setOpen(false)}
            >
              {section.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
