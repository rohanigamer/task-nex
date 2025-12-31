const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Customer = require('../models/Customer');
const Project = require('../models/Project');
const Task = require('../models/Task');

async function seed() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/business-platform', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        console.log('✅ Connected to database');

        // Clear existing data (optional - remove in production)
        // await User.deleteMany({});
        // await Customer.deleteMany({});
        // await Project.deleteMany({});
        // await Task.deleteMany({});

        // Create admin user
        const adminExists = await User.findOne({ email: 'admin@example.com' });
        if (!adminExists) {
            const admin = await User.create({
                name: 'Admin User',
                email: 'admin@example.com',
                password: 'password123',
                role: 'admin',
                subscription: {
                    type: 'enterprise',
                    status: 'active'
                },
                emailVerified: true
            });
            console.log('✅ Admin user created:', admin.email);
        }

        // Create demo user
        const demoExists = await User.findOne({ email: 'demo@example.com' });
        if (!demoExists) {
            const demoUser = await User.create({
                name: 'Demo User',
                email: 'demo@example.com',
                password: 'password123',
                role: 'user',
                subscription: {
                    type: 'pro',
                    status: 'active'
                },
                emailVerified: true
            });

            // Create sample customers
            const customers = await Customer.create([
                {
                    user: demoUser._id,
                    name: 'Acme Corporation',
                    email: 'contact@acme.com',
                    company: 'Acme Corp',
                    status: 'active'
                },
                {
                    user: demoUser._id,
                    name: 'Tech Startup Inc',
                    email: 'hello@techstartup.com',
                    company: 'Tech Startup',
                    status: 'active'
                }
            ]);

            // Create sample projects
            const projects = await Project.create([
                {
                    user: demoUser._id,
                    customer: customers[0]._id,
                    name: 'Website Redesign',
                    description: 'Complete redesign of company website',
                    status: 'active',
                    progress: 45
                },
                {
                    user: demoUser._id,
                    customer: customers[1]._id,
                    name: 'Mobile App Development',
                    description: 'iOS and Android mobile application',
                    status: 'planning',
                    progress: 10
                }
            ]);

            // Create sample tasks
            await Task.create([
                {
                    user: demoUser._id,
                    project: projects[0]._id,
                    title: 'Design mockups',
                    description: 'Create initial design mockups',
                    status: 'done',
                    priority: 'high'
                },
                {
                    user: demoUser._id,
                    project: projects[0]._id,
                    title: 'Implement frontend',
                    description: 'Build the frontend components',
                    status: 'in-progress',
                    priority: 'high'
                },
                {
                    user: demoUser._id,
                    project: projects[1]._id,
                    title: 'Project planning',
                    description: 'Create project plan and timeline',
                    status: 'todo',
                    priority: 'medium'
                }
            ]);

            console.log('✅ Demo data created for:', demoUser.email);
        }

        console.log('✅ Seeding completed successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    }
}

seed();

