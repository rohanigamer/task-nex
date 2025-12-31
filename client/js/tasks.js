// Tasks Module
const tasksModule = {
    projects: [],

    async init() {
        document.getElementById('addTaskBtn')?.addEventListener('click', () => {
            this.showTaskModal();
        });
        await this.loadProjects();
    },

    async loadProjects() {
        try {
            const response = await api.getProjects();
            if (response.success) {
                this.projects = response.data || [];
            }
        } catch (error) {
            console.error('Failed to load projects:', error);
        }
    },

    async loadTasks() {
        try {
            const response = await api.getTasks();
            if (response.success) {
                this.renderTasks(response.data || []);
            }
        } catch (error) {
            console.error('Failed to load tasks:', error);
        }
    },

    renderTasks(tasks) {
        const container = document.getElementById('tasksList');
        if (!tasks.length) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">✅</div>
                    <div class="empty-state-text">No tasks yet</div>
                    <div class="empty-state-subtext">Create your first task to get started</div>
                </div>
            `;
            return;
        }

        container.innerHTML = tasks.map(task => `
            <div class="data-item">
                <div class="data-item-content">
                    <div class="data-item-title">${this.escapeHtml(task.title)}</div>
                    <div class="data-item-meta">
                        ${task.project ? `${task.project.name} • ` : ''}
                        ${task.dueDate ? `Due: ${new Date(task.dueDate).toLocaleDateString()} • ` : ''}
                        ${task.priority}
                    </div>
                </div>
                <div class="data-item-actions">
                    <span class="status-badge status-${task.status}">${task.status}</span>
                    <span class="priority-badge priority-${task.priority}">${task.priority}</span>
                    <button class="btn-icon" onclick="tasksModule.editTask('${task._id}')" title="Edit">✏️</button>
                    <button class="btn-icon" onclick="tasksModule.deleteTask('${task._id}')" title="Delete">🗑️</button>
                </div>
            </div>
        `).join('');
    },

    showTaskModal(task = null) {
        const modal = document.getElementById('modal-overlay');
        const content = document.getElementById('modalContent');
        
        const projectOptions = this.projects.map(p => 
            `<option value="${p._id}" ${task?.project?._id === p._id ? 'selected' : ''}>${this.escapeHtml(p.name)}</option>`
        ).join('');

        content.innerHTML = `
            <h2>${task ? 'Edit' : 'Add'} Task</h2>
            <form id="taskForm">
                <div class="form-group">
                    <label>Title *</label>
                    <input type="text" id="taskTitle" value="${task?.title || ''}" required>
                </div>
                <div class="form-group">
                    <label>Description</label>
                    <textarea id="taskDescription" rows="3">${task?.description || ''}</textarea>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Project</label>
                        <select id="taskProject">
                            <option value="">Select project</option>
                            ${projectOptions}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Status</label>
                        <select id="taskStatus">
                            <option value="todo" ${task?.status === 'todo' ? 'selected' : ''}>To Do</option>
                            <option value="in-progress" ${task?.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                            <option value="review" ${task?.status === 'review' ? 'selected' : ''}>Review</option>
                            <option value="done" ${task?.status === 'done' ? 'selected' : ''}>Done</option>
                        </select>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Priority</label>
                        <select id="taskPriority">
                            <option value="low" ${task?.priority === 'low' ? 'selected' : ''}>Low</option>
                            <option value="medium" ${task?.priority === 'medium' ? 'selected' : ''}>Medium</option>
                            <option value="high" ${task?.priority === 'high' ? 'selected' : ''}>High</option>
                            <option value="urgent" ${task?.priority === 'urgent' ? 'selected' : ''}>Urgent</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Due Date</label>
                        <input type="date" id="taskDueDate" value="${task?.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''}">
                    </div>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="modalModule.close()">Cancel</button>
                    <button type="submit" class="btn btn-primary">${task ? 'Update' : 'Create'}</button>
                </div>
            </form>
        `;

        modal.classList.remove('hidden');

        document.getElementById('taskForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.saveTask(task?._id);
        });
    },

    async saveTask(id) {
        const data = {
            title: document.getElementById('taskTitle').value,
            description: document.getElementById('taskDescription').value,
            project: document.getElementById('taskProject').value || undefined,
            status: document.getElementById('taskStatus').value,
            priority: document.getElementById('taskPriority').value,
            dueDate: document.getElementById('taskDueDate').value || undefined
        };

        try {
            if (id) {
                await api.updateTask(id, data);
            } else {
                await api.createTask(data);
            }
            modalModule.close();
            this.loadTasks();
            this.showNotification('Task saved successfully!', 'success');
        } catch (error) {
            this.showNotification(error.message || 'Failed to save task', 'error');
        }
    },

    async editTask(id) {
        try {
            const response = await api.getTasks();
            const task = response.data.find(t => t._id === id);
            if (task) {
                this.showTaskModal(task);
            }
        } catch (error) {
            this.showNotification('Failed to load task', 'error');
        }
    },

    async deleteTask(id) {
        if (!confirm('Are you sure you want to delete this task?')) return;

        try {
            await api.deleteTask(id);
            this.loadTasks();
            this.showNotification('Task deleted successfully!', 'success');
        } catch (error) {
            this.showNotification(error.message || 'Failed to delete task', 'error');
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

