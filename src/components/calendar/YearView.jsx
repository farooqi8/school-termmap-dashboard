import React from 'react';
import { 
  getMonthName, 
  getDaysInMonth, 
  getFirstDayOfMonth,
  formatDate
} from '../../utils/dateUtils';

/**
 * YearView Component
 * Shows all 12 months in a grid with event indicators
 */
const YearView = ({ year, events = [], onMonthClick }) => {
  const months = Array.from({ length: 12 }, (_, i) => i);

  // Group events by month
  const eventsByMonth = events.reduce((acc, event) => {
    const eventDate = new Date(event.date);
    const month = eventDate.getMonth();
    if (!acc[month]) {
      acc[month] = [];
    }
    acc[month].push(event);
    return acc;
  }, {});

  // Group events by date
  const eventsByDate = events.reduce((acc, event) => {
    if (!acc[event.date]) {
      acc[event.date] = 0;
    }
    acc[event.date]++;
    return acc;
  }, {});

  const renderMiniMonth = (month) => {
    const monthName = getMonthName(month);
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    const monthEvents = eventsByMonth[month] || [];

    const cells = [];

    // Empty cells
    for (let i = 0; i < firstDay; i++) {
      cells.push(<div key={`empty-${i}`} className=""></div>);
    }

    // Days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateStr = formatDate(date);
      const eventCount = eventsByDate[dateStr] || 0;
      const hasEvents = eventCount > 0;

      cells.push(
        <div
          key={day}
          className={`
            text-center text-xs p-0.5 rounded cursor-pointer
            ${hasEvents ? 'bg-primary text-white font-semibold' : 'text-gray-700 hover:bg-gray-100'}
          `}
          title={hasEvents ? `${eventCount} event(s) on ${dateStr}` : ''}
          onClick={() => onMonthClick && onMonthClick(month)}
        >
          {day}
        </div>
      );
    }

    return (
      <div 
        className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer print-break-inside-avoid"
        onClick={() => onMonthClick && onMonthClick(month)}
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-gray-900">{monthName}</h3>
          {monthEvents.length > 0 && (
            <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full">
              {monthEvents.length}
            </span>
          )}
        </div>

        {/* Mini calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
            <div key={i} className="text-center text-xs font-medium text-gray-500">
              {day}
            </div>
          ))}
          {cells}
        </div>

        {/* Event summary */}
        {monthEvents.length > 0 && (
          <div className="mt-2 pt-2 border-t border-gray-200">
            <div className="space-y-1">
              {monthEvents.slice(0, 3).map(event => (
                <div key={event.id} className="text-xs text-gray-600 truncate">
                  • {event.title}
                </div>
              ))}
              {monthEvents.length > 3 && (
                <div className="text-xs text-primary font-medium">
                  +{monthEvents.length - 3} more events
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900">{year} Calendar</h2>
        <p className="text-gray-600 mt-1">
          {events.length} total events
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {months.map(month => (
          <div key={month}>
            {renderMiniMonth(month)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default YearView;
