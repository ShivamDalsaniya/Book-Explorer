import { memo, useMemo } from 'react'
import { NavLink } from 'react-router-dom'
import { useFavorites } from '../../hooks/useFavorites.js'

function Navbar() {
  const { favorites } = useFavorites()
  const favoriteCount = useMemo(() => favorites.length, [favorites.length])

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Primary navigation">
        <NavLink to="/" className="brand" aria-label="Book Explorer home">
          <span className="brand-mark" aria-hidden="true">BE</span>
          <span>Book Explorer</span>
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Search
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Favorites <span className="count-pill">{favoriteCount}</span>
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default memo(Navbar)
