# Configuration Directory

This directory contains configuration files for the Doctor Appointment Booking System.

## Structure

```
config/
├── firebase/           # Firebase configuration files
│   └── serviceAccountKey.json  # Firebase Admin SDK credentials (not committed)
└── environments/       # Environment-specific configurations
    ├── development.js  # Development environment config
    ├── staging.js      # Staging environment config
    └── production.js   # Production environment config
```

## Firebase Configuration

### Setup Instructions

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Project Settings > Service Accounts
4. Click "Generate New Private Key"
5. Save the downloaded JSON file as `firebase/serviceAccountKey.json`

**Important:** Never commit the `serviceAccountKey.json` file to version control. It contains sensitive credentials.

### Frontend Firebase Config

For the frontend, you'll need to add your Firebase web app configuration to the `.env` file in the frontend directory. You can find these values in:

1. Firebase Console > Project Settings > General
2. Under "Your apps" section, select your web app
3. Copy the configuration values to `frontend/.env`

## Environment Configurations

Environment-specific configurations will be added in subsequent tasks. These files will contain:

- Database connection settings
- API endpoints
- Feature flags
- Third-party service configurations
- Logging levels

## Security Notes

- Never commit sensitive credentials to version control
- Use environment variables for secrets
- Keep separate configurations for different environments
- Regularly rotate API keys and service account credentials
