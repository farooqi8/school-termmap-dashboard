import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Loading } from '../components/common';
import { Filters } from '../components/events';
import TimetableEditor from '../components/settings/TimetableEditor';
import { useSettings, useFilters, useAuth } from '../hooks';

/**
 * SettingsPage Component
 * Manage Ramadan mode, filters, and other app settings
 */
const SettingsPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  
  const { 
    isRamadanMode, 
    toggleRamadanMode, 
    loading: settingsLoading 
  } = useSettings();
  
  const {
    filters,
    toggleStage,
    toggleCategory,
    clearFilters,
    hasActiveFilters,
    loading: filtersLoading
  } = useFilters();

  const [toggling, setToggling] = useState(false);

  const handleToggleRamadan = async () => {
    setToggling(true);
    await toggleRamadanMode();
    setToggling(false);
  };

  if (settingsLoading || filtersLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="lg" text="Loading settings..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            className="mb-4"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </Button>
          
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-1">Manage your TermMap Board preferences</p>
        </div>

        <div className="space-y-6">
          {/* Ramadan Mode */}
          <Card padding="lg">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🌙</span>
                  <h2 className="text-xl font-semibold text-gray-900">Ramadan Mode</h2>
                </div>
                <p className="text-gray-600 mb-4">
                  Enable Ramadan mode to switch to the adjusted school schedule with shorter periods and earlier end times.
                </p>
                
                {isRamadanMode && (
                  <div className="bg-amber-50 border border-ramadan rounded-lg p-4 mb-4">
                    <p className="text-sm text-amber-900">
                      <strong>✓ Ramadan Mode Active</strong><br />
                      The timetable has been adjusted to the Ramadan schedule.
                    </p>
                  </div>
                )}

                <div className="flex items-center space-x-4">
                  <button
                    onClick={handleToggleRamadan}
                    disabled={toggling}
                    className={`
                      relative inline-flex h-8 w-14 items-center rounded-full transition-colors
                      ${isRamadanMode ? 'bg-ramadan' : 'bg-gray-300'}
                      ${toggling ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                    `}
                  >
                    <span
                      className={`
                        inline-block h-6 w-6 transform rounded-full bg-white transition-transform
                        ${isRamadanMode ? 'translate-x-7' : 'translate-x-1'}
                      `}
                    />
                  </button>
                  <span className="text-sm font-medium text-gray-700">
                    {isRamadanMode ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          {/* Timetable Editor - Admin Only */}
          {isAdmin && <TimetableEditor />}

          {/* Event Filters */}
          <Card padding="lg">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Event Filters</h2>
              <p className="text-gray-600">
                Filter events by school stage and category. These filters apply across all calendar views.
              </p>
            </div>

            <Filters
              selectedStages={filters.stages}
              selectedCategories={filters.categories}
              onStageToggle={toggleStage}
              onCategoryToggle={toggleCategory}
              onClearFilters={clearFilters}
              className="border-0 shadow-none p-0"
            />

            {hasActiveFilters() && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-sm text-blue-900">
                    <strong>Active Filters:</strong> Events are currently being filtered. 
                    {filters.stages.length > 0 && ` Stages: ${filters.stages.join(', ').toUpperCase()}`}
                    {filters.categories.length > 0 && ` Categories: ${filters.categories.join(', ')}`}
                  </p>
                </div>
              </div>
            )}
          </Card>

          {/* Print Settings */}
          <Card padding="lg">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  <h2 className="text-xl font-semibold text-gray-900">Print Full-Year Pack</h2>
                </div>
                <p className="text-gray-600 mb-4">
                  Print a complete year overview including all months, event legend, and key events list.
                </p>

                <Button
                  variant="primary"
                  onClick={() => window.print()}
                  className="flex items-center"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                  </svg>
                  Print Calendar
                </Button>
              </div>
            </div>
          </Card>

          {/* Account Information */}
          <Card padding="lg">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">About</h2>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="font-medium">Version</span>
                <span>1.0.0</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="font-medium">Academic Year</span>
                <span>2025-2026</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="font-medium">Data Storage</span>
                <span>Local Storage (Mock)</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="font-medium">Firebase Ready</span>
                <span className="text-green-600">✓ Yes</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                <strong>Note:</strong> This is a demo version using localStorage for data persistence. 
                All service layers are designed for seamless migration to Firebase.
              </p>
            </div>
          </Card>

          {/* Danger Zone */}
          <Card padding="lg" className="border-2 border-red-200">
            <h2 className="text-xl font-semibold text-red-900 mb-2">Danger Zone</h2>
            <p className="text-gray-600 mb-4">
              Reset all settings to default values. This action cannot be undone.
            </p>
            <Button
              variant="danger"
              onClick={() => {
                if (confirm('Are you sure you want to reset all settings?')) {
                  clearFilters();
                  if (isRamadanMode) {
                    handleToggleRamadan();
                  }
                  alert('Settings reset successfully');
                }
              }}
            >
              Reset All Settings
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
