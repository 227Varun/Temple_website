// ============================================================
//  FIREBASE CONFIGURATION – Sri Saibaba Temple
// ============================================================
//  HOW TO FILL THIS:
//  1. Go to https://console.firebase.google.com
//  2. Create / open your project
//  3. Click ⚙️ (Project Settings) → "Your apps" → Web (</>)
//  4. Register the app and copy the firebaseConfig object below
//  5. Replace EVERY "YOUR_..." placeholder with real values
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyC2dGm1fPYlxhWFFDUOHsiHDUSX63v-5uU",
  authDomain: "tempel-031.firebaseapp.com",
  projectId: "tempel-031",
  storageBucket: "tempel-031.firebasestorage.app",
  messagingSenderId: "354095684138",
  appId: "1:354095684138:web:583b54270c166c0d3b4153",
  measurementId: "G-WRLDQJ95DH"
};

// ── Initialize Firebase ──────────────────────────────────────
firebase.initializeApp(firebaseConfig);

// ── Shared service instances (used by app.js and all pages) ─
const auth = firebase.auth();
const db   = firebase.firestore();

// ── Persistence: keep user logged in across browser sessions ─
auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);

// ============================================================
//  FIRST-TIME ADMIN SETUP
//  After deployment, sign up normally with admin@yourtemple.com
//  Then in Firestore Console → users → find that document →
//  change  role: "devotee"  →  role: "admin"
//  That account will then have admin access.
// ============================================================
