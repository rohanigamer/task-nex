// API Service
// For production, use your backend URL (e.g., Render, Railway, etc.)
// For local development, use: 'http://localhost:3000/api'
const API_BASE_URL = process.env.API_URL || window.location.origin.includes('web.app') || window.location.origin.includes('firebaseapp')
  ? 'https://your-backend-url.onrender.com/api'  // Replace with your actual backend URL
  : window.location.origin + '/api';

class ApiService {
    constructor() {
        this.token = localStorage.getItem('token');
    }

    setToken(token) {
        this.token = token;
        if (token) {
            localStorage.setItem('token', token);
        } else {
            localStorage.removeItem('token');
        }
    }

    getToken() {
        return this.token || localStorage.getItem('token');
    }

    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const token = this.getToken();

        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...(token && { Authorization: `Bearer ${token}` })
            },
            ...options
        };

        if (options.body && typeof options.body === 'object') {
            config.body = JSON.stringify(options.body);
        }

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                if (response.status === 401) {
                    this.setToken(null);
                    window.location.reload();
                }
                throw new Error(data.message || 'Request failed');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // Auth
    async register(userData) {
        return this.request('/auth/register', {
            method: 'POST',
            body: userData
        });
    }

    async login(email, password) {
        const response = await this.request('/auth/login', {
            method: 'POST',
            body: { email, password }
        });
        if (response.token) {
            this.setToken(response.token);
        }
        return response;
    }

    async getCurrentUser() {
        return this.request('/auth/me');
    }

    async forgotPassword(email) {
        return this.request('/auth/forgot-password', {
            method: 'POST',
            body: { email }
        });
    }

    async resetPassword(token, password) {
        return this.request('/auth/reset-password', {
            method: 'POST',
            body: { token, password }
        });
    }

    // Users
    async getUsers() {
        return this.request('/users');
    }

    async getUser(id) {
        return this.request(`/users/${id}`);
    }

    async updateUser(id, data) {
        return this.request(`/users/${id}`, {
            method: 'PUT',
            body: data
        });
    }

    // Customers
    async getCustomers() {
        return this.request('/customers');
    }

    async createCustomer(data) {
        return this.request('/customers', {
            method: 'POST',
            body: data
        });
    }

    async updateCustomer(id, data) {
        return this.request(`/customers/${id}`, {
            method: 'PUT',
            body: data
        });
    }

    async deleteCustomer(id) {
        return this.request(`/customers/${id}`, {
            method: 'DELETE'
        });
    }

    // Projects
    async getProjects() {
        return this.request('/projects');
    }

    async createProject(data) {
        return this.request('/projects', {
            method: 'POST',
            body: data
        });
    }

    async updateProject(id, data) {
        return this.request(`/projects/${id}`, {
            method: 'PUT',
            body: data
        });
    }

    async deleteProject(id) {
        return this.request(`/projects/${id}`, {
            method: 'DELETE'
        });
    }

    // Tasks
    async getTasks() {
        return this.request('/tasks');
    }

    async createTask(data) {
        return this.request('/tasks', {
            method: 'POST',
            body: data
        });
    }

    async updateTask(id, data) {
        return this.request(`/tasks/${id}`, {
            method: 'PUT',
            body: data
        });
    }

    async deleteTask(id) {
        return this.request(`/tasks/${id}`, {
            method: 'DELETE'
        });
    }

    // Subscriptions
    async getSubscriptions() {
        return this.request('/subscriptions');
    }

    async createSubscription(data) {
        return this.request('/subscriptions', {
            method: 'POST',
            body: data
        });
    }

    async cancelSubscription(id) {
        return this.request(`/subscriptions/${id}`, {
            method: 'DELETE'
        });
    }

    // Payments
    async getInvoices() {
        return this.request('/payments/invoices');
    }

    async createPaymentIntent(amount, currency = 'usd') {
        return this.request('/payments/create-intent', {
            method: 'POST',
            body: { amount, currency }
        });
    }

    // Analytics
    async getDashboardAnalytics() {
        return this.request('/analytics/dashboard');
    }

    async getRevenueAnalytics(startDate, endDate) {
        const params = new URLSearchParams();
        if (startDate) params.append('startDate', startDate);
        if (endDate) params.append('endDate', endDate);
        return this.request(`/analytics/revenue?${params}`);
    }
}

const api = new ApiService();

