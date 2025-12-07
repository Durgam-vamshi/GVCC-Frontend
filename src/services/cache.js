const cacheStore = new Map();

export const setCache = (key, data, ttl = 30000) => {
  const expires = Date.now() + ttl;

  cacheStore.set(key, { data, expires });
};

export const getCache = (key) => {
  const entry = cacheStore.get(key);

  if (!entry) return null;

  if (Date.now() > entry.expires) {
    cacheStore.delete(key);
    return null;
  }

  return entry.data;
};

export const clearCache = () => cacheStore.clear();
