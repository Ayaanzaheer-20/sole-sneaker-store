import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="page-section">
      <h1>Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link className="text-link" to="/">
        Return home
      </Link>
    </section>
  )
}

export default NotFound
