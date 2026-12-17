import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h3>WanderVibe</h3>
          <p>Your smart travel companion. Discover colorful destinations, curated tour packages, and unforgettable journeys.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/destinations">Explore Destinations</Link></li>
            <li><Link to="/packages">Tour Packages</Link></li>
            <li><Link to="/favorites">My Wishlist</Link></li>
          </ul>
        </div>
        <div>
          <h4>Support & Contact</h4>
          <ul>
            <li>Email: hello@wandervibe.in</li>
            <li>Phone: +91 98765 43210</li>
            <li>Location: Pune, Maharashtra</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 WanderVibe Smart Travel & Tourism Portal. Built with React.</p>
      </div>
    </footer>
  );
}

export default Footer;