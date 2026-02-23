/**
 * Firebase Configuration Loader
 * Loads Firebase config from environment variables
 * For Vite: Uses import.meta.env (VITE_* variables)
 * For production/Vercel: Uses window.__FIREBASE_CONFIG__ or fetch from server
 */

// Get Firebase config from environment variables
export function getFirebaseConfig() {
    // Try Vite environment variables first
    if (import.meta.env) {
        const viteConfig = {
            apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
            authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
            projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
            storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
            messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
            appId: import.meta.env.VITE_FIREBASE_APP_ID
        };

        // Check if all values are present
        if (Object.values(viteConfig).every(val => val)) {
            return viteConfig;
        }
    }

    // Try window global config (for production)
    if (typeof window !== 'undefined' && window.__FIREBASE_CONFIG__) {
        return window.__FIREBASE_CONFIG__;
    }

    // Fallback to direct values (for development without bundler)
    return {
        apiKey: "AIzaSyDPvnr0OtMTM4bUIxHdlLSnjvG0GiExJss",
        authDomain: "expense-tracker-cf83d.firebaseapp.com",
        projectId: "expense-tracker-cf83d",
        storageBucket: "expense-tracker-cf83d.firebasestorage.app",
        messagingSenderId: "234830502003",
        appId: "1:234830502003:web:f6bf6249ae2e62de1bf206"
    };
}

// Validate that all required Firebase config values are present
export function validateFirebaseConfig(config) {
    const requiredFields = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'messagingSenderId', 'appId'];
    const missingFields = requiredFields.filter(field => !config[field]);

    if (missingFields.length > 0) {
        console.error('Missing Firebase configuration fields:', missingFields);
        console.error('Make sure to set environment variables with VITE_ prefix');
        return false;
    }

    return true;
}
