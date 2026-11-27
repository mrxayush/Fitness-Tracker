import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Register({ onNavigateToLogin }) {
  const { register, loading, authError } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    age: 26,
    height: 175,
    weight: 70,
    gender: 'MALE',
  });
  const [localError, setLocalError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError(null);
    if (!formData.name || !formData.email || !formData.password) {
      setLocalError('Please complete all required fields.');
      return;
    }
    if (formData.password.length < 6) {
      setLocalError('Password must be at least 6 characters long.');
      return;
    }

    const res = await register({
      ...formData,
      age: parseInt(formData.age, 10),
      height: parseFloat(formData.height),
      weight: parseFloat(formData.weight),
    });

    if (!res.success) {
      setLocalError(res.error || 'Registration failed');
    }
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 160px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2.5rem 1rem',
    }}>
      <div className="glass-panel" style={{
        width: '100%',
        maxWidth: '540px',
        padding: '2.75rem 2.25rem',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border-medium)',
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.75rem',
            fontWeight: '800',
            letterSpacing: '-0.04em',
            color: '#fff',
            lineHeight: 1,
            marginBottom: '0.65rem',
          }}>
            CORE<span style={{ color: 'var(--accent-volt)' }}>FIT</span>
          </div>

          <h2 style={{ fontSize: '1.35rem', color: '#fff' }}>
            Athlete Intake & Calibration
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.2rem' }}>
            Initialize biometric profile for precision caloric and performance modeling
          </p>
        </div>

        {/* Error notification */}
        {(localError || authError) && (
          <div style={{
            background: 'rgba(255, 67, 101, 0.15)',
            border: '1px solid rgba(255, 67, 101, 0.35)',
            color: '#ff859d',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.85rem',
            marginBottom: '1.25rem',
          }}>
            {localError || authError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              name="name"
              required
              className="form-input"
              placeholder="e.g. Alex Morgan"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              name="email"
              required
              className="form-input"
              placeholder="alex@corefit.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label">Password *</label>
            <input
              type="password"
              name="password"
              required
              minLength={6}
              className="form-input"
              placeholder="At least 6 characters"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {/* Biometrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.85rem' }}>
            <div className="form-group">
              <label className="form-label">Age</label>
              <input
                type="number"
                name="age"
                min="10"
                max="120"
                className="form-input"
                value={formData.age}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Height (cm)</label>
              <input
                type="number"
                name="height"
                min="50"
                max="250"
                step="0.5"
                className="form-input"
                value={formData.height}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Weight (kg)</label>
              <input
                type="number"
                name="weight"
                min="20"
                max="300"
                step="0.5"
                className="form-input"
                value={formData.weight}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Gender */}
          <div className="form-group" style={{ marginBottom: '1.75rem' }}>
            <label className="form-label">Gender (BMR Calculation)</label>
            <select
              name="gender"
              className="form-select"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
              <option value="OTHER">Other / Non-binary</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-volt"
            style={{ width: '100%', padding: '0.85rem', fontSize: '1rem' }}
          >
            {loading ? 'Creating Athlete Profile...' : 'Complete Registration'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Already registered?{' '}
          <button
            type="button"
            onClick={onNavigateToLogin}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--accent-volt)',
              fontWeight: '700',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
