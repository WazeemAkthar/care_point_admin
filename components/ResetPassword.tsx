import { useAuth } from "@/hooks/useAuth";
import { Eye, EyeOff, Lock, Shield, User } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { LoginPage } from "./LoginPage";
import { LoginResult } from "@/types/auth";

interface ResetPasswordProps {
    email: string;
    login: (email: string, password: string) => Promise<LoginResult>;
}

interface FormData {
    email: string;
    password: string;
    confirmPassword: string;
}

export const ResetPassword: React.FC<ResetPasswordProps> = ({ email, login }) => {
    const [formData, setFormData] = useState<FormData>({
        email: email,
        password: '',
        confirmPassword: '',
    });

    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>('');
    const [success, setSuccess] = useState(false);
    const { resetPassword } = useAuth();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (): Promise<void> => {
        setIsLoading(true);
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError("Paswords are not matching");
            setIsLoading(false);
            return;
        }

        try {
            const result = await resetPassword(formData.email, formData.password);

            if (result.success) {
                toast.success("Password reset successful");
                setSuccess(true);
            } else {
                setError(result.error || "Password reset failed");
                toast.error(result.error || "Password reset failed");
            }
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            setError("Something went wrong");
            toast.error("Something went wrong");
        }

        setIsLoading(false);
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
        if (e.key === 'Enter') {
            handleSubmit();
        }
    };

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-green-50 via-white to-green-50 flex items-center justify-center p-4">
            {success ?
                <LoginPage login={login} />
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
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Reset Your Password</h2>
                    <p className="text-gray-700">Please reset your password to access your account</p>
                </div>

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
                            disabled
                            required
                            value={email}
                            className="block w-full pl-10 pr-3 py-3 border-2 bg-gray-100 border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-600 transition-colors text-gray-900 placeholder-gray-500"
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
                                type={showPassword ? "text" : "password"}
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

                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-800 mb-2">
                            Confirm Password
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-gray-600" />
                            </div>
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                required
                                value={formData.confirmPassword}
                                onChange={handleInputChange}
                                onKeyPress={handleKeyPress}
                                className="block w-full pl-10 pr-12 py-3 border-2 border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-600 transition-colors text-gray-900 placeholder-gray-500"
                                placeholder="Re-enter your password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                            >
                                {showConfirmPassword ? (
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
            </div>
            </div>
            }
        </div>
    )
}