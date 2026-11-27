import React from 'react';
import { ActivityIcon, ClockIcon, FlameIcon, RouteIcon, ZapIcon } from './Icons';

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

  // Derive intensity label based on type or burn rate
  const getIntensityInfo = (type, cal, dur) => {
    const rate = dur > 0 ? cal / dur : 0;
    if (rate >= 10 || type === 'HIIT') return { label: 'MAX INTENSITY', color: '#ff4365' };
    if (rate >= 7.5 || type === 'RUNNING' || type === 'WEIGHTLIFTING') return { label: 'HIGH LOAD', color: '#d4ff00' };
    if (rate >= 5) return { label: 'MODERATE TEMPO', color: '#06b6d4' };
    return { label: 'ACTIVE RECOVERY', color: '#10b981' };
  };

  const intensity = getIntensityInfo(activity.activityType, activity.caloriesBurned, activity.duration);

  return (
    <div className="glass-panel" style={{
      padding: '1.4rem',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: '1.15rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Top Header */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
            }}>
              <ActivityIcon type={activity.activityType} size={22} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className={`badge ${badgeClass}`}>
                  <span className="badge-dot" />
                  {activity.activityType}
                </span>
                <span style={{
                  fontSize: '0.65rem',
                  fontWeight: '800',
                  color: intensity.color,
                  letterSpacing: '0.06em',
                  background: 'rgba(0, 0, 0, 0.35)',
                  padding: '0.15rem 0.45rem',
                  borderRadius: '4px',
                  border: `1px solid ${intensity.color}33`,
                }}>
                  {intensity.label}
                </span>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>
                {formatDate(activity.date)}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {onEdit && (
              <button
                onClick={() => onEdit(activity)}
                title="Edit workout"
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '8px',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '0.4rem',
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'all 0.2s',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.color = 'var(--accent-volt)';
                  e.currentTarget.style.borderColor = 'var(--accent-volt-border)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.color = 'var(--text-muted)';
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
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
                title="Delete workout"
                style={{
                  background: 'rgba(255, 67, 101, 0.08)',
                  border: '1px solid rgba(255, 67, 101, 0.2)',
                  borderRadius: '8px',
                  color: '#ff859d',
                  cursor: 'pointer',
                  padding: '0.4rem',
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'all 0.2s',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = '#ff4365';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 67, 101, 0.08)';
                  e.currentTarget.style.color = '#ff859d';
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

        {/* Workout Key Metrics Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.65rem',
          padding: '0.85rem',
          background: 'rgba(7, 10, 15, 0.65)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid rgba(255, 255, 255, 0.04)',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              <ClockIcon size={12} /> Time
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#fff', marginTop: '0.2rem', fontFamily: 'var(--font-display)' }}>
              {activity.duration} <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)' }}>min</span>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.7rem', color: '#ff914d', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              <FlameIcon size={12} /> Burn
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#fff', marginTop: '0.2rem', fontFamily: 'var(--font-display)' }}>
              {activity.caloriesBurned} <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)' }}>kcal</span>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.7rem', color: '#06b6d4', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              <RouteIcon size={12} /> Dist
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: '800', color: '#fff', marginTop: '0.2rem', fontFamily: 'var(--font-display)' }}>
              {activity.distance ? `${activity.distance} km` : '—'}
            </div>
          </div>
        </div>
      </div>

      {/* Notes / Athlete Brief */}
      {activity.notes && (
        <div style={{
          fontSize: '0.825rem',
          color: 'var(--text-muted)',
          lineHeight: 1.45,
          background: 'rgba(255, 255, 255, 0.02)',
          borderLeft: '2px solid var(--accent-volt)',
          padding: '0.45rem 0.75rem',
          borderRadius: '0 6px 6px 0',
        }}>
          "{activity.notes}"
        </div>
      )}
    </div>
  );
}
