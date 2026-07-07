import { memo } from 'react'
import { Link } from 'react-router-dom'
import FavoriteButton from '../FavoriteButton/FavoriteButton.jsx'

function BookCard({ book }) {
  return (
    <article className="book-card">
      <Link to={`/book/${book.id}`} className="book-card-link" aria-label={`View details for ${book.title}`}>
        <img className="book-cover" src={book.thumbnail} alt={`Cover of ${book.title}`} loading="lazy" />
        <div className="book-card-body">
          <h2>{book.title}</h2>
          <p className="muted">{book.authorsText}</p>
          <p>{book.shortDescription}</p>
        </div>
      </Link>
      <div className="book-card-actions">
        <FavoriteButton book={book} />
      </div>
    </article>
  )
}

export default memo(BookCard)
