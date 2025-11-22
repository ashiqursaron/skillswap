import React, { useEffect, useState } from "react";
import { auth, signInWithPopup, googleProvider, signOut } from "../firebase/firebase.client";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword as firebaseSignIn,
  createUserWithEmailAndPassword as firebaseCreateUser,
  sendPasswordResetEmail as firebaseSendPasswordReset,
  updateProfile as firebaseUpdateProfile
} from "firebase/auth";

import { AuthContext } from "./AuthContextDef";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  // actions
  const loginWithEmail = (email, password) => firebaseSignIn(auth, email, password);
  const registerWithEmail = (email, password) => firebaseCreateUser(auth, email, password);
  const loginWithGoogle = () => signInWithPopup(auth, googleProvider);
  const logout = () => signOut(auth);
  const resetPassword = (email) => firebaseSendPasswordReset(auth, email);
  const updateUserProfile = (profile) => firebaseUpdateProfile(auth.currentUser, profile);

  return (
    <AuthContext.Provider value={{
      user, loading,
      loginWithEmail, registerWithEmail, loginWithGoogle,
      logout, resetPassword, updateUserProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};


