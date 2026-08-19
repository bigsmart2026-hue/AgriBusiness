import { memo } from 'react'
import { StatsCard } from './StatsCard'

const StatGrid = memo(function StatGrid({ items, columns = 4, loading = false }) {
  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${columns} gap-4`}
      style={{ gridTemplateColumns: `repeat(${Math.min(columns, 4)}, minmax(0, 1fr))` }}
    >
      {items.map((item, i) => (
        <StatsCard key={item.label} {...item} delay={i} loading={loading} />
      ))}
    </div>
  )
})

export { StatGrid }
