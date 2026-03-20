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
  const [canSlideForward, setCanSlideForward] = useState(false);
  const [canSlideBackward, setCanSlideBackward] = useState(false);
  const sliderRef = useRef();
  const navigate = useNavigate();
  
  // Track slide position
  const [tx, setTx] = useState(0);

  useEffect(() => {
    fetchEvents();
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  useEffect(() => {
    // Update slide permissions when events or tx changes
    updateSlidePermissions();
  }, [events, tx, isMobile]);

  const checkMobile = () => {
    setIsMobile(window.innerWidth <= 600);
  };

  const updateSlidePermissions = () => {
    if (isMobile) {
      // Mobile: No sliding, so always false
      setCanSlideForward(false);
      setCanSlideBackward(false);
    } else {
      // Desktop: 2 cards per slide
      const totalPairs = Math.ceil(events.length / 2);
      const maxSlides = totalPairs - 1;
      const maxTx = -(maxSlides * 50);
      setCanSlideForward(tx > maxTx);
      setCanSlideBackward(tx < 0);
    }
  };

  const fetchEvents = async () => {
    try {
      const response = await fetch('/api/events');
      if (!response.ok) {
        throw new Error('Failed to fetch events');
      }
      const eventsData = await response.json();
      
      // Sort events by start_date in descending order (most recent first)
      const sortedEvents = eventsData.sort((a, b) => {
        const dateA = new Date(a.start_date);
        const dateB = new Date(b.start_date);
        return dateB - dateA; // Descending order
      });
      
      // Get latest 10 events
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

  // const getEventImage = (event) => {
  //   if (!event.featured_image) {
  //     return defaultEventImage;
  //   }
  //   // return `/storage/${event.featured_image}`;
  //       // Check if we're in development or production
  //   const isLocal = window.location.hostname === 'localhost' || 
  //                   window.location.hostname === '127.0.0.1';
    
  //   // if (isLocal) {
  //       // Local development
  //       if (event.featured_image.includes('/')) {
  //           return `/storage/${event.featured_image}`;
  //       }
  //       return `/storage/events/${event.featured_image}`;
  //   // } else {
  //   //     // Production (cPanel)
  //   //     if (event.featured_image.includes('/')) {
  //   //         return `https://www.dolamichest.com/event_creation_images/${event.featured_image.split('/').pop()}`;
  //   //     }
  //   //     return `https://www.dolamichest.com/event_creation_images/${event.featured_image}`;
  //   // }

  // };


  const getEventImage = (event) => {
    if (!event.featured_image) {
        return defaultEventImage;
    }
    
    const isLocal = window.location.hostname === 'localhost' || 
                    window.location.hostname === '127.0.0.1';
    
    // Extract just the filename (remove any paths)
    const filename = event.featured_image.split('/').pop();
    
    if (isLocal) {
        // Local: files are in storage/app/public/events/
        return `/storage/events/${filename}`;
    } else {
        // Production: files are directly in event_creation_images folder
        return `https://www.dolamichest.com/event_creation_images/${filename}`;
    }
};
  const viewAllEvents = () => {
    navigate('/events/list');
  };

  const viewEventDetails = (eventId) => {
    navigate(`/event/${eventId}`);
  };

  // Slide logic - only for desktop
  const slideForward = () => {
    if (!canSlideForward || isMobile) return;
    
    // Desktop: slide by 25% (half slide, 1 card)
    setTx(prev => prev - 25);
  };

  const slideBackward = () => {
    if (!canSlideBackward || isMobile) return;
    
    setTx(prev => prev + 25);
  };

  // Calculate slider width based on screen size
  const calculateSliderWidth = () => {
    if (events.length === 0) return '100%';
    
    if (isMobile) {
      // Mobile: Not a slider, so 100%
      return '100%';
    } else {
      // Desktop: 2 events per slide
      const totalPairs = Math.ceil(events.length / 2);
      return `${totalPairs * 100}%`;
    }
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

  // Calculate if we should show arrows (desktop only)
  const showArrows = () => {
    if (isMobile) return false; // No arrows on mobile
    
    if (events.length === 0) return false;
    
    const totalPairs = Math.ceil(events.length / 2);
    return totalPairs > 1; // Show arrows if more than 1 pair
  };

  return (
    <div className='events' id="events">
      {/* Show arrows only on desktop when needed */}
      {showArrows() && (
        <>
          <img 
            src={next_icon} 
            alt="Next" 
            className={`next-btn ${!canSlideForward ? 'disabled' : ''}`} 
            onClick={slideForward}
          />
          <img 
            src={back_icon} 
            alt="Back" 
            className={`back-btn ${!canSlideBackward ? 'disabled' : ''}`} 
            onClick={slideBackward}
            style={{ 
              background: `#c90f0f`, position: `absolute`,top: `50%`, right: `0`, transform: `translateY(-50%)`, padding: `15px`, width: `50px`, height: `50px`, border_radius: `50%`, cursor: `pointer`, border: `none`,
              display: `flex`, align_items: `center`, justify_content: `center`, z_index: `10`, transition: `all 0.3s ease`
            }}
          />
        </>
      )}
      
      {events.length === 0 ? (
        <div className="no-events">
          <p>No upcoming events at the moment.</p>
          <p>Check back later for new events!</p>
        </div>
      ) : isMobile ? (
        /* MOBILE: Stacked Cards */
        <div className="mobile-events-grid">
          {events.map((event) => (
            <div 
              key={event.id} 
              className="event-card mobile-card"
              onClick={() => viewEventDetails(event.id)}
            >
              <div className="event-image">
                <img 
                  src={getEventImage(event)}
                  alt={event.title}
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
        /* DESKTOP: Slider */
        <div className="events-slider">
          <ul 
            ref={sliderRef}
            style={{ 
              width: calculateSliderWidth(),
              transform: `translateX(${tx}%)`
            }}
          >
            {/* Desktop: 2 events per slide */}
            {(() => {
              const slides = [];
              for (let i = 0; i < events.length; i += 2) {
                const slideEvents = events.slice(i, i + 2);
                slides.push(
                  <li key={i} className="slide-item">
                    <div className="events-slide">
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
                  </li>
                );
              }
              return slides;
            })()}
          </ul>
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