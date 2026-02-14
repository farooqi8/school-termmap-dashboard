/**
 * Timetable Service
 * 
 * TODO: Firebase Migration
 * Replace localStorage with Firestore:
 * - getTimetable() → db.collection('settings').doc('timetable').get()
 * - updateTimetable() → db.collection('settings').doc('timetable').update()
 */

import storageService from './storageService';

const TIMETABLE_KEY = 'termmap_timetable';

// Default timetables
const DEFAULT_TIMETABLES = {
  normal: {
    monday: [
      { start: '07:30', end: '08:15', label: 'Period 1', type: 'lesson' },
      { start: '08:15', end: '09:00', label: 'Period 2', type: 'lesson' },
      { start: '09:00', end: '09:45', label: 'Period 3', type: 'lesson' },
      { start: '09:45', end: '10:00', label: 'Break', type: 'break' },
      { start: '10:00', end: '10:45', label: 'Period 4', type: 'lesson' },
      { start: '10:45', end: '11:30', label: 'Period 5', type: 'lesson' },
      { start: '11:30', end: '12:15', label: 'Period 6', type: 'lesson' },
      { start: '12:15', end: '13:00', label: 'Lunch', type: 'break' },
      { start: '13:00', end: '13:45', label: 'Period 7', type: 'lesson' },
      { start: '13:45', end: '14:00', label: 'End', type: 'end' }
    ],
    tuesday: [
      { start: '07:30', end: '08:15', label: 'Period 1', type: 'lesson' },
      { start: '08:15', end: '09:00', label: 'Period 2', type: 'lesson' },
      { start: '09:00', end: '09:45', label: 'Period 3', type: 'lesson' },
      { start: '09:45', end: '10:00', label: 'Break', type: 'break' },
      { start: '10:00', end: '10:45', label: 'Period 4', type: 'lesson' },
      { start: '10:45', end: '11:30', label: 'Period 5', type: 'lesson' },
      { start: '11:30', end: '12:15', label: 'Period 6', type: 'lesson' },
      { start: '12:15', end: '13:00', label: 'Lunch', type: 'break' },
      { start: '13:00', end: '13:45', label: 'Period 7', type: 'lesson' },
      { start: '13:45', end: '14:00', label: 'End', type: 'end' }
    ],
    wednesday: [
      { start: '07:30', end: '08:15', label: 'Period 1', type: 'lesson' },
      { start: '08:15', end: '09:00', label: 'Period 2', type: 'lesson' },
      { start: '09:00', end: '09:45', label: 'Period 3', type: 'lesson' },
      { start: '09:45', end: '10:00', label: 'Break', type: 'break' },
      { start: '10:00', end: '10:45', label: 'Period 4', type: 'lesson' },
      { start: '10:45', end: '11:30', label: 'Period 5', type: 'lesson' },
      { start: '11:30', end: '12:15', label: 'Period 6', type: 'lesson' },
      { start: '12:15', end: '13:00', label: 'Lunch', type: 'break' },
      { start: '13:00', end: '13:45', label: 'Period 7', type: 'lesson' },
      { start: '13:45', end: '14:00', label: 'End', type: 'end' }
    ],
    thursday: [
      { start: '07:30', end: '08:15', label: 'Period 1', type: 'lesson' },
      { start: '08:15', end: '09:00', label: 'Period 2', type: 'lesson' },
      { start: '09:00', end: '09:45', label: 'Period 3', type: 'lesson' },
      { start: '09:45', end: '10:00', label: 'Break', type: 'break' },
      { start: '10:00', end: '10:45', label: 'Period 4', type: 'lesson' },
      { start: '10:45', end: '11:30', label: 'Period 5', type: 'lesson' },
      { start: '11:30', end: '12:15', label: 'Period 6', type: 'lesson' },
      { start: '12:15', end: '13:00', label: 'Lunch', type: 'break' },
      { start: '13:00', end: '13:45', label: 'Period 7', type: 'lesson' },
      { start: '13:45', end: '14:00', label: 'End', type: 'end' }
    ],
    friday: [
      { start: '07:30', end: '08:15', label: 'Period 1', type: 'lesson' },
      { start: '08:15', end: '09:00', label: 'Period 2', type: 'lesson' },
      { start: '09:00', end: '09:45', label: 'Period 3', type: 'lesson' },
      { start: '09:45', end: '10:00', label: 'Break', type: 'break' },
      { start: '10:00', end: '10:45', label: 'Period 4', type: 'lesson' },
      { start: '10:45', end: '11:30', label: 'Period 5', type: 'lesson' },
      { start: '11:30', end: '12:15', label: 'Period 6', type: 'lesson' },
      { start: '12:15', end: '13:00', label: 'End', type: 'end' }
    ]
  },
  ramadan: {
    monday: [
      { start: '08:00', end: '08:40', label: 'Period 1', type: 'lesson' },
      { start: '08:40', end: '09:20', label: 'Period 2', type: 'lesson' },
      { start: '09:20', end: '09:30', label: 'Break', type: 'break' },
      { start: '09:30', end: '10:10', label: 'Period 3', type: 'lesson' },
      { start: '10:10', end: '10:50', label: 'Period 4', type: 'lesson' },
      { start: '10:50', end: '11:00', label: 'Break', type: 'break' },
      { start: '11:00', end: '11:40', label: 'Period 5', type: 'lesson' },
      { start: '11:40', end: '12:20', label: 'Period 6', type: 'lesson' },
      { start: '12:20', end: '12:30', label: 'End', type: 'end' }
    ],
    tuesday: [
      { start: '08:00', end: '08:40', label: 'Period 1', type: 'lesson' },
      { start: '08:40', end: '09:20', label: 'Period 2', type: 'lesson' },
      { start: '09:20', end: '09:30', label: 'Break', type: 'break' },
      { start: '09:30', end: '10:10', label: 'Period 3', type: 'lesson' },
      { start: '10:10', end: '10:50', label: 'Period 4', type: 'lesson' },
      { start: '10:50', end: '11:00', label: 'Break', type: 'break' },
      { start: '11:00', end: '11:40', label: 'Period 5', type: 'lesson' },
      { start: '11:40', end: '12:20', label: 'Period 6', type: 'lesson' },
      { start: '12:20', end: '12:30', label: 'End', type: 'end' }
    ],
    wednesday: [
      { start: '08:00', end: '08:40', label: 'Period 1', type: 'lesson' },
      { start: '08:40', end: '09:20', label: 'Period 2', type: 'lesson' },
      { start: '09:20', end: '09:30', label: 'Break', type: 'break' },
      { start: '09:30', end: '10:10', label: 'Period 3', type: 'lesson' },
      { start: '10:10', end: '10:50', label: 'Period 4', type: 'lesson' },
      { start: '10:50', end: '11:00', label: 'Break', type: 'break' },
      { start: '11:00', end: '11:40', label: 'Period 5', type: 'lesson' },
      { start: '11:40', end: '12:20', label: 'Period 6', type: 'lesson' },
      { start: '12:20', end: '12:30', label: 'End', type: 'end' }
    ],
    thursday: [
      { start: '08:00', end: '08:40', label: 'Period 1', type: 'lesson' },
      { start: '08:40', end: '09:20', label: 'Period 2', type: 'lesson' },
      { start: '09:20', end: '09:30', label: 'Break', type: 'break' },
      { start: '09:30', end: '10:10', label: 'Period 3', type: 'lesson' },
      { start: '10:10', end: '10:50', label: 'Period 4', type: 'lesson' },
      { start: '10:50', end: '11:00', label: 'Break', type: 'break' },
      { start: '11:00', end: '11:40', label: 'Period 5', type: 'lesson' },
      { start: '11:40', end: '12:20', label: 'Period 6', type: 'lesson' },
      { start: '12:20', end: '12:30', label: 'End', type: 'end' }
    ],
    friday: [
      { start: '08:00', end: '08:40', label: 'Period 1', type: 'lesson' },
      { start: '08:40', end: '09:20', label: 'Period 2', type: 'lesson' },
      { start: '09:20', end: '09:30', label: 'Break', type: 'break' },
      { start: '09:30', end: '10:10', label: 'Period 3', type: 'lesson' },
      { start: '10:10', end: '10:50', label: 'Period 4', type: 'lesson' },
      { start: '10:50', end: '11:00', label: 'Break', type: 'break' },
      { start: '11:00', end: '11:40', label: 'Period 5', type: 'lesson' },
      { start: '11:40', end: '12:00', label: 'End', type: 'end' }
    ]
  }
};

class TimetableService {
  /**
   * Get timetable (normal or ramadan)
   * @param {string} mode - 'normal' or 'ramadan'
   * @returns {Promise<object>}
   */
  async getTimetable(mode = 'normal') {
    try {
      const timetables = await storageService.getItem(TIMETABLE_KEY) || DEFAULT_TIMETABLES;
      return timetables[mode] || timetables.normal;
    } catch (error) {
      console.error('Error getting timetable:', error);
      return DEFAULT_TIMETABLES.normal;
    }
  }

  /**
   * Get all timetables
   * @returns {Promise<object>}
   */
  async getAllTimetables() {
    try {
      const timetables = await storageService.getItem(TIMETABLE_KEY);
      return timetables || DEFAULT_TIMETABLES;
    } catch (error) {
      console.error('Error getting timetables:', error);
      return DEFAULT_TIMETABLES;
    }
  }

  /**
   * Update timetable
   * @param {string} mode - 'normal' or 'ramadan'
   * @param {object} timetable - Updated timetable data
   * @returns {Promise<boolean>}
   */
  async updateTimetable(mode, timetable) {
    try {
      const timetables = await this.getAllTimetables();
      timetables[mode] = timetable;
      await storageService.setItem(TIMETABLE_KEY, timetables);
      return true;
    } catch (error) {
      console.error('Error updating timetable:', error);
      return false;
    }
  }

  /**
   * Initialize timetables with defaults
   */
  async initializeTimetables() {
    const existing = await storageService.getItem(TIMETABLE_KEY);
    if (!existing) {
      await storageService.setItem(TIMETABLE_KEY, DEFAULT_TIMETABLES);
    }
  }

  /**
   * Get timetable for specific day
   * @param {string} mode - 'normal' or 'ramadan'
   * @param {string} day - Day name (lowercase)
   * @returns {Promise<Array>}
   */
  async getDayTimetable(mode, day) {
    try {
      const timetable = await this.getTimetable(mode);
      return timetable[day.toLowerCase()] || [];
    } catch (error) {
      console.error('Error getting day timetable:', error);
      return [];
    }
  }
}

export default new TimetableService();
