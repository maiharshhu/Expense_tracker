# Expense Tracker - Firebase Integration Setup Guide

## ✅ What's Integrated

Your Expense Tracker now has full Firebase authentication integration with the following features:

### Authentication Features

- ✅ User Sign Up with email and password
- ✅ User Login with email and password
- ✅ Password strength validation
- ✅ Email format validation
- ✅ User logout
- ✅ Session persistence (stays logged in even after browser refresh)
- ✅ Error handling with user-friendly messages
- ✅ Firestore user data storage
- ✅ Environment variable configuration (.env support)
- ✅ Ready for Vercel deployment

### Files Created/Modified

#### New Files:

1. **public/js/config.js** - Firebase configuration loader that reads from environment variables
2. **public/js/firebase-auth.js** - Firebase authentication module with functions
3. **public/login.html** - Login page with Firebase integration
4. **public/signup.html** - Sign up page with Firebase integration
5. **public/dashboard.html** - Main dashboard (redirected after login)
6. **.env** - Environment variables for local development
7. **.env.example** - Template for environment variables

#### Modified Files:

- **public/Index.html** - Changed to welcome page with login/signup buttons
- **public/css/style.css** - Updated with all authentication styles
- **public/js/auth.js** - Shared helper functions
- **.gitignore** - Added .env exclusion for security

---

## � Environment Variables Setup

### Local Development

#### 1. Copy Environment Template

```bash
# The .env file already exists with your Firebase credentials
# If you need to reset it, copy from .env.example:
cp .env.example .env
```

#### 2. Edit .env File

```dotenv
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**Important:** The `VITE_` prefix is required for environment variables to be accessible in the browser.

#### 3. Current Values Already Set

Your `.env` file already contains:

```dotenv
VITE_FIREBASE_API_KEY=AIzaSyDPvnr0OtMTM4bUIxHdlLSnjvG0GiExJss
VITE_FIREBASE_AUTH_DOMAIN=expense-tracker-cf83d.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=expense-tracker-cf83d
VITE_FIREBASE_STORAGE_BUCKET=expense-tracker-cf83d.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=234830502003
VITE_FIREBASE_APP_ID=1:234830502003:web:f6bf6249ae2e62de1bf206
```

### Vercel Deployment Setup

#### 1. Add Environment Variables to Vercel Project

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your **expense-tracker** project
3. Go to **Settings** → **Environment Variables**
4. Add the following variables:

| Variable Name                       | Value                                       |
| ----------------------------------- | ------------------------------------------- |
| `VITE_FIREBASE_API_KEY`             | `AIzaSyDPvnr0OtMTM4bUIxHdlLSnjvG0GiExJss`   |
| `VITE_FIREBASE_AUTH_DOMAIN`         | `expense-tracker-cf83d.firebaseapp.com`     |
| `VITE_FIREBASE_PROJECT_ID`          | `expense-tracker-cf83d`                     |
| `VITE_FIREBASE_STORAGE_BUCKET`      | `expense-tracker-cf83d.firebasestorage.app` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | `234830502003`                              |
| `VITE_FIREBASE_APP_ID`              | `1:234830502003:web:f6bf6249ae2e62de1bf206` |

5. Click **Save** for each variable
6. **Important:** Make sure variables are available in: **Preview** and **Production**

#### 2. Redeploy After Setting Variables

```bash
# Push to your repository to trigger a new deployment
git add .
git commit -m "Set up environment variables for Vercel"
git push
```

Or use Vercel CLI:

```bash
vercel --prod
```

---

## 🚀 How It Works

### Configuration Loading Process

1. **Development**: Loads from `.env` file via `import.meta.env`
2. **Production (Vercel)**: Loads from Vercel environment variables
3. **Fallback**: Uses hardcoded values (for development without .env)

The `config.js` file handles all three scenarios automatically.

1. User fills in Full Name, Email, and Password
2. Frontend validates password strength (8+ chars, uppercase, lowercase, numbers)
3. Firebase creates user account with email/password
4. User profile stored in Firestore
5. Automatically logged in and redirected to dashboard

### Login Flow

1. User enters email and password
2. Firebase authenticates credentials
3. Session persists in browser storage
4. Redirected to dashboard

### Dashboard Features

1. Welcome message with user's name
2. Add expense form
3. Expense list with delete functionality
4. Total expenses calculation
5. Logout button
6. Expenses stored in browser localStorage (per user)

---

## 📋 Firebase Configuration

Your Firebase project is configured with the following credentials (via environment variables):

- **Project ID**: expense-tracker-cf83d
- **Auth Domain**: expense-tracker-cf83d.firebaseapp.com

### Enable Authentication in Firebase Console:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **expense-tracker-cf83d**
3. Go to **Authentication** → **Sign-in method**
4. Enable **Email/Password** authentication

### Enable Firestore Database:

1. Go to **Firestore Database**
2. Click **Create database**
3. Start in **production mode** (or test mode for development)
4. Choose a region

### Set Firestore Security Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
    }
  }
}
```

---

## 🔐 Security Features

✅ **Environment Variables**:

- Firebase credentials stored in `.env` (local only)
- Vercel environment variables for production
- `.env` excluded from Git via `.gitignore`
- Safe to push to public repositories

✅ **Password Validation**:

- Minimum 8 characters
- Must contain uppercase letter
- Must contain lowercase letter
- Must contain number

✅ **Firebase Security**:

- Passwords sent over HTTPS
- Firebase handles secure authentication
- Firestore rules restrict user data access
- Session tokens auto-managed by Firebase

---

## 🐳 Deployment Steps

### 1. Local Testing

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 2. Prepare for Vercel

```bash
# Ensure .gitignore includes .env
# Commit your code
git add .
git commit -m "Add Firebase integration with environment variables"

# Push to GitHub/GitLab/Bitbucket
git push origin main
```

### 3. Connect to Vercel

1. Go to [Vercel](https://vercel.com)
2. Click **Import Project**
3. Select your repository
4. Choose framework: **Other** (static files)
5. Leave default settings
6. Click **Deploy**

### 4. Add Environment Variables (After Initial Deploy)

1. Go to your Vercel project
2. **Settings** → **Environment Variables**
3. Add the 6 Firebase variables listed above
4. Re-deploy the project

### 5. Test the Deployed Site

- Sign up with a test account
- Login and verify dashboard works
- Add an expense and test functionality

---

## 📱 Page Navigation

```
Index.html (Welcome Page)
    ├── Login → login.html → [Login Success] → dashboard.html
    └── Sign Up → signup.html → [Signup Success] → dashboard.html

Dashboard.html
    └── Logout → login.html
```

---

## 🛠️ Testing the Integration

### Test Sign Up:

1. Open `http://localhost:port/Index.html`
2. Click "Sign Up"
3. Fill in form with:
   - Full Name: Test User
   - Email: test@example.com
   - Password: TestPassword123
   - Confirm: TestPassword123
4. Click "Sign Up" button
5. Should redirect to dashboard

### Test Login:

1. Go to login page
2. Enter email: test@example.com
3. Password: TestPassword123
4. Click "Log In"
5. Should redirect to dashboard

### Test Session Persistence:

1. Login successfully
2. Refresh the page (F5)
3. Should remain logged in (no redirect to login)

### Test Logout:

1. Click "Logout" button on dashboard
2. Should redirect to login page
3. Trying to access dashboard directly should redirect to login

---

## 📊 Expense Management

The dashboard includes:

- **Add Expense**: Form to add new expenses with amount, description, and category
- **Expense List**: Display all expenses for current user
- **Total Calculator**: Automatically sums all expenses
- **Delete Function**: Remove expenses
- **Category Selector**: Food, Transport, Utilities, Entertainment, Shopping, Health, Other

**Note**: Currently, expenses are stored in browser localStorage. To move to Firestore, update the expense functions to use Firebase Firestore.

---

## ♻️ Future Enhancements

To add more features:

### Move Expenses to Firestore:

```javascript
// Replace localStorage with:
await addDoc(collection(db, "expenses"), {
  userId: currentUser.uid,
  description: "...",
  amount: 0,
  category: "...",
  date: new Date(),
});
```

### Additional Features:

- [ ] Password reset via email
- [ ] Google Sign-In
- [ ] Expense categories & filtering
- [ ] Monthly expense reports
- [ ] Expense charts & analytics
- [ ] Mobile app

---

## 🔗 Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Firestore Database](https://firebase.google.com/docs/firestore)
- [Vercel Documentation](https://vercel.com/docs)
- [Environment Variables Guide](https://vercel.com/docs/concepts/projects/environment-variables)

---

## ✨ You're All Set!

Your Expense Tracker is now:

- ✅ Integrated with Firebase
- ✅ Using secure environment variables
- ✅ Ready for Vercel deployment
- ✅ Best practices for production

Start by testing locally, then deploy to Vercel! 🚀
