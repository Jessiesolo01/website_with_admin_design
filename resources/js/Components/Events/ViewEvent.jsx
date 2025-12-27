import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './EventsBackend.css';

const ViewEvent = () => {
    let paramsID = useParams();
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (paramsID.id) {
            fetchEvent();
        }
    }, [paramsID.id]);

    console.log("ParamsID(EventID): ", paramsID.id)

    const fetchEvent = async () => {
        const token = localStorage.getItem('token');
        try {
            const response = await fetch(`/api/admin/event/${paramsID.id}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                }
            });
            
            if (!response.ok) {
                throw new Error(`Failed to fetch event: ${response.status}`);
            }
            
            const eventData = await response.json();
            setEvent(eventData);
        } catch (error) {
            console.error('Error fetching event:', error);
            setError('Failed to load event: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatCurrency = (amount) => {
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

    if (error) {
        return (
            <div className="events-container">
                <div className="error-message">
                    <h2>Error</h2>
                    <p>{error}</p>
                    <button onClick={() => navigate('/admin/events')} className="btn-primary">
                        Back to Events
                    </button>
                </div>
            </div>
        );
    }

    if (!event) {
        return (
            <div className="events-container">
                <div className="error-message">
                    <h2>Event Not Found</h2>
                    <p>The event you're looking for doesn't exist.</p>
                    <button onClick={() => navigate('/admin/events')} className="btn-primary">
                        Back to Events
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="events-container">
            <div className="view-event-header">
                <div className="header-actions">
                    <button onClick={() => navigate('/admin/events')} className="back-btn">
                        ← Back to Events
                    </button>
                    <div className="action-buttons">
                        <Link to={`/admin/events/edit/${event.id}`} className="btn-edit">
                            Edit Event
                        </Link>
                        <Link to="/admin/events/create" className="btn-primary">
                            Create New Event
                        </Link>
                    </div>
                </div>
                <h1>{event.title}</h1>
            </div>

            <div className="event-view-container">
                {/* Hero Section with Image */}
                <div className="event-hero">
                    {event.featured_image ? (
                        <div className="event-image-container">
                            <img 
                                src={`/storage/${event.featured_image}`} 
                                alt={event.title}
                                className="event-hero-image"
                                onError={(e) => {
                                    e.target.src = `/${event.featured_image}`;
                                }}
                            />
                        </div>
                    ) : (
                        <div className="event-image-placeholder">
                            <div className="placeholder-content">
                                <i className="fas fa-calendar-alt"></i>
                                <p>No Image Available</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Event Details Grid */}
                <div className="event-details-grid">
                    {/* Main Content */}
                    <div className="event-main-content">
                        <section className="event-section">
                            <h2>Event Description</h2>
                            <div className="description-content">
                                <p className="short-description">{event.short_description}</p>
                                <div className="full-description">
                                    {event.description.split('\n').map((paragraph, index) => (
                                        <p key={index}>{paragraph}</p>
                                    ))}
                                </div>
                            </div>
                        </section>

                        <section className="event-section">
                            <h2>Event Details</h2>
                            <div className="details-content">
                                {event.details.split('\n').map((paragraph, index) => (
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
                                    <span className="info-label">
                                        <i className="fas fa-calendar"></i>
                                        Start Date
                                    </span>
                                    <span className="info-value">{formatDate(event.start_date)}</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">
                                        <i className="fas fa-calendar-check"></i>
                                        End Date
                                    </span>
                                    <span className="info-value">{formatDate(event.end_date)}</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">
                                        <i className="fas fa-map-marker-alt"></i>
                                        Location
                                    </span>
                                    <span className="info-value">{event.location}</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">
                                        <i className="fas fa-tag"></i>
                                        Price
                                    </span>
                                    <span className="info-value">
                                        {event.event_fee ? formatCurrency(event.event_fee) : 'Free'}
                                    </span>
                                </div>
                                {event.available_slots && (
                                    <div className="info-item">
                                        <span className="info-label">
                                            <i className="fas fa-users"></i>
                                            Available Slots
                                        </span>
                                        <span className="info-value">{event.available_slots}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="action-card">
                            <h3>Quick Actions</h3>
                            <div className="action-buttons-vertical">
                                <Link to={`/admin/events/edit/${event.id}`} className="btn-edit full-width">
                                    <i className="fas fa-edit"></i>
                                    Edit Event
                                </Link>
                                <button 
                                    onClick={() => navigate('/admin/events')}
                                    className="btn-secondary full-width"
                                >
                                    <i className="fas fa-list"></i>
                                    Back to List
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ViewEvent