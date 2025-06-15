"use client";
import { useState, useEffect } from 'react';
import { User, AuthData, LoginResult, AuthContextType } from '@/types/auth';

export const useAuth = (): AuthContextType => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    if (typeof window !== 'undefined') {
      const savedAuth = localStorage.getItem('carepoint_auth');
      if (savedAuth) {
        try {
          const authData: AuthData = JSON.parse(savedAuth);
          setIsAuthenticated(true);
          setUser(authData.user);
        } catch (error) {
          console.error('Error parsing auth data:', error);
          localStorage.removeItem('carepoint_auth');
        }
      }
    }
  }, []);

  const login = (username: string, password: string): LoginResult => {
    // Hardcoded credentials
    if (username === 'admin' && password === 'carepoint123') {
      const userData: User = { username: 'admin', role: 'Administrator' };
      setIsAuthenticated(true);
      setUser(userData);
      
      if (typeof window !== 'undefined') {
        const authData: AuthData = {
          user: userData, 
          token: 'mock-jwt-token',
          timestamp: Date.now()
        };
        localStorage.setItem('carepoint_auth', JSON.stringify(authData));
      }
      
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = (): void => {
    setIsAuthenticated(false);
    setUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('carepoint_auth');
    }
  };

  return { isAuthenticated, user, login, logout };
};