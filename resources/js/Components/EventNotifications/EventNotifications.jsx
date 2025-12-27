// import React, { useState, useEffect } from 'react';
// import './EventNotifications.css';
// // import close_icon from '../../assets/close-icon.png';

// const EventNotifications = () => {
//   const [notifications, setNotifications] = useState([]);
//   const [visible, setVisible] = useState(true);
//   const [currentNotification, setCurrentNotification] = useState(0);

//   useEffect(() => {
//     fetchEventNotifications();
//   }, []);

//   const fetchEventNotifications = async () => {
//     try {
//       const response = await fetch('/api/events');
      
//       if (!response.ok) {
//         throw new Error('Failed to fetch events');
//       }
      
//       const eventsData = await response.json();
//       const upcomingEvents = processEventsForNotifications(eventsData);
//       setNotifications(upcomingEvents);
//     } catch (error) {
//       console.error('Error fetching events for notifications:', error);
//     }
//   };

//   const processEventsForNotifications = (eventsData) => {
//     const now = new Date();
    
//     // Get only upcoming/current events (next 30 days)
//     const upcomingEvents = eventsData.filter(event => {
//       if (!event.start_date) return false;
      
//       const startDate = new Date(event.start_date);
//       const timeDiff = startDate.getTime() - now.getTime();
//       const daysDiff = timeDiff / (1000 * 3600 * 24);
      
//       // Show events starting within next 30 days
//       return daysDiff <= 30 && daysDiff >= 0;
//     });

//     // Sort by start date (soonest first)
//     return upcomingEvents.sort((a, b) => {
//       return new Date(a.start_date) - new Date(b.start_date);
//     });
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return '';
//     try {
//       const date = new Date(dateString);
//       const now = new Date();
//       const timeDiff = date.getTime() - now.getTime();
//       const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

//       if (daysDiff === 0) return 'Today';
//       if (daysDiff === 1) return 'Tomorrow';
//       if (daysDiff <= 7) return `In ${daysDiff} days`;
      
//       return date.toLocaleDateString('en-US', {
//         month: 'short',
//         day: 'numeric'
//       });
//     } catch (e) {
//       return 'Soon';
//     }
//   };

//   const handleClose = () => {
//     setVisible(false);
//   };

//   const nextNotification = () => {
//     setCurrentNotification((prev) => 
//       prev === notifications.length - 1 ? 0 : prev + 1
//     );
//   };

//   const prevNotification = () => {
//     setCurrentNotification((prev) => 
//       prev === 0 ? notifications.length - 1 : prev - 1
//     );
//   };

//   if (!visible || notifications.length === 0) {
//     return null;
//   }

//   const currentEvent = notifications[currentNotification];

//   return (
//     <div className="event-notifications">
//       <div className="notification-container">
//         {/* Close Button */}
//         <button className="notification-close" onClick={handleClose}>
//           {/* <img src={close_icon} alt="Close" />
//            */}
//            X
//         </button>

//         {/* Notification Content */}
//         <div className="notification-content">
//           <div className="notification-badge">
//             🎯 Upcoming Event
//           </div>
          
//           <div className="notification-main">
//             <h4 className="event-notification-title">
//               {currentEvent.title}
//             </h4>
            
//             <div className="event-notification-details">
//               <span className="notification-date">
//                 📅 {formatDate(currentEvent.start_date)}
//               </span>
//               <span className="notification-location">
//                 📍 {currentEvent.location || 'Online'}
//               </span>
//               {currentEvent.event_fee ? (
//                 <span className="notification-price">
//                   💰 ${currentEvent.event_fee}
//                 </span>
//               ) : (
//                 <span className="notification-price free">
//                   💰 Free
//                 </span>
//               )}
//             </div>
            
//             <p className="event-notification-desc">
//               {currentEvent.short_description || 
//                currentEvent.description?.substring(0, 100) + '...' ||
//                'Join us for this exciting event!'}
//             </p>
//           </div>

//           {/* Navigation for multiple events */}
//           {notifications.length > 1 && (
//             <div className="notification-nav">
//               <button className="nav-btn prev-btn" onClick={prevNotification}>
//                 ‹
//               </button>
//               <span className="notification-counter">
//                 {currentNotification + 1} / {notifications.length}
//               </span>
//               <button className="nav-btn next-btn" onClick={nextNotification}>
//                 ›
//               </button>
//             </div>
//           )}
//         </div>

//         {/* View Details Button */}
//         <button 
//           className="notification-view-btn"
//           onClick={() => {
//             // Scroll to events section
//             document.getElementById('events')?.scrollIntoView({ 
//               behavior: 'smooth' 
//             });
//           }}
//         >
//           View Details
//         </button>
//       </div>
//     </div>
//   );
// };

// export default EventNotifications;





// EventsNotification.jsx
import React, { useState, useEffect } from 'react';
import './EventNotifications.css';

const EventsNotification = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/events/upcoming');
        
        if (!response.ok) {
          throw new Error(`Failed to fetch events: ${response.status}`);
        }
        
        const eventsData = await response.json();
        setEvents(eventsData);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching events:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const formatEventDisplay = (event) => {
    const startDate = new Date(event.start_date).toLocaleDateString();
    const endDate = new Date(event.end_date).toLocaleDateString();
    
    if (event.start_date === event.end_date) {
      return `${event.title} - ${startDate}`;
    }
    
    return `${event.title} - ${startDate} to ${endDate}`;
  };

  if (loading) {
    return (
      <div className="events-ticker-container">
        <div className="ticker-label">
          UPCOMING EVENTS
        </div>
        <div className="ticker-content">
          <div className="ticker-item">
            <span className="event-text">Loading events...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="events-ticker-container">
        <div className="ticker-label">
          UPCOMING EVENTS
        </div>
        <div className="ticker-content">
          <div className="ticker-item">
            <span className="event-text">Unable to load events</span>
          </div>
        </div>
      </div>
    );
  }

  if (!events || events.length === 0) {
    return (
      <div className="events-ticker-container">
        <div className="ticker-label">
          UPCOMING EVENTS
        </div>
        <div className="ticker-content">
          <div className="ticker-item">
            <span className="event-text">No upcoming events</span>
          </div>
        </div>
      </div>
    );
  }

  // Duplicate events for seamless looping
  const duplicatedEvents = [...events, ...events];

  return (
    <div className="events-ticker-container">
      <div className="ticker-label">
        UPCOMING EVENTS
      </div>
      <div className="ticker-content">
        {duplicatedEvents.map((event, index) => (
          <div key={`${event.id}-${index}`} className="ticker-item">
            <span className="event-text">{formatEventDisplay(event)}</span>
            <span className="event-separator">•</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventsNotification;