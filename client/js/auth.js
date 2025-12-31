// Authentication Module
const authModule = {
    init() {
        this.setupEventListeners();
        this.checkAuth();
    },

    setupEventListeners() {
        // Tab switching
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const tabName = e.target.dataset.tab;
                this.switchTab(tabName);
            });
        });

        // Login form
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Register form
        document.getElementById('registerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // Forgot password
        document.getElementById('forgotPasswordLink')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showForgotPassword();
        });

        // Logout
        document.getElementById('logoutBtn')?.addEventListener('click', () => {
            this.logout();
        });
    },

    switchTab(tabName) {
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelectorAll('.auth-form').forEach(form => {
            form.classList.remove('active');
        });

        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(`${tabName}-form`).classList.add('active');
    },

    async handleLogin() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        try {
            const response = await api.login(email, password);
            if (response.success) {
                this.showNotification('Login successful!', 'success');
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
            }
        } catch (error) {
            this.showNotification(error.message || 'Login failed', 'error');
        }
    },

    async handleRegister() {
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;

        try {
            const response = await api.register({ name, email, password });
            if (response.success) {
                this.showNotification('Registration successful! Please check your email.', 'success');
                setTimeout(() => {
                    this.switchTab('login');
                }, 2000);
            }
        } catch (error) {
            this.showNotification(error.message || 'Registration failed', 'error');
        }
    },

    async checkAuth() {
        const token = api.getToken();
        if (token) {
            try {
                const response = await api.getCurrentUser();
                if (response.success) {
                    document.getElementById('auth-screen').classList.add('hidden');
                    document.getElementById('dashboard').classList.remove('hidden');
                    document.getElementById('userName').textContent = response.user.name;
                    return true;
                }
            } catch (error) {
                console.error('Auth check failed:', error);
                api.setToken(null);
            }
        }
        document.getElementById('auth-screen').classList.remove('hidden');
        document.getElementById('dashboard').classList.add('hidden');
        return false;
    },

    logout() {
        api.setToken(null);
        window.location.reload();
    },

    showForgotPassword() {
        const email = prompt('Enter your email address:');
        if (email) {
            api.forgotPassword(email)
                .then(() => {
                    this.showNotification('Password reset email sent!', 'success');
                })
                .catch(error => {
                    this.showNotification(error.message || 'Failed to send reset email', 'error');
                });
        }
    },

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        document.body.appendChild(notification);

        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });

        setTimeout(() => {
            notification.remove();
        }, 5000);
    }
};

