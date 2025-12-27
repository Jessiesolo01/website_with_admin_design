// import React, { useState } from 'react';
// import './Auth.css';

// const ForgotPassword = () => {
//     const [email, setEmail] = useState('');
//     const [message, setMessage] = useState('');
//     const [errors, setErrors] = useState({});
//     const [loading, setLoading] = useState(false);

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setErrors({});
//         setMessage('');

//         try {
//             const response = await fetch('/admin/forgot-password', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({ email })
//             });

//             const data = await response.json();

//             if (response.ok) {
//                 setMessage(data.message);
//             } else {
//                 setErrors(data.errors || { message: 'Failed to send reset link' });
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
//                 <h2>Reset Your Password</h2>
//                 <p className="auth-subtitle">Enter your email address and we'll send you a link to reset your password.</p>
                
//                 <form onSubmit={handleSubmit}>
//                     <div className="form-group">
//                         <label>Email Address</label>
//                         <input
//                             type="email"
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                             required
//                         />
//                         {errors.email && <span className="error">{errors.email[0]}</span>}
//                     </div>

//                     <button type="submit" className="auth-btn" disabled={loading}>
//                         {loading ? 'Sending...' : 'Send Reset Link'}
//                     </button>

//                     {message && <div className="success-message">{message}</div>}
//                     {errors.message && <div className="error-message">{errors.message}</div>}
//                 </form>

//                 <p className="auth-link">
//                     Remember your password? <a href="/login">Back to Login</a>
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default ForgotPassword;


import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        setMessage('');

        try {
            // ✅ FIXED: Correct API endpoint
            const response = await fetch('/api/admin/forgot-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (response.ok) {
                setMessage(data.message || 'Password reset link sent to your email');
                setEmail(''); // Clear form on success
            } else {
                if (data.errors) {
                    setErrors(data.errors);
                } else {
                    setErrors({ message: data.message || 'Failed to send reset link' });
                }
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
                <h2>Reset Your Password</h2>
                <p className="auth-subtitle">Enter your email address and we'll send you a link to reset your password.</p>
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={loading}
                        />
                        {errors.email && <span className="error">{errors.email[0]}</span>}
                    </div>

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading ? 'Sending...' : 'Send Reset Link'}
                    </button>

                    {message && <div className="success-message">{message}</div>}
                    {errors.message && <div className="error-message">{errors.message}</div>}
                </form>

                {/* ✅ FIXED: Correct login path */}
                <p className="auth-link">
                    Remember your password? <Link to="/admin/login">Back to Login</Link>
                </p>
            </div>
        </div>
    );
};

export default ForgotPassword;