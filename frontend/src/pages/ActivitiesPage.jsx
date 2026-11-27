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
    <div style={{ padding: '2.5rem 0' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: '1.25rem',
        marginBottom: '2rem',
      }}>
        <div>
          <span style={{
            fontSize: '0.725rem',
            fontWeight: '800',
            letterSpacing: '0.08em',
            color: 'var(--accent-volt)',
            textTransform: 'uppercase',
          }}>
            Training Log Book
          </span>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.4rem',
            fontWeight: '800',
            color: '#fff',
            marginTop: '0.2rem',
          }}>
            WORKOUT SESSIONS
          </h1>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.925rem' }}>
            Filter by athletic discipline, search notes, and manage recorded sessions
          </p>
        </div>

        <button onClick={onOpenAddModal} className="btn btn-volt">
          <PlusIcon size={18} />
          <span>Record Workout</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel" style={{ padding: '1.4rem', marginBottom: '1.75rem' }}>
        {/* Search & Sort Controls */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.15rem',
        }}>
          {/* Search Input */}
          <div style={{ flex: '1 1 240px', maxWidth: '420px', position: 'relative' }}>
            <input
              type="text"
              placeholder="Search by notes or workout type..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '2.35rem' }}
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
                left: '0.85rem',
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-muted)' }}>
              Sort by:
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="form-select"
              style={{ width: 'auto', padding: '0.55rem 0.95rem' }}
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="calories-desc">Calories Burned (High)</option>
              <option value="duration-desc">Duration (Longest)</option>
            </select>
          </div>
        </div>

        {/* Activity Type Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {activityTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              style={{
                padding: '0.4rem 0.95rem',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.785rem',
                fontWeight: '700',
                letterSpacing: '0.03em',
                cursor: 'pointer',
                transition: 'all 0.18s ease',
                border: selectedType === type ? '1px solid var(--accent-volt)' : '1px solid var(--border-subtle)',
                background: selectedType === type ? 'var(--accent-volt-subtle)' : 'rgba(255, 255, 255, 0.03)',
                color: selectedType === type ? 'var(--accent-volt)' : 'var(--text-muted)',
              }}
            >
              {type === 'ALL' ? 'All Disciplines' : type}
            </button>
          ))}
        </div>
      </div>

      {/* Activities Grid */}
      {filteredActivities.length === 0 ? (
        <div className="glass-panel" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.75rem' }}>🔍</div>
          <h3 style={{ color: '#fff', marginBottom: '0.4rem' }}>No training sessions match</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            {searchQuery || selectedType !== 'ALL'
              ? 'Try adjusting your search criteria or discipline filter.'
              : 'You have not logged any workouts yet.'}
          </p>
          <button onClick={onOpenAddModal} className="btn btn-volt btn-sm">
            <PlusIcon size={16} /> Log Workout
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '1.4rem',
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
