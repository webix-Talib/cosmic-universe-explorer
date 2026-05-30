import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import SectionHeader from '../components/SectionHeader.jsx'
import MilkyWayFlythrough from '../components/MilkyWayFlythrough.jsx'
import {
  milkyWayFacts,
  milkyWayArms,
  milkyWayTimeline,
} from '../data/milkyWay.js'

gsap.registerPlugin(ScrollTrigger)

export default function MilkyWay() {
  const containerRef = useRef(null)
  const [selectedMarker, setSelectedMarker] = useState(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.mw-parallax').forEach((layer, index) => {
        gsap.to(layer, {
          y: (index + 1) * -40,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="milky-way" data-scene="milky-way" className="section-gap" ref={containerRef}>
      <div className="mx-auto w-[92%] max-w-6xl">
        <SectionHeader
          eyebrow="Milky Way"
          title="Galactic Core Observatory"
          subtitle="Explore the structure, scale, and rhythm of our home galaxy."
        />

        <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-[#060b18] via-[#0b1020] to-[#0d142b] p-10">
          <div className="absolute inset-0 opacity-60">
            <div className="mw-parallax absolute left-10 top-10 h-64 w-64 rounded-full bg-cyan-400/20 blur-[120px]" />
            <div className="mw-parallax absolute right-20 top-32 h-72 w-72 rounded-full bg-purple-500/20 blur-[140px]" />
            <div className="mw-parallax absolute bottom-10 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-sky-400/20 blur-[140px]" />
          </div>

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <h3 className="text-3xl text-white">Spiral structure</h3>
              <p className="text-slate-300">
                The Milky Way is a barred spiral galaxy with vast arms of star
                formation, a dense bulge, and a supermassive black hole at its
                core. Our solar system orbits within the Orion Arm, moving
                through stellar neighborhoods over 230 million years per
                galactic year.
              </p>
              <MilkyWayFlythrough onSelect={setSelectedMarker} />
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Drag to orbit. Hover labels. Click to pin details.
              </p>
              {selectedMarker && (
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Selected marker
                  </p>
                  <h4 className="mt-2 text-xl text-white">
                    {selectedMarker.name}
                  </h4>
                  <p className="mt-2 text-sm text-slate-300">
                    {selectedMarker.detail}
                  </p>
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                {milkyWayFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                      {fact.label}
                    </p>
                    <p className="mt-2 text-lg text-white">{fact.value}</p>
                    <p className="mt-2 text-sm text-slate-300">
                      {fact.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Major spiral arms
                </p>
                <div className="mt-4 space-y-3">
                  {milkyWayArms.map((arm) => (
                    <div
                      key={arm.name}
                      className="flex items-center justify-between text-sm text-slate-200"
                    >
                      <span>{arm.name}</span>
                      <span className="text-white">{arm.stars}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Galactic timeline
                </p>
                <ul className="mt-4 space-y-3 text-sm text-slate-200">
                  {milkyWayTimeline.map((event) => (
                    <li key={event.title}>
                      <span className="text-white">{event.title}</span> —
                      <span className="text-slate-300"> {event.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
