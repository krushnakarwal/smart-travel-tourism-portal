import { destinationsData, packagesData } from '../data/travelData';
import { FAVORITE_IDS_STORAGE_KEY, getFavoriteDestinationIds } from './favoritesStorage';

export function runPortalHealthCheck() {
  const issues = [];

  if (!Array.isArray(destinationsData) || destinationsData.length === 0) {
    issues.push('destinationsData is empty or not an array.');
  } else {
    destinationsData.forEach((d, idx) => {
      if (!d?.id || !d?.name || !d?.location || !d?.price) {
        issues.push(`Destination at index ${idx} is missing id, name, location, or price.`);
      }
    });
  }

  if (!Array.isArray(packagesData) || packagesData.length === 0) {
    issues.push('packagesData is empty or not an array.');
  } else {
    packagesData.forEach((p, idx) => {
      if (!p?.id || !p?.title || !p?.destination || !p?.price) {
        issues.push(`Package at index ${idx} is missing id, title, destination, or price.`);
      }
    });
  }

  const favoriteIds = getFavoriteDestinationIds();
  const validDestIds = new Set(destinationsData.map((d) => String(d.id)));
  const orphanFavs = favoriteIds.filter((id) => !validDestIds.has(String(id)));
  if (orphanFavs.length > 0) {
    issues.push(`Found unknown favorite IDs in localStorage (${FAVORITE_IDS_STORAGE_KEY}): ${orphanFavs.join(', ')}`);
  }

  return {
    ok: issues.length === 0,
    totalDestinations: destinationsData.length,
    totalPackages: packagesData.length,
    savedFavoritesCount: favoriteIds.length,
    issues,
  };
}

if (typeof window !== 'undefined') {
  window.runWanderVibeChecks = runPortalHealthCheck;
}