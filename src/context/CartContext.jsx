import { useEffect, useMemo, useState } from 'react'
import { CartContext } from './contexts.js'
import { readStoredItems } from '../utils/readStoredItems.js'

const CART_STORAGE_KEY = 'sole-cart'
const MAX_CART_ITEM_QUANTITY = 10

function getItemKey(item) {
  return item.cartItemId || `${item.id}-${item.size || 'default'}`
}

function CartProvider({ children }) {
  const [items, setItems] = useState(() =>
    readStoredItems(CART_STORAGE_KEY).map((item) => ({
      ...item,
      quantity: Math.min(item.quantity, MAX_CART_ITEM_QUANTITY),
    })),
  )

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
            if (existingItem.quantity >= MAX_CART_ITEM_QUANTITY) {
              return currentItems
            }

            return currentItems.map((currentItem) =>
              getItemKey(currentItem) === cartItemId
                ? {
                    ...currentItem,
                    quantity: Math.min(
                      currentItem.quantity + 1,
                      MAX_CART_ITEM_QUANTITY,
                    ),
                  }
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
              ? {
                  ...item,
                  quantity: Math.min(
                    item.quantity + 1,
                    MAX_CART_ITEM_QUANTITY,
                  ),
                }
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

export { CartProvider, MAX_CART_ITEM_QUANTITY }
