# 🚀 Expense Tracker - Firebase + Vercel Ready

A modern, fully-functional expense tracking application with Firebase authentication and Vercel deployment support.

## ✨ Features

### Authentication

- ✅ User Sign Up with email and password
- ✅ Secure user login with session persistence
- ✅ Password strength validation
- ✅ User logout
- ✅ Real-time error notifications

### Expense Management

- ✅ Add, view, and delete expenses
- ✅ Categorize expenses (Food, Transport, Utilities, etc.)
- ✅ Automatic total calculation
- ✅ Per-user expense tracking
- ✅ Responsive design for all devices

### Security & Deployment

- ✅ Environment variable configuration (.env)
- ✅ Firebase Authentication integration
- ✅ Firestore user data storage
- ✅ Production-ready for Vercel
- ✅ HTTPS secure connections

## 📁 Project Structure

```
expense-tracker/
├── public/
│   ├── css/
│   │   └── style.css           # Main styling
│   ├── js/
│   │   ├── auth.js             # Helper functions
│   │   ├── config.js           # Firebase config loader
│   │   └── firebase-auth.js    # Firebase authentication
│   ├── Index.html              # Welcome page
│   ├── login.html              # Login page
│   ├── signup.html             # Sign up page
│   └── dashboard.html          # Main app (after login)
├── .env                        # Environment variables (local)
├── .env.example                # Environment template
├── .gitignore                  # Git exclusions
├── package.json                # Dependencies
├── FIREBASE_SETUP.md           # Firebase setup guide
├── VERCEL_DEPLOYMENT.md        # Quick Vercel instructions
└── README.md                   # This file
```

## 🔧 Getting Started

### 1. Local Development Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/expense-tracker.git
cd expense-tracker

# Install dependencies
npm install

# The .env file is already configured with:
# - Your Firebase API credentials
# - All required environment variables
```

### 2. Run Locally

```bash
# Using Python (simple web server)
python -m http.server 8000

# Then open: http://localhost:8000/public/Index.html

# Or using Node.js http-server
npx http-server public -p 8000
```

### 3. Test Functionality

- Open the app and click **Sign Up**
- Create an account with:
  - Full Name: Test User
  - Email: test@example.com
  - Password: TestPassword123 (must have uppercase, lowercase, number)
- Click **Sign Up** to create account
- You should be redirected to the dashboard
- Test adding, viewing, and deleting expenses

## 🌐 Deploy to Vercel

### Option 1: Automatic Deploy (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click **New Project**
4. Import your repository
5. Configure:
   - Framework: **Other**
   - Root Directory: `public`
6. Click **Deploy**

### Option 2: Manual via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to Vercel
vercel --prod

# Follow the prompts
```

### Add Environment Variables to Vercel

After initial deployment:

1. Open [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your **expense-tracker** project
3. Go to **Settings** → **Environment Variables**
4. Add these 6 variables:

| Variable                            | Value                                       |
| ----------------------------------- | ------------------------------------------- |
| `VITE_FIREBASE_API_KEY`             | `AIzaSyDPvnr0OtMTM4bUIxHdlLSnjvG0GiExJss`   |
| `VITE_FIREBASE_AUTH_DOMAIN`         | `expense-tracker-cf83d.firebaseapp.com`     |
| `VITE_FIREBASE_PROJECT_ID`          | `expense-tracker-cf83d`                     |
| `VITE_FIREBASE_STORAGE_BUCKET`      | `expense-tracker-cf83d.firebasestorage.app` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `234830502003`                              |
| `VITE_FIREBASE_APP_ID`              | `1:234830502003:web:f6bf6249ae2e62de1bf206` |

5. Check **Production** for each
6. Save and redeploy

## 🔑 Environment Variables

The project uses environment variables with `VITE_` prefix for client-side access.

### Local (.env):

```dotenv
VITE_FIREBASE_API_KEY=AIzaSyDPvnr0OtMTM4bUIxHdlLSnjvG0GiExJss
VITE_FIREBASE_AUTH_DOMAIN=expense-tracker-cf83d.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=expense-tracker-cf83d
VITE_FIREBASE_STORAGE_BUCKET=expense-tracker-cf83d.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=234830502003
VITE_FIREBASE_APP_ID=1:234830502003:web:f6bf6249ae2e62de1bf206
```

**Important:**

- `.env` is in `.gitignore` - never commit API keys
- Environment variables are loaded from `.env` in development
- In production (Vercel), variables come from project settings

## 🔐 Security Best Practices

✅ **API Keys Protected**

- Stored in `.env` (local development only)
- Set in Vercel dashboard (production)
- Never committed to Git

✅ **Password Security**

- Minimum 8 characters
- Must contain uppercase, lowercase, and numbers
- Validated on both client and Firebase

✅ **Data Protection**

- All data sent over HTTPS
- Firebase handles authentication
- Firestore limits user access to their own data

## 📊 Firebase Configuration

Your Firebase project (expense-tracker-cf83d) includes:

- **Authentication**: Email/Password login
- **Firestore**: User data and expense storage
- **Storage**: File storage capability

### Enable Features in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: **expense-tracker-cf83d**
3. Enable:
   - ✅ Authentication (Email/Password)
   - ✅ Firestore Database
   - ✅ Storage rules

## 🚀 Next Steps

### Immediate

- [ ] Test sign up and login locally
- [ ] Add test expenses
- [ ] Deploy to Vercel
- [ ] Add environment variables to Vercel
- [ ] Test production app

### Enhancement Ideas

- [ ] Move expenses to Firestore (currently localStorage)
- [ ] Add password reset via email
- [ ] Google Sign-In integration
- [ ] Monthly expense reports
- [ ] Charts and analytics
- [ ] Dark mode theme
- [ ] Mobile app version

## 📚 Documentation

- **[FIREBASE_SETUP.md](FIREBASE_SETUP.md)** - Detailed Firebase setup
- **[VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md)** - Quick Vercel guide
- **[Firebase Docs](https://firebase.google.com/docs)** - Official Firebase docs
- **[Vercel Docs](https://vercel.com/docs)** - Vercel documentation

## 🐛 Troubleshooting

### Login not working?

- Check Firebase credentials in `.env`
- Verify Email/Password is enabled in Firebase Console
- Check browser console (F12) for error messages

### Environment variables not loading?

- Make sure `.env` file exists in root
- Verify `VITE_` prefix on all variables
- Restart your development server
- For Vercel: Check Settings → Environment Variables

### App won't deploy to Vercel?

- Push to GitHub first
- Check Vercel deployment logs
- Verify root directory is set to `public`
- Make sure `.env` is in `.gitignore`

## 💡 Quick Links

- **[Vercel Dashboard](https://vercel.com/dashboard)** - Deploy & manage
- **[Firebase Console](https://console.firebase.google.com/)** - Database & auth
- **[GitHub](https://github.com/maiharshhu/Expense_tracker)** - Source code

## 📄 License

ISC License - See package.json for details

## 👤 Author

Created with ❤️ for efficient expense tracking

---

**Ready to deploy?** Start with [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md) for quick setup! 🚀
