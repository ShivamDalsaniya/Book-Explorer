import { memo } from 'react'

function ErrorMessage({ message }) {
  if (!message) {
    return null
  }

  return (
    <section className="error-message" role="alert">
      <strong>Something went wrong.</strong>
      <p>{message}</p>
    </section>
  )
}

export default memo(ErrorMessage)
