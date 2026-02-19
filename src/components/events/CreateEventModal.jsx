import React, { useState, useEffect } from 'react';
import { Modal, Input, Button } from '../common';
import { categories, stages } from '../../data/mockData';
import { useLanguage } from '../../hooks';

/**
 * CreateEventModal Component
 * Modal for creating/editing events (Admin only)
 */
const CreateEventModal = ({ isOpen, onClose, onEventCreated, editMode = false, existingEvent = null }) => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    startTime: '',
    endTime: '',
    category: 'exam',
    stage: 'primary',
    notes: '',
    isAllDay: false
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  // Load existing event data when in edit mode
  useEffect(() => {
    if (editMode && existingEvent) {
      setFormData({
        title: existingEvent.title || '',
        date: existingEvent.date || '',
        startTime: existingEvent.startTime || '',
        endTime: existingEvent.endTime || '',
        category: existingEvent.category || 'exam',
        stage: existingEvent.stage || 'primary',
        notes: existingEvent.notes || '',
        isAllDay: existingEvent.isAllDay || existingEvent.category === 'holiday'
      });
    }
  }, [editMode, existingEvent]);

  const isHoliday = formData.category === 'holiday';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    // For holidays (all-day events), times are not required
    if (!isHoliday) {
      if (!formData.startTime) {
        newErrors.startTime = 'Start time is required';
      }

      if (!formData.endTime) {
        newErrors.endTime = 'End time is required';
      }

      // Validate end time is after start time
      if (formData.startTime && formData.endTime) {
        const [startHour, startMin] = formData.startTime.split(':').map(Number);
        const [endHour, endMin] = formData.endTime.split(':').map(Number);
        const startMinutes = startHour * 60 + startMin;
        const endMinutes = endHour * 60 + endMin;

        if (endMinutes <= startMinutes) {
          newErrors.endTime = 'End time must be after start time';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSaving(true);

    try {
      // Format date to YYYY-MM-DD if needed
      const formattedDate = formData.date;
      
      const eventData = {
        title: formData.title.trim(),
        date: formattedDate,
        category: formData.category,
        stage: formData.stage,
        notes: formData.notes.trim()
      };

      // For holidays, set all-day times
      if (isHoliday) {
        eventData.startTime = '00:00';
        eventData.endTime = '23:59';
        eventData.isAllDay = true;
      } else {
        eventData.startTime = formData.startTime;
        eventData.endTime = formData.endTime;
        eventData.isAllDay = false;
      }
      
      await onEventCreated(eventData);

      // Reset form
      if (!editMode) {
        setFormData({
          title: '',
          date: '',
          startTime: '',
          endTime: '',
          category: 'exam',
          stage: 'primary',
          notes: '',
          isAllDay: false
        });
      }
      setErrors({});
      onClose();
    } catch (error) {
      console.error('Error saving event:', error);
      setErrors({ submit: editMode ? 'Failed to update event. Please try again.' : 'Failed to create event. Please try again.' });
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (!editMode) {
      setFormData({
        title: '',
        date: '',
        startTime: '',
        endTime: '',
        category: 'exam',
        stage: 'primary',
        notes: '',
        isAllDay: false
      });
    }
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleCancel}
      title={editMode ? "Edit Event" : "Create New Event"}
      footer={
        <>
          <Button variant="secondary" onClick={handleCancel} disabled={saving}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit} disabled={saving}>
            {saving ? (editMode ? 'Updating...' : 'Creating...') : (editMode ? 'Update Event' : 'Create Event')}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
              errors.title ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter event title"
            disabled={saving}
          />
          {errors.title && (
            <p className="text-xs text-red-500 mt-1">{errors.title}</p>
          )}
        </div>

        {/* Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
              errors.date ? 'border-red-500' : 'border-gray-300'
            }`}
            disabled={saving}
          />
          {errors.date && (
            <p className="text-xs text-red-500 mt-1">{errors.date}</p>
          )}
        </div>

        {/* Time Range - Hidden for holidays */}
        {!isHoliday && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                  errors.startTime ? 'border-red-500' : 'border-gray-300'
                }`}
                disabled={saving}
              />
              {errors.startTime && (
                <p className="text-xs text-red-500 mt-1">{errors.startTime}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
                  errors.endTime ? 'border-red-500' : 'border-gray-300'
                }`}
                disabled={saving}
              />
              {errors.endTime && (
                <p className="text-xs text-red-500 mt-1">{errors.endTime}</p>
              )}
            </div>
          </div>
        )}

        {isHoliday && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-800">
              🎉 Holiday is an all-day event (no specific times required)
            </p>
          </div>
        )}

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={saving}
          >
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.icon} {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Stage */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Stage <span className="text-red-500">*</span>
          </label>
          <select
            name="stage"
            value={formData.stage}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={saving}
          >
            {stages.map(stage => (
              <option key={stage.id} value={stage.id}>
                {stage.label}
              </option>
            ))}
          </select>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Notes (Optional)
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            placeholder="Add any additional notes..."
            disabled={saving}
          />
        </div>

        {errors.submit && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-sm text-red-600">{errors.submit}</p>
          </div>
        )}
      </form>
    </Modal>
  );
};

export default CreateEventModal;
