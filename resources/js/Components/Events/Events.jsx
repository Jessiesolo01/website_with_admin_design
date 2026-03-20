import React, { useState, useEffect, useRef } from 'react';
import './Events.css';
import defaultEventImage from '../../assets/training.jpg';
import { useNavigate } from 'react-router-dom';
import next_icon from '../../assets/next-icon.png';
import back_icon from '../../assets/back-icon.png';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    fetchEvents();
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  const checkMobile = () => {
    setIsMobile(window.innerWidth <= 768);
  };

  const fetchEvents = async () => {
    try {
      const response = await fetch('/api/events');
      if (!response.ok) {
        throw new Error('Failed to fetch events');
      }
      const eventsData = await response.json();
      
      const sortedEvents = eventsData.sort((a, b) => {
        const dateA = new Date(a.start_date);
        const dateB = new Date(b.start_date);
        return dateB - dateA;
      });
      
      const latestEvents = sortedEvents.slice(0, 10); 
      setEvents(latestEvents);
    } catch (error) {
      console.error('Error fetching events:', error);
      setEvents([]);
    } finally {
      setLoading(false);
    }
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

  const getEventImage = (event) => {
    if (!event.featured_image) {
        return defaultEventImage;
    }
    
    const isLocal = window.location.hostname === 'localhost' || 
                    window.location.hostname === '127.0.0.1';
    
    const filename = event.featured_image.split('/').pop();
    
    if (isLocal) {
        return `/storage/events/${filename}`;
    } else {
        return `https://www.dolamichest.com/event_creation_images/${filename}`;
    }
  };

  const viewAllEvents = () => {
    navigate('/events/list');
  };

  const viewEventDetails = (eventId) => {
    navigate(`/event/${eventId}`);
  };

  const slideForward = () => {
    if (isMobile) return;
    const totalSlides = Math.ceil(eventsToShow.length / 2);
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const slideBackward = () => {
    if (isMobile) return;
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const calculateSliderTransform = () => {
    return `translateX(-${currentSlide * 50}%)`;
  };

  if (loading) {
    return (
      <div className='events' id="events">
        <div className="loading-events">
          <div className="loading-spinner"></div>
          <p>Loading events...</p>
        </div>
      </div>
    );
  }

  const eventsToShow = isMobile ? events.slice(0, 5) : events;
  const totalSlides = Math.ceil(eventsToShow.length / 2);
  const showArrows = !isMobile && eventsToShow.length > 2;

  return (
    <div className='events' id="events">
      <div className="events-header">
        <h2>Upcoming Events</h2>
        {!isMobile && eventsToShow.length > 0 && (
          <div className="slider-controls">
            <span className="slide-counter">
              {currentSlide + 1} / {totalSlides}
            </span>
          </div>
        )}
      </div>
      
      {eventsToShow.length === 0 ? (
        <div className="no-events">
          <p>No upcoming events at the moment.</p>
          <p>Check back later for new events!</p>
        </div>
      ) : isMobile ? (
        /* MOBILE: Stacked Cards */
        <div className="mobile-events-grid">
          {eventsToShow.map((event) => (
            <div 
              key={event.id} 
              className="event-card mobile-card"
              onClick={() => viewEventDetails(event.id)}
            >
              <div className="event-image">
                <img 
                  src={getEventImage(event)}
                  alt={event.title}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = defaultEventImage;
                  }}
                />
              </div>
              
              <div className="event-content">
                <h3 className="event-title">{event.title || 'Untitled Event'}</h3>
                
                <div className="event-meta">
                  <div className="meta-item">
                    <span className="meta-icon">📅</span>
                    <span className="meta-text">
                      {formatDate(event.start_date)}
                    </span>
                  </div>
                  
                  <div className="meta-item">
                    <span className="meta-icon">📍</span>
                    <span className="meta-text">
                      {event.location?.split(',')[0] || 'Location TBA'}
                    </span>
                  </div>
                </div>
                
                <div className="event-footer">
                  <button 
                    className="event-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      viewEventDetails(event.id);
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* DESKTOP: Slider with Fixed Arrows */
        <div className="events-slider-wrapper">
          {showArrows && (
            <>
              <button 
                className={`slider-arrow left-arrow ${currentSlide === 0 ? 'disabled' : ''}`}
                onClick={slideBackward}
                disabled={currentSlide === 0}
                aria-label="Previous events"
              >
                <img src={back_icon} alt="Previous" />
              </button>
              
              <button 
                className={`slider-arrow right-arrow ${currentSlide === totalSlides - 1 ? 'disabled' : ''}`}
                onClick={slideForward}
                disabled={currentSlide === totalSlides - 1}
                aria-label="Next events"
              >
                <img src={next_icon} alt="Next" />
              </button>
            </>
          )}

          <div className="events-slider-container">
            <div 
              className="events-slider" 
              ref={sliderRef}
              style={{
                transform: calculateSliderTransform()
              }}
            >
              {(() => {
                const slides = [];
                for (let i = 0; i < eventsToShow.length; i += 2) {
                  const slideEvents = eventsToShow.slice(i, i + 2);
                  slides.push(
                    <div key={i} className="slider-page">
                      {slideEvents.map((event) => (
                        <div 
                          key={event.id} 
                          className="event-card"
                          onClick={() => viewEventDetails(event.id)}
                        >
                          <div className="event-image">
                            <img 
                              src={getEventImage(event)}
                              alt={event.title}
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = defaultEventImage;
                              }}
                            />
                          </div>
                          
                          <div className="event-content">
                            <h3 className="event-title">{event.title || 'Untitled Event'}</h3>
                            
                            <div className="event-meta">
                              <div className="meta-item">
                                <span className="meta-icon">📅</span>
                                <span className="meta-text">
                                  {formatDate(event.start_date)}
                                </span>
                              </div>
                              
                              <div className="meta-item">
                                <span className="meta-icon">📍</span>
                                <span className="meta-text">
                                  {event.location?.split(',')[0] || 'Location TBA'}
                                </span>
                              </div>
                            </div>
                            
                            <div className="event-footer">
                              <button 
                                className="event-btn"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  viewEventDetails(event.id);
                                }}
                              >
                                View Details
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                }
                return slides;
              })()}
            </div>
          </div>
          
          {/* Slide indicators */}
          {totalSlides > 1 && (
            <div className="slide-indicators">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  className={`slide-dot ${currentSlide === index ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="view-all-container">
        <button className="view-all-btn" onClick={viewAllEvents}>
          View All Events
        </button>
      </div>
    </div>
  );
};

export default Events;