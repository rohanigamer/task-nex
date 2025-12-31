const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const Subscription = require('../models/Subscription');
const User = require('../models/User');
const stripe = require('../config/stripe');
const stripeService = require('../services/stripeService');

// @route   GET /api/subscriptions
// @desc    Get user subscriptions
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const subscriptions = await Subscription.find({ user: req.user.id })
      .sort('-createdAt');
    
    res.json({
      success: true,
      data: subscriptions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/subscriptions
// @desc    Create subscription
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { plan, paymentMethodId } = req.body;

    const subscription = await stripeService.createSubscription({
      userId: req.user.id,
      plan,
      paymentMethodId
    });

    res.json({
      success: true,
      data: subscription
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PUT /api/subscriptions/:id
// @desc    Update subscription
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription || subscription.user.toString() !== req.user.id) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }

    const updatedSubscription = await stripeService.updateSubscription(
      subscription.stripeSubscriptionId,
      req.body
    );

    res.json({
      success: true,
      data: updatedSubscription
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/subscriptions/:id
// @desc    Cancel subscription
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription || subscription.user.toString() !== req.user.id) {
      return res.status(404).json({
        success: false,
        message: 'Subscription not found'
      });
    }

    await stripeService.cancelSubscription(subscription.stripeSubscriptionId);

    res.json({
      success: true,
      message: 'Subscription canceled'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/subscriptions/webhook
// @desc    Stripe webhook handler
// @access  Public (Stripe)
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    await stripeService.handleWebhook(event);
    res.json({ received: true });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;

