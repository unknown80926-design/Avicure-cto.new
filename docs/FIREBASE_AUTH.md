# Firebase Authentication Setup Guide

This guide explains how to set up and configure Firebase Authentication for the Doctor Appointment Booking Application.

## Table of Contents

1. [Firebase Console Setup](#firebase-console-setup)
2. [Authentication Providers](#authentication-providers)
3. [User Roles and Custom Claims](#user-roles-and-custom-claims)
4. [Frontend Authentication Setup](#frontend-authentication-setup)
5. [Backend Authentication Setup](#backend-authentication-setup)

---

## Firebase Console Setup

### 1. Enable Authentication

1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Click **"Get Started"**
3. Select the authentication providers to enable

### 2. Configure Providers

#### Email/Password Provider
1. Click on **Email/Password**
2. Enable **Email/Password** toggle
3. Click **Save**

#### Google Provider
1. Click on **Google**
2. Enable **Google** toggle
3. Enter your project support email
4. Click **Save**

---

## Authentication Providers

| Provider | Description | Use Case |
|----------|-------------|----------|
| Email/Password | Traditional email and password login | Primary authentication method |
| Google | OAuth-based Google login | Quick sign-up and sign-in |

---

## User Roles and Custom Claims

### Role Hierarchy

```
ADMIN (Highest privilege)
    ↓
DOCTOR
    ↓
PATIENT (Base privilege)
```

### Role Permissions

| Action | ADMIN | DOCTOR | PATIENT |
|--------|-------|--------|---------|
| Manage users | ✅ | ❌ | ❌ |
| View all appointments | ✅ | ✅ (own) | ✅ (own) |
| Create appointments | ✅ | ✅ (accept) | ✅ (book) |
| Cancel appointments | ✅ | ✅ (own) | ✅ (own) |
| Manage doctors | ✅ | ❌ | ❌ |

### Custom Claims Structure

```json
{
  "role": "PATIENT" | "DOCTOR" | "ADMIN",
  "permissions": ["read", "write"],
  "emailVerified": true
}
```

### Setting Custom Claims (Backend)

Use the `setUserRole` function from `/backend/config/firebase-admin.js`:

```javascript
const { setUserRole, USER_ROLES } = require('./backend/config/firebase-admin');

// Set a user as a doctor
await setUserRole('user-uid-here', USER_ROLES.DOCTOR);

// Set a user as admin
await setUserRole('user-uid-here', USER_ROLES.ADMIN);
```

---

## Frontend Authentication Setup

### Environment Configuration

Add to `.env.local`:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Authentication Flow Examples

#### Sign Up with Email

```javascript
import { signUpWithEmail } from '@/config/firebase';

const handleSignUp = async (email, password, name) => {
  try {
    const userCredential = await signUpWithEmail(email, password, name);
    console.log('User signed up:', userCredential.user);
  } catch (error) {
    console.error('Sign up error:', error.message);
  }
};
```

#### Sign In with Email

```javascript
import { signInWithEmail, USER_ROLES } from '@/config/firebase';

const handleSignIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmail(email, password);
    const tokenResult = await userCredential.user.getIdTokenResult(true);
    const role = tokenResult.claims.role;
    
    if (role === USER_ROLES.DOCTOR) {
      navigate('/doctor/dashboard');
    } else if (role === USER_ROLES.PATIENT) {
      navigate('/patient/dashboard');
    } else if (role === USER_ROLES.ADMIN) {
      navigate('/admin/dashboard');
    }
  } catch (error) {
    console.error('Sign in error:', error.message);
  }
};
```

#### Sign In with Google

```javascript
import { signInWithGoogle } from '@/config/firebase';

const handleGoogleSignIn = async () => {
  try {
    const userCredential = await signInWithGoogle();
    console.log('User signed in with Google:', userCredential.user);
  } catch (error) {
    console.error('Google sign in error:', error.message);
  }
};
```

#### Sign Out

```javascript
import { signOutUser } from '@/config/firebase';

const handleSignOut = async () => {
  try {
    await signOutUser();
    navigate('/login');
  } catch (error) {
    console.error('Sign out error:', error.message);
  }
};
```

#### Listen to Auth State Changes

```javascript
import { useEffect, useState } from 'react';
import { onAuthChange } from '@/config/firebase';

const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthChange((user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { user, loading };
};
```

---

## Backend Authentication Setup

### Service Account Setup

1. Generate service account key from Firebase Console → Project Settings → Service Accounts
2. Save as `config/service-account-key.json`
3. Add to `.env`:
   ```env
   FIREBASE_SERVICE_ACCOUNT_KEY_PATH=./config/service-account-key.json
   ```

### Authentication Middleware

```javascript
const { verifyIdToken } = require('../config/firebase-admin');

const authenticateUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const idToken = authHeader.split('Bearer ')[1];
    const decodedToken = await verifyIdToken(idToken);
    
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email,
      role: decodedToken.role,
      emailVerified: decodedToken.email_verified
    };

    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Role-based authorization middleware
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
};
```

### Protected API Routes

```javascript
const { authenticateUser, authorizeRoles } = require('../middleware/auth');
const { USER_ROLES } = require('../config/firebase-admin');

// Doctor-only route
router.post('/appointments', authenticateUser, authorizeRoles(USER_ROLES.DOCTOR), async (req, res) => {
  // Only doctors can access this endpoint
});

// Admin-only route
router.delete('/users/:userId', authenticateUser, authorizeRoles(USER_ROLES.ADMIN), async (req, res) => {
  // Only admins can access this endpoint
});

// Doctor or Admin route
router.get('/appointments', authenticateUser, authorizeRoles(USER_ROLES.DOCTOR, USER_ROLES.ADMIN), async (req, res) => {
  // Doctors and admins can access this endpoint
});
```

---

## Security Best Practices

1. **Email Verification**: Enable and require email verification for new users
2. **Password Requirements**: Enforce strong password requirements (8+ chars, mixed case, numbers, special chars)
3. **Rate Limiting**: Implement rate limiting for authentication endpoints
4. **Session Management**: Use Firebase session cookies for better security
5. **Token Refresh**: Automatically refresh tokens on expiration

---

## Resources

- [Firebase Authentication Documentation](https://firebase.google.com/docs/auth)
- [Firebase Admin SDK Documentation](https://firebase.google.com/docs/admin/setup)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/rules-structure)
