import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductGrid from '../components/products/ProductGrid.jsx'
import useCart from '../hooks/useCart.js'
import useWishlist from '../hooks/useWishlist.js'

function Wishlist() {
  const { addItem } = useCart()
  const { items, removeItem } = useWishlist()
  const itemIds = items.map((item) => item.id)

  return (
    <section className="wishlist-page">
      <div className="wishlist-page-heading">
        <p className="eyebrow">Pairs to remember</p>
        <h1>Your wishlist</h1>
        <p>Keep the ones you love close.</p>
      </div>
      {items.length > 0 ? (
        <ProductGrid
          onAddToCart={addItem}
          onWishlistToggle={(product) => removeItem(product.id)}
          products={items}
          wishlistIds={itemIds}
        />
      ) : (
        <div className="wishlist-empty-state">
          <Heart aria-hidden="true" size={28} strokeWidth={1.4} />
          <p>Your wishlist is waiting for its first pair.</p>
          <Link className="button button-dark" to="/shop">
            Find your favourites
          </Link>
        </div>
      )}
    </section>
  )
}

export default Wishlist
