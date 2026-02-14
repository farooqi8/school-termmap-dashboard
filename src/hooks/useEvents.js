import { useState, useEffect, useCallback } from 'react';
import eventService from '../services/eventService';

/**
 * useEvents Hook
 * Manages events data and operations
 */
const useEvents = (filters = {}) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load events with optional filters
  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      let data;
      
      if (Object.keys(filters).length > 0) {
        data = await eventService.filterEvents(filters);
      } else {
        data = await eventService.getEvents();
      }

      setEvents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  // Get event by ID
  const getEvent = async (id) => {
    return await eventService.getEventById(id);
  };

  // Create new event
  const createEvent = async (eventData) => {
    const result = await eventService.createEvent(eventData);
    if (result.success) {
      await loadEvents(); // Reload events
    }
    return result;
  };

  // Update event
  const updateEvent = async (id, updates, changeNote) => {
    const result = await eventService.updateEvent(id, updates, changeNote);
    if (result.success) {
      await loadEvents(); // Reload events
    }
    return result;
  };

  // Delete event
  const deleteEvent = async (id) => {
    const result = await eventService.deleteEvent(id);
    if (result.success) {
      await loadEvents(); // Reload events
    }
    return result;
  };

  // Search events
  const searchEvents = async (query) => {
    setLoading(true);
    const results = await eventService.searchEvents(query);
    setEvents(results);
    setLoading(false);
    return results;
  };

  // Get upcoming events
  const getUpcomingEvents = async (limit = 5) => {
    return await eventService.getUpcomingEvents(limit);
  };

  // Get events with conflicts
  const getEventsWithConflicts = async () => {
    return await eventService.getEventsWithConflicts();
  };

  return {
    events,
    loading,
    error,
    loadEvents,
    getEvent,
    createEvent,
    updateEvent,
    deleteEvent,
    searchEvents,
    getUpcomingEvents,
    getEventsWithConflicts
  };
};

export default useEvents;
