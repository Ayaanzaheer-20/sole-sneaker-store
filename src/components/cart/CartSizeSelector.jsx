import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { MAX_CART_ITEM_QUANTITY } from '../../context/CartContext.jsx'
import products from '../../data/products.js'
import useCart from '../../hooks/useCart.js'

function CartSizeSelector({ item }) {
  const [isOpen, setIsOpen] = useState(false)
  const { items, updateItemSize } = useCart()
  const itemKey = item.cartItemId || item.id
  const productSizes = products.find((product) => product.id === item.id)?.sizes
  const sizes = item.sizes?.length
    ? item.sizes
    : productSizes?.length
      ? productSizes
      : [item.size].filter(Boolean)

  if (!sizes.length) {
    return (
      <p className="cart-size-label">
        Size: {item.size || 'Not selected'}
      </p>
    )
  }

  return (
    <div className="cart-size-selector">
      <button
        aria-expanded={isOpen}
        aria-label={`Change size for ${item.name}`}
        className="cart-size-button"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        <span>Size: {item.size || 'Select'}</span>
        <ChevronDown
          aria-hidden="true"
          className={isOpen ? 'is-open' : ''}
          size={13}
        />
      </button>
      {isOpen && (
        <div
          aria-label={`Available sizes for ${item.name}`}
          className="cart-size-options"
          role="group"
        >
          {sizes.map((size) => {
            const existingItem = items.find(
              (cartItem) =>
                cartItem !== item &&
                cartItem.id === item.id &&
                cartItem.size === size,
            )
            const exceedsQuantityLimit =
              existingItem &&
              existingItem.quantity + item.quantity > MAX_CART_ITEM_QUANTITY

            return (
              <button
                aria-label={`UK ${size.replace(/^UK\s*/, '')}`}
                aria-pressed={item.size === size}
                className={item.size === size ? 'is-selected' : ''}
                disabled={Boolean(exceedsQuantityLimit)}
                key={size}
                onClick={() => {
                  updateItemSize(itemKey, size)
                  setIsOpen(false)
                }}
                title={
                  exceedsQuantityLimit
                    ? `Maximum of ${MAX_CART_ITEM_QUANTITY} for this size`
                    : undefined
                }
                type="button"
              >
                {size.replace(/^UK\s*/, '')}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default CartSizeSelector
