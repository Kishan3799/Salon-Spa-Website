import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStaggerReveal } from '../hooks/useScrollReveal';
import { useCountUp } from '../hooks/useCountUp';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

/* ============================================
   DATA
   ============================================ */
const features = [
  { icon: '🏆', title: 'Certified Professionals', desc: 'Our team holds advanced certifications in beauty and wellness.' },
  { icon: '💎', title: 'Premium Products', desc: 'Only the finest skin and hair care products are used.' },
  { icon: '🌿', title: 'Luxury Ambiance', desc: 'A serene environment designed for total relaxation.' },
  { icon: '💍', title: 'Bridal Packages', desc: 'Tailored packages for your most special day.' },
  { icon: '✨', title: 'Personalized Care', desc: 'Every treatment is custom-tailored to your unique needs.' },
  { icon: '📱', title: 'Easy Booking', desc: 'Book your appointment online in under a minute.' },
];

const services = [
  { title: 'Hair Studio',      desc: 'Cuts, color, keratin & more.', icon: '✂️', color: '#F9E4EA' },
  { title: 'Skin Care',        desc: 'Facials, peels & brightening treatments.', icon: '🌸', color: '#FDF0F3' },
  { title: 'Nails',            desc: 'Manicure, pedicure & gel polish.', icon: '💅', color: '#F9E4EA' },
  { title: 'Spa & Relaxation', desc: 'Massage, body polish & head spa.', icon: '🛁', color: '#FDF0F3' },
];

const testimonials = [
  { rating: 5, name: 'Jessica Moore', text: 'Beautiful salon, friendly team, and an absolutely amazing facial treatment. I left feeling radiant and refreshed!' },
  { rating: 5, name: 'Natalie Reed',  text: 'Loved my haircut and styling — exactly what I envisioned. Highly recommend Velvet Glow to everyone.' },
  { rating: 5, name: 'Ava Brooks',    text: 'The easiest booking experience and such a calming, luxurious spa atmosphere. I will definitely be back.' },
];

/* ============================================
   STAT ITEM (uses useCountUp internally)
   ============================================ */
function StatItem({ value, suffix, label, decimals }) {
  const ref = useCountUp(value, { suffix, duration: 2.2, decimals: decimals ?? 0 });
  return (
    <div className="stat-item">
      <span className="stat-value" ref={ref}>0{suffix}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

/* ============================================
   HOME PAGE
   ============================================ */
export default function Home() {
  const heroRef     = useRef(null);
  const featuresRef = useStaggerReveal({ stagger: 0.1 });
  const servicesRef = useStaggerReveal({ stagger: 0.12 });
  const testiRef    = useStaggerReveal({ stagger: 0.12 });

  // Hero entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });
      tl.fromTo('.hero__eyebrow',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      )
      .fromTo('.hero__title',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
        '-=0.3'
      )
      .fromTo('.hero__subtitle',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        '-=0.5'
      )
      .fromTo('.hero__actions',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      )
      .fromTo('.hero__badge-strip',
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.3'
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* ============================
          HERO
          ============================ */}
      <section className="hero" ref={heroRef} id="hero" aria-label="Hero">
        <div className="hero__bg-orb hero__bg-orb--1" aria-hidden="true" />
        <div className="hero__bg-orb hero__bg-orb--2" aria-hidden="true" />

        <div className="container hero__content">
          <div className="hero__eyebrow">
            <span className="badge">Los Angeles, California</span>
          </div>
          <h1 className="display-hero hero__title">
            Where Beauty<br />
            <em>Meets Luxury</em>
          </h1>
          <p className="body-lg hero__subtitle">
            Experience unparalleled pampering in our Los Angeles sanctuary. We blend
            advanced aesthetics with profound relaxation to reveal your natural radiance.
          </p>
          <div className="hero__actions">
            <Link to="/book" className="btn btn-primary" id="hero-book-btn">
              Book Appointment
            </Link>
            <Link to="/services" className="btn btn-secondary" id="hero-services-btn">
              View Services
            </Link>
          </div>

          {/* Trust badges */}
          <div className="hero__badge-strip">
            <div className="hero__badge"><span>⭐ 4.9</span> Rating</div>
            <div className="hero__badge-divider" />
            <div className="hero__badge"><span>3K+</span> Happy Clients</div>
            <div className="hero__badge-divider" />
            <div className="hero__badge"><span>8+</span> Years Experience</div>
          </div>
        </div>
      </section>

      {/* ============================
          WHY CHOOSE US
          ============================ */}
      <section className="section features-section" aria-labelledby="features-title">
        <div className="container">
          <div className="section-header">
            <p className="label-caps section-eyebrow">Why Choose Us</p>
            <h2 className="h2 section-title" id="features-title">The Velvet Glow Difference</h2>
            <div className="divider divider-center" />
            <p className="body-lg section-subtitle">
              Discover what makes our salon the most sought-after beauty destination in Los Angeles.
            </p>
          </div>

          <div className="features-grid" ref={featuresRef}>
            {features.map(({ icon, title, desc }) => (
              <div className="feature-card card" key={title}>
                <div className="feature-card__icon">{icon}</div>
                <h3 className="h3 feature-card__title">{title}</h3>
                <p className="feature-card__desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================
          STATS STRIP
          ============================ */}
      <section className="stats-section" aria-label="Statistics">
        <div className="container stats-grid">
          <StatItem value={3000} suffix="+" label="Happy Clients" />
          <div className="stats-divider" aria-hidden="true" />
          <StatItem value={4.9} suffix="⭐" label="Star Rating" decimals={1} />
          <div className="stats-divider" aria-hidden="true" />
          <StatItem value={8}    suffix="+"  label="Years Experience" />
          <div className="stats-divider" aria-hidden="true" />
          <StatItem value={7}    suffix=""   label="Days a Week" />
        </div>
      </section>

      {/* ============================
          SERVICES PREVIEW
          ============================ */}
      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <div className="section-header">
            <p className="label-caps section-eyebrow">What We Offer</p>
            <h2 className="h2 section-title" id="services-title">Our Signature Services</h2>
            <div className="divider divider-center" />
            <p className="body-lg section-subtitle">
              Curated beauty treatments delivered by expert professionals.
            </p>
          </div>

          <div className="services-preview-grid" ref={servicesRef}>
            {services.map(({ title, desc, icon, color }) => (
              <div className="service-card card" key={title} style={{ '--card-accent': color }}>
                <div className="service-card__icon-wrap">
                  <span className="service-card__icon">{icon}</span>
                </div>
                <h3 className="h3 service-card__title">{title}</h3>
                <p className="service-card__desc">{desc}</p>
                <Link to="/services" className="service-card__cta">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/services" className="btn btn-secondary">
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ============================
          TESTIMONIALS
          ============================ */}
      <section className="section testimonials-section" aria-labelledby="testimonials-title">
        <div className="container">
          <div className="section-header">
            <p className="label-caps section-eyebrow">Client Love</p>
            <h2 className="h2 section-title" id="testimonials-title">What Our Clients Say</h2>
            <div className="divider divider-center" />
          </div>

          <div className="testimonials-grid" ref={testiRef}>
            {testimonials.map(({ rating, name, text }) => (
              <div className="testimonial-card card" key={name}>
                <div className="testimonial-card__stars" aria-label={`${rating} stars`}>
                  {'⭐'.repeat(rating)}
                </div>
                <p className="testimonial-card__text">"{text}"</p>
                <div className="testimonial-card__author">
                  <div className="testimonial-card__avatar">
                    {name.charAt(0)}
                  </div>
                  <span className="testimonial-card__name">{name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================
          CTA BANNER
          ============================ */}
      <section className="cta-banner" aria-label="Booking call to action">
        <div className="cta-banner__bg" aria-hidden="true" />
        <div className="container cta-banner__content">
          <p className="label-caps cta-banner__eyebrow">Limited Availability</p>
          <h2 className="h2 cta-banner__title">Ready for Your Transformation?</h2>
          <p className="body-lg cta-banner__subtitle">
            Join thousands of clients who've experienced the Velvet Glow difference.
          </p>
          <Link to="/book" className="btn btn-primary" id="cta-book-btn">
            Book Your Session Today
          </Link>
        </div>
      </section>
    </>
  );
}
