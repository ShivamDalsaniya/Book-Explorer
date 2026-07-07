import { memo } from 'react'

function Loader({ label = 'Loading...' }) {
  return (
    <div className="loader-wrap" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}

export function SkeletonGrid() {
  return (
    <section className="book-grid" aria-label="Loading books">
      {Array.from({ length: 6 }).map((_, index) => (
        <article className="book-card skeleton-card" key={index}>
          <div className="skeleton skeleton-cover" />
          <div className="book-card-body">
            <div className="skeleton skeleton-line wide" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line tall" />
          </div>
        </article>
      ))}
    </section>
  )
}

export default memo(Loader)
