class ApiService {
    constructor() {
        this.baseURL = ''; // Empty since we're using relative URLs
    }

    // Helper method to get headers
    getHeaders(includeAuth = true) {
        const headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        };

        if (includeAuth) {
            const token = localStorage.getItem('token');
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }
        }

        return headers;
    }

    // Generic request method
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        
        try {
            const response = await fetch(url, {
                headers: this.getHeaders(),
                ...options
            });

            // Handle non-JSON responses
            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                const data = await response.json();
                
                if (!response.ok) {
                    throw data; // Throw the error response
                }
                
                return data;
            } else {
                const text = await response.text();
                if (!response.ok) {
                    throw new Error(text || `HTTP error! status: ${response.status}`);
                }
                return text;
            }
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    // Auth methods
    async login(email, password) {
        return this.request('/api/admin/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        });
    }

    async logout() {
        return this.request('/api/admin/logout', {
            method: 'POST'
        });
    }

    async getCurrentUser() {
        return this.request('/api/admin/user');
    }

    // User Management methods (Super Admin only)
    async createUser(userData) {
        return this.request('/api/admin/users/create', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
    }

    async getUsers() {
        return this.request('/api/admin/users');
    }

    async deleteUser(userId) {
        return this.request(`/api/admin/users/delete/${userId}`, {
            method: 'DELETE'
        });
    }

    // Event methods
    async getEvents() {
        return this.request('/api/admin/events');
    }

    async createEvent(eventData) {
        return this.request('/api/admin/event/create', {
            method: 'POST',
            body: JSON.stringify(eventData)
        });
    }

    async updateEvent(id, eventData) {
        return this.request(`/api/admin/event/update/${id}`, {
            method: 'PUT',
            body: JSON.stringify(eventData)
        });
    }

    async deleteEvent(id) {
        return this.request(`/api/admin/event/delete/${id}`, {
            method: 'DELETE'
        });
    }

    async getDashboardStats() {
        return this.request('/api/admin/dashboard-stats');
    }
    async updateProfile(profileData) {
        return this.request('/api/admin/update-profile', {
            method: 'PUT',
            body: JSON.stringify(profileData)
        });

    }
    async getProfile() {
        return this.request('/api/admin/profile');
    }
}

export default new ApiService();