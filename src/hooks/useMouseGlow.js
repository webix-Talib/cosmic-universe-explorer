import { useEffect } from 'react'

export default function useMouseGlow() {
  useEffect(() => {
    const handleMove = (event) => {
      document.documentElement.style.setProperty(
        '--glow-x',
        `${event.clientX}px`,
      )
      document.documentElement.style.setProperty(
        '--glow-y',
        `${event.clientY}px`,
      )
    }

    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])
}
