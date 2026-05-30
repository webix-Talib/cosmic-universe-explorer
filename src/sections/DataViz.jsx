import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader.jsx'
import HoloCard from '../components/HoloCard.jsx'
import { dataPanels } from '../data/dataViz.js'
import { metrics } from '../data/metrics.js'

export default function DataViz() {
  return (
    <section id="data" data-scene="data" className="section-gap">
      <div className="mx-auto w-[92%] max-w-6xl">
        <SectionHeader
          eyebrow="Cosmic Data"
          title="Holographic Observatory"
          subtitle="Live metrics and scale visualizations for interstellar clarity."
        />

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-6 md:grid-cols-2">
            {dataPanels.map((panel) => (
              <HoloCard
                key={panel.id}
                title={panel.title}
                description={panel.description}
              >
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white">
                  {panel.value}
                </div>
              </HoloCard>
            ))}
          </div>

          <div className="glass rounded-3xl p-6">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Signal dashboard
            </p>
            <h3 className="mt-3 text-2xl text-white">Cosmic telemetry</h3>
            <div className="mt-6 space-y-4">
              {metrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
                >
                  <span className="text-slate-200">{metric.label}</span>
                  <div className="text-right">
                    <p className="text-white">{metric.value}</p>
                    <p className="text-xs text-cyan-200">{metric.trend}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[70, 52, 90].map((value, index) => (
            <div
              key={`radial-${value}`}
              className="glass flex flex-col items-center gap-4 rounded-3xl p-8 text-center"
            >
              <div className="relative flex h-28 w-28 items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-white/10" />
                <div
                  className="absolute inset-0 rounded-full border-4 border-cyan-300"
                  style={{
                    borderColor: index === 1 ? '#8d5bff' : '#49f5ff',
                    clipPath: `inset(${100 - value}% 0 0 0)`,
                  }}
                />
                <span className="text-xl text-white">{value}%</span>
              </div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
                Signal {index + 1}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
