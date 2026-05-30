export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-4 text-xs uppercase tracking-[0.4em] text-slate-400">
        {eyebrow}
      </p>
      <h2 className="font-display text-3xl text-white md:text-4xl">
        <span className="text-gradient">{title}</span>
      </h2>
      {subtitle && <p className="mt-4 text-slate-300">{subtitle}</p>}
    </div>
  )
}
