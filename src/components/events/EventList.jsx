import React from 'react';
import EventCard from './EventCard';
import { Loading } from '../common';

/**
 * EventList Component
 * Display list of events
 */
const EventList = ({ events, loading, showConflicts = false, emptyMessage = 'No events found' }) => {
  if (loading) {
    return <Loading size="lg" text="Loading events..." />;
  }

  if (!events || events.length === 0) {
    return (
      <div className="text-center py-12">
        <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p className="text-gray-500 text-lg">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {events.map(event => (
        <EventCard 
          key={event.id} 
          event={event} 
          showConflict={showConflicts} 
        />
      ))}
    </div>
  );
};

export default EventList;
