/**
 * Event Service
 * 
 * TODO: Firebase Migration
 * Replace localStorage with Firestore:
 * - getEvents() → db.collection('events').get()
 * - getEventById() → db.collection('events').doc(id).get()
 * - createEvent() → db.collection('events').add()
 * - updateEvent() → db.collection('events').doc(id).update()
 * - deleteEvent() → db.collection('events').doc(id).delete()
 * - searchEvents() → db.collection('events').where(...).get()
 */

import storageService from './storageService';
import { detectConflicts } from '../utils/conflictUtils';

const EVENTS_KEY = 'termmap_events';

class EventService {
  /**
   * Get all events
   * @returns {Promise<Array>}
   */
  async getEvents() {
    try {
      const events = await storageService.getItem(EVENTS_KEY) || [];
      return events;
    } catch (error) {
      console.error('Error getting events:', error);
      return [];
    }
  }

  /**
   * Get event by ID
   * @param {string} id - Event ID
   * @returns {Promise<object|null>}
   */
  async getEventById(id) {
    try {
      const events = await this.getEvents();
      return events.find(e => e.id === id) || null;
    } catch (error) {
      console.error('Error getting event:', error);
      return null;
    }
  }

  /**
   * Create new event
   * @param {object} eventData - Event data
   * @returns {Promise<{success: boolean, event?: object, error?: string}>}
   */
  async createEvent(eventData) {
    try {
      const events = await this.getEvents();
      
      const newEvent = {
        id: `evt_${Date.now()}`,
        ...eventData,
        lastUpdated: Date.now(),
        changeLog: [
          {
            timestamp: Date.now(),
            note: 'Event created',
            changedBy: 'user'
          }
        ]
      };

      events.push(newEvent);
      await storageService.setItem(EVENTS_KEY, events);

      return { success: true, event: newEvent };
    } catch (error) {
      console.error('Error creating event:', error);
      return { success: false, error: 'Failed to create event' };
    }
  }

  /**
   * Update event
   * @param {string} id - Event ID
   * @param {object} updates - Updated fields
   * @param {string} changeNote - Note for change log
   * @returns {Promise<{success: boolean, event?: object, error?: string}>}
   */
  async updateEvent(id, updates, changeNote = 'Event updated') {
    try {
      const events = await this.getEvents();
      const index = events.findIndex(e => e.id === id);

      if (index === -1) {
        return { success: false, error: 'Event not found' };
      }

      // Update event
      const updatedEvent = {
        ...events[index],
        ...updates,
        lastUpdated: Date.now(),
        changeLog: [
          ...events[index].changeLog,
          {
            timestamp: Date.now(),
            note: changeNote,
            changedBy: 'user'
          }
        ]
      };

      events[index] = updatedEvent;
      await storageService.setItem(EVENTS_KEY, events);

      return { success: true, event: updatedEvent };
    } catch (error) {
      console.error('Error updating event:', error);
      return { success: false, error: 'Failed to update event' };
    }
  }

  /**
   * Delete event
   * @param {string} id - Event ID
   * @returns {Promise<{success: boolean, error?: string}>}
   */
  async deleteEvent(id) {
    try {
      const events = await this.getEvents();
      const filteredEvents = events.filter(e => e.id !== id);

      if (events.length === filteredEvents.length) {
        return { success: false, error: 'Event not found' };
      }

      await storageService.setItem(EVENTS_KEY, filteredEvents);
      return { success: true };
    } catch (error) {
      console.error('Error deleting event:', error);
      return { success: false, error: 'Failed to delete event' };
    }
  }

  /**
   * Search events
   * @param {string} query - Search query
   * @returns {Promise<Array>}
   */
  async searchEvents(query) {
    try {
      const events = await this.getEvents();
      const lowerQuery = query.toLowerCase();

      return events.filter(event => 
        event.title.toLowerCase().includes(lowerQuery) ||
        event.notes?.toLowerCase().includes(lowerQuery) ||
        event.category.toLowerCase().includes(lowerQuery)
      );
    } catch (error) {
      console.error('Error searching events:', error);
      return [];
    }
  }

  /**
   * Filter events
   * @param {object} filters - {stages: [], categories: [], dateRange: {start, end}}
   * @returns {Promise<Array>}
   */
  async filterEvents(filters = {}) {
    try {
      let events = await this.getEvents();

      // Filter by stage
      if (filters.stages && filters.stages.length > 0) {
        events = events.filter(e => filters.stages.includes(e.stage));
      }

      // Filter by category
      if (filters.categories && filters.categories.length > 0) {
        events = events.filter(e => filters.categories.includes(e.category));
      }

      // Filter by date range
      if (filters.dateRange) {
        events = events.filter(e => {
          const eventDate = new Date(e.date);
          const start = filters.dateRange.start ? new Date(filters.dateRange.start) : null;
          const end = filters.dateRange.end ? new Date(filters.dateRange.end) : null;

          if (start && eventDate < start) return false;
          if (end && eventDate > end) return false;
          return true;
        });
      }

      return events;
    } catch (error) {
      console.error('Error filtering events:', error);
      return [];
    }
  }

  /**
   * Get events with conflicts
   * @returns {Promise<Array>} - Events with conflict information
   */
  async getEventsWithConflicts() {
    try {
      const events = await this.getEvents();
      return detectConflicts(events);
    } catch (error) {
      console.error('Error getting events with conflicts:', error);
      return [];
    }
  }

  /**
   * Get upcoming events
   * @param {number} limit - Number of events to return
   * @returns {Promise<Array>}
   */
  async getUpcomingEvents(limit = 5) {
    try {
      const events = await this.getEvents();
      const now = new Date();

      return events
        .filter(e => new Date(e.date) >= now)
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, limit);
    } catch (error) {
      console.error('Error getting upcoming events:', error);
      return [];
    }
  }

  /**
   * Initialize events with mock data
   * @param {Array} mockEvents - Mock event data
   */
  async initializeEvents(mockEvents) {
    const existing = await this.getEvents();
    if (existing.length === 0) {
      await storageService.setItem(EVENTS_KEY, mockEvents);
    }
  }
}

export default new EventService();
