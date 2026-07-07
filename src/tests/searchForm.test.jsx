import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SearchForm from '../components/SearchForm/SearchForm.jsx'
import { renderWithProviders } from './testUtils.jsx'

test('shows validation when every search field is empty', async () => {
  const user = userEvent.setup()
  const onSearch = jest.fn()

  renderWithProviders(<SearchForm onSearch={onSearch} loading={false} />)
  await user.click(screen.getByRole('button', { name: /search books/i }))

  expect(screen.getByRole('alert')).toHaveTextContent('Enter a title, author, or genre')
  expect(onSearch).not.toHaveBeenCalled()
})

test('submits trimmed multi-field search values', async () => {
  const user = userEvent.setup()
  const onSearch = jest.fn()

  renderWithProviders(<SearchForm onSearch={onSearch} loading={false} />)
  await user.type(screen.getByLabelText(/title/i), ' React ')
  await user.type(screen.getByLabelText(/author/i), ' Kent Beck ')
  await user.click(screen.getByRole('button', { name: /search books/i }))

  expect(onSearch).toHaveBeenCalledWith({ title: 'React', author: 'Kent Beck', genre: '' })
})
