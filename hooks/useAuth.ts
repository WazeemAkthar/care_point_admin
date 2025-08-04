"use client";
import { useState, useEffect } from 'react';
import { User, AuthData, LoginResult, AuthContextType, ResetPasswordResult } from '@/types/auth';
import { API_BASE_URL } from '@/utils/config';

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

  const login = async (email: string, password: string): Promise<LoginResult> => {
    // Hardcoded credentials
    // if (username === 'admin' && password === 'carepoint123') {
    //   const userData: User = { username: 'admin', role: 'Administrator' };
    //   setIsAuthenticated(true);
    //   setUser(userData);
      
    //   if (typeof window !== 'undefined') {
    //     const authData: AuthData = {
    //       user: userData, 
    //       token: 'mock-jwt-token',
    //       timestamp: Date.now()
    //     };
    //     localStorage.setItem('carepoint_auth', JSON.stringify(authData));
    //   }
      
    //   return { success: true };
    // }
    // return { success: false, error: 'Invalid credentials' };

    try {
        const res = await fetch(`${API_BASE_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();
        console.log("Login api response: ", data);

        if (data.requirePasswordChange) {
            return { success: false, requirePasswordChange: true, error: data.message };
        }

        if (data.success && data.token && data.user) {
            setIsAuthenticated(true);
            setUser(data.user);

            if (typeof window !== "undefined") {
                const authData: AuthData = {
                    user: data.user,
                    token: data.token,
                    timestamp: Date.now(),
                };
                localStorage.setItem("carepoint_auth", JSON.stringify(authData));
            }

            return { 
                success: true,
                requirePasswordChange: false,
                user: data.user
            };
        } else {
            return { success: false, error: data.message || "Login failed" };
        }
    } catch (error) {
        console.error("Login error: ", error);
        return { success: false, error: "Network error" };
    }
  };

  const resetPassword = async (email: string, newPassword: string): Promise<ResetPasswordResult> => {
    try {
        const res = await fetch(`${API_BASE_URL}/auth/change-password`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, newPassword }),
        });

        const data = await res.json();

        if (data.success) {
            return { success: true };
        } else {
            return { success: false, error: data.message || "Password reset failed" };
        }
    } catch (error) {
        console.error("Password reset error: ", error);
        return { success: false, error: "Network error" };
    }
  }

  const logout = (): void => {
    setIsAuthenticated(false);
    setUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('carepoint_auth');
    }
  };

  return { isAuthenticated, user, login, logout, resetPassword };
};