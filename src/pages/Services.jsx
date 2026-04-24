import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStaggerReveal } from '../hooks/useScrollReveal';
import './Services.css';

const categories = [
  {
    id: 'hair',
    label: 'Hair Studio',
    icon: '✂️',
    services: [
      { name: 'Signature Cut & Blowout',   desc: 'A personalized consultation followed by a precision cut and our signature voluminous blowout.', duration: '90 min', from: '$75' },
      { name: 'Balayage & Color Melt',     desc: 'Custom hand-painted highlights seamlessly blended for a natural, sun-kissed dimension.',        duration: '150 min', from: '$120' },
      { name: 'Deep Repair Treatment',     desc: 'Intensive restorative mask customized to your hair\'s needs, restoring moisture and shine.',      duration: '60 min', from: '$65' },
      { name: 'Keratin Smoothing',         desc: 'Professional keratin treatment that eliminates frizz and adds brilliant shine for up to 3 months.', duration: '120 min', from: '$180' },
    ],
  },
  {
    id: 'skin',
    label: 'Skin Care',
    icon: '🌸',
    services: [
      { name: 'Radiance Facial',           desc: 'A revitalizing 60-minute treatment designed to exfoliate, hydrate, and impart a luminous glow to dull skin.', duration: '60 min', from: '$95' },
      { name: 'Advanced Peel',             desc: 'Targeted chemical exfoliation to address fine lines, hyperpigmentation, and texture irregularities.',           duration: '45 min', from: '$120' },
      { name: 'Anti-Aging Lift',           desc: 'Cutting-edge treatment that firms and tightens skin with targeted peptides and LED therapy.',                   duration: '75 min', from: '$165' },
      { name: 'Dermaplaning',              desc: 'Manual exfoliation to instantly reveal smooth, glowing skin and enhance product penetration.',                  duration: '30 min', from: '$75' },
    ],
  },
  {
    id: 'nails',
    label: 'Nails',
    icon: '💅',
    services: [
      { name: 'Classic Manicure',          desc: 'Nail shaping, cuticle care, hand massage, and polish application for impeccably groomed hands.',  duration: '45 min', from: '$40' },
      { name: 'Luxury Pedicure',           desc: 'Exfoliating foot soak, callus removal, extended massage, and nail art or polish finish.',          duration: '60 min', from: '$55' },
      { name: 'Gel Polish',                desc: 'Long-lasting, high-gloss gel manicure that stays chip-free for up to 3 weeks.',                     duration: '60 min', from: '$50' },
      { name: 'Nail Art & Extensions',     desc: 'Custom nail extensions and creative art to express your unique style.',                            duration: '90 min', from: '$80' },
    ],
  },
  {
    id: 'makeup',
    label: 'Makeup',
    icon: '💄',
    services: [
      { name: 'Bridal Makeup',             desc: 'Flawless, long-lasting bridal look tailored to your vision, style, and venue.',                     duration: '90 min', from: '$180' },
      { name: 'Party Glam',                desc: 'Full glam makeup for events, photoshoots, or special occasions.',                                   duration: '60 min', from: '$90' },
      { name: 'Natural Everyday Look',     desc: 'Polished, effortless makeup for everyday radiance that enhances your best features.',               duration: '45 min', from: '$65' },
      { name: 'Photoshoot Styling',        desc: 'Editorial-inspired makeup and styling for professional photography sessions.',                      duration: '75 min', from: '$120' },
    ],
  },
  {
    id: 'spa',
    label: 'Spa & Relaxation',
    icon: '🛁',
    services: [
      { name: 'Aromatherapy Massage',      desc: 'A full-body massage using custom essential oil blends to melt away tension and restore balance.',    duration: '60 min', from: '$110' },
      { name: 'Hot Stone Therapy',         desc: 'Warm volcanic stones combined with therapeutic massage for deep muscle relief and relaxation.',      duration: '90 min', from: '$135' },
      { name: 'Body Polish',               desc: 'Full-body exfoliation and nourishing body butter wrap for silky-smooth, radiant skin.',             duration: '75 min', from: '$95' },
      { name: 'Head & Shoulder Spa',       desc: 'Scalp massage with nourishing oils followed by steam and conditioning treatment.',                  duration: '60 min', from: '$75' },
    ],
  },
];

export default function Services() {
  const [activeTab, setActiveTab] = useState('hair');
  const activeCategory = categories.find(c => c.id === activeTab);
  const gridRef = useStaggerReveal({ stagger: 0.1, y: 30 });

  return (
    <>
      {/* Hero */}
      <section className="page-hero services-hero" aria-label="Services page hero">
        <div className="container">
          <p className="label-caps section-eyebrow" data-reveal="fade">Our Expertise</p>
          <h1 className="h1 page-hero__title" data-reveal="up">Our Beauty &amp; Spa Services</h1>
          <div className="divider divider-center" />
          <p className="body-lg page-hero__subtitle" data-reveal="fade">
            Experience ultimate relaxation and transformation with our curated selection of premium treatments.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="section services-body" aria-label="Service categories">
        <div className="container">
          {/* Tab Navigation */}
          <nav className="services-tabs" role="tablist" aria-label="Service categories">
            {categories.map(({ id, label, icon }) => (
              <button
                key={id}
                role="tab"
                aria-selected={activeTab === id}
                aria-controls={`panel-${id}`}
                id={`tab-${id}`}
                className={`services-tab ${activeTab === id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(id)}
              >
                <span className="services-tab__icon">{icon}</span>
                <span>{label}</span>
              </button>
            ))}
          </nav>

          {/* Services Grid */}
          <div
            id={`panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
            className="services-grid"
            ref={gridRef}
            key={activeTab}
          >
            {activeCategory.services.map(({ name, desc, duration, from }) => (
              <div className="service-detail-card card" key={name}>
                <div className="service-detail-card__header">
                  <h3 className="h3 service-detail-card__name">{name}</h3>
                  <div className="service-detail-card__meta">
                    <span className="service-detail-card__duration">⏱ {duration}</span>
                    <span className="service-detail-card__price">From {from}</span>
                  </div>
                </div>
                <p className="service-detail-card__desc">{desc}</p>
                <Link to="/book" className="btn btn-secondary service-detail-card__cta">
                  Book This Service
                </Link>
              </div>
            ))}
          </div>

          {/* Category CTA */}
          <div className="services-category-cta">
            <p className="body-md">
              Not sure which service is right for you? We offer complimentary consultations.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Get a Free Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Spa packages teaser */}
      <section className="section-sm spa-teaser" aria-label="Spa packages teaser">
        <div className="container spa-teaser__inner">
          <div className="spa-teaser__content">
            <p className="label-caps section-eyebrow">Packages Available</p>
            <h2 className="h2">Discover Our Signature Spa Packages</h2>
            <p className="body-md" style={{ color: 'var(--color-text-secondary)' }}>
              Explore our comprehensive Spa &amp; Massage packages designed to melt away stress and rejuvenate your senses.
            </p>
          </div>
          <Link to="/pricing" className="btn btn-primary">
            View Pricing &amp; Packages
          </Link>
        </div>
      </section>
    </>
  );
}
