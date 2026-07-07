import { buildGoogleBooksQuery, normalizeBook, normalizeVolume } from '../utils/book.js'

const BASE_URL = 'https://www.googleapis.com/books/v1/volumes'
const DEFAULT_MAX_RESULTS = 12

function getApiKey() {
  return globalThis.__BOOK_EXPLORER_ENV__?.VITE_GOOGLE_BOOKS_API_KEY || ''
}

async function requestGoogleBooks(url) {
  const response = await fetch(url)

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error('Google Books rate limit reached. Please wait a minute and try again.')
    }

    throw new Error('Google Books request failed. Please try again.')
  }

  return response.json()
}

export async function searchBooks(fields, options = {}) {
  const query = buildGoogleBooksQuery(fields)

  if (!query) {
    return { books: [], totalItems: 0 }
  }

  const params = new URLSearchParams({
    q: query,
    maxResults: String(options.maxResults || DEFAULT_MAX_RESULTS),
    startIndex: String(options.startIndex || 0),
  })

  const apiKey = getApiKey()

  if (apiKey) {
    params.append('key', apiKey)
  }

  const data = await requestGoogleBooks(`${BASE_URL}?${params.toString()}`)

  return {
    books: (data.items || []).map(normalizeBook),
    totalItems: data.totalItems || 0,
  }
}

export async function getBookById(id) {
  const params = new URLSearchParams()
  const apiKey = getApiKey()

  if (apiKey) {
    params.append('key', apiKey)
  }

  const suffix = params.toString() ? `?${params.toString()}` : ''
  const data = await requestGoogleBooks(`${BASE_URL}/${encodeURIComponent(id)}${suffix}`)

  return normalizeVolume(data)
}

export { buildGoogleBooksQuery }
