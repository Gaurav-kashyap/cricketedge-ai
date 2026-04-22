import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db, isFirebaseConfigured } from "../services/firebase";
import { AppUser, UserRole } from "../types";

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, role: UserRole, displayName: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(
    isFirebaseConfigured
      ? null
      : {
          uid: "demo-coach",
          email: "demo@crickedge.ai",
          role: "coach",
          displayName: "Demo Coach"
        }
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const firebaseAuth = auth;
    const firestore = db;
    if (!isFirebaseConfigured || !firebaseAuth || !firestore) {
      setLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(firebaseAuth, async (current) => {
      if (!current) {
        setUser(null);
        setLoading(false);
        return;
      }
      const userRef = doc(firestore, "users", current.uid);
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        setUser({ uid: current.uid, ...(snap.data() as Omit<AppUser, "uid">) });
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      login: async (email, password) => {
        if (!isFirebaseConfigured || !auth) return;
        await signInWithEmailAndPassword(auth, email, password);
      },
      signup: async (email, password, role, displayName) => {
        const firebaseAuth = auth;
        const firestore = db;
        if (!isFirebaseConfigured || !firebaseAuth || !firestore) return;
        const cred = await createUserWithEmailAndPassword(firebaseAuth, email, password);
        await setDoc(doc(firestore, "users", cred.user.uid), { email, role, displayName });
      },
      logout: async () => {
        if (!isFirebaseConfigured || !auth) return;
        await signOut(auth);
      }
    }),
    [loading, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
