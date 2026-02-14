/**
 * Conflict Detection Utilities
 */

import { timeRangesOverlap } from './dateUtils';

/**
 * Check if two events conflict (same date and overlapping times)
 * @param {object} event1 - First event
 * @param {object} event2 - Second event
 * @returns {boolean}
 */
export const hasConflict = (event1, event2) => {
  // Check if same date
  if (event1.date !== event2.date) {
    return false;
  }

  // Check if times overlap
  return timeRangesOverlap(
    event1.startTime,
    event1.endTime,
    event2.startTime,
    event2.endTime
  );
};

/**
 * Detect conflicts in array of events
 * @param {Array} events - Array of events
 * @returns {Array} - Events with added conflicts array
 */
export const detectConflicts = (events) => {
  const eventsWithConflicts = events.map(event => ({
    ...event,
    conflicts: []
  }));

  // Check each pair of events
  for (let i = 0; i < eventsWithConflicts.length; i++) {
    for (let j = i + 1; j < eventsWithConflicts.length; j++) {
      const event1 = eventsWithConflicts[i];
      const event2 = eventsWithConflicts[j];

      if (hasConflict(event1, event2)) {
        // Add each event to the other's conflicts list
        event1.conflicts.push({
          id: event2.id,
          title: event2.title,
          date: event2.date,
          startTime: event2.startTime,
          endTime: event2.endTime,
          category: event2.category
        });

        event2.conflicts.push({
          id: event1.id,
          title: event1.title,
          date: event1.date,
          startTime: event1.startTime,
          endTime: event1.endTime,
          category: event1.category
        });
      }
    }
  }

  return eventsWithConflicts;
};

/**
 * Get conflicts for specific event
 * @param {object} event - Event to check
 * @param {Array} allEvents - All events
 * @returns {Array} - Conflicting events
 */
export const getEventConflicts = (event, allEvents) => {
  return allEvents.filter(e => 
    e.id !== event.id && hasConflict(event, e)
  );
};

/**
 * Check if event conflicts with any events in array
 * @param {object} event - Event to check
 * @param {Array} events - Events to check against
 * @returns {boolean}
 */
export const hasAnyConflict = (event, events) => {
  return events.some(e => e.id !== event.id && hasConflict(event, e));
};

/**
 * Group events by date
 * @param {Array} events - Events array
 * @returns {object} - Events grouped by date {date: [events]}
 */
export const groupEventsByDate = (events) => {
  return events.reduce((groups, event) => {
    const date = event.date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(event);
    return groups;
  }, {});
};

/**
 * Get all dates with conflicts
 * @param {Array} events - Events array
 * @returns {Array<string>} - Array of dates (YYYY-MM-DD) that have conflicts
 */
export const getDatesWithConflicts = (events) => {
  const eventsWithConflicts = detectConflicts(events);
  const datesSet = new Set();

  eventsWithConflicts.forEach(event => {
    if (event.conflicts.length > 0) {
      datesSet.add(event.date);
    }
  });

  return Array.from(datesSet);
};

/**
 * Get conflict summary for a date
 * @param {string} date - Date in YYYY-MM-DD format
 * @param {Array} events - All events
 * @returns {object} - {hasConflicts: boolean, conflictCount: number, events: []}
 */
export const getDateConflictSummary = (date, events) => {
  const dateEvents = events.filter(e => e.date === date);
  const eventsWithConflicts = detectConflicts(dateEvents);
  const conflictingEvents = eventsWithConflicts.filter(e => e.conflicts.length > 0);

  return {
    hasConflicts: conflictingEvents.length > 0,
    conflictCount: conflictingEvents.length,
    events: conflictingEvents
  };
};
