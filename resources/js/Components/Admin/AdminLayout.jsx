import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.css';
import Dashboard from './Dashboard.jsx';
import CreateEvent from '../Events/CreateEvent.jsx';
import UpdateEvent from '../Events/UpdateEvent.jsx';
import ListEvents from '../Events/ListEvents.jsx';
import Profile from './Profile.jsx';
import UserManagement from './UserManagement.jsx';
import ClientContactsList from '../Contact/ClientContactsList.jsx';
import CreateUser from './CreateUser.jsx';
import UpdateProfile from './UpdateProfile.jsx';
import ViewEvent from '../Events/ViewEvent.jsx';
import PostList from '../Posts/PostList.jsx';
import PostView from '../Posts/PostView.jsx';
import PostForm from '../Posts/PostForm.jsx';
import GalleryManager from '../Gallery/GalleryManager.jsx';


const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [isSuperAdmin, setIsSuperAdmin] = useState(null);
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const location = useLocation();

    useEffect(() => {
        fetchCurrentUser();
    }, []);

    const fetchCurrentUser = async () => {
        try {
            const token = localStorage.getItem('token');
            
            if (!token) {
                setLoading(false);
                return;
            }

            const response = await fetch('/api/admin/user', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                const user = await response.json();
                setUserData(user);
                
                const userRole = user.role?.toString().toLowerCase().trim();
                setIsSuperAdmin(userRole === 'super_admin');
                
                localStorage.setItem('user', JSON.stringify(user));
            } else {
                checkLocalStorageUser();
            }
        } catch (error) {
            checkLocalStorageUser();
        } finally {
            setLoading(false);
        }
    };

    const checkLocalStorageUser = () => {
        try {
            const userDataString = localStorage.getItem('user');
            
            if (userDataString) {
                const user = JSON.parse(userDataString);
                setUserData(user);
                
                const userRole = user.role?.toString().toLowerCase().trim();
                setIsSuperAdmin(userRole === 'super_admin');
            } else {
                setIsSuperAdmin(false);
            }
        } catch (error) {
            setIsSuperAdmin(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/admin/login';
    };

    const renderContent = () => {
        const path = location.pathname;
        console.log('Current path in AdminLayout:', path); 
        
        if (path === '/admin/dashboard') return <Dashboard />;
        if (path === '/admin/gallery') return <GalleryManager />;
        if (path === '/admin/profile') return <Profile />;
        if (path === '/admin/profile/edit') return <UpdateProfile />;
        if (path === '/admin/users') return <UserManagement />;
        if (path === '/admin/users/create') return <CreateUser />;
        if (path === '/admin/events') return <ListEvents />;
        if (path === '/admin/events/create') return <CreateEvent />;
        if (path === '/admin/contacts') return <ClientContactsList />;
        if (path === '/admin/posts') return <PostList />;
        if (path === '/admin/posts/create') return <PostForm />;
        if (path.startsWith('/admin/events/view')) return <ViewEvent />;
        // if (path === '/admin/events/view/:id') return <ViewEvent />;

        if (path.startsWith('/admin/events/edit')) return <UpdateEvent />;
        if (path.startsWith('/admin/posts/edit')) return <PostForm />;
        if (path.startsWith('/admin/posts/view')) return <PostView />;
        
        return <Dashboard />;
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-text">Loading...</div>
                <div className="loading-spinner"></div>
            </div>
        );
    }

    return (
        <div className="admin-layout">
            {/* Sidebar */}
            <div className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <h2>Admin Panel</h2>
                    <button 
                        className="toggle-btn"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        {sidebarOpen ? '◀' : '▶'}
                    </button>
                </div>
                
                <nav className="sidebar-nav">
                    <Link 
                        to="/admin/dashboard" 
                        className={`nav-item ${location.pathname === '/admin/dashboard' ? 'active' : ''}`}
                        title="Dashboard"
                    >
                        <span className="nav-icon">📊</span>
                        <span className="nav-text">Dashboard</span>
                    </Link>

                    <Link 
                        to="/admin/contacts" 
                        className={`nav-item ${location.pathname === '/admin/contacts' ? 'active' : ''}`}
                        title="Contacts"
                    >
                        <span className="nav-icon">📞</span>
                        <span className="nav-text">Contacts</span>
                    </Link>
                    
                    <Link 
                        to="/admin/profile" 
                        className={`nav-item ${location.pathname === '/admin/profile' ? 'active' : ''}`}
                        title="Profile"
                    >
                        <span className="nav-icon">👤</span>
                        <span className="nav-text">Profile</span>
                    </Link>

                    {isSuperAdmin && (
                        <Link 
                            to="/admin/users" 
                            className={`nav-item ${location.pathname === '/admin/users' ? 'active' : ''}`}
                            title="User Management"
                        >
                            <span className="nav-icon">👥</span>
                            <span className="nav-text">User Management</span>
                        </Link>
                    )}
                    
                    <Link 
                        to="/admin/events" 
                        className={`nav-item ${location.pathname.includes('/admin/events') ? 'active' : ''}`}
                        title="Events"
                    >
                        <span className="nav-icon">📅</span>
                        <span className="nav-text">Events</span>
                    </Link>

                    <Link 
                        to="/admin/posts" 
                        className={`nav-item ${location.pathname.includes('/admin/posts') ? 'active' : ''}`}
                        title="Posts"
                    >
                        <span className="nav-icon">📄</span>
                        <span className="nav-text">Posts</span>
                    </Link>

                    <Link 
                        to="/admin/gallery" 
                        className={`nav-item ${location.pathname.includes('/admin/gallery') ? 'active' : ''}`}
                        title="Gallery Management"
                    >
                        <span className="nav-icon">🖼️</span>
                        <span className="nav-text">Gallery</span>
                    </Link>

                </nav>
            </div>

            {/* Main Content */}
            <div className="main-content">
                {/* Header */}
                <header className="admin-header">
                    <div className="header-left">
                        <h1>Admin Dashboard</h1>
                        {userData && (
                            <div className="user-info">
                                <div className="user-details">
                                    <span className="welcome-text">
                                        Welcome, <strong>{userData.user_name || userData.name || userData.email}</strong>
                                    </span>
                                    <span className={`role-badge ${userData.role}`}>
                                        {userData.role}
                                    </span>
                                    {isSuperAdmin && (
                                        <span className="super-admin-badge">
                                            Super Admin
                                        </span>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="header-right">
                        <button 
                            className="logout-btn" 
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="content-area">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;

