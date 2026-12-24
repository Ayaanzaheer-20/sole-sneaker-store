import { Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatCurrency } from '../../utils/formatCurrency.js'

function ProductCard({
  product,
  isWishlisted = false,
  onWishlistToggle,
  onAddToCart,
}) {
  if (!product) return null

  return (
    <article className="product-card">
      <div className="product-card-visual">
        <Link
          aria-label={`View ${product.name}`}
          className="product-image-link"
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
          <button
            aria-label={`Add ${product.name} to bag`}
            className="quick-add-button"
            onClick={() => onAddToCart(product, product.sizes?.[0])}
            type="button"
          >
            <ShoppingBag aria-hidden="true" size={16} />
            <span>Add to bag</span>
          </button>
        )}
      </div>
      <div className="product-card-details">
        <div className="product-info">
          <p className="product-brand">{product.brand}</p>
          <h3>
            <Link to={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          <p className="product-price">{formatCurrency(product.price)}</p>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
