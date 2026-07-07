import { memo, useCallback, useMemo, useState } from 'react'

const initialFields = {
  title: '',
  author: '',
  genre: '',
}

function SearchForm({ onSearch, loading }) {
  const [fields, setFields] = useState(initialFields)
  const [validationMessage, setValidationMessage] = useState('')

  const canSubmit = useMemo(
    () => Object.values(fields).some((value) => value.trim()),
    [fields],
  )

  const updateField = useCallback((event) => {
    const { name, value } = event.target
    setFields((current) => ({ ...current, [name]: value }))

    if (validationMessage) {
      setValidationMessage('')
    }
  }, [validationMessage])

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault()

      if (!canSubmit) {
        setValidationMessage('Enter a title, author, or genre to search.')
        return
      }

      onSearch({
        title: fields.title.trim(),
        author: fields.author.trim(),
        genre: fields.genre.trim(),
      })
    },
    [canSubmit, fields, onSearch],
  )

  return (
    <form className="search-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <label className="field">
          <span>Title</span>
          <input
            name="title"
            type="search"
            value={fields.title}
            onChange={updateField}
            placeholder="React"
            autoComplete="off"
          />
        </label>
        <label className="field">
          <span>Author</span>
          <input
            name="author"
            type="search"
            value={fields.author}
            onChange={updateField}
            placeholder="Kent Beck"
            autoComplete="off"
          />
        </label>
        <label className="field">
          <span>Genre / Keyword</span>
          <input
            name="genre"
            type="search"
            value={fields.genre}
            onChange={updateField}
            placeholder="Programming"
            autoComplete="off"
          />
        </label>
      </div>

      {validationMessage ? (
        <p className="validation-message" role="alert">
          {validationMessage}
        </p>
      ) : null}

      <div className="search-actions">
        <button type="submit" className="primary-button" disabled={loading}>
          {loading ? 'Searching...' : 'Search books'}
        </button>
      </div>
    </form>
  )
}

export default memo(SearchForm)
