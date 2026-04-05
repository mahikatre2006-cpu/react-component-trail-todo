import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = ['PROJECTS', 'BLOG', 'ABOUT', 'RESUME'];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="nav" role="navigation" aria-label="Main navigation">
        {/* Logo */}
        <a href="#" className="nav-logo" id="nav-logo">
          Code<span>Nest</span>
          <span className="nav-logo-dot" aria-hidden="true" />
        </a>

        {/* Desktop Links */}
        <ul className="nav-links" id="desktop-nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a href="#" onClick={(e) => e.preventDefault()}>
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className="nav-hamburger"
          id="nav-hamburger-btn"
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={22} />
        </button>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`mobile-overlay${mobileOpen ? '' : ' hidden'}`}
        id="mobile-nav-overlay"
        aria-hidden={!mobileOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <button
          className="mobile-overlay-close"
          id="mobile-nav-close-btn"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        >
          <X size={28} />
        </button>

        <ul className="mobile-nav-links" id="mobile-nav-links">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
