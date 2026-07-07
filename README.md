# Book Explorer

A React web application for searching books via the Google Books API, viewing detailed metadata, and managing a persistent personal favorites library with notes and tags.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Running Tests](#running-tests)
- [Project Structure](#project-structure)
- [Architecture Decisions](#architecture-decisions)
- [Performance Optimizations](#performance-optimizations)
- [Accessibility](#accessibility)
- [Trade-offs & Limitations](#trade-offs--limitations)

---

## Overview

Book Explorer lets users search for books by title, author, or genre, browse paginated results in a card grid, open a dedicated details page for any book, and maintain a favorites list that persists across browser sessions. The application is fully responsive and meets WCAG accessibility requirements.

---

## Features

| Area | What's included |
|---|---|
| Search | Multi-field form (title / author / genre), validation, debounced input, pagination |
| Results | Responsive card grid, cover fallback, truncated descriptions |
| Book Details | Dedicated `/book/:id` route, lazy-loaded for performance |
| Favorites | Add, remove, toggle; attach personal notes and tags; filter saved books |
| Persistence | Favorites saved to `localStorage`; survive page refresh |
| UX | Loading spinner, empty states, API error messages, 404 page |
| Accessibility | Semantic HTML, ARIA labels, `aria-live` regions, keyboard navigation, visible focus states |

---

## Tech Stack

- **React 19** — functional components and hooks throughout
- **React Router v7** — client-side routing
- **Vite** — build tool and dev server
- **Context API** — global favorites state
- **Jest + React Testing Library** — unit and integration tests
- **CSS** — plain CSS with a global stylesheet; no CSS-in-JS dependency

---

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Optional: Google Books API key

The app works without a key (the Google Books API allows unauthenticated requests). To raise the rate limit, create a `.env` file in the project root:

```bash
VITE_GOOGLE_BOOKS_API_KEY=your_key_here
```

The key is picked up automatically and appended to every API request.

---

## Running Tests

```bash
npm test
```

Tests use Jest with jsdom and React Testing Library. The suite covers:

| Test file | What it covers |
|---|---|
| `searchForm.test.jsx` | Validation (empty submit blocked), field input, form submission |
| `favorites.test.jsx` | Add / remove books, empty state message, count display |
| `routing.test.jsx` | Navbar links present, 404 page renders for unknown routes |
| `bookDetails.test.jsx` | Details page renders book title, author, description |
| `api.test.jsx` | Query builder output, API response normalization |

---

## Project Structure

```
src/
├── api/              # Google Books API calls (searchBooks, getBookById)
├── components/       # Reusable UI components
│   ├── BookCard/
│   ├── BookGrid/
│   ├── EmptyState/
│   ├── ErrorMessage/
│   ├── FavoriteButton/
│   ├── Loader/
│   ├── Navbar/
│   ├── Pagination/
│   └── SearchForm/
├── context/          # FavoritesContext and FavoritesProvider
├── hooks/            # useBooks, useFavorites, useDebounce
├── pages/            # Route-level components
│   ├── BookDetails/
│   ├── Favorites/
│   ├── NotFound/
│   └── SearchPage/
├── services/         # localStorage read/write helpers
├── styles/           # Global CSS
├── tests/            # All test files and test utilities
├── utils/            # Query builder, book normalizer, text helpers
├── App.jsx           # Route tree
└── main.jsx          # App entry point, BrowserRouter, FavoritesProvider
```

---

## Architecture Decisions

### Routing

React Router v7 handles all navigation client-side. The route tree lives in `App.jsx`:

| Route | Component | Notes |
|---|---|---|
| `/` | `SearchPage` | Default route with search form and results |
| `/book/:id` | `BookDetails` | Lazy-loaded via `React.lazy` + `Suspense` |
| `/favorites` | `Favorites` | Saved books with filter, notes, and tags |
| `/search` | Redirect → `/` | Convenience alias |
| `*` | `NotFound` | 404 fallback |

Dynamic routing via `/book/:id` lets each book have a shareable, bookmarkable URL. The `BookDetails` component reads the `id` param and fetches its data independently.

### Form Handling

`SearchForm` uses **controlled components**: each input is backed by a `fields` state object. Validation runs on submit — at least one of title, author, or genre must be non-empty. An error message renders in an `aria-live` region so screen readers announce it immediately. The submit button is disabled while a fetch is in flight to prevent duplicate requests.

Query construction is handled separately in `utils/book.js` using Google Books advanced search syntax (`intitle:`, `inauthor:`, `subject:`), keeping the form component free of API concerns.

### State Management

Global state is managed with the **Context API** via `FavoritesProvider`. Context was chosen over Redux or MobX because the state shape is simple (a single array of favorite books) and there is only one consumer domain (favorites). Adding Redux would introduce unnecessary boilerplate for this scope.

`FavoritesProvider` exposes:

```
favorites         — current list
addFavorite(book)
removeFavorite(bookId)
toggleFavorite(book)
updateFavoriteMeta(bookId, { notes, tags })
isFavorite(bookId)
```

All mutators are wrapped in `useCallback` and the context value in `useMemo` to prevent unnecessary re-renders in consumers.

Persistence is handled by a thin `storage.js` service that reads from `localStorage` on mount and writes back on every change via a `useEffect`.

---

## Performance Optimizations

- **Code splitting** — `BookDetails` is loaded with `React.lazy` + `Suspense`. The JS bundle for the details page is only fetched when a user navigates to `/book/:id`.
- **`React.memo`** — `SearchForm`, `BookCard`, and other leaf components are memoized to skip re-renders when props are unchanged.
- **`useMemo`** — derived values (e.g., `canSubmit`, context value object) are memoized.
- **`useCallback`** — event handlers and context mutators have stable references across renders.
- **Lazy image loading** — book cover `<img>` elements use `loading="lazy"` so off-screen images are not fetched until needed.
- **Debounced input** — `useDebounce` (350 ms) prevents search firing on every keystroke when wired up.

---

## Accessibility

- Semantic landmarks: `<header>`, `<main>`, `<nav>`, `<section>`, `<article>`
- All form inputs have visible `<label>` elements (no placeholder-only labeling)
- Validation errors use `role="alert"` for immediate screen reader announcement
- Favorite toggle button uses `aria-pressed` to communicate toggle state
- Loading states use `aria-label` on the spinner
- All images have meaningful `alt` text; decorative images use `alt=""`
- Interactive elements are reachable and operable by keyboard
- Focus states are visible (not suppressed with `outline: none`)

---

## Trade-offs & Limitations

**Pagination depth** — The Google Books API reports large `totalItems` counts but only returns reliable results within the first ~1,000 items (API constraint). Page calculation is capped accordingly to avoid empty or duplicate pages.

**No server-side rendering** — The app is a pure SPA. Deep links work correctly in development (Vite handles it), but a production deployment needs the web server configured to serve `index.html` for all routes (e.g., an `_redirects` file for Netlify or a catch-all in Nginx).

**Context API vs. Redux** — Context is sufficient here because favorites is a flat list with no async actions or complex selectors. If the app grew to include user authentication, multiple async slices, or time-travel debugging, migrating to Redux Toolkit would be the natural next step.

**Session-only search history** — Recent searches are held in component state and are lost on refresh. Favorites, being user-curated, are persisted to `localStorage`.

**No TypeScript** — The project uses plain JavaScript with JSDoc annotations where helpful. TypeScript would add compile-time safety at the cost of additional tooling setup; it was omitted to keep the project bootstrappable with a single `npm install`.
