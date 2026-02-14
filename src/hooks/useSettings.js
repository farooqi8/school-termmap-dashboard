import { useState, useEffect } from 'react';
import settingsService from '../services/settingsService';

/**
 * useSettings Hook
 * Manages app settings (Ramadan mode, calendar view, etc.)
 */
const useSettings = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRamadanMode, setIsRamadanMode] = useState(false);
  const [calendarView, setCalendarViewState] = useState('month');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setLoading(true);
    const data = await settingsService.getSettings();
    setSettings(data);
    setIsRamadanMode(data.ramadanMode);
    setCalendarViewState(data.calendarView);
    setLoading(false);
  };

  const updateSettings = async (updates) => {
    await settingsService.updateSettings(updates);
    await loadSettings();
  };

  const toggleRamadanMode = async () => {
    const newMode = await settingsService.toggleRamadanMode();
    setIsRamadanMode(newMode);
    return newMode;
  };

  const setCalendarView = async (view) => {
    await settingsService.setCalendarView(view);
    setCalendarViewState(view);
  };

  const resetSettings = async () => {
    await settingsService.resetSettings();
    await loadSettings();
  };

  return {
    settings,
    loading,
    isRamadanMode,
    calendarView,
    updateSettings,
    toggleRamadanMode,
    setCalendarView,
    resetSettings,
    loadSettings
  };
};

export default useSettings;
