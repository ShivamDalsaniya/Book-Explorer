import { useCallback, useEffect, useMemo, useState } from 'react'
import { FavoritesContext } from './favoritesContextObject.js'
import { readStorage, writeStorage } from '../services/storage.js'

const STORAGE_KEY = 'book-explorer:favorites'

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => readStorage(STORAGE_KEY, []))

  useEffect(() => {
    writeStorage(STORAGE_KEY, favorites)
  }, [favorites])

  const addFavorite = useCallback((book) => {
    setFavorites((current) => {
      if (current.some((item) => item.id === book.id)) {
        return current
      }

      return [{ ...book, notes: book.notes || '', tags: book.tags || '' }, ...current]
    })
  }, [])

  const removeFavorite = useCallback((bookId) => {
    setFavorites((current) => current.filter((item) => item.id !== bookId))
  }, [])

  const toggleFavorite = useCallback(
    (book) => {
      setFavorites((current) => {
        const exists = current.some((item) => item.id === book.id)
        return exists
          ? current.filter((item) => item.id !== book.id)
          : [{ ...book, notes: book.notes || '', tags: book.tags || '' }, ...current]
      })
    },
    [],
  )

  const updateFavoriteMeta = useCallback((bookId, updates) => {
    setFavorites((current) =>
      current.map((item) => (item.id === bookId ? { ...item, ...updates } : item)),
    )
  }, [])

  const isFavorite = useCallback(
    (bookId) => favorites.some((item) => item.id === bookId),
    [favorites],
  )

  const value = useMemo(
    () => ({
      favorites,
      addFavorite,
      removeFavorite,
      toggleFavorite,
      updateFavoriteMeta,
      isFavorite,
    }),
    [addFavorite, favorites, isFavorite, removeFavorite, toggleFavorite, updateFavoriteMeta],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}
