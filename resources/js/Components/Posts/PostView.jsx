import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

const PostView = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(() => {
        loadPost();
        checkAdminStatus();
    }, [id]);

    const loadPost = async () => {
        try {
            setLoading(true);
            const response = await fetch(`/api/posts/${id}`, {
                headers: {
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                },
                credentials: 'include'
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch post');
            }
            
            const postData = await response.json();
            setPost(postData);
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
        } catch {
            setIsAdmin(false);
        }
    };

    // Generate excerpt from description
    const generateExcerpt = (description) => {
        const text = description.replace(/<[^>]*>/g, '');
        const cleanText = text.replace(/\s+/g, ' ').trim();
        
        if (cleanText.length <= 200) {
            return cleanText;
        }
        
        return cleanText.substring(0, 200) + '...';
    };

    const handleDelete = async () => {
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
            
            navigate('/posts');
        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) return <div className="text-center py-8">Loading post...</div>;
    
    if (error) return (
        <div className="container mx-auto px-4 py-8">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
            </div>
        </div>
    );

    if (!post) return (
        <div className="container mx-auto px-4 py-8">
            <div className="text-center text-gray-500">Post not found</div>
        </div>
    );

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="mb-6">
                <Link 
                    to="/posts" 
                    className="text-blue-600 hover:text-blue-800 font-medium flex items-center mb-4"
                >
                    ← Back to Posts
                </Link>
                
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">{post.title}</h1>
                        <p className="text-xl text-gray-600 mb-4">By: {post.author}</p>
                        
                        {post.published_at && (
                            <p className="text-gray-500 mb-6">
                                Published on: {new Date(post.published_at).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </p>
                        )}
                    </div>
                    
                    {isAdmin && (
                        <div className="space-x-2">
                            <Link
                                to={`/posts/${post.id}/edit`}
                                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
                            >
                                Edit
                            </Link>
                            <button
                                onClick={handleDelete}
                                className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
                            >
                                Delete
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border border-gray-200">
                <div className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Summary</h2>
                    <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                        <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                            {generateExcerpt(post.description)}
                        </p>
                    </div>
                </div>

                <div className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Full Description</h2>
                    <div className="prose max-w-none">
                        <p className="text-gray-700 whitespace-pre-line leading-relaxed text-lg">
                            {post.description}
                        </p>
                    </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                    <a 
                        href={post.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Read Full Paper
                    </a>
                </div>
            </div>
        </div>
    );
};

export default PostView;