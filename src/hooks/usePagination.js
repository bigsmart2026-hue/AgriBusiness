import { useState, useMemo, useCallback } from 'react'

export function usePagination(data = [], pageSize = 10) {
  const [page, setPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(data.length / pageSize))

  const paginatedData = useMemo(
    () => data.slice((page - 1) * pageSize, page * pageSize),
    [data, page, pageSize]
  )

  const nextPage = useCallback(() => {
    setPage((p) => Math.min(totalPages, p + 1))
  }, [totalPages])

  const prevPage = useCallback(() => {
    setPage((p) => Math.max(1, p - 1))
  }, [])

  const goToPage = useCallback((p) => {
    setPage(Math.max(1, Math.min(totalPages, p)))
  }, [totalPages])

  const reset = useCallback(() => setPage(1), [])

  return {
    page,
    pageSize,
    totalPages,
    total: data.length,
    data: paginatedData,
    nextPage,
    prevPage,
    goToPage,
    reset,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  }
}
