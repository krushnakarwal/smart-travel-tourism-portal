import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { destinationsData, packagesData, tourPackagesData } from '../data/travelData';
import { loadFavoriteIds, toggleFavoriteId } from '../utils/favoritesStorage';
import DestinationCard from '../components/DestinationCard';

const CATEGORY_ITEMS = [
  { name: 'Beach', icon: '🏖️', desc: 'Sunlit shores & coastal escapes' },
  { name: 'Mountains', icon: '🏔️', desc: 'Snow peaks, valleys & hill retreats' },
  { name: 'Heritage', icon: '🏰', desc: 'Royal forts, palaces & culture' },
  { name: 'Nature', icon: '🌿', desc: 'Backwaters, forests & scenic trails' },
  { name: 'Adventure', icon: '🚣', desc: 'Rafting, treks & thrill experiences' }
];

function Home() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [favoriteIds, setFavoriteIds] = useState(() => loadFavoriteIds());

  const allDestinations = useMemo(
    () => (Array.isArray(destinationsData) ? destinationsData : []),
    []
  );

  const allPackages = useMemo(() => {
    const raw = Array.isArray(packagesData)
      ? packagesData
      : Array.isArray(tourPackagesData)
      ? tourPackagesData
      : [];
    return raw;
  }, []);

  const featuredDestinations = useMemo(
    () => allDestinations.slice(0, 3),
    [allDestinations]
  );

  const popularPackages = useMemo(
    () => allPackages.slice(0, 3),
    [allPackages]
  );

  const avgRating = useMemo(() => {
    const rated = allDestinations.filter((d) => typeof d.rating === 'number');
    if (rated.length === 0) return '4.8';
    const sum = rated.reduce((acc, item) => acc + item.rating, 0);
    return (sum / rated.length).toFixed(1);
  }, [allDestinations]);

  const handleToggleFavorite = (id) => {
    setFavoriteIds((prev) => toggleFavoriteId(prev, id));
  };

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/destinations?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/destinations');
    }
  };

  return (
    <div className="home-dashboard">
      {/* 1. HERO SECTION */}
      <header className="hero">
        <span className="hero-badge">Smart Travel &amp; Tourism Portal</span>
        <h1>Discover Unforgettable Journeys Across Incredible India</h1>
        <p>
          Explore handpicked destinations, compare curated tour packages, save your
          favorite getaways, and plan your next trip in minutes.
        </p>

        <form className="hero-search" onSubmit={handleHeroSearch}>
          <input
            type="text"
            placeholder="Search destination, city, or region (e.g., Goa, Manali)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search destinations"
          />
          <button type="submit">Search</button>
        </form>

        <div className="hero-quick-nav">
          <Link to="/destinations" className="hero-pill-btn primary">
            Explore Destinations
          </Link>
          <Link to="/packages" className="hero-pill-btn secondary">
            View Tour Packages
          </Link>
          <Link to="/favorites" className="hero-pill-btn outline">
            Saved Favorites ({favoriteIds.length})
          </Link>
        </div>
      </header>

      {/* 2. FRONTEND SUMMARY DASHBOARD CARDS */}
      <section className="section dashboard-summary-section">
        <div className="summary-grid">
          <div className="summary-card">
            <span className="summary-icon">🗺️</span>
            <div>
              <h3>{allDestinations.length}</h3>
              <p>Total Destinations</p>
            </div>
            <Link to="/destinations" className="summary-link">
              Browse →
            </Link>
          </div>

          <div className="summary-card">
            <span className="summary-icon">🎒</span>
            <div>
              <h3>{allPackages.length}</h3>
              <p>Available Packages</p>
            </div>
            <Link to="/packages" className="summary-link">
              Packages →
            </Link>
          </div>

          <div className="summary-card">
            <span className="summary-icon">❤️</span>
            <div>
              <h3>{favoriteIds.length}</h3>
              <p>Saved Favorites</p>
            </div>
            <Link to="/favorites" className="summary-link">
              Open Saved →
            </Link>
          </div>

          <div className="summary-card">
            <span className="summary-icon">⭐</span>
            <div>
              <h3>{avgRating}</h3>
              <p>Average Traveler Rating</p>
            </div>
            <Link to="/about" className="summary-link">
              About Us →
            </Link>
          </div>
        </div>
      </section>

      {/* 3. TRAVEL CATEGORIES */}
      <section className="section">
        <div className="section-header">
          <h2>
            Explore by <span>Travel Category</span>
          </h2>
          <p>Pick a vibe that matches your next getaway</p>
        </div>

        <div className="category-grid">
          {CATEGORY_ITEMS.map((cat) => (
            <Link
              key={cat.name}
              to={`/destinations?category=${encodeURIComponent(cat.name)}`}
              className="category-card"
            >
              <span className="category-emoji">{cat.icon}</span>
              <h3>{cat.name}</h3>
              <p>{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. FEATURED DESTINATIONS */}
      <section className="section">
        <div className="section-header">
          <h2>
            Featured <span>Destinations</span>
          </h2>
          <p>Top-rated spots ready for your next travel plan</p>
        </div>

        <div className="card-grid">
          {featuredDestinations.map((place) => (
            <DestinationCard
              key={place.id}
              place={place}
              isFavorite={favoriteIds.includes(place.id)}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>

        <div className="section-cta-center">
          <Link to="/destinations" className="secondary-link-btn">
            See All {allDestinations.length} Destinations →
          </Link>
        </div>
      </section>

      {/* 5. POPULAR TOUR PACKAGES */}
      <section className="section">
        <div className="section-header">
          <h2>
            Popular <span>Tour Packages</span>
          </h2>
          <p>All-in-one itineraries designed for comfort and value</p>
        </div>

        <div className="packages-grid">
          {popularPackages.map((pkg, index) => (
            <article key={pkg.id ?? index} className="package-card">
              <div className="package-card-top">
                {pkg.badge && <span className="package-badge">{pkg.badge}</span>}
                {pkg.rating && <span className="package-rating">⭐ {pkg.rating}</span>}
              </div>

              <h3>{pkg.title || pkg.name}</h3>
              {pkg.destination && (
                <p className="package-destination">📍 {pkg.destination}</p>
              )}
              {(pkg.duration || pkg.days) && (
                <p className="package-duration">
                  ⏱️ {pkg.duration || `${pkg.days} Days`}
                </p>
              )}

              <div className="package-price">
                {typeof pkg.price === 'number'
                  ? `₹${pkg.price.toLocaleString('en-IN')}`
                  : pkg.price}
              </div>

              {Array.isArray(pkg.highlights) && pkg.highlights.length > 0 && (
                <ul className="package-highlights">
                  {pkg.highlights.slice(0, 3).map((item, idx) => (
                    <li key={idx}>✓ {item}</li>
                  ))}
                </ul>
              )}

              <div className="package-card-actions">
                <Link to="/packages" className="package-details-btn home-pkg-link">
                  Explore Package →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. PROMOTIONAL BANNER */}
      <section className="section">
        <div className="promo-banner">
          <div className="promo-content">
            <span className="promo-tag">Custom Trip Assistance</span>
            <h2>Planning a Family Trip, Group Tour, or Weekend Getaway?</h2>
            <p>
              Share your travel dates, budget, and preferred destination to get a
              tailored itinerary suggestion.
            </p>
          </div>
          <div className="promo-actions">
            <Link to="/contact" className="explore-btn promo-btn">
              Plan Your Trip →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;