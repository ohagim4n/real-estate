import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BedDouble, Bath, Maximize2, MapPin, Heart, ArrowUpRight } from 'lucide-react';
import { useRealNest } from '../context/RealNestContext';
import { formatPrice } from '../data/properties';

export default function PropertyCard({ property, viewMode = 'grid', index = 0 }) {
  const { isFavorite, toggleFavorite } = useRealNest();
  const fav = isFavorite(property.id);
  const isRent = property.listingType === 'rent';

  return (
    <motion.article
      className={`property-card${viewMode === 'list' ? ' property-card--list' : ''}`}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
    >
      <div className="property-card-media">
        <Link to={`/property/${property.id}`} aria-label={`View ${property.title}`}>
          <img
            src={property.images[0]}
            alt={property.title}
            className="property-card-img"
            loading="lazy"
          />
        </Link>

        <div className="property-card-badges">
          <div className="property-card-badges-left">
            <span className="badge-glass">{property.category}</span>
            {isRent && property.availability && (
              <span
                className={`badge-rent-status${
                  property.availability.toLowerCase().includes('immediate') ||
                  property.availability.toLowerCase().includes('now')
                    ? ' immediate'
                    : ''
                }`}
              >
                {property.availability}
              </span>
            )}
          </div>

          <button
            type="button"
            className={`fav-btn${fav ? ' is-fav' : ''}`}
            onClick={() => toggleFavorite(property.id, property.title)}
            aria-label={fav ? 'Remove from favorites' : 'Save to favorites'}
            title={fav ? 'Remove from favorites' : 'Save property'}
          >
            <Heart size={18} fill={fav ? '#D94848' : 'none'} />
          </button>
        </div>

        <div className="property-card-price-tag">
          {formatPrice(property.price, property.listingType)}
          {isRent && <span> / month</span>}
        </div>
      </div>

      <div className="property-card-body">
        <div>
          <Link to={`/property/${property.id}`}>
            <h3 className="property-card-title">{property.title}</h3>
          </Link>
          <p className="property-card-location">
            <MapPin size={15} color="#7896B0" />
            <span>{property.location}</span>
          </p>
          {viewMode === 'list' && (
            <p
              style={{
                marginTop: 10,
                fontSize: '0.9rem',
                color: 'var(--color-text-secondary)',
                lineHeight: 1.6,
              }}
            >
              {property.description.slice(0, 135)}...
            </p>
          )}
        </div>

        <div>
          <div className="property-card-specs">
            <div className="spec-chip">
              <BedDouble size={16} />
              <span>{property.bedrooms} Beds</span>
            </div>
            <div className="spec-chip">
              <Bath size={16} />
              <span>{property.bathrooms} Baths</span>
            </div>
            <div className="spec-chip">
              <Maximize2 size={15} />
              <span>{property.area.toLocaleString()} sq ft</span>
            </div>
          </div>

          <div className="property-card-footer" style={{ marginTop: 16 }}>
            <span className="property-card-price-inline">
              {formatPrice(property.price, property.listingType)}
            </span>
            <Link to={`/property/${property.id}`} className="btn btn-primary btn-sm">
              View Details
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
