// import React, { useState } from 'react';
// import './EventsBackend.css';

// const CreateEvent = () => {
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
//     const [errors, setErrors] = useState({});
//     const [loading, setLoading] = useState(false);
//     const [message, setMessage] = useState('');

//     // Maximum file size (2MB in bytes)
//     const MAX_FILE_SIZE = 2 * 1024 * 1024;

//     const handleChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleImageChange = (e) => {
//         const file = e.target.files[0];
        
//         if (file) {
//             // Check file size
//             if (file.size > MAX_FILE_SIZE) {
//                 setErrors({ 
//                     featured_image: ['File size must be less than 2MB'] 
//                 });
//                 setFeaturedImage(null);
//                 e.target.value = ''; // Clear the file input
//                 return;
//             }
            
//             // Check file type
//             const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif'];
//             if (!validTypes.includes(file.type)) {
//                 setErrors({ 
//                     featured_image: ['Please select a valid image file (JPEG, PNG, JPG, GIF)'] 
//                 });
//                 setFeaturedImage(null);
//                 e.target.value = '';
//                 return;
//             }
            
//             setFeaturedImage(file);
//             setErrors(prev => ({ ...prev, featured_image: undefined }));
//         }
//     };

//     const compressImage = (file, maxWidth = 1200, quality = 0.7) => {
//         return new Promise((resolve) => {
//             const reader = new FileReader();
//             reader.onload = (e) => {
//                 const img = new Image();
//                 img.onload = () => {
//                     const canvas = document.createElement('canvas');
//                     let { width, height } = img;
                    
//                     // Calculate new dimensions while maintaining aspect ratio
//                     if (width > maxWidth) {
//                         height = (height * maxWidth) / width;
//                         width = maxWidth;
//                     }
                    
//                     canvas.width = width;
//                     canvas.height = height;
                    
//                     const ctx = canvas.getContext('2d');
//                     ctx.drawImage(img, 0, 0, width, height);
                    
//                     canvas.toBlob(
//                         (blob) => {
//                             if (blob.size > MAX_FILE_SIZE) {
//                                 // If still too large, reduce quality further
//                                 canvas.toBlob(
//                                     (finalBlob) => resolve(finalBlob || blob),
//                                     'image/jpeg',
//                                     quality * 0.7 // Further reduce quality
//                                 );
//                             } else {
//                                 resolve(blob);
//                             }
//                         },
//                         'image/jpeg',
//                         quality
//                     );
//                 };
//                 img.src = e.target.result;
//             };
//             reader.readAsDataURL(file);
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setErrors({});
//         setMessage('');

//         try {
//             const token = localStorage.getItem('token');
//             if (!token) {
//                 throw new Error('No authentication token found');
//             }

//             const submitData = new FormData();

//             // Append form data
//             Object.keys(formData).forEach(key => {
//                 if (formData[key] !== null && formData[key] !== undefined && formData[key] !== '') {
//                     submitData.append(key, formData[key].toString());
//                 }
//             });

//             // Append compressed image if exists
//             if (featuredImage) {
//                 try {
//                     console.log('Original file size:', (featuredImage.size / 1024 / 1024).toFixed(2), 'MB');
//                     const compressedImage = await compressImage(featuredImage);
//                     console.log('Compressed file size:', (compressedImage.size / 1024 / 1024).toFixed(2), 'MB');
//                     submitData.append('featured_image', compressedImage, 'event-image.jpg');
//                 } catch (compressError) {
//                     console.warn('Image compression failed, using original:', compressError);
//                     submitData.append('featured_image', featuredImage);
//                 }
//             }

//             // Log form data size for debugging
//             let totalSize = 0;
//             for (let pair of submitData.entries()) {
//                 if (pair[1] instanceof File) {
//                     totalSize += pair[1].size;
//                 } else {
//                     totalSize += new Blob([pair[1]]).size;
//                 }
//             }
//             console.log('Total form data size:', (totalSize / 1024 / 1024).toFixed(2), 'MB');

//             const response = await fetch('/api/admin/event/create', {
//                 method: 'POST',
//                 headers: {
//                     'Authorization': `Bearer ${token}`

//                     // Don't set Content-Type for FormData - let browser set it with boundary
//                 },
//                 body: submitData

//             });

//             // Handle non-JSON responses (like PHP errors)
//             if (!response.ok) {
//                 const responseText = await response.text();
//                 console.error('Server response:', responseText);
                
//                 // Check for PHP size limit error
//                 if (responseText.includes('Content-Length') || responseText.includes('exceeds the limit')) {
//                     throw new Error(
//                         'File size too large. Please reduce image size or contact the super admin to increase server upload limits.'
//                     );
//                 }
                
//                 // Try to parse as JSON for validation errors
//                 try {
//                     const errorData = JSON.parse(responseText);
//                     throw new Error(errorData.message || errorData.errors || 'Failed to create event');
//                 } catch (parseError) {
//                     // If not JSON, use the raw text
//                     throw new Error(`Server error: ${responseText.substring(0, 200)}`);
//                 }
//             }

//             const data = await response.json();

//             setMessage('Event created successfully!');
//             setFormData({
//                 title: '',
//                 short_description: '',
//                 description: '',
//                 start_date: '',
//                 end_date: '',
//                 location: '',
//                 event_fee: '',
//                 available_slots: '',
//                 details: ''
//             });
//             setFeaturedImage(null);
//             // Clear file input
//             document.querySelector('input[type="file"]').value = '';

//         } catch (error) {
//             console.error('Create event error:', error);
//             if (error.message.includes('File size too large')) {
//                 setErrors({ 
//                     message: error.message,
//                     featured_image: ['Image file is too large. Please select a smaller image.']
//                 });
//             } else {
//                 setErrors({ message: error.message });
//             }
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="events-container">
//             <div className="events-form">
//                 <h2>Create New Event</h2>
                
//                 {/* Server Limit Warning */}
//                 <div className="server-warning">
//                     <strong>Note:</strong> Maximum image size allowed is 2MB. For larger files, please contact the super admin.
//                 </div>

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
//                         <label>Featured Image (Max 2MB)</label>
//                         <input
//                             type="file"
//                             accept="image/jpeg,image/png,image/jpg,image/gif"
//                             onChange={handleImageChange}
//                         />
//                         {errors.featured_image && <span className="error">{errors.featured_image[0]}</span>}
//                         {featuredImage && (
//                             <div className="file-info">
//                                 Selected: {featuredImage.name} ({(featuredImage.size / 1024 / 1024).toFixed(2)} MB)
//                             </div>
//                         )}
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

//                     <button type="submit" className="event-btn" disabled={loading}>
//                         {loading ? 'Creating Event...' : 'Create Event'}
//                     </button>

//                     {message && <div className="success-message">{message}</div>}
//                     {errors.message && <div className="error-message">{errors.message}</div>}
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default CreateEvent;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './EventsBackend.css';

const CreateEvent = () => {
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
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const navigate = useNavigate(); // Add this hook

    // Maximum file size (2MB in bytes)
    const MAX_FILE_SIZE = 2 * 1024 * 1024;

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        
        if (file) {
            // Check file size
            if (file.size > MAX_FILE_SIZE) {
                setErrors({ 
                    featured_image: ['File size must be less than 2MB'] 
                });
                setFeaturedImage(null);
                e.target.value = ''; // Clear the file input
                return;
            }
            
            // Check file type
            const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif'];
            if (!validTypes.includes(file.type)) {
                setErrors({ 
                    featured_image: ['Please select a valid image file (JPEG, PNG, JPG, GIF)'] 
                });
                setFeaturedImage(null);
                e.target.value = '';
                return;
            }
            
            setFeaturedImage(file);
            setErrors(prev => ({ ...prev, featured_image: undefined }));
        }
    };

    const compressImage = (file, maxWidth = 1200, quality = 0.7) => {
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    let { width, height } = img;
                    
                    // Calculate new dimensions while maintaining aspect ratio
                    if (width > maxWidth) {
                        height = (height * maxWidth) / width;
                        width = maxWidth;
                    }
                    
                    canvas.width = width;
                    canvas.height = height;
                    
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);
                    
                    canvas.toBlob(
                        (blob) => {
                            if (blob.size > MAX_FILE_SIZE) {
                                // If still too large, reduce quality further
                                canvas.toBlob(
                                    (finalBlob) => resolve(finalBlob || blob),
                                    'image/jpeg',
                                    quality * 0.7 // Further reduce quality
                                );
                            } else {
                                resolve(blob);
                            }
                        },
                        'image/jpeg',
                        quality
                    );
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        setMessage('');

        try {
            const token = localStorage.getItem('token');
            if (!token) {
                throw new Error('No authentication token found');
            }

            const submitData = new FormData();

            // Append form data
            Object.keys(formData).forEach(key => {
                if (formData[key] !== null && formData[key] !== undefined && formData[key] !== '') {
                    submitData.append(key, formData[key].toString());
                }
            });

            // Append compressed image if exists
            if (featuredImage) {
                try {
                    console.log('Original file size:', (featuredImage.size / 1024 / 1024).toFixed(2), 'MB');
                    const compressedImage = await compressImage(featuredImage);
                    console.log('Compressed file size:', (compressedImage.size / 1024 / 1024).toFixed(2), 'MB');
                    submitData.append('featured_image', compressedImage, 'event-image.jpg');
                } catch (compressError) {
                    console.warn('Image compression failed, using original:', compressError);
                    submitData.append('featured_image', featuredImage);
                }
            }

            // Log form data size for debugging
            let totalSize = 0;
            for (let pair of submitData.entries()) {
                if (pair[1] instanceof File) {
                    totalSize += pair[1].size;
                } else {
                    totalSize += new Blob([pair[1]]).size;
                }
            }
            console.log('Total form data size:', (totalSize / 1024 / 1024).toFixed(2), 'MB');

            const response = await fetch('/api/admin/event/create', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                    // Don't set Content-Type for FormData - let browser set it with boundary
                },
                body: submitData
            });

            // Handle non-JSON responses (like PHP errors)
            if (!response.ok) {
                const responseText = await response.text();
                console.error('Server response:', responseText);
                
                // Check for PHP size limit error
                if (responseText.includes('Content-Length') || responseText.includes('exceeds the limit')) {
                    throw new Error(
                        'File size too large. Please reduce image size or contact the super admin to increase server upload limits.'
                    );
                }
                
                // Try to parse as JSON for validation errors
                try {
                    const errorData = JSON.parse(responseText);
                    throw new Error(errorData.message || errorData.errors || 'Failed to create event');
                } catch (parseError) {
                    // If not JSON, use the raw text
                    throw new Error(`Server error: ${responseText.substring(0, 200)}`);
                }
            }

            const data = await response.json();

            setMessage('Event created successfully! Redirecting...');
            
            // Wait a moment to show success message, then redirect
            setTimeout(() => {
                navigate('/admin/events');
            }, 1500); // Redirect after 1.5 seconds

        } catch (error) {
            console.error('Create event error:', error);
            if (error.message.includes('File size too large')) {
                setErrors({ 
                    message: error.message,
                    featured_image: ['Image file is too large. Please select a smaller image.']
                });
            } else {
                setErrors({ message: error.message });
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="events-container">
            <div className="events-form">
                <h2>Create New Event</h2>
                
                {/* Server Limit Warning */}
                <div className="server-warning">
                    <strong>Note:</strong> Maximum image size allowed is 2MB. For larger files, please contact the super admin.
                </div>

                <form onSubmit={handleSubmit}>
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
                            {errors.title && <span className="error">{errors.title[0]}</span>}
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
                            {errors.location && <span className="error">{errors.location[0]}</span>}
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
                        {errors.short_description && <span className="error">{errors.short_description[0]}</span>}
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
                        {errors.description && <span className="error">{errors.description[0]}</span>}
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
                            {errors.start_date && <span className="error">{errors.start_date[0]}</span>}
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
                            {errors.end_date && <span className="error">{errors.end_date[0]}</span>}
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
                            {errors.event_fee && <span className="error">{errors.event_fee[0]}</span>}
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
                            {errors.available_slots && <span className="error">{errors.available_slots[0]}</span>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Featured Image (Max 2MB)</label>
                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/jpg,image/gif"
                            onChange={handleImageChange}
                        />
                        {errors.featured_image && <span className="error">{errors.featured_image[0]}</span>}
                        {featuredImage && (
                            <div className="file-info">
                                Selected: {featuredImage.name} ({(featuredImage.size / 1024 / 1024).toFixed(2)} MB)
                            </div>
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
                        />
                        {errors.details && <span className="error">{errors.details[0]}</span>}
                    </div>

                    <button type="submit" className="event-btn" disabled={loading}>
                        {loading ? 'Creating Event...' : 'Create Event'}
                    </button>

                    {message && <div className="success-message">{message}</div>}
                    {errors.message && <div className="error-message">{errors.message}</div>}
                </form>
            </div>
        </div>
    );
};

export default CreateEvent;