import { useMemo, useState } from 'react';
import { packagesData } from '../data/travelData';
import PackageCard from '../components/PackageCard';

function getPriceValue(pkg) {
  if (typeof pkg.numericPrice === 'number') return pkg.numericPrice;
  if (typeof pkg.priceValue === 'number') return pkg.priceValue;
  return Number(String(pkg.price || '').replace(/[^0-9]/g, '')) || 0;
}

function getDaysValue(pkg) {
  const text = String(pkg.duration || pkg.days || '');
  const match = text.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

function getDestinationLabel(pkg) {
  if (pkg.destination || pkg.location) return pkg.destination || pkg.location;
  const titleLower = String(pkg.title || pkg.name || '').toLowerCase();
  if (titleLower.includes('himalayan')) return 'Manali & Himachal Pradesh';
  if (titleLower.includes('coastal')) return 'North & South Goa';
  if (titleLower.includes('royal')) return 'Jaipur, Udaipur & Jodhpur';
  return 'India';
}

function Packages() {
  const [maxPrice, setMaxPrice] = useState('All');
  const [durationFilter, setDurationFilter] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedPackage, setSelectedPackage] = useState(null);

  const handleReset = () => {
    setMaxPrice('All');
    setDurationFilter('All');
    setSortBy('featured');
  };

  const filteredAndSortedPackages = useMemo(() => {
    const source = Array.isArray(packagesData) ? packagesData : [];

    const filtered = source.filter((pkg) => {
      const price = getPriceValue(pkg);
      const matchesPrice = maxPrice === 'All' || price <= Number(maxPrice);

      const days = getDaysValue(pkg);
      const matchesDuration =
        durationFilter === 'All' ||
        (durationFilter === 'short' && days > 0 && days <= 3) ||
        (durationFilter === 'medium' && days >= 4 && days <= 5) ||
        (durationFilter === 'long' && days >= 6);

      return matchesPrice && matchesDuration;
    });

    const result = [...filtered];
    if (sortBy === 'price-asc') {
      result.sort((a, b) => getPriceValue(a) - getPriceValue(b));
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => getPriceValue(b) - getPriceValue(a));
    }

    return result;
  }, [maxPrice, durationFilter, sortBy]);

  const isFiltered =
    maxPrice !== 'All' || durationFilter !== 'All' || sortBy !== 'featured';

  return (
    <section className="section">
      <div className="section-header">
        <h2>
          Curated <span>Tour Packages</span>
        </h2>
        <p>Filter by price or trip duration, sort by price, and view full package details</p>
      </div>

      {/* Filter & Sort Controls */}
      <div className="filter-panel">
        <div className="filter-group">
          <label htmlFor="pkg-max-price">💰 Max Price</label>
          <select
            id="pkg-max-price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          >
            <option value="All">Any Price</option>
            <option value="12000">Under ₹12,000</option>
            <option value="16000">Under ₹16,000</option>
            <option value="20000">Under ₹20,000</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="pkg-duration">⏱️ Trip Duration</label>
          <select
            id="pkg-duration"
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value)}
          >
            <option value="All">All Durations</option>
            <option value="short">Short (1–3 Days)</option>
            <option value="medium">Medium (4–5 Days)</option>
            <option value="long">Extended (6+ Days)</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="pkg-sort">↕️ Sort by Price</label>
          <select
            id="pkg-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="featured">Featured Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Results Summary & Reset */}
      <div className="results-bar">
        <span>
          Showing <strong>{filteredAndSortedPackages.length}</strong> of{' '}
          {Array.isArray(packagesData) ? packagesData.length : 0} packages
        </span>
        {isFiltered && (
          <button type="button" className="reset-btn" onClick={handleReset}>
            ✖ Reset
          </button>
        )}
      </div>

      {/* Conditional Rendering: Package List vs Empty State */}
      {filteredAndSortedPackages.length > 0 ? (
        <div className="packages-grid">
          {filteredAndSortedPackages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              onSelectPackage={setSelectedPackage}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state-box">
          <h3>No Tour Packages Match Your Filters</h3>
          <p>Try adjusting the price limit, duration filter, or reset all filters.</p>
          <button type="button" className="explore-btn" onClick={handleReset}>
            Reset All Filters
          </button>
        </div>
      )}

      {/* Package Details View (Modal) */}
      {selectedPackage && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedPackage(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setSelectedPackage(null)}
              aria-label="Close package details"
            >
              ✕
            </button>

            {selectedPackage.badge && (
              <span className="package-badge">{selectedPackage.badge}</span>
            )}
            <h3>{selectedPackage.name || selectedPackage.title}</h3>
            <p className="package-destination">📍 {getDestinationLabel(selectedPackage)}</p>
            <p className="package-duration">
              ⏱️ {selectedPackage.duration || selectedPackage.days || 'Flexible Duration'}
            </p>
            <div className="package-price">{selectedPackage.price}</div>

            {selectedPackage.description && (
              <p className="modal-desc">{selectedPackage.description}</p>
            )}

            {Array.isArray(selectedPackage.highlights) &&
              selectedPackage.highlights.length > 0 && (
                <div className="modal-highlights">
                  <h4>Package Highlights</h4>
                  <ul>
                    {selectedPackage.highlights.map((item, idx) => (
                      <li key={idx}>✓ {item}</li>
                    ))}
                  </ul>
                </div>
              )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Packages;