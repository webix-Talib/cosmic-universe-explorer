import { useEffect } from 'react'

export default function useSceneObserver() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll('section[data-scene]'),
    )

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length) {
          document.body.dataset.scene = visible[0].target.dataset.scene
        }
      },
      { threshold: [0.2, 0.5, 0.8] },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])
}
