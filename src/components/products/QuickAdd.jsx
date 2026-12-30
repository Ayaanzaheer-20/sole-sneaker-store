import { Check, ShoppingBag, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { MAX_CART_ITEM_QUANTITY } from '../../context/CartContext.jsx'
import useCart from '../../hooks/useCart.js'

function QuickAdd({ product, onAddToCart }) {
  const [isOpen, setIsOpen] = useState(false)
  const [addedSize, setAddedSize] = useState('')
  const buttonRef = useRef(null)
  const { items } = useCart()

  useEffect(() => {
    if (!addedSize) return undefined

    const timer = window.setTimeout(() => setAddedSize(''), 2000)
    return () => window.clearTimeout(timer)
  }, [addedSize])

  function handleSelect(size) {
    onAddToCart(product, size)
    setAddedSize(size)
    setIsOpen(false)
    buttonRef.current?.focus()
  }

  let label = 'Add to bag'
  let Icon = ShoppingBag
  if (isOpen) {
    label = 'Close'
    Icon = X
  } else if (addedSize) {
    label = `Added ${addedSize}`
    Icon = Check
  }

  return (
    <div
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsOpen(false)
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isOpen) {
          setIsOpen(false)
          buttonRef.current?.focus()
        }
      }}
    >
      {isOpen && (
        <div
          aria-label={`Select a UK size for ${product.name}`}
          className="quick-add-sizes"
          role="group"
        >
          <p>Select size (UK)</p>
          <div>
            {product.sizes.map((size) => {
              const isAtLimit = items.some(
                (item) =>
                  item.id === product.id &&
                  item.size === size &&
                  item.quantity >= MAX_CART_ITEM_QUANTITY,
              )

              return (
                <button
                  aria-label={`Add ${product.name}, size ${size}, to bag`}
                  disabled={isAtLimit}
                  key={size}
                  onClick={() => handleSelect(size)}
                  title={isAtLimit ? 'Maximum quantity reached' : undefined}
                  type="button"
                >
                  {size.replace('UK ', '')}
                </button>
              )
            })}
          </div>
        </div>
      )}
      <button
        aria-expanded={isOpen}
        aria-label={
          isOpen
            ? `Close size options for ${product.name}`
            : `Add ${product.name} to bag`
        }
        className={`quick-add-button${isOpen || addedSize ? ' is-visible' : ''}`}
        onClick={() => setIsOpen((open) => !open)}
        ref={buttonRef}
        type="button"
      >
        <Icon aria-hidden="true" size={16} />
        <span>{label}</span>
      </button>
      <span aria-live="polite" className="sr-only">
        {addedSize && `${product.name}, size ${addedSize}, added to bag.`}
      </span>
    </div>
  )
}

export default QuickAdd
