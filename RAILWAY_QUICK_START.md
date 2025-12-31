# 🚂 Railway Quick Start - Best Render Alternative

Railway is the closest alternative to Render - very similar interface and ease of use!

## Why Railway?

- ✅ Very similar to Render (easiest alternative)
- ✅ $5 free credit/month (usually enough)
- ✅ Easy GitHub integration
- ✅ Simple environment variables
- ✅ Auto-deployment on git push
- ✅ Built-in logs and monitoring

---

## Step-by-Step Setup (10 minutes)

### Step 1: Sign Up (1 minute)

1. Go to: https://railway.app/
2. Click "Start a New Project"
3. Sign up with GitHub (recommended)
4. Authorize Railway to access your repos

### Step 2: Prepare Your Code on GitHub (2 minutes)

If not already on GitHub:

```bash
git init
git add .
git commit -m "Ready for Railway deployment"
git branch -M main

# Create new repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/your-repo.git
git push -u origin main
```

### Step 3: Deploy to Railway (3 minutes)

1. **Create New Project**:
   - In Railway dashboard, click "New Project"
   - Select "Deploy from GitHub repo"
   - Select your repository
   - Railway will auto-detect Node.js

2. **Railway Auto-Configuration**:
   - Railway detects `package.json`
   - Auto-detects start script or `node server/index.js`
   - Creates service automatically

3. **Wait for First Deployment**:
   - Railway starts deploying immediately
   - Takes 2-5 minutes
   - You'll see build logs in real-time

### Step 4: Configure Environment Variables (3 minutes)

1. **Open Your Service**:
   - Click on your service in Railway
   - Go to "Variables" tab
   - Click "Raw Editor" (easier way)

2. **Add All Variables** (copy-paste this, then fill values):

```env
NODE_ENV=production
PORT=10000
MONGODB_URI=mongodb+srv://admin:yx7I6EcqNnt9DVQj@business-platform.n2uubno.mongodb.net/business-platform?retryWrites=true&w=majority
JWT_SECRET=REPLACE_WITH_GENERATED_SECRET
STRIPE_SECRET_KEY=sk_test_REPLACE_WITH_YOUR_KEY
STRIPE_PUBLISHABLE_KEY=pk_test_REPLACE_WITH_YOUR_KEY
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASS=REPLACE_WITH_SENDGRID_KEY
EMAIL_FROM=noreply@yourdomain.com
FRONTEND_URL=https://your-firebase-project.web.app
CORS_ORIGIN=https://your-firebase-project.web.app
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

3. **Generate JWT Secret**:
   
   In your local terminal:
   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```
   
   Copy the output and replace `REPLACE_WITH_GENERATED_SECRET`

4. **Get Stripe Keys** (if not done yet):
   - Go to https://stripe.com/
   - Sign up/login
   - Developers → API keys
   - Copy test keys

5. **Get SendGrid Key** (if not done yet):
   - Go to https://sendgrid.com/
   - Sign up (free)
   - Settings → API Keys → Create API Key
   - Copy the key

6. **Click "Update Variables"**
   - Railway will auto-redeploy with new variables

### Step 5: Get Your Backend URL (1 minute)

1. In Railway dashboard, click your service
2. Go to "Settings" tab
3. Under "Domains", Railway gives you a URL like:
   - `https://your-app-name.up.railway.app`
4. **Copy this URL!**

### Step 6: Update Frontend API URL (1 minute)

1. **Edit `client/js/api.js`**:
   
   Find this line:
   ```javascript
   const API_BASE_URL = process.env.API_URL || window.location.origin.includes('web.app') || window.location.origin.includes('firebaseapp')
     ? 'https://your-backend-url.onrender.com/api'  // Replace with your actual backend URL
     : window.location.origin + '/api';
   ```
   
   Replace with your Railway URL:
   ```javascript
   const API_BASE_URL = process.env.API_URL || window.location.origin.includes('web.app') || window.location.origin.includes('firebaseapp')
     ? 'https://your-app-name.up.railway.app/api'  // Your Railway URL
     : window.location.origin + '/api';
   ```

2. **Save the file**

### Step 7: Run Database Migrations (2 minutes)

**Option A: Using Railway Dashboard** (Easier):

1. Go to your service in Railway
2. Click "Deployments" tab
3. Click on the latest deployment
4. Click "..." (three dots) → "View Logs"
5. You can see real-time logs there

**Option B: Using Railway CLI** (Recommended):

1. **Install Railway CLI**:
   ```bash
   npm install -g @railway/cli
   ```

2. **Login**:
   ```bash
   railway login
   ```
   - Browser opens, authorize Railway

3. **Link to Your Project**:
   ```bash
   railway link
   ```
   - Select your project from list

4. **Run Migrations**:
   ```bash
   railway run npm run migrate
   ```

5. **Optional - Seed Data**:
   ```bash
   railway run npm run seed
   ```

### Step 8: Update Firebase Frontend (if using Firebase)

1. **Deploy/Update Firebase frontend**:
   ```bash
   firebase deploy --only hosting
   ```

2. **Update Railway Environment Variables**:
   - Go back to Railway → Variables
   - Update `FRONTEND_URL` with your Firebase URL
   - Update `CORS_ORIGIN` with your Firebase URL
   - Railway auto-redeploys

### Step 9: Test Everything (2 minutes)

1. **Visit your Firebase URL** (or frontend URL)
2. **Test Registration**:
   - Register a new account
   - Check email (if SendGrid configured)
3. **Test Login**:
   - Login with credentials
4. **Test Features**:
   - Create a customer
   - Create a project
   - Create a task
5. **Check Browser Console** (F12):
   - No errors should appear
   - API calls should go to Railway backend

---

## ✅ You're Live!

**Frontend**: `https://your-firebase-project.web.app` (Firebase)
**Backend**: `https://your-app-name.up.railway.app` (Railway)

---

## Railway Dashboard Features

### View Logs:
- Service → Deployments → Latest → View Logs
- Real-time logs
- Easy debugging

### Monitor Usage:
- Railway → Dashboard
- See your $5 credit usage
- Usually lasts the whole month for small apps

### Environment Variables:
- Service → Variables tab
- Easy to update
- Auto-redeploys on change

### Domains:
- Service → Settings → Domains
- Get your Railway URL
- Can add custom domain (paid feature)

---

## Railway Free Tier Details

**$5 Credit/Month**:
- Usually enough for small-medium apps
- Charges only for usage
- App sleeps after inactivity (wakes on request)
- Pay-as-you-go beyond free credit

**Typical Usage**:
- Small Node.js app: ~$2-3/month
- Medium app: ~$4-5/month
- Large app: May need to upgrade

---

## Troubleshooting

### App Not Starting:
1. Check logs in Railway dashboard
2. Verify all environment variables are set
3. Check `package.json` has correct start script
4. Verify MongoDB connection string is correct

### CORS Errors:
1. Make sure `CORS_ORIGIN` matches your frontend URL exactly
2. Check `server/index.js` has CORS configured
3. Verify frontend API URL is correct

### Database Connection Issues:
1. Verify MongoDB Atlas IP whitelist (should allow all: 0.0.0.0/0)
2. Check connection string format
3. Verify username/password in connection string
4. Check Railway logs for specific error

### Variables Not Working:
1. Make sure you clicked "Update Variables"
2. Wait for auto-redeployment to complete
3. Check variable names match exactly (case-sensitive)
4. Restart service if needed (Service → Settings → Restart)

---

## Railway CLI Commands

```bash
# Install
npm install -g @railway/cli

# Login
railway login

# Link project
railway link

# View logs
railway logs

# Run command (like migrations)
railway run npm run migrate

# Open service in browser
railway open

# Check status
railway status
```

---

## Cost Breakdown

- **Railway**: $0-5/month (free $5 credit)
- **Firebase Hosting**: FREE
- **MongoDB Atlas**: FREE (already setup)
- **SendGrid**: FREE (100 emails/day)
- **Stripe**: FREE setup, 2.9% + $0.30 per transaction

**Total: $0-5/month** (usually $0 with free credit!)

---

## Next Steps

1. ✅ Backend deployed on Railway
2. ✅ Frontend deployed on Firebase
3. ⏳ Configure SendGrid (if not done) - See FREE_LAUNCH_GUIDE.md Phase 4
4. ⏳ Configure Stripe (if not done) - See FREE_LAUNCH_GUIDE.md Phase 5
5. ⏳ Start marketing - See FREE_LAUNCH_GUIDE.md Phase 9
6. ⏳ Get first customers!

**You're ready to make money!** 🚂💰

