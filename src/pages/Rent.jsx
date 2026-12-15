import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  KeyRound,
  LayoutGrid,
  List,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PropertyCard from '../components/PropertyCard';
import { properties, PROPERTY_CATEGORIES } from '../data/properties';

export default function Rent() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialPrice = searchParams.get('price') || '';
  const [initMin, initMax] = initialPrice.split('-');

  const [searchQuery, setSearchQuery] = useState(searchParams.get('location') || '');
  const [locationFilter, setLocationFilter] = useState(searchParams.get('location') || '');
  const [propertyType, setPropertyType] = useState(searchParams.get('type') || '');
  const [minRent, setMinRent] = useState(initMin || '');
  const [maxRent, setMaxRent] = useState(initMax || '');
  const [bedrooms, setBedrooms] = useState('');
  const [availability, setAvailability] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const loc = searchParams.get('location') || '';
    const typ = searchParams.get('type') || '';
    const pr = searchParams.get('price') || '';
    const [pMin, pMax] = pr.split('-');
    setLocationFilter(loc);
    setSearchQuery(loc);
    setPropertyType(typ);
    setMinRent(pMin || '');
    setMaxRent(pMax || '');
  }, [searchParams]);

  const rentListings = useMemo(
    () => properties.filter((p) => p.listingType === 'rent'),
    []
  );

  const featuredRentals = useMemo(
    () => rentListings.filter((p) => p.featured).slice(0, 3),
    [rentListings]
  );

  const filteredRentals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const loc = locationFilter.trim().toLowerCase();

    const list = rentListings.filter((item) => {
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.location.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (loc && !item.location.toLowerCase().includes(loc)) return false;
      if (propertyType && item.category !== propertyType) return false;
      if (minRent && item.price < Number(minRent)) return false;
      if (maxRent && item.price > Number(maxRent)) return false;
      if (bedrooms && item.bedrooms < Number(bedrooms)) return false;
      if (availability && item.availability !== availability) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'rent-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'rent-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'area-desc') sorted.sort((a, b) => b.area - a.area);
    else sorted.sort((a, b) => Number(b.featured) - Number(a.featured));

    return sorted;
  }, [
    rentListings,
    searchQuery,
    locationFilter,
    propertyType,
    minRent,
    maxRent,
    bedrooms,
    availability,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearchQuery('');
    setLocationFilter('');
    setPropertyType('');
    setMinRent('');
    setMaxRent('');
    setBedrooms('');
    setAvailability('');
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <PageTransition>
      <section className="page-banner page-banner-dark">
        <div className="container">
          <span
            className="eyebrow"
            style={{ background: 'rgba(255,255,255,0.16)', color: '#FFFFFF' }}
          >
            Turnkey Luxury Leasing
          </span>
          <h1 className="page-banner-title">Find Your Perfect Rental Home</h1>
          <p className="page-banner-desc">
            Flexible architectural leases, furnished oceanfront villas, and full-service city
            sky suites curated for effortless living.
          </p>
        </div>
      </section>

      {/* Featured Rental Highlight */}
      <section className="section-sm" style={{ paddingBottom: 16 }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: 24 }}>
            <div>
              <span className="eyebrow eyebrow-beige">Move-In Ready</span>
              <h2 style={{ fontSize: '1.75rem' }}>Featured Rental Residences</h2>
            </div>
          </div>
          <div className="properties-grid">
            {featuredRentals.map((property, idx) => (
              <PropertyCard key={property.id} property={property} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Full Rental Search & Filter */}
      <section className="section-sm" style={{ paddingBottom: 88 }}>
        <div className="container">
          <div
            style={{
              marginBottom: 18,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <button
              type="button"
              className="btn btn-secondary btn-sm mobile-filter-toggle"
              onClick={() => setMobileFiltersOpen((v) => !v)}
            >
              <SlidersHorizontal size={16} />
              {mobileFiltersOpen ? 'Hide Filters' : 'Filter Rentals'}
            </button>

            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.94rem' }}>
              Showing <strong>{filteredRentals.length}</strong> luxury rentals available
            </p>
          </div>

          <div className="listing-layout">
            <aside
              className={`filter-sidebar${mobileFiltersOpen ? ' is-open' : ''}`}
              aria-label="Rental filters"
            >
              <div className="filter-header">
                <h3>
                  <SlidersHorizontal size={18} color="#7896B0" />
                  Rental Filters
                </h3>
                <button type="button" className="filter-reset-btn" onClick={resetFilters}>
                  Reset All
                </button>
              </div>

              <div className="filter-group">
                <label htmlFor="rent-location" className="filter-label">
                  Location
                </label>
                <input
                  id="rent-location"
                  type="text"
                  className="filter-input"
                  placeholder="Malibu, Manhattan, Miami..."
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                />
              </div>

              <div className="filter-group">
                <label htmlFor="rent-type" className="filter-label">
                  Property Type
                </label>
                <select
                  id="rent-type"
                  className="filter-select"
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

              <div className="filter-group">
                <span className="filter-label">Monthly Rent (USD)</span>
                <div className="filter-price-row">
                  <input
                    type="number"
                    className="filter-input"
                    placeholder="Min /mo"
                    aria-label="Minimum monthly rent"
                    value={minRent}
                    onChange={(e) => setMinRent(e.target.value)}
                  />
                  <input
                    type="number"
                    className="filter-input"
                    placeholder="Max /mo"
                    aria-label="Maximum monthly rent"
                    value={maxRent}
                    onChange={(e) => setMaxRent(e.target.value)}
                  />
                </div>
              </div>

              <div className="filter-group">
                <span className="filter-label">Bedrooms</span>
                <div className="pill-choice-row">
                  {[
                    { label: 'Any', val: '' },
                    { label: '2+', val: '2' },
                    { label: '3+', val: '3' },
                    { label: '4+', val: '4' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      className={`pill-choice${bedrooms === opt.val ? ' active' : ''}`}
                      onClick={() => setBedrooms(opt.val)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group" style={{ marginBottom: 0 }}>
                <label htmlFor="rent-avail" className="filter-label">
                  Availability Status
                </label>
                <select
                  id="rent-avail"
                  className="filter-select"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                >
                  <option value="">Any Availability</option>
                  <option value="Available Now">Available Now</option>
                  <option value="Immediate Move-In">Immediate Move-In</option>
                  <option value="Next Month">Next Month</option>
                </select>
              </div>
            </aside>

            <div>
              <div className="listing-toolbar">
                <div className="toolbar-search">
                  <Search size={17} />
                  <input
                    type="text"
                    placeholder="Search rental residences or neighborhoods..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search rentals"
                  />
                </div>

                <div className="toolbar-controls">
                  <select
                    className="filter-select"
                    style={{ width: 'auto', minWidth: 185 }}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort rentals"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="rent-asc">Monthly Rent: Low to High</option>
                    <option value="rent-desc">Monthly Rent: High to Low</option>
                    <option value="area-desc">Largest Size</option>
                  </select>

                  <div className="view-toggle" role="group" aria-label="View mode">
                    <button
                      type="button"
                      className={`view-toggle-btn${viewMode === 'grid' ? ' active' : ''}`}
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                    >
                      <LayoutGrid size={18} />
                    </button>
                    <button
                      type="button"
                      className={`view-toggle-btn${viewMode === 'list' ? ' active' : ''}`}
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                    >
                      <List size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {filteredRentals.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">
                    <KeyRound size={32} />
                  </div>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: 10 }}>
                    No Rentals Match Your Filters
                  </h3>
                  <p
                    style={{
                      color: 'var(--color-text-secondary)',
                      maxWidth: 440,
                      margin: '0 auto 24px',
                    }}
                  >
                    Try adjusting your monthly budget or clearing the availability filter to view
                    all luxury residences for lease.
                  </p>
                  <button type="button" className="btn btn-primary" onClick={resetFilters}>
                    <RotateCcw size={16} />
                    Reset Rental Filters
                  </button>
                </div>
              ) : (
                <div className={viewMode === 'list' ? 'properties-list' : 'properties-grid'}>
                  {filteredRentals.map((property, index) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      viewMode={viewMode}
                      index={index}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
