export default function GlassCard({ children, className = '', hover = true }) {
  return (
    <div
      className={`card relative overflow-hidden p-8 ${
        hover ? 'transition-all hover:-translate-y-1 hover:shadow-lg' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
