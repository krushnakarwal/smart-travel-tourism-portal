import DestinationCard from './DestinationCard';

// DestinationList composes multiple DestinationCard items using JavaScript .map()
function DestinationList({ destinations, favorites, onToggleFavorite, emptyMessage }) {
  if (!destinations || destinations.length === 0) {
    return (
      <p style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '2rem', color: '#64748b' }}>
        {emptyMessage || 'No destinations found.'}
      </p>
    );
  }

  return (
    <div className="card-grid">
      {destinations.map((place, index) => (
        <DestinationCard
          key={place.id ?? index}
          place={place}
          destination={place}
          isFavorite={Array.isArray(favorites) && favorites.includes(place.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default DestinationList;