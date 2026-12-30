function getWords(text) {
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
}

export function matchesSearch(product, query) {
  const queryWords = getWords(query)
  if (queryWords.length === 0) return true

  const productWords = getWords(
    `${product.brand} ${product.name} ${product.color} ${product.category} ${product.gender} sneakers shoes`,
  )

  if (
    queryWords.every((queryWord) =>
      productWords.some((productWord) => productWord.startsWith(queryWord)),
    )
  ) {
    return true
  }

  // Also match names typed without spaces, such as "airforce".
  const joinedQuery = queryWords.join('')
  return (
    joinedQuery.length >= 5 &&
    getWords(`${product.brand} ${product.name}`).join('').includes(joinedQuery)
  )
}
