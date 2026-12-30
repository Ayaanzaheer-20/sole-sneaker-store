import { Heart } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { formatCurrency } from '../../utils/formatCurrency.js'
import QuickAdd from './QuickAdd.jsx'

function ProductCard({
  product,
  isWishlisted = false,
  onWishlistToggle,
  onAddToCart,
}) {
  const { pathname, search, state } = useLocation()
  // Remember the shop filters so the product page can link back to them.
  const shopSearch = pathname === '/shop' ? search : state?.shopSearch

  if (!product) return null

  return (
    <article className="product-card">
      <div className="product-card-visual">
        <Link
          aria-label={`View ${product.name}`}
          className="product-image-link"
          state={{ shopSearch }}
          to={`/products/${product.id}`}
        >
          <img
            alt={product.name}
            className={`product-image${product.cardImageFit === 'contain' ? ' product-image--contain' : ''}${product.cardImageFlipped ? ' product-image--flipped' : ''}${product.cardImageZoomed ? ' product-image--zoomed' : ''}`}
            loading="lazy"
            src={product.image}
          />
        </Link>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${isWishlisted ? 'from' : 'to'} wishlist`}
          aria-pressed={isWishlisted}
          className={`wishlist-button${isWishlisted ? ' is-active' : ''}`}
          onClick={() => onWishlistToggle?.(product)}
          type="button"
        >
          <Heart aria-hidden="true" fill={isWishlisted ? 'currentColor' : 'none'} size={18} />
        </button>
        {onAddToCart && (
          <QuickAdd onAddToCart={onAddToCart} product={product} />
        )}
      </div>
      <div className="product-card-details">
        <div className="product-info">
          <p className="product-brand">{product.brand}</p>
          <h3>
            <Link state={{ shopSearch }} to={`/products/${product.id}`}>
              {product.name}
            </Link>
          </h3>
          <p className="product-price">{formatCurrency(product.price)}</p>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
