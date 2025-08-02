import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { calendarAPI } from '../../services/api';
import { Calendar as CalendarIcon, Plus, Clock, MapPin, User } from 'lucide-react';

const Calendar = () => {
  const { isAdmin, isFaculty } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    eventDate: '',
    eventType: 'other'
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const eventTypes = [
    { value: 'exam', label: 'Exam', color: '#dc3545' },
    { value: 'holiday', label: 'Holiday', color: '#28a745' },
    { value: 'event', label: 'Event', color: '#007bff' },
    { value: 'deadline', label: 'Deadline', color: '#ffc107' },
    { value: 'other', label: 'Other', color: '#6c757d' }
  ];

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  useEffect(() => {
    fetchEvents();
  }, [selectedMonth, selectedYear]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await calendarAPI.getEvents({
        month: selectedMonth,
        year: selectedYear
      });
      setEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
      setError('Failed to fetch calendar events');
    } finally {
      setLoading(false);
    }
  };

  const handleAddEvent = async (e) => {
    e.preventDefault();
    
    try {
      await calendarAPI.addEvent(newEvent);
      setSuccess('Event added successfully!');
      setNewEvent({
        title: '',
        description: '',
        eventDate: '',
        eventType: 'other'
      });
      setShowAddForm(false);
      fetchEvents();
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Failed to add event');
      console.error('Error adding event:', error);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getEventTypeStyle = (eventType) => {
    const type = eventTypes.find(t => t.value === eventType);
    return {
      backgroundColor: type?.color || '#6c757d',
      color: 'white'
    };
  };

  const groupEventsByDate = (events) => {
    const grouped = {};
    events.forEach(event => {
      const date = new Date(event.event_date).toDateString();
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(event);
    });
    return grouped;
  };

  const groupedEvents = groupEventsByDate(events);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading calendar...</p>
      </div>
    );
  }

  return (
    <div className="calendar-page">
      <div className="page-header">
        <h1>Academic Calendar</h1>
        <p>Stay updated with important dates and events</p>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}

      {/* Calendar Controls */}
      <div className="calendar-controls">
        <div className="month-year-selector">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
            className="form-select"
          >
            {months.map((month, index) => (
              <option key={month} value={index + 1}>
                {month}
              </option>
            ))}
          </select>
          
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(parseInt(e.target.value))}
            className="form-select"
          >
            {[2024, 2025, 2026].map(year => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {(isAdmin || isFaculty) && (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn btn-primary"
          >
            <Plus size={20} />
            Add Event
          </button>
        )}
      </div>

      {/* Add Event Form */}
      {showAddForm && (isAdmin || isFaculty) && (
        <div className="add-event-form">
          <div className="card">
            <div className="card-header">
              <h3>Add New Event</h3>
            </div>
            <form onSubmit={handleAddEvent}>
              <div className="form-group">
                <label className="form-label">Event Title</label>
                <input
                  type="text"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  className="form-input"
                  placeholder="Enter event title"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                  className="form-textarea"
                  placeholder="Event description"
                  rows="3"
                />
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="form-group">
                    <label className="form-label">Event Date</label>
                    <input
                      type="date"
                      value={newEvent.eventDate}
                      onChange={(e) => setNewEvent({...newEvent, eventDate: e.target.value})}
                      className="form-input"
                      required
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="form-group">
                    <label className="form-label">Event Type</label>
                    <select
                      value={newEvent.eventType}
                      onChange={(e) => setNewEvent({...newEvent, eventType: e.target.value})}
                      className="form-select"
                    >
                      {eventTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Add Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Events List */}
      <div className="events-section">
        <h2>
          {months[selectedMonth - 1]} {selectedYear} Events
        </h2>

        {Object.keys(groupedEvents).length === 0 ? (
          <div className="no-events">
            <CalendarIcon size={64} />
            <h3>No events this month</h3>
            <p>Check back later for updates</p>
          </div>
        ) : (
          <div className="events-timeline">
            {Object.entries(groupedEvents)
              .sort(([a], [b]) => new Date(a) - new Date(b))
              .map(([date, dayEvents]) => (
                <div key={date} className="timeline-day">
                  <div className="timeline-date">
                    <h3>{formatDate(date)}</h3>
                  </div>
                  <div className="timeline-events">
                    {dayEvents.map(event => (
                      <div key={event.id} className="event-card">
                        <div 
                          className="event-type-indicator"
                          style={getEventTypeStyle(event.event_type)}
                        >
                          {eventTypes.find(t => t.value === event.event_type)?.label}
                        </div>
                        <div className="event-content">
                          <h4>{event.title}</h4>
                          {event.description && (
                            <p className="event-description">{event.description}</p>
                          )}
                          <div className="event-meta">
                            <Clock size={16} />
                            <span>{new Date(event.event_date).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Calendar;