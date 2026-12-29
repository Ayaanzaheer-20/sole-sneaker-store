import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import CategorySpotlight from '../components/home/CategorySpotlight.jsx'
import Hero from '../components/home/Hero.jsx'
import ParticleLogo from '../components/home/ParticleLogo.jsx'
import ProductGrid from '../components/products/ProductGrid.jsx'
import categories from '../data/categories.js'
import products, { newArrivalProductIds } from '../data/products.js'
import useCart from '../hooks/useCart.js'
import useWishlist from '../hooks/useWishlist.js'

const ARRIVALS_PER_PAGE = 4

function Home() {
  const [arrivalsPage, setArrivalsPage] = useState(0)
  const { hash } = useLocation()
  const { addItem } = useCart()
  const { items: wishlistItems, toggleItem } = useWishlist()
  const wishlistIds = wishlistItems.map((item) => item.id)
  const arrivals = products
    .filter((product) => product.badge)
    .sort(
      (first, second) =>
        newArrivalProductIds.indexOf(first.id) -
        newArrivalProductIds.indexOf(second.id),
    )
  const arrivalsPageCount = Math.ceil(arrivals.length / ARRIVALS_PER_PAGE)
  const visibleArrivals = arrivals.slice(
    arrivalsPage * ARRIVALS_PER_PAGE,
    (arrivalsPage + 1) * ARRIVALS_PER_PAGE,
  )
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
          products={visibleArrivals}
          wishlistIds={wishlistIds}
        />
        <div className="carousel-arrow-controls">
          <button
            aria-label="Previous new arrivals"
            className="carousel-arrow-button"
            onClick={() =>
              setArrivalsPage(
                (arrivalsPage + arrivalsPageCount - 1) % arrivalsPageCount,
              )
            }
            type="button"
          >
            <ArrowLeft aria-hidden="true" size={17} />
          </button>
          <button
            aria-label="Next new arrivals"
            className="carousel-arrow-button"
            onClick={() =>
              setArrivalsPage((arrivalsPage + 1) % arrivalsPageCount)
            }
            type="button"
          >
            <ArrowRight aria-hidden="true" size={17} />
          </button>
        </div>
        <nav aria-label="New arrivals pages" className="carousel-pagination">
          {Array.from({ length: arrivalsPageCount }, (_, page) => (
            <button
              aria-current={arrivalsPage === page ? 'page' : undefined}
              aria-label={`Show new arrivals page ${page + 1}`}
              className={`carousel-pagination-dot${arrivalsPage === page ? ' is-active' : ''}`}
              key={page}
              onClick={() => setArrivalsPage(page)}
              type="button"
            />
          ))}
        </nav>
      </section>

      <section aria-labelledby="bestsellers-title" className="best-sellers-section">
        <div className="best-sellers-intro">
          <p className="eyebrow">The pairs you come back to</p>
          <h2 id="bestsellers-title">
            MADE TO MOVE
            <br />
            MADE TO LAST
          </h2>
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
