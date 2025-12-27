// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import './EventsBackend.css';

// const ListEvents = () => {
//     const [events, setEvents] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');
//     const [deleteLoading, setDeleteLoading] = useState(null);

//     useEffect(() => {
//         fetchEvents();
//     }, []);

//     const fetchEvents = async () => {
//         const token = localStorage.getItem('token');
//         try {
//             const response = await fetch('/api/admin/events', {
//                 headers: {
//                     'Authorization': `Bearer ${token}`
//                 }
//             });
//             const data = await response.json();
//             if (response.ok) {
//                 setEvents(data);
//             } else {
//                 setError('Failed to load events');
//             }
//         } catch (error) {
//             setError('Network error. Please try again.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleDelete = async (eventId) => {
//         if (!window.confirm('Are you sure you want to delete this event?')) {
//             return;
//         }

//         setDeleteLoading(eventId);
//         const token = localStorage.getItem('token');

//         try {
//             const response = await fetch(`/api/events/${eventId}`, {
//                 method: 'DELETE',
//                 headers: {
//                     'Authorization': `Bearer ${token}`
//                 }
//             });

//             if (response.ok) {
//                 setEvents(events.filter(event => event.id !== eventId));
//             } else {
//                 alert('Failed to delete event');
//             }
//         } catch (error) {
//             alert('Network error. Please try again.');
//         } finally {
//             setDeleteLoading(null);
//         }
//     };

//     const formatDate = (dateString) => {
//         return new Date(dateString).toLocaleDateString('en-US', {
//             year: 'numeric',
//             month: 'short',
//             day: 'numeric',
//             hour: '2-digit',
//             minute: '2-digit'
//         });
//     };

//     if (loading) {
//         return <div className="loading">Loading events...</div>;
//     }

//     if (error) {
//         return <div className="error-message">{error}</div>;
//     }

//     return (
//         <div className="events-container">
//             <div className="events-header">
//                 <h2>Events Management</h2>
//                 <Link to="/events/create" className="create-btn">
//                     Create New Event
//                 </Link>
//             </div>

//             {events.length === 0 ? (
//                 <div className="no-events">
//                     <p>No events found.</p>
//                     <Link to="/events/create" className="create-btn">
//                         Create Your First Event
//                     </Link>
//                 </div>
//             ) : (
//                 <div className="events-list">
//                     {events.map(event => (
//                         <div key={event.id} className="event-card">
//                             <div className="event-image">
//                                 {event.featured_image ? (
//                                     <img src={`/storage/${event.featured_image}`} alt={event.title} />
//                                 ) : (
//                                     <div className="no-image">No Image</div>
//                                 )}
//                             </div>
                            
//                             <div className="event-content">
//                                 <h3>{event.title}</h3>
//                                 <p className="event-short-desc">{event.short_description}</p>
                                
//                                 <div className="event-meta">
//                                     <span className="meta-item">
//                                         <strong>Date:</strong> {formatDate(event.start_date)} - {formatDate(event.end_date)}
//                                     </span>
//                                     <span className="meta-item">
//                                         <strong>Location:</strong> {event.location}
//                                     </span>
//                                     {event.event_fee && (
//                                         <span className="meta-item">
//                                             <strong>Fee:</strong> ${event.event_fee}
//                                         </span>
//                                     )}
//                                     {event.available_slots && (
//                                         <span className="meta-item">
//                                             <strong>Slots:</strong> {event.available_slots}
//                                         </span>
//                                     )}
//                                 </div>
                                
//                                 <div className="event-actions">
//                                     <Link to={`/events/edit/${event.id}`} className="edit-btn">
//                                         Edit
//                                     </Link>
//                                     <button
//                                         onClick={() => handleDelete(event.id)}
//                                         className="delete-btn"
//                                         disabled={deleteLoading === event.id}
//                                     >
//                                         {deleteLoading === event.id ? 'Deleting...' : 'Delete'}
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             )}
//         </div>
//     );
// };

// export default ListEvents;


// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';

// const ListEvents = () => {
//     const [events, setEvents] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [message, setMessage] = useState('');

//     useEffect(() => {
//         fetchEvents();
//     }, []);

//     const fetchEvents = async () => {
//         try {
//             const token = localStorage.getItem('token');
//             const response = await fetch('/api/admin/events', {
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Content-Type': 'application/json',
//                     'Accept': 'application/json',
//                 }
//             });

//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}`);
//             }

//             const eventsData = await response.json();
//             setEvents(eventsData);
//         } catch (error) {
//             console.error('Error fetching events:', error);
//             setMessage('Failed to load events');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleDelete = async (eventId, eventTitle) => {
//         if (!window.confirm(`Are you sure you want to delete "${eventTitle}"?`)) {
//             return;
//         }

//         try {
//             const token = localStorage.getItem('token');
//             const response = await fetch(`/api/admin/event/delete/${eventId}`, {
//                 method: 'DELETE',
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Content-Type': 'application/json',
//                 }
//             });

//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}`);
//             }

//             setMessage('Event deleted successfully');
//             fetchEvents(); // Refresh the list
//         } catch (error) {
//             setMessage('Failed to delete event: ' + error.message);
//         }
//     };

//     if (loading) return <div className="loading">Loading events...</div>;

//     return (
//         <div className="events-container">
//             <div className="page-header">
//                 <h1>Events Management</h1>
//                 <Link to="/admin/events/create" className="btn-primary">
//                     + Create New Event
//                 </Link>
//             </div>

//             {message && (
//                 <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
//                     {message}
//                 </div>
//             )}

//             <div className="events-table">
//                 <table>
//                     <thead>
//                         <tr>
//                             <th>Title</th>
//                             <th>Date</th>
//                             <th>Location</th>
//                             <th>Price</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {events.map(event => (
//                             <tr key={event.id}>
//                                 <td>{event.title}</td>
//                                 <td>{new Date(event.start_date).toLocaleDateString()}</td>
//                                 <td>{event.location}</td>
//                                 <td>${event.price || 'Free'}</td>
//                                 <td className="actions">
//                                     <Link 
//                                         to={`/admin/events/edit/${event.id}`}
//                                         className="btn-edit"
//                                     >
//                                         Edit
//                                     </Link>
//                                     <button 
//                                         onClick={() => handleDelete(event.id, event.title)}
//                                         className="btn-delete"
//                                     >
//                                         Delete
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
                
//                 {events.length === 0 && (
//                     <div className="no-data">
//                         <p>No events found.</p>
//                         <Link to="/admin/events/create" className="btn-primary">
//                             Create Your First Event
//                         </Link>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default ListEvents;




// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import './EventsBackend.css';

// const ListEvents = () => {
//     const [events, setEvents] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [message, setMessage] = useState('');

//     useEffect(() => {
//         fetchEvents();
//     }, []);

//     const fetchEvents = async () => {
//         try {
//             const token = localStorage.getItem('token');
//             const response = await fetch('/api/admin/events', {
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Accept': 'application/json',
//                 }
//             });

//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}`);
//             }

//             const eventsData = await response.json();
//             setEvents(eventsData);
//         } catch (error) {
//             console.error('Error fetching events:', error);
//             setMessage('Failed to load events');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleDelete = async (eventId, eventTitle) => {
//         if (!window.confirm(`Are you sure you want to delete "${eventTitle}"?`)) {
//             return;
//         }

//         try {
//             const token = localStorage.getItem('token');
//             const response = await fetch(`/api/admin/event/delete/${eventId}`, {
//                 method: 'DELETE',
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Accept': 'application/json',
//                 }
//             });

//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}`);
//             }

//             setMessage('Event deleted successfully');
//             fetchEvents(); // Refresh the list
//         } catch (error) {
//             setMessage('Failed to delete event: ' + error.message);
//         }
//     };

//     const formatDate = (dateString) => {
//         return new Date(dateString).toLocaleDateString('en-US', {
//             year: 'numeric',
//             month: 'short',
//             day: 'numeric'
//         });
//     };

//     if (loading) return <div className="loading">Loading events...</div>;

//     return (
//         <div className="events-container">
//             <div className="page-header">
//                 <h1>Events Management</h1>
//                 <Link to="/admin/events/create" className="btn-primary">
//                     + Create New Event
//                 </Link>
//             </div>

//             {message && (
//                 <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
//                     {message}
//                 </div>
//             )}

//             <div className="events-table">
//                 <table>
//                     <thead>
//                         <tr>
//                             <th>Title</th>
//                             <th>Start Date</th>
//                             <th>End Date</th>
//                             <th>Location</th>
//                             <th>Price</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {events.map(event => (
//                             <tr key={event.id}>
//                                 <td className="event-title">{event.title}</td>
//                                 <td>{formatDate(event.start_date)}</td>
//                                 <td>{formatDate(event.end_date)}</td>
//                                 <td>{event.location}</td>
//                                 <td>${event.event_fee}</td>
//                                 <td className="actions">
//                                     <Link 
//                                         to={`/admin/events/view/${event.id}`}
//                                         className="btn-view"
//                                     >
//                                         View
//                                     </Link>
//                                     <Link 
//                                         to={`/admin/events/edit/${event.id}`}
//                                         className="btn-edit"
//                                     >
//                                         Edit
//                                     </Link>
//                                     <button 
//                                         onClick={() => handleDelete(event.id, event.title)}
//                                         className="btn-delete"
//                                     >
//                                         Delete
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
                
//                 {events.length === 0 && (
//                     <div className="no-data">
//                         <p>No events found.</p>
//                         <Link to="/admin/events/create" className="btn-primary">
//                             Create Your First Event
//                         </Link>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default ListEvents;


import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './EventsBackend.css';

const ListEvents = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/admin/events', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const eventsData = await response.json();
            setEvents(eventsData);
        } catch (error) {
            console.error('Error fetching events:', error);
            setMessage('Failed to load events');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (eventId, eventTitle) => {
        if (!window.confirm(`Are you sure you want to delete "${eventTitle}"?`)) {
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/admin/event/delete/${eventId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            setMessage('Event deleted successfully');
            fetchEvents(); // Refresh the list
        } catch (error) {
            setMessage('Failed to delete event: ' + error.message);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const formatCurrency = (amount) => {
        if (!amount || amount === 0) return 'Free';
        return `$${amount}`;
    };

    if (loading) return <div className="loading">Loading events...</div>;

    return (
        <div className="events-container">
            <div className="page-header">
                <h1>Events Management</h1>
                <Link to="/admin/events/create" className="btn-primary">
                    + Create New Event
                </Link>
            </div>

            {message && (
                <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
                    {message}
                </div>
            )}

            <div className="events-management-container">
                {/* Desktop Table */}
                <div className="events-table desktop-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Location</th>
                                <th>Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {events.map(event => (
                                <tr key={event.id}>
                                    <td className="event-title">{event.title}</td>
                                    <td>{formatDate(event.start_date)}</td>
                                    <td>{formatDate(event.end_date)}</td>
                                    <td>{event.location}</td>
                                    <td>{formatCurrency(event.event_fee)}</td>
                                    <td className="actions">
                                        <Link 
                                            to={`/admin/events/view/${event.id}`}
                                            className="btn-view"
                                        >
                                            View
                                        </Link>
                                        <Link 
                                            to={`/admin/events/edit/${event.id}`}
                                            className="btn-edit"
                                        >
                                            Edit
                                        </Link>
                                        <button 
                                            onClick={() => handleDelete(event.id, event.title)}
                                            className="btn-delete"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Mobile Cards */}
                <div className="events-cards mobile-cards">
                    {events.map(event => (
                        <div key={event.id} className="event-management-card">
                            <div className="event-card-header">
                                <h3>{event.title}</h3>
                                <div className="event-price">{formatCurrency(event.event_fee)}</div>
                            </div>
                            <div className="event-card-details">
                                <div className="detail-item">
                                    <span className="label">Start Date:</span>
                                    <span className="value">{formatDate(event.start_date)}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="label">End Date:</span>
                                    <span className="value">{formatDate(event.end_date)}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="label">Location:</span>
                                    <span className="value">{event.location}</span>
                                </div>
                            </div>
                            <div className="event-card-actions">
                                <Link 
                                    to={`/admin/events/view/${event.id}`}
                                    className="btn-view"
                                >
                                    View
                                </Link>
                                <Link 
                                    to={`/admin/events/edit/${event.id}`}
                                    className="btn-edit"
                                >
                                    Edit
                                </Link>
                                <button 
                                    onClick={() => handleDelete(event.id, event.title)}
                                    className="btn-delete"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                
                {events.length === 0 && (
                    <div className="no-data">
                        <p>No events found.</p>
                        <Link to="/admin/events/create" className="btn-primary">
                            Create Your First Event
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ListEvents;


// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import apiService from '../../services/api';
// import './EventsBackend.css';


// const ListEvents = () => {
//     const [events, setEvents] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [message, setMessage] = useState('');

//     useEffect(() => {
//         fetchEvents();
//     }, []);

//     const fetchEvents = async () => {
//         try {
//             const eventsData = await apiService.getEvents();
//             setEvents(eventsData);
//         } catch (error) {
//             console.error('Error fetching events:', error);
//             setMessage('Failed to load events');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleDelete = async (eventId, eventTitle) => {
//         if (!window.confirm(`Are you sure you want to delete "${eventTitle}"?`)) {
//             return;
//         }

//         try {
//             await apiService.deleteEvent(eventId);
//             setMessage('Event deleted successfully');
//             fetchEvents(); // Refresh the list
//         } catch (error) {
//             setMessage('Failed to delete event: ' + error.message);
//         }
//     };

//     if (loading) return <div className="loading">Loading events...</div>;

//     return (
//         <div className="events-container">
//             <div className="page-header">
//                 <h1>Events Management</h1>
//                 <Link to="/admin/events/create" className="btn-primary">
//                     + Create New Event
//                 </Link>
//             </div>

//             {message && (
//                 <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
//                     {message}
//                 </div>
//             )}

//             <div className="events-table">
//                 <table>
//                     <thead>
//                         <tr>
//                             <th>Title</th>
//                             <th>Date</th>
//                             <th>Location</th>
//                             <th>Price</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {events.map(event => (
//                             <tr key={event.id}>
//                                 <td>{event.title}</td>
//                                 <td>{new Date(event.date).toLocaleDateString()}</td>
//                                 <td>{event.location}</td>
//                                 <td>${event.price || 'Free'}</td>
//                                 <td className="actions">
//                                     <Link 
//                                         to={`/admin/events/edit/${event.id}`}
//                                         className="btn-edit"
//                                     >
//                                         Edit
//                                     </Link>
//                                     <button 
//                                         onClick={() => handleDelete(event.id, event.title)}
//                                         className="btn-delete"
//                                     >
//                                         Delete
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
                
//                 {events.length === 0 && (
//                     <div className="no-data">
//                         <p>No events found.</p>
//                         <Link to="/admin/events/create" className="btn-primary">
//                             Create Your First Event
//                         </Link>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default ListEvents;