// import React, { useState, useEffect } from 'react';
// import './Events.css';
// import white_arrow from '../../assets/white-arrow.png';

// const Events = () => {
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedEvent, setSelectedEvent] = useState(null);
//   const [showModal, setShowModal] = useState(false);

//   useEffect(() => {
//     fetchEvents();
//   }, []);

//   const fetchEvents = async () => {
//     try {
//       const response = await fetch('/api/events');
      
//       if (!response.ok) {
//         throw new Error('Failed to fetch events');
//       }
      
//       const eventsData = await response.json();
//       // Get last 10 events (most recent first)
//       const recentEvents = eventsData.slice(-10).reverse();
//       setEvents(recentEvents);
//     } catch (error) {
//       console.error('Error fetching events:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       weekday: 'short',
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     });
//   };

//   const formatCurrency = (amount) => {
//     if (!amount || amount === 0) return 'Free';
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD'
//     }).format(amount);
//   };

//   const openModal = (event) => {
//     setSelectedEvent(event);
//     setShowModal(true);
//     document.body.style.overflow = 'hidden'; // Prevent background scrolling
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setSelectedEvent(null);
//     document.body.style.overflow = 'auto'; // Re-enable scrolling
//   };

//   if (loading) {
//     return (
//       <div className='events'>
//         <div className="loading-events">
//           <div className="loading-spinner"></div>
//           <p>Loading events...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className='events'>
//       {/* <div className="events-header">
//         <h2>Upcoming Events</h2>
//         <p>Discover our latest gatherings and activities</p>
//       </div> */}

//       <div className="events-gallery">
//         {events.length === 0 ? (
//           <div className="no-events">
//             <p>No upcoming events at the moment.</p>
//             <p>Check back later for new events!</p>
//           </div>
//         ) : (
//           events.map((event, index) => (
//             <div 
//               key={event.id} 
//               className="event-card"
//               onClick={() => openModal(event)}
//             >
//               <div className="event-image">
//                 {event.featured_image ? (
//                   <img 
//                     src={`/storage/${event.featured_image}`} 
//                     alt={event.title}
//                     onError={(e) => {
//                       e.target.src = `/${event.featured_image}`;
//                     }}
//                   />
//                 ) : (
//                   <div className="event-image-placeholder">
//                     <span>No Image</span>
//                   </div>
//                 )}
//                 <div className="event-overlay">
//                   <span className="view-details-btn">View Details</span>
//                 </div>
//               </div>
              
//               <div className="event-content">
//                 <h3 className="event-title">{event.title}</h3>
//                 <p className="event-short-desc">
//                   {event.short_description || event.description?.substring(0, 100)}...
//                 </p>
                
//                 <div className="event-meta">
//                   <div className="meta-item">
//                     <span className="meta-icon">📅</span>
//                     <span className="meta-text">
//                       {formatDate(event.start_date)}
//                     </span>
//                   </div>
                  
//                   <div className="meta-item">
//                     <span className="meta-icon">📍</span>
//                     <span className="meta-text">{event.location}</span>
//                   </div>
                  
//                   <div className="meta-item">
//                     <span className="meta-icon">💰</span>
//                     <span className="meta-text">{formatCurrency(event.event_fee)}</span>
//                   </div>
//                 </div>
                
//                 <div className="event-footer">
//                   {/* <button className="event-btn">
//                     Learn More <img src={white_arrow} alt="" />
//                   </button> */}
//                 </div>
//               </div>
//             </div>
//           ))
//         )}
//       </div>

//       {/* Event Details Modal */}
//       {showModal && selectedEvent && (
//         <div className="modal-overlay" onClick={closeModal}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <button className="modal-close" onClick={closeModal}>
//               ×
//             </button>
            
//             <div className="modal-header">
//               {selectedEvent.featured_image && (
//                 <div className="modal-image">
//                   <img 
//                     src={`/storage/${selectedEvent.featured_image}`} 
//                     alt={selectedEvent.title}
//                     onError={(e) => {
//                       e.target.src = `/${selectedEvent.featured_image}`;
//                     }}
//                   />
//                 </div>
//               )}
              
//               <div className="modal-title-section">
//                 <h2>{selectedEvent.title}</h2>
//                 <div className="modal-meta">
//                   <div className="modal-meta-item">
//                     <strong>📅 Date & Time:</strong>
//                     <span>{formatDate(selectedEvent.start_date)}</span>
//                     {selectedEvent.end_date && (
//                       <span> to {formatDate(selectedEvent.end_date)}</span>
//                     )}
//                   </div>
                  
//                   <div className="modal-meta-item">
//                     <strong>📍 Location:</strong>
//                     <span>{selectedEvent.location}</span>
//                   </div>
                  
//                   <div className="modal-meta-item">
//                     <strong>💰 Price:</strong>
//                     <span className={`price-tag ${selectedEvent.event_fee ? 'paid' : 'free'}`}>
//                       {formatCurrency(selectedEvent.event_fee)}
//                     </span>
//                   </div>
                  
//                   {selectedEvent.available_slots && (
//                     <div className="modal-meta-item">
//                       <strong>👥 Available Slots:</strong>
//                       <span>{selectedEvent.available_slots}</span>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             <div className="modal-body">
//               {selectedEvent.short_description && (
//                 <div className="modal-section">
//                   <h3>About This Event</h3>
//                   <p className="short-description">{selectedEvent.short_description}</p>
//                 </div>
//               )}
              
//               {selectedEvent.description && (
//                 <div className="modal-section">
//                   <h3>Description</h3>
//                   <div className="event-description">
//                     {selectedEvent.description.split('\n').map((paragraph, index) => (
//                       <p key={index}>{paragraph}</p>
//                     ))}
//                   </div>
//                 </div>
//               )}
              
//               {selectedEvent.details && (
//                 <div className="modal-section">
//                   <h3>Event Details</h3>
//                   <div className="event-details">
//                     {selectedEvent.details.split('\n').map((paragraph, index) => (
//                       <p key={index}>{paragraph}</p>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>

//             <div className="modal-footer">
//               <button className="btn primary-btn">
//                 Register Now <img src={white_arrow} alt="" />
//               </button>
//               <button className="btn secondary-btn" onClick={closeModal}>
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {events.length > 0 && (
//         <button className='btn dark-btn'>
//           View All Events <img src={white_arrow} alt="" />
//         </button>
//       )}
//     </div>
//   );
// };

// export default Events;

import React, { useState, useEffect } from 'react';
import './Events.css';
import white_arrow from '../../assets/white-arrow.png';
import defaultEventImage from '../../assets/training.jpg';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch('/api/events');
      
      if (!response.ok) {
        throw new Error('Failed to fetch events');
      }
      
      const eventsData = await response.json();
      
      // Process events: filter and sort
      const processedEvents = processEvents(eventsData);
      setEvents(processedEvents);
    } catch (error) {
      console.error('Error fetching events:', error);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const processEvents = (eventsData) => {
    const now = new Date();
    
    // Separate events into upcoming/current and past
    const upcomingCurrentEvents = eventsData.filter(event => {
      if (!event.end_date) return true; // If no end date, include it
      
      const endDate = new Date(event.end_date);
      return endDate >= now; // Event is either current or upcoming
    });
    
    const pastEvents = eventsData.filter(event => {
      if (!event.end_date) return false;
      
      const endDate = new Date(event.end_date);
      return endDate < now;
    });
    
    // Sort upcoming/current events by start date (soonest first)
    const sortedUpcomingCurrent = upcomingCurrentEvents.sort((a, b) => {
      return new Date(a.start_date) - new Date(b.start_date);
    });
    
    // Sort past events by creation date (most recent first)
    const sortedPastEvents = pastEvents.sort((a, b) => {
      return new Date(b.created_at || b.id) - new Date(a.created_at || a.id);
    });
    
    // If we have 8 or more upcoming/current events, return them
    if (sortedUpcomingCurrent.length >= 8) {
      return sortedUpcomingCurrent;
    }
    
    // If we have less than 8 upcoming/current events, add recent past events to make up to 8
    const neededEvents = 8 - sortedUpcomingCurrent.length;
    const additionalEvents = sortedPastEvents.slice(0, neededEvents);
    
    return [...sortedUpcomingCurrent, ...additionalEvents];
  };

  const isEventUpcomingOrCurrent = (event) => {
    if (!event.end_date) return true;
    
    const now = new Date();
    const endDate = new Date(event.end_date);
    return endDate >= now;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Date not set';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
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

  const getEventImage = (event) => {
    if (!event.featured_image) {
      return defaultEventImage;
    }
    return `/storage/${event.featured_image}`;
  };

  const handleImageError = (e, event) => {
    console.log(`Image failed to load for event: ${event.title}`);
    e.target.src = defaultEventImage;
    e.target.alt = 'Default event image';
  };

  const openModal = (event) => {
    setSelectedEvent(event);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedEvent(null);
    document.body.style.overflow = 'auto';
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

  return (
    <div className='events'>
      <div className="events-header">
        <h2>Upcoming Events</h2>
        <p>Discover our latest gatherings and activities</p>
      </div>

      <div className="events-gallery">
        {events.length === 0 ? (
          <div className="no-events">
            <p>No upcoming events at the moment.</p>
            <p>Check back later for new events!</p>
          </div>
        ) : (
          events.map((event) => (
            <div 
              key={event.id} 
              className="event-card"
              onClick={() => openModal(event)}
            >
              <div className="event-image">
                <img 
                  src={getEventImage(event)}
                  alt={event.title}
                  onError={(e) => handleImageError(e, event)}
                />
                <div className="event-overlay">
                  <span className="view-details-btn">View Details</span>
                </div>
                {!isEventUpcomingOrCurrent(event) && (
                  <div className="event-badge past-event">
                    Past Event
                  </div>
                )}
              </div>
              
              <div className="event-content">
                <h3 className="event-title">{event.title || 'Untitled Event'}</h3>
                <p className="event-short-desc">
                  {event.short_description 
                    ? (event.short_description.length > 100 
                        ? event.short_description.substring(0, 100) + '...' 
                        : event.short_description)
                    : event.description 
                      ? (event.description.length > 100 
                          ? event.description.substring(0, 100) + '...' 
                          : event.description)
                      : 'No description available.'
                  }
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
                  
                  <div className="meta-item">
                    <span className="meta-icon">💰</span>
                    <span className="meta-text">{formatCurrency(event.event_fee)}</span>
                  </div>
                </div>
                
                <div className="event-footer">
                  <button className="event-btn">
                    Learn More <img src={white_arrow} alt="" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Event Details Modal */}
      {showModal && selectedEvent && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>
            
            <div className="modal-header">
              <div className="modal-image">
                <img 
                  src={getEventImage(selectedEvent)}
                  alt={selectedEvent.title}
                  onError={(e) => handleImageError(e, selectedEvent)}
                />
                {!isEventUpcomingOrCurrent(selectedEvent) && (
                  <div className="modal-badge past-event">
                    Past Event
                  </div>
                )}
              </div>
              
              <div className="modal-title-section">
                <h2>{selectedEvent.title || 'Untitled Event'}</h2>
                <div className="modal-meta">
                  <div className="modal-meta-item">
                    <strong>📅 Date & Time:</strong>
                    <span>{formatDate(selectedEvent.start_date)}</span>
                    {selectedEvent.end_date && selectedEvent.end_date !== selectedEvent.start_date && (
                      <span> to {formatDate(selectedEvent.end_date)}</span>
                    )}
                  </div>
                  
                  <div className="modal-meta-item">
                    <strong>📍 Location:</strong>
                    <span>{selectedEvent.location || 'Location to be announced'}</span>
                  </div>
                  
                  <div className="modal-meta-item">
                    <strong>💰 Price:</strong>
                    <span className={`price-tag ${selectedEvent.event_fee ? 'paid' : 'free'}`}>
                      {formatCurrency(selectedEvent.event_fee)}
                    </span>
                  </div>
                  
                  {selectedEvent.available_slots && (
                    <div className="modal-meta-item">
                      <strong>👥 Available Slots:</strong>
                      <span>{selectedEvent.available_slots}</span>
                    </div>
                  )}
                  
                  {!isEventUpcomingOrCurrent(selectedEvent) && (
                    <div className="modal-meta-item">
                      <strong>📋 Status:</strong>
                      <span className="status-past">This event has ended</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="modal-body">
              {selectedEvent.short_description && (
                <div className="modal-section">
                  <h3>About This Event</h3>
                  <p className="short-description">{selectedEvent.short_description}</p>
                </div>
              )}
              
              {selectedEvent.description && (
                <div className="modal-section">
                  <h3>Description</h3>
                  <div className="event-description">
                    {selectedEvent.description.split('\n').map((paragraph, index) => (
                      <p key={index}>{paragraph || <br />}</p>
                    ))}
                  </div>
                </div>
              )}
              
              {selectedEvent.details && (
                <div className="modal-section">
                  <h3>Event Details</h3>
                  <div className="event-details">
                    {selectedEvent.details.split('\n').map((paragraph, index) => (
                      <p key={index}>{paragraph || <br />}</p>
                    ))}
                  </div>
                </div>
              )}

              {!selectedEvent.short_description && !selectedEvent.description && !selectedEvent.details && (
                <div className="modal-section">
                  <h3>About This Event</h3>
                  <p className="short-description">More details about this event will be announced soon.</p>
                </div>
              )}
            </div>

            <div className="modal-footer">
              {isEventUpcomingOrCurrent(selectedEvent) ? (
                <button className="btn primary-btn">
                  Register Now <img src={white_arrow} alt="" />
                </button>
              ) : (
                <button className="btn primary-btn" disabled style={{opacity: 0.6, cursor: 'not-allowed'}}>
                  Event Ended
                </button>
              )}
              <button className="btn secondary-btn" onClick={closeModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;


// import React, { useState, useEffect } from 'react';
// import './Events.css';
// import white_arrow from '../../assets/white-arrow.png';
// import defaultEventImage from '../../assets/training.jpg'; // Add a default event image

// const Events = () => {
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedEvent, setSelectedEvent] = useState(null);
//   const [showModal, setShowModal] = useState(false);

//   useEffect(() => {
//     fetchEvents();
//   }, []);

//   const fetchEvents = async () => {
//     try {
//       const response = await fetch('/api/events');
      
//       if (!response.ok) {
//         throw new Error('Failed to fetch events');
//       }
      
//       const eventsData = await response.json();
//       // Get last 8 events (most recent first)
//       const recentEvents = eventsData.slice(-8).reverse();
//       setEvents(recentEvents);
//     } catch (error) {
//       console.error('Error fetching events:', error);
//       // Set empty array if fetch fails
//       setEvents([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return 'Date not set';
//     try {
//       return new Date(dateString).toLocaleDateString('en-US', {
//         weekday: 'short',
//         year: 'numeric',
//         month: 'short',
//         day: 'numeric',
//         hour: '2-digit',
//         minute: '2-digit'
//       });
//     } catch (e) {
//       return 'Invalid date';
//     }
//   };

//   const formatCurrency = (amount) => {
//     if (!amount || amount === 0) return 'Free';
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD'
//     }).format(amount);
//   };

//   const getEventImage = (event) => {
//     // If no featured image, return default image
//     if (!event.featured_image) {
//       return defaultEventImage;
//     }
    
//     // Return the featured image path
//     return `/storage/${event.featured_image}`;
//   };

//   const handleImageError = (e, event) => {
//     console.log(`Image failed to load for event: ${event.title}`);
//     e.target.src = defaultEventImage;
//     e.target.alt = 'Default event image';
//   };

//   const openModal = (event) => {
//     setSelectedEvent(event);
//     setShowModal(true);
//     document.body.style.overflow = 'hidden'; // Prevent background scrolling
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setSelectedEvent(null);
//     document.body.style.overflow = 'auto'; // Re-enable scrolling
//   };

//   if (loading) {
//     return (
//       <div className='events'>
//         <div className="loading-events">
//           <div className="loading-spinner"></div>
//           <p>Loading events...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className='events'>
//       <div className="events-header">
//         <h2>Upcoming Events</h2>
//         <p>Discover our latest gatherings and activities</p>
//       </div>

//       <div className="events-gallery">
//         {events.length === 0 ? (
//           <div className="no-events">
//             <p>No upcoming events at the moment.</p>
//             <p>Check back later for new events!</p>
//           </div>
//         ) : (
//           events.map((event) => (
//             <div 
//               key={event.id} 
//               className="event-card"
//               onClick={() => openModal(event)}
//             >
//               <div className="event-image">
//                 <img 
//                   src={getEventImage(event)}
//                   alt={event.title}
//                   onError={(e) => handleImageError(e, event)}
//                 />
//                 <div className="event-overlay">
//                   <span className="view-details-btn">View Details</span>
//                 </div>
//               </div>
              
//               <div className="event-content">
//                 <h3 className="event-title">{event.title || 'Untitled Event'}</h3>
//                 <p className="event-short-desc">
//                   {event.short_description 
//                     ? (event.short_description.length > 100 
//                         ? event.short_description.substring(0, 100) + '...' 
//                         : event.short_description)
//                     : event.description 
//                       ? (event.description.length > 100 
//                           ? event.description.substring(0, 100) + '...' 
//                           : event.description)
//                       : 'No description available.'
//                   }
//                 </p>
                
//                 <div className="event-meta">
//                   <div className="meta-item">
//                     <span className="meta-icon">📅</span>
//                     <span className="meta-text">
//                       {formatDate(event.start_date)}
//                     </span>
//                   </div>
                  
//                   <div className="meta-item">
//                     <span className="meta-icon">📍</span>
//                     <span className="meta-text">{event.location || 'Location TBA'}</span>
//                   </div>
                  
//                   <div className="meta-item">
//                     <span className="meta-icon">💰</span>
//                     <span className="meta-text">{formatCurrency(event.event_fee)}</span>
//                   </div>
//                 </div>
                
//                 <div className="event-footer">
//                   <button className="event-btn">
//                     Learn More <img src={white_arrow} alt="" />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))
//         )}
//       </div>

//       {/* Event Details Modal */}
//       {showModal && selectedEvent && (
//         <div className="modal-overlay" onClick={closeModal}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <button className="modal-close" onClick={closeModal}>
//               ×
//             </button>
            
//             <div className="modal-header">
//               <div className="modal-image">
//                 <img 
//                   src={getEventImage(selectedEvent)}
//                   alt={selectedEvent.title}
//                   onError={(e) => handleImageError(e, selectedEvent)}
//                 />
//               </div>
              
//               <div className="modal-title-section">
//                 <h2>{selectedEvent.title || 'Untitled Event'}</h2>
//                 <div className="modal-meta">
//                   <div className="modal-meta-item">
//                     <strong>📅 Date & Time:</strong>
//                     <span>{formatDate(selectedEvent.start_date)}</span>
//                     {selectedEvent.end_date && selectedEvent.end_date !== selectedEvent.start_date && (
//                       <span> to {formatDate(selectedEvent.end_date)}</span>
//                     )}
//                   </div>
                  
//                   <div className="modal-meta-item">
//                     <strong>📍 Location:</strong>
//                     <span>{selectedEvent.location || 'Location to be announced'}</span>
//                   </div>
                  
//                   <div className="modal-meta-item">
//                     <strong>💰 Price:</strong>
//                     <span className={`price-tag ${selectedEvent.event_fee ? 'paid' : 'free'}`}>
//                       {formatCurrency(selectedEvent.event_fee)}
//                     </span>
//                   </div>
                  
//                   {selectedEvent.available_slots && (
//                     <div className="modal-meta-item">
//                       <strong>👥 Available Slots:</strong>
//                       <span>{selectedEvent.available_slots}</span>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>

//             <div className="modal-body">
//               {selectedEvent.short_description && (
//                 <div className="modal-section">
//                   <h3>About This Event</h3>
//                   <p className="short-description">{selectedEvent.short_description}</p>
//                 </div>
//               )}
              
//               {selectedEvent.description && (
//                 <div className="modal-section">
//                   <h3>Description</h3>
//                   <div className="event-description">
//                     {selectedEvent.description.split('\n').map((paragraph, index) => (
//                       <p key={index}>{paragraph || <br />}</p>
//                     ))}
//                   </div>
//                 </div>
//               )}
              
//               {selectedEvent.details && (
//                 <div className="modal-section">
//                   <h3>Event Details</h3>
//                   <div className="event-details">
//                     {selectedEvent.details.split('\n').map((paragraph, index) => (
//                       <p key={index}>{paragraph || <br />}</p>
//                     ))}
//                   </div>
//                 </div>
//               )}

//               {!selectedEvent.short_description && !selectedEvent.description && !selectedEvent.details && (
//                 <div className="modal-section">
//                   <h3>About This Event</h3>
//                   <p className="short-description">More details about this event will be announced soon.</p>
//                 </div>
//               )}
//             </div>

//             <div className="modal-footer">
//               <button className="btn primary-btn">
//                 Register Now <img src={white_arrow} alt="" />
//               </button>
//               <button className="btn secondary-btn" onClick={closeModal}>
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* {events.length > 0 && (
//         <button className='btn dark-btn'>
//           View All Events <img src={white_arrow} alt="" />
//         </button>
//       )} */}
//     </div>
//   );
// };

// export default Events;