import { useEffect, useMemo, useState } from 'react'
import { CartContext } from './contexts.js'
import { readStoredItems } from '../utils/readStoredItems.js'
import { refreshStoredProducts } from '../utils/refreshStoredProducts.js'

const CART_STORAGE_KEY = 'sole-cart'
const MAX_CART_ITEM_QUANTITY = 10

function getItemKey(item) {
  return item.cartItemId || `${item.id}-${item.size || 'default'}`
}

function CartProvider({ children }) {
  const [items, setItems] = useState(() =>
    refreshStoredProducts(readStoredItems(CART_STORAGE_KEY)).map((item) => ({
      ...item,
      cartItemId: item.cartItemId || `${item.id}-${item.size || 'default'}`,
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
        setItems((currentItems) => {
          const itemToUpdate = currentItems.find(
            (item) => getItemKey(item) === itemId,
          )

          if (!itemToUpdate) return currentItems
          if (itemToUpdate.quantity <= 1) {
            return currentItems.filter((item) => item !== itemToUpdate)
          }

          return currentItems.map((item) =>
            item === itemToUpdate
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
        })
      },
      updateItemSize(itemId, size) {
        const itemToUpdate = items.find(
          (item) => getItemKey(item) === itemId,
        )

        if (!itemToUpdate || itemToUpdate.size === size) return

        const itemKey = getItemKey(itemToUpdate)
        const existingItem = items.find(
          (item) =>
            item !== itemToUpdate &&
            item.id === itemToUpdate.id &&
            item.size === size,
        )

        if (
          existingItem &&
          existingItem.quantity + itemToUpdate.quantity >
            MAX_CART_ITEM_QUANTITY
        ) {
          return
        }

        setItems((currentItems) => {
          if (existingItem) {
            const existingItemKey = getItemKey(existingItem)

            return currentItems.flatMap((item) => {
              if (getItemKey(item) === itemKey) return []
              if (getItemKey(item) === existingItemKey) {
                return [
                  {
                    ...item,
                    quantity: item.quantity + itemToUpdate.quantity,
                  },
                ]
              }
              return [item]
            })
          }

          return currentItems.map((item) =>
            getItemKey(item) === itemKey
              ? {
                  ...item,
                  size,
                  cartItemId: `${item.id}-${size || 'default'}`,
                }
              : item,
          )
        })
      },
      removeItem(itemId) {
        setItems((currentItems) =>
          currentItems.filter(
            (item) => getItemKey(item) !== itemId,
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
