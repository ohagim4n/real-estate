import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Building2, Check, ArrowUpRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Modal from '../components/Modal';
import { developments } from '../data/developments';
import { formatPrice } from '../data/properties';
import { useRealNest } from '../context/RealNestContext';

const STATUS_TABS = ['All', 'Upcoming', 'Ongoing', 'Completed'];

export default function Developments() {
  const [activeStatus, setActiveStatus] = useState('All');
  const [selectedDev, setSelectedDev] = useState(null);
  const { addToast } = useRealNest();

  const filteredDevs =
    activeStatus === 'All'
      ? developments
      : developments.filter((d) => d.status === activeStatus);

  return (
    <PageTransition>
      <section className="page-banner page-banner-dark">
        <div className="container">
          <span
            className="eyebrow"
            style={{ background: 'rgba(255,255,255,0.16)', color: '#FFFFFF' }}
          >
            New Architectural Portfolio
          </span>
          <h1 className="page-banner-title">Explore Our Latest Developments</h1>
          <p className="page-banner-desc">
            Discover upcoming flagship towers, ongoing gated estates, and completed turnkey
            architectural communities curated by Real Nest.
          </p>
        </div>
      </section>

      <section className="section-sm" style={{ paddingBottom: 92 }}>
        <div className="container">
          <div className="category-pills" role="tablist" aria-label="Development status filter">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeStatus === tab}
                className={`category-pill${activeStatus === tab ? ' active' : ''}`}
                onClick={() => setActiveStatus(tab)}
              >
                {tab === 'All' ? 'All Projects' : `${tab} Projects`}
              </button>
            ))}
          </div>

          <div className="developments-grid">
            {filteredDevs.map((dev, idx) => (
              <motion.article
                key={dev.id}
                className="dev-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.42, delay: idx * 0.06 }}
              >
                <div className="dev-card-media">
                  <img src={dev.image} alt={dev.name} loading="lazy" />
                  <span className={`dev-status-badge ${dev.status.toLowerCase()}`}>
                    {dev.status}
                  </span>
                </div>

                <div className="dev-card-body">
                  <div>
                    <h2 style={{ fontSize: '1.24rem', marginBottom: 6 }}>{dev.name}</h2>
                    <p className="property-card-location" style={{ marginBottom: 12 }}>
                      <MapPin size={15} color="#7896B0" />
                      <span>{dev.location}</span>
                    </p>
                    <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.91rem', lineHeight: 1.6 }}>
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
                        Starting Price
                      </span>
                      <strong style={{ fontSize: '1.1rem', fontFamily: 'var(--font-display)' }}>
                        {formatPrice(dev.startingPrice)}
                      </strong>
                    </div>

                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setSelectedDev(dev)}
                    >
                      Explore Project
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Modal
        isOpen={Boolean(selectedDev)}
        onClose={() => setSelectedDev(null)}
        title={selectedDev?.name}
        maxWidth={620}
      >
        {selectedDev && (
          <div>
            <img
              src={selectedDev.image}
              alt={selectedDev.name}
              style={{ width: '100%', height: 250, objectFit: 'cover', borderRadius: 18, marginBottom: 18 }}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
              <span className="eyebrow" style={{ marginBottom: 0 }}>{selectedDev.status} Project</span>
              <span className="eyebrow eyebrow-beige" style={{ marginBottom: 0 }}>
                <Calendar size={13} /> {selectedDev.completion}
              </span>
              <span className="eyebrow" style={{ marginBottom: 0 }}>
                <Building2 size={13} /> {selectedDev.units}
              </span>
            </div>

            <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: 18 }}>
              {selectedDev.description}
            </p>

            <h4 style={{ fontSize: '1rem', marginBottom: 10 }}>Signature Highlights</h4>
            <div className="nearby-grid" style={{ marginBottom: 22 }}>
              {selectedDev.highlights.map((h) => (
                <div key={h} className="nearby-item">
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.9rem', fontWeight: 500 }}>
                    <Check size={16} color="#1B7F5A" /> {h}
                  </span>
                </div>
              ))}
            </div>

            <div className="specs-table" style={{ marginBottom: 22 }}>
              <div className="spec-row"><span>Location</span><span>{selectedDev.location}</span></div>
              <div className="spec-row"><span>Lead Architect</span><span>{selectedDev.architect}</span></div>
              <div className="spec-row"><span>Starting From</span><span>{formatPrice(selectedDev.startingPrice)}</span></div>
              <div className="spec-row"><span>Target Delivery</span><span>{selectedDev.completion}</span></div>
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={() => {
                  addToast(`Brochure & floorplans for ${selectedDev.name} sent to your request queue.`, 'success');
                  setSelectedDev(null);
                }}
              >
                Download Floorplans &amp; Brochure
              </button>
              <Link
                to="/contact"
                className="btn btn-secondary"
                onClick={() => setSelectedDev(null)}
              >
                Book Sales Gallery
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </PageTransition>
  );
}
