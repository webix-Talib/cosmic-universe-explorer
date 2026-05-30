import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader.jsx'
import PlanetDetailModal from '../components/PlanetDetailModal.jsx'
import { planets } from '../data/planets.js'

const EMPTY_TEXTURE =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII='

function OrbitRing({ radius }) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius - 0.03, radius + 0.03, 128]} />
      <meshBasicMaterial color="#1b2a52" transparent opacity={0.4} />
    </mesh>
  )
}

function Planet({ planet, isActive, onSelect }) {
  const meshRef = useRef(null)
  const [texture, normalMap, cloudsMap, ringTexture, ringAlpha] =
    useTexture([
      planet.texture,
      planet.normalMap || EMPTY_TEXTURE,
      planet.clouds || EMPTY_TEXTURE,
      planet.ring?.texture || EMPTY_TEXTURE,
      planet.ring?.alpha || EMPTY_TEXTURE,
    ])

  texture.colorSpace = THREE.SRGBColorSpace
  cloudsMap.colorSpace = THREE.SRGBColorSpace
  ringTexture.colorSpace = THREE.SRGBColorSpace
  ringAlpha.colorSpace = THREE.SRGBColorSpace

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2
    }
  })

  return (
    <group position={[planet.distance, 0, 0]}>
      <mesh
        ref={meshRef}
        onClick={() => onSelect(planet)}
        onPointerOver={(event) => event.stopPropagation()}
        scale={isActive ? 1.1 : 1}
      >
        <sphereGeometry args={[planet.size, 48, 48]} />
        <meshStandardMaterial
          map={texture}
          emissive={planet.accent}
          emissiveIntensity={isActive ? 0.6 : 0.25}
          normalMap={planet.normalMap ? normalMap : null}
          roughness={planet.normalMap ? 0.4 : 0.45}
          metalness={0.15}
        />
      </mesh>
      {planet.clouds && (
        <mesh scale={1.02}>
          <sphereGeometry args={[planet.size, 48, 48]} />
          <meshStandardMaterial
            map={cloudsMap}
            transparent
            opacity={0.75}
            depthWrite={false}
          />
        </mesh>
      )}
      <mesh scale={1.06}>
        <sphereGeometry args={[planet.size, 48, 48]} />
        <meshBasicMaterial
          color={planet.accent}
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      {planet.ring && ringTexture && (
        <mesh rotation={[-Math.PI / 2, 0.2, 0]}>
          <ringGeometry
            args={[planet.size * planet.ring.innerScale, planet.size * planet.ring.outerScale, 128]}
          />
          <meshStandardMaterial
            map={planet.ring.texture ? ringTexture : null}
            color="#d9c8a6"
            alphaMap={planet.ring.alpha ? ringAlpha : null}
            transparent
            opacity={0.9}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  )
}

function PlanetScene({ selected, onSelect }) {
  const { camera } = useThree()
  const target = useMemo(() => new THREE.Vector3(0, 0, 0), [])
  const defaultPos = useMemo(() => new THREE.Vector3(0, 3, 18), [])

  useFrame(() => {
    if (selected) {
      target.set(selected.distance * 0.8, selected.size * 0.6, selected.distance)
      camera.position.lerp(target, 0.05)
    } else {
      camera.position.lerp(defaultPos, 0.04)
    }
    camera.lookAt(0, 0, 0)
  })

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 6]} intensity={1.4} />
      <pointLight position={[-8, -4, -6]} intensity={0.8} />
      {planets.map((planet) => (
        <group key={planet.id}>
          <OrbitRing radius={planet.distance} />
          <Planet
            planet={planet}
            isActive={selected?.id === planet.id}
            onSelect={onSelect}
          />
        </group>
      ))}
      <Html position={[0, -2.2, 0]} center>
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
          Tap any planet
        </p>
      </Html>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.4}
      />
    </>
  )
}

export default function PlanetSystem() {
  const [selected, setSelected] = useState(planets[2])
  const [modalPlanet, setModalPlanet] = useState(null)

  useEffect(() => {
    if (modalPlanet) {
      document.body.classList.add('modal-open')
    } else {
      document.body.classList.remove('modal-open')
    }

    return () => document.body.classList.remove('modal-open')
  }, [modalPlanet])

  return (
    <section id="planets" data-scene="planets" className="section-gap">
      <div className="mx-auto w-[92%] max-w-6xl">
        <SectionHeader
          eyebrow="Interactive Solar System"
          title="Planetary Atlas"
          subtitle="Hover or tap each world to reveal its unique character and orbit."
        />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="glass relative h-[420px] rounded-[36px] border border-white/10">
            <Canvas camera={{ position: [0, 3, 18], fov: 45 }}>
              <Suspense fallback={null}>
                <PlanetScene selected={selected} onSelect={setSelected} />
              </Suspense>
            </Canvas>
          </div>

          <motion.div
            key={selected?.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass flex flex-col justify-between rounded-[32px] p-8"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
                Selected planet
              </p>
              <h3 className="mt-4 text-3xl text-white">{selected?.name}</h3>
              <p className="mt-4 text-slate-300">{selected?.fact}</p>
            </div>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <div className="flex items-center justify-between">
                <span>Orbital radius</span>
                <span className="text-white">{selected?.distance} AU</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Relative size</span>
                <span className="text-white">{selected?.size}x</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Atmospheric glow</span>
                <span className="text-white">Active</span>
              </div>
            </div>
            <button
              type="button"
              className="mt-8 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs uppercase tracking-[0.3em] text-white transition hover:border-white/40"
              onClick={() => setModalPlanet(selected)}
            >
              Open mission briefing
            </button>
          </motion.div>
        </div>
      </div>
      <PlanetDetailModal
        planet={modalPlanet}
        onClose={() => setModalPlanet(null)}
      />
    </section>
  )
}
