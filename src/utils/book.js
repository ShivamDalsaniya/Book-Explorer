export const PLACEHOLDER_COVER =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="320" height="480" viewBox="0 0 320 480"><rect width="320" height="480" fill="%23eef2f7"/><rect x="44" y="52" width="232" height="340" rx="10" fill="%23ffffff" stroke="%23cbd5e1" stroke-width="6"/><path d="M86 150h148M86 190h148M86 230h104" stroke="%2394a3b8" stroke-width="14" stroke-linecap="round"/><text x="160" y="420" text-anchor="middle" font-family="Arial" font-size="24" fill="%2364758b">No cover</text></svg>'

export function buildGoogleBooksQuery(fields = {}) {
  const parts = []

  if (fields.title?.trim()) {
    parts.push(`intitle:${fields.title.trim()}`)
  }

  if (fields.author?.trim()) {
    parts.push(`inauthor:${fields.author.trim()}`)
  }

  if (fields.genre?.trim()) {
    parts.push(`subject:${fields.genre.trim()}`)
  }

  return parts.join('+')
}

export function stripHtml(value) {
  if (!value) {
    return ''
  }

  return value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

export function truncateText(value, limit = 180) {
  const cleanValue = stripHtml(value)

  if (!cleanValue) {
    return 'No description available.'
  }

  return cleanValue.length > limit ? `${cleanValue.slice(0, limit).trim()}...` : cleanValue
}

export function normalizeVolume(volume = {}) {
  const info = volume.volumeInfo || {}
  const images = info.imageLinks || {}
  const authors = info.authors || []
  const categories = info.categories || []

  return {
    id: volume.id || '',
    title: info.title || 'Untitled book',
    subtitle: info.subtitle || '',
    authors,
    authorsText: authors.length ? authors.join(', ') : 'Unknown author',
    categories,
    categoriesText: categories.length ? categories.join(', ') : 'Uncategorized',
    publisher: info.publisher || 'Unknown publisher',
    publishedDate: info.publishedDate || 'Unknown date',
    language: info.language || 'Unknown',
    pageCount: info.pageCount || 'Unknown',
    averageRating: info.averageRating || 'Not rated',
    ratingsCount: info.ratingsCount || 0,
    description: stripHtml(info.description) || 'No description available.',
    shortDescription: truncateText(info.description),
    thumbnail: images.thumbnail || images.smallThumbnail || PLACEHOLDER_COVER,
    previewLink: info.previewLink || '',
    infoLink: info.infoLink || '',
  }
}

export function normalizeBook(volume = {}) {
  return normalizeVolume(volume)
}
