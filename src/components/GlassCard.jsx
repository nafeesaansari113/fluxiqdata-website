export default function GlassCard({ children, className = '', hover = true }) {
  return (
    <div
      className={`glass relative overflow-hidden rounded-3xl p-6 transition-all duration-300 ${
        hover ? 'hover:-translate-y-1.5 hover:border-sky-400/30 hover:shadow-2xl hover:shadow-sky-500/10' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
