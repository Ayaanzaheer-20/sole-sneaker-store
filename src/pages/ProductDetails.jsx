import { Heart, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductGrid from '../components/products/ProductGrid.jsx'
import { MAX_CART_ITEM_QUANTITY } from '../context/CartContext.jsx'
import products from '../data/products.js'
import useCart from '../hooks/useCart.js'
import useWishlist from '../hooks/useWishlist.js'
import { formatCurrency } from '../utils/formatCurrency.js'

function ProductDetails() {
  const { productId } = useParams()
  const product = products.find((item) => item.id === productId)
  const [selection, setSelection] = useState({
    productId: '',
    image: '',
    size: '',
    added: false,
  })
  const { items: cartItems, addItem } = useCart()
  const { items: wishlistItems, toggleItem } = useWishlist()

  if (!product) {
    return (
      <section className="page-section">
        <p className="eyebrow">Not in this collection</p>
        <h1>We couldn't find that pair.</h1>
        <Link className="button button-dark" to="/shop">
          Browse sneakers
        </Link>
      </section>
    )
  }

  const selectedImage =
    selection.productId === product.id
      ? selection.image || product.images[0]
      : product.images[0]
  const selectedSize =
    selection.productId === product.id ? selection.size : ''
  const selectedCartItem = cartItems.find(
    (item) => item.id === product.id && item.size === selectedSize,
  )
  const isAtQuantityLimit =
    selectedCartItem?.quantity >= MAX_CART_ITEM_QUANTITY
  const addedToCart =
    selection.productId === product.id && selection.added
  const isWishlisted = wishlistItems.some((item) => item.id === product.id)
  const wishlistIds = wishlistItems.map((item) => item.id)
  const sameCategoryProducts = products.filter(
    (item) => item.category === product.category && item.id !== product.id,
  )
  const relatedProducts = [
    ...sameCategoryProducts,
    ...products.filter(
      (item) =>
        item.id !== product.id &&
        !sameCategoryProducts.some((relatedItem) => relatedItem.id === item.id),
    ),
  ].slice(0, 4)

  function handleAddToCart() {
    if (!selectedSize || isAtQuantityLimit) return

    addItem(product, selectedSize)
    setSelection((currentSelection) => ({
      ...currentSelection,
      productId: product.id,
      added: true,
    }))
  }

  return (
    <div className="product-detail-page">
      <div className="product-detail-layout">
        <div className="product-gallery">
          <div className="product-gallery-main">
            <img
              alt={product.name}
              className={
                [
                  product.cardImageFit === 'contain' &&
                    'product-gallery-image--contain',
                  product.cardImageFlipped && 'product-gallery-image--flipped',
                  product.cardImageZoomed && 'product-gallery-image--zoomed',
                ]
                  .filter(Boolean)
                  .join(' ')
              }
              src={selectedImage || product.image}
            />
          </div>
          <div aria-label={`${product.name} images`} className="product-gallery-thumbnails">
            {product.images.map((image, index) => (
              <button
                aria-label={`View ${product.name} image ${index + 1}`}
                aria-pressed={selectedImage === image}
                className={selectedImage === image ? 'is-selected' : ''}
                key={`${product.id}-${image}`}
                onClick={() =>
                  setSelection((currentSelection) => ({
                    ...currentSelection,
                    productId: product.id,
                    image,
                  }))
                }
                type="button"
              >
                <img alt="" loading="lazy" src={image} />
              </button>
            ))}
          </div>
        </div>

        <section aria-labelledby="product-detail-title" className="product-detail-info">
          <Link className="product-back-link" to="/shop">
            ← Back to the collection
          </Link>
          <p className="eyebrow">{product.brand}</p>
          <h1 id="product-detail-title">{product.name}</h1>
          <p className="product-detail-price">{formatCurrency(product.price)}</p>
          <p className="product-detail-description">{product.description}</p>
          <p className="product-detail-color">
            Colour: <strong>{product.color}</strong>
          </p>

          <fieldset className="size-selector">
            <legend>
              Select size <span>(UK)</span>
            </legend>
            <div className="size-options">
              {product.sizes.map((size) => (
                <button
                  aria-pressed={selectedSize === size}
                  className={selectedSize === size ? 'is-selected' : ''}
                  key={size}
                  onClick={() => {
                    setSelection((currentSelection) => ({
                      ...currentSelection,
                      productId: product.id,
                      size,
                      added: false,
                    }))
                  }}
                  type="button"
                >
                  {size.replace('UK ', '')}
                </button>
              ))}
            </div>
          </fieldset>

          <button
            className="button button-dark product-add-button"
            disabled={!selectedSize || isAtQuantityLimit}
            onClick={handleAddToCart}
            type="button"
          >
            <ShoppingBag aria-hidden="true" size={17} />
            {isAtQuantityLimit
              ? 'Maximum quantity reached'
              : addedToCart
                ? 'Added to bag'
                : 'Add to bag'}
          </button>
          <button
            aria-pressed={isWishlisted}
            className={`product-wishlist-button${isWishlisted ? ' is-active' : ''}`}
            onClick={() => toggleItem(product)}
            type="button"
          >
            <Heart
              aria-hidden="true"
              fill={isWishlisted ? 'currentColor' : 'none'}
              size={18}
            />
            {isWishlisted ? 'Saved to wishlist' : 'Add to wishlist'}
          </button>
          <p aria-live="polite" className="product-selection-note">
            {isAtQuantityLimit
              ? `Maximum of ${MAX_CART_ITEM_QUANTITY} for this item is in your bag.`
              : addedToCart
                ? `${product.name}, size ${selectedSize}, is in your bag.`
              : selectedSize
                ? `Selected size: ${selectedSize}`
                : 'Select a size to add this pair to your bag.'}
          </p>
        </section>
      </div>

      <section aria-labelledby="related-products-title" className="related-products">
        <div className="section-heading">
          <p className="eyebrow">You may also like</p>
          <h2 id="related-products-title">RELATED PAIRS</h2>
        </div>
        <ProductGrid
          onAddToCart={addItem}
          onWishlistToggle={toggleItem}
          products={relatedProducts}
          wishlistIds={wishlistIds}
        />
      </section>
    </div>
  )
}

export default ProductDetails
