import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Heart,
  Share2,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Waves,
  Car,
  Trees,
  Wind,
  Shield,
  Dumbbell,
  Sun,
  Wifi,
  Phone,
  Mail,
  Calendar,
  MessageSquare,
  X,
  Compass,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PropertyCard from '../components/PropertyCard';
import Modal from '../components/Modal';
import { properties, formatPrice } from '../data/properties';
import { getAgentById } from '../data/agents';
import { useRealNest } from '../context/RealNestContext';

const AMENITY_ICON_MAP = {
  'Swimming Pool': Waves,
  Parking: Car,
  Garden: Trees,
  'Air Conditioning': Wind,
  Security: Shield,
  Gym: Dumbbell,
  Balcony: Sun,
  'Wi-Fi': Wifi,
};

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite, addToast } = useRealNest();

  const property = useMemo(
    () => properties.find((p) => p.id === id) || properties[0],
    [id]
  );

  const agent = useMemo(() => getAgentById(property.agentId), [property.agentId]);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [visitModalOpen, setVisitModalOpen] = useState(false);

  // Form states for Contact Agent & Schedule Visit
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [visitForm, setVisitForm] = useState({ name: '', email: '', date: '', time: '11:00 AM', tourType: 'In-Person Private Tour' });

  useEffect(() => {
    setActiveImageIdx(0);
    setContactForm({
      name: '',
      email: '',
      phone: '',
      message: `Hello ${agent.name.split(' ')[0]}, I would like more information regarding ${property.title}.`,
    });
  }, [property.id, property.title, agent.name]);

  useEffect(() => {
    if (!galleryModalOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setGalleryModalOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveImageIdx((i) => (i + 1) % property.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveImageIdx((i) => (i - 1 + property.images.length) % property.images.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [galleryModalOpen, property.images.length]);

  const similarProperties = useMemo(
    () =>
      properties
        .filter((p) => p.id !== property.id && p.listingType === property.listingType)
        .slice(0, 3),
    [property.id, property.listingType]
  );

  const fav = isFavorite(property.id);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: property.title, url: shareUrl });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        addToast('Property link copied to clipboard!', 'success');
      } else {
        addToast('Share link ready: ' + shareUrl, 'info');
      }
    } catch {
      addToast('Property link copied for sharing!', 'info');
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim()) {
      addToast('Please provide your name and email address.', 'error');
      return;
    }
    setContactModalOpen(false);
    addToast(`Inquiry sent to ${agent.name}. Expect a personal reply shortly.`, 'success');
  };

  const handleVisitSubmit = (e) => {
    e.preventDefault();
    if (!visitForm.name.trim() || !visitForm.email.trim() || !visitForm.date) {
      addToast('Please select a date and enter your contact details.', 'error');
      return;
    }
    setVisitModalOpen(false);
    addToast(
      `Private tour confirmed for ${visitForm.date} at ${visitForm.time} with ${agent.name}!`,
      'success'
    );
  };

  const nextImage = () =>
    setActiveImageIdx((i) => (i + 1) % property.images.length);
  const prevImage = () =>
    setActiveImageIdx((i) => (i - 1 + property.images.length) % property.images.length);

  return (
    <PageTransition>
      <div className="details-page">
        <div className="container">
          {/* Top Bar */}
          <div className="details-topbar">
            <button
              type="button"
              className="breadcrumb-back"
              onClick={() => navigate(property.listingType === 'rent' ? '/rent' : '/buy')}
            >
              <ArrowLeft size={18} />
              Back to {property.listingType === 'rent' ? 'Rentals' : 'Buy Listings'}
            </button>

            <div className="details-actions-bar">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => toggleFavorite(property.id, property.title)}
              >
                <Heart
                  size={16}
                  color={fav ? '#D94848' : 'currentColor'}
                  fill={fav ? '#D94848' : 'none'}
                />
                {fav ? 'Saved' : 'Save'}
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleShare}>
                <Share2 size={16} />
                Share
              </button>
            </div>
          </div>

          {/* Property Gallery */}
          <div className="gallery-grid">
            <div className="gallery-main">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImageIdx}
                  src={property.images[activeImageIdx]}
                  alt={`${property.title} view ${activeImageIdx + 1}`}
                  initial={{ opacity: 0.45 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.45 }}
                  transition={{ duration: 0.28 }}
                  onClick={() => setGalleryModalOpen(true)}
                />
              </AnimatePresence>

              <button
                type="button"
                className="gallery-nav-btn gallery-nav-prev"
                onClick={prevImage}
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="gallery-nav-btn gallery-nav-next"
                onClick={nextImage}
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>

              <button
                type="button"
                className="gallery-expand-btn"
                onClick={() => setGalleryModalOpen(true)}
              >
                <Expand size={15} />
                View All {property.images.length} Photos
              </button>
            </div>

            <div className="gallery-thumbs">
              {property.images.slice(0, 4).map((imgSrc, idx) => (
                <div
                  key={idx}
                  className={`gallery-thumb${activeImageIdx === idx ? ' active' : ''}`}
                  onClick={() => setActiveImageIdx(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveImageIdx(idx)}
                  aria-label={`Select photo ${idx + 1}`}
                >
                  <img src={imgSrc} alt={`${property.title} thumbnail ${idx + 1}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Main Details + Sticky Agent Card */}
          <div className="details-layout">
            <div>
              {/* Core Info Card */}
              <div className="details-card">
                <div className="details-header-row">
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
                      <span className="eyebrow" style={{ marginBottom: 0 }}>
                        {property.category}
                      </span>
                      <span className="eyebrow eyebrow-beige" style={{ marginBottom: 0 }}>
                        {property.listingType === 'rent'
                          ? property.availability || 'For Rent'
                          : 'For Sale'}
                      </span>
                    </div>
                    <h1 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', marginBottom: 8 }}>
                      {property.title}
                    </h1>
                    <p className="property-card-location" style={{ fontSize: '0.98rem' }}>
                      <MapPin size={17} color="#7896B0" />
                      <span>{property.location}</span>
                    </p>
                  </div>

                  <div style={{ textAlign: 'left' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block' }}>
                      {property.listingType === 'rent' ? 'Monthly Lease' : 'Asking Price'}
                    </span>
                    <div className="details-price">
                      {formatPrice(property.price, property.listingType)}
                    </div>
                  </div>
                </div>

                <div className="details-highlights">
                  <div className="highlight-box">
                    <BedDouble size={20} color="#7896B0" />
                    <span className="highlight-box-val">{property.bedrooms} Bedrooms</span>
                    <span className="highlight-box-lbl">Private Suites</span>
                  </div>
                  <div className="highlight-box">
                    <Bath size={20} color="#7896B0" />
                    <span className="highlight-box-val">{property.bathrooms} Bathrooms</span>
                    <span className="highlight-box-lbl">Spa Finishes</span>
                  </div>
                  <div className="highlight-box">
                    <Maximize2 size={20} color="#7896B0" />
                    <span className="highlight-box-val">
                      {property.area.toLocaleString()} sq ft
                    </span>
                    <span className="highlight-box-lbl">Interior Living</span>
                  </div>
                  <div className="highlight-box">
                    <Calendar size={20} color="#7896B0" />
                    <span className="highlight-box-val">Built {property.yearBuilt}</span>
                    <span className="highlight-box-lbl">Modern Spec</span>
                  </div>
                </div>

                <h2 style={{ fontSize: '1.3rem', marginBottom: 12 }}>Architectural Overview</h2>
                <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.78 }}>
                  {property.description}
                </p>
              </div>

              {/* Property Features / Amenities */}
              <div className="details-card">
                <h2 style={{ fontSize: '1.3rem', marginBottom: 18 }}>
                  Property Features &amp; Amenities
                </h2>
                <div className="amenities-grid">
                  {property.amenities.map((item) => {
                    const Icon = AMENITY_ICON_MAP[item] || Sun;
                    return (
                      <div key={item} className="amenity-item">
                        <span className="amenity-icon">
                          <Icon size={17} />
                        </span>
                        <span>{item}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Specifications */}
              <div className="details-card">
                <h2 style={{ fontSize: '1.3rem', marginBottom: 18 }}>Property Specifications</h2>
                <div className="specs-table">
                  <div className="spec-row">
                    <span>Reference ID</span>
                    <span>{property.id.toUpperCase()}</span>
                  </div>
                  <div className="spec-row">
                    <span>Property Category</span>
                    <span>{property.category}</span>
                  </div>
                  <div className="spec-row">
                    <span>Lot / Terrace</span>
                    <span>{property.lotSize}</span>
                  </div>
                  <div className="spec-row">
                    <span>Parking / Garage</span>
                    <span>{property.garage}</span>
                  </div>
                  <div className="spec-row">
                    <span>Year Built</span>
                    <span>{property.yearBuilt}</span>
                  </div>
                  <div className="spec-row">
                    <span>Listing Status</span>
                    <span>
                      {property.listingType === 'rent'
                        ? property.availability || 'Available'
                        : 'Verified Active'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Location & Nearby Facilities */}
              <div className="details-card">
                <h2 style={{ fontSize: '1.3rem', marginBottom: 8 }}>
                  Location &amp; Nearby Facilities
                </h2>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: 18, fontSize: '0.94rem' }}>
                  Positioned in {property.location} with effortless access to premier dining,
                  nature reserves, and private transit.
                </p>
                <div className="nearby-grid">
                  {property.nearby.map((place) => (
                    <div key={place.name} className="nearby-item">
                      <span style={{ display: 'flex', alignItems: 'center', gap: 9, fontWeight: 500, fontSize: '0.92rem' }}>
                        <Compass size={16} color="#7896B0" />
                        {place.name}
                      </span>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-primary-dark)' }}>
                        {place.distance}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Agent Contact Card */}
            <aside className="agent-sticky-card" aria-label="Listing advisor">
              <div className="agent-mini-header">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="agent-mini-avatar"
                />
                <div>
                  <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--color-primary-dark)', textTransform: 'uppercase' }}>
                    Listing Advisor
                  </span>
                  <h3 style={{ fontSize: '1.16rem', marginBlock: 2 }}>{agent.name}</h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                    {agent.experience} Experience
                  </p>
                </div>
              </div>

              <div className="agent-contact-lines">
                <div className="agent-contact-line">
                  <Phone size={16} color="#7896B0" />
                  <span>{agent.phone}</span>
                </div>
                <div className="agent-contact-line">
                  <Mail size={16} color="#7896B0" />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {agent.email}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => setContactModalOpen(true)}
                >
                  <MessageSquare size={17} />
                  Contact Agent
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ width: '100%' }}
                  onClick={() => setVisitModalOpen(true)}
                >
                  <Calendar size={17} />
                  Schedule a Visit
                </button>
                <Link
                  to="/agents"
                  className="btn btn-ghost btn-sm"
                  style={{ width: '100%' }}
                >
                  View All Senior Advisors
                </Link>
              </div>
            </aside>
          </div>

          {/* Similar Properties */}
          <section style={{ marginTop: 54 }}>
            <div className="section-header" style={{ marginBottom: 28 }}>
              <div>
                <span className="eyebrow">More Residences</span>
                <h2 style={{ fontSize: '1.9rem' }}>Similar Properties You May Like</h2>
              </div>
              <Link
                to={property.listingType === 'rent' ? '/rent' : '/buy'}
                className="btn btn-secondary btn-sm"
              >
                Explore All
              </Link>
            </div>
            <div className="properties-grid">
              {similarProperties.map((item, idx) => (
                <PropertyCard key={item.id} property={item} index={idx} />
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Mobile Fixed Bottom Contact Bar */}
      <div className="mobile-fixed-contact-bar">
        <div>
          <span style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', display: 'block' }}>
            {property.listingType === 'rent' ? 'Monthly Rent' : 'Price'}
          </span>
          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>
            {formatPrice(property.price, property.listingType)}
          </strong>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setVisitModalOpen(true)}
          >
            Schedule
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setContactModalOpen(true)}
          >
            Contact Agent
          </button>
        </div>
      </div>

      {/* Lightbox Gallery Modal */}
      <AnimatePresence>
        {galleryModalOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGalleryModalOpen(false)}
          >
            <motion.div
              className="gallery-modal-panel"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 14,
                }}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}>
                  {property.title} ({activeImageIdx + 1} / {property.images.length})
                </span>
                <button
                  type="button"
                  onClick={() => setGalleryModalOpen(false)}
                  aria-label="Close gallery"
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.14)',
                    color: '#FFFFFF',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <div style={{ position: 'relative' }}>
                <img
                  src={property.images[activeImageIdx]}
                  alt={`${property.title} fullscreen`}
                  className="gallery-modal-img"
                />
                <button
                  type="button"
                  className="gallery-nav-btn gallery-nav-prev"
                  onClick={prevImage}
                  aria-label="Previous gallery photo"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  className="gallery-nav-btn gallery-nav-next"
                  onClick={nextImage}
                  aria-label="Next gallery photo"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Agent Modal */}
      <Modal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        title={`Contact ${agent.name}`}
      >
        <form onSubmit={handleContactSubmit}>
          <div className="form-group">
            <label htmlFor="ca-name" className="form-label">Your Name</label>
            <input
              id="ca-name"
              type="text"
              className="form-control"
              placeholder="Alex Morgan"
              value={contactForm.name}
              onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
            />
          </div>
          <div className="form-grid-2">
            <div className="form-group">
              <label htmlFor="ca-email" className="form-label">Email Address</label>
              <input
                id="ca-email"
                type="email"
                className="form-control"
                placeholder="alex@domain.com"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="ca-phone" className="form-label">Phone Number</label>
              <input
                id="ca-phone"
                type="tel"
                className="form-control"
                placeholder="+1 (555) 234-5678"
                value={contactForm.phone}
                onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="ca-msg" className="form-label">Message</label>
            <textarea
              id="ca-msg"
              rows={4}
              className="form-control"
              value={contactForm.message}
              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Send Private Inquiry
          </button>
        </form>
      </Modal>

      {/* Schedule a Visit Modal */}
      <Modal
        isOpen={visitModalOpen}
        onClose={() => setVisitModalOpen(false)}
        title="Schedule a Private Visit"
      >
        <form onSubmit={handleVisitSubmit}>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: 16, fontSize: '0.92rem' }}>
            Reserve a dedicated showing at <strong>{property.title}</strong> hosted by {agent.name}.
          </p>
          <div className="form-grid-2">
            <div className="form-group">
              <label htmlFor="sv-name" className="form-label">Full Name</label>
              <input
                id="sv-name"
                type="text"
                className="form-control"
                placeholder="Your full name"
                value={visitForm.name}
                onChange={(e) => setVisitForm({ ...visitForm, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="sv-email" className="form-label">Email</label>
              <input
                id="sv-email"
                type="email"
                className="form-control"
                placeholder="you@domain.com"
                value={visitForm.email}
                onChange={(e) => setVisitForm({ ...visitForm, email: e.target.value })}
              />
            </div>
          </div>
          <div className="form-grid-2">
            <div className="form-group">
              <label htmlFor="sv-date" className="form-label">Preferred Date</label>
              <input
                id="sv-date"
                type="date"
                className="form-control"
                value={visitForm.date}
                onChange={(e) => setVisitForm({ ...visitForm, date: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label htmlFor="sv-time" className="form-label">Time Slot</label>
              <select
                id="sv-time"
                className="form-control"
                value={visitForm.time}
                onChange={(e) => setVisitForm({ ...visitForm, time: e.target.value })}
              >
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="04:30 PM">04:30 PM</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="sv-type" className="form-label">Tour Format</label>
            <select
              id="sv-type"
              className="form-control"
              value={visitForm.tourType}
              onChange={(e) => setVisitForm({ ...visitForm, tourType: e.target.value })}
            >
              <option value="In-Person Private Tour">In-Person Private Tour</option>
              <option value="Live Video Walkthrough">Live Video Walkthrough</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Confirm Private Showing
          </button>
        </form>
      </Modal>
    </PageTransition>
  );
}
