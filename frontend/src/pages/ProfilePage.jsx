import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import BmiGauge from '../components/BmiGauge';

export default function ProfilePage() {
  const { user, updateProfile, isBackendLive } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    age: user?.age || 28,
    height: user?.height || 178,
    weight: user?.weight || 74.5,
    gender: user?.gender || 'MALE',
  });
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSaveSuccess(false);
    try {
      await updateProfile({
        name: formData.name,
        age: parseInt(formData.age, 10),
        height: parseFloat(formData.height),
        weight: parseFloat(formData.weight),
        gender: formData.gender,
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3500);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2.5rem 0' }}>
      <div style={{ marginBottom: '2rem' }}>
        <span style={{
          fontSize: '0.725rem',
          fontWeight: '800',
          letterSpacing: '0.08em',
          color: 'var(--accent-volt)',
          textTransform: 'uppercase',
        }}>
          Athlete Specifications
        </span>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '2.4rem',
          fontWeight: '800',
          color: '#fff',
          marginTop: '0.2rem',
        }}>
          PROFILE & BIOMETRICS
        </h1>
        <p style={{ color: 'var(--text-dim)', fontSize: '0.925rem' }}>
          Calibrate height, weight, and biometric parameters for precision caloric modeling
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
        gap: '2rem',
      }} className="profile-grid">
        {/* Left Column: Form */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '1.25rem' }}>
            Biometric Calibration
          </h3>

          {saveSuccess && (
            <div style={{
              background: 'rgba(212, 255, 0, 0.12)',
              border: '1px solid var(--accent-volt-border)',
              color: 'var(--accent-volt)',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.85rem',
              fontWeight: '600',
              marginBottom: '1.25rem',
            }}>
              ✓ Biometric metrics and BMI re-calibrated successfully!
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Athlete Full Name</label>
              <input
                type="text"
                name="name"
                required
                className="form-input"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Registered Identifier (Email)</label>
              <input
                type="email"
                disabled
                className="form-input"
                value={user?.email || ''}
                style={{ opacity: 0.6, cursor: 'not-allowed' }}
              />
              <span style={{ fontSize: '0.725rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>
                Bound directly to your JWT bearer credential claim.
              </span>
            </div>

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

            <div className="form-group" style={{ marginBottom: '1.75rem' }}>
              <label className="form-label">Biological Gender Calibration</label>
              <select
                name="gender"
                className="form-select"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="MALE">Male (BMR calibrated)</option>
                <option value="FEMALE">Female (BMR calibrated)</option>
                <option value="OTHER">Other / Non-binary</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-volt"
            >
              {loading ? 'Calibrating...' : 'Update Athlete Biometrics'}
            </button>
          </form>
        </div>

        {/* Right Column: BMI Gauge & Account Status */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          <BmiGauge user={{ ...user, height: formData.height, weight: formData.weight }} />

          {/* Account Security & Environment */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h4 style={{ fontSize: '1rem', color: '#fff', marginBottom: '0.85rem' }}>
              Security & Engine Environment
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--text-muted)' }}>Authority Role:</span>
                <span className="badge" style={{ background: 'var(--accent-volt-subtle)', color: 'var(--accent-volt)', border: '1px solid var(--accent-volt-border)' }}>
                  {user?.role || 'ROLE_USER'}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--text-muted)' }}>Backend Engine:</span>
                <span style={{ color: isBackendLive ? 'var(--accent-volt)' : '#fbbf24', fontWeight: '700' }}>
                  {isBackendLive ? 'Spring Boot 8080 (Live)' : 'Preview Mode'}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--text-muted)' }}>Security Standard:</span>
                <span style={{ color: '#fff' }}>HMAC-SHA256 JWT</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .profile-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
