import React from 'react';
import { HeartPulseIcon } from './Icons';

export default function BmiGauge({ user, onEditProfile }) {
  const height = user?.height || 178;
  const weight = user?.weight || 74.5;
  const hM = height / 100;
  const bmi = user?.bmi || Math.round((weight / (hM * hM)) * 10) / 10;

  let category = 'OPTIMAL HEALTH';
  let categoryColor = '#d4ff00';
  let percentage = 45; // 0 to 100

  if (bmi < 18.5) {
    category = 'LEAN / UNDERWEIGHT';
    categoryColor = '#38bdf8';
    percentage = Math.max(8, (bmi / 18.5) * 25);
  } else if (bmi < 25) {
    category = 'OPTIMAL ATHLETIC BMI';
    categoryColor = '#d4ff00';
    percentage = 25 + ((bmi - 18.5) / (25 - 18.5)) * 25;
  } else if (bmi < 30) {
    category = 'OVERWEIGHT THRESHOLD';
    categoryColor = '#ff914d';
    percentage = 50 + ((bmi - 25) / (30 - 25)) * 25;
  } else {
    category = 'HIGH ADIPOSE (OBESE)';
    categoryColor = '#ff4365';
    percentage = Math.min(94, 75 + ((bmi - 30) / 10) * 20);
  }

  // Target weight calculation (BMI 18.5 - 24.9)
  const minIdeal = Math.round(18.5 * hM * hM * 10) / 10;
  const maxIdeal = Math.round(24.9 * hM * hM * 10) / 10;

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', position: 'relative' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            background: 'rgba(212, 255, 0, 0.12)',
            color: 'var(--accent-volt)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <HeartPulseIcon size={16} />
          </div>
          <div>
            <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--text-dim)', fontWeight: '800', letterSpacing: '0.08em' }}>
              Biometric Calibration
            </span>
            <h4 style={{ fontSize: '1.05rem', color: '#fff', marginTop: '0.1rem' }}>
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
              fontSize: '0.725rem',
              fontWeight: '700',
              padding: '0.3rem 0.7rem',
              borderRadius: 'var(--radius-full)',
              cursor: 'pointer',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            Calibrate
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
            fontWeight: '800',
            color: categoryColor,
            background: `${categoryColor}18`,
            padding: '0.2rem 0.6rem',
            borderRadius: '4px',
            border: `1px solid ${categoryColor}35`,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }}>
            {category}
          </span>
          <div style={{ fontSize: '0.785rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
            Current: <strong style={{ color: '#fff' }}>{height} cm</strong> • <strong style={{ color: '#fff' }}>{weight} kg</strong>
          </div>
        </div>
      </div>

      {/* Visual CoreFit Bar Gauge */}
      <div style={{
        position: 'relative',
        height: '8px',
        borderRadius: '4px',
        background: 'rgba(255, 255, 255, 0.06)',
        overflow: 'hidden',
        marginBottom: '0.5rem',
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
          <div style={{ background: '#38bdf8' }} title="Lean (< 18.5)" />
          <div style={{ background: '#d4ff00' }} title="Optimal (18.5 - 24.9)" />
          <div style={{ background: '#ff914d' }} title="Overweight (25 - 29.9)" />
          <div style={{ background: '#ff4365' }} title="Obese (30+)" />
        </div>
      </div>

      {/* Marker needle */}
      <div style={{ position: 'relative', height: '14px', marginBottom: '0.75rem' }}>
        <div style={{
          position: 'absolute',
          left: `${percentage}%`,
          transform: 'translateX(-50%)',
          width: 0,
          height: 0,
          borderLeft: '5px solid transparent',
          borderRight: '5px solid transparent',
          borderBottom: '7px solid #fff',
        }} />
      </div>

      <div style={{
        fontSize: '0.785rem',
        color: 'var(--text-muted)',
        background: 'rgba(7, 10, 15, 0.7)',
        padding: '0.65rem 0.85rem',
        borderRadius: 'var(--radius-sm)',
        border: '1px solid rgba(255, 255, 255, 0.04)',
      }}>
        Recommended target mass for <strong style={{ color: '#fff' }}>{height} cm</strong> athlete frame is <strong style={{ color: 'var(--accent-volt)' }}>{minIdeal} – {maxIdeal} kg</strong>.
      </div>
    </div>
  );
}
