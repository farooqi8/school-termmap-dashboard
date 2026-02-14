import React from 'react';
import { Badge } from '../common';
import { categories } from '../../data/mockData';

/**
 * Legend Component
 * Display event category legend with icons and colors
 */
const Legend = ({ sticky = false, className = '' }) => {
  const stickyClasses = sticky ? 'sticky top-20 z-10' : '';

  return (
    <div className={`bg-white rounded-lg shadow p-4 ${stickyClasses} ${className}`}>
      <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
        </svg>
        Event Legend
      </h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {categories.map(category => (
          <div key={category.id} className="flex items-center space-x-2">
            <span className="text-xl">{category.icon}</span>
            <Badge variant={category.color} size="sm">
              {category.label}
            </Badge>
          </div>
        ))}
      </div>

      {/* Conflict Indicator */}
      <div className="mt-3 pt-3 border-t border-gray-200">
        <div className="flex items-center space-x-2">
          <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span className="text-sm text-gray-700">= Time Conflict</span>
        </div>
      </div>
    </div>
  );
};

export default Legend;
