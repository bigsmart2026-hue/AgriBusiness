import { useState, useEffect, useMemo } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import EmptyState from './EmptyState'

export default function DataTable({
  columns,
  data = [],
  onRowClick,
  loading = false,
  emptyMessage = 'No data available',
  emptyAction,
  pagination = false,
  pageSize = 10,
  toolbar,
}) {
  const [page, setPage] = useState(1)

  useEffect(() => {
    setPage(1)
  }, [data.length, pagination])

  const totalPages = useMemo(
    () => (pagination ? Math.max(1, Math.ceil(data.length / pageSize)) : 1),
    [data.length, pageSize, pagination]
  )

  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [totalPages, page])

  const rows = useMemo(
    () => (pagination ? data.slice((page - 1) * pageSize, page * pageSize) : data),
    [data, page, pageSize, pagination]
  )

  const startItem = pagination && data.length > 0 ? (page - 1) * pageSize + 1 : 0
  const endItem = pagination ? Math.min(page * pageSize, data.length) : 0

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-card overflow-hidden">
      {toolbar && <div className="px-4 py-3 border-b border-stone-100">{toolbar}</div>}
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="border-b border-stone-100 bg-stone-50/60">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider text-left whitespace-nowrap ${col.className || ''}`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b border-stone-50">
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      <div className="h-4 rounded-md skeleton" />
                    </td>
                  ))}
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <EmptyState message={emptyMessage} action={emptyAction} />
                </td>
              </tr>
            ) : (
              rows.map((row, i) => (
                <tr
                  key={row.id || row.batchId || row.pondId || row.dogId || i}
                  onClick={() => onRowClick?.(row)}
                  className={`border-b border-stone-50 transition-colors ${
                    onRowClick ? 'cursor-pointer hover:bg-agri-50/40' : 'hover:bg-stone-50/50'
                  }`}
                >
                  {columns.map((col) => (
                    <td key={col.key} className={`px-4 py-3 text-stone-700 align-middle ${col.cellClass || ''}`}>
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
                    p === page ? 'bg-agri-600 text-white' : 'text-stone-500 hover:bg-stone-100'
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
}