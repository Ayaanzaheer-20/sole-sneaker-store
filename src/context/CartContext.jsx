import { useEffect, useMemo, useState } from 'react'
import { CartContext } from './contexts.js'
import { readStoredItems } from '../utils/readStoredItems.js'

const CART_STORAGE_KEY = 'sole-cart'

function getItemKey(item) {
  return item.cartItemId || `${item.id}-${item.size || 'default'}`
}

function CartProvider({ children }) {
  const [items, setItems] = useState(() => readStoredItems(CART_STORAGE_KEY))

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo(
    () => ({
      items,
      addItem(item, size = item.sizes?.[0] || null) {
        setItems((currentItems) => {
          const cartItemId = `${item.id}-${size || 'default'}`
          const existingItem = currentItems.find(
            (currentItem) => getItemKey(currentItem) === cartItemId,
          )

          if (existingItem) {
            return currentItems.map((currentItem) =>
              getItemKey(currentItem) === cartItemId
                ? { ...currentItem, quantity: currentItem.quantity + 1 }
                : currentItem,
            )
          }

          return [
            ...currentItems,
            { ...item, size, cartItemId, quantity: 1 },
          ]
        })
      },
      incrementItem(itemId) {
        setItems((currentItems) =>
          currentItems.map((item) =>
            getItemKey(item) === itemId
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        )
      },
      decrementItem(itemId) {
        setItems((currentItems) =>
          currentItems.map((item) =>
            getItemKey(item) === itemId
              ? { ...item, quantity: Math.max(1, item.quantity - 1) }
              : item,
          ),
        )
      },
      removeItem(itemId) {
        setItems((currentItems) =>
          currentItems.filter(
            (item) => getItemKey(item) !== itemId && item.id !== itemId,
          ),
        )
      },
      clearCart() {
        setItems([])
      },
    }),
    [items],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export { CartProvider }
