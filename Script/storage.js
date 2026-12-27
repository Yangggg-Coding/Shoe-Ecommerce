export function readJSON(key, fallback) {
  try {
    const storedValue = localStorage.getItem(key);
    return storedValue === null ? fallback : JSON.parse(storedValue);
  } catch (error) {
    console.warn(`Could not read "${key}" from local storage.`, error);
    return fallback;
  }
}

export function readString(key, fallback = "") {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch (error) {
    console.warn(`Could not read "${key}" from local storage.`, error);
    return fallback;
  }
}

export function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Could not save "${key}" to local storage.`, error);
    throw error;
  }
}

export function readWishlist(validProductIds) {
  const wishlist = readJSON("wishlist", []);
  if (!Array.isArray(wishlist)) {
    console.warn('Ignoring malformed "wishlist" data in local storage.');
    return [];
  }

  return [
    ...new Set(wishlist.map(Number).filter((id) => validProductIds.has(id))),
  ];
}

export function saveWishlist(wishlist) {
  writeJSON("wishlist", wishlist);
}
