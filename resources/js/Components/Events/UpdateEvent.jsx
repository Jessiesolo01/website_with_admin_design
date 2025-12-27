// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import './EventsBackend.css';

// const UpdateEvent = () => {
//     const { id } = useParams();
//     const navigate = useNavigate();
//     const [formData, setFormData] = useState({
//         title: '',
//         short_description: '',
//         description: '',
//         start_date: '',
//         end_date: '',
//         location: '',
//         event_fee: '',
//         available_slots: '',
//         details: ''
//     });
//     const [featuredImage, setFeaturedImage] = useState(null);
//     const [currentImage, setCurrentImage] = useState('');
//     const [errors, setErrors] = useState({});
//     const [loading, setLoading] = useState(false);
//     const [message, setMessage] = useState('');

//     useEffect(() => {
//         fetchEvent();
//     }, [id]);

//     const fetchEvent = async () => {
//         const token = localStorage.getItem('token');
//         try {
//             const response = await fetch(`/api/admin/event/${id}`, {
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Accept': 'application/json',
//                 }
//             });
//             const data = await response.json();
//             if (response.ok) {
//                 setFormData({
//                     title: data.title,
//                     short_description: data.short_description,
//                     description: data.description,
//                     start_date: data.start_date?.split(' ')[0] + 'T' + data.start_date?.split(' ')[1],
//                     end_date: data.end_date?.split(' ')[0] + 'T' + data.end_date?.split(' ')[1],
//                     location: data.location,
//                     event_fee: data.event_fee || '',
//                     available_slots: data.available_slots || '',
//                     details: data.details
//                 });
//                 setCurrentImage(data.featured_image || '');
//             }
//         } catch (error) {
//             setErrors({ message: 'Failed to load event' });
//         }
//     };

//     const handleChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleImageChange = (e) => {
//         setFeaturedImage(e.target.files[0]);
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setErrors({});
//         setMessage('');

//         const token = localStorage.getItem('token');
//         const submitData = new FormData();

//         // Append form data
//         Object.keys(formData).forEach(key => {
//             if (formData[key] !== '') {
//                 submitData.append(key, formData[key]);
//             }
//         });

//         // Append image if changed
//         if (featuredImage) {
//             submitData.append('featured_image', featuredImage);
//         }

//         try {
//             const response = await fetch(`/api/events/update/${id}`, {
//                 method: 'PUT',
//                 headers: {
//                     'Authorization': `Bearer ${token}`
//                 },
//                 body: submitData
//             });

//             const data = await response.json();

//             if (response.ok) {
//                 setMessage('Event updated successfully!');
//                 setTimeout(() => {
//                     navigate('/events');
//                 }, 1500);
//             } else {
//                 setErrors(data.errors || { message: 'Failed to update event' });
//             }
//         } catch (error) {
//             setErrors({ message: 'Network error. Please try again.' });
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="events-container">
//             <div className="events-form">
//                 <h2>Update Event</h2>
//                 <form onSubmit={handleSubmit}>
//                     {/* Same form structure as CreateEvent.jsx */}
//                     <div className="form-row">
//                         <div className="form-group">
//                             <label>Event Title *</label>
//                             <input
//                                 type="text"
//                                 name="title"
//                                 value={formData.title}
//                                 onChange={handleChange}
//                                 required
//                             />
//                             {errors.title && <span className="error">{errors.title[0]}</span>}
//                         </div>

//                         <div className="form-group">
//                             <label>Location *</label>
//                             <input
//                                 type="text"
//                                 name="location"
//                                 value={formData.location}
//                                 onChange={handleChange}
//                                 required
//                             />
//                             {errors.location && <span className="error">{errors.location[0]}</span>}
//                         </div>
//                     </div>

//                     <div className="form-group">
//                         <label>Short Description *</label>
//                         <textarea
//                             name="short_description"
//                             value={formData.short_description}
//                             onChange={handleChange}
//                             rows="3"
//                             maxLength="500"
//                             required
//                         />
//                         {errors.short_description && <span className="error">{errors.short_description[0]}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Full Description *</label>
//                         <textarea
//                             name="description"
//                             value={formData.description}
//                             onChange={handleChange}
//                             rows="5"
//                             required
//                         />
//                         {errors.description && <span className="error">{errors.description[0]}</span>}
//                     </div>

//                     <div className="form-row">
//                         <div className="form-group">
//                             <label>Start Date *</label>
//                             <input
//                                 type="datetime-local"
//                                 name="start_date"
//                                 value={formData.start_date}
//                                 onChange={handleChange}
//                                 required
//                             />
//                             {errors.start_date && <span className="error">{errors.start_date[0]}</span>}
//                         </div>

//                         <div className="form-group">
//                             <label>End Date *</label>
//                             <input
//                                 type="datetime-local"
//                                 name="end_date"
//                                 value={formData.end_date}
//                                 onChange={handleChange}
//                                 required
//                             />
//                             {errors.end_date && <span className="error">{errors.end_date[0]}</span>}
//                         </div>
//                     </div>

//                     <div className="form-row">
//                         <div className="form-group">
//                             <label>Event Fee ($)</label>
//                             <input
//                                 type="number"
//                                 name="event_fee"
//                                 value={formData.event_fee}
//                                 onChange={handleChange}
//                                 min="0"
//                                 step="0.01"
//                             />
//                             {errors.event_fee && <span className="error">{errors.event_fee[0]}</span>}
//                         </div>

//                         <div className="form-group">
//                             <label>Available Slots</label>
//                             <input
//                                 type="number"
//                                 name="available_slots"
//                                 value={formData.available_slots}
//                                 onChange={handleChange}
//                                 min="1"
//                             />
//                             {errors.available_slots && <span className="error">{errors.available_slots[0]}</span>}
//                         </div>
//                     </div>

//                     <div className="form-group">
//                         <label>Featured Image</label>
//                         {currentImage && (
//                             <div className="current-image">
//                                 <p>Current Image:</p>
//                                 <img src={`/storage/${currentImage}`} alt="Current" width="100" />
//                             </div>
//                         )}
//                         <input
//                             type="file"
//                             accept="image/*"
//                             onChange={handleImageChange}
//                         />
//                         {errors.featured_image && <span className="error">{errors.featured_image[0]}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Event Details *</label>
//                         <textarea
//                             name="details"
//                             value={formData.details}
//                             onChange={handleChange}
//                             rows="6"
//                             required
//                         />
//                         {errors.details && <span className="error">{errors.details[0]}</span>}
//                     </div>

//                     <div className="form-actions">
//                         <button type="button" className="cancel-btn" onClick={() => navigate('/events')}>
//                             Cancel
//                         </button>
//                         <button type="submit" className="event-btn" disabled={loading}>
//                             {loading ? 'Updating...' : 'Update Event'}
//                         </button>
//                     </div>

//                     {message && <div className="success-message">{message}</div>}
//                     {errors.message && <div className="error-message">{errors.message}</div>}
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default UpdateEvent;


import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './EventsBackend.css';

const UpdateEvent = () => {
    const { id } = useParams();
        // const [user, setUser] = useState(null);
    
    const navigate = useNavigate();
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

    useEffect(() => {
        // Check if id exists before fetching
        if (id) {
            fetchEvent();
        } else {
            setErrors({ message: 'Event ID is missing' });
            setFetchLoading(false);
        }
    }, [id]);

    const fetchEvent = async () => {
        const token = localStorage.getItem('token');
        try {
            console.log('Fetching event with ID:', id);
            
            if (!id) {
                throw new Error('Event ID is undefined');
            }

            const response = await fetch(`/api/admin/event/${id}`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                }
            });
            
            console.log('Response status:', response.status);
            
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
            // Format dates for datetime-local input
            const formatDateForInput = (dateString) => {
                if (!dateString) return '';
                try {
                    const date = new Date(dateString);
                    // Handle timezone offset
                    const timezoneOffset = date.getTimezoneOffset() * 60000;
                    const adjustedDate = new Date(date.getTime() - timezoneOffset);
                    return adjustedDate.toISOString().slice(0, 16);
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
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFeaturedImage(file);
            setErrors(prev => ({ ...prev, featured_image: undefined }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        setMessage('');

        // Check if id exists
        if (!id) {
            setErrors({ message: 'Event ID is missing' });
            setLoading(false);
            return;
        }

        const token = localStorage.getItem('token');
        const submitData = new FormData();

        // Append all form data
        Object.keys(formData).forEach(key => {
            if (formData[key] !== null && formData[key] !== undefined) {
                submitData.append(key, formData[key]);
            }
        });

        // Append image if changed
        if (featuredImage) {
            submitData.append('featured_image', featuredImage);
        }

        // Add PUT method for Laravel to recognize
        submitData.append('_method', 'PUT');

        try {
            console.log('Updating event with ID:', id);
            
            const response = await fetch(`/api/admin/event/update/${id}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                },
                body: submitData
            });

            console.log('Update response status:', response.status);

            if (!response.ok) {
                throw new Error(`Update failed: ${response.status}`);
            }

            const data = await response.json();
            console.log('Update success:', data);
            setMessage('Event updated successfully!');
            setTimeout(() => navigate('/admin/events'), 1500);

        } catch (error) {
            console.error('Update error:', error);
            setErrors({ message: error.message || 'Network error. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    if (fetchLoading) {
        return <div className="loading">Loading event...</div>;
    }

    if (!id) {
        return (
            <div className="events-container">
                <div className="error-message">
                    <h2>Error</h2>
                    <p>Event ID is missing. Please go back and try again.</p>
                    <button onClick={() => navigate('/admin/events')} className="cancel-btn">
                        Back to Events
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="events-container">
            <div className="events-form">
                <h2>Update Event (ID: {id})</h2>
                
                {errors.message && (
                    <div className="error-message">
                        {errors.message}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {/* Your form JSX remains the same */}
                    <div className="form-row">
                        <div className="form-group">
                            <label>Event Title *</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                            {errors.title && <span className="error">{errors.title}</span>}
                        </div>

                        <div className="form-group">
                            <label>Location *</label>
                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                required
                            />
                            {errors.location && <span className="error">{errors.location}</span>}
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
                        />
                        {errors.short_description && <span className="error">{errors.short_description}</span>}
                    </div>

                    <div className="form-group">
                        <label>Full Description *</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="5"
                            required
                        />
                        {errors.description && <span className="error">{errors.description}</span>}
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
                            />
                            {errors.start_date && <span className="error">{errors.start_date}</span>}
                        </div>

                        <div className="form-group">
                            <label>End Date *</label>
                            <input
                                type="datetime-local"
                                name="end_date"
                                value={formData.end_date}
                                onChange={handleChange}
                                required
                            />
                            {errors.end_date && <span className="error">{errors.end_date}</span>}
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
                            />
                            {errors.event_fee && <span className="error">{errors.event_fee}</span>}
                        </div>

                        <div className="form-group">
                            <label>Available Slots</label>
                            <input
                                type="number"
                                name="available_slots"
                                value={formData.available_slots}
                                onChange={handleChange}
                                min="1"
                            />
                            {errors.available_slots && <span className="error">{errors.available_slots}</span>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Featured Image</label>
                        {currentImage && (
                            <div className="current-image">
                                <p>Current Image:</p>
                                <img 
                                    src={`/storage/${currentImage}`} 
                                    alt="Current event" 
                                    style={{ maxWidth: '200px', maxHeight: '150px' }} 
                                    onError={(e) => {
                                        console.log('Image load error, trying alternative path');
                                        e.target.src = `/${currentImage}`;
                                    }}
                                />
                            </div>
                        )}
                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/jpg,image/gif"
                            onChange={handleImageChange}
                        />
                        <small>Select a new image to replace the current one</small>
                        {errors.featured_image && <span className="error">{errors.featured_image}</span>}
                    </div>

                    <div className="form-group">
                        <label>Event Details *</label>
                        <textarea
                            name="details"
                            value={formData.details}
                            onChange={handleChange}
                            rows="6"
                            required
                        />
                        {errors.details && <span className="error">{errors.details}</span>}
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

                    {message && <div className="success-message">{message}</div>}
                </form>
            </div>
        </div>
    );
};

export default UpdateEvent;


// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import './EventsBackend.css';

// const UpdateEvent = () => {
//     const { id } = useParams();
//     const navigate = useNavigate();
//     const [formData, setFormData] = useState({
//         title: '',
//         short_description: '',
//         description: '',
//         start_date: '',
//         end_date: '',
//         location: '',
//         event_fee: '',
//         available_slots: '',
//         details: ''
//     });
//     const [featuredImage, setFeaturedImage] = useState(null);
//     const [currentImage, setCurrentImage] = useState('');
//     const [errors, setErrors] = useState({});
//     const [loading, setLoading] = useState(false);
//     const [message, setMessage] = useState('');
//     const [fetchLoading, setFetchLoading] = useState(true);

//     useEffect(() => {
//         fetchEvent();
//     }, [id]);

//     const fetchEvent = async () => {
//         const token = localStorage.getItem('token');
//         try {
//             const response = await fetch(`/api/admin/event/${id}`, {
//                 method: 'GET',
//                 headers: {
//                     'Authorization': `Bearer ${token}`
//                 }
//             });
            
//             if (!response.ok) {
//                 throw new Error(`Failed to fetch event: ${response.status}`);
//             }
            
//             const data = await response.json();
//             console.log('Fetched event data:', data); // Debug log
            
//             if (data) {
//                 // Format dates for datetime-local input
//                 const formatDateForInput = (dateString) => {
//                     if (!dateString) return '';
//                     const date = new Date(dateString);
//                     return date.toISOString().slice(0, 16);
//                 };

//                 setFormData({
//                     title: data.title || '',
//                     short_description: data.short_description || '',
//                     description: data.description || '',
//                     start_date: formatDateForInput(data.start_date),
//                     end_date: formatDateForInput(data.end_date),
//                     location: data.location || '',
//                     event_fee: data.event_fee || '',
//                     available_slots: data.available_slots || '',
//                     details: data.details || ''
//                 });
                
//                 if (data.featured_image) {
//                     setCurrentImage(data.featured_image);
//                 }
//             }
//         } catch (error) {
//             console.error('Error fetching event:', error);
//             setErrors({ message: 'Failed to load event: ' + error.message });
//         } finally {
//             setFetchLoading(false);
//         }
//     };

//     const handleChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleImageChange = (e) => {
//         const file = e.target.files[0];
//         if (file) {
//             setFeaturedImage(file);
//             // Clear any previous image errors
//             setErrors(prev => ({ ...prev, featured_image: undefined }));
//         }
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setErrors({});
//         setMessage('');

//         const token = localStorage.getItem('token');
//         const submitData = new FormData();

//         // Append all form data
//         Object.keys(formData).forEach(key => {
//             if (formData[key] !== null && formData[key] !== undefined) {
//                 submitData.append(key, formData[key]);
//             }
//         });

//         // Append image if changed
//         if (featuredImage) {
//             submitData.append('featured_image', featuredImage);
//         }

//         // Add PUT method for Laravel to recognize
//         submitData.append('_method', 'POST');

//         try {
//             const response = await fetch(`/api/admin/event/update/${id}`, {
//                 method: 'POST', // Use POST with _method=PUT for Laravel
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Accept': 'application/json',
//                 },
//                 body: submitData
//             });

//             const responseText = await response.text();
//             console.log('Update response:', responseText); // Debug log

//             let data;
//             try {
//                 data = JSON.parse(responseText);
//             } catch (parseError) {
//                 throw new Error('Invalid JSON response from server');
//             }

//             if (response.ok) {
//                 setMessage('Event updated successfully!');
//                 setTimeout(() => {
//                     navigate('/admin/events');
//                 }, 1500);
//             } else {
//                 setErrors(data.errors || { message: data.message || 'Failed to update event' });
//             }
//         } catch (error) {
//             console.error('Update error:', error);
//             setErrors({ message: error.message || 'Network error. Please try again.' });
//         } finally {
//             setLoading(false);
//         }
//     };

//     if (fetchLoading) {
//         return <div className="loading">Loading event...</div>;
//     }

//     return (
//         <div className="events-container">
//             <div className="events-form">
//                 <h2>Update Event</h2>
                
//                 {errors.message && <div className="error-message">{errors.message}</div>}

//                 <form onSubmit={handleSubmit}>
//                     <div className="form-row">
//                         <div className="form-group">
//                             <label>Event Title *</label>
//                             <input
//                                 type="text"
//                                 name="title"
//                                 value={formData.title}
//                                 onChange={handleChange}
//                                 required
//                             />
//                             {errors.title && <span className="error">{errors.title}</span>}
//                         </div>

//                         <div className="form-group">
//                             <label>Location *</label>
//                             <input
//                                 type="text"
//                                 name="location"
//                                 value={formData.location}
//                                 onChange={handleChange}
//                                 required
//                             />
//                             {errors.location && <span className="error">{errors.location}</span>}
//                         </div>
//                     </div>

//                     <div className="form-group">
//                         <label>Short Description *</label>
//                         <textarea
//                             name="short_description"
//                             value={formData.short_description}
//                             onChange={handleChange}
//                             rows="3"
//                             maxLength="500"
//                             required
//                         />
//                         {errors.short_description && <span className="error">{errors.short_description}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Full Description *</label>
//                         <textarea
//                             name="description"
//                             value={formData.description}
//                             onChange={handleChange}
//                             rows="5"
//                             required
//                         />
//                         {errors.description && <span className="error">{errors.description}</span>}
//                     </div>

//                     <div className="form-row">
//                         <div className="form-group">
//                             <label>Start Date *</label>
//                             <input
//                                 type="datetime-local"
//                                 name="start_date"
//                                 value={formData.start_date}
//                                 onChange={handleChange}
//                                 required
//                             />
//                             {errors.start_date && <span className="error">{errors.start_date}</span>}
//                         </div>

//                         <div className="form-group">
//                             <label>End Date *</label>
//                             <input
//                                 type="datetime-local"
//                                 name="end_date"
//                                 value={formData.end_date}
//                                 onChange={handleChange}
//                                 required
//                             />
//                             {errors.end_date && <span className="error">{errors.end_date}</span>}
//                         </div>
//                     </div>

//                     <div className="form-row">
//                         <div className="form-group">
//                             <label>Event Fee ($)</label>
//                             <input
//                                 type="number"
//                                 name="event_fee"
//                                 value={formData.event_fee}
//                                 onChange={handleChange}
//                                 min="0"
//                                 step="0.01"
//                             />
//                             {errors.event_fee && <span className="error">{errors.event_fee}</span>}
//                         </div>

//                         <div className="form-group">
//                             <label>Available Slots</label>
//                             <input
//                                 type="number"
//                                 name="available_slots"
//                                 value={formData.available_slots}
//                                 onChange={handleChange}
//                                 min="1"
//                             />
//                             {errors.available_slots && <span className="error">{errors.available_slots}</span>}
//                         </div>
//                     </div>

//                     <div className="form-group">
//                         <label>Featured Image</label>
//                         {currentImage && (
//                             <div className="current-image">
//                                 <p>Current Image:</p>
//                                 <img 
//                                     src={`/storage/${currentImage}`} 
//                                     alt="Current event" 
//                                     style={{ maxWidth: '200px', maxHeight: '150px' }} 
//                                 />
//                             </div>
//                         )}
//                         <input
//                             type="file"
//                             accept="image/jpeg,image/png,image/jpg,image/gif"
//                             onChange={handleImageChange}
//                         />
//                         <small>Select a new image to replace the current one</small>
//                         {errors.featured_image && <span className="error">{errors.featured_image}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Event Details *</label>
//                         <textarea
//                             name="details"
//                             value={formData.details}
//                             onChange={handleChange}
//                             rows="6"
//                             required
//                         />
//                         {errors.details && <span className="error">{errors.details}</span>}
//                     </div>

//                     <div className="form-actions">
//                         <button 
//                             type="button" 
//                             className="cancel-btn" 
//                             onClick={() => navigate('/admin/events')}
//                             disabled={loading}
//                         >
//                             Cancel
//                         </button>
//                         <button 
//                             type="submit" 
//                             className="event-btn" 
//                             disabled={loading}
//                         >
//                             {loading ? 'Updating...' : 'Update Event'}
//                         </button>
//                     </div>

//                     {message && <div className="success-message">{message}</div>}
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default UpdateEvent;