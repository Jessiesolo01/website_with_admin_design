import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import './AllEvents.css';
import defaultEventImage from '../../assets/training.jpg';

const AllEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalEvents: 0,
    hasMorePages: false
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const currentPage = parseInt(searchParams.get('page')) || 1;
  const searchTerm = searchParams.get('search') || '';
  const filter = searchParams.get('filter') || 'all';

  useEffect(() => {
    fetchEvents();
  }, [currentPage, searchTerm, filter]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      
      // Build query parameters
      const queryParams = new URLSearchParams({
        page: currentPage,
        search: searchTerm,
        filter: filter,
        per_page: 9
      }).toString();
      
      console.log('Fetching from:', `/api/events/list?${queryParams}`);
      
      const response = await fetch(`/api/events/list?${queryParams}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('API Response:', data);
      
      setEvents(data.events || []);
      setPagination({
        currentPage: data.currentPage || 1,
        totalPages: data.totalPages || 1,
        totalEvents: data.totalEvents || 0,
        hasMorePages: data.hasMorePages || false
      });
    } catch (error) {
      console.error('Error fetching events:', error);
      setEvents([]);
      setPagination({
        currentPage: 1,
        totalPages: 1,
        totalEvents: 0,
        hasMorePages: false
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > pagination.totalPages) return;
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

  const handleFilterChange = (newFilter) => {
    setSearchParams(prev => {
      prev.set('filter', newFilter);
      prev.set('page', 1);
      return prev;
    });
  };

  const handleEventClick = (eventId) => {
    navigate(`/event/${eventId}`);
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

  const isEventUpcomingOrCurrent = (event) => {
    if (!event.end_date) return true;
    const now = new Date();
    const endDate = new Date(event.end_date);
    return endDate >= now;
  };

  // Generate pagination buttons
  const generatePaginationButtons = () => {
    const buttons = [];
    const totalPages = pagination.totalPages;
    const currentPage = pagination.currentPage;
    
    // Previous button
    buttons.push(
      <button
        key="prev"
        className="pagination-btn"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </button>
    );
    
    // Page numbers
    if (totalPages <= 5) {
      // Show all pages
      for (let i = 1; i <= totalPages; i++) {
        buttons.push(
          <button
            key={i}
            className={`pagination-btn ${currentPage === i ? 'active' : ''}`}
            onClick={() => handlePageChange(i)}
          >
            {i}
          </button>
        );
      }
    } else {
      // Show first page
      buttons.push(
        <button
          key={1}
          className={`pagination-btn ${currentPage === 1 ? 'active' : ''}`}
          onClick={() => handlePageChange(1)}
        >
          1
        </button>
      );
      
      // Show ellipsis if needed
      if (currentPage > 3) {
        buttons.push(<span key="left-ellipsis" className="pagination-ellipsis">...</span>);
      }
      
      // Show pages around current page
      for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
        if (i === 1 || i === totalPages) continue;
        buttons.push(
          <button
            key={i}
            className={`pagination-btn ${currentPage === i ? 'active' : ''}`}
            onClick={() => handlePageChange(i)}
          >
            {i}
          </button>
        );
      }
      
      // Show ellipsis if needed
      if (currentPage < totalPages - 2) {
        buttons.push(<span key="right-ellipsis" className="pagination-ellipsis">...</span>);
      }
      
      // Show last page
      buttons.push(
        <button
          key={totalPages}
          className={`pagination-btn ${currentPage === totalPages ? 'active' : ''}`}
          onClick={() => handlePageChange(totalPages)}
        >
          {totalPages}
        </button>
      );
    }
    
    // Next button
    buttons.push(
      <button
        key="next"
        className="pagination-btn"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    );
    
    return buttons;
  };

  if (loading) {
    return (
      <div className="all-events-container">
        <div className="loading-events">
          <div className="loading-spinner"></div>
          <p>Loading events...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="all-events-container">
      <div className="events-header">
        <h1>All Events</h1>
        <p>Browse through all our events</p>
      </div>

      {/* Search and Filter Section */}
      <div className="events-controls">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            name="search"
            placeholder="Search events..."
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

        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => handleFilterChange('all')}
          >
            All Events
          </button>
          <button 
            className={`filter-btn ${filter === 'upcoming' ? 'active' : ''}`}
            onClick={() => handleFilterChange('upcoming')}
          >
            Upcoming
          </button>
          <button 
            className={`filter-btn ${filter === 'past' ? 'active' : ''}`}
            onClick={() => handleFilterChange('past')}
          >
            Past Events
          </button>
        </div>
      </div>

      {/* Pagination Info */}
      {events.length > 0 && (
        <div className="pagination-info">
          <span>Showing {events.length} of {pagination.totalEvents} events</span>
        </div>
      )}

      {/* Events Grid */}
      <div className="events-grid">
        {events.length === 0 ? (
          <div className="no-events">
            <p>{searchTerm ? 'No events found matching your search.' : 'No events found.'}</p>
            <p>Try adjusting your search or filter.</p>
          </div>
        ) : (
          events.map((event) => (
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
                {!isEventUpcomingOrCurrent(event) && (
                  <div className="event-badge past-event">
                    Past Event
                  </div>
                )}
              </div>
              
              <div className="event-content">
                <h3 className="event-title">{event.title || 'Untitled Event'}</h3>
                <p className="event-short-desc">
                  {event.short_description?.substring(0, 120) || 
                   event.description?.substring(0, 120) || 
                   'No description available.'}
                  {(event.short_description?.length > 120 || event.description?.length > 120) && '...'}
                </p>
                
                <div className="event-meta">
                  <div className="meta-item">
                    <span className="meta-icon">📅</span>
                    <span className="meta-text">
                      {formatDate(event.start_date)}
                    </span>
                  </div>
                  
                  <div className="meta-item">
                    <span className="meta-icon">📍</span>
                    <span className="meta-text">{event.location || 'Location TBA'}</span>
                  </div>
                  
                  {event.event_fee && event.event_fee > 0 ? (
                    <div className="meta-item">
                      <span className="meta-icon">💰</span>
                      <span className="meta-text">${event.event_fee}</span>
                    </div>
                  ) : (
                    <div className="meta-item">
                      <span className="meta-icon">🎫</span>
                      <span className="meta-text free-badge">Free</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="pagination-controls">
          <div className="pagination">
            {generatePaginationButtons()}
          </div>
        </div>
      )}
    </div>
  );
};

export default AllEvents;