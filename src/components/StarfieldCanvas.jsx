import { Canvas } from '@react-three/fiber'
import { Stars } from '@react-three/drei'

export default function StarfieldCanvas() {
  return (
    <Canvas
      className="starfield-canvas"
      dpr={[1, 2]}
      camera={{ position: [0, 0, 1] }}
      gl={{ antialias: true, alpha: true }}
    >
      <Stars radius={160} depth={60} count={5000} factor={4} fade speed={1} />
    </Canvas>
  )
}
