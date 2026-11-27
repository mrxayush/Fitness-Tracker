import React, { useState, useMemo } from 'react';
import { PlusIcon } from '../components/Icons';
import ActivityCard from '../components/ActivityCard';

export default function ActivitiesPage({
  activities,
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
      {/* Page Header */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        marginBottom: '1.75rem',
      }}>
        <div>
          <h1 style={{ fontSize: '2rem', color: '#fff' }}>
            Workouts & Activity Logs
          </h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>
            Comprehensive training history, metrics, and endurance trends
          </p>
        </div>

        <button onClick={onOpenAddModal} className="btn btn-primary">
          <PlusIcon size={18} />
          <span>Log Workout</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
        {/* Search & Sort Controls */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1rem',
        }}>
          {/* Search Input */}
          <div style={{ flex: '1 1 240px', maxWidth: '420px', position: 'relative' }}>
            <input
              type="text"
              placeholder="Search by notes or workout type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '2.25rem' }}
            />
            <svg
              width="16"
              height="16"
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
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="form-select"
              style={{ width: 'auto', padding: '0.45rem 0.85rem' }}
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="calories-desc">Calories (High to Low)</option>
              <option value="duration-desc">Duration (Longest First)</option>
            </select>
          </div>
        </div>

        {/* Activity Type Filter Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {activityTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              style={{
                padding: '0.35rem 0.8rem',
                borderRadius: '9999px',
                fontSize: '0.8rem',
                fontWeight: selectedType === type ? '600' : '500',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                border: selectedType === type ? '1px solid var(--primary)' : '1px solid var(--border-subtle)',
                background: selectedType === type ? 'var(--primary-light)' : 'rgba(255, 255, 255, 0.04)',
                color: selectedType === type ? '#818cf8' : 'var(--text-muted)',
              }}
            >
              {type === 'ALL' ? 'All Activities' : type}
            </button>
          ))}
        </div>
      </div>

      {/* Activities Grid */}
      {filteredActivities.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3.5rem 1rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🔍</div>
          <h3 style={{ color: '#fff', marginBottom: '0.3rem' }}>No workouts found</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
            {searchQuery || selectedType !== 'ALL'
              ? 'Try adjusting your search criteria or activity filter.'
              : 'You have not logged any workouts yet.'}
          </p>
          <button onClick={onOpenAddModal} className="btn btn-primary btn-sm">
            <PlusIcon size={16} /> Log Workout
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
