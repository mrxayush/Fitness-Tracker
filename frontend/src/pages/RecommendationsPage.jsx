import React, { useState } from 'react';
import { SparklesIcon } from '../components/Icons';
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
    <div style={{ padding: '2rem 0' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        marginBottom: '2rem',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
            <span style={{
              background: 'linear-gradient(135deg, #a855f7, #6366f1)',
              color: '#fff',
              padding: '0.2rem 0.5rem',
              borderRadius: '6px',
              fontSize: '0.75rem',
              fontWeight: '700',
            }}>
              AI POWERED
            </span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Intelligent Health & Recovery Engine
            </span>
          </div>
          <h1 style={{ fontSize: '2rem', color: '#fff' }}>
            Personalized Recommendations
          </h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
            Tailored nutrition, hydration targets, and recovery strategies calculated from your workout history
          </p>
        </div>

        <button
          onClick={onGenerateRecommendations}
          disabled={loading}
          className="btn btn-primary"
          style={{
            background: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)',
            boxShadow: '0 4px 15px rgba(139, 92, 246, 0.4)',
          }}
        >
          <SparklesIcon size={18} />
          <span>{loading ? 'Analyzing Data...' : 'Generate Fresh Insights'}</span>
        </button>
      </div>

      {/* Category Tabs */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.5rem',
        marginBottom: '1.75rem',
      }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '0.5rem 1.1rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.85rem',
              fontWeight: selectedCategory === cat ? '600' : '500',
              cursor: 'pointer',
              transition: 'all 0.15s ease',
              border: selectedCategory === cat ? '1px solid var(--border-accent)' : '1px solid var(--border-subtle)',
              background: selectedCategory === cat ? 'var(--primary-light)' : 'rgba(255, 255, 255, 0.04)',
              color: selectedCategory === cat ? '#a5b4fc' : 'var(--text-muted)',
            }}
          >
            {cat === 'ALL' ? 'All Insights' : cat}
          </button>
        ))}
      </div>

      {/* Recommendations Cards Grid */}
      {filteredRecommendations.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>✨</div>
          <h3 style={{ color: '#fff', marginBottom: '0.3rem' }}>No recommendations in this category</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
            Click "Generate Fresh Insights" to analyze your latest training logs.
          </p>
          <button onClick={onGenerateRecommendations} className="btn btn-primary btn-sm">
            <SparklesIcon size={16} /> Generate Insights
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
