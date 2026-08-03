import { Link } from 'react-router-dom'

export default function GradientButton({
  to,
  href,
  onClick,
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  icon: Icon,
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-sky-400'

  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-sky-400 to-indigo-500 text-[#050816] shadow-lg shadow-sky-500/20 hover:shadow-sky-400/40 hover:-translate-y-0.5 hover:brightness-110'
      : 'glass text-slate-900 hover:border-sky-400/40 hover:-translate-y-0.5 hover:text-slate-900'

  const classes = `${base} ${styles} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
        {Icon && <Icon size={16} />}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {Icon && <Icon size={16} />}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
      {Icon && <Icon size={16} />}
    </button>
  )
}
