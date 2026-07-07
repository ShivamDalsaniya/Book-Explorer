# Book Explorer

Book Explorer is a production-ready React application for searching Google Books, viewing detailed metadata, and maintaining a persistent favorites library with notes and tags.

## Features

- Multi-field search by title, author, and genre or keyword
- Google Books API integration with pagination and optional API key support
- Responsive card grid with cover fallback and missing-description handling
- Lazy-loaded book details route
- Global favorites state with Context API and localStorage persistence
- Favorite notes, tags, filtering, and removal
- Loading spinner, skeleton loaders, empty states, API error handling, and 404 route
- Accessible labels, semantic landmarks, keyboard-friendly controls, alt text, and visible focus states
- Focused Jest and React Testing Library coverage

## Folder Structure

```text
src/
├── api/
├── assets/
├── components/
├── context/
├── hooks/
├── pages/
├── services/
├── styles/
├── tests/
├── utils/
├── App.jsx
└── main.jsx
```

## Installation

```bash
npm install
```

## Running

```bash
npm run dev
npm run build
```

## Testing

```bash
npm test
```

## Environment Variables

Create `.env` for an optional Google Books API key:

```bash
VITE_GOOGLE_BOOKS_API_KEY=your_key_here
```

When present, the key is appended to search and detail requests automatically.

## Routing

- `/` renders the search page
- `/book/:id` renders the lazy-loaded book details page
- `/favorites` renders saved books
- `*` renders the 404 page

## Context API

`FavoritesProvider` stores favorite books globally, exposes add, remove, toggle, metadata update, and lookup helpers, and persists state to `localStorage`.

## Performance Optimizations

- `React.lazy` and `Suspense` for book details
- `React.memo` for reusable components
- `useMemo` for derived state
- `useCallback` for stable event handlers
- Lazy image loading for book covers

## Accessibility

The app uses semantic HTML, labeled inputs, descriptive links, alt text, `aria-label`, `aria-live`, `aria-pressed`, and visible focus states.

## Trade-offs

- Google Books caps practical pagination depth, so the UI limits page calculations to the first 1,000 available results.
- Recent searches are kept in memory for the active session; favorites are persisted.

## Future Improvements

- Persist recent searches
- Add advanced sorting controls
- Add dark mode preference persistence
- Add end-to-end tests for complete browser workflows
