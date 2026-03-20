import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import './EventsBackend.css';

const ViewEvent = () => {
    // Get params from the URL
    const params = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        // Debug: Log everything to see what's coming from the URL
        console.log('📍 ViewEvent Debug:', {
            params: params,
            id: params.id,
            idType: typeof params.id,
            pathname: location.pathname,
            fullUrl: window.location.href
        });

        // Get the ID from params - try different extraction methods
        let eventId = params.id;

        // If params.id is undefined, try to extract from the pathname
        if (!eventId) {
            // Try to extract from /admin/events/view/4
            const matches = location.pathname.match(/\/admin\/events\/view\/(\d+)/);
            if (matches && matches[1]) {
                eventId = matches[1];
                console.log('Extracted ID from pathname:', eventId);
            }
        }
        
        // If still no ID, try looking at all params
        if (!eventId) {
            // Check if there's any numeric param
            for (const key in params) {
                if (params[key] && /^\d+$/.test(params[key])) {
                    eventId = params[key];
                    console.log(`Found numeric ID in params.${key}:`, eventId);
                    break;
                }
            }
        }

        // Validate the ID
        if (!eventId) {
            console.error('No event ID found in URL');
            setMessage('No event ID provided in URL');
            setLoading(false);
            return;
        }

        // Convert to number and ensure it's valid
        const numericId = parseInt(eventId, 10);
        if (isNaN(numericId) || numericId <= 0) {
            console.error('Invalid event ID format:', eventId);
            setMessage(`Invalid event ID format: "${eventId}"`);
            setLoading(false);
            return;
        }

        // Check for token first
        const token = localStorage.getItem('token');
        if (!token) {
            setMessage('No authentication token found. Please log in again.');
            setLoading(false);
            // Optionally redirect after a delay
            setTimeout(() => navigate('/admin/login'), 2000);
            return;
        }

        // Fetch the event with the numeric ID
        fetchEvent(numericId);
    }, [params, location.pathname]);

    const fetchEvent = async (eventId) => {
        try {
            const token = localStorage.getItem('token');
            
            console.log(`📡 Fetching event from: /api/admin/event/${eventId}`);
            
            const response = await fetch(`/api/admin/event/${eventId}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                }
            });

            console.log('📡 Response status:', response.status);

            if (response.status === 401) {
                setMessage('Unauthorized. Please log in again.');
                setTimeout(() => navigate('/admin/login'), 2000);
                setLoading(false);
                return;
            }

            if (response.status === 404) {
                setMessage(`Event with ID ${eventId} not found`);
                setLoading(false);
                return;
            }

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
            }

            const eventData = await response.json();
            console.log('📡 Event data received:', eventData);
            
            // Handle both wrapped and unwrapped responses
            const eventItem = eventData.data || eventData;
            setEvent(eventItem);
        } catch (error) {
            console.error('❌ Error fetching event:', error);
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm(`Are you sure you want to delete "${event?.title}"?`)) {
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/admin/event/delete/${event.id}`, {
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
            setTimeout(() => navigate('/admin/events'), 1500);
        } catch (error) {
            setMessage('Failed to delete event: ' + error.message);
        }
    };

    // Image URL helper
    const getEventImage = (imagePath) => {
        if (!imagePath) return null;
        
        const isLocal = window.location.hostname === 'localhost' || 
                        window.location.hostname === '127.0.0.1';
        
        const filename = imagePath.split('/').pop();
        
        if (isLocal) {
            return `/storage/events/${filename}`;
        } else {
            return `https://www.dolamichest.com/event_creation_images/${filename}`;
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

    if (loading) {
        return (
            <div className="events-container">
                <div className="loading">Loading event...</div>
            </div>
        );
    }

    if (!event && message) {
        return (
            <div className="events-container">
                <div className="page-header">
                    <div>
                        <Link to="/admin/events" className="btn-secondary">
                            ← Back to Events
                        </Link>
                        <h1>Event Not Found</h1>
                    </div>
                </div>
                <div className="message error">
                    {message}
                </div>
            </div>
        );
    }

    if (!event) {
        return (
            <div className="events-container">
                <div className="page-header">
                    <div>
                        <Link to="/admin/events" className="btn-secondary">
                            ← Back to Events
                        </Link>
                        <h1>Error</h1>
                    </div>
                </div>
                <div className="message error">
                    Event data could not be loaded
                </div>
            </div>
        );
    }

    return (
        <div className="events-container">
            <div className="page-header">
                <div>
                    <Link to="/admin/events" className="btn-secondary">
                        ← Back to Events
                    </Link>
                    <h1>{event.title}</h1>
                </div>
                <div className="actions">
                    <Link
                        to={`/admin/events/edit/${event.id}`}
                        className="btn-edit"
                    >
                        Edit
                    </Link>
                    <button
                        onClick={handleDelete}
                        className="btn-delete"
                    >
                        Delete
                    </button>
                </div>
            </div>

            {message && (
                <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
                    {message}
                </div>
            )}

            <div className="event-view-container">
                {/* Hero Section with Image */}
                <div className="event-hero">
                    {event.featured_image ? (
                        <div className="event-image-container">
                            <img 
                                src={getEventImage(event.featured_image)} 
                                alt={event.title}
                                className="event-hero-image"
                                onError={(e) => {
                                    console.log('Image failed to load:', e.target.src);
                                    e.target.onerror = null;
                                    e.target.src = 'https://via.placeholder.com/800x400?text=Event+Image';
                                }}
                            />
                        </div>
                    ) : (
                        <div className="event-image-placeholder">
                            <div className="placeholder-content">
                                <span>📅</span>
                                <p>No Image Available</p>
                            </div>
                        </div>
                    )}
                </div>

                <div className="event-details-grid">
                    {/* Main Content */}
                    <div className="event-main-content">
                        <section className="event-section">
                            <h2>Event Description</h2>
                            <div className="description-content">
                                <p className="short-description">{event.short_description}</p>
                                <div className="full-description">
                                    {event.description?.split('\n').map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))}
                                </div>
                            </div>
                        </section>

                        <section className="event-section">
                            <h2>Event Details</h2>
                            <div className="details-content">
                                {event.details?.split('\n').map((paragraph, index) => (
                                    <p key={index}>{paragraph}</p>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <div className="event-sidebar">
                        <div className="info-card">
                            <h3>Event Information</h3>
                            <div className="info-grid">
                                <div className="info-item">
                                    <span className="info-label">Start Date</span>
                                    <span className="info-value">{formatDate(event.start_date)}</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">End Date</span>
                                    <span className="info-value">{formatDate(event.end_date)}</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Location</span>
                                    <span className="info-value">{event.location}</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Price</span>
                                    <span className="info-value">{formatCurrency(event.event_fee)}</span>
                                </div>
                                {event.available_slots && (
                                    <div className="info-item">
                                        <span className="info-label">Available Slots</span>
                                        <span className="info-value">{event.available_slots}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ViewEvent;