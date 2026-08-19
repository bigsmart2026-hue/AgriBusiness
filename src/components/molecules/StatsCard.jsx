import { memo } from 'react'
import { ChartLine, ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { Skeleton } from '../atoms/Skeleton'

const accentMap = {
  default: 'from-agri-500 to-agri-400',
  warning: 'from-amber-500 to-amber-400',
  danger: 'from-red-500 to-red-400',
  info: 'from-sky-500 to-sky-400',
}

const StatsCard = memo(function StatsCard({
  label,
  value,
  trend,
  icon: Icon,
  variant = 'default',
  loading = false,
  delay = 0,
}) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-stone-100 p-4 space-y-2">
        <Skeleton variant="text" width="50%" />
        <Skeleton variant="text" width="70%" height="1.5rem" />
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: delay * 0.05, ease: 'easeOut' }}
      className="bg-white rounded-xl border border-stone-100 p-4 relative overflow-hidden"
    >
      <div className={`absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r ${accentMap[variant] || accentMap.default}`} />
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider">{label}</p>
          <p className="text-2xl font-bold text-stone-800 tracking-tight">{value}</p>
        </div>
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-stone-50 flex items-center justify-center text-stone-400 shrink-0">
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      {trend !== undefined && (
        <div className={`flex items-center gap-1 mt-3 text-xs font-medium ${trend >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
          {trend >= 0 ? <ChartLine className="w-3.5 h-3.5" /> : <ArrowDown className="w-3.5 h-3.5" />}
          <span>{Math.abs(trend)}% vs last period</span>
        </div>
      )}
    </motion.div>
  )
})

export { StatsCard }
