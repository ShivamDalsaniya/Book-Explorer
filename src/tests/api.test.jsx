import { buildGoogleBooksQuery, getBookById, searchBooks } from '../api/googleBooks.js'

test('builds Google Books query from multiple fields', () => {
  expect(
    buildGoogleBooksQuery({
      title: 'React',
      author: 'Kent Beck',
      genre: 'Programming',
    }),
  ).toBe('intitle:React+inauthor:Kent Beck+subject:Programming')
})

test('returns normalized books for successful API search', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({
      totalItems: 1,
      items: [
        {
          id: 'abc',
          volumeInfo: {
            title: 'React Book',
            authors: ['Author One'],
            description: '<p>Useful book</p>',
          },
        },
      ],
    }),
  })

  const result = await searchBooks({ title: 'React' }, { maxResults: 12, startIndex: 0 })

  expect(fetch).toHaveBeenCalledWith(expect.stringContaining('q=intitle%3AReact'))
  expect(result.books[0]).toMatchObject({
    id: 'abc',
    title: 'React Book',
    authorsText: 'Author One',
    description: 'Useful book',
  })
})

test('appends API key when Vite env provides one', async () => {
  global.__BOOK_EXPLORER_ENV__ = {
    VITE_GOOGLE_BOOKS_API_KEY: 'test-api-key',
  }
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ totalItems: 0, items: [] }),
  })

  await searchBooks({ title: 'React' })

  expect(fetch).toHaveBeenCalledWith(expect.stringContaining('key=test-api-key'))
})

test('throws friendly error for failed API search', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 500 })

  await expect(searchBooks({ title: 'React' })).rejects.toThrow('Google Books request failed')
})

test('loads and normalizes book details', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({
      id: 'details-id',
      volumeInfo: {
        title: 'Details Book',
        publisher: 'Publisher',
      },
    }),
  })

  await expect(getBookById('details-id')).resolves.toMatchObject({
    id: 'details-id',
    title: 'Details Book',
    publisher: 'Publisher',
  })
})
