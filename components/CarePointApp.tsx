"use client";
import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { LoginPage } from '@/components/LoginPage';
import { AdminDashboard } from '@/components/AdminDashboard';
import { Toaster } from 'react-hot-toast';
import { ResetPassword } from './ResetPassword';

export const CarePointApp: React.FC = () => {
  const { isAuthenticated, user, login, logout } = useAuth();

  if (!isAuthenticated) {
    return <LoginPage login={login} />;
  }

//   if (user && !user.isPasswordChanged) {
//     return <ResetPassword email={user.email} />
//   }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Loading user data...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <AdminDashboard user={user} onLogout={logout} />
      <Toaster position='top-right' />
    </>
  );
};