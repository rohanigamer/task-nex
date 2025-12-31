const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  plan: {
    type: String,
    enum: ['free', 'pro', 'enterprise'],
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'canceled', 'past_due', 'trialing', 'incomplete'],
    default: 'active'
  },
  stripeSubscriptionId: {
    type: String,
    unique: true,
    sparse: true
  },
  stripeCustomerId: String,
  currentPeriodStart: Date,
  currentPeriodEnd: Date,
  cancelAtPeriodEnd: {
    type: Boolean,
    default: false
  },
  canceledAt: Date,
  trialEnd: Date,
  price: {
    amount: Number,
    currency: {
      type: String,
      default: 'usd'
    },
    interval: {
      type: String,
      enum: ['month', 'year']
    }
  },
  features: {
    maxProjects: Number,
    maxCustomers: Number,
    maxStorage: Number,
    apiAccess: Boolean,
    prioritySupport: Boolean,
    customDomain: Boolean
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Subscription', subscriptionSchema);

