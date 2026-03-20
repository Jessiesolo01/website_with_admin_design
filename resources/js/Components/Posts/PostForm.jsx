import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import './PostsBackend.css';

const PostForm = () => {
    const params = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    
    // Extract ID using multiple methods
    let extractedId = params.id;
    
    // If params.id is undefined, try to extract from the pathname
    if (!extractedId) {
        const matches = location.pathname.match(/\/admin\/posts\/(?:edit|view)\/(\d+)/);
        if (matches && matches[1]) {
            extractedId = matches[1];
        }
    }
    
    // Check if we're in edit mode by looking at the path
    const isEdit = location.pathname.includes('/edit/') || (extractedId && location.pathname.includes('/posts/'));
    
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        author: '',
        link: '',
        published_at: ''
    });
    const [loading, setLoading] = useState(false);
    const [loadingData, setLoadingData] = useState(false);
    const [message, setMessage] = useState('');
    const [validationErrors, setValidationErrors] = useState({});

    // Debug log
    useEffect(() => {
        console.log('📍 PostForm Debug:', {
            pathname: location.pathname,
            params: params,
            extractedId: extractedId,
            isEdit: isEdit,
            fullUrl: window.location.href
        });
    }, [location.pathname, params, extractedId]);

    useEffect(() => {
        if (isEdit && extractedId) {
            fetchPost(extractedId);
        }
    }, [extractedId, isEdit]);

    // Function to GET a single post for editing
    const fetchPost = async (postId) => {
        try {
            setLoadingData(true);
            const token = localStorage.getItem('token');
            
            if (!token) {
                setMessage('No authentication token found. Please log in again.');
                setLoadingData(false);
                return;
            }
            
            console.log(`📡 Fetching post from: /api/admin/posts/${postId}`);
            
            const response = await fetch(`/api/admin/posts/${postId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                }
            });

            console.log('📡 Response status:', response.status);

            if (response.status === 401) {
                setMessage('Unauthorized. Please log in again.');
                setTimeout(() => navigate('/admin/login'), 2000);
                return;
            }

            if (response.status === 404) {
                setMessage(`Post with ID ${postId} not found`);
                return;
            }
            
            if (!response.ok) {
                const errorText = await response.text();
                console.error('📡 Error response:', errorText);
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const result = await response.json();
            console.log('📡 Post data received:', result);
            
            // Check the structure - your API might wrap data differently
            const postData = result.data || result;
            
            setFormData({
                title: postData.title || '',
                description: postData.description || '',
                author: postData.author || '',
                link: postData.link || '',
                published_at: postData.published_at ? postData.published_at.split('T')[0] : ''
            });
            
            console.log('📡 Form data set:', {
                title: postData.title,
                author: postData.author,
                hasLink: !!postData.link,
                published_at: postData.published_at
            });
        } catch (error) {
            console.error('❌ Error loading post:', error);
            setMessage('Failed to load post: ' + error.message);
        } finally {
            setLoadingData(false);
        }
    };

    // Function to SUBMIT form (create or update)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setValidationErrors({});

        try {
            const token = localStorage.getItem('token');
            
            if (!token) {
                throw new Error('No authentication token found. Please log in again.');
            }

            let url, method;
            
            // Determine API endpoint based on current route
            if (isEdit && extractedId) {
                // We're editing an existing post
                url = `/api/admin/posts/update/${extractedId}`;
                method = 'PUT';
                console.log(`📤 Sending PUT to: ${url}`);
            } else {
                // We're creating a new post
                url = '/api/admin/posts/create';
                method = 'POST';
                console.log(`📤 Sending POST to: ${url}`);
            }

            console.log('📤 Sending data:', formData);

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            console.log('📤 Response status:', response.status);

            if (response.status === 422) {
                const errorData = await response.json();
                console.log('📤 Validation errors:', errorData);
                if (errorData.errors) {
                    setValidationErrors(errorData.errors);
                    throw new Error('Validation failed');
                }
            }

            if (response.status === 401) {
                setMessage('Unauthorized. Please log in again.');
                setTimeout(() => navigate('/admin/login'), 2000);
                return;
            }

            if (!response.ok) {
                const errorText = await response.text();
                console.error('📤 Error response:', errorText);
                throw new Error(`Failed to save post (Status: ${response.status})`);
            }

            const result = await response.json();
            console.log('✅ Success response:', result);
            
            setMessage(`Post ${isEdit ? 'updated' : 'created'} successfully!`);
            
            // Redirect after successful save
            setTimeout(() => {
                navigate('/admin/posts');
            }, 1500);

        } catch (error) {
            console.error('❌ Submit error:', error);
            if (!error.message.includes('Validation failed')) {
                setMessage(error.message);
            }
        } finally {
            setLoading(false);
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
                [name]: ''
            }));
        }
    };

    if (loadingData && isEdit) {
        return (
            <div className="post-form-container">
                <div className="loading">Loading post data...</div>
            </div>
        );
    }

    return (
        <div className="post-form-container">
            <div className="page-header">
                <div>
                    <Link to="/admin/posts" className="btn-secondary">
                        ← Back to Posts
                    </Link>
                    <h1>{isEdit ? 'Edit Post' : 'Create New Post'}</h1>
                    <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                        Route: {location.pathname} | ID: {extractedId || 'N/A'} | Mode: {isEdit ? 'Edit' : 'Create'}
                    </div>
                </div>
            </div>

            {message && (
                <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit} className="post-form">
                <div className="form-group">
                    <label htmlFor="title">Title *</label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        className={validationErrors.title ? 'error' : ''}
                        placeholder="Enter post title"
                        disabled={loading || loadingData}
                    />
                    {validationErrors.title && (
                        <div className="form-error">{validationErrors.title[0]}</div>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="author">Author *</label>
                    <input
                        type="text"
                        id="author"
                        name="author"
                        value={formData.author}
                        onChange={handleChange}
                        required
                        className={validationErrors.author ? 'error' : ''}
                        placeholder="Enter author name"
                        disabled={loading || loadingData}
                    />
                    {validationErrors.author && (
                        <div className="form-error">{validationErrors.author[0]}</div>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="link">Paper Link *</label>
                    <input
                        type="url"
                        id="link"
                        name="link"
                        value={formData.link}
                        onChange={handleChange}
                        required
                        className={validationErrors.link ? 'error' : ''}
                        placeholder="https://example.com/paper.pdf"
                        disabled={loading || loadingData}
                    />
                    {validationErrors.link && (
                        <div className="form-error">{validationErrors.link[0]}</div>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description *</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        rows="8"
                        className={validationErrors.description ? 'error' : ''}
                        placeholder="Enter the full description or content of the paper"
                        disabled={loading || loadingData}
                    />
                    {validationErrors.description && (
                        <div className="form-error">{validationErrors.description[0]}</div>
                    )}
                    <small className="text-muted">
                        The first 100 characters will be used as the excerpt/summary.
                    </small>
                </div>

                <div className="form-group">
                    <label htmlFor="published_at">Published Date</label>
                    <input
                        type="date"
                        id="published_at"
                        name="published_at"
                        value={formData.published_at}
                        onChange={handleChange}
                        disabled={loading || loadingData}
                    />
                </div>

                <div className="form-actions">
                    <button
                        type="submit"
                        disabled={loading || loadingData}
                        className="btn-primary"
                    >
                        {loading ? 'Saving...' : (isEdit ? 'Update Post' : 'Create Post')}
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('/admin/posts')}
                        className="btn-secondary"
                        disabled={loading}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PostForm;
