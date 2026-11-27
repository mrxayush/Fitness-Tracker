import React from 'react';
import { API_BASE_URL } from '../api/apiService';

export default function Footer() {
  const backendBase = API_BASE_URL.replace(/\/api$/, '');
  const swaggerUrl = backendBase ? `${backendBase}/swagger-ui.html` : '/swagger-ui.html';

  return (
    <footer style={{
      marginTop: 'auto',
      borderTop: '1px solid var(--border-subtle)',
      background: 'rgba(9, 11, 16, 0.98)',
      padding: '2rem 0',
      color: 'var(--text-dim)',
      fontSize: '0.8125rem',
    }}>
      <div className="container" style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.25rem',
      }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.1rem',
            fontWeight: '700',
            letterSpacing: '-0.02em',
            color: '#fff',
          }}>
            CoreFit
          </div>
          <p style={{ margin: '0.2rem 0 0 0', color: 'var(--text-dim)', fontSize: '0.75rem' }}>
            Production Fitness Tracking & Biometric SaaS Platform
          </p>
        </div>

        {/* API documentation link */}
        <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
          <a
            href={swaggerUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--text-muted)',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontWeight: '500',
              fontSize: '0.8125rem',
              transition: 'color 0.15s ease',
            }}
            onMouseOver={(e) => e.currentTarget.style.color = '#fff'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            <span>API Documentation</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
          <span style={{ color: 'var(--border-medium)' }}>•</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
            © {new Date().getFullYear()} CoreFit Inc. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
