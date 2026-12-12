import { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { FirebaseError } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  onIdTokenChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User as FirebaseUser,
} from "firebase/auth";
import { auth } from "./firebase";

export interface User {
  id: string;
  username: string;
  email: string;
  avatarUrl: string | null;
  level: number;
  xp: number;
  isPremium: boolean;
}

interface AuthContextValue {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function mapUser(firebaseUser: FirebaseUser): User {
  return {
    id: firebaseUser.uid,
    username: firebaseUser.displayName || firebaseUser.email?.split("@")[0] || "Otaku",
    email: firebaseUser.email ?? "",
    avatarUrl: firebaseUser.photoURL,
    level: 1,
    xp: 0,
    isPremium: false,
  };
}

async function createSession(firebaseUser: FirebaseUser) {
  return {
    user: mapUser(firebaseUser),
    token: await firebaseUser.getIdToken(),
  };
}

function getErrorMessage(error: unknown) {
  if (!(error instanceof FirebaseError)) return "Something went wrong. Please try again.";

  const messages: Record<string, string> = {
    "auth/email-already-in-use": "An account with this email already exists.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/invalid-credential": "The email or password is incorrect.",
    "auth/weak-password": "Choose a stronger password.",
    "auth/too-many-requests": "Too many attempts. Wait a little and try again.",
    "auth/network-request-failed": "Network error. Check your connection and try again.",
    "auth/operation-not-allowed": "Email and password sign-in is not enabled for this Firebase project.",
    "auth/configuration-not-found": "Firebase Authentication is not configured for this project.",
    "auth/invalid-api-key": "Firebase configuration is invalid. Check the Firebase web app settings.",
    "auth/app-not-authorized": "This site is not authorized to use the Firebase project.",
  };

  return messages[error.code] ?? "Authentication failed. Please try again.";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return onIdTokenChanged(
      auth,
      async (firebaseUser) => {
        if (!firebaseUser) {
          setUser(null);
          setToken(null);
          setLoading(false);
          return;
        }

        try {
          const session = await createSession(firebaseUser);
          if (auth.currentUser?.uid !== firebaseUser.uid) return;
          setUser(session.user);
          setToken(session.token);
        } catch (error) {
          setError(getErrorMessage(error));
          setUser(null);
          setToken(null);
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        setError(getErrorMessage(error));
        setUser(null);
        setToken(null);
        setLoading(false);
      }
    );
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setError(null);
    try {
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      const session = await createSession(credential.user);
      setUser(session.user);
      setToken(session.token);
    } catch (error) {
      setError(getErrorMessage(error));
      throw error;
    }
  }, []);

  const register = useCallback(async (username: string, email: string, password: string) => {
    setError(null);
    try {
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(credential.user, { displayName: username.trim() });
      const session = await createSession(credential.user);
      setUser(session.user);
      setToken(session.token);
    } catch (error) {
      setError(getErrorMessage(error));
      throw error;
    }
  }, []);

  const logout = useCallback(() => {
    setError(null);
    return signOut(auth).catch((error: unknown) => {
      setError(getErrorMessage(error));
      throw error;
    });
  }, []);
  const clearError = useCallback(() => setError(null), []);

  const value = useMemo(
    () => ({ user, token, loading, error, login, register, logout, clearError }),
    [user, token, loading, error, login, register, logout, clearError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
