import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth, isFirebaseConfigured, missingFirebaseConfig } from "../firebase/firebase.config";
import { AuthContext } from "./AuthContext";

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

const ensureFirebase = () => {
  if (!isFirebaseConfigured || !auth) {
    const error = new Error(
      `Firebase is not configured. Add these missing values to your .env file: ${missingFirebaseConfig.join(", ")}`
    );
    error.code = "auth/invalid-api-key";
    throw error;
  }
};

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const createUser = (email, password) => {
    ensureFirebase();
    return createUserWithEmailAndPassword(auth, email.trim(), password);
  };

  const signInUser = (email, password) => {
    ensureFirebase();
    return signInWithEmailAndPassword(auth, email.trim(), password);
  };

  const signInWithGoogle = () => {
    ensureFirebase();
    return signInWithPopup(auth, googleProvider);
  };

  const updateUserProfile = (profile) => {
    ensureFirebase();
    if (!auth.currentUser) throw new Error("You must be logged in to update your profile.");
    return updateProfile(auth.currentUser, profile);
  };

  const resetPassword = (email) => {
    ensureFirebase();
    return sendPasswordResetEmail(auth, email.trim());
  };

  const logOut = () => {
    ensureFirebase();
    return signOut(auth);
  };

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(
      auth,
      (currentUser) => {
        setUser(currentUser);
        setLoading(false);
      },
      () => {
        setUser(null);
        setLoading(false);
      }
    );
    return unsubscribe;
  }, []);

  const authInfo = {
    user,
    setUser,
    loading,
    createUser,
    signInUser,
    signInWithGoogle,
    updateUserProfile,
    resetPassword,
    logOut,
    isFirebaseConfigured,
    missingFirebaseConfig,
  };

  return <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
