import rawDestinations from './destinations.json';
import rawPackages from './packages.json';

// Helper: extract numeric price safely for filtering/sorting
export function getDestinationPrice(destination) {
  if (typeof destination.numericPrice === 'number') {
    return destination.numericPrice;
  }
  const digitsOnly = String(destination.price || '').replace(/[^0-9]/g, '');
  return Number(digitsOnly) || 0;
}

// Normalized destinations array loaded from destinations.json
export const destinationsData = Array.isArray(rawDestinations)
  ? rawDestinations.map((item, index) => ({
      ...item,
      id: item.id ?? index + 1,
      numericPrice: getDestinationPrice(item),
      attractions: Array.isArray(item.attractions) ? item.attractions : [],
      travelInfo: item.travelInfo || {
        nearestHub: 'Nearest Airport / Railway Station available',
        localTransport: 'Cabs and local transit available',
        idealFor: 'All types of travelers'
      }
    }))
  : [];

// Normalized tour packages array loaded from packages.json
export const tourPackagesData = Array.isArray(rawPackages)
  ? rawPackages.map((pkg, index) => ({
      ...pkg,
      id: pkg.id ?? index + 101,
      highlights: Array.isArray(pkg.highlights) ? pkg.highlights : []
    }))
  : [];
  // Alias so both packagesData and tourPackagesData work seamlessly
export const packagesData = tourPackagesData;