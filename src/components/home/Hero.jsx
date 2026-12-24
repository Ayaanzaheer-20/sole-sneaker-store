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
        <p className="eyebrow">A considered collection / 2026</p>
        <h1 id="hero-title">FIND YOUR NEXT STEP.</h1>
        <p className="hero-subtitle">
          Elevated essentials for wherever the day takes you.
        </p>
        <div className="hero-actions">
          <Link className="button button-dark" to="/shop">
            Shop sneakers <span aria-hidden="true">↗</span>
          </Link>
          <Link className="button button-light" to="/shop?category=running-shoes">
            Explore running <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <p className="hero-caption">01 / STEP INTO SOMETHING BETTER</p>
    </section>
  )
}

export default Hero
