import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import CategorySpotlight from '../components/home/CategorySpotlight.jsx'
import Hero from '../components/home/Hero.jsx'
import ParticleLogo from '../components/home/ParticleLogo.jsx'
import ProductGrid from '../components/products/ProductGrid.jsx'
import categories from '../data/categories.js'
import products from '../data/products.js'
import useCart from '../hooks/useCart.js'
import useWishlist from '../hooks/useWishlist.js'

function Home() {
  const { hash } = useLocation()
  const { addItem } = useCart()
  const { items: wishlistItems, toggleItem } = useWishlist()
  const wishlistIds = wishlistItems.map((item) => item.id)
  const arrivals = products.filter((product) => product.badge).slice(0, 4)
  const bestSellers = products.filter((product) => product.bestSeller).slice(0, 3)

  useEffect(() => {
    if (hash === '#categories') {
      document.getElementById('categories')?.scrollIntoView()
    }
  }, [hash])

  return (
    <>
      <Hero />

      <section aria-labelledby="arrivals-title" className="home-section arrivals-section">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">Fresh from the studio</p>
            <h2 id="arrivals-title">NEW ARRIVALS</h2>
            <p>New forms, familiar feeling. Meet your next everyday pair.</p>
          </div>
          <Link className="underlined-link" to="/shop?category=new-arrivals">
            View all arrivals <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <ProductGrid
          onAddToCart={addItem}
          onWishlistToggle={toggleItem}
          products={arrivals}
          wishlistIds={wishlistIds}
        />
      </section>

      <section aria-labelledby="bestsellers-title" className="best-sellers-section">
        <div className="best-sellers-intro">
          <p className="eyebrow">The pairs you come back to</p>
          <h2 id="bestsellers-title">MADE TO MOVE. MADE TO LAST.</h2>
          <p>
            Our most-loved silhouettes bring considered materials and comfort
            together, without compromise.
          </p>
          <Link className="button button-dark" to="/shop?category=best-sellers">
            Shop best sellers <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="best-sellers-products">
          <ProductGrid
            onAddToCart={addItem}
            onWishlistToggle={toggleItem}
            products={bestSellers}
            wishlistIds={wishlistIds}
          />
        </div>
      </section>

      <CategorySpotlight categories={categories} />

      <ParticleLogo />
    </>
  )
}

export default Home
