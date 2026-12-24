import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatCurrency } from '../../utils/formatCurrency.js'

function CartSummary({ subtotal = 0 }) {
  return (
    <aside aria-labelledby="cart-summary-title" className="cart-summary">
      <h2 id="cart-summary-title">Order summary</h2>
      <p>
        <span>Subtotal</span>
        <span>{formatCurrency(subtotal)}</span>
      </p>
      <p>
        <span>Shipping</span>
        <span>Free</span>
      </p>
      <p className="cart-summary-total">
        <strong>Total</strong>
        <strong>{formatCurrency(subtotal)}</strong>
      </p>
      <Link className="button button-dark" to="/checkout">
        Proceed to checkout <ArrowRight aria-hidden="true" size={16} />
      </Link>
    </aside>
  )
}

export default CartSummary
