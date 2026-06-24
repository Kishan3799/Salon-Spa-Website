import { Link } from 'react-router-dom';
import './Footer.css';

const quickLinks = [
  { label: 'Home',     path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Pricing',  path: '/pricing' },
  { label: 'Book Now', path: '/book' },
  { label: 'Contact',  path: '/contact' },
];

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com/velvetglowspa', icon: '📷' },
  { label: 'Facebook',  href: 'https://facebook.com/velvetglowsalonSpa', icon: '📘' },
  { label: 'TikTok',    href: 'https://tiktok.com/@velvetglowbeauty', icon: '🎵' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__top">
        <div className="container footer__grid">
          {/* Brand Column */}
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon">✦</span>
              <span className="footer__logo-text">Velvet Glow</span>
            </div>
            <p className="footer__tagline">Beauty, Relaxation &amp; Confidence</p>
            <p className="footer__desc">
              Your sanctuary for elevated beauty and profound relaxation in the heart of Los Angeles, California.
            </p>
            <div className="footer__social">
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-link"
                  aria-label={label}
                  title={label}
                >
                  <span>{icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h3 className="footer__col-title">Quick Links</h3>
            <ul className="footer__links">
              {quickLinks.map(({ label, path }) => (
                <li key={path}>
                  <Link to={path} className="footer__link">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div className="footer__col">
            <h3 className="footer__col-title">Hours</h3>
            <ul className="footer__hours">
              <li>
                <span>Mon – Sat</span>
                <span>10:00 AM – 8:00 PM</span>
              </li>
              <li>
                <span>Sunday</span>
                <span>11:00 AM – 6:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h3 className="footer__col-title">Contact</h3>
            <ul className="footer__contact-list">
              <li>
                <span className="footer__contact-icon">📍</span>
                <span>245 Sunset Avenue, Los Angeles, CA, USA</span>
              </li>
              <li>
                <span className="footer__contact-icon">📞</span>
                <a href="tel:+13235550184" className="footer__link">+1 (323) 555-0184</a>
              </li>
              <li>
                <span className="footer__contact-icon">✉️</span>
                <a href="mailto:hello@velvetglowspa.com" className="footer__link">hello@velvetglowspa.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>Velvet Glow Salon &amp; Spa. &copy; {year} Designed by <a href="https://craftkoder.com" target="_blank" rel="noopener noreferrer" className="footer__link">CraftKoder</a> All rights reserved.</p>
          <div className="footer__legal">
            <a href="#" className="footer__link">Privacy Policy</a>
            <span aria-hidden="true">·</span>
            <a href="#" className="footer__link">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
