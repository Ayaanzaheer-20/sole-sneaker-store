import { ArrowRight, Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { MAX_CART_ITEM_QUANTITY } from '../../context/CartContext.jsx'
import { formatCurrency } from '../../utils/formatCurrency.js'

function CartDropdown({
  items,
  onClose,
  onRemove,
  onIncrement,
  onDecrement,
}) {
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  return (
    <div className="cart-overlay">
      <button
        aria-label="Close shopping bag"
        className="cart-overlay-backdrop"
        onClick={onClose}
        type="button"
      />
      <section
        aria-labelledby="cart-dropdown-title"
        aria-modal="true"
        className="cart-dropdown"
        id="cart-dropdown"
        role="dialog"
      >
        <div className="cart-dropdown-header">
          <div>
            <p className="eyebrow">Your selection</p>
            <h2 id="cart-dropdown-title">
              Your bag ({items.reduce((count, item) => count + item.quantity, 0)})
            </h2>
          </div>
          <button
            aria-label="Close shopping bag"
            className="cart-dropdown-close"
            onClick={onClose}
            type="button"
          >
            <X aria-hidden="true" size={19} />
          </button>
        </div>

        {items.length > 0 ? (
          <>
            <div className="cart-dropdown-items">
              {items.map((item) => (
                <article className="cart-dropdown-item" key={item.id}>
                  <Link
                    aria-label={`View ${item.name}`}
                    className="cart-dropdown-image"
                    onClick={onClose}
                    to={`/products/${item.id}`}
                  >
                    {item.image ? (
                      <img alt="" loading="lazy" src={item.image} />
                    ) : (
                      <ShoppingBag aria-hidden="true" size={20} />
                    )}
                  </Link>
                  <div className="cart-dropdown-item-info">
                    <Link onClick={onClose} to={`/products/${item.id}`}>
                      {item.name}
                    </Link>
                    {item.size && (
                      <p className="cart-dropdown-item-size">{item.size}</p>
                    )}
                    <div
                      aria-label={`Quantity for ${item.name}`}
                      className="cart-quantity-control"
                    >
                      <button
                        aria-label={`Decrease ${item.name} quantity`}
                        disabled={item.quantity <= 1}
                        onClick={() => onDecrement(item.cartItemId || item.id)}
                        type="button"
                      >
                        <Minus aria-hidden="true" size={13} />
                      </button>
                      <span aria-live="polite">{item.quantity}</span>
                      <button
                        aria-label={`Increase ${item.name} quantity`}
                        disabled={item.quantity >= MAX_CART_ITEM_QUANTITY}
                        onClick={() => onIncrement(item.cartItemId || item.id)}
                        type="button"
                      >
                        <Plus aria-hidden="true" size={13} />
                      </button>
                    </div>
                  </div>
                  <div className="cart-dropdown-item-actions">
                    <span>{formatCurrency(item.price * item.quantity)}</span>
                    <button
                      aria-label={`Remove ${item.name} from bag`}
                      onClick={() => onRemove(item.cartItemId || item.id)}
                      type="button"
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <div className="cart-dropdown-bottom">
              <p className="cart-dropdown-subtotal">
                <span>Total</span>
                <strong>{formatCurrency(subtotal)}</strong>
              </p>
              <Link
                className="button button-dark cart-checkout-link"
                onClick={onClose}
                to="/checkout"
              >
                Proceed to checkout <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <Link className="cart-view-link" onClick={onClose} to="/cart">
                View bag
              </Link>
            </div>
          </>
        ) : (
          <div className="cart-dropdown-empty">
            <p>Your bag is waiting for its first pair.</p>
            <Link className="cart-view-link" onClick={onClose} to="/shop">
              Continue shopping <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>
        )}
      </section>
    </div>
  )
}

export default CartDropdown
