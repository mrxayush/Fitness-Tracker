import React from 'react';
import { FlameIcon, ClockIcon, RouteIcon, TrophyIcon, PlusIcon, SparklesIcon } from '../components/Icons';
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
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div style={{ padding: '2rem 0' }}>
      {/* Welcome Banner */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.25rem',
        marginBottom: '2rem',
      }}>
        <div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>
            {currentDate}
          </div>
          <h1 style={{ fontSize: '2rem', color: '#fff' }}>
            Welcome, <span style={{ color: 'var(--primary)' }}>{user?.name || 'Athlete'}</span> 👋
          </h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.95rem' }}>
            Track workouts, monitor caloric burn, and stay on target with AI health guidance.
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="btn btn-primary"
          style={{ padding: '0.75rem 1.4rem' }}
        >
          <PlusIcon size={18} />
          <span>Log Workout</span>
        </button>
      </div>

      {/* 4 Metric KPI Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1.25rem',
        marginBottom: '2rem',
      }}>
        {/* Card 1: Total Workouts */}
        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
            <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: '600' }}>
              TOTAL SESSIONS
            </span>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'rgba(99, 102, 241, 0.15)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <TrophyIcon size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#fff', lineHeight: 1 }}>
            {stats.totalWorkouts || 0}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.4rem' }}>
            Most frequent: <strong style={{ color: '#fff' }}>{stats.mostFrequentActivity || 'None'}</strong>
          </div>
        </div>

        {/* Card 2: Calories Burned */}
        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
            <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: '600' }}>
              CALORIES BURNED
            </span>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'rgba(245, 158, 11, 0.15)',
              color: '#f59e0b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <FlameIcon size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#fff', lineHeight: 1 }}>
            {stats.totalCaloriesBurned ? Math.round(stats.totalCaloriesBurned) : 0}
            <span style={{ fontSize: '1rem', fontWeight: '400', color: 'var(--text-muted)', marginLeft: '0.3rem' }}>kcal</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.4rem' }}>
            Avg <strong style={{ color: '#fff' }}>{stats.averageCaloriesPerWorkout || 0} kcal</strong> per session
          </div>
        </div>

        {/* Card 3: Active Duration */}
        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
            <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: '600' }}>
              ACTIVE DURATION
            </span>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'rgba(16, 185, 129, 0.15)',
              color: '#10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <ClockIcon size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#fff', lineHeight: 1 }}>
            {Math.floor((stats.totalDurationMinutes || 0) / 60)}h {(stats.totalDurationMinutes || 0) % 60}m
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.4rem' }}>
            Total time in active motion
          </div>
        </div>

        {/* Card 4: Distance Covered */}
        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
            <span style={{ fontSize: '0.825rem', color: 'var(--text-muted)', fontWeight: '600' }}>
              DISTANCE COVERED
            </span>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'rgba(6, 182, 212, 0.15)',
              color: '#06b6d4',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <RouteIcon size={18} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#fff', lineHeight: 1 }}>
            {stats.totalDistanceKm || 0}
            <span style={{ fontSize: '1rem', fontWeight: '400', color: 'var(--text-muted)', marginLeft: '0.3rem' }}>km</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.4rem' }}>
            Running, cycling & walking total
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1.8fr) minmax(0, 1.2fr)',
        gap: '1.75rem',
      }} className="dashboard-grid">
        {/* Left Column: Recent Workouts */}
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem',
          }}>
            <div>
              <h3 style={{ fontSize: '1.3rem', color: '#fff' }}>Recent Workouts</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Your latest logged training sessions</p>
            </div>
            <button
              onClick={onNavigateToActivities}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--primary)',
                fontSize: '0.85rem',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              View all ({activities.length}) →
            </button>
          </div>

          {activities.length === 0 ? (
            <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🏋️‍♂️</div>
              <h4 style={{ color: '#fff', marginBottom: '0.3rem' }}>No workouts recorded yet</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
                Log your first workout to start tracking calories, active minutes, and smart insights.
              </p>
              <button onClick={onOpenAddModal} className="btn btn-primary btn-sm">
                <PlusIcon size={16} /> Log First Workout
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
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

        {/* Right Column: BMI Gauge & Top Recommendations */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Health & BMI Widget */}
          <BmiGauge user={user} onEditProfile={onNavigateToProfile} />

          {/* AI / Smart Recommendations Widget */}
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <SparklesIcon size={18} className="text-primary" />
                <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>AI Health Insights</h3>
              </div>
              <button
                onClick={onNavigateToRecommendations}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--primary)',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                All Insights →
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {recommendations.slice(0, 2).map((rec) => (
                <RecommendationCard key={rec.id} recommendation={rec} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .dashboard-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
