export default function HoloCard({ title, description, children }) {
  return (
    <div className="glass flex h-full flex-col gap-4 rounded-3xl p-6 text-slate-200">
      <div>
        <h3 className="text-lg text-white">{title}</h3>
        {description && <p className="mt-2 text-sm text-slate-300">{description}</p>}
      </div>
      {children}
    </div>
  )
}
