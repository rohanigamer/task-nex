const mongoose = require('mongoose');
require('dotenv').config();

// Import models
require('../models/User');
require('../models/Subscription');
require('../models/Payment');
require('../models/Customer');
require('../models/Project');
require('../models/Task');

async function migrate() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/business-platform', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log('✅ Connected to database');

        // Create indexes
        const User = mongoose.model('User');
        const Subscription = mongoose.model('Subscription');
        const Payment = mongoose.model('Payment');
        const Customer = mongoose.model('Customer');
        const Project = mongoose.model('Project');
        const Task = mongoose.model('Task');

        // User indexes
        await User.collection.createIndex({ email: 1 }, { unique: true });
        await User.collection.createIndex({ 'subscription.stripeCustomerId': 1 });

        // Subscription indexes
        await Subscription.collection.createIndex({ user: 1 });
        await Subscription.collection.createIndex({ stripeSubscriptionId: 1 }, { unique: true, sparse: true });

        // Payment indexes
        await Payment.collection.createIndex({ user: 1 });
        await Payment.collection.createIndex({ subscription: 1 });
        await Payment.collection.createIndex({ createdAt: -1 });

        // Customer indexes
        await Customer.collection.createIndex({ user: 1 });
        await Customer.collection.createIndex({ email: 1 });

        // Project indexes
        await Project.collection.createIndex({ user: 1 });
        await Project.collection.createIndex({ customer: 1 });
        await Project.collection.createIndex({ status: 1 });

        // Task indexes
        await Task.collection.createIndex({ user: 1 });
        await Task.collection.createIndex({ project: 1 });
        await Task.collection.createIndex({ status: 1 });

        console.log('✅ Database indexes created successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Migration error:', error);
        process.exit(1);
    }
}

migrate();

