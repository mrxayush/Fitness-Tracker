import React, { useState, useMemo } from 'react';
import { PlusIcon } from '../components/Icons';
import ActivityCard from '../components/ActivityCard';

export default function ActivitiesPage({
  activities = [],
  loading = false,
  onOpenAddModal,
  onEditActivity,
  onDeleteActivity,
}) {
  const [selectedType, setSelectedType] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');

  const activityTypes = [
    'ALL',
    'RUNNING',
    'CYCLING',
    'SWIMMING',
    'WEIGHTLIFTING',
    'YOGA',
    'WALKING',
    'CARDIO',
    'HIIT',
  ];

  const filteredActivities = useMemo(() => {
    return activities
      .filter((a) => {
        const matchesType = selectedType === 'ALL' || a.activityType === selectedType;
        const matchesSearch =
          !searchQuery ||
          a.notes?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          a.activityType?.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesType && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
        if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
        if (sortBy === 'calories-desc') return (b.caloriesBurned || 0) - (a.caloriesBurned || 0);
        if (sortBy === 'duration-desc') return (b.duration || 0) - (a.duration || 0);
        return 0;
      });
  }, [activities, selectedType, searchQuery, sortBy]);

  return (
    <div style={{ padding: '2rem 0' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.25rem',
        marginBottom: '1.75rem',
      }}>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.875rem',
            fontWeight: '700',
            letterSpacing: '-0.02em',
            color: '#fff',
          }}>
            Workout Log
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginTop: '0.2rem' }}>
            {activities.length > 0 ? `Total of ${activities.length} sessions logged in your database` : 'Your complete workout history'}
          </p>
        </div>

        <button onClick={onOpenAddModal} className="btn btn-volt">
          <PlusIcon size={16} />
          <span>Log Workout</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.75rem',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1rem',
        }}>
          {/* Search Input */}
          <div style={{ flex: '1 1 240px', maxWidth: '380px', position: 'relative' }}>
            <input
              type="text"
              placeholder="Search by notes or discipline..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-input"
              style={{
                width: '100%',
                padding: '0.6rem 0.85rem 0.6rem 2.25rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-medium)',
                background: 'var(--bg-input)',
                color: '#fff',
                fontSize: '0.875rem',
              }}
            />
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              style={{
                position: 'absolute',
                left: '0.75rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-dim)',
              }}
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>

          {/* Sort Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)' }}>
              Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="form-select"
              style={{
                padding: '0.5rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-medium)',
                background: 'var(--bg-input)',
                color: '#fff',
                fontSize: '0.8125rem',
              }}
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="calories-desc">Calories Burned (High)</option>
              <option value="duration-desc">Duration (Longest)</option>
            </select>
          </div>
        </div>

        {/* Activity Type Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {activityTypes.map((type) => {
            const isSelected = selectedType === type;
            return (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                style={{
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  border: isSelected ? '1px solid var(--accent-volt)' : '1px solid var(--border-subtle)',
                  background: isSelected ? 'var(--accent-volt-subtle)' : 'rgba(255, 255, 255, 0.03)',
                  color: isSelected ? 'var(--accent-volt)' : 'var(--text-muted)',
                  transition: 'all 0.15s ease',
                }}
              >
                {type === 'ALL' ? 'All' : type}
              </button>
            );
          })}
        </div>
      </div>

      {/* Activities Grid */}
      {loading ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          Loading your workout history...
        </div>
      ) : filteredActivities.length === 0 ? (
        <div className="glass-panel" style={{
          padding: '3.5rem 1.5rem',
          textAlign: 'center',
          border: '1px dashed var(--border-medium)',
        }}>
          <h3 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.35rem' }}>
            {activities.length === 0 ? 'No workouts recorded yet' : 'No matching workouts found'}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem', maxWidth: '380px', margin: '0 auto 1.5rem' }}>
            {activities.length === 0
              ? 'Start logging your workouts to calculate active calories, analyze progress, and view history.'
              : 'Try clearing your search query or discipline filter to see more sessions.'}
          </p>
          <button onClick={onOpenAddModal} className="btn btn-volt btn-sm">
            <PlusIcon size={15} /> Log Workout
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.25rem',
        }}>
          {filteredActivities.map((activity) => (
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
  );
}
