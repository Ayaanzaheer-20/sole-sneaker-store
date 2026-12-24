import { Link } from 'react-router-dom'
import { MAX_CART_ITEM_QUANTITY } from '../../context/CartContext.jsx'
import { formatCurrency } from '../../utils/formatCurrency.js'

function CartItem({ item, onRemove, onIncrease, onDecrease }) {
  const itemKey = item.cartItemId || item.id

  return (
    <article className="cart-page-item">
      <Link
        aria-label={`View ${item.name}`}
        className="cart-page-item-image"
        to={`/products/${item.id}`}
      >
        <img alt="" src={item.image} />
      </Link>
      <div className="cart-page-item-info">
        <p className="product-brand">{item.brand}</p>
        <h2>
          <Link to={`/products/${item.id}`}>{item.name}</Link>
        </h2>
        <p className="cart-page-item-size">Size: {item.size || 'Not selected'}</p>
        <div className="cart-quantity-control">
          <button
            aria-label={`Decrease ${item.name} quantity`}
            disabled={item.quantity <= 1}
            onClick={() => onDecrease(itemKey)}
            type="button"
          >
            −
          </button>
          <span aria-live="polite">{item.quantity}</span>
          <button
            aria-label={`Increase ${item.name} quantity`}
            disabled={item.quantity >= MAX_CART_ITEM_QUANTITY}
            onClick={() => onIncrease(itemKey)}
            type="button"
          >
            +
          </button>
        </div>
      </div>
      <div className="cart-page-item-actions">
        <strong>{formatCurrency(item.price * item.quantity)}</strong>
        <button onClick={() => onRemove(itemKey)} type="button">
          Remove
        </button>
      </div>
    </article>
  )
}

export default CartItem
