import { memo, useCallback } from 'react'

function Pagination({ page, totalPages, onPageChange, disabled }) {
  const goPrevious = useCallback(() => onPageChange(page - 1), [onPageChange, page])
  const goNext = useCallback(() => onPageChange(page + 1), [onPageChange, page])

  if (totalPages <= 1) {
    return null
  }

  return (
    <nav className="pagination" aria-label="Search results pagination">
      <button type="button" onClick={goPrevious} disabled={disabled || page <= 1}>
        Previous
      </button>
      <span aria-live="polite">
        Page {page} of {totalPages}
      </span>
      <button type="button" onClick={goNext} disabled={disabled || page >= totalPages}>
        Next
      </button>
    </nav>
  )
}

export default memo(Pagination)
