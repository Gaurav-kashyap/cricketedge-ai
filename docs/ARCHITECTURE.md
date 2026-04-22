# CrickEdge AI Architecture

## Web
- `src/components/ui`: reusable UI (Button, Card, Input)
- `src/pages`: role-based pages and feature modules
- `src/context/AuthContext.tsx`: Firebase auth session + role resolution
- `src/services`: Firebase client calls (Firestore + Storage)

## Backend
- `src/routes`: modular route handlers for players, attendance, notifications, insights
- `src/middleware/authMiddleware.js`: Firebase token verification
- `src/controllers/insightsController.js`: basic AI trend insights
- `src/services/firebaseAdmin.js`: Firebase Admin SDK bootstrap

## Mobile
- Expo app with dark sports-tech UI
- Firebase client setup for Auth/Firestore
- Parent-focused summary widgets for MVP

## Data Collections (Firestore)
- `users`: role + profile
- `players`: academy player records
- `stats`: runs/wickets/attendance by date
- `attendance`: denormalized attendance docs (`playerId_date`)

## Security Notes
- Enforce role-based access in Firestore security rules
- Keep Admin SDK credentials only in backend environment
- Add request validation and rate limiting before production deployment
