import React, { useState, useEffect } from 'react';
import { ActivityIcon } from './Icons';

export default function ActivityModal({ isOpen, onClose, onSave, activityToEdit }) {
  const [formData, setFormData] = useState({
    activityType: 'RUNNING',
    duration: 30,
    caloriesBurned: 250,
    distance: 0,
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });

  const activityTypes = [
    { value: 'RUNNING', label: 'Running', calPerMin: 10 },
    { value: 'CYCLING', label: 'Cycling', calPerMin: 8.5 },
    { value: 'SWIMMING', label: 'Swimming', calPerMin: 9 },
    { value: 'WEIGHTLIFTING', label: 'Weightlifting', calPerMin: 6.5 },
    { value: 'YOGA', label: 'Yoga', calPerMin: 4.5 },
    { value: 'WALKING', label: 'Walking', calPerMin: 4 },
    { value: 'CARDIO', label: 'Cardio', calPerMin: 9 },
    { value: 'HIIT', label: 'HIIT Workout', calPerMin: 12 },
  ];

  useEffect(() => {
    if (activityToEdit) {
      setFormData({
        activityType: activityToEdit.activityType || 'RUNNING',
        duration: activityToEdit.duration || 30,
        caloriesBurned: activityToEdit.caloriesBurned || 250,
        distance: activityToEdit.distance || 0,
        date: activityToEdit.date || new Date().toISOString().split('T')[0],
        notes: activityToEdit.notes || '',
      });
    } else {
      setFormData({
        activityType: 'RUNNING',
        duration: 30,
        caloriesBurned: 300,
        distance: 4.5,
        date: new Date().toISOString().split('T')[0],
        notes: '',
      });
    }
  }, [activityToEdit, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      // Auto estimate calories if duration or type changes
      if (name === 'duration' || name === 'activityType') {
        const typeObj = activityTypes.find((t) => t.value === updated.activityType);
        const rate = typeObj ? typeObj.calPerMin : 8;
        updated.caloriesBurned = Math.round(Number(updated.duration || 0) * rate);
      }
      return updated;
    });
  };

  const handleDurationPreset = (mins) => {
    setFormData((prev) => {
      const typeObj = activityTypes.find((t) => t.value === prev.activityType);
      const rate = typeObj ? typeObj.calPerMin : 8;
      return {
        ...prev,
        duration: mins,
        caloriesBurned: Math.round(mins * rate),
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      duration: parseInt(formData.duration, 10),
      caloriesBurned: parseFloat(formData.caloriesBurned),
      distance: parseFloat(formData.distance) || 0,
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'var(--primary-light)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <ActivityIcon type={formData.activityType} size={20} />
            </div>
            <h3 style={{ fontSize: '1.25rem', color: '#fff' }}>
              {activityToEdit ? 'Edit Workout' : 'Log New Workout'}
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-dim)',
              cursor: 'pointer',
              padding: '0.25rem',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Activity Type Selection */}
          <div className="form-group">
            <label className="form-label">Activity Type</label>
            <select
              name="activityType"
              value={formData.activityType}
              onChange={handleChange}
              className="form-select"
            >
              {activityTypes.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          {/* Duration & Presets */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label">Duration (Minutes)</label>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                {[15, 30, 45, 60].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleDurationPreset(m)}
                    style={{
                      background: formData.duration === m ? 'var(--primary)' : 'rgba(255, 255, 255, 0.08)',
                      color: '#fff',
                      border: 'none',
                      padding: '0.15rem 0.45rem',
                      borderRadius: '4px',
                      fontSize: '0.725rem',
                      cursor: 'pointer',
                    }}
                  >
                    {m}m
                  </button>
                ))}
              </div>
            </div>
            <input
              type="number"
              name="duration"
              min="1"
              required
              value={formData.duration}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          {/* Calories Burned & Distance Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Calories Burned (kcal)</label>
              <input
                type="number"
                name="caloriesBurned"
                min="0"
                step="1"
                required
                value={formData.caloriesBurned}
                onChange={handleChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Distance (km, optional)</label>
              <input
                type="number"
                name="distance"
                min="0"
                step="0.1"
                value={formData.distance}
                onChange={handleChange}
                className="form-input"
              />
            </div>
          </div>

          {/* Workout Date */}
          <div className="form-group">
            <label className="form-label">Date</label>
            <input
              type="date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          {/* Workout Notes */}
          <div className="form-group">
            <label className="form-label">Notes & Description</label>
            <textarea
              name="notes"
              rows="3"
              placeholder="e.g. Route details, sets, pace, how you felt..."
              value={formData.notes}
              onChange={handleChange}
              className="form-textarea"
            />
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {activityToEdit ? 'Save Changes' : 'Record Workout'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
