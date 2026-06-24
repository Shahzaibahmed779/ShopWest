import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const mainLinks = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Cart', to: '/cart' },
  { label: 'Admin', to: '/admin' },
];

function MenuIcon({ open }) {
  return open ? (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M6 6 18 18M18 6 6 18" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <NavLink className="brand" to="/" onClick={closeMenu}>
          Shop West
        </NavLink>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <MenuIcon open={menuOpen} />
        </button>

        <div className={`nav-panel${menuOpen ? ' is-open' : ''}`} id="primary-navigation">
          <div className="nav-links">
            {mainLinks.map((link) => (
              <NavLink
                className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
                end={link.to === '/'}
                key={link.to}
                onClick={closeMenu}
                to={link.to}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="nav-actions">
            <NavLink className="button button-outline button-small" to="/login" onClick={closeMenu}>
              Login
            </NavLink>
            <NavLink className="button button-primary button-small" to="/register" onClick={closeMenu}>
              Register
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
}

