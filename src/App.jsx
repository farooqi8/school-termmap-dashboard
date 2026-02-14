import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/auth/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import EventDetailsPage from './pages/EventDetailsPage';
import SettingsPage from './pages/SettingsPage';

// Initialize services
import authService from './services/authService';
import eventService from './services/eventService';
import timetableService from './services/timetableService';
import settingsService from './services/settingsService';
import { mockEvents } from './data/mockData';

/**
 * Main App Component
 * Handles routing and app initialization
 */
function App() {
  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    // Initialize demo user
    await authService.initializeDemoUser();
    
    // Initialize mock events
    await eventService.initializeEvents(mockEvents);
    
    // Initialize timetables
    await timetableService.initializeTimetables();
    
    // Initialize settings
    await settingsService.initializeSettings();
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/event/:id"
          element={
            <ProtectedRoute>
              <EventDetailsPage />
            </ProtectedRoute>
          }
        />
        
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          }
        />

        {/* Catch all - redirect to dashboard */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
