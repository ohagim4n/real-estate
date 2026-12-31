import React from 'react';
import realNestLogo from '../assets/images/real-nest-logo.jpg';

export default function BrandLogo({ size = 38, lightText = false }) {
  return (
    <span className="brand-logo-wrap" style={{ display: 'inline-flex', alignItems: 'center', gap: 11 }}>
      <span
        style={{
          width: size,
          height: size,
          borderRadius: 12,
          overflow: 'hidden',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: '0 6px 18px rgba(53, 80, 104, 0.34)',
          border: '1px solid rgba(255, 255, 255, 0.24)',
        }}
      >
        <img
          src={realNestLogo}
          alt="Real Nest logo"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.18)',
          }}
        />
      </span>

      <span
        className="brand-text"
        style={lightText ? { color: '#FFFFFF' } : undefined}
      >
        Real <span style={{ fontWeight: 500, opacity: 0.88 }}>Nest</span>
      </span>
    </span>
  );
}
