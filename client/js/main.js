// Main Application Entry Point
const modalModule = {
    init() {
        document.querySelector('.modal-close')?.addEventListener('click', () => {
            this.close();
        });

        document.getElementById('modal-overlay')?.addEventListener('click', (e) => {
            if (e.target.id === 'modal-overlay') {
                this.close();
            }
        });
    },

    close() {
        document.getElementById('modal-overlay').classList.add('hidden');
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', async () => {
    // Hide loading screen
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
    }, 500);

    // Initialize modules
    modalModule.init();
    authModule.init();
    
    // Initialize after auth check
    const isAuthenticated = await authModule.checkAuth();
    
    if (isAuthenticated) {
        dashboardModule.init();
        customersModule.init();
        projectsModule.init();
        tasksModule.init();
        
        // Load user profile for settings
        try {
            const userResponse = await api.getCurrentUser();
            if (userResponse.success) {
                const user = userResponse.user;
                document.getElementById('profileName').value = user.name || '';
                document.getElementById('profileEmail').value = user.email || '';
                
                document.getElementById('profileForm')?.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    try {
                        await api.updateUser(user._id || user.id, {
                            name: document.getElementById('profileName').value,
                            email: document.getElementById('profileEmail').value
                        });
                        authModule.showNotification('Profile updated successfully!', 'success');
                    } catch (error) {
                        authModule.showNotification(error.message || 'Failed to update profile', 'error');
                    }
                });
            }
        } catch (error) {
            console.error('Failed to load user profile:', error);
        }
    }
});

// Handle window resize for mobile sidebar
window.addEventListener('resize', () => {
    if (window.innerWidth > 968) {
        document.querySelector('.sidebar')?.classList.remove('open');
    }
});

