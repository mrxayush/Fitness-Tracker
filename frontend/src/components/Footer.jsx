import React from 'react';

export default function Footer() {
  return (
    <footer style={{
      marginTop: 'auto',
      borderTop: '1px solid var(--border-subtle)',
      background: 'rgba(7, 9, 14, 0.98)',
      padding: '2.5rem 0',
      color: 'var(--text-dim)',
      fontSize: '0.85rem',
    }}>
      <div className="container" style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.5rem',
      }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.25rem',
            fontWeight: '800',
            letterSpacing: '-0.03em',
            color: '#fff',
          }}>
            CORE<span style={{ color: 'var(--accent-volt)' }}>FIT</span>
          </div>
          <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-dim)', fontSize: '0.8rem' }}>
            High-Performance Fitness Tracker • Inspired by Phenomenon Studio & EmbarkX Course
          </p>
        </div>

        {/* Developer Endpoints */}
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <a
            href="http://localhost:8080/swagger-ui/index.html"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--text-muted)',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontWeight: '600',
              fontSize: '0.825rem',
              transition: 'color 0.2s',
            }}
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-volt)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            <span>Swagger OpenAPI UI</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>

          <a
            href="http://localhost:8080/h2-console"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--text-muted)',
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontWeight: '600',
              fontSize: '0.825rem',
              transition: 'color 0.2s',
            }}
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-volt)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            <span>H2 Database Console</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </div>

        {/* Tech Badges */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {['Spring Boot 3.4', 'JWT Auth', 'Hibernate', 'React 18', 'Vite', 'Docker'].map((tech) => (
            <span
              key={tech}
              style={{
                fontSize: '0.7rem',
                fontWeight: '700',
                padding: '0.2rem 0.55rem',
                borderRadius: '4px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-dim)',
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
