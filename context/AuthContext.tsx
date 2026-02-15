
import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  login: (email?: string, displayName?: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial auth check
    const savedUser = localStorage.getItem('maha_kitchen_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Updated login to support optional credentials for admin portal
  const login = async (email?: string, displayName?: string) => {
    // Simulate Firebase Google Login
    setLoading(true);
    const mockUser: UserProfile = {
      uid: 'user123',
      email: email || 'user@example.com',
      displayName: displayName || 'Guest User',
      phoneNumber: '',
    };
    
    // Check if it's admin email
    // For this demo, let's allow setting it manually or check the prompt requirement
    // In real app, you'd check Firebase user.email
    
    setUser(mockUser);
    localStorage.setItem('maha_kitchen_user', JSON.stringify(mockUser));
    setLoading(false);
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem('maha_kitchen_user');
  };

  const updateProfile = async (data: Partial<UserProfile>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('maha_kitchen_user', JSON.stringify(updatedUser));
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
