import { Link } from 'react-router-dom'
import CartItem from '../components/cart/CartItem.jsx'
import CartSummary from '../components/cart/CartSummary.jsx'
import useCart from '../hooks/useCart.js'

function Cart() {
  const { items, decrementItem, incrementItem, removeItem } = useCart()
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  return (
    <section className="cart-page">
      <div className="cart-page-heading">
        <p className="eyebrow">Your selection</p>
        <h1>Your bag</h1>
        <p>
          {items.reduce((count, item) => count + item.quantity, 0)} pairs ready
          for their next step.
        </p>
      </div>

      {items.length > 0 ? (
        <div className="cart-page-layout">
          <div className="cart-page-items">
            {items.map((item) => (
              <CartItem
                item={item}
                key={item.cartItemId || item.id}
                onDecrease={decrementItem}
                onIncrease={incrementItem}
                onRemove={removeItem}
              />
            ))}
          </div>
          <CartSummary subtotal={subtotal} />
        </div>
      ) : (
        <div className="cart-empty-state">
          <p>Your bag is taking a breather. Find a pair to get moving.</p>
          <Link className="button button-dark" to="/shop">
            Explore sneakers
          </Link>
        </div>
      )}
    </section>
  )
}

export default Cart
