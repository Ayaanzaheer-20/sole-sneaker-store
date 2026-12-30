import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import CategorySpotlight from '../components/home/CategorySpotlight.jsx'
import CircularCarousel from '../components/ui/CircularCarousel.jsx'
import Hero from '../components/home/Hero.jsx'
import ParticleLogo from '../components/home/ParticleLogo.jsx'
import ProductGrid from '../components/products/ProductGrid.jsx'
import categories from '../data/categories.js'
import products, { newArrivalProductIds } from '../data/products.js'
import useCart from '../hooks/useCart.js'
import useWishlist from '../hooks/useWishlist.js'
import { formatCurrency } from '../utils/formatCurrency.js'

const ARRIVALS_PER_PAGE = 4
const FEATURED_PRODUCT_IDS = [
  'nike-blazer-mid-77',
  'nike-air-jordan-1-low',
  'asics-gel-ex89',
  'asics-gel-1130',
  'adidas-samba-og',
  'puma-smile',
]

function Home() {
  const [arrivalsPage, setArrivalsPage] = useState(0)
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const [featuredCardWidth, setFeaturedCardWidth] = useState(320)
  const { hash, key: locationKey } = useLocation()
  const navigate = useNavigate()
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
  const featuredSneakers = FEATURED_PRODUCT_IDS.map((id) =>
    products.find((product) => product.id === id),
  ).filter(Boolean)

  useEffect(() => {
    const updateCardWidth = () => {
      setFeaturedCardWidth(
        window.innerWidth <= 640 ? 190 : window.innerWidth <= 1024 ? 270 : 360,
      )
    }

    updateCardWidth()
    window.addEventListener('resize', updateCardWidth)
    return () => window.removeEventListener('resize', updateCardWidth)
  }, [])

  useEffect(() => {
    if (hash === '#categories') {
      document.getElementById('categories')?.scrollIntoView()
    }
  }, [hash, locationKey])

  return (
    <>
      <Hero />

      <section aria-labelledby="featured-sneakers-title" className="featured-sneakers-section">
        <div className="section-heading">
          <p className="eyebrow">The rotation</p>
          <h2 id="featured-sneakers-title">Featured Sneakers</h2>
        </div>
        <div className="featured-sneakers-carousel">
          <CircularCarousel
            aspectRatio={1}
            autoplay="off"
            cardWidth={featuredCardWidth}
            cornerRadius={18}
            curve={0}
            depthFade={0.12}
            fadeColor="#ffffff"
            innerShade={1}
            intro="spin"
            items={featuredSneakers.map((product) => ({
              id: product.id,
              src: product.image,
              fit: 'contain',
              alt: `${product.brand} ${product.name}`,
              title: product.name,
              subtitle: product.brand,
            }))}
            onChange={setFeaturedIndex}
            onItemClick={(product) => navigate(`/products/${product.id}`)}
            parallax={0}
            pauseOnHover
            perspective={2200}
          />
        </div>
        {featuredSneakers[featuredIndex] && (
          <div aria-live="polite" className="featured-sneaker-details">
            <p className="featured-sneaker-brand">
              {featuredSneakers[featuredIndex].brand}
            </p>
            <h3>{featuredSneakers[featuredIndex].name}</h3>
            <p className="featured-sneaker-price">
              {formatCurrency(featuredSneakers[featuredIndex].price)}
            </p>
            <p className="featured-sneaker-position">
              {String(featuredIndex + 1).padStart(2, '0')} /{' '}
              {String(featuredSneakers.length).padStart(2, '0')}
            </p>
          </div>
        )}
      </section>

      <section aria-labelledby="arrivals-title" className="home-section arrivals-section">
        <div className="section-heading section-heading-row">
          <div>
            <p className="eyebrow">Fresh from the studio</p>
            <h2 id="arrivals-title">NEW ARRIVALS</h2>
            <p>New forms, familiar feeling. Meet your next everyday pair.</p>
          </div>
          <Link className="button button-dark home-transparent-button arrivals-view-all" to="/shop?category=new-arrivals">
            View all arrivals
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

      <CategorySpotlight categories={categories} />

      <ParticleLogo />
    </>
  )
}

export default Home
