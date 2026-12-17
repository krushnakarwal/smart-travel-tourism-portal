import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="section">
      <div className="not-found-box">
        <div className="not-found-code">404</div>
        <h2>Oops! Page Not Found</h2>
        <p>
          Looks like you took an uncharted route. The page you are looking for does not exist or was moved.
        </p>
        <Link to="/" className="secondary-link-btn">
          🏠 Back to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;