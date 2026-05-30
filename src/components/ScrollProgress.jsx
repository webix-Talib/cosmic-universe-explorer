import useScrollProgress from '../hooks/useScrollProgress.js'

export default function ScrollProgress() {
  const progress = useScrollProgress()

  return (
    <div className="fixed right-6 top-1/2 z-30 hidden h-32 w-[2px] -translate-y-1/2 overflow-hidden rounded-full bg-white/10 md:block">
      <div
        className="h-full w-full origin-top bg-gradient-to-b from-cyan-300 via-sky-400 to-purple-500"
        style={{ transform: `scaleY(${progress})` }}
      />
    </div>
  )
}
