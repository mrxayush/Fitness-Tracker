import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { PlusIcon, ZapIcon } from './Icons';

export default function Navbar({ activePage, setActivePage, onOpenAddModal }) {
  const { user, logout, isBackendLive } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'activities', label: 'Workouts' },
    { id: 'recommendations', label: 'AI Protocols' },
    { id: 'profile', label: 'Athlete Profile' },
  ];

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(7, 9, 14, 0.88)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border-subtle)',
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '76px',
      }}>
        {/* CoreFit Brand Identity */}
        <div 
          onClick={() => setActivePage('dashboard')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', cursor: 'pointer' }}
        >
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'var(--accent-volt)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(212, 255, 0, 0.35)',
            transform: 'rotate(-3deg)',
            transition: 'transform 0.2s',
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#05070a" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.45rem',
              fontWeight: '800',
              letterSpacing: '-0.04em',
              color: '#ffffff',
              lineHeight: 1,
            }}>
              CORE<span style={{ color: 'var(--accent-volt)' }}>FIT</span>
            </div>
            <div style={{
              fontSize: '0.625rem',
              fontWeight: '700',
              color: 'var(--text-dim)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginTop: '0.15rem',
            }}>
              Performance Studio
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'none', gap: '0.35rem', alignItems: 'center' }} className="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                background: activePage === item.id ? 'var(--accent-volt-subtle)' : 'transparent',
                color: activePage === item.id ? 'var(--accent-volt)' : 'var(--text-muted)',
                border: activePage === item.id ? '1px solid var(--accent-volt-border)' : '1px solid transparent',
                padding: '0.55rem 1.15rem',
                borderRadius: 'var(--radius-full)',
                fontWeight: '700',
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                cursor: 'pointer',
                transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Section: Status, Quick Log, Profile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Live Spring Boot Backend Indicator */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.3rem 0.75rem',
            borderRadius: '9999px',
            fontSize: '0.725rem',
            fontWeight: '700',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            background: isBackendLive ? 'rgba(212, 255, 0, 0.1)' : 'rgba(245, 158, 11, 0.12)',
            border: isBackendLive ? '1px solid var(--accent-volt-border)' : '1px solid rgba(245, 158, 11, 0.3)',
            color: isBackendLive ? 'var(--accent-volt)' : '#fbbf24',
          }} title={isBackendLive ? 'Connected live to Spring Boot REST API (Port 8080)' : 'Running in offline preview demo mode'}>
            <span style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: isBackendLive ? 'var(--accent-volt)' : '#f59e0b',
              boxShadow: isBackendLive ? '0 0 10px #d4ff00' : 'none',
              display: 'inline-block',
            }} />
            <span style={{ display: 'none' }} className="status-label">
              {isBackendLive ? 'Spring Boot 8080' : 'Demo Mode'}
            </span>
            <span className="status-short">
              {isBackendLive ? 'Live API' : 'Demo'}
            </span>
          </div>

          {/* Quick Log Button in Navbar */}
          {user && (
            <button
              onClick={onOpenAddModal}
              className="btn btn-volt btn-sm quick-log-nav"
              style={{ display: 'none' }}
            >
              <PlusIcon size={16} />
              <span>Log Session</span>
            </button>
          )}

          {user && (
            <div style={{ display: 'none', alignItems: 'center', gap: '0.65rem' }} className="user-section">
              <div 
                onClick={() => setActivePage('profile')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  cursor: 'pointer',
                  padding: '0.35rem 0.75rem',
                  borderRadius: 'var(--radius-full)',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  transition: 'border-color 0.2s',
                }}
              >
                <div style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                  border: '1px solid var(--accent-volt-border)',
                  color: 'var(--accent-volt)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  fontWeight: '800',
                }}>
                  {user.name ? user.name.charAt(0).toUpperCase() : 'A'}
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-main)' }}>
                  {user.name?.split(' ')[0] || 'Athlete'}
                </span>
              </div>

              <button
                onClick={logout}
                title="Sign out"
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '50%',
                  width: '34px',
                  height: '34px',
                  color: 'var(--text-dim)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.color = '#ff4365';
                  e.currentTarget.style.borderColor = 'rgba(255, 67, 101, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.color = 'var(--text-dim)';
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </button>
            </div>
          )}

          {/* Mobile hamburger menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-toggle"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-sm)',
              color: 'var(--text-main)',
              padding: '0.55rem',
              cursor: 'pointer',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div style={{
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border-medium)',
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.65rem',
          animation: 'fadeIn 0.2s ease-out',
        }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActivePage(item.id);
                setMobileMenuOpen(false);
              }}
              style={{
                textAlign: 'left',
                padding: '0.85rem 1.15rem',
                borderRadius: 'var(--radius-sm)',
                background: activePage === item.id ? 'var(--accent-volt-subtle)' : 'transparent',
                color: activePage === item.id ? 'var(--accent-volt)' : 'var(--text-main)',
                border: activePage === item.id ? '1px solid var(--accent-volt-border)' : 'none',
                fontWeight: '700',
                fontSize: '0.9rem',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          ))}
          {user && (
            <>
              <button
                onClick={() => {
                  onOpenAddModal();
                  setMobileMenuOpen(false);
                }}
                className="btn btn-volt"
                style={{ width: '100%', marginTop: '0.5rem' }}
              >
                <PlusIcon size={16} /> Log Session
              </button>
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                style={{
                  textAlign: 'left',
                  padding: '0.75rem 1.15rem',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(255, 67, 101, 0.1)',
                  color: '#ff859d',
                  border: 'none',
                  fontWeight: '700',
                  cursor: 'pointer',
                  marginTop: '0.25rem',
                }}
              >
                Sign Out
              </button>
            </>
          )}
        </div>
      )}

      <style>{`
        @media (min-width: 900px) {
          .desktop-nav { display: flex !important; }
          .quick-log-nav { display: inline-flex !important; }
          .user-section { display: flex !important; }
          .mobile-toggle { display: none !important; }
          .status-label { display: inline !important; }
          .status-short { display: none !important; }
        }
      `}</style>
    </header>
  );
}
