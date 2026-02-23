# 🌱 FeedForward

> **Fighting food insecurity, one donation at a time.**

A high-end full-stack web app connecting food donors with NGOs and volunteers, built with Next.js, Firebase, Tailwind CSS, and Framer Motion.

---

## 🏗️ Project Architecture

```
feedforward/
├── firebaseConfig.js          # Firebase initialization (Auth + Firestore)
├── services/
│   └── db.js                  # All Firestore calls (users, announcements, certificates)
├── context/
│   └── AuthContext.js         # Global auth state + role management
├── components/
│   ├── Navbar.js              # Top navigation bar
│   ├── Button.js              # Reusable motion button
│   ├── GlassCard.js           # Glassmorphism card container
│   ├── AnnouncementCard.js    # Food announcement card with layoutId animation
│   ├── VolunteerList.js       # List of registered volunteers
│   └── Certificate.js        # SVG certificate generator + download
├── layouts/
│   └── MainLayout.js          # Navbar + Footer + page transition wrapper
├── pages/
│   ├── _app.js                # App root with AuthProvider + AnimatePresence
│   ├── login.js               # Auth page (Google + Email, role selection)
│   ├── donor-dashboard.js     # Donor: create announcements, view history
│   ├── ngo-dashboard.js       # NGO: live feed, volunteer directory, certificates
│   └── volunteer-list.js      # Public volunteer directory page
└── styles/
    └── globals.css            # Tailwind base + custom scrollbar
```

---

## 🗃️ Firestore Schema

```
users/{uid}
  ├── name: string
  ├── email: string
  ├── role: "donor" | "ngo" | "volunteer"
  ├── photoURL: string (optional)
  └── createdAt: Timestamp

announcements/{id}
  ├── foodType: string
  ├── quantity: string
  ├── location: string
  ├── notes: string
  ├── status: "open" | "accepted" | "completed"
  ├── donorId: string (UID)
  ├── donorName: string
  ├── ngoId: string (UID, set on accept)
  ├── assignedVolunteer: string (UID, optional)
  ├── createdAt: Timestamp
  └── updatedAt: Timestamp

certificates/{id}
  ├── issuedTo: string (donor UID)
  ├── ngoId: string
  ├── announcementId: string
  ├── donorName: string
  ├── foodType: string
  ├── quantity: string
  └── date: Timestamp
```

---

## 🚀 Setup & Installation

### 1. Clone & Install
```bash
git clone <your-repo>
cd feedforward
npm install
```

### 2. Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Authentication** → Sign-in methods → Enable **Google** and **Email/Password**
4. Create a **Firestore Database** in production mode
5. Go to Project Settings → Your Apps → Add Web App → copy config

### 3. Environment Variables
```bash
cp .env.local.example .env.local
# Fill in your Firebase credentials
```

### 4. Firestore Security Rules
Go to Firestore → Rules and paste:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == uid;
    }
    match /announcements/{id} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth != null;
    }
    match /certificates/{id} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
    }
  }
}
```

### 5. Run Development Server
```bash
npm run dev
# Open http://localhost:3000
```

---

## ✨ Feature Highlights

| Feature | Details |
|---|---|
| **Glassmorphism UI** | `backdrop-blur-md`, semi-transparent borders throughout |
| **Page Transitions** | Framer Motion fade+slide on every route change |
| **layoutId Animations** | Announcements smoothly animate between columns |
| **Role-Based Auth** | Donor / NGO / Volunteer with Firebase Auth |
| **Real-time Feed** | Firestore `onSnapshot` for live announcement updates |
| **Certificate Generator** | SVG-based, downloadable digital certificate |
| **Success Animation** | Celebration motion graphic on form submission |
| **Color Palette** | Sustainability Green (#10b981) + Soft Blue (#38bdf8) |

---

## 🎨 Design System

- **Primary Color**: `emerald-500` (#10b981) — Sustainability Green
- **Secondary Color**: `sky-400` (#38bdf8) — Soft Blue  
- **Background**: Dark slate gradient with ambient glow orbs
- **Cards**: `backdrop-blur-md bg-white/10 border border-white/20`
- **Typography**: System sans-serif with weight contrast
- **Motion**: Spring physics for interactive elements, ease-out for page loads
