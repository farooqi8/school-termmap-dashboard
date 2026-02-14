/**
 * Settings Service
 * 
 * TODO: Firebase Migration
 * Replace localStorage with Firestore:
 * - getSettings() → db.collection('userSettings').doc(userId).get()
 * - updateSettings() → db.collection('userSettings').doc(userId).update()
 */

import storageService from './storageService';

const SETTINGS_KEY = 'termmap_settings';

const DEFAULT_SETTINGS = {
  ramadanMode: false,
  filters: {
    stages: [], // Empty = all stages shown
    categories: [] // Empty = all categories shown
  },
  calendarView: 'month', // 'year', 'month', 'week'
  theme: 'light',
  notifications: true
};

class SettingsService {
  /**
   * Get all settings
   * @returns {Promise<object>}
   */
  async getSettings() {
    try {
      const settings = await storageService.getItem(SETTINGS_KEY);
      return settings || DEFAULT_SETTINGS;
    } catch (error) {
      console.error('Error getting settings:', error);
      return DEFAULT_SETTINGS;
    }
  }

  /**
   * Update settings
   * @param {object} updates - Settings to update
   * @returns {Promise<boolean>}
   */
  async updateSettings(updates) {
    try {
      const currentSettings = await this.getSettings();
      const newSettings = {
        ...currentSettings,
        ...updates
      };
      await storageService.setItem(SETTINGS_KEY, newSettings);
      return true;
    } catch (error) {
      console.error('Error updating settings:', error);
      return false;
    }
  }

  /**
   * Toggle Ramadan mode
   * @returns {Promise<boolean>} - New state
   */
  async toggleRamadanMode() {
    try {
      const settings = await this.getSettings();
      const newMode = !settings.ramadanMode;
      await this.updateSettings({ ramadanMode: newMode });
      return newMode;
    } catch (error) {
      console.error('Error toggling Ramadan mode:', error);
      return false;
    }
  }

  /**
   * Get Ramadan mode status
   * @returns {Promise<boolean>}
   */
  async isRamadanMode() {
    try {
      const settings = await this.getSettings();
      return settings.ramadanMode;
    } catch (error) {
      console.error('Error checking Ramadan mode:', error);
      return false;
    }
  }

  /**
   * Update filters
   * @param {object} filters - {stages: [], categories: []}
   * @returns {Promise<boolean>}
   */
  async updateFilters(filters) {
    try {
      const settings = await this.getSettings();
      const newFilters = {
        ...settings.filters,
        ...filters
      };
      await this.updateSettings({ filters: newFilters });
      return true;
    } catch (error) {
      console.error('Error updating filters:', error);
      return false;
    }
  }

  /**
   * Get current filters
   * @returns {Promise<object>}
   */
  async getFilters() {
    try {
      const settings = await this.getSettings();
      return settings.filters;
    } catch (error) {
      console.error('Error getting filters:', error);
      return DEFAULT_SETTINGS.filters;
    }
  }

  /**
   * Set calendar view
   * @param {string} view - 'year', 'month', or 'week'
   * @returns {Promise<boolean>}
   */
  async setCalendarView(view) {
    try {
      await this.updateSettings({ calendarView: view });
      return true;
    } catch (error) {
      console.error('Error setting calendar view:', error);
      return false;
    }
  }

  /**
   * Get calendar view
   * @returns {Promise<string>}
   */
  async getCalendarView() {
    try {
      const settings = await this.getSettings();
      return settings.calendarView;
    } catch (error) {
      console.error('Error getting calendar view:', error);
      return DEFAULT_SETTINGS.calendarView;
    }
  }

  /**
   * Initialize settings with defaults
   */
  async initializeSettings() {
    const existing = await storageService.getItem(SETTINGS_KEY);
    if (!existing) {
      await storageService.setItem(SETTINGS_KEY, DEFAULT_SETTINGS);
    }
  }

  /**
   * Reset settings to defaults
   * @returns {Promise<boolean>}
   */
  async resetSettings() {
    try {
      await storageService.setItem(SETTINGS_KEY, DEFAULT_SETTINGS);
      return true;
    } catch (error) {
      console.error('Error resetting settings:', error);
      return false;
    }
  }
}

export default new SettingsService();
