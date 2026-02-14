import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import settingsService from '../../services/settingsService';
import { Badge } from '../common';

/**
 * Header Component
 * Top navigation bar with user info and Ramadan mode indicator
 */
const Header = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isRamadanMode, setIsRamadanMode] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    loadUserData();
    checkRamadanMode();
  }, []);

  const loadUserData = async () => {
    const currentUser = await authService.getCurrentUser();
    setUser(currentUser);
  };

  const checkRamadanMode = async () => {
    const mode = await settingsService.isRamadanMode();
    setIsRamadanMode(mode);
  };

  const handleLogout = async () => {
    await authService.logout();
    navigate('/login');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 no-print">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/')}
              className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
            >
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-bold">TM</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">TermMap Board</h1>
                <p className="text-xs text-gray-500">School Dashboard</p>
              </div>
            </button>
          </div>

          {/* Center - Ramadan Mode Indicator */}
          {isRamadanMode && (
            <div className="hidden md:flex items-center space-x-2 bg-amber-50 px-4 py-2 rounded-lg border border-ramadan">
              <span className="text-2xl">🌙</span>
              <div>
                <p className="text-sm font-semibold text-ramadan">Ramadan Mode</p>
                <p className="text-xs text-amber-700">Adjusted Schedule Active</p>
              </div>
            </div>
          )}

          {/* Right Side - Actions and User Menu */}
          <div className="flex items-center space-x-4">
            {/* Print Button */}
            <button
              onClick={handlePrint}
              className="hidden md:flex items-center space-x-2 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              title="Print Year Pack"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              <span className="text-sm font-medium">Print</span>
            </button>

            {/* Settings Button */}
            <button
              onClick={() => navigate('/settings')}
              className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              title="Settings"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <span className="hidden md:block text-sm font-medium text-gray-700">
                  {user?.name || 'User'}
                </span>
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {showUserMenu && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setShowUserMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                    <div className="px-4 py-2 border-b border-gray-200">
                      <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                      <p className="text-xs text-gray-500">{user?.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        navigate('/settings');
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Settings
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Ramadan Indicator */}
      {isRamadanMode && (
        <div className="md:hidden px-4 pb-3">
          <div className="flex items-center space-x-2 bg-amber-50 px-3 py-2 rounded-lg border border-ramadan">
            <span className="text-xl">🌙</span>
            <p className="text-sm font-semibold text-ramadan">Ramadan Mode Active</p>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
