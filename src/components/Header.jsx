import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Menu, X } from 'lucide-react';

function Header() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        <Compass size={28} color="#dd2476" />
        <span>WanderVibe</span>
      </Link>

      <button
        type="button"
        className="menu-toggle-btn"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav className={`mobile-nav ${menuOpen ? 'mobile-open' : ''}`}>
        <ul className={`nav-links ${menuOpen ? 'mobile-open' : ''}`}>
          <li>
            <Link
              to="/"
              className={location.pathname === '/' ? 'active' : ''}
              onClick={closeMenu}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/destinations"
              className={location.pathname.startsWith('/destinations') ? 'active' : ''}
              onClick={closeMenu}
            >
              Destinations
            </Link>
          </li>
          <li>
            <Link
              to="/packages"
              className={location.pathname === '/packages' ? 'active' : ''}
              onClick={closeMenu}
            >
              Packages
            </Link>
          </li>
          <li>
            <Link
              to="/favorites"
              className={location.pathname === '/favorites' ? 'active' : ''}
              onClick={closeMenu}
            >
              Saved ❤️
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className={location.pathname === '/about' ? 'active' : ''}
              onClick={closeMenu}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={location.pathname === '/contact' ? 'active' : ''}
              onClick={closeMenu}
            >
              Contact
            </Link>
          </li>
          <li>
            <Link to="/inquiry" className="nav-btn" onClick={closeMenu}>
              Plan Trip
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;