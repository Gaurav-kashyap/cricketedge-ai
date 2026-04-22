# CrickEdge AI

Full-stack Cricket Academy Management Platform with web, mobile, and backend services.

## Tech Stack

- Web: React + TypeScript + Tailwind CSS + Vite
- Mobile: React Native + Expo + TypeScript
- Backend: Node.js + Express
- Data/Auth/Storage: Firebase (Firestore, Auth, Storage)

## Monorepo Structure

```
crickedge-ai/
  web/       # React admin/player/parent dashboard
  mobile/    # Expo mobile app
  backend/   # Express API + Firebase Admin
```

## 1) Firebase Setup

1. Create a Firebase project.
2. Enable:
   - Authentication (Email/Password)
   - Firestore Database
   - Storage
3. Create a Web app and copy config keys.
4. Create a Service Account key for backend and download JSON.

## 2) Environment Variables

### Web (`web/.env`)

```bash
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_API_BASE_URL=http://localhost:4000/api
```

### Backend (`backend/.env`)

```bash
PORT=4000
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=service_account_email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

### Mobile (`mobile/.env`)

```bash
EXPO_PUBLIC_FIREBASE_API_KEY=your_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id
EXPO_PUBLIC_API_BASE_URL=http://localhost:4000/api
```

## 3) Install & Run

Open 3 terminals:

### Backend
```bash
cd backend
npm install
npm run dev
```

### Web
```bash
cd web
npm install
npm run dev
```

### Mobile
```bash
cd mobile
npm install
npm run start
```

## 4) Core Roles

- Coach (`coach`) - admin features
- Player (`player`) - personal stats and attendance
- Parent (`parent`) - child performance and coach feedback

## 5) AI Insights (MVP)

Backend computes basic trend insights from recent stats:
- Performance improving
- Low attendance
- Stable form

## Phase 2 Added

- Edit player flow in coach player management
- Persisted video analysis overlays + notes
- Backend stats APIs and dashboard summary endpoint
- Firestore role-based security rules in `firestore.rules`
