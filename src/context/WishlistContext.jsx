import { useEffect, useMemo, useState } from 'react'
import { WishlistContext } from './contexts.js'
import { readStoredItems } from '../utils/readStoredItems.js'
import { refreshStoredProducts } from '../utils/refreshStoredProducts.js'

const WISHLIST_STORAGE_KEY = 'sole-wishlist'

function WishlistProvider({ children }) {
  const [items, setItems] = useState(() =>
    refreshStoredProducts(readStoredItems(WISHLIST_STORAGE_KEY)),
  )

  useEffect(() => {
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo(
    () => ({
      items,
      toggleItem(item) {
        setItems((currentItems) =>
          currentItems.some((currentItem) => currentItem.id === item.id)
            ? currentItems.filter((currentItem) => currentItem.id !== item.id)
            : [...currentItems, item],
        )
      },
      removeItem(itemId) {
        setItems((currentItems) =>
          currentItems.filter((item) => item.id !== itemId),
        )
      },
    }),
    [items],
  )

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}

export { WishlistProvider }
