const stripe = require('../config/stripe');
const Subscription = require('../models/Subscription');
const User = require('../models/User');
const Payment = require('../models/Payment');

const PLAN_PRICES = {
  free: 0,
  pro: 2900, // $29.00 in cents
  enterprise: 9900 // $99.00 in cents
};

const PLAN_FEATURES = {
  free: {
    maxProjects: 3,
    maxCustomers: 10,
    maxStorage: 100, // MB
    apiAccess: false,
    prioritySupport: false,
    customDomain: false
  },
  pro: {
    maxProjects: 50,
    maxCustomers: 500,
    maxStorage: 1000,
    apiAccess: true,
    prioritySupport: true,
    customDomain: false
  },
  enterprise: {
    maxProjects: -1, // Unlimited
    maxCustomers: -1,
    maxStorage: -1,
    apiAccess: true,
    prioritySupport: true,
    customDomain: true
  }
};

async function createSubscription({ userId, plan, paymentMethodId }) {
  try {
    const user = await User.findById(userId);
    if (!user) throw new Error('User not found');

    if (plan === 'free') {
      // Free plan - no Stripe needed
      const subscription = await Subscription.create({
        user: userId,
        plan: 'free',
        status: 'active',
        features: PLAN_FEATURES.free
      });

      user.subscription = {
        type: 'free',
        status: 'active'
      };
      await user.save();

      return subscription;
    }

    // Paid plans require Stripe
    let customerId = user.subscription?.stripeCustomerId;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.name,
        metadata: { userId: userId.toString() }
      });
      customerId = customer.id;
      user.subscription.stripeCustomerId = customerId;
      await user.save();
    }

    // Attach payment method
    if (paymentMethodId) {
      await stripe.paymentMethods.attach(paymentMethodId, {
        customer: customerId
      });

      await stripe.customers.update(customerId, {
        invoice_settings: {
          default_payment_method: paymentMethodId
        }
      });
    }

    // Create Stripe subscription
    const stripeSubscription = await stripe.subscriptions.create({
      customer: customerId,
      items: [{ price_data: {
        currency: 'usd',
        product_data: { name: `${plan.charAt(0).toUpperCase() + plan.slice(1)} Plan` },
        unit_amount: PLAN_PRICES[plan],
        recurring: { interval: 'month' }
      }}],
      metadata: { userId: userId.toString(), plan }
    });

    // Create database subscription
    const subscription = await Subscription.create({
      user: userId,
      plan,
      status: stripeSubscription.status,
      stripeSubscriptionId: stripeSubscription.id,
      stripeCustomerId: customerId,
      currentPeriodStart: new Date(stripeSubscription.current_period_start * 1000),
      currentPeriodEnd: new Date(stripeSubscription.current_period_end * 1000),
      price: {
        amount: PLAN_PRICES[plan] / 100,
        currency: 'usd',
        interval: 'month'
      },
      features: PLAN_FEATURES[plan]
    });

    // Update user
    user.subscription = {
      type: plan,
      status: stripeSubscription.status,
      stripeCustomerId: customerId,
      stripeSubscriptionId: stripeSubscription.id,
      currentPeriodEnd: new Date(stripeSubscription.current_period_end * 1000)
    };
    await user.save();

    return subscription;
  } catch (error) {
    throw new Error(`Failed to create subscription: ${error.message}`);
  }
}

async function updateSubscription(stripeSubscriptionId, updates) {
  try {
    const subscription = await Subscription.findOne({ stripeSubscriptionId });
    if (!subscription) throw new Error('Subscription not found');

    if (updates.cancelAtPeriodEnd !== undefined) {
      await stripe.subscriptions.update(stripeSubscriptionId, {
        cancel_at_period_end: updates.cancelAtPeriodEnd
      });

      subscription.cancelAtPeriodEnd = updates.cancelAtPeriodEnd;
      if (updates.cancelAtPeriodEnd) {
        subscription.canceledAt = new Date();
      }
    }

    await subscription.save();
    return subscription;
  } catch (error) {
    throw new Error(`Failed to update subscription: ${error.message}`);
  }
}

async function cancelSubscription(stripeSubscriptionId) {
  try {
    const subscription = await Subscription.findOne({ stripeSubscriptionId });
    if (!subscription) throw new Error('Subscription not found');

    await stripe.subscriptions.cancel(stripeSubscriptionId);

    subscription.status = 'canceled';
    subscription.canceledAt = new Date();
    await subscription.save();

    // Update user subscription
    const user = await User.findById(subscription.user);
    if (user) {
      user.subscription.status = 'canceled';
      await user.save();
    }

    return subscription;
  } catch (error) {
    throw new Error(`Failed to cancel subscription: ${error.message}`);
  }
}

async function handleWebhook(event) {
  try {
    switch (event.type) {
      case 'invoice.payment_succeeded':
        const invoice = event.data.object;
        const subscription = await Subscription.findOne({
          stripeSubscriptionId: invoice.subscription
        });

        if (subscription) {
          await Payment.create({
            user: subscription.user,
            subscription: subscription._id,
            amount: invoice.amount_paid / 100,
            currency: invoice.currency,
            status: 'succeeded',
            stripeInvoiceId: invoice.id,
            description: invoice.description || 'Subscription payment'
          });
        }
        break;

      case 'customer.subscription.updated':
        const updatedSubscription = event.data.object;
        const dbSubscription = await Subscription.findOne({
          stripeSubscriptionId: updatedSubscription.id
        });

        if (dbSubscription) {
          dbSubscription.status = updatedSubscription.status;
          dbSubscription.currentPeriodStart = new Date(updatedSubscription.current_period_start * 1000);
          dbSubscription.currentPeriodEnd = new Date(updatedSubscription.current_period_end * 1000);
          await dbSubscription.save();
        }
        break;

      case 'customer.subscription.deleted':
        const deletedSubscription = event.data.object;
        const dbSub = await Subscription.findOne({
          stripeSubscriptionId: deletedSubscription.id
        });

        if (dbSub) {
          dbSub.status = 'canceled';
          dbSub.canceledAt = new Date();
          await dbSub.save();
        }
        break;
    }
  } catch (error) {
    console.error('Webhook error:', error);
    throw error;
  }
}

module.exports = {
  createSubscription,
  updateSubscription,
  cancelSubscription,
  handleWebhook,
  PLAN_PRICES,
  PLAN_FEATURES
};

