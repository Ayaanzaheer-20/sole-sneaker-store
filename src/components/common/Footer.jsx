import { ArrowUpRight, Camera, Play } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="wordmark" to="/">
            SOLE
          </Link>
          <p>Thoughtful footwear for every way forward.</p>
          <div className="social-links">
            <a
              aria-label="SOLE on Instagram"
              href="https://www.instagram.com/"
              rel="noreferrer"
              target="_blank"
            >
              <Camera aria-hidden="true" size={19} />
            </a>
            <a
              aria-label="SOLE on YouTube"
              href="https://www.youtube.com/"
              rel="noreferrer"
              target="_blank"
            >
              <Play aria-hidden="true" size={19} />
            </a>
          </div>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <Link to="/shop">All sneakers</Link>
          <Link to="/shop?category=running-shoes">Running</Link>
          <Link to="/shop?category=new-arrivals">New arrivals</Link>
          <Link to="/shop?category=best-sellers">Best sellers</Link>
        </div>
        <div className="footer-column">
          <h2>SOLE</h2>
          <Link to="/about">Our story</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Your bag</Link>
          <Link to="/about">
            Get in touch <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        </div>
        <div className="footer-note">
          <span>Made for the miles ahead.</span>
          <span>© {new Date().getFullYear()} SOLE. All rights reserved.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
