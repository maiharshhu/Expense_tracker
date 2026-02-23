# Vercel Deployment Guide

## Quick Deployment to Vercel

### Prerequisites

- GitHub/GitLab/Bitbucket account with your project pushed
- Vercel account (free at [vercel.com](https://vercel.com))

### Step-by-Step Guide

#### 1. Push Code to Repository

```bash
git add .
git commit -m "Ready for Vercel deployment"
git push origin main
```

#### 2. Go to Vercel Dashboard

1. Visit [https://vercel.com/dashboard](https://vercel.com/dashboard)
2. Click **Add New** → **Project**
3. Select your repository
4. Click **Import**

#### 3. Configure Project

- **Framework Preset**: Other (for static files)
- **Root Directory**: `public`
- **Build Command**: (leave empty - no build needed)
- **Output Directory**: (leave empty)
- Click **Deploy**

#### 4. Add Environment Variables

After deployment:

1. Go to **Settings** → **Environment Variables**
2. Add 6 variables:

```
VITE_FIREBASE_API_KEY = AIzaSyDPvnr0OtMTM4bUIxHdlLSnjvG0GiExJss
VITE_FIREBASE_AUTH_DOMAIN = expense-tracker-cf83d.firebaseapp.com
VITE_FIREBASE_PROJECT_ID = expense-tracker-cf83d
VITE_FIREBASE_STORAGE_BUCKET = expense-tracker-cf83d.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID = 234830502003
VITE_FIREBASE_APP_ID = 1:234830502003:web:f6bf6249ae2e62de1bf206
```

3. For each variable, make sure **Production** is checked
4. Click **Save**

#### 5. Redeploy

1. Go to **Deployments**
2. Click on the latest deployment
3. Click **Redeploy** button
4. Wait for deployment to complete

#### 6. Test

- Visit your deployed URL
- Sign up with a test account
- Verify login works
- Test expense tracking

### Your App is Live! 🎉

Your Expense Tracker is now deployed and accessible to everyone!

### Troubleshooting

**App doesn't load:**

- Check browser console (F12) for errors
- Verify environment variables are set correctly

**Firebase errors:**

- Make sure all 6 environment variables are set
- Check they're available in Preview and Production environments
- Redeploy after adding variables

**Login not working:**

- Verify Firebase Authentication is enabled in Console
- Check email/password rules in Firestore

### Custom Domain (Optional)

1. Go to **Settings** → **Domains**
2. Click **Add**
3. Enter your custom domain
4. Follow DNS setup instructions

For more help: [Vercel Docs](https://vercel.com/docs)
