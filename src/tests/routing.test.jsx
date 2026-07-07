import { screen } from '@testing-library/react'
import App from '../App.jsx'
import { renderWithProviders } from './testUtils.jsx'

test('navbar renders primary routes', () => {
  renderWithProviders(<App />)

  expect(screen.getByRole('link', { name: /book explorer home/i })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /^search$/i })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /favorites/i })).toBeInTheDocument()
})

test('renders 404 route', () => {
  renderWithProviders(<App />, { route: '/missing-page' })

  expect(screen.getByText(/page not found/i)).toBeInTheDocument()
})
