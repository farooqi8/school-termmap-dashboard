import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Badge, Loading } from '../common';
import eventService from '../../services/eventService';
import { formatDateShort, getRelativeTime } from '../../utils/dateUtils';
import { categories } from '../../data/mockData';

/**
 * WhatsNext Component
 * Display upcoming events widget
 */
const WhatsNext = ({ limit = 5, filters = {} }) => {
  const navigate = useNavigate();
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUpcomingEvents();
  }, [filters]);

  const loadUpcomingEvents = async () => {
    setLoading(true);
    
    try {
      let events = await eventService.getUpcomingEvents(limit * 2); // Get more to filter
      
      // Apply filters if any
      if (filters.stages && filters.stages.length > 0) {
        events = events.filter(e => filters.stages.includes(e.stage));
      }
      
      if (filters.categories && filters.categories.length > 0) {
        events = events.filter(e => filters.categories.includes(e.category));
      }
      
      setUpcomingEvents(events.slice(0, limit));
    } catch (error) {
      console.error('Error loading upcoming events:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Card padding="md">
        <Loading size="sm" text="Loading upcoming events..." />
      </Card>
    );
  }

  return (
    <Card padding="md" className="h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <svg className="w-5 h-5 mr-2 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          What's Next
        </h3>
        <span className="text-xs text-gray-500">Upcoming {limit} events</span>
      </div>

      {upcomingEvents.length === 0 ? (
        <div className="text-center py-8">
          <svg className="w-12 h-12 mx-auto text-gray-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-gray-500">No upcoming events</p>
        </div>
      ) : (
        <div className="space-y-3">
          {upcomingEvents.map((event, index) => {
            const category = categories.find(c => c.id === event.category);
            
            return (
              <div
                key={event.id}
                onClick={() => navigate(`/event/${event.id}`)}
                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors border border-gray-100"
              >
                {/* Number Indicator */}
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-semibold">
                  {index + 1}
                </div>

                {/* Event Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base">{category?.icon}</span>
                    <h4 className="text-sm font-semibold text-gray-900 truncate">
                      {event.title}
                    </h4>
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs text-gray-600 mb-1">
                    <span>{getRelativeTime(event.date)}</span>
                    <span className="text-gray-400">•</span>
                    <span>{formatDateShort(event.date)}</span>
                    <span className="text-gray-400">•</span>
                    <span>{event.startTime}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <Badge variant={category?.color} size="sm">
                      {category?.label}
                    </Badge>
                    <Badge variant="default" size="sm">
                      {event.stage.toUpperCase()}
                    </Badge>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex-shrink-0">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
};

export default WhatsNext;
