import { Link } from 'react-router-dom'

function CategorySpotlight({ categories = [] }) {
  return (
    <section
      aria-labelledby="category-spotlight-title"
      className="category-spotlight"
      id="categories"
    >
      <div className="section-heading category-heading">
        <p className="eyebrow">Find your form</p>
        <h2 id="category-spotlight-title">THE COLLECTION</h2>
        <p>Considered silhouettes. Made for every kind of movement.</p>
      </div>
      <div className="category-list">
        {categories.map((category) => (
          <Link
            className="category-link"
            key={category.id}
            to={`/shop?category=${encodeURIComponent(category.slug)}`}
          >
            <img alt="" loading="lazy" src={category.image} />
            <span className="category-overlay" />
            <span className="category-name">{category.name}</span>
            <span aria-hidden="true" className="category-arrow">↗</span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default CategorySpotlight
