// Customers Module
const customersModule = {
    init() {
        document.getElementById('addCustomerBtn')?.addEventListener('click', () => {
            this.showCustomerModal();
        });
    },

    async loadCustomers() {
        try {
            const response = await api.getCustomers();
            if (response.success) {
                this.renderCustomers(response.data || []);
            }
        } catch (error) {
            console.error('Failed to load customers:', error);
        }
    },

    renderCustomers(customers) {
        const container = document.getElementById('customersList');
        if (!customers.length) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">👥</div>
                    <div class="empty-state-text">No customers yet</div>
                    <div class="empty-state-subtext">Add your first customer to get started</div>
                </div>
            `;
            return;
        }

        container.innerHTML = customers.map(customer => `
            <div class="data-item">
                <div class="data-item-content">
                    <div class="data-item-title">${this.escapeHtml(customer.name)}</div>
                    <div class="data-item-meta">
                        ${customer.email ? `${this.escapeHtml(customer.email)} • ` : ''}
                        ${customer.company || 'No company'} • 
                        ${customer.status}
                    </div>
                </div>
                <div class="data-item-actions">
                    <button class="btn-icon" onclick="customersModule.editCustomer('${customer._id}')" title="Edit">✏️</button>
                    <button class="btn-icon" onclick="customersModule.deleteCustomer('${customer._id}')" title="Delete">🗑️</button>
                </div>
            </div>
        `).join('');
    },

    showCustomerModal(customer = null) {
        const modal = document.getElementById('modal-overlay');
        const content = document.getElementById('modalContent');
        
        content.innerHTML = `
            <h2>${customer ? 'Edit' : 'Add'} Customer</h2>
            <form id="customerForm">
                <div class="form-group">
                    <label>Name *</label>
                    <input type="text" id="customerName" value="${customer?.name || ''}" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="customerEmail" value="${customer?.email || ''}">
                </div>
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" id="customerPhone" value="${customer?.phone || ''}">
                </div>
                <div class="form-group">
                    <label>Company</label>
                    <input type="text" id="customerCompany" value="${customer?.company || ''}">
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select id="customerStatus">
                        <option value="active" ${customer?.status === 'active' ? 'selected' : ''}>Active</option>
                        <option value="inactive" ${customer?.status === 'inactive' ? 'selected' : ''}>Inactive</option>
                        <option value="lead" ${customer?.status === 'lead' ? 'selected' : ''}>Lead</option>
                    </select>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="modalModule.close()">Cancel</button>
                    <button type="submit" class="btn btn-primary">${customer ? 'Update' : 'Create'}</button>
                </div>
            </form>
        `;

        modal.classList.remove('hidden');

        document.getElementById('customerForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            await this.saveCustomer(customer?._id);
        });
    },

    async saveCustomer(id) {
        const data = {
            name: document.getElementById('customerName').value,
            email: document.getElementById('customerEmail').value,
            phone: document.getElementById('customerPhone').value,
            company: document.getElementById('customerCompany').value,
            status: document.getElementById('customerStatus').value
        };

        try {
            if (id) {
                await api.updateCustomer(id, data);
            } else {
                await api.createCustomer(data);
            }
            modalModule.close();
            this.loadCustomers();
            this.showNotification('Customer saved successfully!', 'success');
        } catch (error) {
            this.showNotification(error.message || 'Failed to save customer', 'error');
        }
    },

    async editCustomer(id) {
        try {
            const response = await api.getCustomers();
            const customer = response.data.find(c => c._id === id);
            if (customer) {
                this.showCustomerModal(customer);
            }
        } catch (error) {
            this.showNotification('Failed to load customer', 'error');
        }
    },

    async deleteCustomer(id) {
        if (!confirm('Are you sure you want to delete this customer?')) return;

        try {
            await api.deleteCustomer(id);
            this.loadCustomers();
            this.showNotification('Customer deleted successfully!', 'success');
        } catch (error) {
            this.showNotification(error.message || 'Failed to delete customer', 'error');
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

