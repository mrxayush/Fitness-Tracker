import React from 'react';
import { ActivityIcon, ClockIcon, FlameIcon, RouteIcon } from './Icons';

export default function ActivityCard({ activity, onEdit, onDelete }) {
  const badgeClass = `badge-${activity.activityType?.toLowerCase() || 'running'}`;

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="glass-panel" style={{
      padding: '1.25rem',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: '1rem',
      transition: 'all 0.2s ease',
    }}>
      {/* Top Header */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <ActivityIcon type={activity.activityType} size={20} />
            </div>
            <div>
              <span className={`badge ${badgeClass}`}>
                {activity.activityType}
              </span>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.2rem' }}>
                {formatDate(activity.date)}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ display: 'flex', gap: '0.35rem' }}>
            {onEdit && (
              <button
                onClick={() => onEdit(activity)}
                title="Edit Workout"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '6px',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '0.35rem',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(activity.id)}
                title="Delete Workout"
                style={{
                  background: 'rgba(244, 63, 94, 0.1)',
                  border: '1px solid rgba(244, 63, 94, 0.2)',
                  borderRadius: '6px',
                  color: '#fb7185',
                  cursor: 'pointer',
                  padding: '0.35rem',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Workout Metrics */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.5rem',
          padding: '0.65rem',
          background: 'rgba(0, 0, 0, 0.2)',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid rgba(255, 255, 255, 0.04)',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.725rem', color: 'var(--text-dim)' }}>
              <ClockIcon size={12} /> Duration
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#fff', marginTop: '0.15rem' }}>
              {activity.duration} <span style={{ fontSize: '0.75rem', fontWeight: '400', color: 'var(--text-muted)' }}>min</span>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.725rem', color: '#f59e0b' }}>
              <FlameIcon size={12} /> Calories
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#fff', marginTop: '0.15rem' }}>
              {activity.caloriesBurned} <span style={{ fontSize: '0.75rem', fontWeight: '400', color: 'var(--text-muted)' }}>kcal</span>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.725rem', color: '#06b6d4' }}>
              <RouteIcon size={12} /> Distance
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: '700', color: '#fff', marginTop: '0.15rem' }}>
              {activity.distance ? `${activity.distance} km` : '—'}
            </div>
          </div>
        </div>
      </div>

      {/* Notes / Description */}
      {activity.notes && (
        <p style={{
          fontSize: '0.825rem',
          color: 'var(--text-muted)',
          margin: 0,
          fontStyle: 'italic',
          lineHeight: 1.4,
          borderLeft: '2px solid var(--primary)',
          paddingLeft: '0.6rem',
        }}>
          "{activity.notes}"
        </p>
      )}
    </div>
  );
}
