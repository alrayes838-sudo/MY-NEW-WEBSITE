// 1) Create a Firebase project at https://console.firebase.google.com/
// 2) Add a Web App and copy its configuration below.
// 3) Replace every placeholder with the values from Firebase.
// Never publish service-account/private server keys in this file.
export const firebaseConfig = {
  apiKey: "AIzaSyDIOUGtvDEFQRYRxwyJdkNk2mg-V2lHVUw",
  authDomain: "ar-alrayes.firebaseapp.com",
  projectId: "ar-alrayes",
  storageBucket: "ar-alrayes.firebasestorage.app",
  messagingSenderId: "364593116197",
  appId: "1:364593116197:web:373c1851872c1d3caabbcc",
  measurementId: "G-9ZN14KNFJ4"
};
// Create your admin user in Firebase Authentication (Email/Password).
// Then copy that user's UID from Authentication > Users and paste it below.
// Only this UID can manage products and shop settings.
export const ADMIN_UID = "Syy5SJQ4BeP8RKPx7NU7ssUX2DK2";

// Your WhatsApp number in international format, digits only (example Sri Lanka: 94771234567).
// You can change this later from the Admin > Shop details page.
export const DEFAULT_WHATSAPP = "94743591001";