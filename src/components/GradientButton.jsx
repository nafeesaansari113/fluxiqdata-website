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
  const classes = variant === 'primary'
    ? `btn-primary ${className}`
    : `btn-secondary ${className}`

  if (to) return <Link to={to} className={classes}>{children}{Icon && <Icon size={16} />}</Link>
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>{children}{Icon && <Icon size={16} />}</a>
  return <button type={type} onClick={onClick} className={classes}>{children}{Icon && <Icon size={16} />}</button>
}
