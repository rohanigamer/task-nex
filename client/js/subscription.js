// Subscription Module
const subscriptionModule = {
    async loadSubscription() {
        try {
            const response = await api.getSubscriptions();
            if (response.success && response.data.length > 0) {
                const subscription = response.data[0];
                this.renderSubscription(subscription);
            } else {
                this.renderNoSubscription();
            }
            this.renderPlans();
        } catch (error) {
            console.error('Failed to load subscription:', error);
        }
    },

    renderSubscription(subscription) {
        const container = document.getElementById('subscriptionInfo');
        container.innerHTML = `
            <div class="subscription-card">
                <h3>Current Plan: ${subscription.plan.charAt(0).toUpperCase() + subscription.plan.slice(1)}</h3>
                <p>Status: <span class="status-badge status-${subscription.status}">${subscription.status}</span></p>
                ${subscription.currentPeriodEnd ? `<p>Renews: ${new Date(subscription.currentPeriodEnd).toLocaleDateString()}</p>` : ''}
                ${subscription.cancelAtPeriodEnd ? '<p>⚠️ Will cancel at end of period</p>' : ''}
                ${subscription.plan !== 'free' ? `<button class="btn btn-danger" onclick="subscriptionModule.cancelSubscription('${subscription._id}')">Cancel Subscription</button>` : ''}
            </div>
        `;
    },

    renderNoSubscription() {
        const container = document.getElementById('subscriptionInfo');
        container.innerHTML = `
            <div class="subscription-card">
                <h3>No Active Subscription</h3>
                <p>Choose a plan below to get started</p>
            </div>
        `;
    },

    renderPlans() {
        const container = document.getElementById('plansGrid');
        const plans = [
            {
                name: 'Free',
                price: 0,
                interval: 'month',
                features: ['Up to 3 projects', 'Up to 10 customers', '100 MB storage', 'Basic support']
            },
            {
                name: 'Pro',
                price: 29,
                interval: 'month',
                features: ['Up to 50 projects', 'Up to 500 customers', '1 GB storage', 'API access', 'Priority support'],
                featured: true
            },
            {
                name: 'Enterprise',
                price: 99,
                interval: 'month',
                features: ['Unlimited projects', 'Unlimited customers', 'Unlimited storage', 'API access', 'Priority support', 'Custom domain']
            }
        ];

        container.innerHTML = plans.map(plan => `
            <div class="plan-card ${plan.featured ? 'featured' : ''}">
                <div class="plan-name">${plan.name}</div>
                <div class="plan-price">$${plan.price}<span style="font-size: 18px">/${plan.interval}</span></div>
                <ul class="plan-features">
                    ${plan.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                <button class="btn btn-primary" onclick="subscriptionModule.subscribe('${plan.name.toLowerCase()}')">
                    ${plan.price === 0 ? 'Current Plan' : 'Subscribe'}
                </button>
            </div>
        `).join('');
    },

    async subscribe(plan) {
        if (plan === 'free') {
            this.showNotification('You are already on the free plan', 'info');
            return;
        }

        // In a real implementation, you would integrate Stripe checkout here
        this.showNotification('Payment integration required. Please configure Stripe to enable subscriptions.', 'warning');
    },

    async cancelSubscription(id) {
        if (!confirm('Are you sure you want to cancel your subscription? You will retain access until the end of your billing period.')) {
            return;
        }

        try {
            await api.cancelSubscription(id);
            this.loadSubscription();
            this.showNotification('Subscription canceled successfully', 'success');
        } catch (error) {
            this.showNotification(error.message || 'Failed to cancel subscription', 'error');
        }
    },

    showNotification(message, type) {
        authModule.showNotification(message, type);
    }
};

