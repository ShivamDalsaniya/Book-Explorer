import { memo } from 'react'
import BookCard from '../BookCard/BookCard.jsx'

function BookGrid({ books }) {
  return (
    <section className="book-grid" aria-label="Search results">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </section>
  )
}

export default memo(BookGrid)
