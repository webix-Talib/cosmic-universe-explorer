import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader.jsx'
import { deepSpaceThemes } from '../data/deepSpace.js'

export default function DeepSpace() {
  return (
    <section id="deep-space" data-scene="deep-space" className="section-gap">
      <div className="mx-auto w-[92%] max-w-6xl">
        <SectionHeader
          eyebrow="Deep Space"
          title="Cinematic Phenomena"
          subtitle="Hover to feel the gravity of cosmic extremes."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {deepSpaceThemes.map((item, index) => (
            <motion.div
              key={item.id}
              className="glass group relative overflow-hidden rounded-3xl p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-0 transition duration-500 group-hover:opacity-100`}
              />
              <div className="relative">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Phenomenon
                </p>
                <h3 className="mt-4 text-2xl text-white">{item.title}</h3>
                <p className="mt-4 text-slate-300">{item.description}</p>
                <div className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-purple-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
