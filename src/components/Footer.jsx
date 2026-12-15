import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
} from 'lucide-react';
import { useRealNest } from '../context/RealNestContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { addToast } = useRealNest();

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      addToast('Please enter a valid email address to subscribe.', 'error');
      return;
    }
    addToast('Subscribed! You will receive curated Real Nest listings weekly.', 'success');
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ marginBottom: 16 }}>
              <span className="brand-mark">
                <Building2 size={20} strokeWidth={2.2} />
              </span>
              <span style={{ color: '#FFFFFF', fontSize: '1.3rem', fontWeight: 700 }}>
                Real Nest
              </span>
            </Link>
            <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.93rem', maxWidth: 320, lineHeight: 1.7 }}>
              An international luxury real estate brokerage connecting discerning buyers, sellers,
              and investors with architecturally remarkable residences.
            </p>
            <div className="social-links" aria-label="Social media">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Instagram"
              >
                <Instagram size={17} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Twitter"
              >
                <Twitter size={17} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="YouTube"
              >
                <Youtube size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/buy">Buy Properties</Link></li>
              <li><Link to="/rent">Rent Properties</Link></li>
              <li><Link to="/sell">Sell Your Property</Link></li>
              <li><Link to="/agents">Expert Agents</Link></li>
              <li><Link to="/developments">Developments</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Property Categories</h4>
            <ul className="footer-links">
              <li><Link to="/buy?type=Luxury%20Villas">Luxury Villas</Link></li>
              <li><Link to="/buy?type=Modern%20Apartments">Modern Apartments</Link></li>
              <li><Link to="/buy?type=Family%20Houses">Family Houses</Link></li>
              <li><Link to="/buy?type=Premium%20Penthouses">Premium Penthouses</Link></li>
              <li><Link to="/rent">Luxury Rentals</Link></li>
              <li><Link to="/developments">New Developments</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Contact &amp; Newsletter</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20, fontSize: '0.9rem', color: 'rgba(255,255,255,0.75)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <MapPin size={16} color="#7896B0" />
                450 Wilshire Blvd, Suite 1200, Beverly Hills, CA
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Phone size={16} color="#7896B0" />
                +1 (310) 842-9900
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Mail size={16} color="#7896B0" />
                concierge@realnest.com
              </span>
            </div>

            <p style={{ fontSize: '0.86rem', color: 'rgba(255,255,255,0.72)' }}>
              Subscribe to receive off-market listings and architectural market insights.
            </p>
            <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
              <input
                type="email"
                className="newsletter-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Newsletter email"
              />
              <button
                type="submit"
                className="btn btn-soft-blue btn-sm"
                aria-label="Subscribe"
                style={{ height: 46, paddingInline: 18 }}
              >
                <ArrowRight size={17} />
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Real Nest International Realty. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 20 }}>
            <Link to="/about">Privacy Policy</Link>
            <Link to="/about">Terms of Service</Link>
            <Link to="/contact">Advisory Desk</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
