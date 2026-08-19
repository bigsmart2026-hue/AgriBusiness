import { memo } from 'react'

const Skeleton = memo(function Skeleton({ className = '', variant = 'text', width, height }) {
  const style = {
    ...(width && { width }),
    ...(height && { height }),
  }

  const base = variant === 'circle'
    ? 'rounded-full skeleton'
    : variant === 'card'
      ? 'rounded-xl skeleton h-32'
      : 'rounded-md skeleton-text'

  return <div className={`${base} ${className}`} style={style} aria-hidden="true" />
})

function TableSkeleton({ rows = 5, columns = 4 }) {
  return (
    <div className="bg-white rounded-xl border border-stone-100 overflow-hidden">
      <div className="p-4 border-b border-stone-100">
        <Skeleton variant="text" width="30%" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-4 py-3 border-b border-stone-50">
          {Array.from({ length: columns }).map((__, j) => (
            <Skeleton key={j} variant="text" width={`${Math.random() * 30 + 10}%`} />
          ))}
        </div>
      ))}
    </div>
  )
}

function StatsSkeleton({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white rounded-xl border border-stone-100 p-4 space-y-3">
          <Skeleton variant="text" width="40%" />
          <Skeleton variant="text" width="60%" height="1.5rem" />
        </div>
      ))}
    </div>
  )
}

export { Skeleton, TableSkeleton, StatsSkeleton }
