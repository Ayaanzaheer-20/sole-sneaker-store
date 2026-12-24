import ProductCard from './ProductCard.jsx'

function ProductGrid({
  products = [],
  onWishlistToggle,
  onAddToCart,
  wishlistIds = [],
}) {
  if (products.length === 0) {
    return <p className="empty-state">No sneakers match these filters.</p>
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          isWishlisted={wishlistIds.includes(product.id)}
          key={product.id}
          onAddToCart={onAddToCart}
          onWishlistToggle={onWishlistToggle}
          product={product}
        />
      ))}
    </div>
  )
}

export default ProductGrid
