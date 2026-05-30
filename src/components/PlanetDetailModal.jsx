import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiX } from 'react-icons/fi'

export default function PlanetDetailModal({ planet, onClose }) {
  useEffect(() => {
    if (!planet) return

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [planet, onClose])

  return (
    <AnimatePresence>
      {planet && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="glass relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-[36px]"
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4 }}
          >
            <div className="absolute right-6 top-6">
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white"
                aria-label="Close planet details"
              >
                <FiX />
              </button>
            </div>

            <div className="grid gap-6 p-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-6">
                <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
                  Mission briefing
                </p>
                <h2 className="font-display text-3xl text-white">
                  {planet.name}
                </h2>
                <p className="text-slate-300">{planet.overview}</p>

                <div className="grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-5 text-sm">
                  {planet.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center justify-between text-slate-200"
                    >
                      <span>{stat.label}</span>
                      <span className="text-white">{stat.value}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Atmosphere
                  </p>
                  <p className="mt-3 text-sm text-slate-200">
                    {planet.atmosphere}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Composition
                  </p>
                  <p className="mt-3 text-sm text-slate-200">
                    {planet.composition}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Temperature range
                  </p>
                  <p className="mt-3 text-sm text-slate-200">
                    {planet.temperature}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Notable missions
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-200">
                    {planet.missions.map((mission) => (
                      <li key={mission}>• {mission}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Key highlights
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-200">
                    {planet.highlights.map((highlight) => (
                      <li key={highlight}>• {highlight}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
