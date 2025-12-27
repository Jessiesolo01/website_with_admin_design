import React, { useState, useEffect } from 'react';
import apiService from '../../services/api';
import { Link } from 'react-router-dom';
import './Layout.css'


// const UserManagement = () => {
//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [showCreateForm, setShowCreateForm] = useState(false);
//     const [formData, setFormData] = useState({
//         name: '',
//         user_name: '',
//         email: '',
//         role: 'admin'
//     });
//     const [errors, setErrors] = useState({});
//     const [message, setMessage] = useState('');

//     useEffect(() => {
//         fetchUsers();
//     }, []);

//     const fetchUsers = async () => {
//         try {
//             setLoading(true);
//             const data = await apiService.getUsers();
//             setUsers(data.users);
//         } catch (error) {
//             console.error('Failed to fetch users:', error);
//             setMessage('Failed to load users');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleCreateUser = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setErrors({});
//         setMessage('');

//         try {
//             await apiService.createUser(formData);
//             setMessage('User created successfully! Password reset link sent to their email.');
//             setShowCreateForm(false);
//             setFormData({ name: '', user_name: '', email: '', role: 'admin' });
//             fetchUsers(); // Refresh the list
//         } catch (error) {
//             setErrors(error.errors || { message: error.message || 'Failed to create user' });
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleDeleteUser = async (userId, userName) => {
//         if (!window.confirm(`Are you sure you want to delete user "${userName}"?`)) {
//             return;
//         }

//         try {
//             await apiService.deleteUser(userId);
//             setMessage('User deleted successfully');
//             fetchUsers(); // Refresh the list
//         } catch (error) {
//             setMessage('Failed to delete user: ' + error.message);
//         }
//     };

//     return (
//         <div className="user-management">
//             <div className="page-header">
//                 <h1>User Management</h1>
//                 <button 
//                     className="btn-primary"
//                     onClick={() => setShowCreateForm(true)}
//                 >
//                     + Add New User
//                 </button>
//             </div>

//             {message && (
//                 <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
//                     {message}
//                 </div>
//             )}

//             {/* Create User Form */}
//             {showCreateForm && (
//                 <div className="modal-overlay">
//                     <div className="modal">
//                         <div className="modal-header">
//                             <h2>Create New User</h2>
//                             <button 
//                                 className="close-btn"
//                                 onClick={() => setShowCreateForm(false)}
//                             >
//                                 ×
//                             </button>
//                         </div>
//                         <form onSubmit={handleCreateUser}>
//                             <div className="form-group">
//                                 <label>Full Name *</label>
//                                 <input
//                                     type="text"
//                                     value={formData.name}
//                                     onChange={(e) => setFormData({...formData, name: e.target.value})}
//                                     required
//                                 />
//                                 {errors.name && <span className="error">{errors.name[0]}</span>}
//                             </div>

//                             <div className="form-group">
//                                 <label>Username *</label>
//                                 <input
//                                     type="text"
//                                     value={formData.user_name}
//                                     onChange={(e) => setFormData({...formData, user_name: e.target.value})}
//                                     required
//                                 />
//                                 {errors.user_name && <span className="error">{errors.user_name[0]}</span>}
//                             </div>

//                             <div className="form-group">
//                                 <label>Email *</label>
//                                 <input
//                                     type="email"
//                                     value={formData.email}
//                                     onChange={(e) => setFormData({...formData, email: e.target.value})}
//                                     required
//                                 />
//                                 {errors.email && <span className="error">{errors.email[0]}</span>}
//                             </div>

//                             <div className="form-group">
//                                 <label>Role *</label>
//                                 <select
//                                     value={formData.role}
//                                     onChange={(e) => setFormData({...formData, role: e.target.value})}
//                                 >
//                                     <option value="admin">Admin</option>
//                                     <option value="user">User</option>
//                                 </select>
//                             </div>

//                             <div className="form-actions">
//                                 <button 
//                                     type="button" 
//                                     className="btn-secondary"
//                                     onClick={() => setShowCreateForm(false)}
//                                 >
//                                     Cancel
//                                 </button>
//                                 <button 
//                                     type="submit" 
//                                     className="btn-primary"
//                                     disabled={loading}
//                                 >
//                                     {loading ? 'Creating...' : 'Create User'}
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             )}

//             {/* Users List */}
//             <div className="users-table">
//                 <table>
//                     <thead>
//                         <tr>
//                             <th>Name</th>
//                             <th>Username</th>
//                             <th>Email</th>
//                             <th>Role</th>
//                             <th>Created</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {users.map(user => (
//                             <tr key={user.id}>
//                                 <td>{user.name}</td>
//                                 <td>{user.user_name}</td>
//                                 <td>{user.email}</td>
//                                 <td>
//                                     <span className={`role-badge ${user.role}`}>
//                                         {user.role}
//                                     </span>
//                                 </td>
//                                 <td>{new Date(user.created_at).toLocaleDateString()}</td>
//                                 <td>
//                                     <button 
//                                         className="btn-delete"
//                                         onClick={() => handleDeleteUser(user.id, user.name)}
//                                         disabled={loading}
//                                     >
//                                         Delete
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//                 {users.length === 0 && !loading && (
//                     <p className="no-data">No users found</p>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default UserManagement;


// import React, { useState, useEffect } from 'react';
// import apiService from '../../services/api';

// const UserManagement = () => {
//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [showCreateForm, setShowCreateForm] = useState(false);
//     const [formData, setFormData] = useState({
//         name: '',
//         user_name: '',
//         email: '',
//         role: 'admin'
//     });
//     const [errors, setErrors] = useState({});
//     const [message, setMessage] = useState('');

//     useEffect(() => {
//         fetchUsers();
//     }, []);

//     const fetchUsers = async () => {
//         try {
//             setLoading(true);
//             // const data = await apiService.getUsers();
//             // setUsers(data.users);
//             //  const token = localStorage.getItem('token');
//             // const response = await fetch('/api/admin/users', {
//             //     method: GET,
//             //     headers: {
//             //         'Authorization': `Bearer ${token}`,
//             //         'Accept': 'application/json'
//             //     }
//             // });

//             setLoading(true);
//             console.log('🔄 Fetching users...');
            
//             // Option 1: Using apiService (recommended)
//             const data = await apiService.getUsers();
//             console.log('📊 Users data:', data);
//             setUsers(data.users || data || []);

//         } catch (error) {
//             console.error('Failed to fetch users:', error);
//             setMessage('Failed to load users');
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleCreateUser = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setErrors({});
//         setMessage('');

//         try {
//             await apiService.createUser(formData);
//             setMessage('User created successfully! Password reset link sent to their email.');
//             setShowCreateForm(false);
//             setFormData({ name: '', user_name: '', email: '', role: 'admin' });
//             fetchUsers(); // Refresh the list
//         } catch (error) {
//             setErrors(error.errors || { message: error.message || 'Failed to create user' });
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleDeleteUser = async (userId, userName) => {
//         if (!window.confirm(`Are you sure you want to delete user "${userName}"?`)) {
//             return;
//         }

//         try {
//             await apiService.deleteUser(userId);
//             setMessage('User deleted successfully');
//             fetchUsers(); // Refresh the list
//         } catch (error) {
//             setMessage('Failed to delete user: ' + error.message);
//         }
//     };

//     return (
//         <div className="user-management">
//             <div className="page-header">
//                 <h1>User Management</h1>
//                 <button 
//                     className="btn-primary"
//                     onClick={() => setShowCreateForm(true)}
//                 >
//                     + Add New User
//                 </button>
//             </div>

//             {message && (
//                 <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
//                     {message}
//                 </div>
//             )}

//             {/* Create User Form */}
//             {showCreateForm && (
//                 <div className="modal-overlay">
//                     <div className="modal">
//                         <div className="modal-header">
//                             <h2>Create New User</h2>
//                             <button 
//                                 className="close-btn"
//                                 onClick={() => setShowCreateForm(false)}
//                             >
//                                 ×
//                             </button>
//                         </div>
//                         <form onSubmit={handleCreateUser}>
//                             <div className="form-group">
//                                 <label>Full Name *</label>
//                                 <input
//                                     type="text"
//                                     value={formData.name}
//                                     onChange={(e) => setFormData({...formData, name: e.target.value})}
//                                     required
//                                 />
//                                 {errors.name && <span className="error">{errors.name[0]}</span>}
//                             </div>

//                             <div className="form-group">
//                                 <label>Username *</label>
//                                 <input
//                                     type="text"
//                                     value={formData.user_name}
//                                     onChange={(e) => setFormData({...formData, user_name: e.target.value})}
//                                     required
//                                 />
//                                 {errors.user_name && <span className="error">{errors.user_name[0]}</span>}
//                             </div>

//                             <div className="form-group">
//                                 <label>Email *</label>
//                                 <input
//                                     type="email"
//                                     value={formData.email}
//                                     onChange={(e) => setFormData({...formData, email: e.target.value})}
//                                     required
//                                 />
//                                 {errors.email && <span className="error">{errors.email[0]}</span>}
//                             </div>

//                             <div className="form-group">
//                                 <label>Role *</label>
//                                 <select
//                                     value={formData.role}
//                                     onChange={(e) => setFormData({...formData, role: e.target.value})}
//                                 >
//                                     <option value="admin">Admin</option>
//                                     <option value="user">User</option>
//                                 </select>
//                             </div>

//                             <div className="form-actions">
//                                 <button 
//                                     type="button" 
//                                     className="btn-secondary"
//                                     onClick={() => setShowCreateForm(false)}
//                                 >
//                                     Cancel
//                                 </button>
//                                 <button 
//                                     type="submit" 
//                                     className="btn-primary"
//                                     disabled={loading}
//                                 >
//                                     {loading ? 'Creating...' : 'Create User'}
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             )}

//             {/* Users List */}
//             <div className="users-table">
//                 <table>
//                     <thead>
//                         <tr>
//                             <th>Name</th>
//                             <th>Username</th>
//                             <th>Email</th>
//                             <th>Role</th>
//                             <th>Created</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {users.map(user => (
//                             <tr key={user.id}>
//                                 <td>{user.name}</td>
//                                 <td>{user.user_name}</td>
//                                 <td>{user.email}</td>
//                                 <td>
//                                     <span className={`role-badge ${user.role}`}>
//                                         {user.role}
//                                     </span>
//                                 </td>
//                                 <td>{new Date(user.created_at).toLocaleDateString()}</td>
//                                 <td>
//                                     <button 
//                                         className="btn-delete"
//                                         onClick={() => handleDeleteUser(user.id, user.name)}
//                                         disabled={loading}
//                                     >
//                                         Delete
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//                 {users.length === 0 && !loading && (
//                     <p className="no-data">No users found</p>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default UserManagement;


// const UserManagement = () => {
//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [message, setMessage] = useState('');

//     useEffect(() => {
//         fetchUsers();
//     }, []);

//     const fetchUsers = async () => {
//         try {
//             setLoading(true);
//             console.log('🔄 Fetching users...');
            
//             const token = localStorage.getItem('token');
//             const response = await fetch('/api/admin/users', {
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Accept': 'application/json',
//                 }
//             });

//             const responseText = await response.text();
//             console.log('Raw response:', responseText);

//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}. Response: ${responseText}`);
//             }

//             let data;
//             try {
//                 data = JSON.parse(responseText);
//             } catch (parseError) {
//                 throw new Error(`Invalid JSON response: ${responseText.substring(0, 200)}`);
//             }

//             console.log('📊 Users data:', data);
//             setUsers(data.users || data || []);
            
//         } catch (error) {
//             console.error('❌ Failed to fetch users:', error);
//             setMessage('Failed to load users: ' + error.message);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleDeleteUser = async (userId, userName) => {
//         if (!window.confirm(`Are you sure you want to delete user "${userName}"?`)) {
//             return;
//         }

//         try {
//             const token = localStorage.getItem('token');
//             const response = await fetch(`/api/admin/users/delete/${userId}`, {
//                 method: 'DELETE',
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Content-Type': 'application/json',
//                 }
//             });

//             if (!response.ok) {
//                 throw new Error(`HTTP error! status: ${response.status}`);
//             }

//             setMessage('User deleted successfully');
//             fetchUsers(); // Refresh the list
//         } catch (error) {
//             setMessage('Failed to delete user: ' + error.message);
//         }
//     };

//     return (
//         <div className="user-management">
//             <div className="page-header">
//                 <h1>User Management</h1>
//                 <Link to="/admin/users/create" className="btn-primary">
//                     + Add New User
//                 </Link>
//             </div>

//             {message && (
//                 <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
//                     {message}
//                 </div>
//             )}

//             <div className="users-table">
//                 <table>
//                     <thead>
//                         <tr>
//                             <th>Name</th>
//                             <th>Username</th>
//                             <th>Email</th>
//                             <th>Role</th>
//                             <th>Created</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {users.map(user => (
//                             <tr key={user.id}>
//                                 <td>{user.name}</td>
//                                 <td>{user.user_name}</td>
//                                 <td>{user.email}</td>
//                                 <td>
//                                     <span className={`role-badge ${user.role}`}>
//                                         {user.role}
//                                     </span>
//                                 </td>
//                                 <td>{new Date(user.created_at).toLocaleDateString()}</td>
//                                 <td>
//                                     <button 
//                                         className="btn-delete"
//                                         onClick={() => handleDeleteUser(user.id, user.name)}
//                                         disabled={loading}
//                                     >
//                                         Delete
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//                 {users.length === 0 && !loading && (
//                     <p className="no-data">No users found</p>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default UserManagement;


// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            console.log('🔄 Fetching users...');
            
            const token = localStorage.getItem('token');
            const response = await fetch('/api/admin/users', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                }
            });

            const responseText = await response.text();
            console.log('Raw response:', responseText);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}. Response: ${responseText}`);
            }

            let data;
            try {
                data = JSON.parse(responseText);
            } catch (parseError) {
                throw new Error(`Invalid JSON response: ${responseText.substring(0, 200)}`);
            }

            console.log('📊 Users data:', data);
            setUsers(data.users || data || []);
            
        } catch (error) {
            console.error('❌ Failed to fetch users:', error);
            setMessage('Failed to load users: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteUser = async (userId, userName) => {
        if (!window.confirm(`Are you sure you want to delete user "${userName}"?`)) {
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`/api/admin/users/delete/${userId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            setMessage('User deleted successfully');
            fetchUsers(); // Refresh the list
        } catch (error) {
            setMessage('Failed to delete user: ' + error.message);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <div className="user-management">
            <div className="page-header">
                <h1>User Management</h1>
                <Link to="/admin/users/create" className="btn-primary">
                    + Add New User
                </Link>
            </div>

            {message && (
                <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
                    {message}
                </div>
            )}

            {loading ? (
                <div className="loading-table">
                    <div className="loading-spinner"></div>
                    <p>Loading users...</p>
                </div>
            ) : (
                <div className="users-container">
                    {/* Desktop Table */}
                    <div className="users-table desktop-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Created</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(user => (
                                    <tr key={user.id}>
                                        <td data-label="Name">{user.name}</td>
                                        <td data-label="Username">{user.user_name}</td>
                                        <td data-label="Email">{user.email}</td>
                                        <td data-label="Role">
                                            <span className={`role-badge ${user.role}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td data-label="Created">{formatDate(user.created_at)}</td>
                                        <td data-label="Actions">
                                            <button 
                                                className="btn-delete"
                                                onClick={() => handleDeleteUser(user.id, user.name)}
                                                disabled={loading}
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
                    <div className="users-cards mobile-cards">
                        {users.map(user => (
                            <div key={user.id} className="user-card">
                                <div className="user-card-header">
                                    <h3>{user.name}</h3>
                                    <span className={`role-badge ${user.role}`}>
                                        {user.role}
                                    </span>
                                </div>
                                <div className="user-card-details">
                                    <div className="detail-item">
                                        <span className="label">Username:</span>
                                        <span className="value">{user.user_name}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="label">Email:</span>
                                        <span className="value">{user.email}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="label">Created:</span>
                                        <span className="value">{formatDate(user.created_at)}</span>
                                    </div>
                                </div>
                                <div className="user-card-actions">
                                    <button 
                                        className="btn-delete"
                                        onClick={() => handleDeleteUser(user.id, user.name)}
                                        disabled={loading}
                                    >
                                        Delete User
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {users.length === 0 && !loading && (
                        <div className="no-data">
                            <p>No users found</p>
                            <Link to="/admin/users/create" className="btn-primary">
                                Create First User
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default UserManagement;


// const UserManagement = () => {
//     const [users, setUsers] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [message, setMessage] = useState('');

//     useEffect(() => {
//         fetchUsers();
//     }, []);

//     const fetchUsers = async () => {
//         try {
//             setLoading(true);
//             console.log('🔄 Fetching users...');
            
//             const data = await apiService.getUsers();
//             console.log('📊 Users data:', data);
//             setUsers(data.users || data || []);
            
//         } catch (error) {
//             console.error('❌ Failed to fetch users:', error);
//             setMessage('Failed to load users: ' + error.message);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleDeleteUser = async (userId, userName) => {
//         if (!window.confirm(`Are you sure you want to delete user "${userName}"?`)) {
//             return;
//         }

//         try {
//             await apiService.deleteUser(userId);
//             setMessage('User deleted successfully');
//             fetchUsers(); // Refresh the list
//         } catch (error) {
//             setMessage('Failed to delete user: ' + error.message);
//         }
//     };

//     return (
//         <div className="user-management">
//             <div className="page-header">
//                 <h1>User Management</h1>
//                 {/* Change button to Link */}
//                 <Link to="/admin/users/create" className="btn-primary">
//                     + Add New User
//                 </Link>
//             </div>

//             {message && (
//                 <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
//                     {message}
//                 </div>
//             )}

//             {/* Users List */}
//             <div className="users-table">
//                 <table>
//                     <thead>
//                         <tr>
//                             <th>Name</th>
//                             <th>Username</th>
//                             <th>Email</th>
//                             <th>Role</th>
//                             <th>Created</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {users.map(user => (
//                             <tr key={user.id}>
//                                 <td>{user.name}</td>
//                                 <td>{user.user_name}</td>
//                                 <td>{user.email}</td>
//                                 <td>
//                                     <span className={`role-badge ${user.role}`}>
//                                         {user.role}
//                                     </span>
//                                 </td>
//                                 <td>{new Date(user.created_at).toLocaleDateString()}</td>
//                                 <td>
//                                     <button 
//                                         className="btn-delete"
//                                         onClick={() => handleDeleteUser(user.id, user.name)}
//                                         disabled={loading}
//                                     >
//                                         Delete
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//                 {users.length === 0 && !loading && (
//                     <p className="no-data">No users found</p>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default UserManagement;