# 🏛️ Sri Saibaba Temple Management Website

A complete Temple Management System built with **HTML, CSS, JavaScript** and powered by **Firebase** (Authentication + Firestore).

---

## ✨ Features

### 🌐 Public Website (index.html)
- Beautiful homepage with temple info, timings, poojas & events
- Donation section, announcements, gallery & contact form
- Fully responsive design with saffron/gold/maroon theme

### 🔐 Authentication
- Devotee Registration (Email + Mobile + Password)
- Secure Login with role-based redirect (Admin / Devotee)
- Firebase Authentication powered

### 👤 Devotee Portal (devotee-dashboard.html)
- Book poojas & sevas online
- View all personal bookings with status
- My Donations history
- Upcoming temple events
- Edit profile

### ⚙️ Admin Dashboard (admin-dashboard.html)
- Live stats: bookings, devotees, donations, pending approvals
- Approve / Reject pooja bookings
- Post & manage announcements
- View all devotees & donations

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Auth | Firebase Authentication (Email/Password) |
| Database | Firebase Firestore |
| Fonts | Google Fonts (Cinzel, Crimson Pro) |
| Hosting | Firebase Hosting / localhost |

---

## ⚙️ Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/sri-saibaba-temple.git
cd sri-saibaba-temple
```

### 2. Configure Firebase
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Authentication → Email/Password**
4. Create **Firestore Database** (Test mode)
5. Go to **Project Settings → Your apps → Web** and copy the config
6. Open `js/firebase-config.js` and replace the placeholder values:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 3. Run Locally
```bash
# Using Python
python -m http.server 5500

# Then open in browser
http://localhost:5500
```

---

## 🗂️ Project Structure

```
temple/
├── index.html              # Public homepage
├── login.html              # Login page
├── signup.html             # Devotee registration (2-step)
├── devotee-dashboard.html  # Devotee portal
├── admin-dashboard.html    # Admin panel
└── js/
    ├── firebase-config.js  # ⚠️ Add your Firebase config here
    └── app.js              # Auth & Firestore helpers
```

---

## 🔐 Admin Access

1. Register a normal account through `/signup.html`
2. Go to **Firestore Console → users collection**
3. Find your user document
4. Change `role: "devotee"` → `role: "admin"`

---

## 📦 Firestore Collections

| Collection | Purpose |
|-----------|---------|
| `users` | Devotee profiles & roles |
| `bookings` | Pooja/seva bookings |
| `donations` | Donation records |
| `announcements` | Temple announcements |

---

## 🙏 Credits

Built with devotion for **Sri Saibaba Temple** management.

> *"Shraddha Aur Saburi" — Faith and Patience* 🙏
