import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import './BookNow.css';

const services = [
  'Signature Cut & Blowout',
  'Balayage & Color Melt',
  'Deep Repair Treatment',
  'Keratin Smoothing',
  'Radiance Facial',
  'Advanced Peel',
  'Anti-Aging Lift',
  'Classic Manicure',
  'Luxury Pedicure',
  'Gel Polish',
  'Bridal Makeup',
  'Party Glam',
  'Aromatherapy Massage',
  'Hot Stone Therapy',
  'Body Polish',
  'Head & Shoulder Spa',
  'Essential Glow Package',
  'Beauty Refresh Package',
  'Luxury Spa Escape Package',
  'Bridal Signature Package',
];

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  date: '',
  time: '',
  service: '',
  specialRequest: '',
};

function validateForm(form) {
  const errors = {};
  if (!form.fullName.trim()) errors.fullName = 'Full name is required.';
  if (!form.phone.trim()) errors.phone = 'Phone number is required.';
  else if (!/^\+?[\d\s\-().]{7,}$/.test(form.phone)) errors.phone = 'Enter a valid phone number.';
  if (!form.email.trim()) errors.email = 'Email address is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter a valid email address.';
  if (!form.date) errors.date = 'Please select a preferred date.';
  else if (new Date(form.date) < new Date(new Date().toDateString())) errors.date = 'Date cannot be in the past.';
  if (!form.time) errors.time = 'Please select a preferred time.';
  if (!form.service) errors.service = 'Please select a service.';
  return errors;
}

export default function BookNow() {
  const [form,    setForm]    = useState(initialForm);
  const [errors,  setErrors]  = useState({});
  const [status,  setStatus]  = useState('idle'); // idle | submitting | success
  const successRef = useRef(null);
  const formRef    = useRef(null);

  // Get today's date for min date attribute
  const today = new Date().toISOString().split('T')[0];

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validateForm(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      // Shake invalid fields
      const firstErr = formRef.current?.querySelector('.error');
      firstErr?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setStatus('submitting');
    // Simulate async submission
    setTimeout(() => {
      setStatus('success');
      gsap.fromTo(successRef.current,
        { opacity: 0, scale: 0.9, y: 20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: 'back.out(1.4)' }
      );
    }, 1200);
  }

  function handleReset() {
    setForm(initialForm);
    setErrors({});
    setStatus('idle');
  }

  // Entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.booknow-left',
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out', delay: 0.1 }
      );
      gsap.fromTo('.booknow-form',
        { opacity: 0, x: 50 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out', delay: 0.2 }
      );
    });
    return () => ctx.revert();
  }, []);

  const today_label = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <>
      {/* Page Hero */}
      <section className="page-hero booknow-hero" aria-label="Book Now hero">
        <div className="container">
          <p className="label-caps section-eyebrow">Online Booking</p>
          <h1 className="h1 page-hero__title">Reserve Your Beauty Session</h1>
          <div className="divider divider-center" />
          <p className="body-lg page-hero__subtitle">
            Book your appointment in under a minute.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section booknow-section" aria-label="Booking form">
        <div className="container booknow-layout">

          {/* Left Panel */}
          <div className="booknow-left">
            <div className="booknow-info-card card">
              <h2 className="h3">Why Book With Us?</h2>
              <ul className="booknow-perks">
                {[
                  { icon: '⚡', text: 'Instant booking confirmation' },
                  { icon: '📞', text: 'We\'ll call to confirm your slot' },
                  { icon: '🔄', text: 'Easy reschedule, no penalty' },
                  { icon: '🎁', text: 'First-time clients get 10% off' },
                ].map(({ icon, text }) => (
                  <li key={text}>
                    <span className="booknow-perk__icon">{icon}</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="booknow-contact-card card">
              <h3 className="booknow-contact-title">Prefer to Call?</h3>
              <a href="tel:+13235550184" className="booknow-phone">+1 (323) 555-0184</a>
              <p className="booknow-hours-note">Mon–Sat: 10 AM – 8 PM &nbsp;|&nbsp; Sun: 11 AM – 6 PM</p>
            </div>
          </div>

          {/* Form Panel */}
          <div className="booknow-form-wrap">
            {status === 'success' ? (
              <div className="booknow-success card" ref={successRef} role="alert">
                <div className="booknow-success__icon">🌸</div>
                <h2 className="h3 booknow-success__title">Booking Received!</h2>
                <p className="booknow-success__msg">
                  Thank you, <strong>{form.fullName}</strong>! We'll confirm your appointment
                  shortly via email or phone. We look forward to welcoming you.
                </p>
                <button className="btn btn-primary" onClick={handleReset}>
                  Book Another Session
                </button>
              </div>
            ) : (
              <form
                className="booknow-form card"
                onSubmit={handleSubmit}
                noValidate
                ref={formRef}
                aria-label="Appointment booking form"
              >
                <h2 className="h3 booknow-form__title">Your Appointment Details</h2>
                <p className="booknow-form__date-note">Today is {today_label}</p>

                <div className="booknow-form__grid">
                  {/* Full Name */}
                  <div className={`form-group ${errors.fullName ? 'error' : ''}`}>
                    <label htmlFor="fullName" className="form-label">Full Name *</label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      className={`form-control ${errors.fullName ? 'error' : ''}`}
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={handleChange}
                      autoComplete="name"
                      aria-describedby={errors.fullName ? 'fullName-err' : undefined}
                    />
                    {errors.fullName && <span id="fullName-err" className="error-msg" role="alert">{errors.fullName}</span>}
                  </div>

                  {/* Phone */}
                  <div className={`form-group ${errors.phone ? 'error' : ''}`}>
                    <label htmlFor="phone" className="form-label">Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className={`form-control ${errors.phone ? 'error' : ''}`}
                      placeholder="+1 (000) 000-0000"
                      value={form.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      aria-describedby={errors.phone ? 'phone-err' : undefined}
                    />
                    {errors.phone && <span id="phone-err" className="error-msg" role="alert">{errors.phone}</span>}
                  </div>

                  {/* Email — full width */}
                  <div className={`form-group booknow-form__full ${errors.email ? 'error' : ''}`}>
                    <label htmlFor="email" className="form-label">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={`form-control ${errors.email ? 'error' : ''}`}
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      autoComplete="email"
                      aria-describedby={errors.email ? 'email-err' : undefined}
                    />
                    {errors.email && <span id="email-err" className="error-msg" role="alert">{errors.email}</span>}
                  </div>

                  {/* Date */}
                  <div className={`form-group ${errors.date ? 'error' : ''}`}>
                    <label htmlFor="date" className="form-label">Preferred Date *</label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      className={`form-control ${errors.date ? 'error' : ''}`}
                      min={today}
                      value={form.date}
                      onChange={handleChange}
                      aria-describedby={errors.date ? 'date-err' : undefined}
                    />
                    {errors.date && <span id="date-err" className="error-msg" role="alert">{errors.date}</span>}
                  </div>

                  {/* Time */}
                  <div className={`form-group ${errors.time ? 'error' : ''}`}>
                    <label htmlFor="time" className="form-label">Preferred Time *</label>
                    <select
                      id="time"
                      name="time"
                      className={`form-control ${errors.time ? 'error' : ''}`}
                      value={form.time}
                      onChange={handleChange}
                      aria-describedby={errors.time ? 'time-err' : undefined}
                    >
                      <option value="">Select a time</option>
                      {['10:00 AM','10:30 AM','11:00 AM','11:30 AM','12:00 PM','12:30 PM',
                        '1:00 PM','1:30 PM','2:00 PM','2:30 PM','3:00 PM','3:30 PM',
                        '4:00 PM','4:30 PM','5:00 PM','5:30 PM','6:00 PM','6:30 PM','7:00 PM'].map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    {errors.time && <span id="time-err" className="error-msg" role="alert">{errors.time}</span>}
                  </div>

                  {/* Service — full width */}
                  <div className={`form-group booknow-form__full ${errors.service ? 'error' : ''}`}>
                    <label htmlFor="service" className="form-label">Service Needed *</label>
                    <select
                      id="service"
                      name="service"
                      className={`form-control ${errors.service ? 'error' : ''}`}
                      value={form.service}
                      onChange={handleChange}
                      aria-describedby={errors.service ? 'service-err' : undefined}
                    >
                      <option value="">Select a service</option>
                      {services.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {errors.service && <span id="service-err" className="error-msg" role="alert">{errors.service}</span>}
                  </div>

                  {/* Special Request — full width */}
                  <div className="form-group booknow-form__full">
                    <label htmlFor="specialRequest" className="form-label">Special Request <span style={{ fontWeight: 400, color: 'var(--color-text-secondary)' }}>(optional)</span></label>
                    <textarea
                      id="specialRequest"
                      name="specialRequest"
                      className="form-control"
                      rows={4}
                      placeholder="Any allergies, preferences, or notes…"
                      value={form.specialRequest}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary booknow-form__submit"
                  disabled={status === 'submitting'}
                  id="confirm-booking-btn"
                >
                  {status === 'submitting' ? (
                    <><span className="booknow-spinner" aria-hidden="true" /> Confirming…</>
                  ) : (
                    'Confirm Booking ✦'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
