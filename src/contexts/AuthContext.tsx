'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

export interface User {
  id: string;
  email: string;
  role: 'MANAGER' | 'STORE_KEEPER';
  name: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse stored user:', e);
        localStorage.removeItem('user');
      }
    }
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call with mock data
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Mock authentication
      const mockUsers: Record<string, User> = {
        'manager@commodities.com': {
          id: '1',
          email: 'manager@commodities.com',
          role: 'MANAGER',
          name: 'John Manager',
        },
        'keeper@commodities.com': {
          id: '2',
          email: 'keeper@commodities.com',
          role: 'STORE_KEEPER',
          name: 'Jane Keeper',
        },
      };

      const user = mockUsers[email];

      if (!user || password !== 'password123') {
        throw new Error('Invalid email or password');
      }

      setUser(user);
      localStorage.setItem('user', JSON.stringify(user));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setError(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, error }}>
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
