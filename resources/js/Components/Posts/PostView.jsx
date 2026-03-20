import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import './PostsBackend.css';

const PostView = () => {
    // Get params from the URL
    const params = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        // Debug: Log everything to see what's coming from the URL
        console.log('📍 PostView Debug:', {
            params: params,
            id: params.id,
            idType: typeof params.id,
            pathname: location.pathname,
            fullUrl: window.location.href
        });

        // Get the ID from params - it might be under different names
        let postId = params.id; // Try the most common name first
        
        // If params.id is undefined, try to extract from the pathname
        if (!postId) {
            // Try to extract from /admin/posts/view/4
            const matches = location.pathname.match(/\/admin\/posts\/view\/(\d+)/);
            if (matches && matches[1]) {
                postId = matches[1];
                console.log('Extracted ID from pathname:', postId);
            }
        }
        
        // If still no ID, try looking at all params
        if (!postId) {
            // Check if there's any numeric param
            for (const key in params) {
                if (params[key] && /^\d+$/.test(params[key])) {
                    postId = params[key];
                    console.log(`Found numeric ID in params.${key}:`, postId);
                    break;
                }
            }
        }

        // Validate the ID
        if (!postId) {
            console.error('No post ID found in URL');
            setMessage('No post ID provided in URL');
            setLoading(false);
            return;
        }

        // Convert to number and ensure it's valid
        const numericId = parseInt(postId, 10);
        if (isNaN(numericId) || numericId <= 0) {
            console.error('Invalid post ID format:', postId);
            setMessage(`Invalid post ID format: "${postId}"`);
            setLoading(false);
            return;
        }

        // Fetch the post with the numeric ID
        fetchPost(numericId);
    }, [params, location.pathname]);

    const fetchPost = async (postId) => {
        try {
            const token = localStorage.getItem('token');
            
            if (!token) {
                setMessage('No authentication token found. Please log in again.');
                setLoading(false);
                return;
            }

            console.log(`📡 Fetching post from: /api/admin/posts/${postId}`);
            
            const response = await fetch(`/api/admin/posts/${postId}`, {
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
                // Optionally redirect to login
                // navigate('/login');
                setLoading(false);
                return;
            }

            if (response.status === 404) {
                setMessage(`Post with ID ${postId} not found`);
                setLoading(false);
                return;
            }

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
            }

            const postData = await response.json();
            console.log('📡 Post data received:', postData);
            
            // Handle both wrapped and unwrapped responses
            const postItem = postData.data || postData;
            setPost(postItem);
        } catch (error) {
            console.error('❌ Error fetching post:', error);
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm(`Are you sure you want to delete "${post?.title}"?`)) {
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/admin/posts/delete/${post.id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            setMessage('Post deleted successfully');
            setTimeout(() => navigate('/admin/posts'), 1500);
        } catch (error) {
            setMessage('Failed to delete post: ' + error.message);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'Not published';
        try {
            return new Date(dateString).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        } catch (e) {
            return 'Invalid date';
        }
    };

    if (loading) {
        return (
            <div className="post-view-container">
                <div className="loading">Loading post...</div>
            </div>
        );
    }

    if (!post && message) {
        return (
            <div className="post-view-container">
                <div className="page-header">
                    <div>
                        <Link to="/admin/posts" className="btn-secondary">
                            ← Back to Posts
                        </Link>
                        <h1>Post Not Found</h1>
                    </div>
                </div>
                <div className="message error">
                    {message}
                </div>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="post-view-container">
                <div className="page-header">
                    <div>
                        <Link to="/admin/posts" className="btn-secondary">
                            ← Back to Posts
                        </Link>
                        <h1>Error</h1>
                    </div>
                </div>
                <div className="message error">
                    Post data could not be loaded
                </div>
            </div>
        );
    }

    return (
        <div className="post-view-container">
            <div className="page-header">
                <div>
                    <Link to="/admin/posts" className="btn-secondary">
                        ← Back to Posts
                    </Link>
                    <h1>{post.title}</h1>
                </div>
                <div className="actions">
                    <Link
                        to={`/admin/posts/edit/${post.id}`}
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

            <div className="post-content">
                <div className="post-meta">
                    <div className="meta-item">
                        <span className="meta-label">Author</span>
                        <span className="meta-value">{post.author}</span>
                    </div>
                    <div className="meta-item">
                        <span className="meta-label">Published Date</span>
                        <span className="meta-value">{formatDate(post.published_at)}</span>
                    </div>
                    <div className="meta-item">
                        <span className="meta-label">Paper Link</span>
                        <span className="meta-value">
                            {post.link ? (
                                <a 
                                    href={post.link} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn-paper"
                                >
                                    Open Paper
                                </a>
                            ) : 'No link available'}
                        </span>
                    </div>
                </div>

                <div className="post-description-section">
                    <h2>Description</h2>
                    <div className="post-description">
                        {post.description ? (
                            <div dangerouslySetInnerHTML={{ __html: post.description }} />
                        ) : (
                            <p className="text-gray-500">No description available.</p>
                        )}
                    </div>
                </div>

                {post.link && (
                    <div className="form-actions">
                        <a 
                            href={post.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="btn-primary"
                        >
                            Read Full Paper
                        </a>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PostView;