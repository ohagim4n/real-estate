import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Modal from '../components/Modal';
import heroVilla from '../assets/images/hero-villa.jpg';
import { useRealNest } from '../context/RealNestContext';

export default function Login() {
  const navigate = useNavigate();
  const { loginUser, addToast } = useRealNest();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState({});
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!password || password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const derivedName = email.split('@')[0].replace(/[._-]/g, ' ');
    const displayName = derivedName.replace(/\b\w/g, (c) => c.toUpperCase());

    loginUser({ name: displayName, email, rememberMe });
    navigate('/');
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (!resetEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail)) {
      addToast('Enter a valid email address for password reset.', 'error');
      return;
    }
    setForgotOpen(false);
    addToast(`Password reset instructions sent to ${resetEmail}.`, 'success');
    setResetEmail('');
  };

  return (
    <PageTransition>
      <section className="auth-page">
        <div className="container">
          <div className="auth-shell">
            <div className="auth-visual">
              <img src={heroVilla} alt="Modern architectural villa" />
              <div className="auth-visual-overlay" />
              <div className="auth-visual-content">
                <span className="hero-badge" style={{ marginBottom: 14 }}>
                  <span className="hero-badge-dot" />
                  Real Nest Private Client Portal
                </span>
                <h2 style={{ color: '#FFFFFF', fontSize: '2rem', marginBottom: 10 }}>
                  Welcome Back to Architectural Living
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.96rem' }}>
                  Access your saved residences, private showing schedules, and personalized
                  market alerts across all devices.
                </p>
              </div>
            </div>

            <div className="auth-form-panel">
              <h1 style={{ fontSize: '2rem', marginBottom: 8 }}>Sign In</h1>
              <p style={{ color: 'var(--color-text-secondary)', marginBottom: 28 }}>
                Enter your credentials to access your Real Nest account.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="login-email" className="form-label">Email Address</label>
                  <div style={{ position: 'relative' }}>
                    <Mail
                      size={17}
                      color="#768896"
                      style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
                    />
                    <input
                      id="login-email"
                      type="email"
                      className={`form-control${errors.email ? ' has-error' : ''}`}
                      style={{ paddingLeft: 42 }}
                      placeholder="you@domain.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                      }}
                    />
                  </div>
                  {errors.email && <span className="form-error-msg">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="login-password" className="form-label">Password</label>
                  <div style={{ position: 'relative' }}>
                    <Lock
                      size={17}
                      color="#768896"
                      style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}
                    />
                    <input
                      id="login-password"
                      type="password"
                      className={`form-control${errors.password ? ' has-error' : ''}`}
                      style={{ paddingLeft: 42 }}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password) setErrors((p) => ({ ...p, password: '' }));
                      }}
                    />
                  </div>
                  {errors.password && <span className="form-error-msg">{errors.password}</span>}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 24,
                    flexWrap: 'wrap',
                    gap: 10,
                  }}
                >
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    Remember Me
                  </label>

                  <button
                    type="button"
                    onClick={() => setForgotOpen(true)}
                    style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-primary-dark)' }}
                  >
                    Forgot Password?
                  </button>
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                  Login
                  <ArrowRight size={17} />
                </button>
              </form>

              <p
                style={{
                  marginTop: 24,
                  textAlign: 'center',
                  fontSize: '0.92rem',
                  color: 'var(--color-text-secondary)',
                }}
              >
                New to Real Nest?{' '}
                <Link
                  to="/register"
                  style={{ fontWeight: 700, color: 'var(--color-text)', textDecoration: 'underline' }}
                >
                  Create Account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Your Password"
      >
        <form onSubmit={handleResetPassword}>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: 16, fontSize: '0.92rem' }}>
            Enter your registered email address and we will send a secure reset link.
          </p>
          <div className="form-group">
            <label htmlFor="reset-email" className="form-label">Email Address</label>
            <input
              id="reset-email"
              type="email"
              className="form-control"
              placeholder="you@domain.com"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Send Reset Link
          </button>
        </form>
      </Modal>
    </PageTransition>
  );
}
