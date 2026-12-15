import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Award, Building } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import AgentCard from '../components/AgentCard';
import Modal from '../components/Modal';
import { agents } from '../data/agents';
import { useRealNest } from '../context/RealNestContext';

export default function Agents() {
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const { addToast } = useRealNest();

  const filteredAgents = agents.filter(
    (a) =>
      a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <PageTransition>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow">Advisory Team</span>
          <h1 className="page-banner-title">Meet Our Expert Agents</h1>
          <p className="page-banner-desc">
            Partner with seasoned real estate directors recognized for discreet negotiation,
            architectural knowledge, and global client service.
          </p>
        </div>
      </section>

      <section className="section-sm" style={{ paddingBottom: 92 }}>
        <div className="container">
          <div className="listing-toolbar" style={{ marginBottom: 32 }}>
            <div className="toolbar-search">
              <input
                type="text"
                placeholder="Search agents by name, city, or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: 18 }}
                aria-label="Search agents"
              />
            </div>
            <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <strong>{filteredAgents.length}</strong> Senior Advisors
            </span>
          </div>

          <div className="agents-grid">
            {filteredAgents.map((agent, idx) => (
              <AgentCard
                key={agent.id}
                agent={agent}
                index={idx}
                onViewProfile={setSelectedAgent}
              />
            ))}
          </div>
        </div>
      </section>

      <Modal
        isOpen={Boolean(selectedAgent)}
        onClose={() => setSelectedAgent(null)}
        title={selectedAgent?.name}
        maxWidth={580}
      >
        {selectedAgent && (
          <div>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center', marginBottom: 20 }}>
              <img
                src={selectedAgent.image}
                alt={selectedAgent.name}
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 22,
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  border: '2px solid var(--color-accent)',
                }}
              />
              <div>
                <p style={{ color: 'var(--color-primary-dark)', fontWeight: 700, marginBottom: 4 }}>
                  {selectedAgent.position}
                </p>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={15} /> {selectedAgent.location}
                </p>
                <div style={{ display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
                  <span className="eyebrow" style={{ marginBottom: 0 }}>
                    <Award size={13} /> {selectedAgent.experience}
                  </span>
                  <span className="eyebrow eyebrow-beige" style={{ marginBottom: 0 }}>
                    <Building size={13} /> {selectedAgent.volumeSold} Volume
                  </span>
                </div>
              </div>
            </div>

            <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: 18 }}>
              {selectedAgent.bio}
            </p>

            <div className="specs-table" style={{ marginBottom: 20 }}>
              <div className="spec-row"><span>Properties Listed</span><span>{selectedAgent.propertiesListed}</span></div>
              <div className="spec-row"><span>Languages</span><span>{selectedAgent.languages}</span></div>
              <div className="spec-row"><span>Direct Phone</span><span>{selectedAgent.phone}</span></div>
              <div className="spec-row"><span>Email</span><span>{selectedAgent.email}</span></div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
              {selectedAgent.specialties.map((s) => (
                <span key={s} className="pill-choice active">{s}</span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={() => {
                  addToast(`Callback requested with ${selectedAgent.name}.`, 'success');
                  setSelectedAgent(null);
                }}
              >
                <Phone size={16} />
                Request Direct Call
              </button>
              <Link
                to="/contact"
                className="btn btn-secondary"
                onClick={() => setSelectedAgent(null)}
              >
                <Mail size={16} />
                Send Message
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </PageTransition>
  );
}
