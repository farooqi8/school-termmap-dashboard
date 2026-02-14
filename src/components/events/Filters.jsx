import React from 'react';
import { Checkbox, Button } from '../common';
import { categories, stages } from '../../data/mockData';

/**
 * Filters Component
 * Stage and category filter controls
 */
const Filters = ({ 
  selectedStages = [], 
  selectedCategories = [],
  onStageToggle,
  onCategoryToggle,
  onClearFilters,
  className = ''
}) => {
  const hasActiveFilters = selectedStages.length > 0 || selectedCategories.length > 0;

  return (
    <div className={`bg-white rounded-lg shadow p-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-700 flex items-center">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Filters
        </h3>
        
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-xs"
          >
            Clear All
          </Button>
        )}
      </div>

      {/* Stage Filters */}
      <div className="mb-4">
        <p className="text-xs font-medium text-gray-600 mb-2">School Stage</p>
        <div className="space-y-2">
          {stages.map(stage => (
            <Checkbox
              key={stage.id}
              label={stage.label}
              checked={selectedStages.includes(stage.id)}
              onChange={() => onStageToggle(stage.id)}
            />
          ))}
        </div>
      </div>

      {/* Category Filters */}
      <div>
        <p className="text-xs font-medium text-gray-600 mb-2">Event Category</p>
        <div className="space-y-2">
          {categories.map(category => (
            <Checkbox
              key={category.id}
              label={
                <span className="flex items-center">
                  <span className="mr-2">{category.icon}</span>
                  {category.label}
                </span>
              }
              checked={selectedCategories.includes(category.id)}
              onChange={() => onCategoryToggle(category.id)}
            />
          ))}
        </div>
      </div>

      {/* Active Filter Count */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            {selectedStages.length + selectedCategories.length} filter(s) active
          </p>
        </div>
      )}
    </div>
  );
};

export default Filters;
