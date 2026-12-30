import { CheckCircle2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useCart from '../hooks/useCart.js'
import { formatCurrency } from '../utils/formatCurrency.js'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  addressLine2: '',
  city: '',
  state: '',
  pincode: '',
}

function createOrderNumber() {
  return `SOLE-${Date.now().toString().slice(-8)}`
}

function Checkout() {
  const { items, clearCart } = useCart()
  const [form, setForm] = useState(initialForm)
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [completedOrder, setCompletedOrder] = useState(null)
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  useEffect(() => {
    if (completedOrder) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
  }, [completedOrder])

  function updateField(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  function placeOrder(event) {
    event.preventDefault()
    setCompletedOrder({
      number: createOrderNumber(),
      name: form.fullName.trim(),
      email: form.email.trim(),
      total: subtotal,
    })
    clearCart()
  }

  if (completedOrder) {
    return (
      <section aria-live="polite" className="order-confirmation">
        <CheckCircle2 aria-hidden="true" size={48} strokeWidth={1.4} />
        <p className="eyebrow">Order confirmed</p>
        <h1>Thank you, {completedOrder.name.split(' ')[0]}.</h1>
        <p>
          Your order <strong>{completedOrder.number}</strong> is confirmed. A
          confirmation has been prepared for {completedOrder.email}.
        </p>
        <p className="order-confirmation-total">
          Order total: {formatCurrency(completedOrder.total)}
        </p>
        <Link className="button button-dark" to="/shop">
          Continue shopping
        </Link>
      </section>
    )
  }

  if (items.length === 0) {
    return (
      <section className="checkout-empty-state">
        <p className="eyebrow">Ready when you are</p>
        <h1>Your bag is empty.</h1>
        <p>Find a pair that feels like your next step.</p>
        <Link className="button button-dark" to="/shop">
          Browse sneakers
        </Link>
      </section>
    )
  }

  return (
    <section className="checkout-page">
      <div className="checkout-heading">
        <p className="eyebrow">A few details, then they're yours</p>
        <h1>Checkout</h1>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={placeOrder}>
          <fieldset className="checkout-fieldset">
            <legend>Contact information</legend>
            <div className="checkout-fields">
              <label>
                Full name
                <input
                  autoComplete="name"
                  minLength="2"
                  name="fullName"
                  onChange={updateField}
                  pattern="\s*\S.*\S\s*"
                  required
                  title="Enter your full name"
                  value={form.fullName}
                />
              </label>
              <label>
                Email address
                <input
                  autoComplete="email"
                  name="email"
                  onChange={updateField}
                  pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
                  required
                  title="Enter an email address like name@example.com"
                  type="email"
                  value={form.email}
                />
              </label>
              <label>
                Phone number
                <input
                  autoComplete="tel"
                  inputMode="numeric"
                  maxLength="10"
                  name="phone"
                  onChange={updateField}
                  pattern="[6-9][0-9]{9}"
                  required
                  title="Enter a 10-digit mobile number starting with 6, 7, 8 or 9"
                  value={form.phone}
                />
              </label>
            </div>
          </fieldset>

          <fieldset className="checkout-fieldset">
            <legend>Delivery address</legend>
            <div className="checkout-fields">
              <label className="checkout-field-wide">
                Address
                <input
                  autoComplete="address-line1"
                  name="address"
                  onChange={updateField}
                  pattern=".*\S.*"
                  required
                  title="Enter your address"
                  value={form.address}
                />
              </label>
              <label className="checkout-field-wide">
                Apartment, suite, etc. <span>(optional)</span>
                <input
                  autoComplete="address-line2"
                  name="addressLine2"
                  onChange={updateField}
                  value={form.addressLine2}
                />
              </label>
              <label>
                City
                <input
                  autoComplete="address-level2"
                  name="city"
                  onChange={updateField}
                  pattern=".*\S.*"
                  required
                  title="Enter your city"
                  value={form.city}
                />
              </label>
              <label>
                State
                <input
                  autoComplete="address-level1"
                  name="state"
                  onChange={updateField}
                  pattern=".*\S.*"
                  required
                  title="Enter your state"
                  value={form.state}
                />
              </label>
              <label>
                PIN code
                <input
                  autoComplete="postal-code"
                  inputMode="numeric"
                  maxLength="6"
                  name="pincode"
                  onChange={updateField}
                  pattern="[1-9][0-9]{5}"
                  required
                  title="Enter a 6-digit PIN code that does not start with 0"
                  value={form.pincode}
                />
              </label>
            </div>
          </fieldset>

          <fieldset className="checkout-fieldset payment-fieldset">
            <legend>Payment method</legend>
            <div className="payment-options">
              <label className="payment-option">
                <input
                  checked={paymentMethod === 'cod'}
                  name="paymentMethod"
                  onChange={() => setPaymentMethod('cod')}
                  type="radio"
                  value="cod"
                />
                <span>
                  <strong>Cash on delivery</strong>
                  <small>Pay when your order arrives.</small>
                </span>
              </label>
              <label className="payment-option">
                <input
                  checked={paymentMethod === 'upi'}
                  name="paymentMethod"
                  onChange={() => setPaymentMethod('upi')}
                  type="radio"
                  value="upi"
                />
                <span>
                  <strong>Demo UPI</strong>
                  <small>Demo only. No payment is processed.</small>
                </span>
              </label>
              {paymentMethod === 'upi' && (
                <label className="payment-detail-field">
                  Demo UPI ID
                  <input
                    autoComplete="off"
                    name="upiId"
                    pattern="[A-Za-z0-9._-]+@[A-Za-z0-9.-]+"
                    placeholder="name@demo"
                    required
                    title="Enter a demo UPI ID, for example name@demo"
                  />
                </label>
              )}
              <label className="payment-option">
                <input
                  checked={paymentMethod === 'card'}
                  name="paymentMethod"
                  onChange={() => setPaymentMethod('card')}
                  type="radio"
                  value="card"
                />
                <span>
                  <strong>Demo card</strong>
                  <small>Test payment only. Do not enter real card details.</small>
                </span>
              </label>
              {paymentMethod === 'card' && (
                <div className="checkout-fields payment-detail-field">
                  <label className="checkout-field-wide">
                    Demo card number
                    <input
                      autoComplete="off"
                      inputMode="numeric"
                      maxLength="19"
                      name="demoCardNumber"
                      pattern="[0-9 ]{16,19}"
                      placeholder="4242 4242 4242 4242"
                      required
                      title="Enter a 16-digit demo number"
                    />
                  </label>
                  <label>
                    Expiry
                    <input
                      autoComplete="off"
                      maxLength="5"
                      name="demoCardExpiry"
                      pattern="(0[1-9]|1[0-2])\/[0-9]{2}"
                      placeholder="MM/YY"
                      required
                      title="Use MM/YY format"
                    />
                  </label>
                  <label>
                    CVV
                    <input
                      autoComplete="off"
                      inputMode="numeric"
                      maxLength="4"
                      name="demoCardCvv"
                      pattern="[0-9]{3,4}"
                      placeholder="123"
                      required
                      title="Enter a 3 or 4 digit demo CVV"
                    />
                  </label>
                </div>
              )}
            </div>
            <p className="demo-payment-note">
              UPI and card options are simulations only; no payment details are
              sent or processed.
            </p>
          </fieldset>

          <button className="button button-dark place-order-button" type="submit">
            Place order <span>{formatCurrency(subtotal)}</span>
          </button>
        </form>

        <aside aria-labelledby="checkout-summary-title" className="checkout-summary">
          <h2 id="checkout-summary-title">Your order</h2>
          <div className="checkout-order-items">
            {items.map((item) => (
              <div className="checkout-order-item" key={item.cartItemId || item.id}>
                <img alt="" src={item.image} />
                <div>
                  <strong>{item.name}</strong>
                  <span>
                    {item.size} · Qty {item.quantity}
                  </span>
                </div>
                <span>{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="checkout-totals">
            <p>
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </p>
            <p>
              <span>Shipping</span>
              <span>Free</span>
            </p>
            <p className="checkout-total">
              <strong>Total</strong>
              <strong>{formatCurrency(subtotal)}</strong>
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default Checkout
