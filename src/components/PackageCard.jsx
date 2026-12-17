function PackageCard({ pkg, onSelectPackage }) {
  if (!pkg) return null;

  const title = pkg.name || pkg.title || 'Tour Package';
  const duration = pkg.duration || pkg.days || 'Flexible Duration';
  const destination =
    pkg.destination ||
    pkg.location ||
    (String(pkg.title || '').toLowerCase().includes('himalayan')
      ? 'Manali & Himachal Pradesh'
      : String(pkg.title || '').toLowerCase().includes('coastal')
        ? 'North & South Goa'
        : String(pkg.title || '').toLowerCase().includes('royal')
          ? 'Jaipur, Udaipur & Jodhpur'
          : 'India');

  const highlights = Array.isArray(pkg.highlights) ? pkg.highlights : [];

  return (
    <article className="package-card">
      <div className="package-card-top">
        {pkg.badge && <span className="package-badge">{pkg.badge}</span>}
        {pkg.rating && <span className="package-rating">⭐ {pkg.rating}</span>}
      </div>

      <h3>{title}</h3>
      <p className="package-destination">📍 {destination}</p>
      <p className="package-duration">⏱️ {duration}</p>
      <div className="package-price">{pkg.price}</div>

      {highlights.length > 0 && (
        <ul className="package-highlights">
          {highlights.map((item, idx) => (
            <li key={idx}>✓ {item}</li>
          ))}
        </ul>
      )}

      <div className="package-card-actions">
        <button
          type="button"
          className="package-details-btn"
          onClick={() => onSelectPackage && onSelectPackage(pkg)}
        >
          View Details
        </button>
      </div>
    </article>
  );
}

export default PackageCard;