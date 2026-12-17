import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { destinationsData } from '../data/travelData';
import {
  loadFavoriteIds,
  removeFavoriteId,
  saveFavoriteIds
} from '../utils/favoritesStorage';
import DestinationCard from '../components/DestinationCard';

function Favorites() {
  const [favoriteIds, setFavoriteIds] = useState(() => loadFavoriteIds());

  const savedDestinations = useMemo(() => {
    const list = Array.isArray(destinationsData) ? destinationsData : [];
    return list.filter((place) => favoriteIds.includes(place.id));
  }, [favoriteIds]);

  const handleRemove = (id) => {
    setFavoriteIds((prev) => removeFavoriteId(prev, id));
  };

  const handleClearAll = () => {
    saveFavoriteIds([]);
    setFavoriteIds([]);
  };

  return (
    <section className="section">
      <div className="section-header">
        <h2>
          Your Saved <span>Destinations</span>
        </h2>
        <p>Destinations saved in your browser persist across page refreshes</p>
      </div>

      {savedDestinations.length > 0 ? (
        <>
          <div className="results-bar">
            <span>
              <strong>{savedDestinations.length}</strong> saved{' '}
              {savedDestinations.length === 1 ? 'destination' : 'destinations'}
            </span>
            <button
              type="button"
              className="reset-btn"
              onClick={handleClearAll}
            >
              Clear All
            </button>
          </div>

          <div className="card-grid">
            {savedDestinations.map((place) => (
              <div key={place.id} className="fav-item-wrap">
                <DestinationCard
                  place={place}
                  isFavorite={true}
                  onToggleFavorite={handleRemove}
                />
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="empty-state-box">
          <h3>No Saved Destinations Yet</h3>
          <p>
            Click &ldquo;+ Add to Favorites&rdquo; on any destination card to build your personal travel wishlist.
          </p>
          <Link to="/destinations" className="explore-btn">
            Explore Destinations
          </Link>
        </div>
      )}
    </section>
  );
}

export default Favorites;