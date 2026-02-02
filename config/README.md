# Firebase Configuration

This directory contains all Firebase configuration files and templates for the Doctor Appointment Booking Application.

## Directory Structure

```
config/
├── firebase-config.js           # Shared Firebase configuration
├── .env.firebase.example        # Environment variable template
├── firebase-rules.json          # Security rules template
├── service-account-key.json     # ⚠️ DO NOT COMMIT (create this locally)
└── README.md                    # This file
```

## Setup Instructions

### 1. Create Firebase Project

If you haven't already, create a Firebase project:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"**
3. Follow the setup wizard

### 2. Add a Web App

1. Go to **Project Settings** → **Your Apps**
2. Click **</>** (Web) to add a web app
3. Register the app and copy the configuration

### 3. Generate Service Account Key

1. Go to **Project Settings** → **Service Accounts**
2. Click **"Generate New Private Key"**
3. Save the file as `service-account-key.json` in this directory

### 4. Configure Environment Variables

Copy the example file and add your credentials:

```bash
cp .env.firebase.example ../.env
```

Edit the `.env` file with your Firebase credentials.

### 5. Apply Security Rules

Deploy the security rules from `firebase-rules.json` to Firebase Console or use Firebase CLI.

## Configuration Files

- **firebase-config.js**: Main Firebase configuration module
- **.env.firebase.example**: Template for environment variables (do not commit actual .env)
- **firebase-rules.json**: Security rules for Firestore and Storage
- **service-account-key.json**: Service account credentials (NEVER commit this file)

## Security Checklist

Before deploying to production:

- [ ] All environment variables are set (not hardcoded)
- [ ] Service account key is never committed to git
- [ ] Service account key has proper file permissions (`chmod 400`)
- [ ] Security rules are deployed and tested
- [ ] Custom claims are correctly configured

For detailed setup instructions, see `/docs/FIREBASE_SETUP_GUIDE.md`.
