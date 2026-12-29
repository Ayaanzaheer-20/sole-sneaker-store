import { Link } from 'react-router-dom'
import ParticleWave from './ParticleWave.jsx'

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-section">
      <img
        alt="Floating sneaker showcase"
        className="hero-image"
        fetchPriority="high"
        src="/images/floating-sneaker-showcase.png"
      />
      <div className="hero-image-shade" />
      <ParticleWave />
      <div className="hero-copy">
        <h1 id="hero-title">SNEAKERS FOR EVERY NEXT STEP.</h1>
        <p className="hero-subtitle">
          Everyday comfort, considered design.
        </p>
        <div className="hero-actions">
          <Link className="button button-dark home-transparent-button hero-shop-button" to="/shop">
            Shop sneakers
          </Link>
          <Link className="button button-light home-transparent-button" to="/shop?category=running-shoes">
            Explore running
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
