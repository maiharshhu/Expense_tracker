/**
 * Firebase Authentication Module
 * Handles all Firebase authentication operations
 */

// Import Firebase config loader
import { getFirebaseConfig, validateFirebaseConfig } from './config.js';

// Get Firebase configuration from environment variables
const firebaseConfig = getFirebaseConfig();

// Validate configuration
if (!validateFirebaseConfig(firebaseConfig)) {
    console.error('Firebase configuration is invalid. Please check your environment variables.');
}

// Initialize Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, setPersistence, browserLocalPersistence } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Set persistence to local
setPersistence(auth, browserLocalPersistence).catch(error => {
    console.log("Persistence error:", error);
});

/**
 * Sign up user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @param {string} fullName - User full name
 * @returns {Promise} - Promise that resolves with user data
 */
export async function signUpUser(email, password, fullName) {
    try {
        // Create user account
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Update user profile with full name
        await updateProfile(user, { displayName: fullName });

        // Store user data in Firestore
        await addDoc(collection(db, "users"), {
            uid: user.uid,
            email: user.email,
            displayName: fullName,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });

        return {
            success: true,
            user: {
                uid: user.uid,
                email: user.email,
                displayName: fullName
            },
            message: "Account created successfully!"
        };
    } catch (error) {
        return {
            success: false,
            message: getErrorMessage(error.code),
            code: error.code
        };
    }
}

/**
 * Sign in user with email and password
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise} - Promise that resolves with user data
 */
export async function signInUser(email, password) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        return {
            success: true,
            user: {
                uid: user.uid,
                email: user.email,
                displayName: user.displayName
            },
            message: "Logged in successfully!"
        };
    } catch (error) {
        return {
            success: false,
            message: getErrorMessage(error.code),
            code: error.code
        };
    }
}

/**
 * Sign out current user
 * @returns {Promise} - Promise that resolves when user is signed out
 */
export async function signOutUser() {
    try {
        await signOut(auth);
        return {
            success: true,
            message: "Logged out successfully!"
        };
    } catch (error) {
        return {
            success: false,
            message: "Error signing out: " + error.message
        };
    }
}

/**
 * Get current authenticated user
 * @returns {Object} - Current user object or null
 */
export function getCurrentUser() {
    return auth.currentUser;
}

/**
 * Check if user is authenticated
 * @returns {boolean} - True if user is authenticated
 */
export function isUserAuthenticated() {
    return auth.currentUser !== null;
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email
 */
export function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} - Object with isValid and message properties
 */
export function validatePassword(password) {
    if (password.length < 8) {
        return { isValid: false, message: 'Password must be at least 8 characters long' };
    }

    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);

    if (!hasUpperCase || !hasLowerCase || !hasNumbers) {
        return {
            isValid: false,
            message: 'Password must contain uppercase, lowercase, and numbers'
        };
    }

    return { isValid: true, message: 'Password is strong' };
}

/**
 * Map Firebase error codes to user-friendly messages
 * @param {string} errorCode - Firebase error code
 * @returns {string} - User-friendly error message
 */
function getErrorMessage(errorCode) {
    const errorMessages = {
        "auth/email-already-in-use": "This email is already registered. Please log in or use a different email.",
        "auth/invalid-email": "Invalid email address. Please check and try again.",
        "auth/weak-password": "Password is too weak. It must be at least 6 characters long.",
        "auth/user-not-found": "No account found with this email. Please sign up first.",
        "auth/wrong-password": "Incorrect password. Please try again.",
        "auth/user-disabled": "This account has been disabled.",
        "auth/too-many-requests": "Too many login attempts. Please try again later.",
        "auth/operation-not-allowed": "Login with email and password is disabled.",
        "auth/invalid-credential": "Invalid email or password. Please try again.",
        "auth/missing-email": "Email is required.",
        "auth/missing-password": "Password is required."
    };

    return errorMessages[errorCode] || "An error occurred. Please try again.";
}

/**
 * Listen to authentication state changes
 * @param {Function} callback - Callback function that receives the user object
 */
export function onAuthStateChanged(callback) {
    return auth.onAuthStateChanged(callback);
}
