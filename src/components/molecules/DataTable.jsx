import { useState, memo } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { TableSkeleton } from '../atoms/Skeleton'
import EmptyState from '../ui/EmptyState'

const DataTable = memo(function DataTable({
  columns,
  data,
  onRowClick,
  loading = false,
  emptyMessage = 'No data available',
  emptyIcon,
  emptyAction,
  pagination = false,
  pageSize = 10,
}) {
  const [page, setPage] = useState(1)

  const totalPages = pagination ? Math.ceil(data.length / pageSize) : 1
  const paginatedData = pagination
    ? data.slice((page - 1) * pageSize, page * pageSize)
    : data

  const startItem = pagination ? (page - 1) * pageSize + 1 : 0
  const endItem = pagination ? Math.min(page * pageSize, data.length) : 0

  if (loading) return <TableSkeleton rows={5} columns={columns.length} />

  return (
    <div className="bg-white rounded-xl border border-stone-100 overflow-hidden shadow-sm">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-stone-100 bg-stone-50/50">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider text-left ${col.className || ''}`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <EmptyState icon={emptyIcon} message={emptyMessage} action={emptyAction} />
                </td>
              </tr>
            ) : (
              paginatedData.map((row, i) => (
                <tr
                  key={row.id || row.batchId || row.pondId || i}
                  onClick={() => onRowClick?.(row)}
                  className={`border-b border-stone-50 transition-colors ${onRowClick ? 'cursor-pointer hover:bg-stone-50/50' : 'hover:bg-stone-50/30'}`}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-4 py-3 text-stone-700 ${col.cellClass || ''}`}
                    >
                      {col.render ? col.render(row) : row[col.key] ?? '—'}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {pagination && totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-stone-100 bg-stone-50/30">
          <p className="text-xs text-stone-500">
            Showing {startItem}–{endItem} of {data.length}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-600 hover:bg-stone-100 disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              const start = Math.max(1, Math.min(page - 2, totalPages - 4))
              const p = start + i
              if (p > totalPages) return null
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors ${
                    p === page
                      ? 'bg-agri-500 text-white'
                      : 'text-stone-500 hover:bg-stone-100'
                  }`}
                >
                  {p}
                </button>
              )
            })}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-600 hover:bg-stone-100 disabled:opacity-30 disabled:cursor-not-allowed"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
})

export { DataTable }
