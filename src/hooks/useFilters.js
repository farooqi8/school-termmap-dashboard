import { useState, useEffect } from 'react';
import settingsService from '../services/settingsService';

/**
 * useFilters Hook
 * Manages filter state for stages and categories
 */
const useFilters = () => {
  const [filters, setFilters] = useState({
    stages: [],
    categories: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFilters();
  }, []);

  const loadFilters = async () => {
    setLoading(true);
    const savedFilters = await settingsService.getFilters();
    setFilters(savedFilters);
    setLoading(false);
  };

  const updateFilters = async (newFilters) => {
    const updated = { ...filters, ...newFilters };
    setFilters(updated);
    await settingsService.updateFilters(updated);
  };

  const toggleStage = async (stage) => {
    const stages = filters.stages.includes(stage)
      ? filters.stages.filter(s => s !== stage)
      : [...filters.stages, stage];
    
    await updateFilters({ stages });
  };

  const toggleCategory = async (category) => {
    const categories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    
    await updateFilters({ categories });
  };

  const clearFilters = async () => {
    const emptyFilters = { stages: [], categories: [] };
    setFilters(emptyFilters);
    await settingsService.updateFilters(emptyFilters);
  };

  const hasActiveFilters = () => {
    return filters.stages.length > 0 || filters.categories.length > 0;
  };

  return {
    filters,
    loading,
    updateFilters,
    toggleStage,
    toggleCategory,
    clearFilters,
    hasActiveFilters
  };
};

export default useFilters;
