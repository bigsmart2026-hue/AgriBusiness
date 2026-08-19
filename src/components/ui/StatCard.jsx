export default function StatCard({ label, value, icon: Icon, variant = 'default', hint, trend }) {
  const variants = {
    default: 'from-agri-50 to-emerald-50/40 text-agri-600',
    success: 'from-emerald-50 to-teal-50/40 text-emerald-600',
    warning: 'from-amber-50 to-orange-50/40 text-amber-600',
    danger: 'from-red-50 to-rose-50/40 text-red-500',
    info: 'from-sky-50 to-blue-50/40 text-sky-600',
    purple: 'from-purple-50 to-violet-50/40 text-purple-600',
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-stone-100 bg-white shadow-card p-4">
      <div className={`absolute -top-4 -right-4 w-20 h-20 rounded-full bg-gradient-to-br ${variants[variant]} opacity-60 blur-2xl pointer-events-none`} />
      <div className="relative flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">{label}</p>
          <p className="text-lg sm:text-xl font-bold text-stone-800 mt-1 truncate">{value}</p>
          {(hint || trend !== undefined) && (
            <p className="text-xs text-stone-400 mt-1 flex items-center gap-1">
              {trend !== undefined && (
                <span className={trend >= 0 ? 'text-emerald-500' : 'text-red-400'}>
                  {trend >= 0 ? '▲' : '▼'} {Math.abs(trend)}%
                </span>
              )}
              {hint && <span className="truncate">{hint}</span>}
            </p>
          )}
        </div>
        {Icon && (
          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${variants[variant]} flex items-center justify-center shrink-0`}>
            <Icon className="w-4.5 h-4.5" />
          </div>
        )}
      </div>
    </div>
  )
}