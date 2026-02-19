import React, { useState, useEffect } from 'react';
import { Header, Sidebar, BottomNav } from '../components/layout';
import { YearView, MonthView, WeekView } from '../components/calendar';
import { Legend, Filters, CreateEventModal } from '../components/events';
import { WhatsNext, SearchBar } from '../components/productivity';
import { Button, Loading } from '../components/common';
import { useFilters, useSettings, useLanguage, useAuth } from '../hooks';
import eventService from '../services/eventService';
import { getCurrentAcademicYear } from '../utils/dateUtils';
import { detectConflicts } from '../utils/conflictUtils';

/**
 * Dashboard Component
 * Main application page with calendar views and event management
 */
const Dashboard = () => {
  const { filters } = useFilters();
  const { calendarView, setCalendarView } = useSettings();
  const { t } = useLanguage();
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Date navigation state
  const [currentDate, setCurrentDate] = useState(new Date());
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  useEffect(() => {
    loadEvents();
  }, []);

  useEffect(() => {
    applyFiltersAndSearch();
  }, [events, filters, searchQuery]);

  const loadEvents = async () => {
    setLoading(true);
    const data = await eventService.getEvents();
    const eventsWithConflicts = detectConflicts(data);
    setEvents(eventsWithConflicts);
    setLoading(false);
  };

  const applyFiltersAndSearch = () => {
    let result = [...events];

    // Apply stage filter
    if (filters.stages && filters.stages.length > 0) {
      result = result.filter(e => filters.stages.includes(e.stage));
    }

    // Apply category filter
    if (filters.categories && filters.categories.length > 0) {
      result = result.filter(e => filters.categories.includes(e.category));
    }

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(e => 
        e.title.toLowerCase().includes(query) ||
        e.notes?.toLowerCase().includes(query) ||
        e.category.toLowerCase().includes(query)
      );
    }

    setFilteredEvents(result);
  };

  const handleViewChange = async (view) => {
    await setCalendarView(view);
  };

  const handleMonthChange = (direction) => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(currentDate.getMonth() - 1);
    } else {
      newDate.setMonth(currentDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const handleWeekChange = (direction) => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setDate(currentDate.getDate() - 7);
    } else {
      newDate.setDate(currentDate.getDate() + 7);
    }
    setCurrentDate(newDate);
  };

  const handleYearChange = (direction) => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setFullYear(currentDate.getFullYear() - 1);
    } else {
      newDate.setFullYear(currentDate.getFullYear() + 1);
    }
    setCurrentDate(newDate);
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const handleCreateEvent = async (eventData) => {
    const result = await eventService.createEvent(eventData);
    if (result.success) {
      // Reload events to show the new one
      await loadEvents();
      setShowCreateModal(false);
    } else {
      throw new Error(result.error || 'Failed to create event');
    }
  };

  const renderCalendar = () => {
    if (loading) {
      return <Loading size="lg" text={t('common.loadingEvents')} />;
    }

    switch (calendarView) {
      case 'year':
        return (
          <YearView 
            year={currentYear} 
            events={filteredEvents}
            onMonthClick={(month) => {
              setCurrentDate(new Date(currentYear, month, 1));
              handleViewChange('month');
            }}
          />
        );
      
      case 'week':
        return (
          <WeekView 
            startDate={currentDate} 
            events={filteredEvents}
          />
        );
      
      case 'month':
      default:
        return (
          <MonthView 
            year={currentYear} 
            month={currentMonth} 
            events={filteredEvents}
          />
        );
    }
  };

  const getNavigationHandlers = () => {
    switch (calendarView) {
      case 'year':
        return { onPrev: () => handleYearChange('prev'), onNext: () => handleYearChange('next') };
      case 'week':
        return { onPrev: () => handleWeekChange('prev'), onNext: () => handleWeekChange('next') };
      case 'month':
      default:
        return { onPrev: () => handleMonthChange('prev'), onNext: () => handleMonthChange('next') };
    }
  };

  const { onPrev, onNext } = getNavigationHandlers();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-20 lg:pb-8">
          {/* Top Controls */}
          <div className="mb-6 space-y-4">
            {/* Search Bar */}
            <SearchBar 
              onSearch={setSearchQuery}
              placeholder={t('search.placeholder')}
            />

            {/* View Switcher and Navigation */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              {/* View Buttons and Create Button */}
              <div className="flex items-center space-x-2 rtl:space-x-reverse gap-4">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Button
                  variant={calendarView === 'year' ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => handleViewChange('year')}
                >
                  {t('view.year')}
                </Button>
                <Button
                  variant={calendarView === 'month' ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => handleViewChange('month')}
                >
                  {t('view.month')}
                </Button>
                  <Button
                    variant={calendarView === 'week' ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => handleViewChange('week')}
                  >
                    {t('view.week')}
                  </Button>
                </div>

                {/* Create Event Button (Admin Only) */}
                {isAdmin && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setShowCreateModal(true)}
                    className="bg-green-600 hover:bg-green-700 border-green-600"
                  >
                    <svg className="w-4 h-4 mr-1 rtl:ml-1 rtl:mr-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Create Event
                  </Button>
                )}
              </div>

              {/* Navigation */}
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onPrev}
                  title="Previous"
                >
                  <svg className="w-5 h-5 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </Button>
                
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleToday}
                >
                  {t('view.today')}
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onNext}
                  title="Next"
                >
                  <svg className="w-5 h-5 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
              <span>
                {t('stats.totalEvents')}: <strong>{filteredEvents.length}</strong>
                {filteredEvents.length !== events.length && (
                  <span className="text-gray-400"> ({events.length} {t('stats.total')})</span>
                )}
              </span>
              <span>•</span>
              <span>{t('stats.academicYear')}: <strong>{getCurrentAcademicYear()}</strong></span>
              {searchQuery && (
                <>
                  <span>•</span>
                  <span>
                    {t('search.searching')}: <strong>"{searchQuery}"</strong>
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Main Calendar Area */}
            <div className="xl:col-span-3 space-y-6">
              <div className="bg-white rounded-lg shadow p-4 sm:p-6">
                {renderCalendar()}
              </div>
            </div>

            {/* Sidebar Widgets */}
            <div className="xl:col-span-1 space-y-6">
              {/* What's Next Widget */}
              <WhatsNext limit={5} filters={filters} />

              {/* Legend */}
              <Legend sticky={false} />

              {/* Filters */}
              <Filters
                selectedStages={filters.stages}
                selectedCategories={filters.categories}
                onStageToggle={async (stage) => {
                  const { toggleStage } = useFilters();
                  await toggleStage(stage);
                  loadEvents();
                }}
                onCategoryToggle={async (category) => {
                  const { toggleCategory } = useFilters();
                  await toggleCategory(category);
                  loadEvents();
                }}
                onClearFilters={async () => {
                  const { clearFilters } = useFilters();
                  await clearFilters();
                  loadEvents();
                }}
              />
            </div>
          </div>
        </main>
      </div>

      <BottomNav />

      {/* Create Event Modal */}
      <CreateEventModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onEventCreated={handleCreateEvent}
      />
    </div>
  );
};

export default Dashboard;
