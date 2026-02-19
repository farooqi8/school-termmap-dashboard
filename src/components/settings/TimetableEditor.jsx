import React, { useState, useEffect } from 'react';
import { Button, Card, Modal } from '../common';
import timetableService from '../../services/timetableService';

/**
 * TimetableEditor Component
 * Admin-only component for managing timetable periods
 */
const TimetableEditor = () => {
  const [mode, setMode] = useState('normal'); // 'normal' or 'ramadan'
  const [selectedDay, setSelectedDay] = useState('monday');
  const [timetable, setTimetable] = useState({});
  const [periods, setPeriods] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    label: '',
    start: '',
    end: '',
    type: 'lesson'
  });
  const [saving, setSaving] = useState(false);

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
  const dayLabels = {
    monday: 'Monday',
    tuesday: 'Tuesday',
    wednesday: 'Wednesday',
    thursday: 'Thursday',
    friday: 'Friday'
  };

  useEffect(() => {
    loadTimetable();
  }, [mode]);

  useEffect(() => {
    if (timetable[selectedDay]) {
      setPeriods([...timetable[selectedDay]]);
    }
  }, [selectedDay, timetable]);

  const loadTimetable = async () => {
    const data = await timetableService.getTimetable(mode);
    setTimetable(data);
    if (data[selectedDay]) {
      setPeriods([...data[selectedDay]]);
    }
  };

  const handleAddPeriod = () => {
    setFormData({ label: '', start: '', end: '', type: 'lesson' });
    setEditingIndex(null);
    setShowAddModal(true);
  };

  const handleEditPeriod = (index) => {
    const period = periods[index];
    setFormData({ ...period });
    setEditingIndex(index);
    setShowAddModal(true);
  };

  const handleSavePeriod = () => {
    if (!formData.label || !formData.start || !formData.end) {
      alert('Please fill all required fields');
      return;
    }

    const newPeriods = [...periods];
    if (editingIndex !== null) {
      newPeriods[editingIndex] = { ...formData };
    } else {
      newPeriods.push({ ...formData });
    }

    // Sort by start time
    newPeriods.sort((a, b) => {
      const [aHour, aMin] = a.start.split(':').map(Number);
      const [bHour, bMin] = b.start.split(':').map(Number);
      return (aHour * 60 + aMin) - (bHour * 60 + bMin);
    });

    setPeriods(newPeriods);
    setShowAddModal(false);
    setFormData({ label: '', start: '', end: '', type: 'lesson' });
  };

  const handleDeletePeriod = (index) => {
    if (confirm('Are you sure you want to delete this period?')) {
      const newPeriods = periods.filter((_, i) => i !== index);
      setPeriods(newPeriods);
    }
  };

  const handleMovePeriod = (index, direction) => {
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === periods.length - 1)) {
      return;
    }

    const newPeriods = [...periods];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newPeriods[index], newPeriods[targetIndex]] = [newPeriods[targetIndex], newPeriods[index]];
    setPeriods(newPeriods);
  };

  const handleSaveTimetable = async () => {
    setSaving(true);
    const updatedTimetable = { ...timetable, [selectedDay]: periods };
    const success = await timetableService.updateTimetable(mode, updatedTimetable);
    
    if (success) {
      setTimetable(updatedTimetable);
      alert('Timetable saved successfully!');
    } else {
      alert('Failed to save timetable');
    }
    setSaving(false);
  };

  const getPeriodTypeColor = (type) => {
    switch (type) {
      case 'lesson': return 'bg-blue-50 border-blue-300';
      case 'break': return 'bg-gray-100 border-gray-300';
      case 'end': return 'bg-gray-50 border-gray-200';
      default: return 'bg-white border-gray-200';
    }
  };

  return (
    <Card padding="lg">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Timetable Editor</h2>

      {/* Mode Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Timetable Mode
        </label>
        <div className="flex gap-2">
          <Button
            variant={mode === 'normal' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setMode('normal')}
          >
            Normal Schedule
          </Button>
          <Button
            variant={mode === 'ramadan' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setMode('ramadan')}
          >
            🌙 Ramadan Schedule
          </Button>
        </div>
      </div>

      {/* Day Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Day
        </label>
        <div className="flex flex-wrap gap-2">
          {days.map(day => (
            <Button
              key={day}
              variant={selectedDay === day ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setSelectedDay(day)}
            >
              {dayLabels[day]}
            </Button>
          ))}
        </div>
      </div>

      {/* Periods List */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Periods for {dayLabels[selectedDay]}
          </h3>
          <Button variant="primary" size="sm" onClick={handleAddPeriod}>
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Period
          </Button>
        </div>

        <div className="space-y-2">
          {periods.map((period, index) => (
            <div
              key={index}
              className={`border rounded-lg p-3 ${getPeriodTypeColor(period.type)}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900">{period.label}</span>
                    <span className="text-xs px-2 py-1 bg-white rounded border">
                      {period.type}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    {period.start} - {period.end}
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleMovePeriod(index, 'up')}
                    disabled={index === 0}
                    className="p-1 hover:bg-white rounded disabled:opacity-30"
                    title="Move up"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleMovePeriod(index, 'down')}
                    disabled={index === periods.length - 1}
                    className="p-1 hover:bg-white rounded disabled:opacity-30"
                    title="Move down"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleEditPeriod(index)}
                    className="p-1 hover:bg-white rounded"
                    title="Edit"
                  >
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDeletePeriod(index)}
                    className="p-1 hover:bg-white rounded"
                    title="Delete"
                  >
                    <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}

          {periods.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No periods added yet. Click "Add Period" to get started.
            </div>
          )}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button
          variant="primary"
          onClick={handleSaveTimetable}
          disabled={saving}
        >
          {saving ? 'Saving...' : 'Save Timetable'}
        </Button>
      </div>

      {/* Add/Edit Period Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title={editingIndex !== null ? 'Edit Period' : 'Add Period'}
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowAddModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSavePeriod}>
              {editingIndex !== null ? 'Update' : 'Add'}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Label <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.label}
              onChange={(e) => setFormData({ ...formData, label: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="e.g., Period 1, Break, Lunch"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                value={formData.start}
                onChange={(e) => setFormData({ ...formData, start: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                value={formData.end}
                onChange={(e) => setFormData({ ...formData, end: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Type <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="lesson">Lesson/Class</option>
              <option value="break">Break</option>
              <option value="end">End of Day</option>
            </select>
          </div>
        </div>
      </Modal>
    </Card>
  );
};

export default TimetableEditor;
