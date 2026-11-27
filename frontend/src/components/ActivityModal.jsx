import React, { useState, useEffect } from 'react';
import { ActivityIcon } from './Icons';

export default function ActivityModal({ isOpen, onClose, onSave, activityToEdit }) {
  const [formData, setFormData] = useState({
    activityType: 'RUNNING',
    duration: 30,
    caloriesBurned: 300,
    distance: 4.5,
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });

  const activityTypes = [
    { value: 'RUNNING', label: 'Running', calPerMin: 10 },
    { value: 'CYCLING', label: 'Cycling', calPerMin: 8.5 },
    { value: 'SWIMMING', label: 'Swimming', calPerMin: 9 },
    { value: 'WEIGHTLIFTING', label: 'Strength', calPerMin: 6.5 },
    { value: 'YOGA', label: 'Yoga / Mobility', calPerMin: 4.5 },
    { value: 'WALKING', label: 'Walking', calPerMin: 4 },
    { value: 'CARDIO', label: 'Cardio', calPerMin: 9 },
    { value: 'HIIT', label: 'HIIT Circuit', calPerMin: 12 },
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

  const handleTypeSelect = (typeValue) => {
    const typeObj = activityTypes.find((t) => t.value === typeValue);
    const rate = typeObj ? typeObj.calPerMin : 8;
    setFormData((prev) => ({
      ...prev,
      activityType: typeValue,
      caloriesBurned: Math.round(Number(prev.duration || 30) * rate),
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === 'duration') {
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
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '2rem' }}>
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'var(--accent-volt)',
              color: '#05070a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 15px rgba(212, 255, 0, 0.3)',
            }}>
              <ActivityIcon type={formData.activityType} size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.35rem', color: '#fff', lineHeight: 1.1 }}>
                {activityToEdit ? 'Update Session' : 'Record Training Session'}
              </h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                CoreFit Discipline Logger
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              color: 'var(--text-dim)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Discipline Selection Grid */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label className="form-label" style={{ marginBottom: '0.5rem', display: 'block' }}>
              Training Discipline
            </label>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '0.5rem',
            }}>
              {activityTypes.map((t) => {
                const isSelected = formData.activityType === t.value;
                return (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => handleTypeSelect(t.value)}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.65rem 0.35rem',
                      borderRadius: 'var(--radius-sm)',
                      background: isSelected ? 'var(--accent-volt-subtle)' : 'rgba(255, 255, 255, 0.03)',
                      border: isSelected ? '1px solid var(--accent-volt)' : '1px solid var(--border-subtle)',
                      color: isSelected ? 'var(--accent-volt)' : 'var(--text-muted)',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <ActivityIcon type={t.value} size={20} />
                    <span style={{ fontSize: '0.7rem', fontWeight: isSelected ? '700' : '500' }}>
                      {t.label.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Duration & Presets */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label">Duration (Minutes)</label>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                {[15, 30, 45, 60, 90].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleDurationPreset(m)}
                    style={{
                      background: formData.duration === m ? 'var(--accent-volt)' : 'rgba(255, 255, 255, 0.06)',
                      color: formData.duration === m ? '#05070a' : '#fff',
                      border: 'none',
                      padding: '0.15rem 0.5rem',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.725rem',
                      fontWeight: '700',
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

          {/* Caloric Burn & Distance */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Caloric Burn (kcal)</label>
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
              <label className="form-label">Distance (km)</label>
              <input
                type="number"
                name="distance"
                min="0"
                step="0.1"
                value={formData.distance}
                onChange={handleChange}
                className="form-input"
                placeholder="Optional"
              />
            </div>
          </div>

          {/* Session Date */}
          <div className="form-group">
            <label className="form-label">Session Date</label>
            <input
              type="date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          {/* Performance Notes */}
          <div className="form-group">
            <label className="form-label">Performance & Workout Notes</label>
            <textarea
              name="notes"
              rows="3"
              placeholder="e.g. Heart rate zone, sets, reps, pace, feeling..."
              value={formData.notes}
              onChange={handleChange}
              className="form-textarea"
            />
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.75rem' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-volt">
              {activityToEdit ? 'Save Changes' : 'Confirm & Log Session'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
