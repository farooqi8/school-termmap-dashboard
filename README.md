# TermMap Board - School Dashboard

A comprehensive, mobile-responsive school dashboard application featuring a calendar-based "TermMap Board" with Ramadan mode support. Built with React, Tailwind CSS, and architected for seamless Firebase migration.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/react-18.x-blue.svg)
![Tailwind](https://img.shields.io/badge/tailwind-3.x-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

### Core Functionality
- **📅 Multi-View Calendar**: Year, Month, and Week views with event visualization
- **🌙 Ramadan Mode**: Automatic timetable adjustment with visual indicators
- **⚠️ Conflict Detection**: Real-time detection and display of overlapping events
- **🔍 Smart Search**: Real-time event filtering by title, notes, and category
- **🎯 Filters**: Multi-select filters for school stages (KG, Primary, Middle, High) and event categories
- **📝 Event Management**: Full CRUD operations with notes and change history
- **📊 What's Next Widget**: Shows upcoming 5 events with smart filtering
- **🖨️ Print Support**: Professional full-year calendar print layout
- **📱 Fully Responsive**: Optimized for mobile, tablet, and desktop

### Event Categories
- 📝 **Exams** - Red
- 🎉 **Holidays** - Green
- 🎨 **Activities** - Blue
- 👥 **Meetings** - Yellow
- ⏰ **Deadlines** - Orange

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd school-termmap-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at `http://localhost:5173`

### Demo Login Credentials
```
Email: demo@school.com
Password: demo123
```

## 📁 Project Structure

```
school-termmap-dashboard/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Loading.jsx
│   │   │   └── Checkbox.jsx
│   │   ├── layout/          # Layout components
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── BottomNav.jsx
│   │   ├── calendar/        # Calendar view components
│   │   │   ├── YearView.jsx
│   │   │   ├── MonthView.jsx
│   │   │   └── WeekView.jsx (with timetable integration)
│   │   ├── events/          # Event-related components
│   │   │   ├── EventCard.jsx
│   │   │   ├── EventList.jsx
│   │   │   ├── Legend.jsx
│   │   │   └── Filters.jsx
│   │   ├── productivity/    # Productivity widgets
│   │   │   ├── WhatsNext.jsx
│   │   │   └── SearchBar.jsx
│   │   └── auth/            # Authentication components
│   │       └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── Dashboard.jsx
│   │   ├── EventDetailsPage.jsx
│   │   └── SettingsPage.jsx
│   ├── services/            # Data access layer (Firebase-ready)
│   │   ├── storageService.js      # localStorage → Firestore wrapper
│   │   ├── authService.js         # Mock auth → Firebase Auth
│   │   ├── eventService.js        # Event CRUD operations
│   │   ├── timetableService.js    # Timetable management
│   │   └── settingsService.js     # User preferences
│   ├── hooks/               # Custom React hooks
│   │   ├── useAuth.js
│   │   ├── useEvents.js
│   │   ├── useFilters.js
│   │   └── useSettings.js
│   ├── utils/               # Utility functions
│   │   ├── dateUtils.js           # Date manipulation
│   │   └── conflictUtils.js       # Conflict detection logic
│   ├── data/
│   │   └── mockData.js            # Sample events and timetables
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles + Tailwind
├── public/
├── tailwind.config.js       # Tailwind configuration with custom colors
├── postcss.config.js
├── vite.config.js
├── package.json
└── README.md
```

## 🎨 Design System

### Color Palette

The application uses a consistent color scheme defined in `tailwind.config.js`:

```javascript
colors: {
  primary: '#1e40af',      // School blue
  ramadan: '#d97706',      // Gold accent
  exam: '#dc2626',         // Red
  holiday: '#16a34a',      // Green
  activity: '#2563eb',     // Blue
  meeting: '#eab308',      // Yellow
  deadline: '#ea580c'      // Orange
}
```

### Responsive Breakpoints
- **Mobile**: < 640px (stacked layout, bottom navigation)
- **Tablet**: 640px - 1024px (compact sidebar)
- **Desktop**: > 1024px (full sidebar + main content)

## 🔥 Firebase Migration Guide

The application is architected for seamless Firebase migration. All data access is abstracted through service layers.

### Current Architecture (localStorage)
All services use `storageService.js` which wraps localStorage operations.

### Migration Steps

#### 1. Install Firebase
```bash
npm install firebase
```

#### 2. Initialize Firebase
Create `src/firebase/config.js`:

```javascript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```

#### 3. Update Services

**authService.js** (Replace localStorage with Firebase Auth):
```javascript
import { auth } from '../firebase/config';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged 
} from 'firebase/auth';

// Replace login()
async login(email, password) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return { success: true, user: userCredential.user };
}

// Replace register()
async register({ email, password, name }) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  // Update user profile with displayName
  return { success: true, user: userCredential.user };
}

// Replace logout()
async logout() {
  await signOut(auth);
  return true;
}
```

**eventService.js** (Replace localStorage with Firestore):
```javascript
import { db } from '../firebase/config';
import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  orderBy 
} from 'firebase/firestore';

const eventsCollection = collection(db, 'events');

// Replace getEvents()
async getEvents() {
  const snapshot = await getDocs(eventsCollection);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Replace createEvent()
async createEvent(eventData) {
  const docRef = await addDoc(eventsCollection, {
    ...eventData,
    lastUpdated: Date.now(),
    changeLog: [{ timestamp: Date.now(), note: 'Event created', changedBy: 'user' }]
  });
  return { success: true, event: { id: docRef.id, ...eventData } };
}

// Replace updateEvent()
async updateEvent(id, updates, changeNote) {
  const eventRef = doc(db, 'events', id);
  const eventDoc = await getDoc(eventRef);
  const existingData = eventDoc.data();
  
  await updateDoc(eventRef, {
    ...updates,
    lastUpdated: Date.now(),
    changeLog: [
      ...existingData.changeLog,
      { timestamp: Date.now(), note: changeNote, changedBy: 'user' }
    ]
  });
  
  return { success: true };
}

// Replace deleteEvent()
async deleteEvent(id) {
  await deleteDoc(doc(db, 'events', id));
  return { success: true };
}
```

**timetableService.js** & **settingsService.js**: Follow similar pattern with Firestore.

#### 4. Update storageService.js
Replace the entire service to use Firestore instead of localStorage, maintaining the same interface.

#### 5. Testing Migration
1. Deploy Firebase configuration
2. Migrate existing localStorage data to Firestore (write migration script)
3. Test all CRUD operations
4. Test authentication flow
5. Verify real-time updates work correctly

### What Stays the Same
✅ All React components  
✅ All UI/UX flows  
✅ Service function signatures  
✅ Data models (Event, Timetable structures)  
✅ Hooks and utilities  

### What Changes
🔄 Service implementations (auth, storage operations)  
🔄 Data persistence layer  
🔄 Real-time sync capabilities (bonus feature with Firestore)  

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Build
npm run build        # Build for production

# Preview
npm run preview      # Preview production build

# Lint
npm run lint         # Run ESLint
```

## 📊 Data Models

### Event
```javascript
{
  id: string,
  title: string,
  date: "YYYY-MM-DD",
  startTime: "HH:MM",
  endTime: "HH:MM",
  category: "exam" | "holiday" | "activity" | "meeting" | "deadline",
  stage: "kg" | "primary" | "middle" | "high",
  notes: string,
  lastUpdated: timestamp,
  changeLog: [
    {
      timestamp: number,
      note: string,
      changedBy: string
    }
  ],
  conflicts: [] // Added by conflict detection
}
```

### Timetable
```javascript
{
  normal: {
    monday: [
      { start: "07:30", end: "08:15", label: "Period 1", type: "lesson" },
      { start: "08:15", end: "09:00", label: "Period 2", type: "lesson" },
      // ... more periods
    ],
    // ... other weekdays
  },
  ramadan: {
    monday: [
      { start: "08:00", end: "08:40", label: "Period 1", type: "lesson" },
      // ... adjusted schedule
    ],
    // ... other weekdays
  }
}
```

## 🎯 Key Features in Detail

### Ramadan Mode
- Toggle in Settings switches between normal and Ramadan timetables
- Visual indicators (🌙 icon) throughout the UI
- Adjusted schedule with shorter periods and earlier end times
- Theme accent changes to gold/amber

### Conflict Detection
- Automatic detection of overlapping events (same date + time)
- Visual warning icons (⚠️) on conflicting events
- Detailed conflict information on event details page
- Highlights conflicts in all calendar views

### Week View with Timetable
- Displays timetable blocks as visual timeline
- Shows periods, breaks, and end times
- Overlays events on timetable
- Color-coded segments for different event categories
- Mobile: stacked days for better readability
- Desktop: side-by-side week grid

### Print Functionality
- Optimized print stylesheet
- Year overview with all months
- Event legend included
- Key events list grouped by month
- Page breaks between sections
- Clean, professional layout

## 🔐 Security Notes

**Current Implementation (Development Only):**
- Plain text password storage in localStorage
- No encryption
- Mock authentication

**For Production (Firebase):**
- Use Firebase Authentication
- Never store passwords in plain text
- Implement proper security rules
- Enable HTTPS
- Add email verification
- Implement password reset flow

## 🤝 Contributing

This is a demo project. For production use:
1. Implement Firebase backend
2. Add proper authentication
3. Implement security rules
4. Add data validation
5. Enable proper error handling
6. Add analytics
7. Implement proper state management (if needed)

## 📝 License

MIT License - feel free to use this project for educational or commercial purposes.

## 🎓 Academic Year

Current academic year: **2025-2026**

## 📞 Support

For issues or questions:
- Check the Firebase migration guide above
- Review service layer comments marked with `// TODO: Firebase`
- All services include migration notes

## 🚀 Future Enhancements

Potential features for future versions:
- [ ] Real-time collaboration with Firestore
- [ ] Push notifications for upcoming events
- [ ] Export calendar to ICS format
- [ ] Email reminders
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Event attachments
- [ ] Recurring events
- [ ] Parent portal integration
- [ ] Attendance tracking
- [ ] Grade management integration

---

**Built with ❤️ for educational institutions**

*Note: This application uses mock data and localStorage for demonstration. Migrate to Firebase for production use.*
