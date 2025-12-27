// import React, { useState } from 'react'
// import { createRoot } from 'react-dom/client';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Register from './Components/Auth/Register.jsx'
// import Login from './Components/Auth/Login.jsx'
// import ForgotPassword from './Components/Auth/ForgotPassword.jsx'
// import ResetPassword from './Components/Auth/ResetPassword.jsx'
// import CreateEvent from './Components/Events/CreateEvent.jsx'
// import UpdateEvent from './Components/Events/UpdateEvent.jsx'
// import ListEvents from './Components/Events/ListEvents.jsx'

// import './Components/Auth/Auth.css';
// import './Components/Events/EventsBackend.css';

// function Api() {
//     return (
//         <Router>
//             <Routes>
//                 <Route path="/admin/login" element={<Login />} />
//                 <Route path="/admin/register" element={<Register />} />
//                 <Route path="/admin/forgot-password" element={<ForgotPassword />} />
//                 <Route path="/admin/reset-password" element={<ResetPassword />} />
//                 <Route path="/admin/event" element={<CreateEvent />} />
//                 <Route path="/admin/event/{id}" element={<UpdateEvent />} />
//                 <Route path="/admin/events" element={<ListEvents />} />

//                 <Route path="/admin" element={<Login />} />
//             </Routes>
//         </Router>
//     );
// }

// const container = document.getElementById('root');
// const root = createRoot(container);
// root.render(<Api />);

import React from 'react'
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './Components/Auth/AuthContext.jsx';
import Register from './Components/Auth/Register'
import Login from './Components/Auth/Login'
import ForgotPassword from './Components/Auth/ForgotPassword'
import ResetPassword from './Components/Auth/ResetPassword'
import CreateEvent from './Components/Events/CreateEvent'
import ViewEvent from './Components/Events/ViewEvent'
import UpdateEvent from './Components/Events/UpdateEvent'
import ListEvents from './Components/Events/ListEvents'
import Dashboard from './Components/Admin/Dashboard'
import Profile from './Components/Admin/Profile.jsx'
import AdminLayout from './Components/Admin/AdminLayout.jsx'
import UserManagement from './Components/Admin/UserManagement.jsx'
import CreateUser from './Components/Admin/CreateUser.jsx';
import UpdateProfile from './Components/Admin/UpdateProfile.jsx';
import ClientContactsList from './Components/Contact/ClientContactsList.jsx';
import PostForm from './Components/Posts/PostForm.jsx';
import PostList from './Components/Posts/PostList.jsx'
import PostView from './Components/Posts/PostView.jsx';
import ProtectedRoute from './Components/Auth/ProtectedRoute.jsx';


import './Components/Auth/Auth.css';
import './Components/Admin/Admin.css';
import './Components/Events/EventsBackend.css';
import './Components/Contact/ClientContacts.css';


// function Api() {
//     return (
//         <Router>
//             <Routes>
//                 {/* Public Auth Routes */}
//                 <Route path="/admin/login" element={<Login />} />
//                 <Route path="/admin/register" element={<Register />} />
//                 <Route path="/admin/forgot-password" element={<ForgotPassword />} />
//                 <Route path="/admin/reset-password" element={<ResetPassword />} />
                
//                 {/* Protected Admin Routes (you can add layout wrapper later) */}
//                 <Route path="/admin/dashboard" element={<AdminLayout />} />
//                 <Route path="/admin/events" element={<ListEvents />} />
//                 <Route path="/admin/events/create" element={<CreateEvent />} />
//                 <Route path="/admin/events/edit/:id" element={<UpdateEvent />} />
//                 <Route path="/admin/profile" element={<Profile />} />

//                 {/* Redirects */}
//                 <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
//                 {/* <Route path="/admin" element={<Navigate to="/admin/login" replace />} /> */}
//                 <Route path="*" element={<Navigate to="/admin/login" replace />} />
//             </Routes>
//         </Router>
//     );
// }

// const AdminRoutes = () => {
//     return (
//         <AdminLayout>
//             <Routes>
//                 <Route path="dashboard" element={
//                     <ProtectedRoute>
//                         <Dashboard />
//                     </ProtectedRoute>
//                 } />
//                 <Route path="events" element={
//                     <ProtectedRoute>
//                         <ListEvents />
//                     </ProtectedRoute>
//                 } />
//                 <Route path="events/create" element={
//                     <ProtectedRoute>
//                         <CreateEvent />
//                     </ProtectedRoute>
//                 } />
//                 <Route path="events/edit/:id" element={
//                     <ProtectedRoute>
//                         <UpdateEvent />
//                     </ProtectedRoute>
//                 } />
//                 <Route path="profile" element={
//                     <ProtectedRoute>
//                         <Profile />
//                     </ProtectedRoute>
//                 } />
//             </Routes>
//         </AdminLayout>
//     );
// };

// function Api() {
//     return (
//         <AuthProvider>
//             <Router>
//                 <Routes>
//                     {/* Public Auth Routes */}
//                     <Route path="/admin/login" element={<Login />} />
//                     <Route path="/admin/register" element={<Register />} />
//                     <Route path="/admin/forgot-password" element={<ForgotPassword />} />
//                     <Route path="/admin/reset-password" element={<ResetPassword />} />
                    
//                     {/* Protected Admin Routes */}
//                     <Route path="/admin/*" element={<AdminRoutes />} />

//                     {/* Redirects */}
//                     <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
//                     <Route path="/" element={<Navigate to="/admin/login" replace />} />
//                     <Route path="*" element={<Navigate to="/admin/login" replace />} />
//                 </Routes>
//             </Router>
//         </AuthProvider>
//     );
// }


// const ProtectedAdminLayout = () => {
//     return (
//         <ProtectedRoute>
//             <AdminLayout>
//                 <Routes>
//                     <Route path="/admin/dashboard" element={<Dashboard />} />
//                     <Route path="/admin/events" element={<ListEvents />} />
//                     <Route path="/admin/events/create" element={<CreateEvent />} />
//                     <Route path="/admin/events/edit/:id" element={<UpdateEvent />} />
//                     <Route path="/admin/profile" element={<Profile />} />
//                     {/* Catch all for admin routes - redirect to dashboard */}
//                     <Route path="/admin/users" element={<UserManagement />} />
//                     <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
//                 </Routes>
//             </AdminLayout>
//         </ProtectedRoute>
//     );
// };

export const ProtectedAdminLayout = () => {
    return (
        <ProtectedRoute>
            <AdminLayout>
                <Routes>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="events" element={<ListEvents />} />
                    <Route path="events/view/:id" element={<ViewEvent />} />
                    <Route path="events/create" element={<CreateEvent />} />
                    <Route path="events/edit/:id" element={<UpdateEvent />} />
                    <Route path="users" element={<UserManagement />} />
                    <Route path="users/create" element={<CreateUser />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="profile/edit" element={<UpdateProfile />} />
                    <Route path="contacts" element={<ClientContactsList />} />
                    <Route path="/posts" element={<PostList />} />
                    <Route path="/posts/create" element={<PostForm />} />
                    <Route path="/posts/edit/:id" element={<PostForm />} />
                    <Route path="/posts/:id" element={<PostView />} />
                    <Route path="/" element={<PostList />} />

                    {/* Catch all for admin routes - redirect to dashboard */}
                    <Route path="*" element={<Navigate to="dashboard" replace />} />
                </Routes>
            </AdminLayout>
        </ProtectedRoute>
    );
};



function Api() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    {/* Public Auth Routes - MUST come first */}
                    <Route path="/admin/login" element={<Login />} />
                    <Route path="/admin/register" element={<Register />} />
                    <Route path="/admin/forgot-password" element={<ForgotPassword />} />
                    <Route path="/admin/reset-password" element={<ResetPassword />} />
                    
                    {/* Protected Admin Routes with Layout */}
                    <Route path="/admin/*" element={<ProtectedAdminLayout />} />

                    {/* Redirects */}
                    <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
                    <Route path="/" element={<Navigate to="/admin/login" replace />} />
                    {/* <Route path="/admin*" element={<Navigate to="/admin/login" replace />} /> */}
                </Routes>
            </Router>
        </AuthProvider>
    );
}

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<Api />);