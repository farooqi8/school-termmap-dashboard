import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '../common';
import timetableService from '../../services/timetableService';
import settingsService from '../../services/settingsService';
import { 
  getWeekDates, 
  getDayNameShort,
  formatDate,
  isToday,
  parseTimeToMinutes
} from '../../utils/dateUtils';
import { calculateEventLanes, getEventLaneStyle } from '../../utils/eventLayoutUtils';
import { categories } from '../../data/mockData';

/**
 * WeekView Component
 * Shows week with timetable blocks and event overlays
 */
const WeekView = ({ startDate, events = [] }) => {
  const navigate = useNavigate();
  const [timetable, setTimetable] = useState({});
  const [isRamadanMode, setIsRamadanMode] = useState(false);
  
  const weekDates = getWeekDates(startDate);

  useEffect(() => {
    loadTimetable();
  }, []);

  const loadTimetable = async () => {
    const ramadanMode = await settingsService.isRamadanMode();
    setIsRamadanMode(ramadanMode);
    
    const mode = ramadanMode ? 'ramadan' : 'normal';
    const data = await timetableService.getTimetable(mode);
    setTimetable(data);
  };

  // Group events by date and calculate lanes for each day
  const eventsByDate = events.reduce((acc, event) => {
    if (!acc[event.date]) {
      acc[event.date] = [];
    }
    acc[event.date].push(event);
    return acc;
  }, {});

  // Calculate lanes for each day to prevent overlaps
  Object.keys(eventsByDate).forEach(date => {
    eventsByDate[date] = calculateEventLanes(eventsByDate[date]);
  });

  // Calculate time slot height (in pixels per minute)
  const minuteHeight = 2;

  // Get earliest and latest times from timetable
  const getTimeRange = () => {
    let earliestMinutes = 1440; // 24:00
    let latestMinutes = 0;

    Object.values(timetable).forEach(daySchedule => {
      daySchedule.forEach(slot => {
        const start = parseTimeToMinutes(slot.start);
        const end = parseTimeToMinutes(slot.end);
        earliestMinutes = Math.min(earliestMinutes, start);
        latestMinutes = Math.max(latestMinutes, end);
      });
    });

    return { earliestMinutes, latestMinutes };
  };

  const { earliestMinutes, latestMinutes } = Object.keys(timetable).length > 0 
    ? getTimeRange() 
    : { earliestMinutes: 420, latestMinutes: 840 }; // Default 7:00 - 14:00

  const totalMinutes = latestMinutes - earliestMinutes;

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-gray-900">
          Week View
        </h2>
        <p className="text-sm text-gray-600">
          {formatDate(weekDates[0])} - {formatDate(weekDates[6])}
        </p>
      </div>

      {/* Desktop: Side by side view */}
      <div className="hidden lg:block overflow-x-auto">
        <div className="grid grid-cols-7 gap-2">
          {weekDates.map((date, index) => {
            const dateStr = formatDate(date);
            const allDayEvents = eventsByDate[dateStr] || [];
            const dayName = getDayNameShort(date).toLowerCase();
            const daySchedule = timetable[dayName === 'sun' || dayName === 'sat' ? 'monday' : dayName] || [];
            const today = isToday(date);

            // Separate all-day events from timed events
            const timedEvents = allDayEvents.filter(e => !e.isAllDay);
            const holidayEvents = allDayEvents.filter(e => e.isAllDay);

            return (
              <div key={index} className={`border rounded-lg ${today ? 'border-primary bg-blue-50' : 'border-gray-200 bg-white'}`}>
                {/* Day Header */}
                <div className={`p-3 border-b ${today ? 'bg-primary text-white' : 'bg-gray-50'}`}>
                  <div className="text-center">
                    <div className="text-xs font-medium">{getDayNameShort(date)}</div>
                    <div className="text-2xl font-bold">{date.getDate()}</div>
                  </div>
                </div>

                {/* All-Day Events Row */}
                {holidayEvents.length > 0 && (
                  <div className="bg-purple-50 border-b border-purple-200 p-2">
                    <div className="text-xs font-semibold text-purple-700 mb-1">All Day</div>
                    {holidayEvents.map(event => {
                      const category = categories.find(c => c.id === event.category);
                      return (
                        <div
                          key={event.id}
                          onClick={() => navigate(`/event/${event.id}`)}
                          className="bg-white border-l-2 border-purple-500 rounded px-2 py-1 mb-1 text-xs cursor-pointer hover:shadow-md transition-shadow"
                        >
                          <span className="font-medium">{category?.icon} {event.title}</span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Timetable and Events Container */}
                <div className="p-2 relative" style={{ minHeight: `${totalMinutes * minuteHeight}px` }}>
                  {/* Timetable Blocks - Base Layer */}
                  <div className="absolute inset-0" style={{ zIndex: 0 }}>
                    {daySchedule.map((slot, idx) => {
                      const startMinutes = parseTimeToMinutes(slot.start) - earliestMinutes;
                      const duration = parseTimeToMinutes(slot.end) - parseTimeToMinutes(slot.start);
                      const top = startMinutes * minuteHeight;
                      const height = duration * minuteHeight;

                      const blockColor = slot.type === 'break' 
                        ? 'bg-gray-100 border-gray-300' 
                        : slot.type === 'end'
                        ? 'bg-gray-50 border-gray-200'
                        : isRamadanMode
                        ? 'bg-amber-50 border-ramadan'
                        : 'bg-blue-50 border-blue-300';

                      return (
                        <div
                          key={idx}
                          className={`absolute left-0 right-0 mx-1 border rounded ${blockColor}`}
                          style={{ 
                            top: `${top}px`, 
                            height: `${height}px`,
                            zIndex: 0
                          }}
                        >
                          <div className="p-1 text-xs">
                            <div className="font-semibold">{slot.label}</div>
                            <div className="text-gray-600">{slot.start}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Events Overlay - Top Layer (only timed events) */}
                  <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 10 }}>
                    {timedEvents.map(event => {
                    const startMinutes = parseTimeToMinutes(event.startTime) - earliestMinutes;
                    const duration = parseTimeToMinutes(event.endTime) - parseTimeToMinutes(event.startTime);
                    const top = startMinutes * minuteHeight;
                    const height = duration * minuteHeight;

                    const category = categories.find(c => c.id === event.category);
                    const hasConflicts = event.conflicts && event.conflicts.length > 0;

                    // Get lane-based positioning to prevent overlaps
                    const laneStyle = getEventLaneStyle(event, 0, 95); // Use 95% to leave margin
                    const hasOverlaps = event.totalLanes > 1;

                      return (
                        <div
                          key={event.id}
                          onClick={() => navigate(`/event/${event.id}`)}
                          className="absolute border-2 rounded shadow-md cursor-pointer hover:shadow-lg transition-shadow pointer-events-auto"
                          style={{ 
                            top: `${top}px`, 
                            height: `${Math.max(height, 40)}px`,
                            left: laneStyle.left,
                            width: laneStyle.width,
                            marginLeft: '2px',
                            marginRight: '2px',
                            backgroundColor: `var(--color-${category?.color || 'gray'}-100)`,
                            borderColor: `var(--color-${category?.color || 'gray'})`,
                            zIndex: 10
                          }}
                        >
                          <div className="p-1 text-xs h-full overflow-hidden">
                            <div className="font-bold flex items-center justify-between">
                              <span className="truncate">{category?.icon} {event.title}</span>
                              <div className="flex items-center gap-1 flex-shrink-0">
                                {hasOverlaps && event.overlapCount > 0 && (
                                  <span 
                                    className="inline-flex items-center justify-center w-4 h-4 text-xs bg-blue-500 text-white rounded-full"
                                    title={`${event.overlapCount + 1} overlapping events`}
                                  >
                                    {event.overlapCount + 1}
                                  </span>
                                )}
                                {hasConflicts && <span>⚠️</span>}
                              </div>
                            </div>
                            {height > 30 && (
                              <div className="text-gray-700 text-xs">{event.startTime} - {event.endTime}</div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile/Tablet: Stacked days */}
      <div className="lg:hidden space-y-4">
        {weekDates.map((date, index) => {
          const dateStr = formatDate(date);
          const allEvents = eventsByDate[dateStr] || [];
          const today = isToday(date);

          // Separate all-day and timed events
          const allDayEvents = allEvents.filter(e => e.isAllDay);
          const timedEvents = allEvents.filter(e => !e.isAllDay);

          return (
            <div key={index} className={`border rounded-lg ${today ? 'border-primary' : 'border-gray-200'}`}>
              <div className={`p-3 ${today ? 'bg-primary text-white' : 'bg-gray-50'}`}>
                <h3 className="font-semibold">
                  {getDayNameShort(date)}, {formatDate(date)}
                </h3>
              </div>
              
              <div className="p-3 space-y-2">
                {allEvents.length === 0 ? (
                  <p className="text-sm text-gray-500">No events</p>
                ) : (
                  <>
                    {/* All-day events */}
                    {allDayEvents.map(event => {
                      const category = categories.find(c => c.id === event.category);
                      return (
                        <div
                          key={event.id}
                          onClick={() => navigate(`/event/${event.id}`)}
                          className="p-2 bg-purple-50 border-l-4 border-purple-500 rounded cursor-pointer hover:shadow-md"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{category?.icon} {event.title}</span>
                            <Badge variant="default" size="sm">All Day</Badge>
                          </div>
                        </div>
                      );
                    })}
                    
                    {/* Timed events */}
                    {timedEvents.map(event => {
                      const category = categories.find(c => c.id === event.category);
                      return (
                        <div
                          key={event.id}
                          onClick={() => navigate(`/event/${event.id}`)}
                          className="p-2 border-l-4 rounded cursor-pointer hover:bg-gray-50"
                          style={{ borderLeftColor: `var(--color-${category?.color})` }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{category?.icon} {event.title}</span>
                            <Badge variant={category?.color} size="sm">{category?.label}</Badge>
                          </div>
                          <div className="text-sm text-gray-600 mt-1">
                            {event.startTime} - {event.endTime}
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeekView;
