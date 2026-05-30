import useMouseGlow from '../hooks/useMouseGlow.js'

export default function CursorGlow() {
  useMouseGlow()
  return <div className="cursor-glow" />
}
