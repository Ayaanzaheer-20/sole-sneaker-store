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
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import CartDropdown from '../cart/CartDropdown.jsx'
import useCart from '../../hooks/useCart.js'
import useTheme from '../../hooks/useTheme.js'
import useWishlist from '../../hooks/useWishlist.js'

const headerIconTransition =
  'transition-[color,background-color,scale] duration-[180ms] ease-[var(--ease-out)]'

function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { key: locationKey } = useLocation()
  const [previousLocationKey, setPreviousLocationKey] = useState(locationKey)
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

  // Close the bag and menu on any navigation, including the Back button.
  if (locationKey !== previousLocationKey) {
    setPreviousLocationKey(locationKey)
    setCartOpen(false)
    setMobileMenuOpen(false)
  }

  useEffect(() => {
    function updateScrolledState() {
      setIsScrolled(window.scrollY > 0)
    }

    updateScrolledState()
    window.addEventListener('scroll', updateScrolledState, { passive: true })

    return () => window.removeEventListener('scroll', updateScrolledState)
  }, [])

  useEffect(() => {
    if (!cartOpen) return undefined

    const previousBodyOverflow = document.body.style.overflow

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setCartOpen(false)
        cartButtonRef.current?.focus()
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousBodyOverflow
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
    <>
      <header
        className={`site-header transition-[background-color,backdrop-filter] duration-300 ease-[var(--ease-out)] ${
          isScrolled
            ? 'bg-[color-mix(in_srgb,var(--color-background)_88%,transparent)] backdrop-blur-xl'
            : 'bg-[color-mix(in_srgb,var(--color-background)_94%,transparent)] backdrop-blur-lg'
        }`}
      >
        <Link
          aria-label="SOLE home"
          className="wordmark transition-[scale] duration-300 ease-[var(--ease-out)] hover:scale-[1.02]"
          onClick={() => setMobileMenuOpen(false)}
          to="/"
        >
          SOLE
        </Link>
        <nav
          aria-label="Main navigation"
          className={`main-navigation${mobileMenuOpen ? ' is-open' : ''}`}
        >
          <NavLink onClick={() => setMobileMenuOpen(false)} to="/shop">
            Shop
          </NavLink>
          <Link
            onClick={() => setMobileMenuOpen(false)}
            to="/#categories"
          >
            Categories
          </Link>
          <NavLink onClick={() => setMobileMenuOpen(false)} to="/about">
            Our story
          </NavLink>
        </nav>
        <div className="header-actions">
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
            className={`header-icon-button ${headerIconTransition} hover:scale-[1.03]`}
            onClick={() => {
              setCartOpen(false)
              setSearchOpen((open) => !open)
            }}
            type="button"
          >
            <Search aria-hidden="true" size={19} strokeWidth={1.7} />
          </button>
          <Link
            aria-label={`Wishlist${wishlistItems.length ? `, ${wishlistItems.length} items` : ''}`}
            className={`header-icon-button ${headerIconTransition} hover:scale-[1.03]`}
            to="/wishlist"
          >
            <Heart aria-hidden="true" size={19} strokeWidth={1.7} />
            {wishlistItems.length > 0 && (
              <span className="header-count">{wishlistItems.length}</span>
            )}
          </Link>
          <button
            aria-controls="cart-dropdown"
            aria-expanded={cartOpen}
            aria-haspopup="dialog"
            aria-label={`Shopping bag${cartCount ? `, ${cartCount} items` : ''}`}
            className={`header-icon-button ${headerIconTransition} hover:scale-[1.03]`}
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
            className={`header-icon-button theme-toggle ${headerIconTransition}`}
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
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className={`header-icon-button menu-toggle ${headerIconTransition}`}
            onClick={() => setMobileMenuOpen((open) => !open)}
            type="button"
          >
            {mobileMenuOpen ? (
              <X aria-hidden="true" size={21} />
            ) : (
              <Menu aria-hidden="true" size={21} />
            )}
          </button>
        </div>
      </header>
      {cartOpen && (
        <CartDropdown
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onDecrement={decrementItem}
          onIncrement={incrementItem}
          onRemove={removeItem}
        />
      )}
    </>
  )
}

export default Navbar
