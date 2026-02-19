/**
 * Event Layout Utilities
 * Calculates lanes for overlapping events to prevent visual overlap
 */

import { parseTimeToMinutes } from './dateUtils';

/**
 * Check if two events overlap in time
 * @param {object} event1 - First event
 * @param {object} event2 - Second event
 * @returns {boolean} - True if events overlap
 */
export const eventsOverlap = (event1, event2) => {
  const start1 = parseTimeToMinutes(event1.startTime);
  const end1 = parseTimeToMinutes(event1.endTime);
  const start2 = parseTimeToMinutes(event2.startTime);
  const end2 = parseTimeToMinutes(event2.endTime);
  
  return start1 < end2 && start2 < end1;
};

/**
 * Calculate layout lanes for events to prevent overlaps
 * Uses a greedy algorithm to assign events to lanes
 * @param {Array} events - Array of events for a single day
 * @returns {Array} - Events with lane and totalLanes properties
 */
export const calculateEventLanes = (events) => {
  if (!events || events.length === 0) return [];
  
  // Sort events by start time, then by duration (longer first)
  const sortedEvents = [...events].sort((a, b) => {
    const startA = parseTimeToMinutes(a.startTime);
    const startB = parseTimeToMinutes(b.startTime);
    if (startA !== startB) return startA - startB;
    
    const durationA = parseTimeToMinutes(a.endTime) - startA;
    const durationB = parseTimeToMinutes(b.endTime) - startB;
    return durationB - durationA; // Longer events first
  });

  // Track which events are in which lanes
  const lanes = [];
  
  // Assign each event to a lane
  sortedEvents.forEach(event => {
    // Find the first lane where this event doesn't overlap
    let assignedLane = -1;
    
    for (let i = 0; i < lanes.length; i++) {
      const laneEvents = lanes[i];
      const hasOverlap = laneEvents.some(e => eventsOverlap(event, e));
      
      if (!hasOverlap) {
        assignedLane = i;
        break;
      }
    }
    
    // If no suitable lane found, create a new one
    if (assignedLane === -1) {
      assignedLane = lanes.length;
      lanes.push([]);
    }
    
    // Add event to lane
    lanes[assignedLane].push(event);
    event.lane = assignedLane;
  });
  
  // Calculate total lanes for overlapping groups
  const totalLanes = lanes.length;
  
  // For each event, find all events it overlaps with and determine the max lanes in that group
  sortedEvents.forEach(event => {
    const overlappingEvents = sortedEvents.filter(e => 
      e.id !== event.id && eventsOverlap(event, e)
    );
    
    // Set overlap count
    event.overlapCount = overlappingEvents.length;
    
    if (overlappingEvents.length === 0) {
      event.totalLanes = 1;
    } else {
      const maxLane = Math.max(
        event.lane,
        ...overlappingEvents.map(e => e.lane)
      );
      event.totalLanes = maxLane + 1;
    }
  });
  
  return sortedEvents;
};

/**
 * Get style props for an event based on its lane
 * @param {object} event - Event with lane and totalLanes properties
 * @param {number} baseLeft - Base left position (in pixels or percentage)
 * @param {number} baseWidth - Base width (in pixels or percentage)
 * @returns {object} - Style properties {left, width}
 */
export const getEventLaneStyle = (event, baseLeft = 0, baseWidth = 100) => {
  const { lane = 0, totalLanes = 1 } = event;
  
  // Calculate width for this lane
  const laneWidth = baseWidth / totalLanes;
  const left = baseLeft + (lane * laneWidth);
  
  return {
    left: `${left}%`,
    width: `${laneWidth}%`
  };
};

/**
 * Add overlap badge count to events
 * @param {Array} events - Array of events for a single day
 * @returns {Array} - Events with overlapCount property
 */
export const addOverlapCounts = (events) => {
  if (!events || events.length === 0) return [];
  
  return events.map(event => {
    const overlappingEvents = events.filter(e => 
      e.id !== event.id && eventsOverlap(event, e)
    );
    
    return {
      ...event,
      overlapCount: overlappingEvents.length
    };
  });
};
