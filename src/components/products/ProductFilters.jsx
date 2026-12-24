import { Search, SlidersHorizontal, X } from 'lucide-react'
import { formatCurrency } from '../../utils/formatCurrency.js'

function ProductFilters({
  brands = [],
  categories = [],
  colors = [],
  filters,
  maxPrice = 30000,
  onChange,
  onClear,
  onSearchChange,
  onSortChange,
  searchQuery = '',
  sizes = [],
  sort = 'newest',
}) {
  return (
    <div className="shop-controls">
      <form className="shop-search" onSubmit={(event) => event.preventDefault()}>
        <Search aria-hidden="true" size={18} />
        <input
          aria-label="Search sneakers"
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search sneakers"
          type="search"
          value={searchQuery}
        />
      </form>

      <div aria-label="Product filters" className="product-filters">
        <label>
          <span>Category</span>
          <select
            onChange={(event) => onChange('category', event.target.value)}
            value={filters.category}
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Brand</span>
          <select
            onChange={(event) => onChange('brand', event.target.value)}
            value={filters.brand}
          >
            <option value="">All brands</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Size</span>
          <select
            onChange={(event) => onChange('size', event.target.value)}
            value={filters.size}
          >
            <option value="">All sizes</option>
            {sizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span>Colour</span>
          <select
            onChange={(event) => onChange('color', event.target.value)}
            value={filters.color}
          >
            <option value="">All colours</option>
            {colors.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </label>

        <label className="price-filter">
          <span>
            Price up to <strong>{formatCurrency(filters.maxPrice)}</strong>
          </span>
          <input
            aria-label="Maximum price"
            max={maxPrice}
            min="5000"
            onChange={(event) =>
              onChange('maxPrice', Number(event.target.value) === maxPrice
                ? ''
                : event.target.value)
            }
            step="500"
            type="range"
            value={filters.maxPrice}
          />
        </label>

        <label className="sort-filter">
          <span>
            <SlidersHorizontal aria-hidden="true" size={14} /> Sort
          </span>
          <select
            onChange={(event) => onSortChange(event.target.value)}
            value={sort}
          >
            <option value="newest">Newest</option>
            <option value="best-selling">Best selling</option>
            <option value="price-low-high">Price: low to high</option>
            <option value="price-high-low">Price: high to low</option>
          </select>
        </label>
      </div>

      {(filters.category ||
        filters.brand ||
        filters.size ||
        filters.color ||
        filters.maxPrice !== maxPrice ||
        sort !== 'newest' ||
        searchQuery) && (
        <button className="clear-filters" onClick={onClear} type="button">
          <X aria-hidden="true" size={14} /> Clear filters
        </button>
      )}
    </div>
  )
}

export default ProductFilters
