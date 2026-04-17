const cache = new Map();
const TTL = 5 * 60 * 1000; // 5 minutos

export function saveToCache(key, value) {
  cache.set(key, { value, expires: Date.now() + TTL });
}

export function getFromCache(key) {
  const item = cache.get(key);
  if (!item || item.expires < Date.now()) {
    cache.delete(key);
    return null;
  }
  return item.value;
}