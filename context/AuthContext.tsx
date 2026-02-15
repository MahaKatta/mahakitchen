import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { auth, googleProvider } from '../firebase';
import { onAuthStateChanged, signInWithPopup, signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { doc, getDoc, setDoc, updateDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { db } from '../firebase';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  login: (email?: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userRef = doc(db, "users", firebaseUser.uid);
        const userSnap = await getDoc(userRef);
        
        if (userSnap.exists()) {
          setUser(userSnap.data() as UserProfile);
        } else {
          const newUser: UserProfile = {
            uid: firebaseUser.uid,
            email: firebaseUser.email || '',
            displayName: firebaseUser.displayName || 'Guest User',
            phoneNumber: '',
            isAdmin: firebaseUser.email === 'mahakitchen485@gmail.com'
          };
          await setDoc(userRef, newUser);
          setUser(newUser);
        }
      } else {
        // Prevent clearing the user state if we are in a mock administrative session
        setUser(prev => {
          if (prev && prev.uid === 'admin-session-id') return prev;
          return null;
        });
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Updated to accept optional parameters to support custom login simulation or administrative bypass
  const login = async (email?: string, name?: string) => {
    setLoading(true);
    try {
      if (email) {
        // Support for administrative/manual login simulation
        const adminUser: UserProfile = {
          uid: 'admin-session-id',
          email: email,
          displayName: name || 'Admin User',
          phoneNumber: '',
          isAdmin: email === 'mahakitchen485@gmail.com'
        };
        setUser(adminUser);
      } else {
        await signInWithPopup(auth, googleProvider);
      }
    } catch (error) {
      console.error("Login failed", error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  const updateProfile = async (data: Partial<UserProfile>) => {
    if (user) {
      // Handle updates for mock administrative sessions differently than persistent Firestore users
      if (user.uid === 'admin-session-id') {
        setUser(prev => prev ? { ...prev, ...data } : null);
        return;
      }
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, data);
      setUser(prev => prev ? { ...prev, ...data } : null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
