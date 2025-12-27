// import React, { useState, useEffect } from 'react';

// const Profile = () => {
//     const [user, setUser] = useState({
//         name: '',
//         user_name: '',
//         email: '',
//         role: ''
//     });
//     const [formData, setFormData] = useState({
//         name: '',
//         user_name: '',
//         email: ''
//     });
//     const [loading, setLoading] = useState(true);
//     const [saving, setSaving] = useState(false);
//     const [message, setMessage] = useState('');
//     const [errors, setErrors] = useState({});

//     useEffect(() => {
//         fetchUserProfile();
//     }, []);

//     const fetchUserProfile = async () => {
//         try {
//             const token = localStorage.getItem('token');
//             const response = await fetch('/api/admin/user', {
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Accept': 'application/json'
//                 }
//             });

//             if (response.ok) {
//                 const userData = await response.json();
//                 setUser(userData);
//                 setFormData({
//                     name: userData.name,
//                     user_name: userData.user_name,
//                     email: userData.email
//                 });
//             }
//         } catch (error) {
//             console.error('Error fetching profile:', error);
//             setMessage('Error loading profile');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setSaving(true);
//         setMessage('');
//         setErrors({});

//         try {
//             const token = localStorage.getItem('token');
//             const response = await fetch('/api/admin/profile', {
//                 method: 'PUT',
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Content-Type': 'application/json',
//                     'Accept': 'application/json'
//                 },
//                 body: JSON.stringify(formData)
//             });

//             const data = await response.json();

//             if (response.ok) {
//                 setMessage('Profile updated successfully');
//                 setUser({ ...user, ...formData });
//             } else {
//                 if (data.errors) {
//                     setErrors(data.errors);
//                 } else {
//                     setMessage(data.message || 'Error updating profile');
//                 }
//             }
//         } catch (error) {
//             console.error('Error updating profile:', error);
//             setMessage('Network error. Please try again.');
//         } finally {
//             setSaving(false);
//         }
//     };

//     if (loading) {
//         return <div className="loading">Loading profile...</div>;
//     }

//     return (
//         <div className="profile-page">
//             <div className="page-header">
//                 <h1>My Profile</h1>
//             </div>

//             <div className="profile-card">
//                 <form onSubmit={handleSubmit}>
//                     <div className="form-group">
//                         <label>Full Name</label>
//                         <input
//                             type="text"
//                             name="name"
//                             value={formData.name}
//                             onChange={handleChange}
//                             required
//                         />
//                         {errors.name && <span className="error">{errors.name[0]}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Username</label>
//                         <input
//                             type="text"
//                             name="user_name"
//                             value={formData.user_name}
//                             onChange={handleChange}
//                             required
//                         />
//                         {errors.user_name && <span className="error">{errors.user_name[0]}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Email</label>
//                         <input
//                             type="email"
//                             name="email"
//                             value={formData.email}
//                             onChange={handleChange}
//                             required
//                         />
//                         {errors.email && <span className="error">{errors.email[0]}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Role</label>
//                         <input
//                             type="text"
//                             value={user.role}
//                             disabled
//                             className="disabled-input"
//                         />
//                     </div>

//                     <button type="submit" className="btn-primary" disabled={saving}>
//                         {saving ? 'Updating...' : 'Update Profile'}
//                     </button>

//                     {message && (
//                         <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
//                             {message}
//                         </div>
//                     )}
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default Profile;

// import React, { useState, useEffect } from 'react';
// import apiService from '../../services/api';

// const Profile = () => {
//     const [user, setUser] = useState(null);
//     const [isEditing, setIsEditing] = useState(false);
//     const [formData, setFormData] = useState({
//         name: '',
//         email: '',
//         user_name: ''
//     });
//     const [loading, setLoading] = useState(false);
//     const [message, setMessage] = useState('');
//     const [errors, setErrors] = useState({});

//     useEffect(() => {
//         const currentUser = JSON.parse(localStorage.getItem('user'));
//         setUser(currentUser);
//         setFormData({
//             name: currentUser?.name || '',
//             email: currentUser?.email || '',
//             user_name: currentUser?.user_name || ''
//         });
//     }, []);

//     const handleChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setErrors({});
//         setMessage('');

//         try {
//             const response = await apiService.updateProfile(formData);
//             setMessage('Profile updated successfully!');
            
//             // Update local storage
//             const updatedUser = { ...user, ...formData };
//             localStorage.setItem('user', JSON.stringify(updatedUser));
//             setUser(updatedUser);
            
//             setIsEditing(false);
//         } catch (error) {
//             setErrors(error.errors || { message: error.message || 'Failed to update profile' });
//         } finally {
//             setLoading(false);
//         }
//     };

//     if (!user) {
//         return <div className="loading">Loading profile...</div>;
//     }

//     return (
//         <div className="profile">
//             <div className="profile-header">
//                 <h1>My Profile</h1>
//                 {!isEditing && (
//                     <button 
//                         className="btn-primary"
//                         onClick={() => setIsEditing(true)}
//                     >
//                         Edit Profile
//                     </button>
//                 )}
//             </div>

//             {message && <div className="success-message">{message}</div>}
//             {errors.message && <div className="error-message">{errors.message}</div>}

//             <div className="profile-card">
//                 {isEditing ? (
//                     <form onSubmit={handleSubmit}>
//                         <div className="form-group">
//                             <label>Full Name</label>
//                             <input
//                                 type="text"
//                                 name="name"
//                                 value={formData.name}
//                                 onChange={handleChange}
//                                 required
//                             />
//                             {errors.name && <span className="error">{errors.name[0]}</span>}
//                         </div>

//                         <div className="form-group">
//                             <label>Username</label>
//                             <input
//                                 type="text"
//                                 name="user_name"
//                                 value={formData.user_name}
//                                 onChange={handleChange}
//                                 required
//                             />
//                             {errors.user_name && <span className="error">{errors.user_name[0]}</span>}
//                         </div>

//                         <div className="form-group">
//                             <label>Email</label>
//                             <input
//                                 type="email"
//                                 name="email"
//                                 value={formData.email}
//                                 onChange={handleChange}
//                                 required
//                             />
//                             {errors.email && <span className="error">{errors.email[0]}</span>}
//                         </div>

//                         <div className="form-actions">
//                             <button 
//                                 type="button" 
//                                 className="btn-secondary"
//                                 onClick={() => setIsEditing(false)}
//                             >
//                                 Cancel
//                             </button>
//                             <button 
//                                 type="submit" 
//                                 className="btn-primary"
//                                 disabled={loading}
//                             >
//                                 {loading ? 'Updating...' : 'Update Profile'}
//                             </button>
//                         </div>
//                     </form>
//                 ) : (
//                     <div className="profile-info">
//                         <div className="info-item">
//                             <label>Name:</label>
//                             <span>{user.name}</span>
//                         </div>
//                         <div className="info-item">
//                             <label>Username:</label>
//                             <span>{user.user_name}</span>
//                         </div>
//                         <div className="info-item">
//                             <label>Email:</label>
//                             <span>{user.email}</span>
//                         </div>
//                         <div className="info-item">
//                             <label>Role:</label>
//                             <span className={`role-badge ${user.role}`}>
//                                 {user.role}
//                             </span>
//                         </div>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default Profile;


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