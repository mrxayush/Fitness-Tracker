import React from 'react';
import { FlameIcon, ClockIcon, RouteIcon, TrophyIcon, PlusIcon, SparklesIcon, ZapIcon } from '../components/Icons';
import ActivityCard from '../components/ActivityCard';
import RecommendationCard from '../components/RecommendationCard';
import BmiGauge from '../components/BmiGauge';

export default function Dashboard({
  user,
  activities,
  stats,
  recommendations,
  onOpenAddModal,
  onEditActivity,
  onDeleteActivity,
  onNavigateToActivities,
  onNavigateToRecommendations,
  onNavigateToProfile,
}) {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  // Calculate weekly goal percentage (e.g., target 5 workouts/week)
  const weeklyTarget = 5;
  const currentWeekCount = Math.min(weeklyTarget, stats.totalWorkouts || 0);
  const weeklyPercentage = Math.round((currentWeekCount / weeklyTarget) * 100);

  return (
    <div style={{ padding: '2.5rem 0' }}>
      {/* CoreFit Hero Header Banner */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: '1.5rem',
        marginBottom: '2.25rem',
      }}>
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.2rem 0.65rem',
            borderRadius: '9999px',
            background: 'var(--accent-volt-subtle)',
            border: '1px solid var(--accent-volt-border)',
            color: 'var(--accent-volt)',
            fontSize: '0.725rem',
            fontWeight: '800',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '0.75rem',
          }}>
            <ZapIcon size={12} />
            <span>DAILY TRAINING DISCIPLINE • {currentDate}</span>
          </div>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.75rem',
            fontWeight: '800',
            color: '#fff',
            lineHeight: 1.05,
            letterSpacing: '-0.04em',
          }}>
            ELEVATE YOUR <span style={{ color: 'var(--accent-volt)' }}>PERFORMANCE</span>
          </h1>

          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '0.5rem', maxWidth: '600px' }}>
            Welcome back, <strong style={{ color: '#fff' }}>{user?.name || 'Athlete'}</strong>. Monitor metabolic burn, log high-output training, and optimize recovery.
          </p>
        </div>

        {/* CTA */}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={onOpenAddModal} className="btn btn-volt" style={{ padding: '0.85rem 1.75rem' }}>
            <PlusIcon size={18} />
            <span>Record Workout</span>
          </button>
        </div>
      </div>

      {/* Weekly Progress Milestone Strip */}
      <div className="glass-panel" style={{
        padding: '1.25rem 1.75rem',
        marginBottom: '2rem',
        background: 'linear-gradient(90deg, rgba(212, 255, 0, 0.08) 0%, rgba(14, 19, 28, 0.9) 100%)',
        border: '1px solid var(--border-medium)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'var(--accent-volt)',
            color: '#05070a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '800',
            fontSize: '1.1rem',
          }}>
            {weeklyPercentage}%
          </div>
          <div>
            <div style={{ fontSize: '0.95rem', fontWeight: '800', color: '#fff' }}>
              Weekly Consistency Target
            </div>
            <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>
              Completed <strong style={{ color: 'var(--accent-volt)' }}>{currentWeekCount}</strong> of <strong style={{ color: '#fff' }}>{weeklyTarget}</strong> recommended training sessions this cycle.
            </div>
          </div>
        </div>

        {/* Mini progress bar */}
        <div style={{ flex: '1 1 200px', maxWidth: '320px' }}>
          <div style={{
            height: '8px',
            borderRadius: '4px',
            background: 'rgba(255, 255, 255, 0.08)',
            overflow: 'hidden',
          }}>
            <div style={{
              width: `${weeklyPercentage}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #d4ff00, #bef264)',
              boxShadow: '0 0 12px rgba(212, 255, 0, 0.5)',
              borderRadius: '4px',
              transition: 'width 0.4s ease',
            }} />
          </div>
        </div>
      </div>

      {/* 4 CoreFit High-Contrast KPI Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
        gap: '1.25rem',
        marginBottom: '2.5rem',
      }}>
        {/* KPI 1: Sessions */}
        <div className="glass-panel" style={{ padding: '1.4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', fontWeight: '800', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Total Volume
            </span>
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
              <TrophyIcon size={16} />
            </div>
          </div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.4rem',
            fontWeight: '800',
            color: '#fff',
            lineHeight: 1,
          }}>
            {stats.totalWorkouts || 0}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
            Primary Focus: <strong style={{ color: 'var(--accent-volt)' }}>{stats.mostFrequentActivity || 'None'}</strong>
          </div>
        </div>

        {/* KPI 2: Calories Burned */}
        <div className="glass-panel" style={{ padding: '1.4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', fontWeight: '800', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Metabolic Burn
            </span>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'rgba(255, 120, 40, 0.12)',
              color: '#ff914d',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <FlameIcon size={16} />
            </div>
          </div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.4rem',
            fontWeight: '800',
            color: '#fff',
            lineHeight: 1,
          }}>
            {stats.totalCaloriesBurned ? Math.round(stats.totalCaloriesBurned) : 0}
            <span style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-muted)', marginLeft: '0.35rem' }}>kcal</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
            Avg <strong style={{ color: '#fff' }}>{stats.averageCaloriesPerWorkout || 0} kcal</strong> per session
          </div>
        </div>

        {/* KPI 3: Active Time */}
        <div className="glass-panel" style={{ padding: '1.4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', fontWeight: '800', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Time in Motion
            </span>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'rgba(16, 185, 129, 0.12)',
              color: '#10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <ClockIcon size={16} />
            </div>
          </div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.4rem',
            fontWeight: '800',
            color: '#fff',
            lineHeight: 1,
          }}>
            {Math.floor((stats.totalDurationMinutes || 0) / 60)}h {(stats.totalDurationMinutes || 0) % 60}m
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
            Cumulative aerobic & anaerobic
          </div>
        </div>

        {/* KPI 4: Distance */}
        <div className="glass-panel" style={{ padding: '1.4rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', fontWeight: '800', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Distance Covered
            </span>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'rgba(6, 182, 212, 0.12)',
              color: '#06b6d4',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <RouteIcon size={16} />
            </div>
          </div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.4rem',
            fontWeight: '800',
            color: '#fff',
            lineHeight: 1,
          }}>
            {stats.totalDistanceKm || 0}
            <span style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-muted)', marginLeft: '0.35rem' }}>km</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
            Outdoor running & cycling
          </div>
        </div>
      </div>

      {/* Main Bento Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1.8fr) minmax(0, 1.2fr)',
        gap: '2rem',
      }} className="dashboard-grid">
        {/* Left Column: Recent Workouts */}
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.25rem',
          }}>
            <div>
              <h3 style={{ fontSize: '1.4rem', color: '#fff' }}>Training Logs</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Recent high-performance sessions</p>
            </div>
            <button
              onClick={onNavigateToActivities}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--accent-volt)',
                fontSize: '0.85rem',
                fontWeight: '700',
                cursor: 'pointer',
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
              }}
            >
              All Workouts ({activities.length}) →
            </button>
          </div>

          {activities.length === 0 ? (
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>⚡</div>
              <h4 style={{ color: '#fff', marginBottom: '0.3rem' }}>No training logged yet</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                Record your first session to calibrate caloric burn and generate AI coaching protocols.
              </p>
              <button onClick={onOpenAddModal} className="btn btn-volt btn-sm">
                <PlusIcon size={16} /> Log First Session
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              {activities.slice(0, 4).map((activity) => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  onEdit={onEditActivity}
                  onDelete={onDeleteActivity}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Biometrics & AI Coaching */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          {/* Biometrics Calibration Widget */}
          <BmiGauge user={user} onEditProfile={onNavigateToProfile} />

          {/* AI Coaching & Recovery Protocol Widget */}
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.25rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <SparklesIcon size={18} />
                <h3 style={{ fontSize: '1.3rem', color: '#fff' }}>AI Protocols</h3>
              </div>
              <button
                onClick={onNavigateToRecommendations}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--accent-volt)',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                View Protocols →
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              {recommendations.slice(0, 2).map((rec) => (
                <RecommendationCard key={rec.id} recommendation={rec} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .dashboard-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
