import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import Loader from './components/Loader/Loader.jsx'
import SearchPage from './pages/SearchPage/SearchPage.jsx'
import Favorites from './pages/Favorites/Favorites.jsx'
import NotFound from './pages/NotFound/NotFound.jsx'

const BookDetails = lazy(() => import('./pages/BookDetails/BookDetails.jsx'))

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route
            path="/book/:id"
            element={
              <Suspense fallback={<Loader label="Loading book details..." />}>
                <BookDetails />
              </Suspense>
            }
          />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/search" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
