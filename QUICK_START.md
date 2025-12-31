# ⚡ Quick Start Guide - Get Live in 30 Minutes

Follow these steps to get your platform live and ready to accept customers.

## Prerequisites Checklist
- [ ] Node.js installed (https://nodejs.org/)
- [ ] GitHub account (free)
- [ ] Email address

## Step-by-Step (30 Minutes)

### Step 1: Get Free Database (5 minutes)
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up → Create FREE cluster (M0)
3. Create database user → Save password
4. Network Access → Allow from anywhere (0.0.0.0/0)
5. Get connection string:
   - Connect → Connect your application
   - Copy connection string
   - Replace `<password>` with your password

### Step 2: Get Free Email Service (3 minutes)
1. Go to: https://sendgrid.com/
2. Sign up (free)
3. Settings → API Keys → Create API Key
4. Copy the key (shown only once!)

### Step 3: Get Stripe Account (2 minutes)
1. Go to: https://stripe.com/
2. Sign up (free)
3. Get test API keys:
   - Developers → API keys
   - Copy `pk_test_...` and `sk_test_...`

### Step 4: Deploy to Render (10 minutes)
1. Push code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   # Create repo on GitHub first, then:
   git remote add origin https://github.com/YOUR_USERNAME/your-repo.git
   git push -u origin main
   ```

2. Deploy on Render:
   - Go to: https://render.com/
   - Sign up with GitHub
   - New → Web Service
   - Connect your repo
   - Settings:
     - Build Command: `npm install`
     - Start Command: `node server/index.js`
   - Add Environment Variables (click "Advanced"):
     ```
     NODE_ENV=production
     PORT=10000
     MONGODB_URI=your-mongodb-connection-string
     JWT_SECRET=paste-random-string-here
     STRIPE_SECRET_KEY=sk_test_your_key
     STRIPE_PUBLISHABLE_KEY=pk_test_your_key
     EMAIL_HOST=smtp.sendgrid.net
     EMAIL_PORT=587
     EMAIL_USER=apikey
     EMAIL_PASS=your-sendgrid-api-key
     EMAIL_FROM=noreply@yourdomain.com
     FRONTEND_URL=https://your-app.onrender.com
     ```
   - Click "Create Web Service"
   - Wait 5-10 minutes for deployment

### Step 5: Generate JWT Secret (1 minute)
Run in terminal:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```
Copy the output and paste as `JWT_SECRET` in Render environment variables.

### Step 6: Run Migration (2 minutes)
In Render dashboard:
1. Go to your service
2. Click "Shell" tab
3. Run: `npm run migrate`
4. (Optional) Run: `npm run seed`

### Step 7: Test Your App (5 minutes)
1. Visit your Render URL: `https://your-app.onrender.com`
2. Register a new account
3. Check email for verification
4. Login
5. Test creating customer/project/task
6. Check subscription page

### Step 8: Share & Get First Users (2 minutes)
1. Share your link on:
   - Twitter/X
   - LinkedIn
   - Reddit (r/SideProject)
   - Product Hunt (when ready)
2. Ask friends to test
3. Get feedback

## Your App is Now Live! 🎉

You now have a live SaaS platform that can accept customers and payments - all for FREE!

## When You Get Your First Customer

1. Switch Stripe to Live Mode
2. Get live API keys from Stripe
3. Update environment variables in Render
4. Accept real payments!

## Common Issues

**App won't start:**
- Check environment variables are all set
- Check build logs in Render
- Make sure MongoDB connection string is correct

**Emails not sending:**
- Verify SendGrid API key
- Check SendGrid dashboard for delivery status
- Check spam folder

**Database connection error:**
- Verify MongoDB Atlas IP whitelist (0.0.0.0/0)
- Check username/password in connection string
- Make sure cluster is created and running

**Stripe not working:**
- Use test mode keys first
- Check Stripe dashboard for logs
- Verify webhook endpoint (if using)

## Next: Start Making Money!

See `FREE_LAUNCH_GUIDE.md` for detailed monetization strategies.

---

**Total Cost: $0.00** 💰
**Time to Launch: ~30 minutes**
**Revenue Potential: Unlimited** 🚀

