/**
 * Firebase Client SDK Configuration
 * 
 * This file initializes Firebase Client SDK for frontend operations including:
 * - Authentication (sign in, sign up, sign out)
 * - Firestore database operations
 * - Real-time data listeners
 * - Firebase Cloud Messaging for push notifications
 * 
 * Setup Instructions:
 * 1. Create a Firebase project at https://console.firebase.google.com/
 * 2. Navigate to Project Settings > General > Your Apps
 * 3. Add a Web App to get your configuration
 * 4. Copy the configuration to your .env.local file
 * 
 * Required Environment Variables:
 * - VITE_FIREBASE_API_KEY
 * - VITE_FIREBASE_AUTH_DOMAIN
 * - VITE_FIREBASE_PROJECT_ID
 * - VITE_FIREBASE_STORAGE_BUCKET
 * - VITE_FIREBASE_MESSAGING_SENDER_ID
 * - VITE_FIREBASE_APP_ID
 * - VITE_FIREBASE_MEASUREMENT_ID (optional)
 */

import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  EmailAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  onSnapshot, 
  orderBy, 
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

// Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
let app, auth, db, messaging;

try {
  // Validate required config
  const requiredFields = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'];
  const missingFields = requiredFields.filter(field => !firebaseConfig[field]);

  if (missingFields.length > 0) {
    throw new Error(`Missing required Firebase configuration: ${missingFields.join(', ')}`);
  }

  // Initialize Firebase app
  app = initializeApp(firebaseConfig);

  // Initialize Firebase services
  auth = getAuth(app);
  db = getFirestore(app);

  // Initialize Cloud Messaging (only in supported browsers)
  try {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      messaging = getMessaging(app);
    }
  } catch (error) {
    console.warn('Firebase Messaging not supported in this environment:', error.message);
  }

  console.log('Firebase initialized successfully');
} catch (error) {
  console.error('Error initializing Firebase:', error);
  // In development, you might want to show an error message to the user
  if (import.meta.env.DEV) {
    console.error('Please check your .env.local file and ensure all Firebase config values are set');
  }
}

/**
 * User Roles
 */
export const USER_ROLES = {
  PATIENT: 'PATIENT',
  DOCTOR: 'DOCTOR',
  ADMIN: 'ADMIN'
};

/**
 * Authentication Functions
 */

/**
 * Sign in with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<UserCredential>}
 */
export const signInWithEmail = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    // Force token refresh to get latest custom claims
    await userCredential.user.getIdToken(true);
    return userCredential;
  } catch (error) {
    console.error('Error signing in with email:', error);
    throw error;
  }
};

/**
 * Sign up with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @param {string} displayName - User display name
 * @returns {Promise<UserCredential>}
 */
export const signUpWithEmail = async (email, password, displayName) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    // Update user profile with display name
    if (displayName) {
      await updateProfile(userCredential.user, { displayName });
    }

    return userCredential;
  } catch (error) {
    console.error('Error signing up with email:', error);
    throw error;
  }
};

/**
 * Sign in with Google
 * @returns {Promise<UserCredential>}
 */
export const signInWithGoogle = async () => {
  try {
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    await userCredential.user.getIdToken(true);
    return userCredential;
  } catch (error) {
    console.error('Error signing in with Google:', error);
    throw error;
  }
};

/**
 * Sign out current user
 * @returns {Promise<void>}
 */
export const signOutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Error signing out:', error);
    throw error;
  }
};

/**
 * Listen to auth state changes
 * @param {Function} callback - Callback function (user) => void
 * @returns {Function} - Unsubscribe function
 */
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      // Get ID token with claims
      const tokenResult = await user.getIdTokenResult(true);
      user.role = tokenResult.claims.role;
    }
    callback(user);
  });
};

/**
 * Get current authenticated user
 * @returns {User|null}
 */
export const getCurrentUser = () => {
  return auth.currentUser;
};

/**
 * Check if user has specific role
 * @param {string} role - Role to check
 * @returns {Promise<boolean>}
 */
export const hasRole = async (role) => {
  const user = getCurrentUser();
  if (!user) return false;
  
  try {
    const tokenResult = await user.getIdTokenResult(true);
    return tokenResult.claims.role === role;
  } catch (error) {
    console.error('Error checking user role:', error);
    return false;
  }
};

/**
 * Firestore Helper Functions
 */

/**
 * Get a single document
 * @param {string} collectionName - Collection name
 * @param {string} docId - Document ID
 * @returns {Promise<DocumentSnapshot>}
 */
export const getDocument = async (collectionName, docId) => {
  try {
    const docRef = doc(db, collectionName, docId);
    const docSnap = await getDoc(docRef);
    return docSnap;
  } catch (error) {
    console.error('Error getting document:', error);
    throw error;
  }
};

/**
 * Get all documents from a collection
 * @param {string} collectionName - Collection name
 * @returns {Promise<QuerySnapshot>}
 */
export const getCollection = async (collectionName) => {
  try {
    const collectionRef = collection(db, collectionName);
    const querySnapshot = await getDocs(collectionRef);
    return querySnapshot;
  } catch (error) {
    console.error('Error getting collection:', error);
    throw error;
  }
};

/**
 * Query documents with conditions
 * @param {string} collectionName - Collection name
 * @param {Array} conditions - Array of where conditions [field, operator, value]
 * @param {string} orderByField - Field to order by (optional)
 * @returns {Promise<QuerySnapshot>}
 */
export const queryCollection = async (collectionName, conditions = [], orderByField = null) => {
  try {
    let q = collection(db, collectionName);
    
    // Apply where conditions
    conditions.forEach(([field, operator, value]) => {
      q = query(q, where(field, operator, value));
    });

    // Apply ordering if specified
    if (orderByField) {
      q = query(q, orderBy(orderByField));
    }

    const querySnapshot = await getDocs(q);
    return querySnapshot;
  } catch (error) {
    console.error('Error querying collection:', error);
    throw error;
  }
};

/**
 * Add a new document
 * @param {string} collectionName - Collection name
 * @param {Object} data - Document data
 * @returns {Promise<DocumentReference>}
 */
export const addDocument = async (collectionName, data) => {
  try {
    const collectionRef = collection(db, collectionName);
    const docRef = await addDoc(collectionRef, {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef;
  } catch (error) {
    console.error('Error adding document:', error);
    throw error;
  }
};

/**
 * Update a document
 * @param {string} collectionName - Collection name
 * @param {string} docId - Document ID
 * @param {Object} data - Update data
 * @returns {Promise<void>}
 */
export const updateDocument = async (collectionName, docId, data) => {
  try {
    const docRef = doc(db, collectionName, docId);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp()
    });
  } catch (error) {
    console.error('Error updating document:', error);
    throw error;
  }
};

/**
 * Delete a document
 * @param {string} collectionName - Collection name
 * @param {string} docId - Document ID
 * @returns {Promise<void>}
 */
export const deleteDocument = async (collectionName, docId) => {
  try {
    const docRef = doc(db, collectionName, docId);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting document:', error);
    throw error;
  }
};

/**
 * Listen to real-time document changes
 * @param {string} collectionName - Collection name
 * @param {string} docId - Document ID
 * @param {Function} callback - Callback function (docSnapshot) => void
 * @returns {Function} - Unsubscribe function
 */
export const onDocumentChange = (collectionName, docId, callback) => {
  const docRef = doc(db, collectionName, docId);
  return onSnapshot(docRef, callback);
};

/**
 * Listen to real-time collection changes
 * @param {string} collectionName - Collection name
 * @param {Array} conditions - Array of where conditions
 * @param {Function} callback - Callback function (querySnapshot) => void
 * @returns {Function} - Unsubscribe function
 */
export const onCollectionChange = (collectionName, conditions = [], callback) => {
  let q = collection(db, collectionName);
  
  conditions.forEach(([field, operator, value]) => {
    q = query(q, where(field, operator, value));
  });

  return onSnapshot(q, callback);
};

/**
 * Cloud Messaging Functions
 */

/**
 * Request notification permissions and get FCM token
 * @param {string} vapidKey - VAPID key from Firebase Console
 * @returns {Promise<string>} - FCM token
 */
export const getFCMToken = async (vapidKey) => {
  try {
    if (!messaging) {
      throw new Error('Firebase Messaging not supported');
    }

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      throw new Error('Notification permission denied');
    }

    const token = await getToken(messaging, { vapidKey });
    return token;
  } catch (error) {
    console.error('Error getting FCM token:', error);
    throw error;
  }
};

/**
 * Listen to foreground messages
 * @param {Function} callback - Callback function (payload) => void
 */
export const onForegroundMessage = (callback) => {
  if (!messaging) {
    console.warn('Firebase Messaging not supported');
    return () => {};
  }

  return onMessage(messaging, callback);
};

/**
 * Utility Functions
 */

/**
 * Convert Firestore timestamp to JavaScript Date
 * @param {Timestamp} timestamp - Firestore timestamp
 * @returns {Date|null}
 */
export const timestampToDate = (timestamp) => {
  if (!timestamp) return null;
  if (timestamp instanceof Date) return timestamp;
  if (timestamp?.toDate) return timestamp.toDate();
  return null;
};

/**
 * Format date for display
 * @param {Date|string|Timestamp} date - Date to format
 * @param {string} format - Format string (default: 'MM/DD/YYYY')
 * @returns {string}
 */
export const formatDate = (date, format = 'MM/DD/YYYY') => {
  const d = timestampToDate(date) || new Date();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const year = d.getFullYear();
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');

  return format
    .replace('MM', month)
    .replace('DD', day)
    .replace('YYYY', year)
    .replace('HH', hours)
    .replace('mm', minutes);
};

/**
 * Convert query snapshot to array of documents with IDs
 * @param {QuerySnapshot} querySnapshot - Firestore query snapshot
 * @returns {Array<Object>}
 */
export const snapshotToArray = (querySnapshot) => {
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

// Export Firebase instances for advanced usage
export { app, auth, db, messaging };
