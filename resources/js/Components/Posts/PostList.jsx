import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const PostList = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        loadPosts();
        checkAdminStatus();
    }, []);

    const loadPosts = async () => {
        try {
            setLoading(true);
            const response = await fetch('/api/posts', {
                headers: {
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                },
                credentials: 'include'
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch posts');
            }
            
            const data = await response.json();
            setPosts(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const checkAdminStatus = async () => {
        try {
            const response = await fetch('/api/posts', {
                headers: {
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                },
                credentials: 'include'
            });
            
            if (response.ok) {
                setIsAdmin(true);
            }
        } catch (err) {
            setIsAdmin(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this post?')) {
            return;
        }

        try {
            const response = await fetch(`/api/posts/${id}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                },
                credentials: 'include'
            });
            
            if (!response.ok) {
                throw new Error('Failed to delete post');
            }
            
            setPosts(posts.filter(post => post.id !== id));
        } catch (err) {
            setError(err.message);
        }
    };

    // Generate excerpt from description (first 200 characters)
    const generateExcerpt = (description) => {
        const text = description.replace(/<[^>]*>/g, ''); // Remove HTML tags
        const cleanText = text.replace(/\s+/g, ' ').trim();
        
        if (cleanText.length <= 200) {
            return cleanText;
        }
        
        return cleanText.substring(0, 200) + '...';
    };

    if (loading) return <div className="text-center py-8">Loading posts...</div>;
    
    if (error) return (
        <div className="container mx-auto px-4 py-8">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
                {error.includes('Unauthorized') && (
                    <p className="mt-2 text-sm">Please log in as admin to view posts.</p>
                )}
            </div>
        </div>
    );

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Research Papers & Posts</h1>
                {isAdmin && (
                    <Link 
                        to="/posts/create" 
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
                    >
                        Create New Post
                    </Link>
                )}
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {posts.map(post => (
                    <div key={post.id} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition duration-300 p-6 border border-gray-200">
                        <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{post.title}</h2>
                        <p className="text-gray-600 mb-2 font-medium">By: {post.author}</p>
                        
                        {post.published_at && (
                            <p className="text-sm text-gray-500 mb-3">
                                Published: {new Date(post.published_at).toLocaleDateString()}
                            </p>
                        )}
                        
                        <div className="mb-4">
                            <h3 className="text-sm font-semibold text-gray-700 mb-1">Summary:</h3>
                            <p className="text-gray-700 text-sm line-clamp-4">
                                {generateExcerpt(post.description)}
                            </p>
                        </div>
                        
                        <div className="flex justify-between items-center">
                            <a 
                                href={post.link} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center"
                            >
                                Read Full Paper 
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                            </a>
                            
                            {isAdmin && (
                                <div className="space-x-2">
                                    <Link
                                        to={`/posts/${post.id}/edit`}
                                        className="text-green-600 hover:text-green-800 text-sm font-medium"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(post.id)}
                                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {posts.length === 0 && !loading && (
                <div className="text-center text-gray-500 mt-8 py-12 bg-gray-50 rounded-lg">
                    <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <p className="text-lg font-medium">No posts found</p>
                    {isAdmin && (
                        <p className="mt-2">Create your first post to get started!</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default PostList;