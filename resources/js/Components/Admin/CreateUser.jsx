// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import apiService from '../../services/api';
// import './Admin.css'


// const CreateUser = () => {
//     const [formData, setFormData] = useState({
//         name: '',
//         user_name: '',
//         email: '',
//         role: 'admin'
//     });
//     const [errors, setErrors] = useState({});
//     const [loading, setLoading] = useState(false);
//     const [message, setMessage] = useState('');
//     const navigate = useNavigate();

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
//             await apiService.createUser(formData);
//             setMessage('User created successfully! Password reset link sent to their email.');
            
//             // Redirect back to users list after 2 seconds
//             setTimeout(() => {
//                 navigate('/admin/users');
//             }, 2000);
            
//         } catch (error) {
//             setErrors(error.errors || { message: error.message || 'Failed to create user' });
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="create-user">
//             <div className="page-header">
//                 <h1>Create New User</h1>
//                 <button 
//                     className="btn-secondary"
//                     onClick={() => navigate('/admin/users')}
//                 >
//                     ← Back to Users
//                 </button>
//             </div>

//             {message && <div className="success-message">{message}</div>}
//             {errors.message && <div className="error-message">{errors.message}</div>}

//             <div className="form-container">
//                 <form onSubmit={handleSubmit}>
//                     <div className="form-group">
//                         <label>Full Name *</label>
//                         <input
//                             type="text"
//                             name="name"
//                             value={formData.name}
//                             onChange={handleChange}
//                             required
//                             disabled={loading}
//                         />
//                         {errors.name && <span className="error">{errors.name[0]}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Username *</label>
//                         <input
//                             type="text"
//                             name="user_name"
//                             value={formData.user_name}
//                             onChange={handleChange}
//                             required
//                             disabled={loading}
//                         />
//                         {errors.user_name && <span className="error">{errors.user_name[0]}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Email *</label>
//                         <input
//                             type="email"
//                             name="email"
//                             value={formData.email}
//                             onChange={handleChange}
//                             required
//                             disabled={loading}
//                         />
//                         {errors.email && <span className="error">{errors.email[0]}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Role *</label>
//                         <select
//                             name="role"
//                             value={formData.role}
//                             onChange={handleChange}
//                             disabled={loading}
//                         >
//                             <option value="admin">Admin</option>
//                             <option value="user">User</option>
//                         </select>
//                     </div>

//                     <div className="form-actions">
//                         <button 
//                             type="button" 
//                             className="btn-secondary"
//                             onClick={() => navigate('/admin/users')}
//                             disabled={loading}
//                         >
//                             Cancel
//                         </button>
//                         <button 
//                             type="submit" 
//                             className="btn-primary"
//                             disabled={loading}
//                         >
//                             {loading ? 'Creating User...' : 'Create User'}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default CreateUser;



// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Admin.css';

// const CreateUser = () => {
//     const [formData, setFormData] = useState({
//         name: '',
//         user_name: '',
//         email: '',
//         role: 'admin'
//     });
//     const [errors, setErrors] = useState({});
//     const [loading, setLoading] = useState(false);
//     const [message, setMessage] = useState('');
//     const navigate = useNavigate();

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
//             const token = localStorage.getItem('token');
//             const response = await fetch('/api/admin/users/create', {
//                 method: 'POST',
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Accept': 'application/json',
//                 },
//                 body: JSON.stringify(formData)
//             });

//             const data = await response.json();

//             if (response.ok) {
//                 setMessage('User created successfully! Password reset link sent to their email.');
                
//                 // Redirect back to users list after 2 seconds
//                 setTimeout(() => {
//                     navigate('/admin/users');
//                 }, 2000);
//             } else {
//                 // Handle validation errors or other errors from API
//                 if (data.errors) {
//                     setErrors(data.errors);
//                 } else {
//                     throw new Error(data.message || 'Failed to create user');
//                 }
//             }
            
//         } catch (error) {
//             console.error('Create user error:', error);
//             setErrors({ message: error.message || 'Failed to create user' });
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="create-user">
//             <div className="page-header">
//                 <h1>Create New User</h1>
//                 <button 
//                     className="btn-secondary"
//                     onClick={() => navigate('/admin/users')}
//                 >
//                     ← Back to Users
//                 </button>
//             </div>

//             {message && <div className="success-message">{message}</div>}
//             {errors.message && <div className="error-message">{errors.message}</div>}

//             <div className="form-container">
//                 <form onSubmit={handleSubmit}>
//                     <div className="form-group">
//                         <label>Full Name *</label>
//                         <input
//                             type="text"
//                             name="name"
//                             value={formData.name}
//                             onChange={handleChange}
//                             required
//                             disabled={loading}
//                         />
//                         {errors.name && <span className="error">{errors.name[0]}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Username *</label>
//                         <input
//                             type="text"
//                             name="user_name"
//                             value={formData.user_name}
//                             onChange={handleChange}
//                             required
//                             disabled={loading}
//                         />
//                         {errors.user_name && <span className="error">{errors.user_name[0]}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Email *</label>
//                         <input
//                             type="email"
//                             name="email"
//                             value={formData.email}
//                             onChange={handleChange}
//                             required
//                             disabled={loading}
//                         />
//                         {errors.email && <span className="error">{errors.email[0]}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Role *</label>
//                         <select
//                             name="role"
//                             value={formData.role}
//                             onChange={handleChange}
//                             disabled={loading}
//                         >
//                             <option value="admin">Admin</option>
//                             <option value="user">User</option>
//                         </select>
//                     </div>

//                     <div className="form-actions">
//                         <button 
//                             type="button" 
//                             className="btn-secondary"
//                             onClick={() => navigate('/admin/users')}
//                             disabled={loading}
//                         >
//                             Cancel
//                         </button>
//                         <button 
//                             type="submit" 
//                             className="btn-primary"
//                             disabled={loading}
//                         >
//                             {loading ? 'Creating User...' : 'Create User'}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default CreateUser;



import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Layout.css';

const CreateUser = () => {
    const [formData, setFormData] = useState({
        name: '',
        user_name: '',
        email: '',
        role: 'admin'
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        setMessage('');

        try {
            const token = localStorage.getItem('token');
            console.log('Creating user with data:', formData);
            
            // Use FormData instead of JSON to avoid issues
            const formDataToSend = new FormData();
            formDataToSend.append('name', formData.name);
            formDataToSend.append('user_name', formData.user_name);
            formDataToSend.append('email', formData.email);
            formDataToSend.append('role', formData.role);

            const response = await fetch('/api/admin/users/create', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                },
                body: formDataToSend
            });

            // Get raw response first
            const responseText = await response.text();
            console.log('Response status:', response.status);
            console.log('Response text:', responseText);

            let data;
            try {
                data = JSON.parse(responseText);
            } catch (parseError) {
                console.error('JSON parse error:', parseError);
                throw new Error(`Server returned invalid JSON. Check Laravel logs for errors. Response: ${responseText.substring(0, 200)}`);
            }

            if (response.ok) {
                setMessage('User created successfully! Password reset link sent to their email.');
                setTimeout(() => {
                    navigate('/admin/users');
                }, 2000);
            } else {
                if (data.errors) {
                    setErrors(data.errors);
                } else {
                    throw new Error(data.message || `Server error: ${response.status}`);
                }
            }
            
        } catch (error) {
            console.error('Create user error:', error);
            setErrors({ message: error.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-user">
            <div className="page-header">
                <h1>Create New User</h1>
                <button 
                    className="btn-secondary"
                    onClick={() => navigate('/admin/users')}
                >
                    ← Back to Users
                </button>
            </div>

            {message && <div className="success-message">{message}</div>}
            {errors.message && (
                <div className="error-message">
                    <strong>Error:</strong> {errors.message}
                </div>
            )}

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
                        <label>Role *</label>
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            disabled={loading}
                        >
                            <option value="super_admin">Super Admin</option>
                            <option value="admin">Admin</option>
                            <option value="user">User</option>

                        </select>
                    </div>

                    <div className="form-actions">
                        <button 
                            type="button" 
                            className="btn-secondary"
                            onClick={() => navigate('/admin/users')}
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit" 
                            className="btn-primary"
                            disabled={loading}
                        >
                            {loading ? 'Creating User...' : 'Create User'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateUser;