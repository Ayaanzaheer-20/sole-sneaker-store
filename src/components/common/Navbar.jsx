import {
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import CartDropdown from '../cart/CartDropdown.jsx'
import useCart from '../../hooks/useCart.js'
import useTheme from '../../hooks/useTheme.js'
import useWishlist from '../../hooks/useWishlist.js'

function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const headerActionsRef = useRef(null)
  const cartButtonRef = useRef(null)
  const {
    items: cartItems,
    decrementItem,
    incrementItem,
    removeItem,
  } = useCart()
  const { items: wishlistItems } = useWishlist()
  const { theme, toggleTheme } = useTheme()
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  useEffect(() => {
    if (!cartOpen) return undefined

    function closeOnOutsideClick(event) {
      if (!headerActionsRef.current?.contains(event.target)) {
        setCartOpen(false)
      }
    }

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setCartOpen(false)
        cartButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [cartOpen])

  function handleSearch(event) {
    event.preventDefault()
    const searchQuery = query.trim()

    if (searchQuery) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery)}`)
      setQuery('')
      setSearchOpen(false)
    }
  }

  return (
    <header className="site-header">
      <Link aria-label="SOLE home" className="wordmark" onClick={() => setMobileMenuOpen(false)} to="/">
        SOLE
      </Link>
      <nav
        aria-label="Main navigation"
        className={`main-navigation${mobileMenuOpen ? ' is-open' : ''}`}
      >
        <NavLink onClick={() => setMobileMenuOpen(false)} to="/shop">
          Shop
        </NavLink>
        <NavLink onClick={() => setMobileMenuOpen(false)} to="/shop?category=running-shoes">
          Running
        </NavLink>
        <NavLink onClick={() => setMobileMenuOpen(false)} to="/about">
          Our story
        </NavLink>
      </nav>
      <div className="header-actions" ref={headerActionsRef}>
        {searchOpen && (
          <form className="header-search" onSubmit={handleSearch} role="search">
            <input
              aria-label="Search products"
              autoFocus
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search shoes"
              value={query}
            />
          </form>
        )}
        <button
          aria-expanded={searchOpen}
          aria-label={searchOpen ? 'Close search' : 'Open search'}
          className="header-icon-button"
          onClick={() => {
            setCartOpen(false)
            setSearchOpen((open) => !open)
          }}
          type="button"
        >
          <Search aria-hidden="true" size={19} strokeWidth={1.7} />
        </button>
        <Link aria-label={`Wishlist${wishlistItems.length ? `, ${wishlistItems.length} items` : ''}`} className="header-icon-button" to="/wishlist">
          <Heart aria-hidden="true" size={19} strokeWidth={1.7} />
          {wishlistItems.length > 0 && <span className="header-count">{wishlistItems.length}</span>}
        </Link>
        <button
          aria-controls="cart-dropdown"
          aria-expanded={cartOpen}
          aria-haspopup="dialog"
          aria-label={`Shopping bag${cartCount ? `, ${cartCount} items` : ''}`}
          className="header-icon-button"
          onClick={() => {
            setSearchOpen(false)
            setCartOpen((open) => !open)
          }}
          ref={cartButtonRef}
          type="button"
        >
          <ShoppingBag aria-hidden="true" size={19} strokeWidth={1.7} />
          {cartCount > 0 && <span className="header-count">{cartCount}</span>}
        </button>
        <button
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          className="header-icon-button theme-toggle"
          onClick={toggleTheme}
          type="button"
        >
          {theme === 'light' ? (
            <Moon aria-hidden="true" size={19} strokeWidth={1.7} />
          ) : (
            <Sun aria-hidden="true" size={19} strokeWidth={1.7} />
          )}
        </button>
        <button
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="header-icon-button menu-toggle"
          onClick={() => setMobileMenuOpen((open) => !open)}
          type="button"
        >
          {mobileMenuOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
        </button>
        {cartOpen && (
          <CartDropdown
            items={cartItems}
            onClose={() => setCartOpen(false)}
            onDecrement={decrementItem}
            onIncrement={incrementItem}
            onRemove={removeItem}
          />
        )}
      </div>
    </header>
  )
}

export default Navbar
