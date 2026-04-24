import { Link } from 'react-router-dom';
import { useStaggerReveal } from '../hooks/useScrollReveal';
import './Pricing.css';

const packages = [
  {
    name: 'Essential Glow',
    price: '$49',
    tagline: 'Perfect for a quick refresh',
    popular: false,
    includes: [
      '60-minute Custom Facial',
      '15-minute Neck & Shoulder Massage',
      'Aromatherapy Enhancement',
      'Complimentary Skin Consultation',
    ],
  },
  {
    name: 'Beauty Refresh',
    price: '$79',
    tagline: 'Our most popular package',
    popular: true,
    includes: [
      '90-minute Deep Tissue Massage',
      'Hydrating Body Wrap',
      'Classic Manicure & Pedicure',
      'Seasonal Botanical Facial',
      'Herbal Tea & Refreshments',
    ],
  },
  {
    name: 'Luxury Spa Escape',
    price: '$129',
    tagline: 'The ultimate indulgence',
    popular: false,
    includes: [
      '120-minute Hot Stone Massage',
      'Advanced Anti-Aging Facial',
      'Spa Lunch & Champagne',
      'Luxury Mani-Pedi Duo',
      'Personalized Skin Regimen Plan',
    ],
  },
  {
    name: 'Bridal Signature',
    price: '$299',
    tagline: 'For your most special day',
    popular: false,
    bridal: true,
    includes: [
      'Professional Bridal Makeup',
      'Bridal Hairstyling & Trial',
      'Full Skin Prep Facial',
      'Luxury Mani-Pedi',
      'Complimentary Touch-up Kit',
      'On-Day Support (2 hours)',
    ],
  },
];

const alaCarte = [
  { category: 'Facials & Skincare', items: [
    { name: 'Signature Glow Facial',  price: '$120' },
    { name: 'Anti-Aging Lift',        price: '$165' },
    { name: 'Dermaplaning Add-on',    price: '$45' },
    { name: 'LED Light Therapy',      price: '$55' },
  ]},
  { category: 'Massage Therapy', items: [
    { name: 'Swedish Massage (60 min)',  price: '$110' },
    { name: 'Deep Tissue (90 min)',      price: '$150' },
    { name: 'Hot Stone Therapy',         price: '$135' },
    { name: 'Prenatal Massage',          price: '$115' },
  ]},
  { category: 'Hair Services', items: [
    { name: 'Signature Blowout',   price: '$60' },
    { name: 'Hair Color (Single)', price: 'From $95' },
    { name: 'Balayage',            price: 'From $150' },
    { name: 'Keratin Treatment',   price: 'From $180' },
  ]},
];

export default function Pricing() {
  const packagesRef = useStaggerReveal({ stagger: 0.12, y: 40 });
  const alaCarteRef = useStaggerReveal({ stagger: 0.1 });

  return (
    <>
      {/* Hero */}
      <section className="page-hero pricing-hero" aria-label="Pricing page hero">
        <div className="container">
          <p className="label-caps section-eyebrow">Transparent Pricing</p>
          <h1 className="h1 page-hero__title">Premium Experience,<br />Clear Pricing</h1>
          <div className="divider divider-center" />
          <p className="body-lg page-hero__subtitle">
            Invest in your well-being with our curated selection of spa and salon packages,
            each designed to rejuvenate and restore.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="section" aria-labelledby="packages-title">
        <div className="container">
          <div className="section-header">
            <p className="label-caps section-eyebrow">Signature Packages</p>
            <h2 className="h2 section-title" id="packages-title">Curated Experiences for Complete Care</h2>
            <div className="divider divider-center" />
          </div>

          <div className="packages-grid" ref={packagesRef}>
            {packages.map(({ name, price, tagline, popular, bridal, includes }) => (
              <div
                key={name}
                className={`package-card card ${popular ? 'package-card--popular' : ''} ${bridal ? 'package-card--bridal' : ''}`}
              >
                {popular && <div className="package-card__badge">Most Popular</div>}
                {bridal && <div className="package-card__badge package-card__badge--gold">Bridal</div>}

                <div className="package-card__header">
                  <h3 className="h3 package-card__name">{name}</h3>
                  <p className="package-card__tagline">{tagline}</p>
                  <div className="package-card__price">
                    <span className="package-card__price-value">{price}</span>
                    <span className="package-card__price-unit">/ person</span>
                  </div>
                </div>

                <ul className="package-card__includes">
                  {includes.map(item => (
                    <li key={item}>
                      <span className="package-card__check">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/book" className={`btn ${popular || bridal ? 'btn-primary' : 'btn-secondary'} package-card__cta`}>
                  Book This Package
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* À La Carte */}
      <section className="section alacarte-section" aria-labelledby="alacarte-title">
        <div className="container">
          <div className="section-header">
            <p className="label-caps section-eyebrow">À La Carte</p>
            <h2 className="h2 section-title" id="alacarte-title">Individual Service Pricing</h2>
            <div className="divider divider-center" />
            <p className="body-lg section-subtitle">
              Customize your experience with standalone services.
            </p>
          </div>

          <div className="alacarte-grid" ref={alaCarteRef}>
            {alaCarte.map(({ category, items }) => (
              <div className="alacarte-block card" key={category}>
                <h3 className="h3 alacarte-block__title">{category}</h3>
                <ul className="alacarte-list">
                  {items.map(({ name, price }) => (
                    <li key={name} className="alacarte-item">
                      <span className="alacarte-item__name">{name}</span>
                      <span className="alacarte-item__dots" aria-hidden="true" />
                      <span className="alacarte-item__price">{price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Disclaimer */}
          <div className="pricing-disclaimer">
            <span className="pricing-disclaimer__icon">ℹ️</span>
            <p>
              Prices listed are starting prices. Final pricing may vary based on hair length,
              specific therapist requests, or additional customized enhancements added during
              your consultation.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm pricing-cta" aria-label="Pricing CTA">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="h2">Ready to Book Your Experience?</h2>
          <p className="body-lg" style={{ color: 'var(--color-text-secondary)', margin: '1rem auto', maxWidth: '50ch' }}>
            Choose a package or build your own custom session.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <Link to="/book" className="btn btn-primary">Book Now</Link>
            <Link to="/contact" className="btn btn-secondary">Ask a Question</Link>
          </div>
        </div>
      </section>
    </>
  );
}
