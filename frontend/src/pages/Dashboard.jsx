import React, { useMemo } from 'react';
import { FlameIcon, ClockIcon, RouteIcon, TrophyIcon, PlusIcon, SparklesIcon } from '../components/Icons';
import ActivityCard from '../components/ActivityCard';
import RecommendationCard from '../components/RecommendationCard';
import BmiGauge from '../components/BmiGauge';

export default function Dashboard({
  user,
  activities = [],
  stats = {},
  recommendations = [],
  loading = false,
  onOpenAddModal,
  onEditActivity,
  onDeleteActivity,
  onGenerateRecommendations,
  onNavigateToActivities,
  onNavigateToRecommendations,
  onNavigateToProfile,
}) {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  const totalWorkouts = stats.totalWorkouts || 0;
  const totalCalories = stats.totalCaloriesBurned ? Math.round(stats.totalCaloriesBurned) : 0;
  const totalMinutes = stats.totalDurationMinutes || 0;
  const totalDistance = stats.totalDistanceKm || 0;
  const mostFrequent = stats.mostFrequentActivity && stats.mostFrequentActivity !== 'None'
    ? stats.mostFrequentActivity
    : null;

  // Compute 7-day workout distribution from real activities
  const weeklyDistribution = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const now = new Date();
    // Monday of current week
    const currentDay = (now.getDay() + 6) % 7; // 0 for Mon, 6 for Sun
    const monday = new Date(now);
    monday.setDate(now.getDate() - currentDay);
    monday.setHours(0, 0, 0, 0);

    const counts = [0, 0, 0, 0, 0, 0, 0];
    const calories = [0, 0, 0, 0, 0, 0, 0];

    activities.forEach((act) => {
      if (!act.date) return;
      const actDate = new Date(act.date);
      const diffTime = actDate - monday;
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays >= 0 && diffDays < 7) {
        counts[diffDays] += 1;
        calories[diffDays] += act.caloriesBurned || 0;
      }
    });

    const maxCal = Math.max(1, ...calories);

    return days.map((day, idx) => ({
      day,
      count: counts[idx],
      calories: calories[idx],
      heightPct: calories[idx] > 0 ? Math.min(100, Math.max(18, Math.round((calories[idx] / maxCal) * 100))) : 8,
      isToday: idx === currentDay,
    }));
  }, [activities]);

  return (
    <div style={{ padding: '2rem 0' }}>
      {/* Header Bar */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.25rem',
        marginBottom: '2rem',
      }}>
        <div>
          <div style={{
            fontSize: '0.8125rem',
            color: 'var(--text-muted)',
            fontWeight: '500',
            marginBottom: '0.25rem',
          }}>
            {currentDate}
          </div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.875rem',
            fontWeight: '700',
            letterSpacing: '-0.02em',
            color: '#ffffff',
          }}>
            Welcome back, {user?.name || 'Athlete'}
          </h1>
        </div>

        <button
          onClick={onOpenAddModal}
          className="btn btn-volt"
          style={{
            padding: '0.65rem 1.25rem',
            fontSize: '0.875rem',
          }}
        >
          <PlusIcon size={16} />
          <span>Log Workout</span>
        </button>
      </div>

      {/* 4 Core Metric KPI Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem',
      }}>
        {/* KPI 1: Total Workouts */}
        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Total Workouts
            </span>
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              background: 'rgba(212, 255, 0, 0.1)',
              color: 'var(--accent-volt)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <TrophyIcon size={14} />
            </div>
          </div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2rem',
            fontWeight: '700',
            color: '#fff',
            lineHeight: 1,
          }}>
            {totalWorkouts}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
            {mostFrequent ? `Primary: ${mostFrequent}` : 'No workouts logged yet'}
          </div>
        </div>

        {/* KPI 2: Calories */}
        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Active Calories
            </span>
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              background: 'rgba(249, 115, 22, 0.1)',
              color: '#fb923c',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <FlameIcon size={14} />
            </div>
          </div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2rem',
            fontWeight: '700',
            color: '#fff',
            lineHeight: 1,
          }}>
            {totalCalories}
            <span style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-muted)', marginLeft: '0.3rem' }}>kcal</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
            {totalWorkouts > 0 ? `Avg ${stats.averageCaloriesPerWorkout || 0} kcal / session` : 'Burn calculated from workouts'}
          </div>
        </div>

        {/* KPI 3: Duration */}
        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Training Duration
            </span>
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              background: 'rgba(16, 185, 129, 0.1)',
              color: '#34d399',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <ClockIcon size={14} />
            </div>
          </div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2rem',
            fontWeight: '700',
            color: '#fff',
            lineHeight: 1,
          }}>
            {Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
            {totalWorkouts > 0 ? `${totalMinutes} total minutes recorded` : 'Time in active training'}
          </div>
        </div>

        {/* KPI 4: Distance */}
        <div className="glass-panel" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Distance Covered
            </span>
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '6px',
              background: 'rgba(6, 182, 212, 0.1)',
              color: '#22d3ee',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <RouteIcon size={14} />
            </div>
          </div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2rem',
            fontWeight: '700',
            color: '#fff',
            lineHeight: 1,
          }}>
            {totalDistance}
            <span style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--text-muted)', marginLeft: '0.3rem' }}>km</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
            Running, cycling & endurance
          </div>
        </div>
      </div>

      {/* Real Weekly Activity Chart Card */}
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1rem', color: '#fff', fontWeight: '600' }}>Weekly Activity Trend</h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
              Daily caloric expenditure for the current calendar week
            </p>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--accent-volt)', fontWeight: '600' }}>
            {activities.length > 0 ? `${activities.length} total logged` : 'Awaiting entries'}
          </div>
        </div>

        {/* 7-day bars */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '0.75rem',
          height: '110px',
          alignItems: 'flex-end',
          padding: '0.5rem 0',
        }}>
          {weeklyDistribution.map((item) => (
            <div key={item.day} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '0.4rem' }}>
              <div
                style={{
                  width: '100%',
                  maxWidth: '36px',
                  height: `${item.heightPct}%`,
                  borderRadius: '4px',
                  background: item.calories > 0
                    ? 'var(--accent-volt)'
                    : 'rgba(255, 255, 255, 0.05)',
                  transition: 'height 0.3s ease',
                }}
                title={item.calories > 0 ? `${item.day}: ${item.calories} kcal (${item.count} sessions)` : `${item.day}: No workouts recorded`}
              />
              <span style={{
                fontSize: '0.6875rem',
                color: item.isToday ? 'var(--accent-volt)' : 'var(--text-dim)',
                fontWeight: item.isToday ? '700' : '500',
              }}>
                {item.day}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid: Workouts (Left) & Biometrics / AI (Right) */}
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
              <h3 style={{ fontSize: '1.125rem', color: '#fff', fontWeight: '600' }}>Recent Workouts</h3>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                {activities.length > 0 ? `Showing latest ${Math.min(5, activities.length)} activities` : 'No workouts logged'}
              </p>
            </div>
            {activities.length > 0 && (
              <button
                onClick={onNavigateToActivities}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--accent-volt)',
                  fontSize: '0.8125rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                View all ({activities.length}) →
              </button>
            )}
          </div>

          {loading ? (
            <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              Loading workouts...
            </div>
          ) : activities.length === 0 ? (
            <div className="glass-panel" style={{
              padding: '2.5rem 1.5rem',
              textAlign: 'center',
              borderRadius: 'var(--radius-lg)',
              border: '1px dashed var(--border-medium)',
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.04)',
                margin: '0 auto 0.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-muted)',
              }}>
                <TrophyIcon size={20} />
              </div>
              <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: '600', marginBottom: '0.3rem' }}>
                No workouts recorded yet
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', marginBottom: '1.25rem', maxWidth: '320px', margin: '0 auto 1.25rem' }}>
                Record your first training session to track calories, volume, and generate personalized recovery insights.
              </p>
              <button onClick={onOpenAddModal} className="btn btn-volt btn-sm">
                <PlusIcon size={14} /> Log your first workout
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {activities.slice(0, 5).map((activity) => (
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Biometrics Widget */}
          <BmiGauge user={user} onEditProfile={onNavigateToProfile} />

          {/* AI Coaching & Protocols Widget */}
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <SparklesIcon size={16} />
                <h3 style={{ fontSize: '1.125rem', color: '#fff', fontWeight: '600' }}>AI Protocols</h3>
              </div>
              {recommendations.length > 0 && (
                <button
                  onClick={onNavigateToRecommendations}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--accent-volt)',
                    fontSize: '0.8125rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  View all ({recommendations.length}) →
                </button>
              )}
            </div>

            {recommendations.length === 0 ? (
              <div className="glass-panel" style={{
                padding: '1.75rem 1.25rem',
                textAlign: 'center',
                borderRadius: 'var(--radius-lg)',
                border: '1px dashed var(--border-medium)',
              }}>
                <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#fff', marginBottom: '0.35rem' }}>
                  No active protocols
                </div>
                <p style={{ fontSize: '0.785rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.5 }}>
                  Generate tailored nutrition, hydration, and recovery guidelines calibrated to your workouts.
                </p>
                <button
                  onClick={onGenerateRecommendations}
                  className="btn btn-outline-volt btn-sm"
                  style={{ fontSize: '0.785rem' }}
                >
                  <SparklesIcon size={13} /> Generate Protocols
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {recommendations.slice(0, 3).map((rec) => (
                  <RecommendationCard key={rec.id} recommendation={rec} />
                ))}
              </div>
            )}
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
