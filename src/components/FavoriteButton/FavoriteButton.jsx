import { memo, useCallback } from 'react'
import { useFavorites } from '../../hooks/useFavorites.js'

function FavoriteButton({ book, compact = false }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const selected = isFavorite(book.id)

  const handleClick = useCallback(
    (event) => {
      event.preventDefault()
      event.stopPropagation()
      toggleFavorite(book)
    },
    [book, toggleFavorite],
  )

  return (
    <button
      type="button"
      className={selected ? 'favorite-button selected' : 'favorite-button'}
      onClick={handleClick}
      aria-pressed={selected}
      aria-label={selected ? `Remove ${book.title} from favorites` : `Add ${book.title} to favorites`}
    >
      <span aria-hidden="true">{selected ? '★' : '☆'}</span>
      {!compact ? <span>{selected ? 'Saved' : 'Save'}</span> : null}
    </button>
  )
}

export default memo(FavoriteButton)
