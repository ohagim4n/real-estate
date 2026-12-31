import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';
import { PROPERTY_CATEGORIES } from '../data/properties';

const BUY_PRICE_RANGES = [
  { label: 'Any Price', value: '' },
  { label: 'Under $2,000,000', value: '0-2000000' },
  { label: '$2M – $4M', value: '2000000-4000000' },
  { label: '$4M – $6M', value: '4000000-6000000' },
  { label: '$6M+', value: '6000000-' },
];

const RENT_PRICE_RANGES = [
  { label: 'Any Monthly Rent', value: '' },
  { label: 'Under $10,000/mo', value: '0-10000' },
  { label: '$10,000 – $15,000/mo', value: '10000-15000' },
  { label: '$15,000+/mo', value: '15000-' },
];

export default function PropertySearch() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('buy');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [priceRange, setPriceRange] = useState('');

  const priceOptions = activeTab === 'rent' ? RENT_PRICE_RANGES : BUY_PRICE_RANGES;

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setPriceRange('');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (activeTab === 'sell') {
      const params = new URLSearchParams();
      if (location.trim()) params.set('location', location.trim());
      if (propertyType) params.set('type', propertyType);
      if (priceRange) params.set('estimate', priceRange);
      navigate(`/sell${params.toString() ? `?${params.toString()}` : ''}`);
      return;
    }

    const params = new URLSearchParams();
    if (location.trim()) params.set('location', location.trim());
    if (propertyType) params.set('type', propertyType);
    if (priceRange) params.set('price', priceRange);
    navigate(`/${activeTab}${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div className="floating-search-panel">
      <div className="search-tabs" role="tablist" aria-label="Property transaction type">
        {[
          { id: 'buy', label: 'Buy' },
          { id: 'sell', label: 'Sell' },
          { id: 'rent', label: 'Rent' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`search-tab-btn${activeTab === tab.id ? ' active' : ''}`}
            onClick={() => handleTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form className="search-fields-grid" onSubmit={handleSearch}>
        <div className="search-field">
          <label htmlFor="hero-location" className="search-field-label">
            <MapPin size={14} color="#7896B0" />
            Location
          </label>
          <input
            id="hero-location"
            type="text"
            className="search-input"
            placeholder="City, neighborhood (e.g., Malibu, Miami)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <div className="search-field">
          <label htmlFor="hero-type" className="search-field-label">
            <Home size={14} color="#7896B0" />
            Property Type
          </label>
          <select
            id="hero-type"
            className="search-select"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
          >
            <option value="">All Property Types</option>
            {PROPERTY_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="search-field">
          <label htmlFor="hero-price" className="search-field-label">
            <DollarSign size={14} color="#7896B0" />
            {activeTab === 'sell' ? 'Estimated Value' : 'Price Range'}
          </label>
          <select
            id="hero-price"
            className="search-select"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
          >
            {priceOptions.map((opt) => (
              <option key={opt.label} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className="btn btn-primary search-submit-btn">
          <Search size={18} />
          {activeTab === 'sell' ? 'List Property' : 'Search Properties'}
        </button>
      </form>
    </div>
  );
}
