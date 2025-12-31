// Projects Module
const projectsModule = {
    customers: [],

    async init() {
        document.getElementById('addProjectBtn')?.addEventListener('click', () => {
            this.showProjectModal();
        });
        await this.loadCustomers();
    },

    async loadCustomers() {
        try {
            const response = await api.getCustomers();
            if (response.success) {
                this.customers = response.data || [];
            }
        } catch (error) {
            console.error('Failed to load customers:', error);
        }
    },

    async loadProjects() {
        try {
            const response = await api.getProjects();
            if (response.success) {
                this.renderProjects(response.data || []);
            }
        } catch (error) {
            console.error('Failed to load projects:', error);
        }
    },

    renderProjects(projects) {
        const container = document.getElementById('projectsList');
        if (!projects.length) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📁</div>
                    <div class="empty-state-text">No projects yet</div>
                    <div class="empty-state-subtext">Create your first project to get started</div>
                </div>
            `;
            return;
        }

        container.innerHTML = projects.map(project => `
            <div class="data-item">
                <div class="data-item-content">
                    <div class="data-item-title">${this.escapeHtml(project.name)}</div>
                    <div class="data-item-meta">
                        ${project.customer ? `${project.customer.name} • ` : ''}
                        ${project.status} • 
                        Progress: ${project.progress || 0}%
                    </div>
                </div>
                <div class="data-item-actions">
                    <span class="status-badge status-${project.status}">${project.status}</span>
                    <button class="btn-icon" onclick="projectsModule.editProject('${project._id}')" title="Edit">✏️</button>
                    <button class="btn-icon" onclick="projectsModule.deleteProject('${project._id}')" title="Delete">🗑️</button>
                </div>
            </div>
        `).join('');
    },

    showProjectModal(project = null) {
        const modal = document.getElementById('modal-overlay');
        const content = document.getElementById('modalContent');
        
        const customerOptions = this.customers.map(c => 
            `<option value="${c._id}" ${project?.customer?._id === c._id ? 'selected' : ''}>${this.escapeHtml(c.name)}</option>`
        ).join('');

        content.innerHTML = `
            <h2>${project ? 'Edit' : 'Add'} Project</h2>
            <form id="projectForm">
                <div class="form-group">
                    <label>Name *</label>
                    <input type="text" id="projectName" value="${project?.name || ''}" required>
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea id="projectDescription" rows="3">${project?.description || ''}</textarea>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Customer</label>
                        <select id="projectCustomer">
                            <option value="">Select customer</option>
                            ${customerOptions}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Status</label>
                        <select id="projectStatus">
                            <option value="planning" ${project?.status === 'planning' ? 'selected' : ''}>Planning</option>
                            <option value="active" ${project?.status === 'active' ? 'selected' : ''}>Active</option>
                            <option value="on-hold" ${project?.status === 'on-hold' ? 'selected' : ''}>On Hold</option>
                            <option value="completed" ${project?.status === 'completed' ? 'selected' : ''}>Completed</option>
                            <option value="cancelled" ${project?.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                        </select>
                    </div>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="modalModule.close()">Cancel</button>
                    <button type="submit" class="btn btn-primary">${project ? 'Update' : 'Create'}</button>
                </div>
            </form>
        `;

        modal.classList.remove('hidden');

        document.getElementById('projectForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.saveProject(project?._id);
        });
    },

    async saveProject(id) {
        const data = {
            name: document.getElementById('projectName').value,
            description: document.getElementById('projectDescription').value,
            customer: document.getElementById('projectCustomer').value || undefined,
            status: document.getElementById('projectStatus').value
        };

        try {
            if (id) {
                await api.updateProject(id, data);
            } else {
                await api.createProject(data);
            }
            modalModule.close();
            this.loadProjects();
            this.showNotification('Project saved successfully!', 'success');
        } catch (error) {
            this.showNotification(error.message || 'Failed to save project', 'error');
        }
    },

    async editProject(id) {
        try {
            const response = await api.getProjects();
            const project = response.data.find(p => p._id === id);
            if (project) {
                this.showProjectModal(project);
            }
        } catch (error) {
            this.showNotification('Failed to load project', 'error');
        }
    },

    async deleteProject(id) {
        if (!confirm('Are you sure you want to delete this project?')) return;

        try {
            await api.deleteProject(id);
            this.loadProjects();
            this.showNotification('Project deleted successfully!', 'success');
        } catch (error) {
            this.showNotification(error.message || 'Failed to delete project', 'error');
        }
    },

    escapeHtml(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    showNotification(message, type) {
        authModule.showNotification(message, type);
    }
};

