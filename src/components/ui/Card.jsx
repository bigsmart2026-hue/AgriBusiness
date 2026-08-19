export function Card({ children, className = '', hover = false }) {
  return (
    <div className={`bg-white rounded-2xl border border-stone-100 shadow-card ${hover ? 'transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5' : ''} ${className}`}>
      {children}
    </div>
  )
}

export function CardHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-stone-100">
      <div className="min-w-0">
        <h3 className="font-bold text-stone-800 text-sm">{title}</h3>
        {subtitle && <p className="text-xs text-stone-400 mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function CardBody({ children, className = '' }) {
  return <div className={`px-5 py-4 ${className}`}>{children}</div>
}

export default Card