import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import './Navbar.css';

const navLinks = [
  { label: 'Home',     path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Pricing',  path: '/pricing' },
  { label: 'Book Now', path: '/book' },
  { label: 'Contact',  path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isAnimating = useRef(false);
  const location    = useLocation();
  const mobileMenuRef = useRef(null);
  const overlayRef    = useRef(null);

  // Scroll detection
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close menu on route change
  useEffect(() => {
    if (menuOpen) closeMenu();
  }, [location.pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Initialise the panel as fully hidden (off-screen, invisible) on first mount
  useEffect(() => {
    const menu    = mobileMenuRef.current;
    const overlay = overlayRef.current;
    if (menu)    gsap.set(menu,    { x: '100%', opacity: 0, visibility: 'hidden' });
    if (overlay) gsap.set(overlay, { opacity: 0, visibility: 'hidden', pointerEvents: 'none' });
  }, []);

  function openMenu() {
    if (isAnimating.current) return;
    isAnimating.current = true;
    setMenuOpen(true);

    const menu    = mobileMenuRef.current;
    const overlay = overlayRef.current;

    // Make elements visible before animating in
    gsap.set(overlay, { visibility: 'visible', pointerEvents: 'auto' });
    gsap.set(menu,    { visibility: 'visible' });

    gsap.fromTo(overlay,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, onComplete: () => { isAnimating.current = false; } }
    );
    gsap.fromTo(menu,
      { x: '100%', opacity: 0 },
      { x: '0%', opacity: 1, duration: 0.45, ease: 'power3.out' }
    );
    const links = menu.querySelectorAll('.mobile-nav-link');
    gsap.fromTo(links,
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.4, stagger: 0.07, delay: 0.25, ease: 'power2.out' }
    );
  }

  function closeMenu() {
    if (isAnimating.current) return;
    isAnimating.current = true;

    const menu    = mobileMenuRef.current;
    const overlay = overlayRef.current;

    gsap.to(overlay, { opacity: 0, duration: 0.25 });
    gsap.to(menu, {
      x: '100%',
      opacity: 0,
      duration: 0.35,
      ease: 'power3.in',
      onComplete: () => {
        // Hide from accessibility / pointer events after animation
        gsap.set(overlay, { visibility: 'hidden', pointerEvents: 'none' });
        gsap.set(menu,    { visibility: 'hidden' });
        setMenuOpen(false);
        isAnimating.current = false;
      },
    });
  }

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="banner">
        <div className="container navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo" aria-label="Velvet Glow Salon & Spa Home">
            <span className="navbar__logo-icon">✦</span>
            <span className="navbar__logo-text">Velvet Glow</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="navbar__nav" aria-label="Main navigation">
            {navLinks.map(({ label, path }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link to="/book" className="btn btn-primary navbar__cta">
            Book Now
          </Link>

          {/* Hamburger */}
          <button
            className={`navbar__hamburger ${menuOpen ? 'is-open' : ''}`}
            onClick={menuOpen ? closeMenu : openMenu}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Overlay — always in DOM, GSAP controls visibility */}
      <div
        ref={overlayRef}
        className="mobile-overlay"
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Mobile Menu Panel — always in DOM, GSAP controls position/visibility */}
      <div
        ref={mobileMenuRef}
        className="mobile-menu"
        aria-hidden={!menuOpen}
        role="dialog"
        aria-label="Mobile navigation"
      >
        <div className="mobile-menu__header">
          <span className="navbar__logo">
            <span className="navbar__logo-icon">✦</span>
            <span className="navbar__logo-text">Velvet Glow</span>
          </span>
          <button className="mobile-menu__close" onClick={closeMenu} aria-label="Close menu">
            ✕
          </button>
        </div>

        <nav className="mobile-menu__nav">
          {navLinks.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `mobile-nav-link ${isActive ? 'mobile-nav-link--active' : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mobile-menu__footer">
          <Link to="/book" className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>
            Book Appointment
          </Link>
          <p className="mobile-menu__tagline">Beauty, Relaxation &amp; Confidence</p>
        </div>
      </div>
    </>
  );
}
