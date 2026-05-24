// ============================================================
//  app.js – Firebase Auth & Firestore helpers
//  Sri Saibaba Temple Management System
// ============================================================

// ── AUTH MODULE ─────────────────────────────────────────────
const Auth = {

  // Get the currently signed-in Firebase user (sync)
  getCurrentUser: () => auth.currentUser,

  // ── Login ────────────────────────────────────────────────
  login: async (email, password) => {
    try {
      const cred = await auth.signInWithEmailAndPassword(email, password);
      const uid  = cred.user.uid;

      // Fetch role from Firestore
      const snap = await db.collection('users').doc(uid).get();
      if (!snap.exists) {
        await auth.signOut();
        return { success: false, message: 'Account profile not found. Please contact the temple admin.' };
      }

      const role = snap.data().role || 'devotee';
      return { success: true, role };

    } catch (err) {
      return { success: false, message: Auth._msg(err.code) };
    }
  },

  // ── Signup ───────────────────────────────────────────────
  signup: async (userData) => {
    try {
      // Create Firebase Auth account
      const cred = await auth.createUserWithEmailAndPassword(userData.email, userData.password);
      const uid  = cred.user.uid;

      // Set display name
      await cred.user.updateProfile({
        displayName: `${userData.firstName} ${userData.lastName}`
      });

      // Store extra profile in Firestore
      await db.collection('users').doc(uid).set({
        firstName : userData.firstName,
        lastName  : userData.lastName,
        email     : userData.email,
        phone     : userData.phone  || '',
        city      : userData.city   || '',
        role      : 'devotee',
        createdAt : firebase.firestore.FieldValue.serverTimestamp()
      });

      return { success: true };

    } catch (err) {
      return { success: false, message: Auth._msg(err.code) };
    }
  },

  // ── Logout ───────────────────────────────────────────────
  logout: async () => {
    await auth.signOut();
    window.location.href = 'index.html';
  },

  // ── Route Guard (call at top of protected pages) ─────────
  // Returns Promise<{ user, userData }> or redirects
  requireAuth: (requiredRole = 'devotee') => {
    return new Promise((resolve) => {
      const unsub = auth.onAuthStateChanged(async (user) => {
        unsub(); // only fires once

        if (!user) {
          window.location.href = 'login.html';
          return;
        }

        // Fetch Firestore profile
        const snap     = await db.collection('users').doc(user.uid).get();
        const userData = snap.exists ? snap.data() : {};
        const role     = userData.role || 'devotee';

        if (requiredRole === 'admin' && role !== 'admin') {
          window.location.href = 'devotee-dashboard.html';
          return;
        }
        if (requiredRole === 'devotee' && role === 'admin') {
          window.location.href = 'admin-dashboard.html';
          return;
        }

        resolve({ user, userData });
      });
    });
  },

  // ── Friendly error messages ──────────────────────────────
  _msg: (code) => {
    const map = {
      'auth/user-not-found'       : 'No account found with this email. Please register first.',
      'auth/wrong-password'       : 'Incorrect password. Please try again.',
      'auth/invalid-credential'   : 'Invalid email or password. Please check and try again.',
      'auth/invalid-email'        : 'Please enter a valid email address.',
      'auth/email-already-in-use' : 'This email is already registered. Please sign in instead.',
      'auth/weak-password'        : 'Password must be at least 6 characters long.',
      'auth/too-many-requests'    : 'Too many failed attempts. Please wait a moment and try again.',
      'auth/network-request-failed': 'Network error. Please check your internet connection.',
      'auth/missing-password'     : 'Please enter your password.',
    };
    return map[code] || 'An unexpected error occurred. Please try again.';
  }
};

// ── BOOKING SYSTEM ───────────────────────────────────────────
const BookingSystem = {

  // Fetch all bookings for the signed-in devotee
  getBookings: async () => {
    const user = auth.currentUser;
    if (!user) return [];
    try {
      const snap = await db.collection('bookings')
        .where('userId', '==', user.uid)
        .get();

      const docs = snap.docs.map(d => ({ firestoreId: d.id, ...d.data() }));
      // Sort by createdAt descending client-side (avoids needing composite index)
      docs.sort((a, b) => {
        const ta = a.createdAt ? a.createdAt.toMillis() : 0;
        const tb = b.createdAt ? b.createdAt.toMillis() : 0;
        return tb - ta;
      });
      return docs;
    } catch (err) {
      console.error('getBookings error:', err);
      return [];
    }
  },

  // Add a new booking for the signed-in devotee
  addBooking: async (bookingData) => {
    const user = auth.currentUser;
    if (!user) return null;
    try {
      const snap     = await db.collection('users').doc(user.uid).get();
      const userData = snap.exists ? snap.data() : {};

      const booking = {
        userId    : user.uid,
        userName  : `${userData.firstName || ''} ${userData.lastName || ''}`.trim(),
        userEmail : user.email,
        userPhone : userData.phone || '',
        status    : 'Pending',
        createdAt : firebase.firestore.FieldValue.serverTimestamp(),
        ...bookingData
      };

      const ref = await db.collection('bookings').add(booking);
      return { firestoreId: ref.id, ...booking };
    } catch (err) {
      console.error('addBooking error:', err);
      return null;
    }
  }
};
