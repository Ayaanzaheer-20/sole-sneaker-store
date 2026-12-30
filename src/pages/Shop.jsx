import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductFilters from '../components/products/ProductFilters.jsx'
import ProductGrid from '../components/products/ProductGrid.jsx'
import categories from '../data/categories.js'
import products from '../data/products.js'
import useCart from '../hooks/useCart.js'
import useWishlist from '../hooks/useWishlist.js'
import { matchesSearch } from '../utils/matchesSearch.js'

const shopCategories = [
  { id: 'new-arrivals', slug: 'new-arrivals', name: 'New arrivals' },
  { id: 'best-sellers', slug: 'best-sellers', name: 'Best sellers' },
  ...categories,
]

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { addItem } = useCart()
  const { items: wishlistItems, toggleItem } = useWishlist()
  const maxPrice = 30000
  const filters = {
    category: searchParams.get('category') || '',
    brand: searchParams.get('brand') || '',
    size: searchParams.get('size') || '',
    color: searchParams.get('color') || '',
    maxPrice: Number(searchParams.get('maxPrice')) || maxPrice,
  }
  const activeCategory = shopCategories.find(
    (category) => category.slug === filters.category,
  )
  const sort = searchParams.get('sort') || 'newest'
  const query = searchParams.get('q') || ''
  const brands = [...new Set(products.map((product) => product.brand))].sort()
  const colors = [...new Set(products.map((product) => product.color))].sort()
  const sizes = [...new Set(products.flatMap((product) => product.sizes))].sort(
    (first, second) => Number(first.slice(3)) - Number(second.slice(3)),
  )
  const wishlistIds = wishlistItems.map((item) => item.id)
  const visibleProducts = useMemo(
    () => {
      const filtered = products.filter((product) => {
        const matchesCategory =
          !filters.category ||
          product.category === filters.category ||
          (filters.category === 'new-arrivals' && product.badge) ||
          (filters.category === 'best-sellers' && product.bestSeller)

        return (
          matchesCategory &&
          matchesSearch(product, query) &&
          (!filters.brand || product.brand === filters.brand) &&
          (!filters.size || product.sizes.includes(filters.size)) &&
          (!filters.color || product.color === filters.color) &&
          product.price <= filters.maxPrice
        )
      })
      return filtered.sort((first, second) => {
        if (sort === 'price-low-high') return first.price - second.price
        if (sort === 'price-high-low') return second.price - first.price
        if (sort === 'best-selling') {
          return Number(second.bestSeller) - Number(first.bestSeller)
        }
        return second.createdAt.localeCompare(first.createdAt)
      })
    },
    [filters.brand, filters.category, filters.color, filters.maxPrice, filters.size, query, sort],
  )
  const filterProducts = (key, value) => {
    const nextParams = new URLSearchParams(searchParams)

    if (value) nextParams.set(key, value)
    else nextParams.delete(key)

    setSearchParams(nextParams, { replace: true })
  }

  const clearFilters = () => setSearchParams({}, { replace: true })

  return (
    <section className="shop-page">
      <div className="shop-page-heading">
        <p className="eyebrow">Find your everyday favourite</p>
        <h1>{activeCategory?.name || 'Shop all'}</h1>
        <p>Thoughtful design, made to move with you.</p>
      </div>
      <ProductFilters
        brands={brands}
        categories={shopCategories}
        colors={colors}
        filters={filters}
        maxPrice={maxPrice}
        onChange={filterProducts}
        onClear={clearFilters}
        onSearchChange={(value) => filterProducts('q', value)}
        onSortChange={(value) => filterProducts('sort', value)}
        searchQuery={query}
        sizes={sizes}
        sort={sort}
      />
      <div aria-live="polite" className="shop-results-count">
        {visibleProducts.length} {visibleProducts.length === 1 ? 'pair' : 'pairs'}
        {query && <> matching “{query}”</>}
      </div>
      <ProductGrid
        onAddToCart={addItem}
        onWishlistToggle={toggleItem}
        products={visibleProducts}
        wishlistIds={wishlistIds}
      />
    </section>
  )
}

export default Shop
