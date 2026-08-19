import { TrendingUp, TrendingDown } from 'lucide-react'

export default function StatsCard({ label, value, trend, icon: Icon, variant = 'default' }) {
  const accentMap = {
    default: 'from-agri-500 to-agri-400',
    warning: 'from-harvest-400 to-harvest-500',
    danger: 'from-red-500 to-red-400',
    info: 'from-sky-500 to-sky-400',
  }

  return (
    <div className="stat-card">
      <div
        className={`absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r ${accentMap[variant] || accentMap.default}`}
      />
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="kpi-label">{label}</p>
          <p className="kpi-value">{value}</p>
        </div>
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-cream-100 flex items-center justify-center text-agri-700 shrink-0">
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      {trend !== undefined && (
        <div className={`flex items-center gap-1 mt-3 text-xs font-medium ${trend >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
          {trend >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          <span>{Math.abs(trend)}% vs last period</span>
        </div>
      )}
    </div>
  )
}
