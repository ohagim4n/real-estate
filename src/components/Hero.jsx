import React from 'react';
import { motion } from 'framer-motion';
import heroVilla from '../assets/images/hero-villa.jpg';
import AnimatedCounter from './AnimatedCounter';
import PropertySearch from './PropertySearch';

export default function Hero() {
  return (
    <div className="hero-wrapper">
      <section className="hero-section">
        <img
          src={heroVilla}
          alt="Luxury modern architectural villa with infinity pool"
          className="hero-bg-img"
        />
        <div className="hero-overlay" />

        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              <span>No.1 Real Estate Website</span>
            </div>

            <h1 className="hero-title">
              Find Your Ideal Home and Start Your Best Deal With Our Expertise
            </h1>

            <p className="hero-description">
              Discover a seamless journey in finding your ideal property with our expert
              guidance and innovative tools.
            </p>

            <div className="hero-stats">
              <div className="hero-stat-item">
                <span className="hero-stat-value">
                  <AnimatedCounter target={350} suffix="k+" />
                </span>
                <span className="hero-stat-label">Properties Listed</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat-item">
                <span className="hero-stat-value">
                  <AnimatedCounter target={120} suffix="k+" />
                </span>
                <span className="hero-stat-label">Happy Customers</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container search-panel-anchor">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          <PropertySearch />
        </motion.div>
      </div>
    </div>
  );
}
