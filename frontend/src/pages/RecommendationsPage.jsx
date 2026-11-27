import React, { useState } from 'react';
import { SparklesIcon, ZapIcon } from '../components/Icons';
import RecommendationCard from '../components/RecommendationCard';

export default function RecommendationsPage({
  recommendations,
  onGenerateRecommendations,
  loading,
}) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = ['ALL', 'HYDRATION', 'NUTRITION', 'RECOVERY', 'WORKOUT'];

  const filteredRecommendations = recommendations.filter((r) => {
    if (selectedCategory === 'ALL') return true;
    return r.category?.toUpperCase() === selectedCategory;
  });

  return (
    <div style={{ padding: '2.5rem 0' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: '1.25rem',
        marginBottom: '2rem',
      }}>
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.2rem 0.65rem',
            borderRadius: '9999px',
            background: 'rgba(212, 255, 0, 0.12)',
            border: '1px solid var(--accent-volt-border)',
            color: 'var(--accent-volt)',
            fontSize: '0.725rem',
            fontWeight: '800',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '0.65rem',
          }}>
            <SparklesIcon size={12} />
            <span>AI PERFORMANCE & RECOVERY STUDIO</span>
          </div>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.4rem',
            fontWeight: '800',
            color: '#fff',
            lineHeight: 1.1,
          }}>
            INTELLIGENT PROTOCOLS
          </h1>

          <p style={{ color: 'var(--text-dim)', fontSize: '0.925rem', marginTop: '0.35rem', maxWidth: '650px' }}>
            Tailored nutrition timing, hydration replenishment, and muscular recovery protocols computed dynamically from your training load.
          </p>
        </div>

        <button
          onClick={onGenerateRecommendations}
          disabled={loading}
          className="btn btn-volt"
          style={{ padding: '0.85rem 1.6rem' }}
        >
          <ZapIcon size={18} />
          <span>{loading ? 'Analyzing Metabolic Load...' : 'Recalibrate AI Protocols'}</span>
        </button>
      </div>

      {/* Category Filter Pills */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.5rem',
        marginBottom: '2rem',
      }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '0.55rem 1.25rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.825rem',
              fontWeight: '700',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              transition: 'all 0.18s ease',
              border: selectedCategory === cat ? '1px solid var(--accent-volt)' : '1px solid var(--border-subtle)',
              background: selectedCategory === cat ? 'var(--accent-volt-subtle)' : 'rgba(255, 255, 255, 0.03)',
              color: selectedCategory === cat ? 'var(--accent-volt)' : 'var(--text-muted)',
            }}
          >
            {cat === 'ALL' ? 'All Protocols' : cat}
          </button>
        ))}
      </div>

      {/* Recommendations Cards Grid */}
      {filteredRecommendations.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>✨</div>
          <h3 style={{ color: '#fff', marginBottom: '0.4rem' }}>No protocols in this category</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
            Click "Recalibrate AI Protocols" to evaluate your latest logged training volume.
          </p>
          <button onClick={onGenerateRecommendations} className="btn btn-volt btn-sm">
            <SparklesIcon size={16} /> Recalibrate Protocols
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '1.4rem',
        }}>
          {filteredRecommendations.map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>
      )}
    </div>
  );
}
