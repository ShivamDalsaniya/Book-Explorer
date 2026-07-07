import { screen, waitFor } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import BookDetails from '../pages/BookDetails/BookDetails.jsx'
import { sampleBook, renderWithProviders } from './testUtils.jsx'

jest.mock('../api/googleBooks.js', () => ({
  getBookById: jest.fn(),
}))

import { getBookById } from '../api/googleBooks.js'

test('book details page renders complete details', async () => {
  getBookById.mockResolvedValue(sampleBook)

  renderWithProviders(
    <Routes>
      <Route path="/book/:id" element={<BookDetails />} />
    </Routes>,
    { route: '/book/book-1' },
  )

  await waitFor(() => expect(screen.getByRole('heading', { name: sampleBook.title })).toBeInTheDocument())
  expect(screen.getByText(sampleBook.publisher)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /preview book/i })).toHaveAttribute('href', sampleBook.previewLink)
})

test('book details page renders API error', async () => {
  getBookById.mockRejectedValue(new Error('Book details could not be loaded.'))

  renderWithProviders(
    <Routes>
      <Route path="/book/:id" element={<BookDetails />} />
    </Routes>,
    { route: '/book/book-1' },
  )

  expect(await screen.findByRole('alert')).toHaveTextContent('Book details could not be loaded')
})
