// In-memory client side cache store to prevent repetitive database egress
const memoryCache = new Map<string, { data: any; timestamp: number }>();
const DEFAULT_TTL_MS = 5 * 60 * 1000; // 5 minutes

export function getClientCache<T>(key: string): T | null {
  const item = memoryCache.get(key);
  if (!item) return null;
  if (Date.now() - item.timestamp > DEFAULT_TTL_MS) {
    memoryCache.delete(key);
    return null;
  }
  return item.data as T;
}

export function setClientCache<T>(key: string, data: T): void {
  memoryCache.set(key, { data, timestamp: Date.now() });
}

export function clearClientCache(key?: string): void {
  if (key) {
    memoryCache.delete(key);
  } else {
    memoryCache.clear();
  }
}
