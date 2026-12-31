import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Building, ArrowUpRight } from 'lucide-react';

export default function AgentCard({ agent, onViewProfile, index = 0 }) {
  return (
    <motion.article
      className="agent-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.25) }}
    >
      <div className="agent-card-photo">
        <img src={agent.image} alt={agent.name} loading="lazy" />
        <span className="agent-exp-pill">{agent.experience} Experience</span>
      </div>

      <div className="agent-card-body">
        <div>
          <h3 style={{ fontSize: '1.22rem', marginBottom: 4 }}>{agent.name}</h3>
          <p style={{ color: 'var(--color-primary-dark)', fontWeight: 600, fontSize: '0.88rem' }}>
            {agent.position}
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            fontSize: '0.88rem',
            color: 'var(--color-text-secondary)',
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Phone size={15} color="#7896B0" />
            {agent.phone}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Mail size={15} color="#7896B0" />
            {agent.email}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Building size={15} color="#7896B0" />
            {agent.propertiesListed} Properties Listed
          </span>
        </div>

        <div style={{ marginTop: 'auto', paddingTop: 10 }}>
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => onViewProfile(agent)}
          >
            View Profile
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
