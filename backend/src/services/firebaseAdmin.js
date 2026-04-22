import admin from "firebase-admin";

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
const hasInlineServiceAccount = Boolean(projectId && clientEmail && privateKey);

let initialized = false;

if (!admin.apps.length) {
  try {
    if (hasInlineServiceAccount) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId,
          clientEmail,
          privateKey
        }),
        storageBucket: `${projectId}.appspot.com`
      });
    } else {
      // Fallback for local development when GOOGLE_APPLICATION_CREDENTIALS is set.
      admin.initializeApp({
        credential: admin.credential.applicationDefault()
      });
    }
    initialized = true;
  } catch (error) {
    initialized = false;
    console.warn(
      "[CrickEdge API] Firebase Admin initialization skipped. Set FIREBASE_PROJECT_ID/FIREBASE_CLIENT_EMAIL/FIREBASE_PRIVATE_KEY or GOOGLE_APPLICATION_CREDENTIALS."
    );
    console.warn(`[CrickEdge API] Reason: ${error.message}`);
  }
} else {
  initialized = true;
}

export const isFirebaseReady = () => initialized;

export const getAdminAuth = () => {
  if (!initialized) {
    throw new Error("Firebase Admin not configured. Check backend environment variables.");
  }
  return admin.auth();
};

export const getAdminDb = () => {
  if (!initialized) {
    throw new Error("Firebase Admin not configured. Check backend environment variables.");
  }
  return admin.firestore();
};
