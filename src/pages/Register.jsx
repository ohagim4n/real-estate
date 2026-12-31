import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Lock, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import propApartment from '../assets/images/prop-apartment.jpg';
import { useRealNest } from '../context/RealNestContext';

export default function Register() {
  const navigate = useNavigate();
  const { loginUser, addToast } = useRealNest();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});

  const updateField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Enter a valid email address.';
    if (!form.phone.trim()) next.phone = 'Phone number is required.';
    if (!form.password || form.password.length < 6)
      next.password = 'Password must be at least 6 characters.';
    if (form.confirmPassword !== form.password)
      next.confirmPassword = 'Passwords do not match.';

    setErrors(next);
    if (Object.keys(next).length > 0) {
      addToast('Please review the highlighted fields.', 'error');
      return;
    }

    loginUser({ name: form.fullName.trim(), email: form.email.trim(), phone: form.phone.trim() });
    navigate('/');
  };

  return (
    <PageTransition>
      <section className="auth-page">
        <div className="container">
          <div className="auth-shell">
            <div className="auth-visual">
              <img src={propApartment} alt="Modern luxury residential tower" />
              <div className="auth-visual-overlay" />
              <div className="auth-visual-content">
                <span className="hero-badge" style={{ marginBottom: 14 }}>
                  <span className="hero-badge-dot" />
                  Complimentary Private Membership
                </span>
                <h2 style={{ color: '#FFFFFF', fontSize: '2rem', marginBottom: 10 }}>
                  Begin Your Real Nest Journey
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.96rem' }}>
                  Save favorite estates, request private floorplans, and connect directly with
                  our global luxury advisors.
                </p>
              </div>
            </div>

            <div className="auth-form-panel">
              <h1 style={{ fontSize: '2rem', marginBottom: 8 }}>Create Account</h1>
              <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24 }}>
                Register in seconds for personalized architectural alerts.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="reg-name" className="form-label">Full Name</label>
                  <div style={{ position: 'relative' }}>
                    <User size={17} color="#768896" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                      id="reg-name"
                      type="text"
                      className={`form-control${errors.fullName ? ' has-error' : ''}`}
                      style={{ paddingLeft: 42 }}
                      placeholder="Alex Morgan"
                      value={form.fullName}
                      onChange={updateField('fullName')}
                    />
                  </div>
                  {errors.fullName && <span className="form-error-msg">{errors.fullName}</span>}
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="reg-email" className="form-label">Email Address</label>
                    <div style={{ position: 'relative' }}>
                      <Mail size={17} color="#768896" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                      <input
                        id="reg-email"
                        type="email"
                        className={`form-control${errors.email ? ' has-error' : ''}`}
                        style={{ paddingLeft: 42 }}
                        placeholder="you@domain.com"
                        value={form.email}
                        onChange={updateField('email')}
                      />
                    </div>
                    {errors.email && <span className="form-error-msg">{errors.email}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="reg-phone" className="form-label">Phone Number</label>
                    <div style={{ position: 'relative' }}>
                      <Phone size={17} color="#768896" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                      <input
                        id="reg-phone"
                        type="tel"
                        className={`form-control${errors.phone ? ' has-error' : ''}`}
                        style={{ paddingLeft: 42 }}
                        placeholder="+1 (310) 555-0148"
                        value={form.phone}
                        onChange={updateField('phone')}
                      />
                    </div>
                    {errors.phone && <span className="form-error-msg">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="form-group">
                    <label htmlFor="reg-pass" className="form-label">Password</label>
                    <div style={{ position: 'relative' }}>
                      <Lock size={17} color="#768896" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                      <input
                        id="reg-pass"
                        type="password"
                        className={`form-control${errors.password ? ' has-error' : ''}`}
                        style={{ paddingLeft: 42 }}
                        placeholder="Min 6 chars"
                        value={form.password}
                        onChange={updateField('password')}
                      />
                    </div>
                    {errors.password && <span className="form-error-msg">{errors.password}</span>}
                  </div>

                  <div className="form-group">
                    <label htmlFor="reg-confirm" className="form-label">Confirm Password</label>
                    <div style={{ position: 'relative' }}>
                      <Lock size={17} color="#768896" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
                      <input
                        id="reg-confirm"
                        type="password"
                        className={`form-control${errors.confirmPassword ? ' has-error' : ''}`}
                        style={{ paddingLeft: 42 }}
                        placeholder="Repeat password"
                        value={form.confirmPassword}
                        onChange={updateField('confirmPassword')}
                      />
                    </div>
                    {errors.confirmPassword && (
                      <span className="form-error-msg">{errors.confirmPassword}</span>
                    )}
                  </div>
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 8 }}>
                  Register
                  <ArrowRight size={17} />
                </button>
              </form>

              <p
                style={{
                  marginTop: 22,
                  textAlign: 'center',
                  fontSize: '0.92rem',
                  color: 'var(--color-text-secondary)',
                }}
              >
                Already have an account?{' '}
                <Link
                  to="/login"
                  style={{ fontWeight: 700, color: 'var(--color-text)', textDecoration: 'underline' }}
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
