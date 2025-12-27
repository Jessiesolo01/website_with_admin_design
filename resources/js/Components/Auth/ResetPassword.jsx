// import React, { useState } from 'react';
// import { useSearchParams } from 'react-router-dom';
// import './Auth.css';

// const ResetPassword = () => {
//     const [searchParams] = useSearchParams();
//     const [formData, setFormData] = useState({
//         token: searchParams.get('token') || '',
//         email: searchParams.get('email') || '',
//         password: '',
//         password_confirmation: ''
//     });
//     const [message, setMessage] = useState('');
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
//         setMessage('');

//         try {
//             const response = await fetch('/admin/reset-password', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify(formData)
//             });

//             const data = await response.json();

//             if (response.ok) {
//                 setMessage(data.message);
//                 setTimeout(() => {
//                     window.location.href = '/login';
//                 }, 2000);
//             } else {
//                 setErrors(data.errors || { message: 'Failed to reset password' });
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
//                 <h2>Set New Password</h2>
                
//                 <form onSubmit={handleSubmit}>
//                     <div className="form-group">
//                         <label>Email</label>
//                         <input
//                             type="email"
//                             name="email"
//                             value={formData.email}
//                             onChange={handleChange}
//                             required
//                             readOnly
//                         />
//                     </div>

//                     <div className="form-group">
//                         <label>New Password</label>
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
//                         <label>Confirm New Password</label>
//                         <input
//                             type="password"
//                             name="password_confirmation"
//                             value={formData.password_confirmation}
//                             onChange={handleChange}
//                             required
//                         />
//                     </div>

//                     <button type="submit" className="auth-btn" disabled={loading}>
//                         {loading ? 'Resetting...' : 'Reset Password'}
//                     </button>

//                     {message && <div className="success-message">{message}</div>}
//                     {errors.message && <div className="error-message">{errors.message}</div>}
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default ResetPassword;


import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import './Auth.css';

const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        token: '',
        email: '',
        password: '',
        password_confirmation: ''
    });
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [passwordRequirements, setPasswordRequirements] = useState({
        hasUpperCase: false,
        hasLowerCase: false,
        hasNumber: false,
        hasSymbol: false,
        hasMinLength: false
    });

    useEffect(() => {
        // ✅ Get token from URL parameters
        const token = searchParams.get('token');
        const email = searchParams.get('email');
        
        if (token && email) {
            setFormData(prev => ({
                ...prev,
                token,
                email
            }));
        }
    }, [searchParams]);

    const validatePassword = (password) => {
        const requirements = {
            hasUpperCase: /[A-Z]/.test(password),
            hasLowerCase: /[a-z]/.test(password),
            hasNumber: /\d/.test(password),
            hasSymbol: /[@$!%*?&]/.test(password),
            hasMinLength: password.length >= 8
        };
        setPasswordRequirements(requirements);
        return requirements;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        // Validate password in real-time
        if (name === 'password') {
            validatePassword(value);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        setMessage('');

        // ✅ Validate passwords match
        if (formData.password !== formData.password_confirmation) {
            setErrors({ message: 'Passwords do not match' });
            setLoading(false);
            return;
        }

        // ✅ Validate password strength
        const requirements = validatePassword(formData.password);
        const isPasswordValid = Object.values(requirements).every(req => req === true);

        if (!isPasswordValid) {
            setErrors({ 
                message: 'Password does not meet all requirements',
                password: ['Password must contain uppercase, lowercase, number, symbol, and be at least 8 characters long']
            });
            setLoading(false);
            return;
        }

        try {
            // ✅ FIXED: Correct API endpoint
            const response = await fetch('/api/admin/reset-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok) {
                setMessage(data.message || 'Password reset successfully! Redirecting to login...');
                setTimeout(() => {
                    navigate('/admin/login'); // ✅ FIXED: Use navigate instead of window.location
                }, 2000);
            } else {
                if (data.errors) {
                    setErrors(data.errors);
                } else {
                    setErrors({ message: data.message || 'Failed to reset password' });
                }
            }
        } catch (error) {
            setErrors({ message: 'Network error. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    const getPasswordRequirementClass = (isMet) => {
        return isMet ? 'requirement-met' : 'requirement-not-met';
    };

    return (
        <div className="auth-container">
            <div className="auth-form">
                <h2>Set New Password</h2>
                <p className="auth-subtitle">Create a strong password to secure your account</p>
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            disabled
                            style={{ backgroundColor: '#f5f5f5', color: '#666' }}
                        />
                    </div>

                    <div className="form-group">
                        <label>Token</label>
                        <input
                            type="text"
                            name="token"
                            value={formData.token}
                            onChange={handleChange}
                            required
                            readOnly
                            style={{ 
                                fontSize: '12px', 
                                color: '#666',
                                backgroundColor: '#f5f5f5'
                            }}
                        />
                    </div>

                    <div className="form-group">
                        <label>New Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            minLength="8"
                            disabled={loading}
                            placeholder="Must include A-Z, a-z, 0-9, and @$!%*?&"
                        />
                        <small className="password-hint">
                            Password must contain uppercase, lowercase, number, and special character
                        </small>
                        
                        {/* Password Requirements Checklist */}
                        <div className="password-requirements">
                            <div className={getPasswordRequirementClass(passwordRequirements.hasUpperCase)}>
                                {passwordRequirements.hasUpperCase ? '✓' : '○'} Uppercase letter (A-Z)
                            </div>
                            <div className={getPasswordRequirementClass(passwordRequirements.hasLowerCase)}>
                                {passwordRequirements.hasLowerCase ? '✓' : '○'} Lowercase letter (a-z)
                            </div>
                            <div className={getPasswordRequirementClass(passwordRequirements.hasNumber)}>
                                {passwordRequirements.hasNumber ? '✓' : '○'} Number (0-9)
                            </div>
                            <div className={getPasswordRequirementClass(passwordRequirements.hasSymbol)}>
                                {passwordRequirements.hasSymbol ? '✓' : '○'} Special character (@$!%*?&)
                            </div>
                            <div className={getPasswordRequirementClass(passwordRequirements.hasMinLength)}>
                                {passwordRequirements.hasMinLength ? '✓' : '○'} At least 8 characters
                            </div>
                        </div>
                        
                        {errors.password && <span className="error">{errors.password[0]}</span>}
                    </div>

                    <div className="form-group">
                        <label>Confirm New Password</label>
                        <input
                            type="password"
                            name="password_confirmation"
                            value={formData.password_confirmation}
                            onChange={handleChange}
                            required
                            disabled={loading}
                            placeholder="Re-enter your new password"
                        />
                        {formData.password_confirmation && formData.password !== formData.password_confirmation && (
                            <span className="error">Passwords do not match</span>
                        )}
                    </div>

                    <button type="submit" className="auth-btn" disabled={loading}>
                        {loading ? 'Resetting...' : 'Reset Password'}
                    </button>

                    {message && <div className="success-message">{message}</div>}
                    {errors.message && <div className="error-message">{errors.message}</div>}
                </form>
            </div>
        </div>
    );
};

export default ResetPassword;


// import React, { useState, useEffect } from 'react';
// import { useSearchParams, useNavigate } from 'react-router-dom';
// import './Auth.css';

// const ResetPassword = () => {
//     const [searchParams] = useSearchParams();
//     const navigate = useNavigate();
//     const [formData, setFormData] = useState({
//         token: '',
//         email: '',
//         password: '',
//         password_confirmation: ''
//     });
//     const [message, setMessage] = useState('');
//     const [errors, setErrors] = useState({});
//     const [loading, setLoading] = useState(false);

//     useEffect(() => {
//         // ✅ Get token from URL parameters
//         const token = searchParams.get('token');
//         const email = searchParams.get('email');
        
//         if (token && email) {
//             setFormData(prev => ({
//                 ...prev,
//                 token,
//                 email
//             }));
//         }
//     }, [searchParams]);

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

//         // ✅ Validate passwords match
//         if (formData.password !== formData.password_confirmation) {
//             setErrors({ message: 'Passwords do not match' });
//             setLoading(false);
//             return;
//         }

//         try {
//             // ✅ FIXED: Correct API endpoint
//             const response = await fetch('/api/admin/reset-password', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'Accept': 'application/json',
//                 },
//                 body: JSON.stringify(formData)
//             });

//             const data = await response.json();

//             if (response.ok) {
//                 setMessage(data.message || 'Password reset successfully! Redirecting to login...');
//                 setTimeout(() => {
//                     navigate('/admin/login'); // ✅ FIXED: Use navigate instead of window.location
//                 }, 2000);
//             } else {
//                 if (data.errors) {
//                     setErrors(data.errors);
//                 } else {
//                     setErrors({ message: data.message || 'Failed to reset password' });
//                 }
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
//                 <h2>Set New Password</h2>
                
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
//                         <label>Token</label>
//                         <input
//                             type="text"
//                             name="token"
//                             value={formData.token}
//                             onChange={handleChange}
//                             required
//                             readOnly
//                             style={{ fontSize: '12px', color: '#666' }}
//                         />
//                     </div>

//                     <div className="form-group">
//                         <label>New Password</label>
//                         <input
//                             type="password"
//                             name="password"
//                             value={formData.password}
//                             onChange={handleChange}
//                             required
//                             minLength="8"
//                             disabled={loading}
//                         />
//                         {errors.password && <span className="error">{errors.password[0]}</span>}
//                     </div>

//                     <div className="form-group">
//                         <label>Confirm New Password</label>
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
//                         {loading ? 'Resetting...' : 'Reset Password'}
//                     </button>

//                     {message && <div className="success-message">{message}</div>}
//                     {errors.message && <div className="error-message">{errors.message}</div>}
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default ResetPassword;