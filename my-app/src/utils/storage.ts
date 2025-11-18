// Function to retrieve an item from localStorage
export const getStorageItem = <T,>(key: string, fallback: T): T => {
  try {
    // Try to get the raw data from localStorage using the key
    const raw = localStorage.getItem(key)
    
    // If the item exists in localStorage, parse it from JSON
    if (raw) {
      return JSON.parse(raw) as T  // Return the parsed data and ensure it matches the expected type (T)
    }
    
    // If the item doesn't exist, return the fallback value
    return fallback
  } catch (e) {
    // If there was an error (e.g., parsing failed), log the error
    console.error('Failed to parse localStorage item', key, e)
    
    // Return the fallback value in case of an error
    return fallback
  }
}

// Function to store an item in localStorage
export const setStorageItem = <T,>(key: string, value: T): void => {
  // Convert the value to a JSON string and store it in localStorage under the given key
  localStorage.setItem(key, JSON.stringify(value))
}
