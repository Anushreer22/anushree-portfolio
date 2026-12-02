const memoryStore = new Map();
const DEFAULT_TTL_MS = 10 * 60 * 1000; // 10 minutes

export function getCachedItem(key) {
  const mem = memoryStore.get(key);
  if (mem && Date.now() < mem.expiresAt) {
    return mem.data;
  }

  if (typeof window !== 'undefined' && window.sessionStorage) {
    try {
      const raw = window.sessionStorage.getItem(`gh_cache:${key}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Date.now() < parsed.expiresAt) {
          memoryStore.set(key, parsed);
          return parsed.data;
        }
      }
    } catch {
      // Ignore storage parse errors
    }
  }
  return null;
}

export function setCachedItem(key, data, ttlMs = DEFAULT_TTL_MS) {
  const entry = {
    data,
    expiresAt: Date.now() + ttlMs,
  };
  memoryStore.set(key, entry);

  if (typeof window !== 'undefined' && window.sessionStorage) {
    try {
      window.sessionStorage.setItem(`gh_cache:${key}`, JSON.stringify(entry));
    } catch {
      // Ignore quota errors
    }
  }
}

export function clearClientGitHubCache() {
  memoryStore.clear();
  if (typeof window !== 'undefined' && window.sessionStorage) {
    try {
      Object.keys(window.sessionStorage)
        .filter((k) => k.startsWith('gh_cache:'))
        .forEach((k) => window.sessionStorage.removeItem(k));
    } catch {
      // Ignore
    }
  }
}
