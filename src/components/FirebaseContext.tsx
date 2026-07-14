import React, { createContext, useContext, useEffect, useState } from "react";
import { User, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, googleProvider, handleFirestoreError, OperationType } from "../lib/firebase";
import { UserProfile } from "../types";

interface FirebaseContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  useCredit: () => Promise<boolean>;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async (uid: string) => {
    try {
      const userRef = doc(db, "users", uid);
      const docSnap = await getDoc(userRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setProfile({
          uid: data.uid,
          email: data.email,
          displayName: data.displayName || "",
          photoURL: data.photoURL || "",
          role: data.role || "user",
          subscriptionPlan: data.subscriptionPlan || "free",
          credits: typeof data.credits === "number" ? data.credits : 10,
          createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
          updatedAt: data.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
        });
      } else {
        // Create user profile since it doesn't exist
        const currentUser = auth.currentUser;
        if (currentUser) {
          const newProfile = {
            uid: currentUser.uid,
            email: currentUser.email || "",
            displayName: currentUser.displayName || "Professional",
            photoURL: currentUser.photoURL || "",
            role: "user",
            subscriptionPlan: "free",
            credits: 10,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(userRef, newProfile);
          
          setProfile({
            uid: currentUser.uid,
            email: currentUser.email || "",
            displayName: currentUser.displayName || "Professional",
            photoURL: currentUser.photoURL || "",
            role: "user",
            subscriptionPlan: "free",
            credits: 10,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
        }
      }
    } catch (err) {
      console.error("Error loading user profile:", err);
      try {
        handleFirestoreError(err, OperationType.GET, `users/${uid}`);
      } catch (logErr) {
        // prevent bubble crashes but log
      }
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        await fetchProfile(currentUser.uid);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error("Google login failed:", err);
      alert("Google Login failed. Make sure you accepted the Firebase terms and enabled Google auth.");
    } finally {
      setLoading(false);
    }
  };

  const logOut = async () => {
    setLoading(true);
    try {
      await signOut(auth);
      setProfile(null);
      setUser(null);
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user.uid);
    }
  };

  const useCredit = async (): Promise<boolean> => {
    if (!user || !profile) return false;
    
    // Premium plan has unlimited credits!
    if (profile.subscriptionPlan === "premium") {
      return true;
    }

    if (profile.credits <= 0) {
      return false;
    }

    try {
      const userRef = doc(db, "users", user.uid);
      const newCredits = profile.credits - 1;

      // Fetch the original createdAt timestamp and write it back, along with the serverTimestamp() for updatedAt.
      const originalSnap = await getDoc(userRef);
      if (originalSnap.exists()) {
        const originalData = originalSnap.data();
        await setDoc(userRef, {
          uid: profile.uid,
          email: profile.email,
          displayName: profile.displayName,
          photoURL: profile.photoURL,
          role: profile.role,
          subscriptionPlan: profile.subscriptionPlan,
          credits: newCredits,
          createdAt: originalData.createdAt,
          updatedAt: serverTimestamp()
        });
      } else {
        throw new Error("User profile not found in database.");
      }

      setProfile(prev => prev ? { ...prev, credits: newCredits } : null);
      return true;
    } catch (err) {
      console.error("Failed to deduct credit:", err);
      try {
        handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
      } catch (logErr) {
        // Logged the detailed error
      }
      return false;
    }
  };

  return (
    <FirebaseContext.Provider
      value={{
        user,
        profile,
        loading,
        signInWithGoogle,
        logOut,
        refreshProfile,
        useCredit
      }}
    >
      {loading ? (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white">
          <div className="relative flex items-center justify-center">
            <div className="h-16 w-16 animate-spin rounded-full border-4 border-solid border-brand-500 border-t-transparent"></div>
            <span className="absolute text-xs font-mono text-brand-100 font-semibold">AI</span>
          </div>
          <p className="mt-4 text-slate-400 font-sans tracking-wide text-sm animate-pulse">Initializing Secure Sandbox...</p>
        </div>
      ) : (
        children
      )}
    </FirebaseContext.Provider>
  );
};

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error("useFirebase must be used within a FirebaseProvider");
  }
  return context;
};
