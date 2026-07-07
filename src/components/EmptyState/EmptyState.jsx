import { memo } from 'react'

function EmptyState({ title, message, action }) {
  return (
    <section className="empty-state" aria-live="polite">
      <div className="empty-icon" aria-hidden="true">⌕</div>
      <h2>{title}</h2>
      <p>{message}</p>
      {action}
    </section>
  )
}

export default memo(EmptyState)
