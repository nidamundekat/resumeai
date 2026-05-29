import { useState, useEffect } from 'react'

/**
 * useDebounce – delays updating the returned value until `delay` ms have
 * passed without the input changing.  Useful for search inputs or any
 * scenario where you want to avoid reacting to every keystroke.
 *
 * @param {*}      value - the value to debounce
 * @param {number} delay - debounce window in milliseconds (default 300)
 * @returns debounced value
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}
