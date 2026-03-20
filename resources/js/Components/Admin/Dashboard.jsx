import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ApiService from '../../services/api.js';
import './Layout.css'

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalEvents: 0,
        upcomingEvents: 0,
        pastEvents: 0
    });
    const [recentEvents, setRecentEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
    console.log('🎯 Dashboard component mounted');
    try {
        const storedUser = localStorage.getItem('user');
        const currentUser = storedUser ? JSON.parse(storedUser) : null;
        console.log('👤 Current user:', currentUser);
        setUser(currentUser);
        fetchDashboardData();
    } catch (err) {
        console.error('⚠️ Failed to parse user from localStorage:', err);
        setUser(null);
        fetchDashboardData();
    }
}, []);


    const fetchDashboardData = async () => {
        try {
            console.log('🔄 Starting dashboard data fetch...');
            
            const token = localStorage.getItem('token');
            console.log('🔑 Token exists:', !!token);
            
            if (!token) {
                throw new Error('No token found in localStorage');
            }

            // Use the correct endpoint
            const response = await fetch('/api/admin/dashboard-stats', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                }
            });

            console.log('📡 Response status:', response.status);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('✅ Dashboard data received:', data);

            // Set the data
            setStats({
                totalEvents: data.stats?.totalEvents || 0,
                upcomingEvents: data.stats?.upcomingEvents || 0,
                pastEvents: data.stats?.pastEvents || 0
            });
            setRecentEvents(data.recentEvents || []);
            
        } catch (error) {
            console.error('❌ Error fetching dashboard data:', error);
            setError(error.message);
            // Set default values so UI still shows
            setStats({
                totalEvents: 0,
                upcomingEvents: 0,
                pastEvents: 0
            });
            setRecentEvents([]);
        } finally {
            setLoading(false);
        }
    };
    // try{
    // const data = await ApiService.getDashboardStats();
    //     console.log('✅ Dashboard data received:', data);

    //     setStats({
    //         totalEvents: data.stats?.totalEvents || 0,
    //         upcomingEvents: data.stats?.upcomingEvents || 0,
    //         pastEvents: data.stats?.pastEvents || 0
    //     });
    //     setRecentEvents(data.recentEvents || []);
    //     setError('');
    // } catch (error) {
    //     console.error('❌ Error fetching dashboard data:', error);
    //     setError(error.message || 'Failed to fetch dashboard data');
    //     setStats({ totalEvents: 0, upcomingEvents: 0, pastEvents: 0 });
    //     setRecentEvents([]);
    // } finally {
    //     setLoading(false);
    // }
// };

    // ✅ FIXED: Make sure we always show SOMETHING
    if (loading) {
        return (
            <div className="dashboard">
                <h1>Dashboard</h1>
                <div className="loading">Loading dashboard data...</div>
                <p>User: {user?.name}</p>
            </div>
        );
    }

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Welcome back, {user?.name || 'User'}!</h1>
                <Link to='/admin/events/create' className="btn-primary">
                    + Create New Event
                </Link>
                
            </div>

            {error && (
                <div className="error-message">
                    <p>Error: {error}</p>
                    <button onClick={fetchDashboardData}>Retry</button>
                </div>
            )}

            {/* Always show stats, even if zero */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">📅</div>
                    <div className="stat-info">
                        <h3>{stats.totalEvents}</h3>
                        <p>Total Events</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">🆕</div>
                    <div className="stat-info">
                        <h3>{stats.upcomingEvents}</h3>
                        <p>Upcoming Events</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">✅</div>
                    <div className="stat-info">
                        <h3>{stats.pastEvents}</h3>
                        <p>Past Events</p>
                    </div>
                </div>
            </div>

            {/* Recent Events Section */}
            <div className="recent-events">
                <h2>Recent Events</h2>
                {recentEvents.length > 0 ? (
                    <div className="events-list">
                        {recentEvents.map(event => (
                            <div key={event.id} className="event-item">
                                <h4>{event.title}</h4>
                                <p>Date: {new Date(event.start_date).toLocaleDateString()}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No recent events found.</p>
                )}
            </div>

        </div>
    );
};

export default Dashboard;