import { memo, useCallback, useMemo, useState } from 'react'
import BookGrid from '../../components/BookGrid/BookGrid.jsx'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage.jsx'
import { SkeletonGrid } from '../../components/Loader/Loader.jsx'
import Pagination from '../../components/Pagination/Pagination.jsx'
import SearchForm from '../../components/SearchForm/SearchForm.jsx'
import { useBooks } from '../../hooks/useBooks.js'

function SearchPage() {
  const [recentSearches, setRecentSearches] = useState([])
  const { books, totalItems, page, totalPages, loading, error, hasSearched, runSearch, goToPage } =
    useBooks()

  const handleSearch = useCallback(
    (fields) => {
      setRecentSearches((current) => {
        const label = [fields.title, fields.author, fields.genre].filter(Boolean).join(' / ')
        return [label, ...current.filter((item) => item !== label)].slice(0, 5)
      })
      runSearch(fields, 1)
    },
    [runSearch],
  )

  const resultSummary = useMemo(() => {
    if (!hasSearched || loading || error) {
      return ''
    }

    return totalItems ? `${totalItems.toLocaleString()} books found` : 'No matching books found'
  }, [error, hasSearched, loading, totalItems])

  return (
    <section className="page-section">
      <div className="page-heading">
        <p className="eyebrow">Google Books search</p>
        <h1>Find books by title, author, or subject.</h1>
      </div>

      <SearchForm onSearch={handleSearch} loading={loading} />

      {recentSearches.length ? (
        <section className="recent-searches" aria-label="Recent searches">
          <h2>Recent searches</h2>
          <div>
            {recentSearches.map((search) => (
              <span className="tag" key={search}>{search}</span>
            ))}
          </div>
        </section>
      ) : null}

      <ErrorMessage message={error} />

      {resultSummary ? <p className="results-summary">{resultSummary}</p> : null}

      {loading ? <SkeletonGrid /> : null}

      {!loading && books.length ? <BookGrid books={books} /> : null}

      {!loading && hasSearched && !error && !books.length ? (
        <EmptyState
          title="No results"
          message="Try a broader title, another author name, or a different subject."
        />
      ) : null}

      {!loading && !hasSearched ? (
        <EmptyState
          title="Start exploring"
          message="Search one or more fields to discover books from Google Books."
        />
      ) : null}

      <Pagination page={page} totalPages={totalPages} onPageChange={goToPage} disabled={loading} />
    </section>
  )
}

export default memo(SearchPage)
