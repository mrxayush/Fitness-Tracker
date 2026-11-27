import React from 'react';
import { ActivityIcon, SparklesIcon } from './Icons';

export default function RecommendationCard({ recommendation }) {
  const getCategoryStyles = (category) => {
    switch (category?.toUpperCase()) {
      case 'HYDRATION':
        return {
          color: '#38bdf8',
          bg: 'rgba(56, 189, 248, 0.12)',
          border: 'rgba(56, 189, 248, 0.25)',
          label: 'Hydration',
        };
      case 'NUTRITION':
        return {
          color: '#34d399',
          bg: 'rgba(52, 211, 153, 0.12)',
          border: 'rgba(52, 211, 153, 0.25)',
          label: 'Nutrition',
        };
      case 'RECOVERY':
        return {
          color: '#c084fc',
          bg: 'rgba(192, 132, 252, 0.12)',
          border: 'rgba(192, 132, 252, 0.25)',
          label: 'Recovery & Sleep',
        };
      case 'WORKOUT':
      default:
        return {
          color: '#fbbf24',
          bg: 'rgba(251, 191, 36, 0.12)',
          border: 'rgba(251, 191, 36, 0.25)',
          label: 'Workout Training',
        };
    }
  };

  const style = getCategoryStyles(recommendation.category);

  return (
    <div className="glass-panel" style={{
      padding: '1.25rem',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: '0.85rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Category accent bar */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        backgroundColor: style.color,
      }} />

      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            padding: '0.2rem 0.55rem',
            borderRadius: '9999px',
            fontSize: '0.725rem',
            fontWeight: '600',
            backgroundColor: style.bg,
            border: `1px solid ${style.border}`,
            color: style.color,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}>
            <SparklesIcon size={12} />
            {style.label}
          </span>

          {recommendation.activityType && (
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              fontSize: '0.75rem',
              color: 'var(--text-dim)',
            }}>
              <ActivityIcon type={recommendation.activityType} size={14} />
              {recommendation.activityType}
            </span>
          )}
        </div>

        <h4 style={{ fontSize: '1.05rem', color: '#fff', marginBottom: '0.4rem' }}>
          {recommendation.title}
        </h4>

        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
          {recommendation.message}
        </p>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.4rem',
        fontSize: '0.75rem',
        color: style.color,
        fontWeight: '500',
      }}>
        <span>● Active Strategy Recommendation</span>
      </div>
    </div>
  );
}
