import { useEffect, useRef, useState } from 'react'
import { FiVolume2, FiVolumeX } from 'react-icons/fi'

export default function AmbientAudio() {
  const [enabled, setEnabled] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    if (!enabled && audioRef.current?.gain) {
      audioRef.current.gain.gain.linearRampToValueAtTime(
        0,
        audioRef.current.ctx.currentTime + 0.6,
      )
      return
    }

    if (enabled && !audioRef.current) {
      const ctx = new AudioContext()
      const gain = ctx.createGain()
      const filter = ctx.createBiquadFilter()
      const oscillator = ctx.createOscillator()
      const subOscillator = ctx.createOscillator()

      filter.type = 'lowpass'
      filter.frequency.value = 380

      oscillator.type = 'sine'
      oscillator.frequency.value = 110

      subOscillator.type = 'triangle'
      subOscillator.frequency.value = 55

      gain.gain.value = 0

      oscillator.connect(filter)
      subOscillator.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)

      oscillator.start()
      subOscillator.start()

      audioRef.current = { ctx, gain }
    }

    if (enabled && audioRef.current?.ctx?.state === 'suspended') {
      audioRef.current.ctx.resume()
    }

    if (enabled && audioRef.current?.gain) {
      audioRef.current.gain.gain.linearRampToValueAtTime(
        0.05,
        audioRef.current.ctx.currentTime + 0.8,
      )
    }
  }, [enabled])

  return (
    <button
      type="button"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white backdrop-blur"
      onClick={() => setEnabled((prev) => !prev)}
      aria-pressed={enabled}
    >
      {enabled ? <FiVolume2 /> : <FiVolumeX />}
      {enabled ? 'Audio on' : 'Audio off'}
    </button>
  )
}
