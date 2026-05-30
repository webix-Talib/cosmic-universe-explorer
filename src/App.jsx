import { Suspense, lazy, useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import FloatingNav from './components/FloatingNav.jsx'
import CursorGlow from './components/CursorGlow.jsx'
import StarfieldCanvas from './components/StarfieldCanvas.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import WarpTransition from './components/WarpTransition.jsx'
import AmbientAudio from './components/AmbientAudio.jsx'
import Hero from './sections/Hero.jsx'
import UniverseTimeline from './sections/UniverseTimeline.jsx'
import DataViz from './sections/DataViz.jsx'
import DeepSpace from './sections/DeepSpace.jsx'
import MilkyWay from './sections/MilkyWay.jsx'
import Footer from './sections/Footer.jsx'
import useLenis from './hooks/useLenis.js'
import useActiveSection from './hooks/useActiveSection.js'
import useSceneObserver from './hooks/useSceneObserver.js'

const PlanetSystem = lazy(() => import('./sections/PlanetSystem.jsx'))

function App() {
  useLenis()
  useSceneObserver()

  const [isLoading, setIsLoading] = useState(true)
  const [warpActive, setWarpActive] = useState(false)

  const sections = useMemo(
    () => [
      { id: 'hero', label: 'Home' },
      { id: 'planets', label: 'Planets' },
      { id: 'timeline', label: 'Timeline' },
      { id: 'deep-space', label: 'Deep Space' },
      { id: 'milky-way', label: 'Milky Way' },
      { id: 'data', label: 'Data' },
    ],
    [],
  )

  const activeId = useActiveSection(sections.map((section) => section.id))

  const handleExplore = () => {
    setWarpActive(true)
    window.setTimeout(() => setWarpActive(false), 1200)
    const target = document.getElementById('planets')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="cosmic-shell font-body">
      <StarfieldCanvas />
      <CursorGlow />
      <ScrollProgress />
      <WarpTransition active={warpActive} />
      <AmbientAudio />

      <FloatingNav sections={sections} activeId={activeId} />

      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <main className="relative">
        <Hero onExplore={handleExplore} />

        <Suspense
          fallback={
            <div className="section-gap text-center text-slate-200">
              Loading planetary systems...
            </div>
          }
        >
          <PlanetSystem />
        </Suspense>

        <UniverseTimeline />
        <DeepSpace />
        <MilkyWay />
        <DataViz />
      </main>

      <Footer />
    </div>
  )
}

export default App
