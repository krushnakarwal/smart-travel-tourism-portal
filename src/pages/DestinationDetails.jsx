import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { destinationsData } from '../data/travelData';

function DestinationDetails() {
  // 1. Read dynamic :id parameter from the URL
  const { id } = useParams();

  // 2. Find destination matching numeric ID
  const destination = destinationsData.find((item) => item.id === Number(id));

  // Sync saved wishlist state with localStorage
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('travelFavorites');
    return saved ? JSON.parse(saved) : [];
  });

  // 3. Conditional Rendering: Handle invalid destination IDs gracefully
  if (!destination) {
    return (
      <section className="section">
        <div className="empty-state-box">
          <div className="not-found-code" style={{ fontSize: '3rem' }}>404</div>
          <h3>Invalid Destination ID ("{id}")</h3>
          <p>
            Sorry, we couldn&apos;t find any travel destination with that ID. Please choose a valid destination from our catalog.
          </p>
          <Link to="/destinations" className="secondary-link-btn">
            ← Browse All Destinations
          </Link>
        </div>
      </section>
    );
  }

  const isFavorite = favorites.includes(destination.id);

  const handleToggleFavorite = () => {
    const updated = isFavorite
      ? favorites.filter((favId) => favId !== destination.id)
      : [...favorites, destination.id];

    setFavorites(updated);
    localStorage.setItem('travelFavorites', JSON.stringify(updated));
  };

  return (
    <section className="section">
      {/* Breadcrumb Back Link */}
      <div style={{ marginBottom: '1.5rem' }}>
        <Link to="/destinations" className="back-link">
          ← Back to All Destinations
        </Link>
      </div>

      {/* Main Hero Overview Card */}
      <div className="details-card">
        <div className="details-img-box">
          <img src={destination.image} alt={destination.name} />
          <span className="category-tag">{destination.category}</span>
        </div>

        <div className="details-info-box">
          <div className="details-meta-top">
            <span className="region-pill">🧭 {destination.region} India</span>
            <span className="rating">⭐ {destination.rating} / 5.0</span>
          </div>

          <h2>{destination.name}</h2>
          <p className="card-location">📍 {destination.location}</p>
          <p className="details-desc">{destination.description}</p>

          {/* Key Highlights: Best Time & Estimated Budget */}
          <div className="details-highlights">
            <div>
              <small>🗓️ Best Time to Visit</small>
              <strong>{destination.bestTime}</strong>
            </div>
            <div>
              <small>💰 Estimated Budget</small>
              <strong className="price" style={{ fontSize: '1.05rem' }}>
                {destination.estimatedBudget}
              </strong>
            </div>
          </div>

          <div className="details-actions">
            <Link
              to="/inquiry"
              className="submit-inquiry-btn"
              style={{ textDecoration: 'none', textAlign: 'center', flex: 1 }}
            >
              ✈️ Plan &amp; Book This Trip
            </Link>

            <button
              type="button"
              className="fav-outline-btn"
              onClick={handleToggleFavorite}
            >
              {isFavorite ? '❤️ Saved to Wishlist' : '🤍 Save Destination'}
            </button>
          </div>
        </div>
      </div>

      {/* Detailed Sections: Top Attractions & Travel Information */}
      <div className="details-extra-grid">
        {/* Card 1: Top Attractions */}
        <div className="info-panel">
          <h3>✨ Top Attractions &amp; Experiences</h3>
          <ul className="attractions-list">
            {destination.attractions.map((spot, index) => (
              <li key={index}>
                <span className="spot-badge">{index + 1}</span>
                <span>{spot}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Card 2: Practical Travel Information */}
        <div className="info-panel">
          <h3>🧳 Travel &amp; Connectivity Info</h3>
          <div className="travel-info-items">
            <div className="travel-info-row">
              <strong>🚆 Nearest Airport / Station:</strong>
              <p>{destination.travelInfo.nearestHub}</p>
            </div>
            <div className="travel-info-row">
              <strong>🚕 Local Transport:</strong>
              <p>{destination.travelInfo.localTransport}</p>
            </div>
            <div className="travel-info-row">
              <strong>👥 Ideal For:</strong>
              <p>{destination.travelInfo.idealFor}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DestinationDetails;