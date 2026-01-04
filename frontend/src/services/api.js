// API Configuration
const API_BASE_URL = 'http://localhost:3000';

// API Service
const api = {
    // Base fetch wrapper
    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            credentials: 'include',
            ...options,
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Something went wrong');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },

    // Landing/Home
    async getLanding() {
        return this.request('/');
    },

    // Dashboard
    async getDashboard() {
        return this.request('/dashboard');
    },

    // Auth
    async login(email, password) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });
    },

    async register(name, email, password) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify({ name, email, password }),
        });
    },

    async logout() {
        return this.request('/auth/logout', {
            method: 'POST',
        });
    },

    async getCurrentUser() {
        return this.request('/auth/me');
    },

    // Users
    async getUsers() {
        return this.request('/users');
    },
};

export default api;
