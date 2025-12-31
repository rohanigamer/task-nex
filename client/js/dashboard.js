// Dashboard Module
const dashboardModule = {
    init() {
        this.loadDashboardData();
        this.setupNavigation();
    },

    setupNavigation() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const view = item.dataset.view;
                this.showView(view);
            });
        });
    },

    showView(viewName) {
        // Update nav
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-view="${viewName}"]`)?.classList.add('active');

        // Update views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });
        document.getElementById(`${viewName}-view`)?.classList.add('active');

        // Update page title
        const titles = {
            dashboard: 'Dashboard',
            customers: 'Customers',
            projects: 'Projects',
            tasks: 'Tasks',
            subscription: 'Subscription',
            settings: 'Settings'
        };
        document.getElementById('pageTitle').textContent = titles[viewName] || 'Dashboard';

        // Load view-specific data
        if (viewName === 'customers') {
            customersModule.loadCustomers();
        } else if (viewName === 'projects') {
            projectsModule.loadProjects();
        } else if (viewName === 'tasks') {
            tasksModule.loadTasks();
        } else if (viewName === 'subscription') {
            subscriptionModule.loadSubscription();
        } else if (viewName === 'dashboard') {
            this.loadDashboardData();
        }
    },

    async loadDashboardData() {
        try {
            const response = await api.getDashboardAnalytics();
            if (response.success) {
                const data = response.data;
                
                // Update stats
                document.getElementById('stat-customers').textContent = data.counts.customers || 0;
                document.getElementById('stat-projects').textContent = data.counts.projects || 0;
                document.getElementById('stat-tasks').textContent = data.counts.tasks || 0;

                // Load recent tasks
                this.renderRecentTasks(data.recentTasks || []);
            }
        } catch (error) {
            console.error('Failed to load dashboard data:', error);
        }
    },

    renderRecentTasks(tasks) {
        const container = document.getElementById('recentTasks');
        if (!tasks.length) {
            container.innerHTML = '<div class="empty-state">No recent tasks</div>';
            return;
        }

        container.innerHTML = tasks.map(task => `
            <div class="task-item ${task.status === 'done' ? 'completed' : ''}">
                <div>
                    <div class="task-title">${this.escapeHtml(task.title)}</div>
                    <div class="task-meta">
                        ${task.project ? `Project: ${task.project.name} • ` : ''}
                        ${new Date(task.createdAt).toLocaleDateString()}
                    </div>
                </div>
                <span class="status-badge status-${task.status}">${task.status}</span>
            </div>
        `).join('');
    },

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

