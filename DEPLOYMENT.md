# Deployment Guide

This guide covers deploying the Business Platform SaaS to production.

## Prerequisites

- Node.js 16+ installed
- MongoDB database (local or cloud like MongoDB Atlas)
- Stripe account for payment processing
- SMTP server for emails
- Domain name (optional)

## Environment Setup

1. Copy `.env.example` to `.env` and fill in all required values:

```bash
cp .env.example .env
```

2. Update the following critical environment variables:

```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=generate-a-strong-random-secret-key
STRIPE_SECRET_KEY=sk_live_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_live_your_stripe_publishable_key
EMAIL_HOST=smtp.your-email-provider.com
EMAIL_USER=your-email@domain.com
EMAIL_PASS=your-email-password
FRONTEND_URL=https://your-domain.com
```

## Database Setup

1. Run migrations to create indexes:
```bash
npm run migrate
```

2. (Optional) Seed initial data:
```bash
npm run seed
```

## Build and Start

### Development
```bash
npm install
npm run dev
```

### Production
```bash
npm install --production
npm start
```

## Deployment Platforms

### Heroku

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Add MongoDB addon: `heroku addons:create mongolab:sandbox`
5. Set environment variables: `heroku config:set KEY=value`
6. Deploy: `git push heroku main`
7. Run migrations: `heroku run npm run migrate`

### DigitalOcean App Platform

1. Connect your repository
2. Configure build settings:
   - Build command: `npm install`
   - Run command: `npm start`
3. Add MongoDB database service
4. Set environment variables in settings
5. Deploy

### AWS EC2

1. Launch EC2 instance
2. Install Node.js and MongoDB
3. Clone repository
4. Install dependencies: `npm install`
5. Set up PM2: `npm install -g pm2`
6. Start with PM2: `pm2 start server/index.js --name platform`
7. Set up Nginx reverse proxy
8. Configure SSL with Let's Encrypt

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t business-platform .
docker run -p 3000:3000 --env-file .env business-platform
```

## Security Checklist

- [ ] Change all default passwords and secrets
- [ ] Enable HTTPS/SSL
- [ ] Set secure CORS origins
- [ ] Enable rate limiting
- [ ] Set up proper firewall rules
- [ ] Enable MongoDB authentication
- [ ] Set up database backups
- [ ] Configure email verification
- [ ] Set up monitoring and logging
- [ ] Enable Stripe webhook signature verification

## Monitoring

### Recommended Tools

- **Application Monitoring**: New Relic, Datadog, or Sentry
- **Uptime Monitoring**: UptimeRobot, Pingdom
- **Error Tracking**: Sentry, Rollbar
- **Log Management**: Loggly, Papertrail

### Health Check Endpoint

The application exposes a health check endpoint:
- GET `/api/health` - Returns application status

## Scaling

### Horizontal Scaling

1. Use load balancer (Nginx, HAProxy)
2. Run multiple Node.js instances
3. Use PM2 cluster mode: `pm2 start server/index.js -i max`
4. Session storage in Redis (if using sessions)

### Database Scaling

1. Use MongoDB replica sets
2. Implement read replicas
3. Add database connection pooling
4. Optimize queries with indexes

## Backup Strategy

1. **Database Backups**: 
   - MongoDB Atlas: Automated backups
   - Manual: `mongodump` daily
   - Store backups in S3 or similar

2. **File Backups**:
   - Backup `uploads/` directory
   - Store in cloud storage

3. **Configuration Backups**:
   - Version control `.env` (without secrets)
   - Use secrets management service

## Maintenance

- Regular security updates: `npm audit fix`
- Database optimization: Regular index analysis
- Log rotation: Use logrotate or PM2 log management
- Monitor disk space
- Regular backups verification

## Support

For deployment issues, check:
- Application logs
- Server logs
- Database connection status
- Stripe webhook delivery logs
- Email delivery logs

