import { useEffect } from 'react'
import { motion } from 'framer-motion'

export default function LoadingScreen({ onComplete }) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete()
    }, 2200)

    return () => window.clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070d]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.6em] text-slate-400">
          Initializing
        </p>
        <p className="text-gradient font-display text-3xl">Cosmic Universe</p>
        <div className="mt-6 h-1 w-56 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full w-full bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500"
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 2.2, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </motion.div>
  )
}
