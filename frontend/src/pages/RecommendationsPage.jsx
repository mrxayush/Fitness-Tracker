import React, { useState } from 'react';
import { SparklesIcon, ZapIcon } from '../components/Icons';
import RecommendationCard from '../components/RecommendationCard';

export default function RecommendationsPage({
  recommendations = [],
  onGenerateRecommendations,
  loading = false,
}) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = ['ALL', 'HYDRATION', 'NUTRITION', 'RECOVERY', 'WORKOUT'];

  const filteredRecommendations = recommendations.filter((r) => {
    if (selectedCategory === 'ALL') return true;
    return r.category?.toUpperCase() === selectedCategory;
  });

  return (
    <div style={{ padding: '2rem 0' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.25rem',
        marginBottom: '1.75rem',
      }}>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.875rem',
            fontWeight: '700',
            letterSpacing: '-0.02em',
            color: '#fff',
          }}>
            AI Training Protocols
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.2rem' }}>
            Data-driven nutrition timing, hydration replenishment, and muscular recovery protocols
          </p>
        </div>

        <button
          onClick={onGenerateRecommendations}
          disabled={loading}
          className="btn btn-volt"
          style={{
            padding: '0.65rem 1.25rem',
            fontSize: '0.875rem',
            opacity: loading ? 0.7 : 1,
            cursor: loading ? 'not-allowed' : 'pointer',
          }}
        >
          <SparklesIcon size={16} />
          <span>{loading ? 'Analyzing Training Load...' : 'Generate Protocols'}</span>
        </button>
      </div>

      {/* Category Filter Pills */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.4rem',
        marginBottom: '1.5rem',
      }}>
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '0.45rem 1rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.8125rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                border: isSelected ? '1px solid var(--accent-volt)' : '1px solid var(--border-subtle)',
                background: isSelected ? 'var(--accent-volt-subtle)' : 'rgba(255, 255, 255, 0.03)',
                color: isSelected ? 'var(--accent-volt)' : 'var(--text-muted)',
              }}
            >
              {cat === 'ALL' ? 'All Protocols' : cat.charAt(0) + cat.slice(1).toLowerCase()}
            </button>
          );
        })}
      </div>

      {/* Recommendations Cards Grid */}
      {filteredRecommendations.length === 0 ? (
        <div className="glass-panel" style={{
          padding: '3.5rem 1.5rem',
          textAlign: 'center',
          border: '1px dashed var(--border-medium)',
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.04)',
            margin: '0 auto 0.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)',
          }}>
            <SparklesIcon size={20} />
          </div>
          <h3 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.35rem' }}>
            No protocols available
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem', maxWidth: '380px', margin: '0 auto 1.5rem' }}>
            {selectedCategory === 'ALL'
              ? 'Click "Generate Protocols" to analyze your latest workout history and calculate hydration, nutrition, and recovery plans.'
              : `No recommendations found for the ${selectedCategory.toLowerCase()} category.`}
          </p>
          <button
            onClick={onGenerateRecommendations}
            disabled={loading}
            className="btn btn-volt btn-sm"
          >
            <SparklesIcon size={14} /> Generate Protocols
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.25rem',
        }}>
          {filteredRecommendations.map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>
      )}
    </div>
  );
}
