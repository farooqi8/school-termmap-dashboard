import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Badge, Card, Modal, Loading } from '../components/common';
import { CreateEventModal } from '../components/events';
import { useAuth, useLanguage } from '../hooks';
import eventService from '../services/eventService';
import { formatDateLong, formatTimestamp } from '../utils/dateUtils';
import { categories } from '../data/mockData';

/**
 * EventDetailsPage Component
 * View and edit event details with notes and change history
 */
const EventDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { t } = useLanguage();
  const isAdmin = user?.role === 'admin';

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    loadEvent();
  }, [id]);

  const loadEvent = async () => {
    setLoading(true);
    const data = await eventService.getEventById(id);
    if (data) {
      setEvent(data);
      setNotes(data.notes || '');
    }
    setLoading(false);
  };

  const handleSaveNotes = async () => {
    if (notes === event.notes) return;

    setSaving(true);
    const result = await eventService.updateEvent(
      id, 
      { notes }, 
      'Updated event notes'
    );

    if (result.success) {
      setEvent(result.event);
      alert('Notes saved successfully!');
    } else {
      alert('Failed to save notes');
    }
    setSaving(false);
  };

  const handleDelete = async () => {
    setDeleting(true);
    const result = await eventService.deleteEvent(id);
    
    if (result.success) {
      navigate('/', { replace: true });
    } else {
      alert('Failed to delete event');
      setDeleting(false);
    }
  };

  const handleEditEvent = async (eventData) => {
    const result = await eventService.updateEvent(id, eventData, 'Event edited');
    if (result.success) {
      await loadEvent();
      setShowEditModal(false);
      alert('Event updated successfully!');
    } else {
      throw new Error(result.error || 'Failed to update event');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loading size="lg" text={t('common.loadingEvent')} />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('event.notFound')}</h2>
          <p className="text-gray-600 mb-4">{t('event.notFoundDesc')}</p>
          <Button onClick={() => navigate('/')}>{t('common.backToDashboard')}</Button>
        </div>
      </div>
    );
  }

  const category = categories.find(c => c.id === event.category);
  const hasConflicts = event.conflicts && event.conflicts.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(-1)}
          className="mb-4"
        >
          <svg className="w-4 h-4 mr-2 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {t('common.back')}
        </Button>

        {/* Event Header */}
        <Card padding="lg" className="mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">{category?.icon}</span>
                <h1 className="text-3xl font-bold text-gray-900">{event.title}</h1>
              </div>
              
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Badge variant={category?.color} size="lg">{category?.label}</Badge>
                <Badge variant="default" size="lg">{event.stage.toUpperCase()}</Badge>
                {hasConflicts && (
                  <Badge variant="conflict" size="lg">
                    ⚠️ {event.conflicts.length} Conflict{event.conflicts.length > 1 ? 's' : ''}
                  </Badge>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              {isAdmin && (
                <>
                  <Button
                    variant="primary"
                    onClick={() => setShowEditModal(true)}
                  >
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => setShowDeleteModal(true)}
                  >
                    {t('event.delete')}
                  </Button>
                </>
              )}
              {!isAdmin && (
                <Badge variant="default" size="lg">
                  👁️ {t('permission.viewOnly')}
                </Badge>
              )}
            </div>
          </div>

          {/* Event Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="flex items-center space-x-3">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div>
                <p className="text-sm text-gray-600">{t('common.date')}</p>
                <p className="font-semibold">{formatDateLong(event.date)}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-sm text-gray-600">{t('common.time')}</p>
                <p className="font-semibold">
                  {event.isAllDay ? 'All Day' : `${event.startTime} - ${event.endTime}`}
                </p>
              </div>
            </div>
          </div>

          {/* Last Updated */}
          <div className="text-sm text-gray-500 pt-4 border-t">
            {t('event.lastUpdated')}: {formatTimestamp(event.lastUpdated)}
          </div>
        </Card>

        {/* Conflicts Alert */}
        {hasConflicts && (
          <Card padding="md" className="mb-6 border-l-4 border-red-500 bg-red-50">
            <h3 className="font-semibold text-red-900 mb-2 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Time Conflicts Detected
            </h3>
            <p className="text-sm text-red-800 mb-3">
              This event overlaps with the following event(s):
            </p>
            <div className="space-y-2">
              {event.conflicts.map(conflict => (
                <div key={conflict.id} className="bg-white p-3 rounded border border-red-200">
                  <p className="font-medium text-gray-900">{conflict.title}</p>
                  <p className="text-sm text-gray-600">
                    {conflict.startTime} - {conflict.endTime} • {formatDateLong(conflict.date)}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Notes Section */}
        <Card padding="lg" className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{t('event.notes')}</h2>
          {!isAdmin && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
              <p className="text-sm text-blue-800">
                👁️ {t('permission.viewOnly')}
              </p>
            </div>
          )}
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t('event.addNotes')}
            rows={6}
            disabled={!isAdmin}
            className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none ${
              !isAdmin ? 'bg-gray-50 cursor-not-allowed' : ''
            }`}
          />
          {isAdmin && (
            <div className="mt-4 flex justify-end">
              <Button
                onClick={handleSaveNotes}
                disabled={saving || notes === event.notes}
                variant="primary"
              >
                {saving ? t('event.saving') : t('event.saveNotes')}
              </Button>
            </div>
          )}
        </Card>

        {/* Change History */}
        <Card padding="lg">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{t('event.changeHistory')}</h2>
          {event.changeLog && event.changeLog.length > 0 ? (
            <div className="space-y-3">
              {[...event.changeLog].reverse().map((change, index) => (
                <div key={index} className="flex items-start space-x-3 rtl:space-x-reverse pb-3 border-b border-gray-200 last:border-0">
                  <div className="flex-shrink-0 w-2 h-2 mt-2 bg-primary rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{change.note}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {formatTimestamp(change.timestamp)} • {t('common.by')} {change.changedBy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-4">{t('event.noHistory')}</p>
          )}
        </Card>
      </div>

      {/* Edit Event Modal */}
      <CreateEventModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        onEventCreated={handleEditEvent}
        editMode={true}
        existingEvent={event}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title={t('event.delete')}
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
              {t('common.cancel')}
            </Button>
            <Button variant="danger" onClick={handleDelete} disabled={deleting}>
              {deleting ? t('event.deleting') : t('event.delete')}
            </Button>
          </>
        }
      >
        <p className="text-gray-700">
          {t('event.deleteConfirm')} "<strong>{event.title}</strong>"? {t('event.deleteWarning')}
        </p>
      </Modal>
    </div>
  );
};

export default EventDetailsPage;
