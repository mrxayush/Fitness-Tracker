import React from 'react';

export default function BmiGauge({ user, onEditProfile }) {
  const height = user?.height || 178;
  const weight = user?.weight || 74.5;
  const hM = height / 100;
  const bmi = user?.bmi || Math.round((weight / (hM * hM)) * 10) / 10;

  let category = 'Normal weight';
  let categoryColor = '#10b981';
  let percentage = 45; // 0 to 100 on gauge

  if (bmi < 18.5) {
    category = 'Underweight';
    categoryColor = '#38bdf8';
    percentage = Math.max(5, (bmi / 18.5) * 25);
  } else if (bmi < 25) {
    category = 'Normal weight';
    categoryColor = '#10b981';
    percentage = 25 + ((bmi - 18.5) / (25 - 18.5)) * 25;
  } else if (bmi < 30) {
    category = 'Overweight';
    categoryColor = '#f59e0b';
    percentage = 50 + ((bmi - 25) / (30 - 25)) * 25;
  } else {
    category = 'Obese';
    categoryColor = '#f43f5e';
    percentage = Math.min(95, 75 + ((bmi - 30) / 10) * 20);
  }

  // Ideal weight range calculation (BMI 18.5 - 24.9)
  const minIdeal = Math.round(18.5 * hM * hM * 10) / 10;
  const maxIdeal = Math.round(24.9 * hM * hM * 10) / 10;

  return (
    <div className="glass-panel" style={{ padding: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-dim)', fontWeight: '600', letterSpacing: '0.05em' }}>
            Biometrics & Health
          </span>
          <h4 style={{ fontSize: '1.1rem', color: '#fff', marginTop: '0.1rem' }}>
            Body Mass Index (BMI)
          </h4>
        </div>
        {onEditProfile && (
          <button
            onClick={onEditProfile}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-muted)',
              fontSize: '0.75rem',
              padding: '0.25rem 0.6rem',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Update Height/Weight
          </button>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '0.75rem' }}>
        <span style={{ fontSize: '2.25rem', fontWeight: '800', color: categoryColor, lineHeight: 1 }}>
          {bmi}
        </span>
        <div>
          <span style={{
            fontSize: '0.85rem',
            fontWeight: '600',
            color: categoryColor,
            background: `${categoryColor}22`,
            padding: '0.2rem 0.5rem',
            borderRadius: '4px',
            border: `1px solid ${categoryColor}44`,
          }}>
            {category}
          </span>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
            {height} cm • {weight} kg
          </div>
        </div>
      </div>

      {/* Visual BMI Bar Gauge */}
      <div style={{ position: 'relative', height: '10px', borderRadius: '5px', background: 'rgba(255, 255, 255, 0.08)', overflow: 'hidden', marginBottom: '0.5rem' }}>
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
          <div style={{ background: '#10b981' }} title="Normal (18.5 - 24.9)" />
          <div style={{ background: '#f59e0b' }} title="Overweight (25 - 29.9)" />
          <div style={{ background: '#f43f5e' }} title="Obese (30+)" />
        </div>
      </div>

      {/* Needle Marker Indicator */}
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
        background: 'rgba(0, 0, 0, 0.25)',
        padding: '0.5rem 0.75rem',
        borderRadius: '6px',
        border: '1px solid rgba(255, 255, 255, 0.04)',
      }}>
        Healthy target weight for {height} cm is <strong style={{ color: '#fff' }}>{minIdeal} - {maxIdeal} kg</strong>.
      </div>
    </div>
  );
}
