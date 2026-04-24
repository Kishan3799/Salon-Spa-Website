import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: '📍',
    label: 'Location',
    value: '245 Sunset Avenue, Los Angeles, California, USA',
    href: 'https://maps.google.com/?q=245+Sunset+Avenue+Los+Angeles+CA',
  },
  {
    icon: '📞',
    label: 'Phone',
    value: '+1 (323) 555-0184',
    href: 'tel:+13235550184',
  },
  {
    icon: '✉️',
    label: 'Email',
    value: 'hello@velvetglowspa.com',
    href: 'mailto:hello@velvetglowspa.com',
  },
];

const hours = [
  { days: 'Monday',   time: '10:00 AM – 8:00 PM' },
  { days: 'Tuesday',  time: '10:00 AM – 8:00 PM' },
  { days: 'Wednesday',time: '10:00 AM – 8:00 PM' },
  { days: 'Thursday', time: '10:00 AM – 8:00 PM' },
  { days: 'Friday',   time: '10:00 AM – 8:00 PM' },
  { days: 'Saturday', time: '10:00 AM – 8:00 PM' },
  { days: 'Sunday',   time: '11:00 AM – 6:00 PM' },
];

const socials = [
  { label: 'Instagram', handle: '@VelvetGlowSpa',     href: 'https://instagram.com/velvetglowspa', icon: '📷' },
  { label: 'Facebook',  handle: '/VelvetGlowSalonSpa', href: 'https://facebook.com/velvetglowsalonSpa', icon: '📘' },
  { label: 'TikTok',    handle: '@VelvetGlowBeauty',  href: 'https://tiktok.com/@velvetglowbeauty', icon: '🎵' },
];

export default function Contact() {
  const leftRef  = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(leftRef.current,
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out', delay: 0.2, scrollTrigger: { trigger: leftRef.current, start: 'top 85%', once: true } }
      );
      gsap.fromTo(rightRef.current,
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out', delay: 0.3, scrollTrigger: { trigger: rightRef.current, start: 'top 85%', once: true } }
      );
    });
    return () => ctx.revert();
  }, []);

  const today = new Date().getDay(); // 0=Sun, 1=Mon, …

  return (
    <>
      {/* Hero */}
      <section className="page-hero contact-hero" aria-label="Contact page hero">
        <div className="container">
          <p className="label-caps section-eyebrow">Get in Touch</p>
          <h1 className="h1 page-hero__title">Visit Velvet Glow Today</h1>
          <div className="divider divider-center" />
          <p className="body-lg page-hero__subtitle">
            We look forward to welcoming you to our serene sanctuary in the heart of Los Angeles.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section contact-section" aria-label="Contact information">
        <div className="container contact-layout">

          {/* Left — Map + Contact */}
          <div className="contact-left" ref={leftRef}>
            {/* Map Embed */}
            <div className="contact-map">
              <iframe
                title="Velvet Glow Salon location map"
                src="https://maps.google.com/maps?q=Sunset+Blvd+Los+Angeles+CA&output=embed&z=14"
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: 'var(--radius-xl)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-label="Google Maps showing our location on Sunset Boulevard, Los Angeles"
              />
            </div>

            {/* Contact Details */}
            <div className="contact-info-card card">
              <h2 className="h3">Contact Information</h2>
              <ul className="contact-info-list">
                {contactInfo.map(({ icon, label, value, href }) => (
                  <li key={label} className="contact-info-item">
                    <span className="contact-info-item__icon">{icon}</span>
                    <div>
                      <span className="contact-info-item__label">{label}</span>
                      <a href={href} className="contact-info-item__value" target="_blank" rel="noopener noreferrer">
                        {value}
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right — Hours + Social */}
          <div className="contact-right" ref={rightRef}>
            {/* Hours */}
            <div className="contact-hours card">
              <div className="contact-hours__header">
                <h2 className="h3">Hours of Operation</h2>
                <span className="badge">Open Today</span>
              </div>
              <p className="contact-hours__note">Walk-ins welcome, reservations preferred.</p>

              <table className="hours-table" aria-label="Hours of operation">
                <tbody>
                  {hours.map(({ days, time }, i) => {
                    // Map Sunday=0 to i=6, Mon=1 to i=0, etc.
                    const dayIndex = i === 6 ? 0 : i + 1;
                    const isToday  = dayIndex === today;
                    return (
                      <tr key={days} className={isToday ? 'hours-table__row--today' : ''}>
                        <td className="hours-table__day">{days}</td>
                        <td className="hours-table__time">{time}</td>
                        {isToday && <td className="hours-table__now">Today</td>}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Social */}
            <div className="contact-social card">
              <h2 className="h3">Join Our Community</h2>
              <p className="body-md contact-social__sub">Follow us for beauty tips, deals, and inspiration.</p>
              <ul className="contact-social-list">
                {socials.map(({ label, handle, href, icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-item"
                      aria-label={`Follow us on ${label}`}
                    >
                      <span className="contact-social-item__icon">{icon}</span>
                      <div>
                        <span className="contact-social-item__platform">{label}</span>
                        <span className="contact-social-item__handle">{handle}</span>
                      </div>
                      <span className="contact-social-item__arrow">→</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="contact-book-cta">
              <p className="body-md">Ready to experience the Velvet Glow difference?</p>
              <Link to="/book" className="btn btn-primary" style={{ width: '100%' }}>
                Book an Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
