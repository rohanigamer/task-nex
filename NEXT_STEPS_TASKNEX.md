# ✅ TaskNex - Next Steps Guide

Great! You've successfully:
- ✅ Chosen name: **TaskNex**
- ✅ Firebase frontend deployed: https://task-nex.web.app
- ✅ GitHub repo created: https://github.com/rohanigamer/task-nex
- ✅ Code committed locally

## Current Status

**Frontend**: ✅ Live at https://task-nex.web.app
**Backend**: ⏳ Need to deploy (Railway/Fly.io/etc.)
**Database**: ✅ MongoDB Atlas ready
**Git**: ⚠️ Need to fix push issue

---

## Step 1: Fix Git Push Issue

Your branch is `master` but you're trying to push to `main`. Fix it:

**Option A: Push to master** (Quickest)
```bash
git push -u origin master
```

**Option B: Rename to main** (Recommended - modern standard)
```bash
git branch -M main
git push -u origin main
```

**I recommend Option B** - it's the modern standard and matches GitHub's default.

---

## Step 2: Deploy Backend to Railway

Now let's get your backend API live!

### Quick Steps:

1. **Go to Railway**: https://railway.app/
2. **Sign up with GitHub** (same account: rohanigamer)
3. **New Project** → **Deploy from GitHub repo**
4. **Select**: `rohanigamer/task-nex`
5. **Railway will auto-detect** Node.js
6. **Add Environment Variables** (see below)
7. **Get your backend URL**
8. **Update frontend API URL**

### Environment Variables for Railway:

Go to Railway → Your Service → Variables → Raw Editor

```env
NODE_ENV=production
PORT=10000
MONGODB_URI=mongodb+srv://admin:yx7I6EcqNnt9DVQj@business-platform.n2uubno.mongodb.net/business-platform?retryWrites=true&w=majority
JWT_SECRET=REPLACE_WITH_GENERATED_SECRET
STRIPE_SECRET_KEY=sk_test_REPLACE
STRIPE_PUBLISHABLE_KEY=pk_test_REPLACE
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASS=REPLACE_WITH_SENDGRID_KEY
EMAIL_FROM=noreply@tasknex.com
FRONTEND_URL=https://task-nex.web.app
CORS_ORIGIN=https://task-nex.web.app
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

**Generate JWT Secret:**
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copy the output and use as `JWT_SECRET`

### Railway Start Command:

Railway should auto-detect, but verify:
- **Start Command**: `node server/index.js`
- **Root Directory**: Leave empty (or `server` if needed)

---

## Step 3: Update Frontend API URL

Once Railway gives you a backend URL (like `https://task-nex-api.up.railway.app`):

1. **Edit `client/js/api.js`**
2. **Find this line**:
   ```javascript
   const API_BASE_URL = process.env.API_URL || window.location.origin.includes('web.app') || window.location.origin.includes('firebaseapp')
     ? 'https://your-backend-url.onrender.com/api'  // Replace with your actual backend URL
     : window.location.origin + '/api';
   ```
3. **Replace with your Railway URL**:
   ```javascript
   const API_BASE_URL = process.env.API_URL || window.location.origin.includes('web.app') || window.location.origin.includes('firebaseapp')
     ? 'https://your-railway-url.up.railway.app/api'  // Your Railway backend URL
     : window.location.origin + '/api';
   ```
4. **Save the file**
5. **Commit and push**:
   ```bash
   git add client/js/api.js
   git commit -m "Update API URL to Railway backend"
   git push origin main
   ```
6. **Redeploy Firebase frontend**:
   ```bash
   firebase deploy --only hosting
   ```

---

## Step 4: Run Database Migrations

Once Railway is deployed:

**Using Railway CLI** (Recommended):
```bash
npm install -g @railway/cli
railway login
railway link
railway run npm run migrate
railway run npm run seed  # Optional - creates demo data
```

**Or using Railway Dashboard**:
- Go to your service → Deployments → Latest
- View logs to see status
- For migrations, CLI is easier

---

## Step 5: Test Everything

1. **Visit**: https://task-nex.web.app
2. **Test Registration**: Create a new account
3. **Test Login**: Login with credentials
4. **Test Features**:
   - Create a customer
   - Create a project
   - Create a task
5. **Check Browser Console** (F12):
   - Should see API calls going to Railway backend
   - No CORS errors
   - No connection errors

---

## Step 6: Set Up Email Service (SendGrid)

1. **Go to**: https://sendgrid.com/
2. **Sign up** (free - 100 emails/day)
3. **Verify email**
4. **Create API Key**:
   - Settings → API Keys → Create API Key
   - Name: `tasknex-production`
   - Permissions: Full Access
   - **Copy the key** (shown only once!)
5. **Update Railway Environment Variables**:
   - Go to Railway → Variables
   - Update `EMAIL_PASS` with your SendGrid API key
6. **Test Email**:
   - Try registration
   - Check if verification email is received

---

## Step 7: Set Up Stripe (When Ready for Payments)

1. **Go to**: https://stripe.com/
2. **Sign up** (free)
3. **Get Test Keys**:
   - Developers → API keys
   - Copy `pk_test_...` and `sk_test_...`
4. **Update Railway Environment Variables**:
   - `STRIPE_SECRET_KEY` = `sk_test_...`
   - `STRIPE_PUBLISHABLE_KEY` = `pk_test_...`
5. **Test Mode First**:
   - Use test card: `4242 4242 4242 4242`
   - Any future expiry date
   - Any CVC

---

## Your TaskNex URLs

**Frontend (Firebase)**: https://task-nex.web.app ✅
**Backend (Railway)**: https://your-service-name.up.railway.app ⏳ (to be set up)
**GitHub**: https://github.com/rohanigamer/task-nex ✅
**Firebase Console**: https://console.firebase.google.com/project/task-nex/overview ✅

---

## Quick Command Reference

```bash
# Git
git branch -M main  # Rename branch to main
git push -u origin main  # Push to GitHub

# Firebase
firebase deploy --only hosting  # Deploy frontend
firebase login  # Login to Firebase

# Railway (after setup)
railway login
railway link
railway run npm run migrate
railway logs  # View logs

# Local development
npm run dev  # Start dev server
npm run migrate  # Run migrations locally
npm run seed  # Seed demo data
```

---

## Troubleshooting

### MongoDB Connection Error (Local)
- This is normal - you're using MongoDB Atlas (cloud)
- Make sure `.env` has correct `MONGODB_URI`
- The error is because local MongoDB isn't installed (you don't need it!)

### CORS Errors
- Make sure `CORS_ORIGIN` in Railway matches Firebase URL exactly
- Check `server/index.js` has CORS configured
- Verify frontend API URL is correct

### API Not Working
- Check Railway logs (Service → Deployments → Latest → View Logs)
- Test backend directly: `https://your-backend.up.railway.app/api/auth/login`
- Verify environment variables are set in Railway

### Firebase Deploy Issues
- Make sure you're logged in: `firebase login`
- Check `firebase.json` is correct
- Verify `client` folder exists with files

---

## Next Steps Checklist

- [ ] Fix git push (rename to main and push)
- [ ] Deploy backend to Railway
- [ ] Add environment variables to Railway
- [ ] Get Railway backend URL
- [ ] Update `client/js/api.js` with Railway URL
- [ ] Commit and push changes
- [ ] Redeploy Firebase frontend
- [ ] Run database migrations on Railway
- [ ] Test complete flow (register → login → use app)
- [ ] Set up SendGrid (email)
- [ ] Set up Stripe (payments)
- [ ] Start marketing!

---

## Cost Breakdown

- **Firebase Hosting**: FREE ✅
- **Railway Backend**: FREE ($5 credit/month) ⏳
- **MongoDB Atlas**: FREE ✅
- **SendGrid**: FREE (100 emails/day) ⏳
- **Stripe**: FREE setup, pay per transaction ⏳

**Total: $0.00** 💰

---

## You're Almost There! 🚀

You've done the hard part - Firebase is live and your code is on GitHub. Now just:
1. Deploy backend (Railway)
2. Connect frontend to backend
3. Test everything
4. Start getting customers!

Good luck with TaskNex! 🎯

