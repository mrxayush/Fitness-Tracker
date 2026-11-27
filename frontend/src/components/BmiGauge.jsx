import React from 'react';
import { HeartPulseIcon } from './Icons';

export default function BmiGauge({ user, onEditProfile }) {
  const hasMeasurements = Boolean(user?.height && user?.weight && user.height > 0 && user.weight > 0);

  if (!hasMeasurements) {
    return (
      <div className="glass-panel" style={{ padding: '1.5rem', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'rgba(255, 255, 255, 0.05)',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <HeartPulseIcon size={18} />
            </div>
            <div>
              <span style={{ fontSize: '0.6875rem', textTransform: 'uppercase', color: 'var(--text-dim)', fontWeight: '700', letterSpacing: '0.06em' }}>
                Biometric Calibration
              </span>
              <h4 style={{ fontSize: '1rem', color: '#fff', marginTop: '0.1rem' }}>
                Body Mass Index (BMI)
              </h4>
            </div>
          </div>
        </div>

        <div style={{
          padding: '1.25rem',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px dashed var(--border-medium)',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-dim)', fontFamily: 'var(--font-display)', marginBottom: '0.35rem' }}>
            --.-
          </div>
          <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.5 }}>
            No body measurements recorded yet. Add height and weight to calculate your BMI and calibrate caloric burn.
          </div>
          {onEditProfile && (
            <button
              onClick={onEditProfile}
              className="btn btn-outline-volt"
              style={{
                fontSize: '0.785rem',
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-full)',
              }}
            >
              Add Measurements
            </button>
          )}
        </div>
      </div>
    );
  }

  const height = user.height;
  const weight = user.weight;
  const hM = height / 100;
  const bmi = user.bmi || Math.round((weight / (hM * hM)) * 10) / 10;

  let category = 'OPTIMAL';
  let categoryColor = 'var(--accent-volt)';
  let percentage = 45;

  if (bmi < 18.5) {
    category = 'UNDERWEIGHT';
    categoryColor = '#38bdf8';
    percentage = Math.max(8, (bmi / 18.5) * 25);
  } else if (bmi < 25) {
    category = 'OPTIMAL HEALTH';
    categoryColor = 'var(--accent-volt)';
    percentage = 25 + ((bmi - 18.5) / (25 - 18.5)) * 25;
  } else if (bmi < 30) {
    category = 'OVERWEIGHT';
    categoryColor = '#f59e0b';
    percentage = 50 + ((bmi - 25) / (30 - 25)) * 25;
  } else {
    category = 'OBESE';
    categoryColor = '#ef4444';
    percentage = Math.min(94, 75 + ((bmi - 30) / 10) * 20);
  }

  const minIdeal = Math.round(18.5 * hM * hM * 10) / 10;
  const maxIdeal = Math.round(24.9 * hM * hM * 10) / 10;

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: 'rgba(212, 255, 0, 0.12)',
            color: 'var(--accent-volt)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <HeartPulseIcon size={18} />
          </div>
          <div>
            <span style={{ fontSize: '0.6875rem', textTransform: 'uppercase', color: 'var(--text-dim)', fontWeight: '700', letterSpacing: '0.06em' }}>
              Biometric Calibration
            </span>
            <h4 style={{ fontSize: '1rem', color: '#fff', marginTop: '0.1rem' }}>
              Body Mass Index (BMI)
            </h4>
          </div>
        </div>

        {onEditProfile && (
          <button
            onClick={onEditProfile}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-muted)',
              fontSize: '0.75rem',
              fontWeight: '600',
              padding: '0.3rem 0.75rem',
              borderRadius: 'var(--radius-full)',
              cursor: 'pointer',
            }}
          >
            Update
          </button>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.85rem', marginBottom: '1rem' }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '2.5rem',
          fontWeight: '800',
          color: categoryColor,
          lineHeight: 1,
        }}>
          {bmi}
        </span>
        <div>
          <span style={{
            fontSize: '0.75rem',
            fontWeight: '700',
            color: categoryColor,
            background: `${categoryColor}15`,
            padding: '0.2rem 0.55rem',
            borderRadius: '4px',
            border: `1px solid ${categoryColor}30`,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}>
            {category}
          </span>
          <div style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
            Current: <strong style={{ color: '#fff' }}>{height} cm</strong> • <strong style={{ color: '#fff' }}>{weight} kg</strong>
          </div>
        </div>
      </div>

      {/* Visual Bar Gauge */}
      <div style={{
        position: 'relative',
        height: '6px',
        borderRadius: '3px',
        background: 'rgba(255, 255, 255, 0.06)',
        overflow: 'hidden',
        marginBottom: '0.4rem',
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          right: 0,
          display: 'grid',
          gridTemplateColumns: '25% 25% 25% 25%',
        }}>
          <div style={{ background: '#38bdf8' }} title="Underweight (< 18.5)" />
          <div style={{ background: '#10b981' }} title="Optimal (18.5 - 24.9)" />
          <div style={{ background: '#f59e0b' }} title="Overweight (25 - 29.9)" />
          <div style={{ background: '#ef4444' }} title="Obese (30+)" />
        </div>
      </div>

      {/* Needle */}
      <div style={{ position: 'relative', height: '10px', marginBottom: '0.75rem' }}>
        <div style={{
          position: 'absolute',
          left: `${percentage}%`,
          transform: 'translateX(-50%)',
          width: 0,
          height: 0,
          borderLeft: '4px solid transparent',
          borderRight: '4px solid transparent',
          borderBottom: '6px solid #fff',
        }} />
      </div>

      <div style={{
        fontSize: '0.785rem',
        color: 'var(--text-muted)',
        background: 'rgba(255, 255, 255, 0.03)',
        padding: '0.65rem 0.85rem',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid var(--border-subtle)',
      }}>
        Healthy target mass for <strong style={{ color: '#fff' }}>{height} cm</strong> is <strong style={{ color: 'var(--text-main)' }}>{minIdeal} – {maxIdeal} kg</strong>.
      </div>
    </div>
  );
}
