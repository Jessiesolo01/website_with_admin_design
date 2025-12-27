// import React, { useState } from 'react';
// import './Auth.css';

// const Login = () => {
//     const [formData, setFormData] = useState({
//         email: '',
//         password: ''
//     });
//     const [errors, setErrors] = useState({});
//     const [loading, setLoading] = useState(false);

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

//         try {
//             const response = await fetch('/admin/login', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify(formData)
//             });

//             const data = await response.json();

//             if (response.ok) {
//                 // Store token and redirect
//                 localStorage.setItem('token', data.token);
//                 window.location.href = '/dashboard';
//             } else {
//                 setErrors(data.errors || { message: 'Invalid credentials' });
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
//                 <h2>Login</h2>
//                 <form onSubmit={handleSubmit}>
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

//                     <div className="form-options">
//                         <a href="/admin/forgot-password" className="forgot-link">Forgot Password?</a>
//                     </div>

//                     <button type="submit" className="auth-btn" disabled={loading}>
//                         {loading ? 'Logging in...' : 'Login'}
//                     </button>

//                     {errors.message && <div className="error-message">{errors.message}</div>}
//                 </form>

//                 <p className="auth-link">
//                     Don't have an account? <a href="/admin/register">Register here</a>
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default Login;

import React, { useState } from 'react';
import './Auth.css';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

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

            try {
        // Get CSRF token from meta tag
        // const csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');
            const response = await fetch('/api/admin/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                // // Store token and redirect
                // localStorage.setItem('token', data.token);
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                window.location.href = '/admin/dashboard'; // Fixed redirect path
            } else {
                setErrors(data.errors || { message: data.message || 'Invalid credentials' });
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
                <h2>Login</h2>
                <form onSubmit={handleSubmit}>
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
                        />
                        {errors.password && <span className="error">{errors.password[0]}</span>}
                    </div>

                    <div className="form-options">
                        <a href="/admin/forgot-password" className="forgot-link">Forgot Password?</a>
                    </div>

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>

                    {errors.message && <div className="error-message">{errors.message}</div>}
                </form>

                {/* <p className="auth-link">
                    Don't have an account? <a href="/admin/register">Register here</a>
                </p> */}
            </div>
        </div>
    );
};

export default Login;