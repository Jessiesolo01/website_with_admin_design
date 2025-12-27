import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

const PostForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);
    
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        author: '',
        link: '',
        published_at: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [validationErrors, setValidationErrors] = useState({});

    useEffect(() => {
        if (isEdit) {
            loadPost();
        }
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
            
            const post = await response.json();
            setFormData({
                title: post.title || '',
                description: post.description || '',
                author: post.author || '',
                link: post.link || '',
                published_at: post.published_at ? post.published_at.split('T')[0] : ''
            });
        } catch (err) {
            setError(err.message);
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setValidationErrors({});

        try {
            const url = isEdit ? `/api/posts/${id}` : '/api/posts';
            const method = isEdit ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
                },
                credentials: 'include',
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                if (errorData.errors) {
                    setValidationErrors(errorData.errors);
                    throw new Error('Validation failed');
                }
                throw new Error(errorData.message || 'Failed to save post');
            }

            navigate('/posts');
        } catch (err) {
            if (!err.message.includes('Validation failed')) {
                setError(err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEdit) {
        return (
            <div className="container mx-auto px-4 py-8 max-w-2xl">
                <div className="text-center">Loading post data...</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <div className="mb-6">
                <Link 
                    to="/posts" 
                    className="text-blue-600 hover:text-blue-800 font-medium flex items-center mb-4"
                >
                    ← Back to Posts
                </Link>
                <h1 className="text-3xl font-bold text-gray-900">
                    {isEdit ? 'Edit Post' : 'Create New Post'}
                </h1>
                <p className="text-gray-600 mt-2">
                    Excerpt will be automatically generated from the description content.
                </p>
            </div>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-lg px-8 pt-6 pb-8 mb-4">
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="title">
                        Title *
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
                            validationErrors.title ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Enter post title"
                    />
                    {validationErrors.title && (
                        <p className="text-red-500 text-xs mt-1">{validationErrors.title[0]}</p>
                    )}
                </div>

                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="author">
                        Author *
                    </label>
                    <input
                        type="text"
                        id="author"
                        name="author"
                        value={formData.author}
                        onChange={handleChange}
                        required
                        className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
                            validationErrors.author ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Enter author name"
                    />
                    {validationErrors.author && (
                        <p className="text-red-500 text-xs mt-1">{validationErrors.author[0]}</p>
                    )}
                </div>

                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="link">
                        Paper Link *
                    </label>
                    <input
                        type="url"
                        id="link"
                        name="link"
                        value={formData.link}
                        onChange={handleChange}
                        required
                        className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
                            validationErrors.link ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="https://example.com/paper.pdf"
                    />
                    {validationErrors.link && (
                        <p className="text-red-500 text-xs mt-1">{validationErrors.link[0]}</p>
                    )}
                </div>

                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">
                        Full Description *
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                        rows="8"
                        className={`shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
                            validationErrors.description ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Enter the full description or content of the paper"
                    />
                    {validationErrors.description && (
                        <p className="text-red-500 text-xs mt-1">{validationErrors.description[0]}</p>
                    )}
                    <p className="text-gray-600 text-xs mt-2">
                        The first 200 characters will be used as the excerpt/summary.
                    </p>
                </div>

                <div className="mb-8">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="published_at">
                        Published Date
                    </label>
                    <input
                        type="date"
                        id="published_at"
                        name="published_at"
                        value={formData.published_at}
                        onChange={handleChange}
                        className="shadow appearance-none border border-gray-300 rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    />
                </div>

                <div className="flex items-center justify-between">
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg focus:outline-none focus:shadow-outline transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Saving...' : (isEdit ? 'Update Post' : 'Create Post')}
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('/posts')}
                        className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg focus:outline-none focus:shadow-outline transition duration-200"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default PostForm;