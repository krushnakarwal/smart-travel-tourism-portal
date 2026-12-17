import { useState } from 'react';
import { destinationsData } from '../data/travelData';
import DestinationList from '../components/DestinationList';

// Safely read numeric price whether data uses numericPrice, priceValue, or formatted price string
function getNumericPrice(place) {
  if (typeof place.numericPrice === 'number') return place.numericPrice;
  if (typeof place.priceValue === 'number') return place.priceValue;
  return Number(String(place.price || '').replace(/[^0-9]/g, '')) || 0;
}

function Destinations() {
  // 1. State variables for Search, Category, Region, and Budget filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [maxBudget, setMaxBudget] = useState('All');

  // Favorites state synced with localStorage
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('travelFavorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Event handler to toggle favorite heart icon
  const handleToggleFavorite = (id) => {
    const updated = favorites.includes(id)
      ? favorites.filter((favId) => favId !== id)
      : [...favorites, id];
    setFavorites(updated);
    localStorage.setItem('travelFavorites', JSON.stringify(updated));
  };

  // Event handler to reset all filters back to default
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedRegion('All');
    setMaxBudget('All');
  };

  // 2. Combined filtering logic (Search + Category + Region + Budget)
  const filteredDestinations = destinationsData.filter((place) => {
    const query = searchQuery.trim().toLowerCase();
    const numericQuery = query.replace(/[^0-9]/g, '');
    const placePrice = getNumericPrice(place);

    // Match name, location, region, category, price, or attractions
    const matchesSearch =
      query === '' ||
      place.name.toLowerCase().includes(query) ||
      place.location.toLowerCase().includes(query) ||
      place.region.toLowerCase().includes(query) ||
      (place.category && place.category.toLowerCase().includes(query)) ||
      String(place.price || '').toLowerCase().includes(query) ||
      (numericQuery !== '' && String(placePrice).includes(numericQuery)) ||
      (place.attractions &&
        place.attractions.some((spot) => spot.toLowerCase().includes(query)));

    // Match category (case-insensitive & handles "Beach" vs "Beaches")
    const placeCategory = (place.category || '').toLowerCase();
    const targetCategory = selectedCategory.toLowerCase();
    const matchesCategory =
      selectedCategory === 'All' ||
      placeCategory === targetCategory ||
      placeCategory.includes(targetCategory) ||
      targetCategory.includes(placeCategory);

    // Match region (handles both "North" and "North India")
    const placeRegion = (place.region || '').toLowerCase();
    const targetRegion = selectedRegion.toLowerCase();
    const matchesRegion =
      selectedRegion === 'All' ||
      placeRegion === targetRegion ||
      placeRegion.includes(targetRegion) ||
      targetRegion.includes(placeRegion);

    // Match budget (convert maxBudget string to number when not 'All')
    const matchesBudget =
      maxBudget === 'All' || placePrice <= Number(maxBudget);

    // Return true only when ALL conditions match
    return matchesSearch && matchesCategory && matchesRegion && matchesBudget;
  });

  // Check if any filter is currently active
  const isFilterActive =
    searchQuery !== '' ||
    selectedCategory !== 'All' ||
    selectedRegion !== 'All' ||
    maxBudget !== 'All';

  return (
    <section className="section">
      <div className="section-header">
        <h2>Find Your Perfect <span>Destination</span></h2>
        <p>Search by city or name, and combine category, region, and budget filters</p>
      </div>

      {/* 3. SEARCH & FILTER CONTROL PANEL */}
      <div className="filter-panel">
        {/* Search by Name or Location */}
        <div className="filter-group search-group">
          <label htmlFor="dest-search">🔍 Search Name / Location</label>
          <input
            id="dest-search"
            type="text"
            placeholder="e.g., Goa, Manali, Rajasthan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Category Filter Dropdown */}
        <div className="filter-group">
          <label htmlFor="category-select">🏞️ Category</label>
          <select
            id="category-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Mountains">Mountains</option>
            <option value="Beach">Beach</option>
            <option value="Heritage">Heritage</option>
            <option value="Nature">Nature</option>
            <option value="Adventure">Adventure</option>
          </select>
        </div>

        {/* Region Filter Dropdown */}
        <div className="filter-group">
          <label htmlFor="region-select">🧭 Region</label>
          <select
            id="region-select"
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
          >
            <option value="All">All Regions</option>
            <option value="North India">North India</option>
            <option value="West India">West India</option>
            <option value="South India">South India</option>
            <option value="East India">East India</option>
          </select>
        </div>

        {/* Budget Filter Dropdown */}
        <div className="filter-group">
          <label htmlFor="budget-select">💰 Max Budget</label>
          <select
            id="budget-select"
            value={maxBudget}
            onChange={(e) => setMaxBudget(e.target.value)}
          >
            <option value="All">Any Budget</option>
            <option value="9000">Under ₹9,000</option>
            <option value="11000">Under ₹11,000</option>
            <option value="13000">Under ₹13,000</option>
            <option value="16000">Under ₹16,000</option>
          </select>
        </div>
      </div>

      {/* Results Count & Quick Reset Bar */}
      <div className="results-bar">
        <span>
          Showing <strong>{filteredDestinations.length}</strong> of {destinationsData.length} destinations
        </span>
        {isFilterActive && (
          <button type="button" className="reset-btn" onClick={handleResetFilters}>
            ✖ Clear All Filters
          </button>
        )}
      </div>

      {/* 4. CONDITIONAL RENDERING: Show cards if found, else show custom empty state */}
      {filteredDestinations.length > 0 ? (
        <DestinationList
          destinations={filteredDestinations}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />
      ) : (
        <div className="empty-state-box">
          <h3>😕 No Destinations Match Your Filters</h3>
          <p>
            Try increasing your budget limit, switching the region, or clearing your search term.
          </p>
          <button type="button" className="explore-btn" onClick={handleResetFilters}>
            Reset All Filters
          </button>
        </div>
      )}
    </section>
  );
}

export default Destinations;