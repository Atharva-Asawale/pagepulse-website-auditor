const RECENT_SCANS_KEY = 'pagepulse_recent_scans';

/**
 * Retrieves the last 3 scanned URLs from LocalStorage.
 */
export function getRecentScans() {
  try {
    const data = localStorage.getItem(RECENT_SCANS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

/**
 * Saves a new scanned URL into LocalStorage, keeping strictly only the last 3 unique items.
 */
export function saveRecentScan(url) {
  if (!url || typeof url !== 'string') return [];
  try {
    const existing = getRecentScans();
    // Filter out duplicates
    const filtered = existing.filter((item) => item.toLowerCase() !== url.toLowerCase());
    // Prepend new scan
    const updated = [url, ...filtered].slice(0, 3);
    localStorage.setItem(RECENT_SCANS_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}
