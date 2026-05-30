import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import SectionHeader from '../components/SectionHeader.jsx'
import { timeline } from '../data/timeline.js'

gsap.registerPlugin(ScrollTrigger)

export default function UniverseTimeline() {
  const containerRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            end: 'bottom 30%',
            scrub: true,
          },
        },
      )

      gsap.utils.toArray('.timeline-card').forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            scrollTrigger: {
              trigger: card,
              start: 'top 75%',
            },
          },
        )
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="timeline"
      data-scene="timeline"
      className="section-gap"
      ref={containerRef}
    >
      <div className="mx-auto w-[92%] max-w-5xl">
        <SectionHeader
          eyebrow="Universe Timeline"
          title="Chronicles of Creation"
          subtitle="Scroll through the milestones that shaped our cosmic story."
        />

        <div className="relative mt-16">
          <div className="timeline-line absolute left-6 top-0 h-full w-[2px] rounded-full bg-gradient-to-b from-cyan-300 via-sky-400 to-purple-500" />

          <div className="space-y-12 pl-16">
            {timeline.map((item) => (
              <div
                key={item.id}
                className="timeline-card glass rounded-3xl p-6"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  {item.era}
                </p>
                <h3 className="mt-3 text-2xl text-white">{item.title}</h3>
                <p className="mt-3 text-slate-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
