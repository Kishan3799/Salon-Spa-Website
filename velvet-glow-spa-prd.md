# Product Requirements Document (PRD)
## Velvet Glow Salon & Spa — Official Website

**Version:** 1.0  
**Date:** April 2026  
**Status:** Draft  
**Document Type:** Website PRD  

---

## 1. Project Overview

### 1.1 Product Summary

Velvet Glow Salon & Spa is a premium beauty and wellness brand based in Los Angeles, California. This document outlines the full requirements for designing and developing their official marketing and booking website. The website will serve as the primary digital touchpoint for new and returning clients, providing service discovery, brand storytelling, and online appointment booking.

> **Note:** All business details in this document (name, address, pricing, phone, email) are demo/placeholder data intended to be replaced before production launch.

### 1.2 Business Goals

- Establish a strong online presence that reflects the brand's luxury positioning
- Drive online appointment bookings and reduce friction in the scheduling process
- Showcase services, pricing, and client transformations to convert visitors into customers
- Build trust through social proof (testimonials, before/after results, stats)
- Support SEO visibility in the Los Angeles beauty market

### 1.3 Target Audience

- Women aged 18–50 in Los Angeles and surrounding areas
- Bridal clients planning event or wedding beauty services
- Regular salon-goers looking for a premium local option
- First-time visitors discovering the brand via search or social media

---

## 2. Brand Identity & Design System

### 2.1 Brand Details

| Field | Value |
|---|---|
| Brand Name | Velvet Glow Salon & Spa |
| Tagline | Beauty, Relaxation & Confidence |
| Location | 245 Sunset Avenue, Los Angeles, California, USA |
| Phone | +1 (323) 555-0184 |
| Email | hello@velvetglowspa.com |
| Hours (Mon–Sat) | 10:00 AM – 8:00 PM |
| Hours (Sunday) | 11:00 AM – 6:00 PM |

### 2.2 Color Palette

| Role | Color |
|---|---|
| Background | White (`#FFFFFF`) |
| Accent Background | Blush Pink (`#FDF0F3` / `#F9E4EA`) |
| Primary Accent | Gold (`#C9A84C` / `#D4AF37`) |
| Text Primary | Deep Charcoal (`#2C2C2C`) |
| Text Secondary | Warm Gray (`#7A7A7A`) |
| Border/Divider | Soft Rose (`#EACFD6`) |

### 2.3 Typography

| Use | Font Style |
|---|---|
| Display / Hero Headlines | Elegant serif (e.g., Playfair Display, Cormorant Garamond) |
| Body Text | Clean sans-serif (e.g., Lato, DM Sans) |
| Accent Labels / Buttons | Medium weight sans-serif with letter-spacing |

### 2.4 Design Principles

- **Feminine & Luxurious:** Soft shadows, rounded cards, delicate gold borders
- **Minimal & Airy:** Generous whitespace, no visual clutter
- **Trustworthy:** Real transformation photos, stats, and reviews prominently displayed
- **Conversion-Focused:** CTAs are visible and consistently placed

---

## 3. Site Architecture

### 3.1 Pages

| Page | Route | Purpose |
|---|---|---|
| Home | `/` | Brand introduction, highlights, social proof |
| Services | `/services` | Full service catalogue by category |
| Pricing | `/pricing` | Packages and individual service pricing |
| Book Now | `/book` | Appointment booking form |
| Contact | `/contact` | Location, hours, map, and contact info |

### 3.2 Global Elements

**Header / Navigation**
- Logo (left-aligned)
- Nav links: Home, Services, Pricing, Book Now, Contact
- Sticky on scroll
- Mobile: hamburger menu with full-screen overlay

**Footer**
- Brand name + tagline
- Quick links
- Contact info (address, phone, email)
- Hours of operation
- Social media icons (Instagram, Facebook, TikTok)
- Copyright line

---

## 4. Page Requirements

### 4.1 Home Page (`/`)

#### Hero Section
- **Headline:** "Where Beauty Meets Luxury"
- **Subheadline:** "Experience premium beauty treatments, relaxing spa rituals, and expert styling in a modern elegant setting."
- **CTAs:** "Book Appointment" (primary, gold filled) | "View Services" (secondary, outlined)
- **Background:** Full-width image or soft gradient with blush/white overlay

#### Why Choose Us
Grid or icon-list layout with 6 feature cards:
1. Certified beauty professionals
2. Premium skin & hair products
3. Relaxing luxury ambiance
4. Bridal & event packages
5. Personalized consultations
6. Easy online booking

#### Quick Stats Strip
Animated counters in a horizontal band:

| Stat | Value |
|---|---|
| Happy Clients | 3,000+ |
| Star Rating | 4.9 ⭐ |
| Years Experience | 8+ |
| Days Open | 7 Days |

#### Services Preview
Brief 4-card grid linking to the full Services page. Cards include: Hair Studio, Skin Care, Nails, Spa & Relaxation.

#### Before & After Gallery (see Section 4.5)

#### Testimonials (see Section 4.6)

#### Booking CTA Banner
Full-width blush/gold band: "Ready for your transformation?" + "Book Now" button

---

### 4.2 Services Page (`/services`)

**Page Heading:** "Our Beauty & Spa Services"

Display services grouped by category. Each category has a heading and a list of individual services.

| Category | Services |
|---|---|
| Hair Studio | Haircut & Styling, Hair Color, Keratin Treatment, Hair Spa |
| Skin Care | Deep Cleansing Facial, Anti-Aging Facial, Brightening Treatment |
| Nails | Manicure, Pedicure, Gel Polish |
| Makeup | Party Makeup, Bridal Makeup, Photoshoot Styling |
| Spa & Relaxation | Aromatherapy Massage, Body Polish, Head & Shoulder Spa |

**Layout:** Tabbed navigation or vertical accordion/cards per category  
**CTA per category:** "Book This Service" → links to `/book`

---

### 4.3 Pricing Page (`/pricing`)

**Page Heading:** "Transparent Pricing, Premium Experience"

#### Popular Packages

| Package | Price | Includes |
|---|---|---|
| Essential Glow | $49 | Facial + Blow Dry |
| Beauty Refresh | $79 | Haircut + Manicure + Pedicure |
| Luxury Spa Escape | $129 | Massage + Facial + Hair Spa |
| Bridal Signature Package | $299 | Makeup + Hairstyling + Skin Prep |

Each package displayed as a styled card with name, price badge, inclusions list, and "Book Now" CTA.

#### À La Carte Pricing
- Hair Color Services: Starting from $95
- Additional individual service pricing TBD (placeholder slots available)

**Note:** Add disclaimer: "Prices are indicative. Final pricing may vary based on hair length, treatment complexity, and product used. Consultation recommended."

---

### 4.4 Book Now Page (`/book`)

**Page Heading:** "Reserve Your Beauty Session"  
**Subtext:** "Book your appointment in under a minute."

#### Booking Form Fields

| Field | Type | Required |
|---|---|---|
| Full Name | Text input | Yes |
| Phone Number | Tel input | Yes |
| Email Address | Email input | Yes |
| Preferred Date | Date picker | Yes |
| Preferred Time | Time/dropdown | Yes |
| Service Needed | Dropdown (from services list) | Yes |
| Special Request | Textarea | No |

**Submit CTA:** "Confirm Booking" (large, gold filled button)

#### Post-Submission
- Display a success confirmation message: "Thank you! We'll confirm your appointment shortly via email or phone."
- Optional: Send automated confirmation email (requires backend/integration)

#### Considerations
- Form validation: all required fields must be filled before submission
- Date picker should disable past dates and Sundays before 11:00 AM / after 6:00 PM
- Accessibility: labels, ARIA roles, keyboard navigation

---

### 4.5 Before & After Section (Component — used on Home)

**Section Heading:** "Real Client Transformations"

Display 4 transformation cards. Each card includes:
- Before/after image slider or side-by-side layout
- Client first name + initial
- Short description of treatment

| Client | Treatment |
|---|---|
| Sophia L. | Bridal glam makeover with radiant skin finish |
| Emma K. | Hair color transformation with balayage highlights |
| Olivia M. | Skin brightening facial results after 3 sessions |
| Mia R. | Luxury haircut + styling makeover |

**Design Note:** Use horizontal swipe/slider on mobile, 2x2 grid on desktop.

---

### 4.6 Testimonials Section (Component — used on Home)

**Section Heading:** "What Our Clients Say"

Display 3 testimonial cards with star rating, client name, and review text.

| Rating | Client | Review |
|---|---|---|
| ⭐⭐⭐⭐⭐ | Jessica Moore | Beautiful salon, friendly team, and amazing facial treatment. |
| ⭐⭐⭐⭐⭐ | Natalie Reed | Loved my haircut and styling. Highly recommend. |
| ⭐⭐⭐⭐⭐ | Ava Brooks | Easy booking and such a relaxing spa experience. |

**Layout:** Card carousel on mobile, 3-column grid on desktop.

---

### 4.7 Contact Page (`/contact`)

**Page Heading:** "Visit Velvet Glow Today"

**Info Block:**
- 📍 245 Sunset Avenue, Los Angeles, California, USA
- 📞 +1 (323) 555-0184
- 📧 hello@velvetglowspa.com

**Hours Block:**
- Monday – Saturday: 10:00 AM – 8:00 PM
- Sunday: 11:00 AM – 6:00 PM

**Google Maps Embed:**  
Search reference: `Velvet Glow Salon & Spa Los Angeles California`  
Embed an interactive Google Maps iframe using the Maps Embed API.

**Social Media Links:**

| Platform | Handle |
|---|---|
| Instagram | @VelvetGlowSpa |
| Facebook | /VelvetGlowSalonSpa |
| TikTok | @VelvetGlowBeauty |

---

## 5. SEO Requirements

| Meta Field | Value |
|---|---|
| Meta Title | Velvet Glow Salon & Spa \| Premium Beauty Salon in Los Angeles, California |
| Meta Description | Visit Velvet Glow Salon & Spa in Los Angeles for hair styling, facials, nails, spa therapy, bridal makeup, and beauty treatments. Book your appointment today. |
| Open Graph Image | Hero section image (1200×630px) |
| Canonical URL | https://www.velvetglowspa.com |
| Robots | index, follow |

**Additional SEO Considerations:**
- Use semantic HTML5 elements (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- All images must have descriptive `alt` attributes
- Structured data: LocalBusiness schema (JSON-LD) on the homepage
- Page speed optimization: compressed images, lazy loading, minimal blocking scripts
- Mobile-first indexing: fully responsive layout

---

## 6. Technical Requirements

### 6.1 Tech Stack (Recommended)

| Layer | Recommendation |
|---|---|
| Frontend Framework | Next.js (React) or plain HTML/CSS/JS |
| Styling | Tailwind CSS or custom CSS with design tokens |
| Booking Form | Custom form with EmailJS / Formspree, or backend API |
| Hosting | Vercel, Netlify, or shared hosting |
| CMS (Optional) | Contentful, Sanity, or Notion API for content updates |
| Analytics | Google Analytics 4 |

### 6.2 Performance Targets

| Metric | Target |
|---|---|
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 90 |
| First Contentful Paint | < 1.5s |
| Core Web Vitals | All green |
| Mobile Responsiveness | 100% responsive (320px–1440px+) |

### 6.3 Browser Support

- Chrome (latest 2 versions)
- Safari (latest 2 versions)
- Firefox (latest 2 versions)
- Mobile Safari (iOS 14+)
- Chrome for Android (latest)

---

## 7. Responsive Design Breakpoints

| Breakpoint | Width | Layout Notes |
|---|---|---|
| Mobile | < 640px | Single column, stacked cards, hamburger nav |
| Tablet | 640px – 1024px | 2-column grids, condensed nav |
| Desktop | > 1024px | Full layout, multi-column grids, sticky nav |

---

## 8. Accessibility Requirements

- WCAG 2.1 AA compliance
- Minimum contrast ratio of 4.5:1 for body text
- All interactive elements keyboard-navigable
- Form fields with visible labels and error messages
- Screen reader-friendly image alt text
- Skip-to-content link in header

---

## 9. Content & Media Guidelines

### 9.1 Images
- Hero: High-resolution lifestyle photo (beauty/spa ambiance), min 1920×1080px
- Before/After: Client transformation photos, consistent framing and lighting
- Service Cards: Category illustration or icon set (blush/gold palette)
- Format: WebP preferred; JPEG/PNG fallback

### 9.2 Icons & Illustrations
- Use consistent icon library (e.g., Heroicons, Phosphor Icons, or custom SVGs)
- Style: Thin-line or filled in gold/blush tones

### 9.3 Copy Tone
- Warm, inviting, and aspirational
- Avoid clinical or overly technical language
- Address the client directly ("You deserve…", "Treat yourself…")

---

## 10. Out of Scope (v1.0)

The following features are explicitly excluded from the initial release:

- User accounts / login portal
- Live chat or chatbot integration
- Online payment or deposit collection
- Loyalty/rewards program
- Staff profiles or team page
- Blog or content hub
- Multi-language support

These may be considered for a future v2.0 roadmap.

---

## 11. Success Metrics

| Metric | Target (3 months post-launch) |
|---|---|
| Organic search traffic | 500+ monthly visitors |
| Booking form submissions | 50+ per month |
| Bounce rate | < 55% |
| Average session duration | > 2 minutes |
| Mobile traffic share | > 60% |
| Page load time | < 2s on 4G mobile |

---

## 12. Timeline (Suggested)

| Phase | Activities | Duration |
|---|---|---|
| 1 – Discovery | Finalize content, gather real photos, confirm copy | 1 week |
| 2 – Design | Wireframes → Hi-fi mockups → Client approval | 1–2 weeks |
| 3 – Development | Build all pages, integrate booking form, SEO setup | 2–3 weeks |
| 4 – QA & Testing | Cross-browser testing, accessibility audit, form testing | 1 week |
| 5 – Launch | Deploy, configure DNS, submit to Google Search Console | 1–2 days |

**Estimated Total:** 5–7 weeks from kickoff to launch

---

## 13. Assumptions & Notes

- All business data in this document is **demo/placeholder** and must be replaced before launch.
- Real before/after photography must be sourced with proper client consent.
- Booking form backend integration is required for live appointment submission.
- Google Maps embed requires a valid Maps Embed API key.
- Social media handles (@VelvetGlowSpa, etc.) must be registered before launch.

---

*Document prepared for internal planning and developer handoff.*  
*Replace all placeholder data with verified client information prior to production.*
