import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { FavoritesProvider } from '../context/FavoritesContext.jsx'

export const sampleBook = {
  id: 'book-1',
  title: 'React Patterns',
  subtitle: 'Better UI Architecture',
  authors: ['Ada Lovelace'],
  authorsText: 'Ada Lovelace',
  categories: ['Programming'],
  categoriesText: 'Programming',
  publisher: 'Example Press',
  publishedDate: '2024',
  language: 'en',
  pageCount: 240,
  averageRating: 4.5,
  ratingsCount: 12,
  description: 'A practical React book.',
  shortDescription: 'A practical React book.',
  thumbnail: 'https://example.com/cover.jpg',
  previewLink: 'https://example.com/preview',
  infoLink: 'https://example.com/info',
}

export function renderWithProviders(ui, { route = '/', initialEntries } = {}) {
  return render(
    <MemoryRouter initialEntries={initialEntries || [route]}>
      <FavoritesProvider>{ui}</FavoritesProvider>
    </MemoryRouter>,
  )
}
