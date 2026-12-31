import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Award,
  SearchCheck,
  Handshake,
  ArrowRight,
  Star,
  MapPin,
  Calendar,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Hero from '../components/Hero';
import PropertyCard from '../components/PropertyCard';
import Modal from '../components/Modal';
import {
  properties,
  PROPERTY_CATEGORIES,
  testimonials,
  formatPrice,
} from '../data/properties';
import { developments } from '../data/developments';

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Verified Properties',
    desc: 'Every listing undergoes architectural inspection, title verification, and direct valuation auditing before going live.',
  },
  {
    icon: Award,
    title: 'Expert Agents',
    desc: 'Work one-on-one with senior luxury specialists possessing decades of local market mastery and off-market access.',
  },
  {
    icon: SearchCheck,
    title: 'Easy Property Search',
    desc: 'Precision filters, instant price comparisons, and curated neighborhood insights simplify your discovery.',
  },
  {
    icon: Handshake,
    title: 'Trusted Transactions',
    desc: 'Transparent contracts, dedicated closing coordination, and bank-grade escrow partners protect every milestone.',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    num: '01',
    title: 'Find Your Property',
    desc: 'Explore verified architectural homes using smart location, budget, and lifestyle filters tailored to your criteria.',
  },
  {
    num: '02',
    title: 'Connect With Our Experts',
    desc: 'Book a private tour or virtual walkthrough with a dedicated Real Nest advisor who handles negotiations.',
  },
  {
    num: '03',
    title: 'Get Your Dream Home',
    desc: 'Close seamlessly with full legal clarity and white-glove concierge support through key handover.',
  },
];

function TestimonialAvatar({ src, name }) {
  const [errored, setErrored] = useState(false);
  if (errored) {
    const initials = name
      .split(' ')
      .filter((part) => part !== '&')
      .slice(0, 2)
      .map((part) => part[0])
      .join('');
    return (
      <div
        className="testimonial-avatar"
        style={{
          background: 'var(--color-primary-light)',
          color: 'var(--color-primary-dark)',
          display: 'grid',
          placeItems: 'center',
          fontWeight: 700,
          fontSize: '0.9rem',
        }}
      >
        {initials}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={name}
      className="testimonial-avatar"
      onError={() => setErrored(true)}
      loading="lazy"
    />
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedDev, setSelectedDev] = useState(null);

  const buyProperties = properties.filter((p) => p.listingType === 'buy');
  const filteredFeatured =
    activeCategory === 'All'
      ? buyProperties.filter((p) => p.featured).slice(0, 6)
      : buyProperties.filter((p) => p.category === activeCategory).slice(0, 3);

  const latestDevelopments = developments
    .filter((d) => d.status === 'Upcoming' || d.status === 'Ongoing')
    .slice(0, 3);

  return (
    <PageTransition>
      <Hero />

      {/* Featured Properties */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Curated Portfolio</span>
              <h2 className="section-title">Discover Our Featured Properties</h2>
              <p className="section-subtitle">
                Handpicked residences across iconic coastal and metropolitan enclaves, selected
                for architectural distinction and lasting value.
              </p>
            </div>
            <Link to="/buy" className="btn btn-secondary">
              View All Listings
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="category-pills" role="tablist" aria-label="Featured property categories">
            {['All', ...PROPERTY_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`category-pill${activeCategory === cat ? ' active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="properties-grid">
            {filteredFeatured.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" style={{ background: 'var(--color-white)' }}>
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow eyebrow-beige">The Real Nest Standard</span>
            <h2 className="section-title">Why Discerning Clients Choose Us</h2>
            <p className="section-subtitle">
              We pair architectural curation with disciplined advisory so every decision feels
              calm, informed, and rewarding.
            </p>
          </div>

          <div className="feature-grid-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="feature-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="feature-icon-box">
                    <Icon size={25} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <div className="steps-surface">
            <div className="section-header-center" style={{ marginBottom: 40 }}>
              <span className="eyebrow">Simple 3-Step Process</span>
              <h2 className="section-title">How Real Nest Works</h2>
              <p className="section-subtitle">
                From your first shortlist to closing day, our streamlined workflow removes
                friction at every stage.
              </p>
            </div>

            <div className="steps-grid">
              {HOW_IT_WORKS_STEPS.map((step, idx) => (
                <motion.div
                  key={step.num}
                  className="step-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                >
                  <div className="step-number">{step.num}</div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ background: 'var(--color-white)' }}>
        <div className="container">
          <div className="section-header-center">
            <span className="eyebrow">Client Stories</span>
            <h2 className="section-title">Trusted by Thousands of Homeowners</h2>
            <p className="section-subtitle">
              Hear directly from buyers, sellers, and residents who partnered with Real Nest.
            </p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((t, idx) => (
              <motion.article
                key={t.id}
                className="testimonial-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div>
                  <div className="testimonial-stars" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={17} fill="#E2A93B" color="#E2A93B" />
                    ))}
                  </div>
                  <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
                </div>

                <div className="testimonial-author">
                  <TestimonialAvatar src={t.avatar} name={t.name} />
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Developments */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow eyebrow-beige">Architectural Pipeline</span>
              <h2 className="section-title">Latest Developments</h2>
              <p className="section-subtitle">
                Reserve early residence allocations in our upcoming and ongoing signature projects.
              </p>
            </div>
            <Link to="/developments" className="btn btn-secondary">
              Explore All Developments
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="developments-grid">
            {latestDevelopments.map((dev, idx) => (
              <motion.article
                key={dev.id}
                className="dev-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div className="dev-card-media">
                  <img src={dev.image} alt={dev.name} loading="lazy" />
                  <span className={`dev-status-badge ${dev.status.toLowerCase()}`}>
                    {dev.status}
                  </span>
                </div>
                <div className="dev-card-body">
                  <div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: 6 }}>{dev.name}</h3>
                    <p className="property-card-location" style={{ marginBottom: 12 }}>
                      <MapPin size={15} color="#7896B0" />
                      {dev.location}
                    </p>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                      {dev.description}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: 14,
                      borderTop: '1px solid var(--color-border)',
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)', display: 'block' }}>
                        Starting From
                      </span>
                      <strong style={{ fontSize: '1.08rem', fontFamily: 'var(--font-display)' }}>
                        {formatPrice(dev.startingPrice)}
                      </strong>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setSelectedDev(dev)}
                    >
                      Explore Project
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-sm" style={{ paddingBottom: 92 }}>
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner-content">
              <h2>Ready to Find Your Dream Property?</h2>
              <p>
                Browse verified luxury residences or speak privately with a Real Nest senior
                advisor to curate tailored viewings.
              </p>
            </div>
            <div className="cta-banner-actions">
              <Link
                to="/buy"
                className="btn btn-lg"
                style={{ background: '#FFFFFF', color: '#080808' }}
              >
                Explore Properties
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="btn btn-lg"
                style={{
                  background: 'rgba(255,255,255,0.14)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255,255,255,0.34)',
                }}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Modal
        isOpen={Boolean(selectedDev)}
        onClose={() => setSelectedDev(null)}
        title={selectedDev?.name}
        maxWidth={600}
      >
        {selectedDev && (
          <div>
            <img
              src={selectedDev.image}
              alt={selectedDev.name}
              style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: 16, marginBottom: 18 }}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
              <span className="eyebrow" style={{ marginBottom: 0 }}>{selectedDev.status}</span>
              <span className="eyebrow eyebrow-beige" style={{ marginBottom: 0 }}>
                <Calendar size={13} /> {selectedDev.completion}
              </span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 18, lineHeight: 1.65 }}>
              {selectedDev.description}
            </p>
            <div className="specs-table" style={{ marginBottom: 20 }}>
              <div className="spec-row"><span>Location</span><span>{selectedDev.location}</span></div>
              <div className="spec-row"><span>Architect</span><span>{selectedDev.architect}</span></div>
              <div className="spec-row"><span>Inventory</span><span>{selectedDev.units}</span></div>
              <div className="spec-row"><span>Starting Price</span><span>{formatPrice(selectedDev.startingPrice)}</span></div>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link
                to="/contact"
                className="btn btn-primary"
                onClick={() => setSelectedDev(null)}
                style={{ flex: 1 }}
              >
                Request Private Prospectus
              </Link>
              <Link
                to="/developments"
                className="btn btn-secondary"
                onClick={() => setSelectedDev(null)}
              >
                All Developments
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </PageTransition>
  );
}
