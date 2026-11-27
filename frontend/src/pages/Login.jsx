import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Login({ onNavigateToRegister }) {
  const { login, loading, authError } = useAuth();
  const [email, setEmail] = useState('john@example.com');
  const [password, setPassword] = useState('password123');
  const [localError, setLocalError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError(null);
    const res = await login(email, password);
    if (!res.success) {
      setLocalError(res.error || 'Authentication rejected. Check credentials.');
    }
  };

  const fillDemo = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setLocalError(null);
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
        maxWidth: '460px',
        padding: '2.75rem 2.25rem',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border-medium)',
      }}>
        {/* CoreFit Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
          <div style={{
            width: '52px',
            height: '52px',
            margin: '0 auto 1.25rem',
            borderRadius: '16px',
            background: 'var(--accent-volt)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 25px rgba(212, 255, 0, 0.4)',
            transform: 'rotate(-4deg)',
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#05070a" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>

          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.75rem',
            fontWeight: '800',
            letterSpacing: '-0.04em',
            color: '#fff',
            lineHeight: 1,
          }}>
            CORE<span style={{ color: 'var(--accent-volt)' }}>FIT</span>
          </div>

          <h2 style={{ fontSize: '1.25rem', color: '#fff', marginTop: '0.65rem' }}>
            Athlete Portal Access
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.2rem' }}>
            Sign in to synchronize training logs & biometric metrics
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

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Athlete Email</label>
            <input
              type="email"
              required
              className="form-input"
              placeholder="athlete@corefit.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.75rem' }}>
            <label className="form-label">Security Key / Password</label>
            <input
              type="password"
              required
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-volt"
            style={{ width: '100%', padding: '0.85rem', fontSize: '1rem' }}
          >
            {loading ? 'Authenticating...' : 'Access Portal'}
          </button>
        </form>

        {/* Quick Demo Autofill */}
        <div style={{ marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{
            fontSize: '0.7rem',
            fontWeight: '800',
            color: 'var(--text-dim)',
            textAlign: 'center',
            marginBottom: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}>
            Quick Demo Autofill
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
            <button
              type="button"
              onClick={() => fillDemo('john@example.com', 'password123')}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.75rem', fontWeight: '700' }}
            >
              ⚡ John (User)
            </button>
            <button
              type="button"
              onClick={() => fillDemo('admin@example.com', 'admin123')}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: '0.75rem', fontWeight: '700' }}
            >
              🛡️ Admin
            </button>
          </div>
        </div>

        {/* Create Account prompt */}
        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          New to CoreFit?{' '}
          <button
            type="button"
            onClick={onNavigateToRegister}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--accent-volt)',
              fontWeight: '700',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            Register Athlete Profile
          </button>
        </div>
      </div>
    </div>
  );
}
