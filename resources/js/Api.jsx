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
import GalleryManager from './Components/Gallery/GalleryManager.jsx';
import ProtectedRoute from './Components/Auth/ProtectedRoute.jsx';


import './Components/Auth/Auth.css';
import './Components/Admin/Admin.css';
import './Components/Events/EventsBackend.css';
import './Components/Contact/ClientContacts.css';
import './Components/Posts/PostsBackend.css';
import './Components/Gallery/GalleryManager.css';

export const ProtectedAdminLayout = () => {
    return (
        <ProtectedRoute>
            <AdminLayout>
                <Routes>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="gallery" element={<GalleryManager />} />
                    <Route path="events" element={<ListEvents />} />
                    <Route path="events/view/:id" element={<ViewEvent />} />
                    <Route path="events/create" element={<CreateEvent />} />
                    <Route path="events/edit/:id" element={<UpdateEvent />} />
                    <Route path="users" element={<UserManagement />} />
                    <Route path="users/create" element={<CreateUser />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="profile/edit" element={<UpdateProfile />} />
                    <Route path="contacts" element={<ClientContactsList />} />
                    <Route path="posts" element={<PostList />} />
                    <Route path="posts/create" element={<PostForm />} />
                    <Route path="posts/edit/:id" element={<PostForm />} />
                    <Route path="posts/view/:id" element={<PostView />} />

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