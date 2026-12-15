import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  TrendingUp,
  Camera,
  ShieldCheck,
  UploadCloud,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { PROPERTY_CATEGORIES } from '../data/properties';
import { useRealNest } from '../context/RealNestContext';

const SELL_BENEFITS = [
  {
    icon: TrendingUp,
    title: 'Precision Market Valuation',
    desc: 'Data-backed pricing strategy engineered to maximize net sale proceeds within your ideal timeline.',
  },
  {
    icon: Camera,
    title: 'Editorial Media Production',
    desc: 'Architectural photography, twilight drone films, and bespoke digital brochures showcase every angle.',
  },
  {
    icon: ShieldCheck,
    title: 'Qualified Private Showings',
    desc: 'Every prospective buyer is pre-vetted by our advisory desk before stepping onto your property.',
  },
];

const SELL_PROCESS = [
  { step: '01', title: 'Submit Property Details', desc: 'Share your residence specs and upload photos in under 3 minutes.' },
  { step: '02', title: 'Private Appraisal', desc: 'Receive a tailored comparative market analysis within 24 hours.' },
  { step: '03', title: 'Global Launch & Closing', desc: 'Connect with our global buyer network and close with confidence.' },
];

export default function Sell() {
  const [searchParams] = useSearchParams();
  const { addToast } = useRealNest();

  const [form, setForm] = useState({
    title: '',
    location: searchParams.get('location') || '',
    propertyType: searchParams.get('type') || 'Luxury Villas',
    expectedPrice: '',
    bedrooms: '',
    bathrooms: '',
    size: '',
    description: '',
    contactName: '',
    email: '',
    phone: '',
  });
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    setUploadedFiles(files.map((f) => f.name));
  };

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'Property title is required.';
    if (!form.location.trim()) next.location = 'Location is required.';
    if (!form.expectedPrice || Number(form.expectedPrice) <= 0)
      next.expectedPrice = 'Enter a valid expected price.';
    if (!form.bedrooms) next.bedrooms = 'Enter bedrooms count.';
    if (!form.bathrooms) next.bathrooms = 'Enter bathrooms count.';
    if (!form.size) next.size = 'Enter property size in sq ft.';
    if (!form.description.trim() || form.description.trim().length < 20)
      next.description = 'Please enter at least 20 characters describing your property.';
    if (!form.contactName.trim()) next.contactName = 'Contact name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Enter a valid email address.';
    if (!form.phone.trim()) next.phone = 'Phone number is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      addToast('Please complete all highlighted fields before submitting.', 'error');
      return;
    }
    setSubmitted(true);
    addToast('Property submission received! A Real Nest specialist will contact you within 24 hours.', 'success');
  };

  const setField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  return (
    <PageTransition>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow eyebrow-beige">Seller Advisory</span>
          <h1 className="page-banner-title">Sell Your Property With Confidence</h1>
          <p className="page-banner-desc">
            Get the best value for your property with our expert real estate team.
          </p>
        </div>
      </section>

      {/* Why Sell With Us */}
      <section className="section-sm">
        <div className="container">
          <div className="section-header-center" style={{ marginBottom: 36 }}>
            <span className="eyebrow">Why Sell With Us</span>
            <h2 className="section-title" style={{ fontSize: '2.1rem' }}>
              Architectural Marketing That Elevates Value
            </h2>
          </div>

          <div className="steps-grid">
            {SELL_BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="feature-card">
                  <div className="feature-icon-box">
                    <Icon size={24} />
                  </div>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selling Process */}
      <section className="section-sm">
        <div className="container">
          <div className="steps-surface" style={{ padding: '44px 36px' }}>
            <div style={{ marginBottom: 28 }}>
              <span className="eyebrow">Seamless Selling Process</span>
              <h2 style={{ fontSize: '1.85rem' }}>From Valuation to Closing</h2>
            </div>
            <div className="steps-grid">
              {SELL_PROCESS.map((item) => (
                <div key={item.step} className="step-card">
                  <div className="step-number">{item.step}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Property Submission Form */}
      <section className="section-sm" style={{ paddingBottom: 92 }}>
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="form-card">
            {submitted ? (
              <div style={{ textAlign: 'center', paddingBlock: 36 }}>
                <div
                  className="empty-state-icon"
                  style={{ background: 'var(--color-success-bg)', color: 'var(--color-success)' }}
                >
                  <CheckCircle2 size={36} />
                </div>
                <h2 style={{ fontSize: '1.8rem', marginBottom: 10 }}>
                  Listing Submission Received
                </h2>
                <p style={{ color: 'var(--color-text-secondary)', maxWidth: 480, margin: '0 auto 24px' }}>
                  Thank you, <strong>{form.contactName}</strong>. Our senior valuation desk has
                  received <strong>{form.title}</strong> and will reach out to {form.email} shortly.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setSubmitted(false);
                    setUploadedFiles([]);
                    setForm({
                      title: '',
                      location: '',
                      propertyType: 'Luxury Villas',
                      expectedPrice: '',
                      bedrooms: '',
                      bathrooms: '',
                      size: '',
                      description: '',
                      contactName: '',
                      email: '',
                      phone: '',
                    });
                  }}
                >
                  Submit Another Property
                </button>
              </div>
            ) : (
              <>
                <div style={{ marginBottom: 28 }}>
                  <span className="eyebrow">
                    <Sparkles size={13} />
                    List With Real Nest
                  </span>
                  <h2 style={{ fontSize: '1.75rem', marginBottom: 6 }}>
                    Property Submission Form
                  </h2>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.94rem' }}>
                    Provide your property specifications below to initiate a confidential valuation.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label htmlFor="sell-title" className="form-label">Property Title</label>
                      <input
                        id="sell-title"
                        type="text"
                        className={`form-control${errors.title ? ' has-error' : ''}`}
                        placeholder="e.g., Modern Glass Villa in Malibu"
                        value={form.title}
                        onChange={setField('title')}
                      />
                      {errors.title && <span className="form-error-msg">{errors.title}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="sell-location" className="form-label">Location</label>
                      <input
                        id="sell-location"
                        type="text"
                        className={`form-control${errors.location ? ' has-error' : ''}`}
                        placeholder="City, State"
                        value={form.location}
                        onChange={setField('location')}
                      />
                      {errors.location && <span className="form-error-msg">{errors.location}</span>}
                    </div>
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label htmlFor="sell-type" className="form-label">Property Type</label>
                      <select
                        id="sell-type"
                        className="form-control"
                        value={form.propertyType}
                        onChange={setField('propertyType')}
                      >
                        {PROPERTY_CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="sell-price" className="form-label">Expected Price (USD)</label>
                      <input
                        id="sell-price"
                        type="number"
                        className={`form-control${errors.expectedPrice ? ' has-error' : ''}`}
                        placeholder="e.g., 2500000"
                        value={form.expectedPrice}
                        onChange={setField('expectedPrice')}
                      />
                      {errors.expectedPrice && (
                        <span className="form-error-msg">{errors.expectedPrice}</span>
                      )}
                    </div>
                  </div>

                  <div className="steps-grid" style={{ gap: 16 }}>
                    <div className="form-group">
                      <label htmlFor="sell-beds" className="form-label">Bedrooms</label>
                      <input
                        id="sell-beds"
                        type="number"
                        min="1"
                        className={`form-control${errors.bedrooms ? ' has-error' : ''}`}
                        placeholder="4"
                        value={form.bedrooms}
                        onChange={setField('bedrooms')}
                      />
                      {errors.bedrooms && <span className="form-error-msg">{errors.bedrooms}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="sell-baths" className="form-label">Bathrooms</label>
                      <input
                        id="sell-baths"
                        type="number"
                        min="1"
                        className={`form-control${errors.bathrooms ? ' has-error' : ''}`}
                        placeholder="4"
                        value={form.bathrooms}
                        onChange={setField('bathrooms')}
                      />
                      {errors.bathrooms && <span className="form-error-msg">{errors.bathrooms}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="sell-size" className="form-label">Property Size (sq ft)</label>
                      <input
                        id="sell-size"
                        type="number"
                        min="200"
                        className={`form-control${errors.size ? ' has-error' : ''}`}
                        placeholder="3800"
                        value={form.size}
                        onChange={setField('size')}
                      />
                      {errors.size && <span className="form-error-msg">{errors.size}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="sell-desc" className="form-label">Property Description</label>
                    <textarea
                      id="sell-desc"
                      rows={4}
                      className={`form-control${errors.description ? ' has-error' : ''}`}
                      placeholder="Highlight architectural details, recent renovations, views, and amenities..."
                      value={form.description}
                      onChange={setField('description')}
                    />
                    {errors.description && (
                      <span className="form-error-msg">{errors.description}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <span className="form-label">Property Image Upload</span>
                    <label htmlFor="sell-images" className="upload-dropzone">
                      <UploadCloud size={28} color="#5D7C97" style={{ margin: '0 auto 8px' }} />
                      <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>
                        Click to select property images (JPG, PNG)
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: 4 }}>
                        {uploadedFiles.length > 0
                          ? `Selected: ${uploadedFiles.join(', ')}`
                          : 'Up to 10 high-resolution architectural photos'}
                      </div>
                      <input
                        id="sell-images"
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                      />
                    </label>
                  </div>

                  <div className="steps-grid" style={{ gap: 16, marginTop: 8 }}>
                    <div className="form-group">
                      <label htmlFor="sell-contact-name" className="form-label">Contact Name</label>
                      <input
                        id="sell-contact-name"
                        type="text"
                        className={`form-control${errors.contactName ? ' has-error' : ''}`}
                        placeholder="Full name"
                        value={form.contactName}
                        onChange={setField('contactName')}
                      />
                      {errors.contactName && (
                        <span className="form-error-msg">{errors.contactName}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="sell-email" className="form-label">Email Address</label>
                      <input
                        id="sell-email"
                        type="email"
                        className={`form-control${errors.email ? ' has-error' : ''}`}
                        placeholder="name@domain.com"
                        value={form.email}
                        onChange={setField('email')}
                      />
                      {errors.email && <span className="form-error-msg">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="sell-phone" className="form-label">Phone Number</label>
                      <input
                        id="sell-phone"
                        type="tel"
                        className={`form-control${errors.phone ? ' has-error' : ''}`}
                        placeholder="+1 (310) 555-0194"
                        value={form.phone}
                        onChange={setField('phone')}
                      />
                      {errors.phone && <span className="form-error-msg">{errors.phone}</span>}
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 8 }}>
                    Submit Property for Valuation
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
