import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge, Card } from '../common';
import { formatDateLong, formatTime } from '../../utils/dateUtils';
import { categories } from '../../data/mockData';

/**
 * EventCard Component
 * Display individual event with category styling
 */
const EventCard = ({ event, showConflict = false }) => {
  const navigate = useNavigate();

  const category = categories.find(c => c.id === event.category);
  const hasConflicts = event.conflicts && event.conflicts.length > 0;

  const handleClick = () => {
    navigate(`/event/${event.id}`);
  };

  return (
    <Card
      className="border-l-4 hover:shadow-md transition-shadow cursor-pointer"
      style={{ borderLeftColor: `var(--color-${category?.color || 'gray'})` }}
      padding="md"
      onClick={handleClick}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{category?.icon}</span>
            <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
          </div>
          
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-2">
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formatDateLong(event.date)}
            </div>
            
            <span className="text-gray-400">•</span>
            
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {event.startTime} - {event.endTime}
            </div>
          </div>

          {event.notes && (
            <p className="text-sm text-gray-600 line-clamp-2 mb-2">
              {event.notes}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <Badge variant={category?.color}>{category?.label}</Badge>
        <Badge variant="default">{event.stage.toUpperCase()}</Badge>
        
        {showConflict && hasConflicts && (
          <Badge variant="conflict">
            <span className="flex items-center">
              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              {hasConflicts} Conflict{hasConflicts > 1 ? 's' : ''}
            </span>
          </Badge>
        )}
      </div>
    </Card>
  );
};

export default EventCard;
