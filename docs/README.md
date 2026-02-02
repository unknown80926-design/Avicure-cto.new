# Documentation

Welcome to the Doctor Appointment Booking Application documentation. This directory contains comprehensive guides for setting up and configuring Firebase and other application components.

## Firebase Documentation

### Getting Started

| Document | Description |
|----------|-------------|
| **[FIREBASE_SETUP_GUIDE.md](FIREBASE_SETUP_GUIDE.md)** | Complete step-by-step guide for setting up Firebase for the application. Start here if you're new to Firebase or setting up for the first time. |

### Configuration Guides

| Document | Description |
|----------|-------------|
| **[FIREBASE_AUTH.md](FIREBASE_AUTH.md)** | Comprehensive guide for Firebase Authentication setup, including provider configuration, user roles, custom claims, and security best practices. |
| **[FIREBASE_DATABASE.md](FIREBASE_DATABASE.md)** | Database architecture guide covering Firestore schema, collection structures, indexes, real-time features, and performance optimization. |
| **[FIREBASE_SERVICE_ACCOUNT.md](FIREBASE_SERVICE_ACCOUNT.md)** | Guide for creating, managing, and securing Firebase service accounts for backend operations. |

## Quick Reference

### Firebase Configuration Files

| File | Location | Purpose |
|------|----------|---------|
| Shared Config | `/config/firebase-config.js` | Shared Firebase configuration and validation |
| Frontend Config | `/frontend/src/config/firebase.js` | Firebase Client SDK initialization for React |
| Backend Config | `/backend/config/firebase-admin.js` | Firebase Admin SDK for server operations |
| Environment Example | `/config/.env.firebase.example` | Template for environment variables |
| Security Rules | `/config/firebase-rules.json` | Firestore and Storage security rules |
| Config README | `/config/README.md` | Detailed configuration file documentation |

### Key Topics

#### Authentication
- Email/Password authentication
- Google OAuth integration
- User roles: PATIENT, DOCTOR, ADMIN
- Custom claims management
- Session management
- Password reset flows

#### Database (Firestore)
- User profiles and medical records
- Doctor profiles and specialties
- Appointment booking system
- Availability management
- Reviews and ratings
- Real-time updates

#### Notifications
- Firebase Cloud Messaging (FCM)
- Push notifications for appointments
- Real-time status updates
- In-app notifications

#### Storage
- Profile picture uploads
- Document storage
- Medical record attachments
- Secure file access

## Setup Sequence

For new developers joining the project, follow this sequence:

1. **Read [FIREBASE_SETUP_GUIDE.md](FIREBASE_SETUP_GUIDE.md)**
   - Create Firebase project
   - Enable services
   - Get configuration credentials

2. **Configure Environment**
   - Copy `/config/.env.firebase.example` to `.env`
   - Fill in your Firebase credentials
   - Generate service account key

3. **Review Security**
   - Read [FIREBASE_AUTH.md](FIREBASE_AUTH.md) for authentication setup
   - Understand user roles and permissions
   - Review security rules

4. **Understand Database**
   - Read [FIREBASE_DATABASE.md](FIREBASE_DATABASE.md)
   - Review collection schemas
   - Plan your queries and indexes

5. **Backend Integration**
   - Read [FIREBASE_SERVICE_ACCOUNT.md](FIREBASE_SERVICE_ACCOUNT.md)
   - Set up service account securely
   - Configure Admin SDK

## Additional Resources

### Firebase Official Resources
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Console](https://console.firebase.google.com/)
- [Firebase CLI](https://firebase.google.com/docs/cli)

### Community
- [Stack Overflow - Firebase](https://stackoverflow.com/questions/tagged/firebase)
- [Firebase GitHub](https://github.com/firebase)
- [Firebase YouTube Channel](https://www.youtube.com/firebase)

---

**Last Updated**: 2024
**Maintained By**: Doctor Appointment Booking Application Team
