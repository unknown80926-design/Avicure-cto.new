/**
 * Firebase Configuration
 * 
 * This file contains the shared Firebase configuration for the doctor appointment
 * booking application. Individual environment variables should be loaded from
 * the appropriate .env files.
 * 
 * Setup Instructions:
 * 1. Go to Firebase Console (https://console.firebase.google.com/)
 * 2. Create a new project or select an existing one
 * 3. Navigate to Project Settings > General > Your Apps
 * 4. Register a web app to get your configuration values
 * 5. Copy the configuration values to your environment variables
 * 
 * For Firebase Admin SDK:
 * 1. Navigate to Project Settings > Service Accounts
 * 2. Click "Generate New Private Key"
 * 3. Save the JSON file securely (never commit to version control)
 * 4. Set the path to this file in your backend environment variables
 */

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
  measurementId: process.env.FIREBASE_MEASUREMENT_ID
};

// Validation helper
function validateFirebaseConfig(config) {
  const requiredFields = [
    'apiKey',
    'authDomain',
    'projectId',
    'storageBucket',
    'messagingSenderId',
    'appId'
  ];

  const missingFields = requiredFields.filter(field => !config[field]);

  if (missingFields.length > 0) {
    throw new Error(
      `Missing required Firebase configuration fields: ${missingFields.join(', ')}\n` +
      'Please ensure all required environment variables are set.'
    );
  }

  return true;
}

// Export configuration
module.exports = {
  firebaseConfig,
  validateFirebaseConfig
};
