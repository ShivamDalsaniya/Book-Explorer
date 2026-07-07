import { memo, useCallback, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../../components/EmptyState/EmptyState.jsx'
import FavoriteButton from '../../components/FavoriteButton/FavoriteButton.jsx'
import { useFavorites } from '../../hooks/useFavorites.js'

function Favorites() {
  const { favorites, removeFavorite, updateFavoriteMeta } = useFavorites()
  const [filter, setFilter] = useState('')

  const filteredFavorites = useMemo(() => {
    const term = filter.trim().toLowerCase()

    if (!term) {
      return favorites
    }

    return favorites.filter((book) =>
      [book.title, book.authorsText, book.tags, book.notes].join(' ').toLowerCase().includes(term),
    )
  }, [favorites, filter])

  const handleMetaChange = useCallback(
    (bookId, field, value) => {
      updateFavoriteMeta(bookId, { [field]: value })
    },
    [updateFavoriteMeta],
  )

  return (
    <section className="page-section">
      <div className="page-heading">
        <p className="eyebrow">Saved library</p>
        <h1>Favorites</h1>
      </div>

      {favorites.length ? (
        <label className="field filter-field">
          <span>Filter favorites</span>
          <input
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            placeholder="Search title, author, tag, or note"
            type="search"
          />
        </label>
      ) : null}

      {!favorites.length ? (
        <EmptyState
          title="No favorites yet"
          message="Save books from search results or detail pages to build your reading list."
          action={<Link className="primary-button inline-button" to="/">Search books</Link>}
        />
      ) : null}

      {favorites.length && !filteredFavorites.length ? (
        <EmptyState title="No favorites match" message="Try another filter term." />
      ) : null}

      <section className="favorites-list" aria-label="Favorite books">
        {filteredFavorites.map((book) => (
          <article className="favorite-item" key={book.id}>
            <Link to={`/book/${book.id}`} className="favorite-cover-link">
              <img src={book.thumbnail} alt={`Cover of ${book.title}`} />
            </Link>
            <div className="favorite-info">
              <h2>
                <Link to={`/book/${book.id}`}>{book.title}</Link>
              </h2>
              <p className="muted">{book.authorsText}</p>
              <div className="favorite-meta-grid">
                <label className="field">
                  <span>Tags</span>
                  <input
                    value={book.tags || ''}
                    onChange={(event) => handleMetaChange(book.id, 'tags', event.target.value)}
                    placeholder="fiction, research, wishlist"
                  />
                </label>
                <label className="field">
                  <span>Notes</span>
                  <textarea
                    value={book.notes || ''}
                    onChange={(event) => handleMetaChange(book.id, 'notes', event.target.value)}
                    placeholder="Why this book matters"
                    rows="3"
                  />
                </label>
              </div>
            </div>
            <div className="favorite-actions">
              <FavoriteButton book={book} compact />
              <button type="button" className="ghost-button" onClick={() => removeFavorite(book.id)}>
                Remove
              </button>
            </div>
          </article>
        ))}
      </section>
    </section>
  )
}

export default memo(Favorites)
