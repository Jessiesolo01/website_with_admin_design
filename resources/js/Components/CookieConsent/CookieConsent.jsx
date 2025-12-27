import React, { useState, useEffect } from 'react';
import './CookieConsent.css';

const CookieConsent = () => {
    const [showBanner, setShowBanner] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        try {
            // Check if user has already made a choice
            const cookieConsent = localStorage.getItem('cookieConsent');
            if (!cookieConsent) {
                setShowBanner(true);
            }
            setIsLoaded(true);
        } catch (error) {
            console.error('Error loading cookie consent:', error);
            setIsLoaded(true);
        }
    }, []);

    const handleAccept = () => {
        try {
            localStorage.setItem('cookieConsent', 'accepted');
            setShowBanner(false);
            initializeCookies();
        } catch (error) {
            console.error('Error accepting cookies:', error);
            setShowBanner(false);
        }
    };

    const handleReject = () => {
        try {
            localStorage.setItem('cookieConsent', 'rejected');
            setShowBanner(false);
            removeCookies();
        } catch (error) {
            console.error('Error rejecting cookies:', error);
            setShowBanner(false);
        }
    };

    const initializeCookies = () => {
        // Add your cookie initialization logic here
        console.log('Cookies initialized');
    };

    const removeCookies = () => {
        // Add logic to remove existing cookies
        console.log('Cookies removed');
    };

    // Don't render until component is loaded
    if (!isLoaded || !showBanner) {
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