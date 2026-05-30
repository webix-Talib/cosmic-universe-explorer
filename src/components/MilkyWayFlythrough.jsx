import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls } from '@react-three/drei'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { galacticMarkers } from '../data/milkyWay.js'

function GalaxyPoints() {
  const pointsRef = useRef(null)
  const { viewport } = useThree()

  const { positions, colors } = useMemo(() => {
    const starCount = 7000
    const arms = 4
    const radius = 28
    const bulgeRadius = 8

    const positionsArray = new Float32Array(starCount * 3)
    const colorsArray = new Float32Array(starCount * 3)

    const coreColor = new THREE.Color('#f7d7a8')
    const armColor = new THREE.Color('#6bd7ff')

    for (let i = 0; i < starCount; i += 1) {
      const armIndex = i % arms
      const armOffset = (Math.PI * 2 * armIndex) / arms
      const t = i / starCount

      const r = Math.pow(Math.random(), 0.45) * radius
      const angle = r * 0.35 + armOffset + (Math.random() - 0.5) * 0.4
      const y = (Math.random() - 0.5) * (r < bulgeRadius ? 5.5 : 1.6)

      const x = Math.cos(angle) * r + (Math.random() - 0.5) * 0.6
      const z = Math.sin(angle) * r + (Math.random() - 0.5) * 0.6

      positionsArray[i * 3] = x
      positionsArray[i * 3 + 1] = y
      positionsArray[i * 3 + 2] = z

      const color = coreColor.clone().lerp(armColor, Math.min(1, r / radius))
      colorsArray[i * 3] = color.r
      colorsArray[i * 3 + 1] = color.g
      colorsArray[i * 3 + 2] = color.b
    }

    return { positions: positionsArray, colors: colorsArray }
  }, [])

  useFrame(({ clock }) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = clock.getElapsedTime() * 0.02
      pointsRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.05) * 0.03
    }
  })

  const size = Math.max(0.02, viewport.width * 0.003)

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          itemSize={3}
          count={positions.length / 3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={colors}
          itemSize={3}
          count={colors.length / 3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        vertexColors
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Marker({ marker, onHover, onSelect, isActive }) {
  const color = marker.type === 'planet' ? '#49f5ff' : '#f5d68a'

  return (
    <group position={marker.position}>
      <mesh
        onPointerOver={(event) => {
          event.stopPropagation()
          onHover(marker)
        }}
        onPointerOut={(event) => {
          event.stopPropagation()
          onHover(null)
        }}
        onClick={(event) => {
          event.stopPropagation()
          onSelect(marker)
        }}
      >
        <sphereGeometry args={[marker.type === 'planet' ? 0.26 : 0.22, 24, 24]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isActive ? 1 : 0.7}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>
      <Html
        distanceFactor={8}
        className={`mw-label ${isActive ? 'mw-label--active' : ''}`}
        style={{ pointerEvents: 'none' }}
      >
        {marker.name}
      </Html>
    </group>
  )
}

export default function MilkyWayFlythrough({ onSelect }) {
  const [hovered, setHovered] = useState(null)

  return (
    <div className="mw-canvas rounded-[32px] border border-white/10 bg-black/40">
      <Canvas camera={{ position: [0, 6, 22], fov: 45 }} dpr={[1, 2]}>
        <color attach="background" args={['#05070d']} />
        <fog attach="fog" args={['#05070d', 12, 45]} />
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.2} />
        <GalaxyPoints />
        {galacticMarkers.map((marker) => (
          <Marker
            key={marker.id}
            marker={marker}
            onHover={setHovered}
            onSelect={onSelect}
            isActive={hovered?.id === marker.id}
          />
        ))}
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={8}
          maxDistance={36}
          dampingFactor={0.08}
          enableDamping
        />
      </Canvas>
    </div>
  )
}
