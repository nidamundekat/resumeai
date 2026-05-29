import { useState, useEffect } from 'react'

/**
 * useLocalStorage – persist state to localStorage with JSON serialisation.
 * Falls back gracefully if localStorage is unavailable (e.g. private mode).
 *
 * @param {string} key        - localStorage key
 * @param {*}      initialValue - value to use when the key doesn't exist yet
 * @returns {[value, setter]} - same signature as useState
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item !== null ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  // Sync to localStorage whenever value changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch {
      // Quota exceeded or private mode – silently ignore
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}
