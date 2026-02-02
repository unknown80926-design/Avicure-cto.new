# Firebase Setup Guide

Complete guide for setting up Firebase for the Doctor Appointment Booking Application.

## Quick Start

```bash
# 1. Create Firebase project at console.firebase.google.com
# 2. Add a web app and copy the config

# 3. Copy environment template
cp config/.env.firebase.example .env

# 4. Edit .env with your Firebase credentials

# 5. Generate service account key from Firebase Console
#    and save to config/service-account-key.json

# 6. Install dependencies
npm install

# 7. Start the application
npm run dev
```

## Step-by-Step Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"**
3. Enter project name: `doctor-appointment-booking`
4. Click **"Create project"**

### 2. Enable Required Services

#### Enable Authentication
1. Navigate to **Build** → **Authentication**
2. Click **"Get Started"**
3. Enable **Email/Password** and **Google** sign-in methods
4. Click **Save**

#### Enable Cloud Firestore
1. Navigate to **Build** → **Firestore Database**
2. Click **"Create database"**
3. Select location (choose closest to your users)
4. Choose **Start in production mode** or **Start in test mode**
5. Click **"Enable"**

#### Enable Cloud Storage
1. Navigate to **Build** → **Storage**
2. Click **"Get Started"**
3. Select security rules
4. Click **"Enable"**

### 3. Add Web App

1. Go to **Project Settings** → **Your Apps**
2. Click **</>** (Web) icon
3. Enter app nickname: `Doctor Booking Web`
4. Click **"Register app"**
5. Copy the Firebase configuration object

### 4. Generate Service Account Key

1. In Project Settings, go to **Service Accounts** tab
2. Click **"Generate New Private Key"**
3. Save the downloaded JSON file as `service-account-key.json`
4. Move it to the `config/` directory

⚠️ **Important**: Never commit this file to version control!

### 5. Configure Environment Variables

1. Copy the environment template:
   ```bash
   cp config/.env.firebase.example .env
   ```

2. Open `.env` and fill in your credentials:
   ```env
   # Firebase Web App Configuration
   FIREBASE_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXX
   FIREBASE_AUTH_DOMAIN=doctor-booking-app.firebaseapp.com
   FIREBASE_PROJECT_ID=doctor-booking-app
   FIREBASE_STORAGE_BUCKET=doctor-booking-app.appspot.com
   FIREBASE_MESSAGING_SENDER_ID=123456789012
   FIREBASE_APP_ID=1:123456789012:web:abc123def456
   FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

   # Firebase Admin SDK Configuration
   FIREBASE_SERVICE_ACCOUNT_KEY_PATH=./config/service-account-key.json

   # Firebase Database Configuration
   FIREBASE_DATABASE_TYPE=firestore

   # Firebase Authentication Configuration
   FIREBASE_AUTH_PROVIDERS=email,password,google
   ```

### 6. Apply Security Rules

#### Option A: Using Firebase Console

1. Go to **Build** → **Firestore Database** → **Rules** tab
2. Copy the Firestore rules from `config/firebase-rules.json`
3. Paste and click **Publish**

4. Go to **Build** → **Storage** → **Rules** tab
5. Copy the Storage rules from `config/firebase-rules.json`
6. Paste and click **Publish**

## Configuration Files

| File | Purpose |
|------|---------|
| `config/firebase-config.js` | Shared Firebase configuration and validation |
| `frontend/src/config/firebase.js` | Firebase Client SDK for React |
| `backend/config/firebase-admin.js` | Firebase Admin SDK for backend |
| `config/.env.firebase.example` | Environment variable template |
| `config/firebase-rules.json` | Security rules for Firestore and Storage |

## Testing

Test your Firebase configuration:

```javascript
// test-firebase.js
const { firebaseConfig, validateFirebaseConfig } = require('./config/firebase-config');

try {
  validateFirebaseConfig(firebaseConfig);
  console.log('✅ Firebase configuration is valid');
  console.log('Project ID:', firebaseConfig.projectId);
} catch (error) {
  console.error('❌ Firebase configuration error:', error.message);
  process.exit(1);
}
```

## Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| Firebase configuration errors | Check environment variables in `.env` |
| Authentication failures | Verify security rules and custom claims |
| Database permission errors | Review Firestore security rules |
| Service account errors | Ensure key file exists and has correct permissions |

## Additional Documentation

- **[FIREBASE_AUTH.md](FIREBASE_AUTH.md)** - Authentication setup and user roles
- **[FIREBASE_DATABASE.md](FIREBASE_DATABASE.md)** - Database schema and structure
- **[FIREBASE_SERVICE_ACCOUNT.md](FIREBASE_SERVICE_ACCOUNT.md)** - Service account management

## Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Console](https://console.firebase.google.com/)
- [Firebase CLI](https://firebase.google.com/docs/cli)
