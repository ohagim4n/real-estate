import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Globe2, Sparkles, Compass, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import AnimatedCounter from '../components/AnimatedCounter';
import heroVilla from '../assets/images/hero-villa.jpg';
import interiorLiving from '../assets/images/interior-living.jpg';
import { agents } from '../data/agents';

export default function About() {
  return (
    <PageTransition>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">Our Heritage &amp; Philosophy</span>
          <h1 className="page-banner-title">Redefining Architectural Real Estate</h1>
          <p className="page-banner-desc">
            Founded on transparency, design literacy, and global market expertise, Real Nest
            connects discerning clients with residences of enduring character.
          </p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="section">
        <div className="container">
          <div className="split-grid-2">
            <div>
              <span className="eyebrow eyebrow-beige">Who We Are</span>
              <h2 className="section-title">Curated Advisory for Modern Living</h2>
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.75, marginBottom: 16 }}>
                Real Nest was created to replace fragmented property portals with an editorial,
                concierge-driven real estate platform. Every home in our portfolio—from coastal
                cantilevered villas to skyline penthouses—is personally vetted for structural
                quality, natural light, and neighborhood longevity.
              </p>
              <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.75, marginBottom: 26 }}>
                With flagship offices in Beverly Hills, New York, Miami, and Austin, our advisory
                directors guide first-time collectors, relocating families, and institutional
                investors through seamless acquisitions and leases.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/buy" className="btn btn-primary">
                  Explore Properties
                  <ArrowRight size={17} />
                </Link>
                <Link to="/agents" className="btn btn-secondary">
                  Meet Our Advisors
                </Link>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <img
                src={heroVilla}
                alt="Real Nest architectural villa"
                style={{ borderRadius: 24, height: 320, width: '100%', objectFit: 'cover' }}
              />
              <img
                src={interiorLiving}
                alt="Minimalist luxury living room"
                style={{
                  borderRadius: 24,
                  height: 320,
                  width: '100%',
                  objectFit: 'cover',
                  marginTop: 28,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-sm" style={{ background: 'var(--color-white)' }}>
        <div className="container">
          <div className="split-grid-2">
            <div className="feature-card" style={{ padding: 36 }}>
              <div className="feature-icon-box">
                <Compass size={26} />
              </div>
              <span className="eyebrow">Our Mission</span>
              <h3 style={{ fontSize: '1.5rem', marginBottom: 12 }}>
                Make Exceptional Homes Effortless to Discover
              </h3>
              <p>
                We empower buyers, sellers, and tenants with verified data, transparent pricing,
                and senior human guidance—eliminating uncertainty from high-value real estate
                decisions.
              </p>
            </div>

            <div className="feature-card" style={{ padding: 36 }}>
              <div className="feature-icon-box" style={{ background: 'var(--color-accent-light)', color: '#7E6648' }}>
                <Globe2 size={26} />
              </div>
              <span className="eyebrow eyebrow-beige">Our Vision</span>
              <h3 style={{ fontSize: '1.5rem', marginBottom: 12 }}>
                The Global Benchmark in Architectural Brokerage
              </h3>
              <p>
                To shape a future where every residential transaction blends architectural
                appreciation, sustainable living standards, and seamless digital craftsmanship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Statistics */}
      <section className="section-sm">
        <div className="container">
          <div
            className="cta-banner"
            style={{ padding: '52px 44px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 28, textAlign: 'center' }}
          >
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 800 }}>
                <AnimatedCounter target={350} suffix="k+" />
              </div>
              <div style={{ opacity: 0.82, fontSize: '0.94rem' }}>Properties Listed</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 800 }}>
                <AnimatedCounter target={120} suffix="k+" />
              </div>
              <div style={{ opacity: 0.82, fontSize: '0.94rem' }}>Happy Customers</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 800 }}>
                $<AnimatedCounter target={4} suffix=".8B+" />
              </div>
              <div style={{ opacity: 0.82, fontSize: '0.94rem' }}>Closed Volume</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 800 }}>
                <AnimatedCounter target={98} suffix="%" />
              </div>
              <div style={{ opacity: 0.82, fontSize: '0.94rem' }}>Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Real Nest */}
      <section className="section-sm" style={{ background: 'var(--color-white)' }}>
        <div className="container">
          <div className="section-header-center" style={{ marginBottom: 36 }}>
            <span className="eyebrow">Why Choose Real Nest</span>
            <h2 className="section-title">Craftsmanship Meets Market Intelligence</h2>
          </div>

          <div className="steps-grid">
            <div className="feature-card">
              <div className="feature-icon-box"><ShieldCheck size={24} /></div>
              <h3>Verified Architectural Quality</h3>
              <p>Independent structural, title, and valuation audits on every featured home.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-box"><Sparkles size={24} /></div>
              <h3>Private Off-Market Network</h3>
              <p>Priority access to quiet luxury listings before public syndication.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon-box"><Globe2 size={24} /></div>
              <h3>Dedicated Relocation Desk</h3>
              <p>End-to-end support for domestic and international buyers and corporate leases.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership / Team Members */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Leadership</span>
              <h2 className="section-title">Meet Our Core Team</h2>
            </div>
            <Link to="/agents" className="btn btn-secondary">
              View All Advisors
            </Link>
          </div>

          <div className="agents-grid">
            {agents.slice(0, 3).map((member) => (
              <div key={member.id} className="agent-card">
                <div className="agent-card-photo">
                  <img src={member.image} alt={member.name} />
                  <span className="agent-exp-pill">{member.experience}</span>
                </div>
                <div className="agent-card-body">
                  <div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: 4 }}>{member.name}</h3>
                    <p style={{ color: 'var(--color-primary-dark)', fontWeight: 600, fontSize: '0.88rem' }}>
                      {member.position}
                    </p>
                  </div>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
