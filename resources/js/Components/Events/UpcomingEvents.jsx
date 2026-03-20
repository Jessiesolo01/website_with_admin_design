import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import './AllEvents.css';
import defaultEventImage from '../../assets/training.jpg';

const UpcomingEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const currentPage = parseInt(searchParams.get('page')) || 1;
  const searchTerm = searchParams.get('search') || '';
  
  // For upcoming events, we only need search functionality, not filter
  const filter = 'upcoming'; // Always show upcoming

  useEffect(() => {
    fetchEvents();
  }, [currentPage, searchTerm]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      
      // Fetch upcoming events from the API
      const response = await fetch('/api/events/upcoming');
      if (!response.ok) {
        throw new Error('Failed to fetch events');
      }
      
      let allEvents = await response.json();
      
      // Apply client-side search
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        allEvents = allEvents.filter(event => 
          (event.title && event.title.toLowerCase().includes(term)) ||
          (event.description && event.description.toLowerCase().includes(term)) ||
          (event.short_description && event.short_description.toLowerCase().includes(term)) ||
          (event.location && event.location.toLowerCase().includes(term))
        );
      }
      
      // Sort events by start date (soonest first)
      allEvents.sort((a, b) => {
        const dateA = a.start_date ? new Date(a.start_date) : new Date(0);
        const dateB = b.start_date ? new Date(b.start_date) : new Date(0);
        return dateA - dateB;
      });
      
      // Client-side pagination
      const itemsPerPage = 9;
      const startIndex = (currentPage - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const paginatedEvents = allEvents.slice(startIndex, endIndex);
      
      setEvents(paginatedEvents);
      setTotalPages(Math.ceil(allEvents.length / itemsPerPage));
    } catch (error) {
      console.error('Error fetching events:', error);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    setSearchParams(prev => {
      prev.set('page', page);
      return prev;
    });
    window.scrollTo(0, 0);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const search = formData.get('search');
    setSearchParams(prev => {
      prev.set('search', search);
      prev.set('page', 1);
      return prev;
    });
  };

  const handleEventClick = (eventId) => {
    navigate(`/events/${eventId}`);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Date not set';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch (e) {
      return 'Invalid date';
    }
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return '';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return '';
    }
  };

  // Check if event is currently ongoing
  const isEventOngoing = (event) => {
    if (!event.start_date || !event.end_date) return false;
    const now = new Date();
    const startDate = new Date(event.start_date);
    const endDate = new Date(event.end_date);
    return now >= startDate && now <= endDate;
  };

  // Check if event is upcoming (not started yet)
  const isEventUpcoming = (event) => {
    if (!event.start_date) return false;
    const now = new Date();
    const startDate = new Date(event.start_date);
    return now < startDate;
  };

  // Get event status badge
  const getEventStatus = (event) => {
    if (isEventOngoing(event)) return 'ongoing';
    if (isEventUpcoming(event)) return 'upcoming';
    return 'date-not-set';
  };

  // Calculate days until event
  const getDaysUntilEvent = (event) => {
    if (!event.start_date) return null;
    const now = new Date();
    const startDate = new Date(event.start_date);
    const diffTime = startDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (loading) {
    return (
      <div className="all-events-container">
        <div className="loading-events">
          <div className="loading-spinner"></div>
          <p>Loading upcoming events...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="all-events-container">
      <div className="events-header">
        <h1>Upcoming Events</h1>
        <p>Browse through our upcoming and ongoing events</p>
      </div>

      {/* Search Section Only - No filter for upcoming events */}
      <div className="events-controls">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            name="search"
            placeholder="Search upcoming events..."
            defaultValue={searchTerm}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            🔍
          </button>
          {searchTerm && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => {
                setSearchParams(prev => {
                  prev.delete('search');
                  prev.set('page', 1);
                  return prev;
                });
              }}
            >
              Clear
            </button>
          )}
        </form>
      </div>

      {/* Events Grid */}
      <div className="events-grid">
        {events.length === 0 ? (
          <div className="no-events">
            <p>{searchTerm ? 'No upcoming events found matching your search.' : 'No upcoming events found.'}</p>
            <p>Check back soon for new events!</p>
          </div>
        ) : (
          events.map((event) => {
            const status = getEventStatus(event);
            const daysUntil = getDaysUntilEvent(event);
            
            return (
              <div 
                key={event.id} 
                className="event-card"
                onClick={() => handleEventClick(event.id)}
              >
                <div className="event-image">
                  <img 
                    src={event.featured_image ? `/storage/${event.featured_image}` : defaultEventImage}
                    alt={event.title}
                  />
                  
                  {/* Status badge */}
                  {status === 'ongoing' && (
                    <div className="event-badge ongoing-event">
                      ⚡ Ongoing
                    </div>
                  )}
                  
                  {status === 'upcoming' && daysUntil !== null && daysUntil <= 7 && (
                    <div className="event-badge soon-event">
                      🔥 {daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`}
                    </div>
                  )}
                </div>
                
                <div className="event-content">
                  <h3 className="event-title">{event.title || 'Untitled Event'}</h3>
                  
                  {/* Event dates */}
                  <div className="event-dates">
                    {event.start_date && (
                      <div className="date-info">
                        <span className="date-label">Starts:</span>
                        <span className="date-value">{formatDateTime(event.start_date)}</span>
                      </div>
                    )}
                    {event.end_date && (
                      <div className="date-info">
                        <span className="date-label">Ends:</span>
                        <span className="date-value">{formatDateTime(event.end_date)}</span>
                      </div>
                    )}
                  </div>
                  
                  <p className="event-short-desc">
                    {event.short_description?.substring(0, 120) || 
                     event.description?.substring(0, 120) || 
                     'No description available.'}
                    {(event.short_description?.length > 120 || event.description?.length > 120) && '...'}
                  </p>
                  
                  <div className="event-meta">
                    <div className="meta-item">
                      <span className="meta-icon">📍</span>
                      <span className="meta-text">{event.location || 'Location TBA'}</span>
                    </div>
                    
                    {event.event_fee && event.event_fee > 0 && (
                      <div className="meta-item">
                        <span className="meta-icon">💰</span>
                        <span className="meta-text">${event.event_fee}</span>
                      </div>
                    )}
                    
                    {!event.event_fee || event.event_fee === 0 && (
                      <div className="meta-item">
                        <span className="meta-icon">🎫</span>
                        <span className="meta-text free-badge">Free</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button 
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let pageNum;
            if (totalPages <= 5) {
              pageNum = i + 1;
            } else if (currentPage <= 3) {
              pageNum = i + 1;
            } else if (currentPage >= totalPages - 2) {
              pageNum = totalPages - 4 + i;
            } else {
              pageNum = currentPage - 2 + i;
            }
            
            return (
              <button
                key={pageNum}
                className={`pagination-btn ${currentPage === pageNum ? 'active' : ''}`}
                onClick={() => handlePageChange(pageNum)}
              >
                {pageNum}
              </button>
            );
          })}
          
          <button 
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default UpcomingEvents;