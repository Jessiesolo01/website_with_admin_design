import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import apiService from '../../services/api';
import './Layout.css'


const UpdateProfile = () => {
    const [user, setUser] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        user_name: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const userData = await apiService.getProfile();
            setUser(userData);
            setFormData({
                name: userData.name || '',
                email: userData.email || '',
                user_name: userData.user_name || ''
            });
        } catch (error) {
            console.error('Error fetching profile:', error);
            setErrors({ message: 'Failed to load profile' });
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        // Clear errors when user starts typing
        if (errors[e.target.name]) {
            setErrors({
                ...errors,
                [e.target.name]: null
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        setMessage('');

        try {
            const response = await apiService.updateProfile(formData);
            setMessage('Profile updated successfully!');
            
            // Update local storage
            const updatedUser = { ...user, ...formData };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            
            // Redirect back to profile after 2 seconds
            setTimeout(() => {
                navigate('/admin/profile');
            }, 2000);
            
        } catch (error) {
            console.error('Update profile error:', error);
            setErrors(error.errors || { message: error.message || 'Failed to update profile' });
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return <div className="loading">Loading profile...</div>;
    }

    return (
        <div className="update-profile">
            <div className="page-header">
                <h1>Edit Profile</h1>
                <button 
                    className="btn-secondary"
                    onClick={() => navigate('/admin/profile')}
                >
                    ← Back to Profile
                </button>
            </div>

            {message && <div className="success-message">{message}</div>}
            {errors.message && <div className="error-message">{errors.message}</div>}

            <div className="form-container">
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name *</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            disabled={loading}
                        />
                        {errors.name && <span className="error">{errors.name[0]}</span>}
                    </div>

                    <div className="form-group">
                        <label>Username *</label>
                        <input
                            type="text"
                            name="user_name"
                            value={formData.user_name}
                            onChange={handleChange}
                            required
                            disabled={loading}
                        />
                        {errors.user_name && <span className="error">{errors.user_name[0]}</span>}
                    </div>

                    <div className="form-group">
                        <label>Email *</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            disabled={loading}
                        />
                        {errors.email && <span className="error">{errors.email[0]}</span>}
                    </div>

                    <div className="form-group">
                        <label>Current Role</label>
                        <input
                            type="text"
                            value={user.role}
                            disabled
                            className="disabled-input"
                        />
                        <small className="help-text">Role cannot be changed</small>
                    </div>

                    <div className="form-actions">
                        <button 
                            type="button" 
                            className="btn-secondary"
                            onClick={() => navigate('/admin/profile')}
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            className="btn-primary"
                            disabled={loading}
                        >
                            {loading ? 'Updating...' : 'Update Profile'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateProfile;