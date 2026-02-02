/**
 * Firebase Admin SDK Configuration
 * 
 * This file initializes Firebase Admin SDK for backend operations including:
 * - Authentication with custom claims
 * - Firestore database operations
 * - Firebase Cloud Messaging
 * - Firebase Storage operations
 * 
 * Setup Instructions:
 * 1. Create a Firebase project at https://console.firebase.google.com/
 * 2. Navigate to Project Settings > Service Accounts
 * 3. Click "Generate New Private Key"
 * 4. Save the JSON file securely (recommended: /config/service-account-key.json)
 * 5. Set FIREBASE_SERVICE_ACCOUNT_KEY_PATH in your .env file
 * 
 * Security Notes:
 * - Never commit service account keys to version control
 * - Use environment variables or secret management for production
 * - Rotate service account keys periodically
 * - Use least-privilege principle for service account permissions
 */

const admin = require('firebase-admin');
const path = require('path');

/**
 * Initialize Firebase Admin SDK
 */
let serviceAccount;

// Try to load service account from file or environment variable
try {
  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_KEY_PATH;
  
  if (serviceAccountPath && serviceAccountPath !== 'your_firebase_service_account_key_path') {
    // Load from file
    serviceAccount = require(path.resolve(serviceAccountPath));
  } else if (process.env.FIREBASE_SERVICE_ACCOUNT_CREDENTIALS) {
    // Load from environment variable (for cloud deployments)
    serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_CREDENTIALS);
  } else {
    throw new Error('Firebase service account credentials not provided');
  }

  // Initialize Firebase Admin
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseio.com`,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET
  });

  console.log('Firebase Admin SDK initialized successfully');
} catch (error) {
  console.error('Error initializing Firebase Admin SDK:', error.message);
  console.error('Please ensure FIREBASE_SERVICE_ACCOUNT_KEY_PATH or FIREBASE_SERVICE_ACCOUNT_CREDENTIALS is set correctly');
  
  // For development, we might want to allow the app to start without Firebase
  if (process.env.NODE_ENV === 'development' && process.env.FIREBASE_ALLOW_MISSING_CONFIG === 'true') {
    console.warn('Firebase Admin SDK not initialized - running in development mode without Firebase');
  } else {
    throw error;
  }
}

// Export Firebase services
const db = admin.firestore();
const auth = admin.auth();
const messaging = admin.messaging();
const storage = admin.storage();

/**
 * User Role Constants
 */
const USER_ROLES = {
  PATIENT: 'PATIENT',
  DOCTOR: 'DOCTOR',
  ADMIN: 'ADMIN'
};

/**
 * Authentication Helper Functions
 */

/**
 * Set custom claims for a user
 * @param {string} uid - User ID
 * @param {string} role - User role (PATIENT, DOCTOR, ADMIN)
 * @returns {Promise<void>}
 */
async function setUserRole(uid, role) {
  try {
    await auth.setCustomUserClaims(uid, { role });
    console.log(`Set role ${role} for user ${uid}`);
    return true;
  } catch (error) {
    console.error('Error setting user role:', error);
    throw error;
  }
}

/**
 * Get user's role from custom claims
 * @param {string} uid - User ID
 * @returns {Promise<string|null>}
 */
async function getUserRole(uid) {
  try {
    const user = await auth.getUser(uid);
    return user.customClaims?.role || null;
  } catch (error) {
    console.error('Error getting user role:', error);
    return null;
  }
}

/**
 * Verify Firebase ID token
 * @param {string} idToken - Firebase ID token
 * @returns {Promise<DecodedIdToken>}
 */
async function verifyIdToken(idToken) {
  try {
    const decodedToken = await auth.verifyIdToken(idToken);
    return decodedToken;
  } catch (error) {
    console.error('Error verifying ID token:', error);
    throw new Error('Invalid or expired token');
  }
}

/**
 * Create a new Firebase user
 * @param {Object} userData - User data
 * @returns {Promise<UserRecord>}
 */
async function createUser(userData) {
  try {
    const user = await auth.createUser({
      email: userData.email,
      password: userData.password,
      displayName: userData.displayName,
      phoneNumber: userData.phoneNumber
    });

    // Set custom claims if role is provided
    if (userData.role) {
      await setUserRole(user.uid, userData.role);
    }

    return user;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

/**
 * Delete a Firebase user
 * @param {string} uid - User ID
 * @returns {Promise<void>}
 */
async function deleteUser(uid) {
  try {
    await auth.deleteUser(uid);
    console.log(`Deleted user ${uid}`);
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
}

/**
 * Firestore Helper Functions
 */

/**
 * Get a document from Firestore
 * @param {string} collection - Collection name
 * @param {string} docId - Document ID
 * @returns {Promise<DocumentSnapshot>}
 */
async function getDocument(collection, docId) {
  try {
    const doc = await db.collection(collection).doc(docId).get();
    return doc;
  } catch (error) {
    console.error('Error getting document:', error);
    throw error;
  }
}

/**
 * Add a document to Firestore
 * @param {string} collection - Collection name
 * @param {Object} data - Document data
 * @returns {Promise<DocumentReference>}
 */
async function addDocument(collection, data) {
  try {
    const docRef = await db.collection(collection).add({
      ...data,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });
    return docRef;
  } catch (error) {
    console.error('Error adding document:', error);
    throw error;
  }
}

/**
 * Update a document in Firestore
 * @param {string} collection - Collection name
 * @param {string} docId - Document ID
 * @param {Object} data - Update data
 * @returns {Promise<void>}
 */
async function updateDocument(collection, docId, data) {
  try {
    await db.collection(collection).doc(docId).update({
      ...data,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    });
  } catch (error) {
    console.error('Error updating document:', error);
    throw error;
  }
}

/**
 * Delete a document from Firestore
 * @param {string} collection - Collection name
 * @param {string} docId - Document ID
 * @returns {Promise<void>}
 */
async function deleteDocument(collection, docId) {
  try {
    await db.collection(collection).doc(docId).delete();
  } catch (error) {
    console.error('Error deleting document:', error);
    throw error;
  }
}

/**
 * Cloud Messaging Helper Functions
 */

/**
 * Send push notification
 * @param {string} registrationToken - Device registration token
 * @param {Object} message - Message object
 * @returns {Promise<string>}
 */
async function sendNotification(registrationToken, message) {
  try {
    const messagePayload = {
      token: registrationToken,
      notification: {
        title: message.title,
        body: message.body
      },
      data: message.data || {}
    };

    const response = await messaging.send(messagePayload);
    console.log('Successfully sent message:', response);
    return response;
  } catch (error) {
    console.error('Error sending message:', error);
    throw error;
  }
}

/**
 * Send multicast notification to multiple devices
 * @param {Array<string>} registrationTokens - Array of device registration tokens
 * @param {Object} message - Message object
 * @returns {Promise<BatchResponse>}
 */
async function sendMulticastNotification(registrationTokens, message) {
  try {
    const messagePayload = {
      tokens: registrationTokens,
      notification: {
        title: message.title,
        body: message.body
      },
      data: message.data || {}
    };

    const response = await messaging.sendMulticast(messagePayload);
    console.log('Successfully sent multicast message:', response);
    return response;
  } catch (error) {
    console.error('Error sending multicast message:', error);
    throw error;
  }
}

/**
 * Storage Helper Functions
 */

/**
 * Upload file to Firebase Storage
 * @param {string} filePath - Local file path
 * @param {string} destination - Storage destination path
 * @returns {Promise<string>} - Public URL of the uploaded file
 */
async function uploadFile(filePath, destination) {
  try {
    const bucket = storage.bucket();
    await bucket.upload(filePath, {
      destination: destination,
      metadata: {
        contentType: getMimeType(filePath)
      }
    });

    const file = bucket.file(destination);
    const [url] = await file.getSignedUrl({
      action: 'read',
      expires: '03-01-2500' // Far future date for permanent access
    });

    return url;
  } catch (error) {
    console.error('Error uploading file:', error);
    throw error;
  }
}

/**
 * Delete file from Firebase Storage
 * @param {string} filePath - Storage file path
 * @returns {Promise<void>}
 */
async function deleteFile(filePath) {
  try {
    const bucket = storage.bucket();
    await bucket.file(filePath).delete();
    console.log(`Deleted file: ${filePath}`);
  } catch (error) {
    console.error('Error deleting file:', error);
    throw error;
  }
}

/**
 * Helper function to determine MIME type
 */
function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mimeTypes = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.pdf': 'application/pdf',
    '.doc': 'application/msword',
    '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  };
  return mimeTypes[ext] || 'application/octet-stream';
}

module.exports = {
  admin,
  db,
  auth,
  messaging,
  storage,
  USER_ROLES,
  setUserRole,
  getUserRole,
  verifyIdToken,
  createUser,
  deleteUser,
  getDocument,
  addDocument,
  updateDocument,
  deleteDocument,
  sendNotification,
  sendMulticastNotification,
  uploadFile,
  deleteFile
};
