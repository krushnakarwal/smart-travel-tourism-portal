import { Link } from 'react-router-dom';

function About() {
  return (
    <section className="section">
      <div className="section-header">
        <h2>About <span>WanderVibe</span></h2>
        <p>Making trip discovery, comparison, and planning simple, colorful, and stress-free</p>
      </div>

      <div className="info-card">
        <h3>Our Mission</h3>
        <p>
          WanderVibe helps travelers explore top Indian destinations across mountains, beaches, heritage
          cities, and nature trails with transparent pricing and instant wishlist saving.
        </p>

        <div className="features-grid" style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
          <div className="feature-box one">
            <h3>50+</h3>
            <p>Handpicked Routes</p>
          </div>
          <div className="feature-box two">
            <h3>100%</h3>
            <p>Transparent Pricing</p>
          </div>
          <div className="feature-box three">
            <h3>24/7</h3>
            <p>Travel Assistance</p>
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <Link to="/destinations" className="secondary-link-btn">
            Start Exploring Destinations →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default About;