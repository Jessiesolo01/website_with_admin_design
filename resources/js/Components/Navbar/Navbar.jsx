import React, { useEffect, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/dolamichest-logo.jpeg'
import menu_icon from '../../assets/menu-icon.png'
import { Link as ScrollLink } from 'react-scroll';
import { NavLink, useLocation } from 'react-router-dom';

const Navbar = ({ hasEventNotification = false }) => {
    const [sticky, setSticky] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);
    const [showEventDropdown, setShowEventDropdown] = useState(false);
    const [mobileDropdownActive, setMobileDropdownActive] = useState(false);
    const location = useLocation();
    
    const isHomePage = location.pathname === '/';
    
    useEffect(() => {
        if (isHomePage) {
            const handleScroll = () => {
                setSticky(window.scrollY > 50);
            };
            
            window.addEventListener('scroll', handleScroll);
            return () => window.removeEventListener('scroll', handleScroll);
        } else {
            // Always sticky on non-home pages
            setSticky(true);
        }
    }, [isHomePage]);

    const toggleMenu = () => {
        setMobileMenu(!mobileMenu);
        setShowEventDropdown(false);
        setMobileDropdownActive(false);
    }

    const closeMenu = () => {
        setMobileMenu(false);
        setShowEventDropdown(false);
        setMobileDropdownActive(false);
    }

    const toggleEventDropdown = (e) => {
        e.stopPropagation();
        if (mobileMenu) {
            // Mobile: toggle dropdown with class
            setMobileDropdownActive(!mobileDropdownActive);
        } else {
            // Desktop: toggle hover dropdown
            setShowEventDropdown(!showEventDropdown);
        }
    }

    // Close dropdown when clicking outside (for desktop)
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!mobileMenu && showEventDropdown) {
                const dropdown = document.querySelector('.dropdown-parent');
                if (dropdown && !dropdown.contains(event.target)) {
                    setShowEventDropdown(false);
                }
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [mobileMenu, showEventDropdown]);

    return (
        <nav 
            className={`${sticky ? 'dark-nav' : ''} ${hasEventNotification ? 'with-notification' : ''}`}
        >
            <div className="container nav-container">
                <div className='div-comp-name'>
                    <NavLink to="/" onClick={closeMenu}>
                        <img src={logo} alt="" className='logo' />
                    </NavLink>
                    <NavLink to="/" onClick={closeMenu}>
                        <div className='comp-name'>
                            Dolamichest <br/>
                            Nigeria Limited
                        </div>
                    </NavLink>
                </div>
                
                {/* Desktop Menu */}
                <ul className={mobileMenu ? 'mobile-menu' : 'hide-mobile-menu'}>
                    <img src={menu_icon} alt="" className='menu-icon menu-side' onClick={toggleMenu}/>
                    
                    <li><NavLink to="/" onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
                    
                    {/* About us */}
                    <li>
                        {isHomePage ? (
                            <ScrollLink 
                                to='about' 
                                smooth={true} 
                                offset={-150} 
                                duration={500} 
                                onClick={closeMenu}
                            >
                                About us
                            </ScrollLink>
                        ) : (
                            <NavLink to="/#about" onClick={closeMenu}>
                                About us
                            </NavLink>
                        )}
                    </li>
                    
                    {/* Our Services */}
                    <li>
                        {isHomePage ? (
                            <ScrollLink 
                                to='services-section' 
                                smooth={true} 
                                offset={-260} 
                                duration={500} 
                                onClick={closeMenu}
                            >
                                Our Services
                            </ScrollLink>
                        ) : (
                            <NavLink to="/#services-section" onClick={closeMenu}>
                                Our Services
                            </NavLink>
                        )}
                    </li>
                    
                    {/* Testimonials */}
                    <li>
                        {isHomePage ? (
                            <ScrollLink 
                                to='logo-testimonials' 
                                smooth={true} 
                                offset={-260} 
                                duration={500} 
                                onClick={closeMenu}
                            >
                                Our Clients
                            </ScrollLink>
                        ) : (
                            <NavLink to="/#logo-testimonials" onClick={closeMenu}>
                                Our Clients
                            </NavLink>
                        )}
                    </li>
                    
                    {/* Events Dropdown */}
                    <li 
                        className={`dropdown-parent ${mobileDropdownActive ? 'active' : ''}`}
                        onMouseEnter={!mobileMenu ? () => setShowEventDropdown(true) : undefined}
                        onMouseLeave={!mobileMenu ? () => setShowEventDropdown(false) : undefined}
                    >
                        <span 
                            className="dropdown-trigger" 
                            onClick={toggleEventDropdown}
                            onMouseEnter={!mobileMenu ? () => setShowEventDropdown(true) : undefined}
                        >
                            Events
                        </span>
                        <ul className="dropdown-menu">
                            <li><NavLink to="/upcoming-events" onClick={closeMenu}>Upcoming Events</NavLink></li>
                            <li><NavLink to="/events/list" onClick={closeMenu}>All Events</NavLink></li>
                        </ul>
                    </li>
                    
                    {/* Research */}
                    <li>
                        {isHomePage ? (
                            <ScrollLink 
                                to='posts' 
                                smooth={true} 
                                offset={-260} 
                                duration={500} 
                                onClick={closeMenu}
                            >
                                Research
                            </ScrollLink>
                        ) : (
                            <NavLink to="/#posts" onClick={closeMenu}>
                                Research
                            </NavLink>
                        )}
                    </li>
                    
                    {/* Gallery Link */}
                    <li>
                        <NavLink 
                            to="/gallery" 
                            onClick={closeMenu}
                            className={({ isActive }) => isActive ? 'active' : ''}
                        >
                            Gallery
                        </NavLink>
                    </li>
                    
                    {/* Contact us */}
                    <li className="contact-li">
                        {isHomePage ? (
                            <ScrollLink 
                                to='contact' 
                                smooth={true} 
                                offset={-260} 
                                duration={500} 
                                className='contact-btn' 
                                onClick={closeMenu}
                            >
                                Contact us
                            </ScrollLink>
                        ) : (
                            <NavLink to="/#contact" className='contact-btn' onClick={closeMenu}>
                                Contact us
                            </NavLink>
                        )}
                    </li>
                </ul>
                
                <img src={menu_icon} alt="" className='menu-icon' onClick={toggleMenu}/>
            </div>
        </nav>
    )
}

export default Navbar;