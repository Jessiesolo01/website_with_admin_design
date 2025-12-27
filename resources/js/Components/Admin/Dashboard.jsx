import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ApiService from '../../services/api.js';
import './Layout.css'

// const Dashboard = () => {
//     const [stats, setStats] = useState({
//         totalEvents: 0,
//         upcomingEvents: 0,
//         pastEvents: 0
//     });
//     const [recentEvents, setRecentEvents] = useState([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         fetchDashboardData();
//     }, []);

//     const fetchDashboardData = async () => {
//         try {
//             const token = localStorage.getItem('token');
//             const response = await fetch('/api/admin/dashboard-stats', {
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Accept': 'application/json'
//                 }
//             });

//             if (response.ok) {
//                 const data = await response.json();
//                 setStats(data.stats);
//                 setRecentEvents(data.recentEvents);
//             }
//         } catch (error) {
//             console.error('Error fetching dashboard data:', error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     if (loading) {
//         return <div className="loading">Loading dashboard...</div>;
//     }

//     return (
//         <div className="dashboard">
//             <div className="dashboard-header">
//                 <h1>Dashboard Overview</h1>
//                 <Link to="/admin/events/create" className="btn-primary">
//                     + Create New Event
//                 </Link>
//             </div>

//             {/* Stats Cards */}
//             <div className="stats-grid">
//                 <div className="stat-card">
//                     <div className="stat-icon">📅</div>
//                     <div className="stat-info">
//                         <h3>{stats.totalEvents}</h3>
//                         <p>Total Events</p>
//                     </div>
//                 </div>
//                 <div className="stat-card">
//                     <div className="stat-icon">🆕</div>
//                     <div className="stat-info">
//                         <h3>{stats.upcomingEvents}</h3>
//                         <p>Upcoming Events</p>
//                     </div>
//                 </div>
//                 <div className="stat-card">
//                     <div className="stat-icon">✅</div>
//                     <div className="stat-info">
//                         <h3>{stats.pastEvents}</h3>
//                         <p>Past Events</p>
//                     </div>
//                 </div>
//             </div>

//             {/* Recent Events */}
//             <div className="recent-events">
//                 <h2>Recent Events</h2>
//                 {recentEvents.length > 0 ? (
//                     <div className="events-list">
//                         {recentEvents.map(event => (
//                             <div key={event.id} className="event-item">
//                                 <div className="event-info">
//                                     <h4>{event.title}</h4>
//                                     <p>{new Date(event.date).toLocaleDateString()}</p>
//                                 </div>
//                                 <div className="event-actions">
//                                     <Link 
//                                         to={`/admin/events/edit/${event.id}`} 
//                                         className="btn-edit"
//                                     >
//                                         Edit
//                                     </Link>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 ) : (
//                     <p>No events found. <Link to="/admin/events/create">Create your first event</Link></p>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default Dashboard;



// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import apiService from '../../services/api';

// const Dashboard = () => {
//     const [stats, setStats] = useState({
//         totalEvents: 0,
//         upcomingEvents: 0,
//         pastEvents: 0
//     });
//     const [recentEvents, setRecentEvents] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [user, setUser] = useState(null);

//     useEffect(() => {
//         const currentUser = JSON.parse(localStorage.getItem('user'));
//         setUser(currentUser);
//         fetchDashboardData();
//     }, []);

//     const fetchDashboardData = async () => {
//         try {
//         //     const statsData = await apiService.getDashboardStats();
//         //     setStats(statsData.stats);
//         //     setRecentEvents(statsData.recentEvents || []);


//         // const token = localStorage.getItem('token');
//         //     const response = await fetch('/api/admin/dashboard-stats', {
//         //         headers: {
//         //             'Authorization': `Bearer ${token}`,
//         //             'Accept': 'application/json'
//         //         }
//         //     });

//         console.log('🔄 Fetching dashboard data...');
            
//             // Option 1: Using apiService (recommended)
//             const statsData = await apiService.getDashboardStats();
//             console.log('📊 Dashboard data:', statsData);
//             setStats(statsData.stats || {
//                 totalEvents: 0,
//                 upcomingEvents: 0,
//                 pastEvents: 0
//             });
//             setRecentEvents(statsData.recentEvents || []);

//         } catch (error) {
//             console.error('Error fetching dashboard data:', error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     if (loading) {
//         return <div className="loading">Loading dashboard...</div>;
//     }

//     return (
//         <div className="dashboard">
//             <div className="dashboard-header">
//                 <h1>Welcome back, {user?.name}!
// </h1>
//                 <Link to="/admin/events/create" className="btn-primary">
//                     + Create New Event
//                 </Link>
//             </div>

//             {/* Stats Cards */}
//             <div className="stats-grid">
//                 <div className="stat-card">
//                     <div className="stat-icon">📅</div>
//                     <div className="stat-info">
//                         <h3>{stats.totalEvents}</h3>
//                         <p>Total Events</p>
//                     </div>
//                 </div>
//                 <div className="stat-card">
//                     <div className="stat-icon">🆕</div>
//                     <div className="stat-info">
//                         <h3>{stats.upcomingEvents}</h3>
//                         <p>Upcoming Events</p>
//                     </div>
//                 </div>
//                 <div className="stat-card">
//                     <div className="stat-icon">✅</div>
//                     <div className="stat-info">
//                         <h3>{stats.pastEvents}</h3>
//                         <p>Past Events</p>
//                     </div>
//                 </div>
//             </div>

//             {/* Recent Events */}
//             <div className="recent-events">
//                 <h2>Recent Events</h2>
//                 {recentEvents.length > 0 ? (
//                     <div className="events-list">
//                         {recentEvents.map(event => (
//                             <div key={event.id} className="event-item">
//                                 <div className="event-info">
//                                     <h4>{event.title}</h4>
//                                     <p>{new Date(event.date).toLocaleDateString()}</p>
//                                 </div>
//                                 <div className="event-actions">
//                                     <Link 
//                                         to={`/admin/events/edit/${event.id}`} 
//                                         className="btn-edit"
//                                     >
//                                         Edit
//                                     </Link>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 ) : (
//                     <p>No events found. <Link to="/admin/events/create">Create your first event</Link></p>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default Dashboard;





// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';

// const Dashboard = () => {
//     const [stats, setStats] = useState({
//         totalEvents: 0,
//         upcomingEvents: 0,
//         pastEvents: 0
//     });
//     const [recentEvents, setRecentEvents] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [user, setUser] = useState(null);
//     const [error, setError] = useState(''); // Add this line

//     useEffect(() => {
//         const currentUser = JSON.parse(localStorage.getItem('user'));
//         console.log('👤 Current user:', currentUser);
//         setUser(currentUser);
//         fetchDashboardData();
//     }, []);

//     const fetchDashboardData = async () => {
//         try {
//             console.log('🔄 Fetching dashboard data directly...');
            
//             const token = localStorage.getItem('token');
//             console.log('🔑 Token exists:', !!token);
//             console.log('🔑 Token value:', token);
            
//             if (!token) {
//                 throw new Error('No token found in localStorage');
//             }

//             console.log('🌐 Making request to /admin/dashboard-stats');
            
//             const response = await fetch('/api/admin/dashboard-stats', {
//                 method: 'GET',
//                 headers: {
//                     'Authorization': `Bearer ${token}`,
//                     'Accept': 'application/json',
//                     'Content-Type': 'application/json',
//                 },
//                 credentials: 'include'
//             });

//             console.log('📡 Response status:', response.status);
//             console.log('📡 Response headers:', response.headers);

//             if (!response.ok) {
//                 const errorText = await response.text();
//                 console.error('❌ Response not OK:', errorText);
//                 throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
//             }

//             const data = await response.json();
//             console.log('✅ Dashboard API response:', data);

//             if (data && data.stats) {
//                 setStats(data.stats);
//                 setRecentEvents(data.recentEvents || []);
//             } else {
//                 console.warn('⚠️ No stats in response, using defaults');
//                 setStats({
//                     totalEvents: 0,
//                     upcomingEvents: 0,
//                     pastEvents: 0
//                 });
//                 setRecentEvents([]);
//             }
            
//         } catch (error) {
//             console.error('❌ Error fetching dashboard data:', error);
//             setError('Failed to load dashboard data: ' + error.message);
//             // Set default values for display
//             setStats({
//                 totalEvents: 0,
//                 upcomingEvents: 0,
//                 pastEvents: 0
//             });
//             setRecentEvents([]);
//         } finally {
//             setLoading(false);
//         }
//     };

//     if (loading) {
//         return (
//             <div className="dashboard">
//                 <div className="loading">Loading dashboard...</div>
//             </div>
//         );
//     }

//     return (
//         <div className="dashboard">
//             <div className="dashboard-header">
//                 <h1>Welcome back, {user?.name}!</h1>
//                 <Link to="/admin/events/create" className="btn-primary">
//                     + Create New Event
//                 </Link>
//             </div>

//             {/* Show error message if any */}
//             {error && (
//                 <div className="error-message">
//                     <h3>Error Loading Dashboard</h3>
//                     <p>{error}</p>
//                     <button onClick={fetchDashboardData} className="btn-primary">
//                         Retry
//                     </button>
//                 </div>
//             )}

//             {/* Stats Cards - Only show if no error */}
//             {!error && (
//                 <>
//                     <div className="stats-grid">
//                         <div className="stat-card">
//                             <div className="stat-icon">📅</div>
//                             <div className="stat-info">
//                                 <h3>{stats.totalEvents}</h3>
//                                 <p>Total Events</p>
//                             </div>
//                         </div>
//                         <div className="stat-card">
//                             <div className="stat-icon">🆕</div>
//                             <div className="stat-info">
//                                 <h3>{stats.upcomingEvents}</h3>
//                                 <p>Upcoming Events</p>
//                             </div>
//                         </div>
//                         <div className="stat-card">
//                             <div className="stat-icon">✅</div>
//                             <div className="stat-info">
//                                 <h3>{stats.pastEvents}</h3>
//                                 <p>Past Events</p>
//                             </div>
//                         </div>
//                     </div>

//                     {/* Recent Events */}
//                     <div className="recent-events">
//                         <h2>Recent Events</h2>
//                         {recentEvents.length > 0 ? (
//                             <div className="events-list">
//                                 {recentEvents.map(event => (
//                                     <div key={event.id} className="event-item">
//                                         <div className="event-info">
//                                             <h4>{event.title}</h4>
//                                             <p>{new Date(event.date).toLocaleDateString()}</p>
//                                         </div>
//                                         <div className="event-actions">
//                                             <Link 
//                                                 to={`/admin/events/edit/${event.id}`} 
//                                                 className="btn-edit"
//                                             >
//                                                 Edit
//                                             </Link>
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>
//                         ) : (
//                             <p>No events found. <Link to="/admin/events/create">Create your first event</Link></p>
//                         )}
//                     </div>
//                 </>
//             )}
//         </div>
//     );
// };

// export default Dashboard;



// In Dashboard.jsx - Fix the loading and error states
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

    // useEffect(() => {
    //     console.log('🎯 Dashboard component mounted');
    //     const currentUser = JSON.parse(localStorage.getItem('user'));
    //     console.log('👤 Current user:', currentUser);
    //     setUser(currentUser);
    //     fetchDashboardData();
    // }, []);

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