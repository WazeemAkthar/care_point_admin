"use client";
import React, { useState } from 'react';
import { Eye, EyeOff, Lock, User, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { ResetPassword } from './ResetPassword';
import { LoginResult } from '@/types/auth';

interface FormData {
  email: string;
  password: string;
}

interface LoginPageProps {
  login: (email: string, password: string) => Promise<LoginResult>;
}

export const LoginPage: React.FC<LoginPageProps> = ({ login }) => {
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showResetPassword, setShowResetPassword] = useState(false);
  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleSubmit = async (): Promise<void> => {
    setIsLoading(true);
    setError('');

    // // Simulate API call delay
    // await new Promise(resolve => setTimeout(resolve, 1000));

    // const result = onLogin(formData.email, formData.password);
    // if (!result.success) {
    //   setError(result.error || 'Login failed');
    // }

    // setIsLoading(false);

    try {
        const result = await login(formData.email, formData.password);

        if (result.requirePasswordChange && (!result.user?.role || (result.user.role !== "user" && result.user.role !== "admin"))) {
            setShowResetPassword(true);
            setIsLoading(false);
            return;
        }

        if (!result.success) {
            setError(result.error || "Login failed");
            toast.error(result.error || "Login failed");
            setIsLoading(false);
            return;
        } 
            
        toast.success("Login successful");
        router.push("/");
    } catch (error) {
        setError("Something went wrong");
        toast.error("Something went wrong");
    } finally {
        setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 flex items-center justify-center p-4">
        {showResetPassword ? 
            <ResetPassword email={formData.email} login={login} />
            :
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-600 rounded-full mb-4 border-2 border-green-800">
                    <Shield className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Care Point</h1>
                <p className="text-gray-700">Admin Panel Access</p>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-green-800">
                <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Welcome Back</h2>
                    <p className="text-gray-700">Please sign in to your account</p>
                </div>

                {/* <div className="bg-green-50 border-2 border-green-200 rounded-lg p-3 mb-6">
                    <h3 className="text-sm font-medium text-green-800 mb-1">Demo Credentials:</h3>
                    <p className="text-xs text-green-700">Username: <code className="bg-green-100 px-1 rounded border border-green-300">admin</code></p>
                    <p className="text-xs text-green-700">Password: <code className="bg-green-100 px-1 rounded border border-green-300">carepoint123</code></p>
                </div> */}

                <div className="space-y-6">
                    <div>
                    <label htmlFor="username" className="block text-sm font-medium text-gray-800 mb-2">
                        Email
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-gray-600" />
                        </div>
                        <input
                        id="email"
                        name="email"
                        type="text"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        onKeyPress={handleKeyPress}
                        className="block w-full pl-10 pr-3 py-3 border-2 border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-600 transition-colors text-gray-900 placeholder-gray-500"
                        placeholder="Enter your Email"
                        />
                    </div>
                    </div>

                    <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-800 mb-2">
                        Password
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-600" />
                        </div>
                        <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={formData.password}
                        onChange={handleInputChange}
                        onKeyPress={handleKeyPress}
                        className="block w-full pl-10 pr-12 py-3 border-2 border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-600 transition-colors text-gray-900 placeholder-gray-500"
                        placeholder="Enter your password"
                        />
                        <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        >
                        {showPassword ? (
                            <EyeOff className="h-5 w-5 text-gray-600 hover:text-gray-800" />
                        ) : (
                            <Eye className="h-5 w-5 text-gray-600 hover:text-gray-800" />
                        )}
                        </button>
                    </div>
                    </div>

                    {error && (
                    <div className="bg-red-50 border-2 border-red-200 rounded-lg p-3">
                        <p className="text-sm text-red-700">{error}</p>
                    </div>
                    )}

                    <div className="flex items-center justify-between">
                    <label className="flex items-center">
                        <input
                        type="checkbox"
                        className="h-4 w-4 text-green-600 focus:ring-green-500 border-green-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Remember me</span>
                    </label>
                    <button
                        type="button"
                        className="text-sm text-green-600 hover:text-green-800 font-medium"
                        onClick={() => setShowResetPassword(true)}
                    >
                        Forgot password?
                    </button>
                    </div>

                    <button
                    onClick={handleSubmit}
                    disabled={isLoading}
                    className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-medium py-3 px-4 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 border-2 border-green-800"
                    >
                    {isLoading ? (
                        <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Signing in...
                        </div>
                    ) : (
                        'Sign In'
                    )}
                    </button>
                </div>

                <div className="mt-6 text-center">
                    <p className="text-xs text-gray-600">
                    © 2024 Care Point. All rights reserved.
                    </p>
                </div>
                </div>
            </div>
        }
    </div>
  );
};