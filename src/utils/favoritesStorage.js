export const FAVORITES_STORAGE_KEY = 'travelFavorites';

export function loadFavoriteIds() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveFavoriteIds(ids) {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Safe fallback when localStorage is unavailable
  }
}

export function toggleFavoriteId(currentIds, id) {
  const safeList = Array.isArray(currentIds) ? currentIds : [];
  const exists = safeList.includes(id);
  const updated = exists
    ? safeList.filter((favId) => favId !== id)
    : [...safeList, id];
  saveFavoriteIds(updated);
  return updated;
}

export function removeFavoriteId(currentIds, id) {
  const safeList = Array.isArray(currentIds) ? currentIds : [];
  const updated = safeList.filter((favId) => favId !== id);
  saveFavoriteIds(updated);
  return updated;
}