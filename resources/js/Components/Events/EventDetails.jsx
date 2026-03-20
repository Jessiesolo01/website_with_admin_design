import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './EventDetails.css';
import defaultEventImage from '../../assets/training.jpg';
import { getEventImageUrl } from '../Utility/ImageUtils';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEventDetails();
  }, [id]);

  const fetchEventDetails = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/event/${id}`);
      
      if (!response.ok) {
        throw new Error('Event not found');
      }
      
      const eventData = await response.json();
      setEvent(eventData);
    } catch (error) {
      setError(error.message);
      console.error('Error fetching event details:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Date not set';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return 'Invalid date';
    }
  };

  const formatCurrency = (amount) => {
    if (!amount || amount === 0) return 'Free';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const isEventUpcomingOrCurrent = () => {
    if (!event?.end_date) return true;
    const now = new Date();
    const endDate = new Date(event.end_date);
    return endDate >= now;
  };

  // // NEW: Environment-aware image URL function
  // const getEventImage = (event) => {
  //   if (!event || !event.featured_image) {
  //     return defaultEventImage;
  //   }
    
  //   const isLocal = window.location.hostname === 'localhost' || 
  //                   window.location.hostname === '127.0.0.1';
    
  //   // Extract just the filename (remove any paths)
  //   const filename = event.featured_image.split('/').pop();
    
  //   if (isLocal) {
  //     // Local development - files are in storage/app/public/events/
  //     return `/storage/events/${filename}`;
  //   } else {
  //     // Production - files are directly in event_creation_images folder
  //     return `https://www.dolamichest.com/event_creation_images/${filename}`;
  //   }
  // };

  if (loading) {
    return (
      <div className="event-details-container">
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>Loading event details...</p>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="event-details-container">
        <div className="error-state">
          <h2>Event Not Found</h2>
          <p>{error || 'The event you are looking for does not exist.'}</p>
          <button onClick={() => navigate('/events/list')} className="back-btn">
            ← Back to Events
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="event-details-container">
      <button onClick={() => navigate('/events/list')} className="back-btn">
        ← Back to All Events
      </button>

      <div className="event-header">
        <div className="event-image">
          <img 
            // src={getEventImage(event)}  // UPDATED: Using the new function
              src={getEventImageUrl(event, defaultEventImage)} 
            alt={event.title}
            onError={(e) => {
              console.log('Image failed to load:', e.target.src);
              e.target.onerror = null;
              e.target.src = defaultEventImage;
            }}
          />
          {!isEventUpcomingOrCurrent() && (
            <div className="event-badge past-event">
              Past Event
            </div>
          )}
        </div>
        
        <div className="event-info">
          <h1>{event.title}</h1>
          
          <div className="event-meta-grid">
            <div className="meta-item">
              <div className="meta-label">Date & Time</div>
              <div className="meta-value">
                {formatDate(event.start_date)}
                {event.end_date && event.end_date !== event.start_date && (
                  <span> to {formatDate(event.end_date)}</span>
                )}
              </div>
            </div>
            
            <div className="meta-item">
              <div className="meta-label">Location</div>
              <div className="meta-value">{event.location || 'Location to be announced'}</div>
            </div>
            
            <div className="meta-item">
              <div className="meta-label">Price</div>
              <div className={`meta-value price ${event.event_fee ? 'paid' : 'free'}`}>
                {formatCurrency(event.event_fee)}
              </div>
            </div>
            
            {event.available_slots && (
              <div className="meta-item">
                <div className="meta-label">Available Slots</div>
                <div className="meta-value">{event.available_slots}</div>
              </div>
            )}
            
            {!isEventUpcomingOrCurrent() && (
              <div className="meta-item">
                <div className="meta-label">Status</div>
                <div className="meta-value status-past">This event has ended</div>
              </div>
            )}
          </div>
          
          {isEventUpcomingOrCurrent() ? (
            <button className="register-btn">
              Register Now
            </button>
          ) : (
            <button className="register-btn ended" disabled>
              Event Ended
            </button>
          )}
        </div>
      </div>

      <div className="event-content">
        {event.short_description && (
          <div className="content-section">
            <h2>About This Event</h2>
            <p className="short-description">{event.short_description}</p>
          </div>
        )}
        
        {event.description && (
          <div className="content-section">
            <h2>Description</h2>
            <div className="description-content">
              {event.description.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph || <br />}</p>
              ))}
            </div>
          </div>
        )}
        
        {event.details && (
          <div className="content-section">
            <h2>Event Details</h2>
            <div className="details-content">
              {event.details.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph || <br />}</p>
              ))}
            </div>
          </div>
        )}
        
        {!event.short_description && !event.description && !event.details && (
          <div className="content-section">
            <h2>About This Event</h2>
            <p className="short-description">More details about this event will be announced soon.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventDetails;