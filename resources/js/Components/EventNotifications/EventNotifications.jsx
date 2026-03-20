import React, { useState, useEffect } from 'react';
import './EventNotifications.css';
import { useNavigate } from 'react-router-dom';

const EventNotifications = () => {
  const [events, setEvents] = useState([]);
  const [showNotification, setShowNotification] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch('/api/events/upcoming');
        
        if (!response.ok) {
          setShowNotification(false);
          return;
        }
        
        const eventsData = await response.json();
        setEvents(eventsData);
        
        // Only show if we have events
        setShowNotification(eventsData && eventsData.length > 0);
      } catch (err) {
        console.error('Error fetching events:', err);
        setShowNotification(false);
      }
    };

    fetchEvents();
  }, []);

  // If no events, don't render ANYTHING
  if (!showNotification) {
    return null;
  }

  const formatEventDisplay = (event) => {
    const startDate = new Date(event.start_date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
    
    if (event.start_date === event.end_date) {
      return `${event.title} - ${startDate}`;
    }
    
    const endDate = new Date(event.end_date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
    
    return `${event.title} - ${startDate} to ${endDate}`;
  };

  const handleEventClick = (eventId) => {
    navigate(`/event/${eventId}`);
  };

  // Duplicate events for seamless looping
  const duplicatedEvents = [...events, ...events];

  return (
    <div className="events-ticker-container">
      <div className="ticker-label">
        UPCOMING EVENTS
      </div>
      <div className="ticker-content">
        {duplicatedEvents.map((event, index) => (
          <div 
            key={`${event.id}-${index}`} 
            className="ticker-item"
            onClick={() => handleEventClick(event.id)}
            style={{ cursor: 'pointer' }}
          >
            <span className="event-text">{formatEventDisplay(event)}</span>
            <span className="event-separator">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventNotifications;