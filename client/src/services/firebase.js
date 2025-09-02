import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBdxtJfNFqwfp18tPbuWlA5yANFxJJuRx8",
  authDomain: "mailbuddy-410f6.firebaseapp.com",
  projectId: "mailbuddy-410f6",
  storageBucket: "mailbuddy-410f6.firebasestorage.app",
  messagingSenderId: "166975662447",
  appId: "1:166975662447:web:5e135c75f75b9b34fbe09a",
  measurementId: "G-T8GH1EEXGR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Analytics (optional - only in browser environment)
//let analytics = null;
//if (typeof window !== 'undefined') {
//  try {
//    analytics = getAnalytics(app);
//  } catch (error) {
//    console.log('Analytics not available:', error);
//  }
//}

//export { analytics };
//export default app; 