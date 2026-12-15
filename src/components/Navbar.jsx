import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, Heart, Menu, X, ChevronRight, LogOut, User, Sun, Moon } from 'lucide-react';
import { useRealNest } from '../context/RealNestContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Buy', to: '/buy' },
  { label: 'Rent', to: '/rent' },
  { label: 'Sell', to: '/sell' },
  { label: 'Agents', to: '/agents' },
  { label: 'Developments', to: '/developments' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const { favorites, user, logoutUser, theme, toggleTheme } = useRealNest();

  const isLightHeroPage = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navClass = [
    'navbar',
    isLightHeroPage ? 'navbar--light-hero' : 'navbar--solid',
    scrolled ? 'navbar--scrolled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header className={navClass}>
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" aria-label="Real Nest Home">
            <span className="brand-mark">
              <Building2 size={20} strokeWidth={2.2} />
            </span>
            <span className="brand-text">Real Nest</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Link
              to="/buy?favorites=true"
              className="nav-fav-pill"
              aria-label={`Saved properties (${favorites.length})`}
              title="View saved properties"
            >
              <Heart size={18} />
              {favorites.length > 0 && (
                <span className="nav-fav-badge">{favorites.length}</span>
              )}
            </Link>

            {user ? (
              <>
                <span
                  className="nav-login-btn"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                >
                  <User size={15} />
                  {user.name.split(' ')[0]}
                </span>
                <button
                  type="button"
                  onClick={logoutUser}
                  className="btn btn-primary btn-sm nav-register-btn"
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="nav-login-btn">
                Login
              </Link>
            )}

            <button
              type="button"
              className="nav-theme-pill"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to White Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              type="button"
              className="nav-hamburger"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={21} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              aria-label="Mobile navigation"
            >
              <div>
                <div className="mobile-drawer-header">
                  <Link to="/" className="brand-logo" onClick={() => setMobileOpen(false)}>
                    <span className="brand-mark">
                      <Building2 size={18} />
                    </span>
                    <span className="brand-text">Real Nest</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      display: 'grid',
                      placeItems: 'center',
                      background: 'var(--color-bg)',
                    }}
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="mobile-drawer-links">
                  {NAV_ITEMS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `mobile-drawer-link${isActive ? ' active' : ''}`
                      }
                    >
                      <span>{item.label}</span>
                      <ChevronRight size={17} />
                    </NavLink>
                  ))}
                </div>
              </div>

              <div className="mobile-drawer-actions">
                {user ? (
                  <button
                    type="button"
                    onClick={() => {
                      logoutUser();
                      setMobileOpen(false);
                    }}
                    className="btn btn-primary"
                    style={{ width: '100%' }}
                  >
                    <LogOut size={16} />
                    Sign Out ({user.name})
                  </button>
                ) : (
                  <>
                    <Link to="/login" className="btn btn-secondary" style={{ width: '100%' }}>
                      Login
                    </Link>
                    <Link to="/register" className="btn btn-primary" style={{ width: '100%' }}>
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
