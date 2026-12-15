import React from 'react';

export default function PropertySkeleton({ count = 6 }) {
  return (
    <div className="properties-grid">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="skeleton-card">
          <div className="skeleton-shimmer" style={{ height: 240, width: '100%' }} />
          <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="skeleton-shimmer" style={{ height: 22, width: '74%', borderRadius: 8 }} />
            <div className="skeleton-shimmer" style={{ height: 15, width: '52%', borderRadius: 8 }} />
            <div className="skeleton-shimmer" style={{ height: 38, width: '100%', borderRadius: 10 }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="skeleton-shimmer" style={{ height: 22, width: '35%', borderRadius: 8 }} />
              <div className="skeleton-shimmer" style={{ height: 36, width: '38%', borderRadius: 999 }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
