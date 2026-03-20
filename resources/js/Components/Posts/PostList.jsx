import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './PostsBackend.css';

const PostList = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/admin/posts', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const postsData = await response.json();
            setPosts(postsData);
        } catch (error) {
            console.error('Error fetching posts:', error);
            setMessage('Failed to load posts');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (postId, postTitle) => {
        if (!window.confirm(`Are you sure you want to delete "${postTitle}"?`)) {
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/admin/posts/delete/${postId}`, {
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
            fetchPosts(); // Refresh the list
        } catch (error) {
            setMessage('Failed to delete post: ' + error.message);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'Not published';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const generateExcerpt = (description) => {
        if (!description) return 'No description available.';
        
        const text = description.replace(/<[^>]*>/g, '');
        const cleanText = text.replace(/\s+/g, ' ').trim();
        
        if (cleanText.length <= 100) {
            return cleanText;
        }
        
        return cleanText.substring(0, 100) + '...';
    };

    if (loading) return <div className="loading">Loading posts...</div>;

    return (
        <div className="posts-container">
            <div className="page-header">
                <h1>Research Papers & Posts</h1>
                <Link to="/admin/posts/create" className="btn-primary">
                    + Create New Post
                </Link>
            </div>

            {message && (
                <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
                    {message}
                </div>
            )}

            <div className="posts-management-container">
                {/* Desktop Table */}
                <div className="posts-table desktop-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Author</th>
                                <th>Published Date</th>
                                <th>Summary</th>
                                <th>Created At</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {posts.map(post => (
                                <tr key={post.id}>
                                    <td className="post-title">{post.title}</td>
                                    <td>{post.author}</td>
                                    <td>{formatDate(post.published_at)}</td>
                                    <td className="post-excerpt">{generateExcerpt(post.description)}</td>
                                    <td>{formatDate(post.created_at)}</td>
                                    <td className="actions">
                                        {post.link && (
                                            <a 
                                                href={post.link} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                className="btn-view"
                                            >
                                                View Paper
                                            </a>
                                        )}
                                        <Link 
                                            to={`/admin/posts/edit/${post.id}`}
                                            className="btn-edit"
                                        >
                                            Edit
                                        </Link>
                                        <Link 
                                            to={`/admin/posts/view/${post.id}`}
                                            className="btn-view"
                                        >
                                            Details
                                        </Link>
                                        <button 
                                            onClick={() => handleDelete(post.id, post.title)}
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
                <div className="posts-cards mobile-cards">
                    {posts.map(post => (
                        <div key={post.id} className="post-management-card">
                            <div className="post-card-header">
                                <h3>{post.title}</h3>
                            </div>
                            <div className="post-card-details">
                                <div className="detail-item">
                                    <span className="label">Author:</span>
                                    <span className="value">{post.author}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="label">Published:</span>
                                    <span className="value">{formatDate(post.published_at)}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="label">Summary:</span>
                                    <span className="value">{generateExcerpt(post.description)}</span>
                                </div>
                                <div className="detail-item">
                                    <span className="label">Created At:</span>
                                    <span className="value">{formatDate(post.created_at)}</span>
                                </div>
                            </div>
                            <div className="post-card-actions">
                                {post.link && (
                                    <a 
                                        href={post.link} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="btn-view"
                                    >
                                        View Paper
                                    </a>
                                )}
                                <Link 
                                    to={`/admin/posts/edit/${post.id}`}
                                    className="btn-edit"
                                >
                                    Edit
                                </Link>
                                <Link 
                                    to={`/admin/posts/view/${post.id}`}
                                    className="btn-view"
                                >
                                    Details
                                </Link>
                                <button 
                                    onClick={() => handleDelete(post.id, post.title)}
                                    className="btn-delete"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                
                {posts.length === 0 && (
                    <div className="no-data">
                        <p>No posts found.</p>
                        <Link to="/admin/posts/create" className="btn-primary">
                            Create Your First Post
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PostList;
