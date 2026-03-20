import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import './EventsBackend.css';

const UpdateEvent = () => {
    const params = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    
    // Extract ID using multiple methods
    let extractedId = params.id;
    
    if (!extractedId) {
        const matches = location.pathname.match(/\/admin\/events\/(?:edit|update)\/(\d+)/);
        if (matches && matches[1]) {
            extractedId = matches[1];
        }
    }
    
    const [formData, setFormData] = useState({
        title: '',
        short_description: '',
        description: '',
        start_date: '',
        end_date: '',
        location: '',
        event_fee: '',
        available_slots: '',
        details: ''
    });
    const [featuredImage, setFeaturedImage] = useState(null);
    const [currentImage, setCurrentImage] = useState('');
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [fetchLoading, setFetchLoading] = useState(true);
    const [validationErrors, setValidationErrors] = useState({});

    useEffect(() => {
        console.log('📍 UpdateEvent Debug:', {
            pathname: location.pathname,
            params: params,
            extractedId: extractedId
        });
    }, [location.pathname, params]);

    useEffect(() => {
        if (extractedId) {
            fetchEvent(extractedId);
        } else {
            setErrors({ message: 'Event ID is missing from URL' });
            setFetchLoading(false);
        }
    }, [extractedId]);

    const fetchEvent = async (eventId) => {
        const token = localStorage.getItem('token');
        
        if (!token) {
            setErrors({ message: 'No authentication token found. Please log in again.' });
            setFetchLoading(false);
            setTimeout(() => navigate('/admin/login'), 2000);
            return;
        }
        
        try {
            console.log(`Fetching event with ID: ${eventId}`);
            
            const response = await fetch(`/api/admin/event/${eventId}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                }
            });
            
            console.log('Response status:', response.status);
            
            if (response.status === 401) {
                setErrors({ message: 'Unauthorized. Please log in again.' });
                setTimeout(() => navigate('/admin/login'), 2000);
                return;
            }
            
            if (response.status === 404) {
                setErrors({ message: `Event with ID ${eventId} not found` });
                return;
            }
            
            if (!response.ok) {
                throw new Error(`Failed to fetch event: ${response.status}`);
            }
            
            const data = await response.json();
            console.log('Fetched event data:', data);
            populateFormData(data);
            
        } catch (error) {
            console.error('Error fetching event:', error);
            setErrors({ message: 'Failed to load event: ' + error.message });
        } finally {
            setFetchLoading(false);
        }
    };

    const populateFormData = (data) => {
        if (data) {
            const formatDateForInput = (dateString) => {
                if (!dateString) return '';
                try {
                    const date = new Date(dateString);
                    const year = date.getFullYear();
                    const month = String(date.getMonth() + 1).padStart(2, '0');
                    const day = String(date.getDate()).padStart(2, '0');
                    const hours = String(date.getHours()).padStart(2, '0');
                    const minutes = String(date.getMinutes()).padStart(2, '0');
                    return `${year}-${month}-${day}T${hours}:${minutes}`;
                } catch (e) {
                    console.error('Date formatting error:', e);
                    return '';
                }
            };

            setFormData({
                title: data.title || '',
                short_description: data.short_description || '',
                description: data.description || '',
                start_date: formatDateForInput(data.start_date),
                end_date: formatDateForInput(data.end_date),
                location: data.location || '',
                event_fee: data.event_fee || '',
                available_slots: data.available_slots || '',
                details: data.details || ''
            });
            
            if (data.featured_image) {
                setCurrentImage(data.featured_image);
            }
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // Clear validation error for this field
        if (validationErrors[name]) {
            setValidationErrors(prev => ({
                ...prev,
                [name]: null
            }));
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFeaturedImage(file);
            // Clear any previous image errors
            if (validationErrors.featured_image) {
                setValidationErrors(prev => ({
                    ...prev,
                    featured_image: null
                }));
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        setValidationErrors({});
        setMessage('');

        if (!extractedId) {
            setErrors({ message: 'Event ID is missing' });
            setLoading(false);
            return;
        }

        const token = localStorage.getItem('token');
        
        if (!token) {
            setErrors({ message: 'No authentication token found' });
            setLoading(false);
            return;
        }
        
        // Create FormData for multipart/form-data
        const submitData = new FormData();

        // Append all form fields - only if they have values
        Object.keys(formData).forEach(key => {
            if (formData[key] !== null && formData[key] !== undefined && formData[key] !== '') {
                submitData.append(key, formData[key]);
            }
        });

        // Append image if changed
        if (featuredImage) {
            submitData.append('featured_image', featuredImage);
        }

        // Add _method field for Laravel to recognize as PUT
        submitData.append('_method', 'PUT');

        // Log FormData contents for debugging
        console.log('📤 Submitting FormData:');
        for (let pair of submitData.entries()) {
            if (pair[0] === 'featured_image') {
                console.log(pair[0], pair[1] ? pair[1].name : 'null');
            } else {
                console.log(pair[0], pair[1]);
            }
        }

        try {
            console.log(`Updating event with ID: ${extractedId}`);
            
            const response = await fetch(`/api/admin/event/update/${extractedId}`, {
                method: 'POST', // Using POST with _method=PUT for file uploads
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                    // Don't set Content-Type header - browser will set it with boundary for FormData
                },
                body: submitData
            });

            console.log('Update response status:', response.status);

            if (response.status === 422) {
                const errorData = await response.json();
                console.log('Validation errors:', errorData);
                if (errorData.errors) {
                    setValidationErrors(errorData.errors);
                    // Flatten error messages for display
                    const errorMessages = Object.values(errorData.errors).flat().join(', ');
                    setErrors({ message: errorMessages || 'Validation failed' });
                }
                return;
            }

            if (response.status === 401) {
                setErrors({ message: 'Unauthorized. Please log in again.' });
                setTimeout(() => navigate('/admin/login'), 2000);
                return;
            }

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `Update failed: ${response.status}`);
            }

            const data = await response.json();
            console.log('Update success:', data);
            setMessage('Event updated successfully!');
            
            // Show success message and redirect
            setTimeout(() => navigate('/admin/events'), 1500);

        } catch (error) {
            console.error('Update error:', error);
            setErrors({ message: error.message || 'Network error. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    // Image URL helper
    const getImageUrl = (imagePath) => {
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

    if (fetchLoading) {
        return (
            <div className="events-container">
                <div className="loading">Loading event...</div>
            </div>
        );
    }

    if (!extractedId) {
        return (
            <div className="events-container">
                <div className="error-message">
                    <h2>Error</h2>
                    <p>Event ID is missing from the URL. Please go back and try again.</p>
                    <button onClick={() => navigate('/admin/events')} className="btn-secondary">
                        Back to Events
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="events-container">
            <div className="events-form">
                <h2>Update Event (ID: {extractedId})</h2>
                
                {errors.message && (
                    <div className="error-message">
                        {errors.message}
                    </div>
                )}

                {message && (
                    <div className="success-message">
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} encType="multipart/form-data">
                    <div className="form-row">
                        <div className="form-group">
                            <label>Event Title *</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                className={validationErrors.title ? 'error' : ''}
                            />
                            {validationErrors.title && (
                                <span className="error">{validationErrors.title[0]}</span>
                            )}
                        </div>

                        <div className="form-group">
                            <label>Location *</label>
                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                className={validationErrors.location ? 'error' : ''}
                            />
                            {validationErrors.location && (
                                <span className="error">{validationErrors.location[0]}</span>
                            )}
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Short Description *</label>
                        <textarea
                            name="short_description"
                            value={formData.short_description}
                            onChange={handleChange}
                            rows="3"
                            maxLength="500"
                            required
                            disabled={loading}
                            className={validationErrors.short_description ? 'error' : ''}
                        />
                        {validationErrors.short_description && (
                            <span className="error">{validationErrors.short_description[0]}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label>Full Description *</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="5"
                            required
                            disabled={loading}
                            className={validationErrors.description ? 'error' : ''}
                        />
                        {validationErrors.description && (
                            <span className="error">{validationErrors.description[0]}</span>
                        )}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Start Date *</label>
                            <input
                                type="datetime-local"
                                name="start_date"
                                value={formData.start_date}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                className={validationErrors.start_date ? 'error' : ''}
                            />
                            {validationErrors.start_date && (
                                <span className="error">{validationErrors.start_date[0]}</span>
                            )}
                        </div>

                        <div className="form-group">
                            <label>End Date *</label>
                            <input
                                type="datetime-local"
                                name="end_date"
                                value={formData.end_date}
                                onChange={handleChange}
                                required
                                disabled={loading}
                                className={validationErrors.end_date ? 'error' : ''}
                            />
                            {validationErrors.end_date && (
                                <span className="error">{validationErrors.end_date[0]}</span>
                            )}
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Event Fee ($)</label>
                            <input
                                type="number"
                                name="event_fee"
                                value={formData.event_fee}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                                disabled={loading}
                                className={validationErrors.event_fee ? 'error' : ''}
                            />
                            {validationErrors.event_fee && (
                                <span className="error">{validationErrors.event_fee[0]}</span>
                            )}
                        </div>

                        <div className="form-group">
                            <label>Available Slots</label>
                            <input
                                type="number"
                                name="available_slots"
                                value={formData.available_slots}
                                onChange={handleChange}
                                min="1"
                                disabled={loading}
                                className={validationErrors.available_slots ? 'error' : ''}
                            />
                            {validationErrors.available_slots && (
                                <span className="error">{validationErrors.available_slots[0]}</span>
                            )}
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Featured Image</label>
                        {currentImage && (
                            <div className="current-image">
                                <p>Current Image:</p>
                                <img 
                                    src={getImageUrl(currentImage)} 
                                    alt="Current event" 
                                    style={{ maxWidth: '200px', maxHeight: '150px', objectFit: 'contain' }} 
                                    onError={(e) => {
                                        console.log('Image load error');
                                        e.target.src = 'https://via.placeholder.com/200x150?text=Image+Not+Found';
                                    }}
                                />
                            </div>
                        )}
                        <input
                            type="file"
                            name="featured_image"
                            accept="image/jpeg,image/png,image/jpg,image/gif"
                            onChange={handleImageChange}
                            disabled={loading}
                        />
                        <small className="file-info">Select a new image to replace the current one (Max: 2MB, jpeg/png/jpg/gif)</small>
                        {validationErrors.featured_image && (
                            <span className="error">{validationErrors.featured_image[0]}</span>
                        )}
                    </div>

                    <div className="form-group">
                        <label>Event Details *</label>
                        <textarea
                            name="details"
                            value={formData.details}
                            onChange={handleChange}
                            rows="6"
                            required
                            disabled={loading}
                            className={validationErrors.details ? 'error' : ''}
                        />
                        {validationErrors.details && (
                            <span className="error">{validationErrors.details[0]}</span>
                        )}
                    </div>

                    <div className="form-actions">
                        <button 
                            type="button" 
                            className="cancel-btn" 
                            onClick={() => navigate('/admin/events')}
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            className="event-btn" 
                            disabled={loading}
                        >
                            {loading ? 'Updating...' : 'Update Event'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateEvent;
