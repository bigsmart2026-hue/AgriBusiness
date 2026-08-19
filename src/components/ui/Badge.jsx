export default function Badge({ children, color = 'text-stone-600', bg = 'bg-stone-100', icon: Icon, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${bg} ${color} ${className}`}>
      {Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  )
}

export function StatusBadge({ value, options, fallback = '—' }) {
  const opt = options?.find((o) => o.value === value || o.label === value)
  if (!opt) {
    return <Badge color="text-stone-500" bg="bg-stone-100">{fallback}</Badge>
  }
  return <Badge color={opt.color} bg={opt.bg}>{opt.label || opt.value}</Badge>
}