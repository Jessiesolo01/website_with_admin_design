// import React, { useState } from 'react';
// import './Auth.css';

// const Register = () => {
//     const [formData, setFormData] = useState({
//         name: '',
//         user_name: '',
//         email: '',
//         password: '',
//         password_confirmation: '',
//         role: 'user'
//     });
//     const [errors, setErrors] = useState({});
//     const [loading, setLoading] = useState(false);
//     const [message, setMessage] = useState('');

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
//             const response = await fetch('/admin/register', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify(formData)
//             });

//             const data = await response.json();

//             if (response.ok) {
//                 setMessage('Registration successful!');
//                 // Store token and redirect
//                 localStorage.setItem('token', data.token);
//                 window.location.href = '/dashboard';
//             } else {
//                 setErrors(data.errors || { message: 'Registration failed' });
//             }
//         } catch (error) {
//             setErrors({ message: 'Network error. Please try again.' });
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="auth-container">
//             <div className="auth-form">
//                 <h2>Create Account</h2>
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
//                         <label>Password</label>
//                         <input
//                             type="password"
//                             name="password"
//                             value={formData.password}
//                             onChange={handleChange}
//                             required
//                         />
//                         {errors.password && <span className="error">{errors.password[0]}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Confirm Password</label>
//                         <input
//                             type="password"
//                             name="password_confirmation"
//                             value={formData.password_confirmation}
//                             onChange={handleChange}
//                             required
//                         />
//                     </div>

//                     <button type="submit" className="auth-btn" disabled={loading}>
//                         {loading ? 'Creating Account...' : 'Register'}
//                     </button>

//                     {message && <div className="success-message">{message}</div>}
//                     {errors.message && <div className="error-message">{errors.message}</div>}
//                 </form>

//                 <p className="auth-link">
//                     Already have an account? <a href="/admin/login">Login here</a>
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default Register;

// import React, { useState } from 'react';
// import './Auth.css';

// const Register = () => {
//     const [formData, setFormData] = useState({
//         name: '',
//         user_name: '',
//         email: '',
//         password: '',
//         password_confirmation: '',
//         role: 'user'
//     });
//     const [errors, setErrors] = useState({});
//     const [loading, setLoading] = useState(false);
//     const [message, setMessage] = useState('');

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
//             // ✅ FIXED: Add /api prefix
//             const response = await fetch('/api/admin/register', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Accept': 'application/json',
//                 },
//                 body: JSON.stringify(formData)
//             });

//             const data = await response.json();

//             if (response.ok) {
//                 setMessage('Registration successful!');
//                 // Store token and redirect
//                 localStorage.setItem('token', data.token);
//                 window.location.href = '/admin/dashboard'; // Fixed redirect path
//             } else {
//                 setErrors(data.errors || { message: data.message || 'Registration failed' });
//             }
//         } catch (error) {
//             setErrors({ message: 'Network error. Please try again.' });
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="auth-container">
//             <div className="auth-form">
//                 <h2>Create Account</h2>
//                 <form onSubmit={handleSubmit}>
//                     <div className="form-group">
//                         <label>Full Name</label>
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
//                         <label>Username</label>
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
//                         <label>Email</label>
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
//                         <label>Password</label>
//                         <input
//                             type="password"
//                             name="password"
//                             value={formData.password}
//                             onChange={handleChange}
//                             required
//                             disabled={loading}
//                             minLength="8"
//                         />
//                         {errors.password && <span className="error">{errors.password[0]}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Confirm Password</label>
//                         <input
//                             type="password"
//                             name="password_confirmation"
//                             value={formData.password_confirmation}
//                             onChange={handleChange}
//                             required
//                             disabled={loading}
//                         />
//                     </div>

//                     <button type="submit" className="auth-btn" disabled={loading}>
//                         {loading ? 'Creating Account...' : 'Register'}
//                     </button>

//                     {message && <div className="success-message">{message}</div>}
//                     {errors.message && <div className="error-message">{errors.message}</div>}
//                 </form>

//                 <p className="auth-link">
//                     Already have an account? <a href="/admin/login">Login here</a>
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default Register;


import React, { useState } from 'react';
import './Auth.css';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        user_name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: 'user'
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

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
            const response = await fetch('/api/admin/register', { 
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                setMessage('Registration successful! Redirecting to login...');
                
                // Redirect to login after 2 seconds
                setTimeout(() => {
                    window.location.href = '/admin/login';
                }, 2000);
                
            } else {
                setErrors(data.errors || { message: data.message || 'Registration failed' });
            }
        } catch (error) {
            setErrors({ message: 'Network error. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-form">
                <h2>Create Account</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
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
                        <label>Username</label>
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
                        <label>Email</label>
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
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            disabled={loading}
                            minLength="8"
                            placeholder="Must include uppercase, lowercase, number, and special character"
                        />
                        {errors.password && <span className="error">{errors.password[0]}</span>}
                        {/* <small className="password-hint">
                            Password must contain at least one uppercase letter, one lowercase letter, one number and one special character.
                        </small> */}
                    </div>

                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            name="password_confirmation"
                            value={formData.password_confirmation}
                            onChange={handleChange}
                            required
                            disabled={loading}
                        />
                    </div>

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Register'}
                    </button>

                    {message && <div className="success-message">{message}</div>}
                    {errors.message && <div className="error-message">{errors.message}</div>}
                </form>

                <p className="auth-link">
                    Already have an account? <a href="/admin/login">Login here</a>
                </p>
            </div>
        </div>
    );
};

export default Register;