import { memo, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getBookById } from '../../api/googleBooks.js'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage.jsx'
import FavoriteButton from '../../components/FavoriteButton/FavoriteButton.jsx'
import Loader from '../../components/Loader/Loader.jsx'

function DetailRow({ label, value }) {
  return (
    <div className="detail-row">
      <dt>{label}</dt>
      <dd>{value || 'Not available'}</dd>
    </div>
  )
}

function BookDetails() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadBook() {
      setLoading(true)
      setError('')

      try {
        const result = await getBookById(id)
        if (active) {
          setBook(result)
        }
      } catch (detailsError) {
        if (active) {
          setError(detailsError.message || 'Book details could not be loaded.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadBook()

    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return <Loader label="Loading book details..." />
  }

  if (error) {
    return (
      <section className="page-section">
        <ErrorMessage message={error} />
        <Link className="text-link" to="/">Back to search</Link>
      </section>
    )
  }

  if (!book) {
    return null
  }

  return (
    <article className="details-layout">
      <aside className="details-media">
        <img src={book.thumbnail} alt={`Cover of ${book.title}`} />
        <FavoriteButton book={book} />
      </aside>

      <section className="details-content">
        <Link className="text-link" to="/">Back to search</Link>
        <p className="eyebrow">{book.categoriesText}</p>
        <h1>{book.title}</h1>
        {book.subtitle ? <p className="subtitle">{book.subtitle}</p> : null}
        <p className="muted">{book.authorsText}</p>

        <dl className="details-list">
          <DetailRow label="Publisher" value={book.publisher} />
          <DetailRow label="Published" value={book.publishedDate} />
          <DetailRow label="Language" value={book.language} />
          <DetailRow label="Pages" value={book.pageCount} />
          <DetailRow label="Average rating" value={book.averageRating} />
          <DetailRow label="Ratings count" value={book.ratingsCount} />
        </dl>

        <section className="description-section">
          <h2>Description</h2>
          <p>{book.description}</p>
        </section>

        <div className="external-links">
          {book.previewLink ? (
            <a href={book.previewLink} target="_blank" rel="noreferrer">
              Preview book
            </a>
          ) : null}
          {book.infoLink ? (
            <a href={book.infoLink} target="_blank" rel="noreferrer">
              More information
            </a>
          ) : null}
        </div>
      </section>
    </article>
  )
}

export default memo(BookDetails)
