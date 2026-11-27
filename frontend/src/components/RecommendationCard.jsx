import React from 'react';
import { ActivityIcon, SparklesIcon, ZapIcon } from './Icons';

export default function RecommendationCard({ recommendation }) {
  const getCategoryStyles = (category) => {
    switch (category?.toUpperCase()) {
      case 'HYDRATION':
        return {
          color: '#06b6d4',
          bg: 'rgba(6, 182, 212, 0.12)',
          border: 'rgba(6, 182, 212, 0.3)',
          label: 'Hydration Strategy',
        };
      case 'NUTRITION':
        return {
          color: '#d4ff00',
          bg: 'rgba(212, 255, 0, 0.12)',
          border: 'rgba(212, 255, 0, 0.35)',
          label: 'Fuel & Nutrition',
        };
      case 'RECOVERY':
        return {
          color: '#c084fc',
          bg: 'rgba(192, 132, 252, 0.12)',
          border: 'rgba(192, 132, 252, 0.3)',
          label: 'Recovery Protocol',
        };
      case 'WORKOUT':
      default:
        return {
          color: '#ff914d',
          bg: 'rgba(255, 145, 77, 0.12)',
          border: 'rgba(255, 145, 77, 0.3)',
          label: 'Training Progression',
        };
    }
  };

  const style = getCategoryStyles(recommendation.category);

  return (
    <div className="glass-panel" style={{
      padding: '1.4rem',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: '1rem',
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.25rem 0.65rem',
            borderRadius: '9999px',
            fontSize: '0.7rem',
            fontWeight: '800',
            backgroundColor: style.bg,
            border: `1px solid ${style.border}`,
            color: style.color,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}>
            <SparklesIcon size={12} />
            {style.label}
          </span>

          {recommendation.activityType && (
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.75rem',
              fontWeight: '600',
              color: 'var(--text-dim)',
            }}>
              <ActivityIcon type={recommendation.activityType} size={14} />
              {recommendation.activityType}
            </span>
          )}
        </div>

        <h4 style={{ fontSize: '1.15rem', color: '#fff', marginBottom: '0.5rem', lineHeight: 1.3 }}>
          {recommendation.title}
        </h4>

        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.55' }}>
          {recommendation.message}
        </p>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.45rem',
        fontSize: '0.75rem',
        color: style.color,
        fontWeight: '700',
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
      }}>
        <ZapIcon size={13} />
        <span>CoreFit Active Protocol</span>
      </div>
    </div>
  );
}
