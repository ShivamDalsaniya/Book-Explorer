import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BookCard from '../components/BookCard/BookCard.jsx'
import Favorites from '../pages/Favorites/Favorites.jsx'
import { renderWithProviders, sampleBook } from './testUtils.jsx'

test('adds and removes favorites from a book card', async () => {
  const user = userEvent.setup()

  renderWithProviders(<BookCard book={sampleBook} />)

  await user.click(screen.getByRole('button', { name: /add react patterns to favorites/i }))
  expect(screen.getByRole('button', { name: /remove react patterns from favorites/i })).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: /remove react patterns from favorites/i }))
  expect(screen.getByRole('button', { name: /add react patterns to favorites/i })).toBeInTheDocument()
})

test('favorites page shows empty state', () => {
  renderWithProviders(<Favorites />)

  expect(screen.getByText(/no favorites yet/i)).toBeInTheDocument()
})

test('context provider persists favorites in localStorage', async () => {
  const user = userEvent.setup()

  renderWithProviders(<BookCard book={sampleBook} />)
  await user.click(screen.getByRole('button', { name: /add react patterns to favorites/i }))

  expect(window.localStorage.getItem('book-explorer:favorites')).toContain('React Patterns')
})
