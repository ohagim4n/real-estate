import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  RotateCcw,
  Home as HomeIcon,
  Heart,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PropertyCard from '../components/PropertyCard';
import PropertySkeleton from '../components/PropertySkeleton';
import { properties, PROPERTY_CATEGORIES } from '../data/properties';
import { useRealNest } from '../context/RealNestContext';

const ITEMS_PER_PAGE = 6;

export default function Buy() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { favorites } = useRealNest();

  const initialPrice = searchParams.get('price') || '';
  const [initMin, initMax] = initialPrice.split('-');

  const [searchQuery, setSearchQuery] = useState(searchParams.get('location') || '');
  const [locationFilter, setLocationFilter] = useState(searchParams.get('location') || '');
  const [propertyType, setPropertyType] = useState(searchParams.get('type') || '');
  const [minPrice, setMinPrice] = useState(initMin || '');
  const [maxPrice, setMaxPrice] = useState(initMax || '');
  const [bedrooms, setBedrooms] = useState('');
  const [bathrooms, setBathrooms] = useState('');
  const [minSize, setMinSize] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(searchParams.get('favorites') === 'true');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loc = searchParams.get('location') || '';
    const typ = searchParams.get('type') || '';
    const pr = searchParams.get('price') || '';
    const favParam = searchParams.get('favorites') === 'true';
    const [pMin, pMax] = pr.split('-');
    setLocationFilter(loc);
    setSearchQuery(loc);
    setPropertyType(typ);
    setMinPrice(pMin || '');
    setMaxPrice(pMax || '');
    setOnlyFavorites(favParam);
    setCurrentPage(1);
  }, [searchParams]);

  const triggerQuickSkeleton = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 260);
  };

  const buyListings = useMemo(
    () => properties.filter((p) => p.listingType === 'buy'),
    []
  );

  const filteredProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const loc = locationFilter.trim().toLowerCase();

    const list = buyListings.filter((item) => {
      if (onlyFavorites && !favorites.includes(item.id)) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.location.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (loc && !item.location.toLowerCase().includes(loc)) return false;
      if (propertyType && item.category !== propertyType) return false;
      if (minPrice && item.price < Number(minPrice)) return false;
      if (maxPrice && item.price > Number(maxPrice)) return false;
      if (bedrooms && item.bedrooms < Number(bedrooms)) return false;
      if (bathrooms && item.bathrooms < Number(bathrooms)) return false;
      if (minSize && item.area < Number(minSize)) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'area-desc') sorted.sort((a, b) => b.area - a.area);
    else if (sortBy === 'newest') sorted.sort((a, b) => b.yearBuilt - a.yearBuilt);
    else sorted.sort((a, b) => Number(b.featured) - Number(a.featured));

    return sorted;
  }, [
    buyListings,
    onlyFavorites,
    favorites,
    searchQuery,
    locationFilter,
    propertyType,
    minPrice,
    maxPrice,
    bedrooms,
    bathrooms,
    minSize,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProperties = filteredProperties.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const resetFilters = () => {
    setSearchQuery('');
    setLocationFilter('');
    setPropertyType('');
    setMinPrice('');
    setMaxPrice('');
    setBedrooms('');
    setBathrooms('');
    setMinSize('');
    setOnlyFavorites(false);
    setSortBy('featured');
    setCurrentPage(1);
    setSearchParams({});
    triggerQuickSkeleton();
  };

  const handleFilterChange = (setter) => (value) => {
    setter(value);
    setCurrentPage(1);
  };

  return (
    <PageTransition>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">Real Estate Acquisitions</span>
          <h1 className="page-banner-title">Find Your Dream Home</h1>
          <p className="page-banner-desc">
            Explore our verified collection of architectural villas, modern urban apartments,
            family houses, and trophy penthouses available for purchase.
          </p>
        </div>
      </section>

      <section className="section-sm" style={{ paddingBottom: 88 }}>
        <div className="container">
          <div style={{ marginBottom: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm mobile-filter-toggle"
              onClick={() => setMobileFiltersOpen((v) => !v)}
            >
              <SlidersHorizontal size={16} />
              {mobileFiltersOpen ? 'Hide Filters' : 'Show Advanced Filters'}
            </button>

            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.94rem' }}>
              Showing <strong>{filteredProperties.length}</strong>{' '}
              {filteredProperties.length === 1 ? 'property' : 'properties'} for sale
            </p>

            <button
              type="button"
              className={`pill-choice${onlyFavorites ? ' active' : ''}`}
              onClick={() => handleFilterChange(setOnlyFavorites)(!onlyFavorites)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <Heart size={14} fill={onlyFavorites ? '#FFFFFF' : 'none'} />
              Saved Favorites ({favorites.filter((id) => id.startsWith('prop-')).length})
            </button>
          </div>

          <div className="listing-layout">
            {/* Filter Sidebar */}
            <aside
              className={`filter-sidebar${mobileFiltersOpen ? ' is-open' : ''}`}
              aria-label="Property filters"
            >
              <div className="filter-header">
                <h3>
                  <SlidersHorizontal size={18} color="#7896B0" />
                  Refine Search
                </h3>
                <button type="button" className="filter-reset-btn" onClick={resetFilters}>
                  Reset All
                </button>
              </div>

              <div className="filter-group">
                <label htmlFor="buy-location" className="filter-label">
                  Location
                </label>
                <input
                  id="buy-location"
                  type="text"
                  className="filter-input"
                  placeholder="City or state..."
                  value={locationFilter}
                  onChange={(e) => handleFilterChange(setLocationFilter)(e.target.value)}
                />
              </div>

              <div className="filter-group">
                <label htmlFor="buy-type" className="filter-label">
                  Property Type
                </label>
                <select
                  id="buy-type"
                  className="filter-select"
                  value={propertyType}
                  onChange={(e) => handleFilterChange(setPropertyType)(e.target.value)}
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
                <span className="filter-label">Price Range (USD)</span>
                <div className="filter-price-row">
                  <input
                    type="number"
                    className="filter-input"
                    placeholder="Min $"
                    aria-label="Minimum Price"
                    value={minPrice}
                    onChange={(e) => handleFilterChange(setMinPrice)(e.target.value)}
                  />
                  <input
                    type="number"
                    className="filter-input"
                    placeholder="Max $"
                    aria-label="Maximum Price"
                    value={maxPrice}
                    onChange={(e) => handleFilterChange(setMaxPrice)(e.target.value)}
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
                    { label: '5+', val: '5' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      className={`pill-choice${bedrooms === opt.val ? ' active' : ''}`}
                      onClick={() => handleFilterChange(setBedrooms)(opt.val)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <span className="filter-label">Bathrooms</span>
                <div className="pill-choice-row">
                  {[
                    { label: 'Any', val: '' },
                    { label: '2+', val: '2' },
                    { label: '3+', val: '3' },
                    { label: '4+', val: '4' },
                    { label: '5+', val: '5' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      className={`pill-choice${bathrooms === opt.val ? ' active' : ''}`}
                      onClick={() => handleFilterChange(setBathrooms)(opt.val)}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group" style={{ marginBottom: 0 }}>
                <label htmlFor="buy-size" className="filter-label">
                  Minimum Property Size (sq ft)
                </label>
                <select
                  id="buy-size"
                  className="filter-select"
                  value={minSize}
                  onChange={(e) => handleFilterChange(setMinSize)(e.target.value)}
                >
                  <option value="">Any Size</option>
                  <option value="2000">2,000+ sq ft</option>
                  <option value="3000">3,000+ sq ft</option>
                  <option value="4000">4,000+ sq ft</option>
                  <option value="5000">5,000+ sq ft</option>
                </select>
              </div>
            </aside>

            {/* Main Listing Area */}
            <div>
              <div className="listing-toolbar">
                <div className="toolbar-search">
                  <Search size={17} />
                  <input
                    type="text"
                    placeholder="Search by residence name, city, or style..."
                    value={searchQuery}
                    onChange={(e) => handleFilterChange(setSearchQuery)(e.target.value)}
                    aria-label="Search buy properties"
                  />
                </div>

                <div className="toolbar-controls">
                  <select
                    className="filter-select"
                    style={{ width: 'auto', minWidth: 175 }}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort properties"
                  >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="area-desc">Largest Area</option>
                    <option value="newest">Newest Built</option>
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

              {isLoading ? (
                <PropertySkeleton count={6} />
              ) : paginatedProperties.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-state-icon">
                    <HomeIcon size={32} />
                  </div>
                  <h3 style={{ fontSize: '1.4rem', marginBottom: 10 }}>
                    No Matching Residences Found
                  </h3>
                  <p
                    style={{
                      color: 'var(--color-text-secondary)',
                      maxWidth: 440,
                      margin: '0 auto 24px',
                    }}
                  >
                    We couldn&apos;t find properties matching all of your current criteria. Try
                    widening your price range or clearing filters.
                  </p>
                  <button type="button" className="btn btn-primary" onClick={resetFilters}>
                    <RotateCcw size={16} />
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <>
                  <div
                    className={viewMode === 'list' ? 'properties-list' : 'properties-grid'}
                  >
                    {paginatedProperties.map((property, index) => (
                      <PropertyCard
                        key={property.id}
                        property={property}
                        viewMode={viewMode}
                        index={index}
                      />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <nav className="pagination" aria-label="Pagination">
                      <button
                        type="button"
                        className="page-btn"
                        disabled={safePage === 1}
                        onClick={() => {
                          setCurrentPage((p) => p - 1);
                          window.scrollTo({ top: 220, behavior: 'smooth' });
                        }}
                      >
                        Prev
                      </button>
                      {Array.from({ length: totalPages }).map((_, i) => {
                        const pageNum = i + 1;
                        return (
                          <button
                            key={pageNum}
                            type="button"
                            className={`page-btn${safePage === pageNum ? ' active' : ''}`}
                            onClick={() => {
                              setCurrentPage(pageNum);
                              window.scrollTo({ top: 220, behavior: 'smooth' });
                            }}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        className="page-btn"
                        disabled={safePage === totalPages}
                        onClick={() => {
                          setCurrentPage((p) => p + 1);
                          window.scrollTo({ top: 220, behavior: 'smooth' });
                        }}
                      >
                        Next
                      </button>
                    </nav>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
