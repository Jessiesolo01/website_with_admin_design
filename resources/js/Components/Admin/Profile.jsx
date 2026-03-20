import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Layout.css';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/admin/profile', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                }
            });

            const responseText = await response.text();
            console.log('Profile response:', responseText);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            let userData;
            try {
                userData = JSON.parse(responseText);
            } catch (parseError) {
                throw new Error('Invalid JSON response from server');
            }

            setUser(userData);
        } catch (error) {
            console.error('Error fetching profile:', error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loading">Loading profile...</div>;
    }

    if (error) {
        return <div className="error-message">Failed to load profile: {error}</div>;
    }

    if (!user) {
        return <div className="error-message">No user data found</div>;
    }

    return (
        <div className="profile">
            <div className="profile-header">
                <h1>My Profile</h1>
                <Link to="/admin/profile/edit" className="btn-primary">
                    Edit Profile
                </Link>
            </div>

            <div className="profile-card">
                <div className="profile-info">
                    <div className="info-item">
                        <label>Name:</label>
                        <span>{user.name || 'Not set'}</span>
                    </div>
                    <div className="info-item">
                        <label>Username:</label>
                        <span>{user.user_name || 'Not set'}</span>
                    </div>
                    <div className="info-item">
                        <label>Email:</label>
                        <span>{user.email || 'Not set'}</span>
                    </div>
                    <div className="info-item">
                        <label>Role:</label>
                        <span className={`role-badge ${user.role}`}>
                            {user.role || 'Not set'}
                        </span>
                    </div>
                    <div className="info-item">
                        <label>Member Since:</label>
                        <span>{user.created_at ? new Date(user.created_at).toLocaleDateString() : 'Unknown'}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;