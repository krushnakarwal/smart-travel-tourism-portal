import { Link } from 'react-router-dom';

function DestinationCard({ place, destination, isFavorite, onToggleFavorite }) {
  const item = place || destination;
  if (!item) return null;

  return (
    <article className="travel-card">
      <div className="card-img-wrapper">
        <img src={item.image} alt={item.name} />
        {item.category && <span className="category-tag">{item.category}</span>}
        <button
          type="button"
          className={`fav-btn ${isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite && onToggleFavorite(item.id)}
          aria-label={
            isFavorite
              ? `Remove ${item.name} from favorites`
              : `Add ${item.name} to favorites`
          }
          title={isFavorite ? 'Saved in Favorites' : 'Add to Favorites'}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>

      <div className="card-body">
        <div className="card-title-row">
          <h3>{item.name}</h3>
          {item.rating && <span className="rating">⭐ {item.rating}</span>}
        </div>

        {item.location && <p className="card-location">📍 {item.location}</p>}
        <p className="card-desc">{item.description}</p>

        <div className="card-footer">
          <div className="price">{item.price}</div>

          <div className="card-action-group">
            <button
              type="button"
              className={`fav-action-btn ${isFavorite ? 'saved' : ''}`}
              onClick={() => onToggleFavorite && onToggleFavorite(item.id)}
            >
              {isFavorite ? '♥ Saved' : '+ Add to Favorites'}
            </button>

            <Link to={`/destinations/${item.id}`} className="explore-btn">
              Details →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;