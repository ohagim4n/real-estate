import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { useRealNest } from '../context/RealNestContext';

export default function Contact() {
  const { addToast } = useRealNest();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Please enter a valid email address.';
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = 'Message must be at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      addToast('Please check the highlighted fields.', 'error');
      return;
    }
    setSent(true);
    addToast('Thank you! Your message has been delivered to our concierge desk.', 'success');
  };

  const updateField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  return (
    <PageTransition>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">Concierge Desk</span>
          <h1 className="page-banner-title">Get in Touch With Real Nest</h1>
          <p className="page-banner-desc">
            Whether you are scheduling a private estate tour or seeking a market valuation, our
            senior advisors are ready to assist.
          </p>
        </div>
      </section>

      <section className="section-sm" style={{ paddingBottom: 92 }}>
        <div className="container">
          <div className="split-grid-2" style={{ alignItems: 'start' }}>
            {/* Contact Info + Map Placeholder */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div className="details-card" style={{ marginBottom: 0 }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: 18 }}>Headquarters &amp; Direct Lines</h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div className="agent-contact-line" style={{ padding: 16 }}>
                    <Phone size={20} color="#7896B0" />
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>Phone Number</div>
                      <strong>+1 (310) 842-9900</strong>
                    </div>
                  </div>

                  <div className="agent-contact-line" style={{ padding: 16 }}>
                    <Mail size={20} color="#7896B0" />
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>Company Email</div>
                      <strong>concierge@realnest.com</strong>
                    </div>
                  </div>

                  <div className="agent-contact-line" style={{ padding: 16 }}>
                    <MapPin size={20} color="#7896B0" />
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>Office Location</div>
                      <strong>450 Wilshire Blvd, Suite 1200, Beverly Hills, CA 90212</strong>
                    </div>
                  </div>

                  <div className="agent-contact-line" style={{ padding: 16 }}>
                    <Clock size={20} color="#7896B0" />
                    <div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>Advisory Hours</div>
                      <strong>Mon – Sun: 9:00 AM – 7:00 PM PST</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="map-placeholder" aria-label="Office location map preview">
                <div className="map-grid-lines" />
                <div className="map-pin-card">
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      background: 'var(--color-btn-black)',
                      color: '#FFFFFF',
                      display: 'grid',
                      placeItems: 'center',
                      margin: '0 auto 12px',
                    }}
                  >
                    <MapPin size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: 4 }}>Real Nest Flagship Gallery</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
                    450 Wilshire Blvd, Beverly Hills, CA
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="form-card">
              {sent ? (
                <div style={{ textAlign: 'center', paddingBlock: 42 }}>
                  <div
                    className="empty-state-icon"
                    style={{ background: 'var(--color-success-bg)', color: 'var(--color-success)' }}
                  >
                    <CheckCircle2 size={36} />
                  </div>
                  <h2 style={{ fontSize: '1.65rem', marginBottom: 10 }}>Message Sent Successfully</h2>
                  <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24 }}>
                    Thank you, <strong>{form.name}</strong>. An advisor will reply to{' '}
                    <strong>{form.email}</strong> within a few hours.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: '', email: '', subject: '', message: '' });
                    }}
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <>
                  <h2 style={{ fontSize: '1.65rem', marginBottom: 8 }}>Send Us a Message</h2>
                  <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24, fontSize: '0.94rem' }}>
                    Complete the form below and our client relations team will connect you with
                    the right specialist.
                  </p>

                  <form onSubmit={handleSubmit} noValidate>
                    <div className="form-group">
                      <label htmlFor="contact-name" className="form-label">Full Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        className={`form-control${errors.name ? ' has-error' : ''}`}
                        placeholder="Your name"
                        value={form.name}
                        onChange={updateField('name')}
                      />
                      {errors.name && <span className="form-error-msg">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-email" className="form-label">Email Address</label>
                      <input
                        id="contact-email"
                        type="email"
                        className={`form-control${errors.email ? ' has-error' : ''}`}
                        placeholder="you@domain.com"
                        value={form.email}
                        onChange={updateField('email')}
                      />
                      {errors.email && <span className="form-error-msg">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-subject" className="form-label">Subject</label>
                      <input
                        id="contact-subject"
                        type="text"
                        className={`form-control${errors.subject ? ' has-error' : ''}`}
                        placeholder="Private viewing, valuation, or partnership"
                        value={form.subject}
                        onChange={updateField('subject')}
                      />
                      {errors.subject && <span className="form-error-msg">{errors.subject}</span>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-message" className="form-label">Message</label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        className={`form-control${errors.message ? ' has-error' : ''}`}
                        placeholder="Tell us about your ideal location, budget, or questions..."
                        value={form.message}
                        onChange={updateField('message')}
                      />
                      {errors.message && <span className="form-error-msg">{errors.message}</span>}
                    </div>

                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                      <Send size={17} />
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
