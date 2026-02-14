import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../common';
import { 
  getMonthName, 
  getDaysInMonth, 
  getFirstDayOfMonth,
  formatDate,
  isToday
} from '../../utils/dateUtils';
import { categories } from '../../data/mockData';

/**
 * MonthView Component
 * Calendar grid showing events for a month
 */
const MonthView = ({ year, month, events = [] }) => {
  const navigate = useNavigate();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfMonth = getFirstDayOfMonth(year, month);
  
  const monthName = getMonthName(month);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Group events by date
  const eventsByDate = events.reduce((acc, event) => {
    if (!acc[event.date]) {
      acc[event.date] = [];
    }
    acc[event.date].push(event);
    return acc;
  }, {});

  // Generate calendar cells
  const calendarCells = [];
  
  // Empty cells before first day
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarCells.push(<div key={`empty-${i}`} className="min-h-24 bg-gray-50"></div>);
  }

  // Days of month
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dateStr = formatDate(date);
    const dayEvents = eventsByDate[dateStr] || [];
    const isTodayDate = isToday(date);

    calendarCells.push(
      <div
        key={day}
        className={`min-h-24 p-2 border border-gray-200 ${
          isTodayDate ? 'bg-blue-50 border-primary' : 'bg-white'
        }`}
      >
        <div className={`text-sm font-semibold mb-2 ${
          isTodayDate ? 'text-primary' : 'text-gray-900'
        }`}>
          {day}
          {isTodayDate && (
            <span className="ml-1 text-xs bg-primary text-white px-1.5 py-0.5 rounded">Today</span>
          )}
        </div>
        
        <div className="space-y-1">
          {dayEvents.slice(0, 3).map(event => {
            const category = categories.find(c => c.id === event.category);
            const hasConflicts = event.conflicts && event.conflicts.length > 0;

            return (
              <div
                key={event.id}
                onClick={() => navigate(`/event/${event.id}`)}
                className={`text-xs p-1.5 rounded cursor-pointer hover:shadow-md transition-shadow border-l-2`}
                style={{ 
                  backgroundColor: `var(--color-${category?.color || 'gray'}-100)`,
                  borderLeftColor: `var(--color-${category?.color || 'gray'})`
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium truncate flex-1">
                    {category?.icon} {event.title}
                  </span>
                  {hasConflicts && (
                    <span title="Has conflicts">⚠️</span>
                  )}
                </div>
                <div className="text-gray-600 text-xs">{event.startTime}</div>
              </div>
            );
          })}
          
          {dayEvents.length > 3 && (
            <div className="text-xs text-primary font-medium cursor-pointer hover:underline">
              +{dayEvents.length - 3} more
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900">
          {monthName} {year}
        </h2>
      </div>

      {/* Week day headers */}
      <div className="grid grid-cols-7 gap-0 mb-2">
        {weekDays.map(day => (
          <div
            key={day}
            className="text-center text-sm font-semibold text-gray-600 py-2 bg-gray-100"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-0 border border-gray-200">
        {calendarCells}
      </div>
    </div>
  );
};

export default MonthView;
