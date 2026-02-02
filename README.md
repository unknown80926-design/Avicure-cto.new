# Doctor Appointment Booking Application

A modern healthcare appointment booking system built with Firebase, React, and Node.js.

## Quick Start

This project uses Firebase for authentication, database, storage, and notifications.

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Firebase project

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd doctor-appointment-booking
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   
   Follow the complete setup guide in [docs/FIREBASE_SETUP_GUIDE.md](docs/FIREBASE_SETUP_GUIDE.md)
   
   Quick steps:
   ```bash
   # Copy environment template
   cp config/.env.firebase.example .env
   
   # Edit .env with your Firebase credentials
   # Create Firebase project at console.firebase.google.com
   # Generate service account key and save to config/service-account-key.json
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

## Project Structure

```
doctor-appointment-booking/
├── backend/                 # Backend API server
│   └── config/
│       └── firebase-admin.js     # Firebase Admin SDK configuration
├── frontend/                # React frontend application
│   └── src/
│       └── config/
│           └── firebase.js       # Firebase Client SDK configuration
├── config/                  # Shared configuration files
│   ├── firebase-config.js         # Shared Firebase config
│   ├── .env.firebase.example     # Environment variable template
│   ├── firebase-rules.json       # Security rules template
│   └── README.md               # Configuration documentation
└── docs/                    # Documentation
    ├── FIREBASE_SETUP_GUIDE.md     # Complete Firebase setup guide
    ├── FIREBASE_AUTH.md           # Authentication documentation
    ├── FIREBASE_DATABASE.md       # Database structure and schema
    ├── FIREBASE_SERVICE_ACCOUNT.md # Service account management
    └── README.md                # Documentation index
```

## Features

### Authentication
- Email/Password authentication
- Google OAuth integration
- User roles: PATIENT, DOCTOR, ADMIN
- Custom claims for role-based access control

### Database (Firestore)
- User profiles and medical records
- Doctor profiles with specialties
- Appointment booking system
- Real-time availability management
- Reviews and ratings system

### Notifications
- Firebase Cloud Messaging (FCM)
- Push notifications for appointments
- Real-time status updates
- In-app notifications

### Storage
- Profile picture uploads
- Document storage for medical records
- Secure file access with Firebase Storage

## Documentation

### Getting Started
- **[Firebase Setup Guide](docs/FIREBASE_SETUP_GUIDE.md)** - Complete Firebase project setup

### Configuration
- **[Authentication Setup](docs/FIREBASE_AUTH.md)** - Firebase Authentication configuration
- **[Database Setup](docs/FIREBASE_DATABASE.md)** - Firestore schema and structure
- **[Service Account Setup](docs/FIREBASE_SERVICE_ACCOUNT.md)** - Service account management

### Configuration Files
- **[Config README](config/README.md)** - Configuration files overview

## Environment Variables

Copy `config/.env.firebase.example` to `.env` and configure:

```env
# Firebase Web App Configuration
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id

# Firebase Admin SDK Configuration
FIREBASE_SERVICE_ACCOUNT_KEY_PATH=./config/service-account-key.json
```

## Security

⚠️ **Important Security Notes:**

- Never commit `service-account-key.json` to version control
- Never commit `.env` files to version control
- Use different Firebase projects for development and production
- Rotate service account keys regularly
- Keep dependencies updated
- Use strong password requirements for user authentication

## Development

### Running Tests
```bash
npm test
```

### Linting
```bash
npm run lint
```

### Building for Production
```bash
npm run build
```

## Deployment

### Firebase Deployment

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Deploy security rules
firebase deploy --only firestore:rules,storage

# Deploy all Firebase resources
firebase deploy
```

### Backend Deployment
- Vercel, Heroku, AWS Elastic Beanstalk, etc.
- Configure environment variables with Firebase credentials
- See [docs/FIREBASE_SERVICE_ACCOUNT.md](docs/FIREBASE_SERVICE_ACCOUNT.md) for details

### Frontend Deployment
- Vercel, Netlify, Firebase Hosting, etc.
- Configure environment variables for Firebase config

## Contributing

1. Create a feature branch
2. Make your changes
3. Add tests if applicable
4. Ensure all tests pass
5. Submit a pull request

## License

This project is part of the Doctor Appointment Booking Application.

## Support

For issues and questions:
- Check the [documentation](docs/)
- Review [Firebase documentation](https://firebase.google.com/docs)
- Open an issue in the repository
