import products from '../data/products.js'

// Saved items hold a copy of the product, so refresh it from the catalog.
export function refreshStoredProducts(items) {
  return items.map((item) => {
    const product = products.find((entry) => entry.id === item.id)
    return product ? { ...item, ...product } : item
  })
}
