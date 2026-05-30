import { motion } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { Float, OrbitControls } from '@react-three/drei'
import { Suspense } from 'react'

function HeroSphere() {
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh>
        <sphereGeometry args={[1.4, 64, 64]} />
        <meshStandardMaterial
          color="#1b2a52"
          emissive="#2aa8ff"
          emissiveIntensity={0.35}
          roughness={0.35}
          metalness={0.2}
        />
      </mesh>
    </Float>
  )
}

export default function Hero({ onExplore }) {
  return (
    <section
      id="hero"
      data-scene="hero"
      className="section-gap relative overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="noise-layer" />
        <div className="shooting-star" />
      </div>

      <div className="mx-auto grid w-[92%] max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-5 text-xs uppercase tracking-[0.5em] text-slate-400"
          >
            NASA meets cinematic design
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            COSMIC <span className="text-gradient">UNIVERSE</span> EXPLORER
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="mt-6 max-w-xl text-lg text-slate-300"
          >
            Journey through space, time, and creation with cinematic visuals,
            interactive planets, and a living cosmic archive.
          </motion.p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onExplore}
              className="rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500 px-8 py-4 text-sm font-semibold uppercase tracking-[0.3em] text-black shadow-glow transition hover:scale-[1.02]"
            >
              Begin Exploration
            </button>
            <div className="glass rounded-full px-6 py-3 text-xs uppercase tracking-[0.3em] text-slate-200">
              Ambient audio ready
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="glass absolute -inset-6 rounded-[40px] opacity-60" />
          <div className="relative h-[360px] w-full overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-[#0c142c] to-[#05070d]">
            <Suspense fallback={null}>
              <Canvas camera={{ position: [0, 0, 4] }}>
                <ambientLight intensity={0.4} />
                <directionalLight position={[2, 2, 3]} intensity={1.4} />
                <HeroSphere />
                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.6} />
              </Canvas>
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  )
}
