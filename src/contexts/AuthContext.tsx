import React, { createContext, useContext, useState, useEffect } from 'react';
import { Customer, Owner, UserType } from '../lib/supabase';

interface AuthContextType {
  user: Customer | Owner | null;
  userType: UserType | null;
  login: (user: Customer | Owner, type: UserType) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Customer | Owner | null>(null);
  const [userType, setUserType] = useState<UserType | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('pharmacy_user');
    const storedUserType = localStorage.getItem('pharmacy_user_type');

    if (storedUser && storedUserType) {
      setUser(JSON.parse(storedUser));
      setUserType(storedUserType as UserType);
    }
  }, []);

  const login = (user: Customer | Owner, type: UserType) => {
    setUser(user);
    setUserType(type);
    localStorage.setItem('pharmacy_user', JSON.stringify(user));
    localStorage.setItem('pharmacy_user_type', type);
  };

  const logout = () => {
    setUser(null);
    setUserType(null);
    localStorage.removeItem('pharmacy_user');
    localStorage.removeItem('pharmacy_user_type');
  };

  return (
    <AuthContext.Provider value={{ user, userType, login, logout, isAuthenticated: !!user }}>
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
