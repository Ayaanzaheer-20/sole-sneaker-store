export function readStoredItems(key) {
  const storedValue = window.localStorage.getItem(key)

  if (!storedValue) return []

  const parsedValue = JSON.parse(storedValue)

  if (!Array.isArray(parsedValue)) {
    throw new TypeError(`Stored value for "${key}" must be an array`)
  }

  return parsedValue
}
