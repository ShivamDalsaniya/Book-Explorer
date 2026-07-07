import { useCallback, useMemo, useState } from 'react'
import { searchBooks } from '../api/googleBooks.js'

const PAGE_SIZE = 12

export function useBooks() {
  const [books, setBooks] = useState([])
  const [totalItems, setTotalItems] = useState(0)
  const [query, setQuery] = useState(null)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [hasSearched, setHasSearched] = useState(false)

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(Math.min(totalItems, 1000) / PAGE_SIZE)),
    [totalItems],
  )

  const runSearch = useCallback(async (fields, pageNumber = 1) => {
    setLoading(true)
    setError('')
    setHasSearched(true)

    try {
      const startIndex = (pageNumber - 1) * PAGE_SIZE
      const result = await searchBooks(fields, {
        maxResults: PAGE_SIZE,
        startIndex,
      })

      setBooks(result.books)
      setTotalItems(result.totalItems)
      setQuery(fields)
      setPage(pageNumber)
    } catch (searchError) {
      setBooks([])
      setTotalItems(0)
      setError(searchError.message || 'Something went wrong while searching books.')
    } finally {
      setLoading(false)
    }
  }, [])

  const goToPage = useCallback(
    (pageNumber) => {
      if (!query || pageNumber < 1 || pageNumber > totalPages) {
        return
      }

      runSearch(query, pageNumber)
    },
    [query, runSearch, totalPages],
  )

  return {
    books,
    totalItems,
    page,
    totalPages,
    loading,
    error,
    hasSearched,
    runSearch,
    goToPage,
  }
}
