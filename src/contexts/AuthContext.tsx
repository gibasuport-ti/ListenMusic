import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { auth, googleProvider, db, handleFirestoreError, OperationType } from '@/src/lib/firebase';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isPremium: boolean;
  isGuest: boolean;
  continueAsGuest: () => void;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  updatePremiumStatus: (status: boolean) => Promise<void>;
}

const GUEST_STORAGE_KEY = 'listenmusic_offline_guest';

const guestFallbackUser = {
  uid: 'offline_local_user',
  displayName: 'Modo Offline (Local)',
  email: 'offline@listenmusic.local',
  photoURL: null,
} as unknown as User;

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    // If user previously chose offline mode or is currently offline
    if (typeof window !== 'undefined') {
      const isSavedGuest = localStorage.getItem(GUEST_STORAGE_KEY) === 'true';
      if (isSavedGuest || !navigator.onLine) {
        return guestFallbackUser;
      }
    }
    return null;
  });
  const [isGuest, setIsGuest] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(GUEST_STORAGE_KEY) === 'true' || !navigator.onLine;
    }
    return false;
  });
  const [loading, setLoading] = useState(true);
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    // Safety timeout to prevent infinite loading
    const timeoutId = setTimeout(() => {
      setLoading(false);
    }, 2500);

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      clearTimeout(timeoutId);
      if (firebaseUser) {
        setUser(firebaseUser);
        setIsGuest(false);
        try {
          localStorage.removeItem(GUEST_STORAGE_KEY);
        } catch {}

        // Sync user data in background
        const syncUser = async () => {
          try {
            const userRef = doc(db, 'users', firebaseUser.uid);
            const userSnap = await getDoc(userRef);
            
            if (!userSnap.exists()) {
              await setDoc(userRef, {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                displayName: firebaseUser.displayName,
                photoURL: firebaseUser.photoURL,
                createdAt: serverTimestamp(),
                isPremium: false
              });
              setIsPremium(false);
            } else {
              setIsPremium(userSnap.data()?.isPremium === true);
            }
            setLoading(false);
          } catch (error) {
            handleFirestoreError(error, OperationType.WRITE, `users/${firebaseUser.uid}`);
            setLoading(false);
          }
        };
        syncUser();
      } else {
        // If not logged in but offline guest mode is active or user is offline
        const isOfflineNow = typeof window !== 'undefined' && (!navigator.onLine || localStorage.getItem(GUEST_STORAGE_KEY) === 'true');
        if (isOfflineNow) {
          setUser(guestFallbackUser);
          setIsGuest(true);
        } else {
          setUser(null);
          setIsGuest(false);
        }
        setIsPremium(false);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const continueAsGuest = () => {
    try {
      localStorage.setItem(GUEST_STORAGE_KEY, 'true');
    } catch {}
    setIsGuest(true);
    setUser(guestFallbackUser);
    setLoading(false);
  };

  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      try {
        localStorage.removeItem(GUEST_STORAGE_KEY);
      } catch {}
      setIsGuest(false);
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      try {
        localStorage.removeItem(GUEST_STORAGE_KEY);
      } catch {}
      setIsGuest(false);
      setUser(null);
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  };

  const updatePremiumStatus = async (status: boolean) => {
    if (!user || isGuest) return;
    try {
      const userRef = doc(db, 'users', user.uid);
      await setDoc(userRef, { isPremium: status }, { merge: true });
      setIsPremium(status);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, isPremium, isGuest, continueAsGuest, loginWithGoogle, logout, updatePremiumStatus }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
