import React, { useState, useEffect } from 'react';
import './CookieConsent.css';

const CookieConsent = () => {
    const [showBanner, setShowBanner] = useState(false);

    // Always show banner on component mount (every session)
    useEffect(() => {
        // Always show after a short delay for better UX
        const timer = setTimeout(() => {
            setShowBanner(true);
            console.log('Cookie banner shown on session start');
        }, 1500); // 1.5 second delay

        return () => clearTimeout(timer);
    }, []);

    const handleAccept = () => {
        // Store preference for next session only
        try {
            sessionStorage.setItem('cookieConsent', 'accepted');
            console.log('Cookie consent accepted for this session');
        } catch (error) {
            console.error('Error storing cookie consent:', error);
        }
        
        setShowBanner(false);
        initializeCookies();
    };

    const handleReject = () => {
        // Store preference for next session only
        try {
            sessionStorage.setItem('cookieConsent', 'rejected');
            console.log('Cookie consent rejected for this session');
        } catch (error) {
            console.error('Error storing cookie consent:', error);
        }
        
        setShowBanner(false);
        removeCookies();
    };

    const initializeCookies = () => {
        // Add your cookie initialization logic here
        console.log('Cookies initialized');
        // Example: Google Analytics
        // window.gtag('consent', 'update', { analytics_storage: 'granted' });
    };

    const removeCookies = () => {
        // Add logic to remove existing cookies
        console.log('Cookies removed');
        // Example: clear analytics cookies
    };

    // Don't show banner if already made a choice in this session
    // This prevents banner from showing again if user navigates to another page
    useEffect(() => {
        const checkSession = () => {
            try {
                const sessionConsent = sessionStorage.getItem('cookieConsent');
                if (sessionConsent) {
                    setShowBanner(false);
                }
            } catch (error) {
                console.error('Error checking session storage:', error);
            }
        };
        
        checkSession();
    }, []);

    // Don't render if banner shouldn't show
    if (!showBanner) {
        return null;
    }

    return (
        <div className="cookie-consent">
            <div className="cookie-content">
                <div className="cookie-icon">🍪</div>
                <div className="cookie-text">
                    <h3>We value your privacy</h3>
                    <p>
                        We use cookies to enhance your browsing experience, serve personalized ads or content, 
                        and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
                    </p>
                </div>
            </div>
            <div className="cookie-buttons">
                <button className="cookie-btn reject" onClick={handleReject}>
                    Reject All
                </button>
                <button className="cookie-btn accept" onClick={handleAccept}>
                    Accept All
                </button>
            </div>
        </div>
    );
};

export default CookieConsent;