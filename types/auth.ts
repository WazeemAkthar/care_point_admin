export interface User {
  _id: string;
  id: string;
  email: string;
  role: string;
  username: string;
  isActive: boolean;
  phone: string;
  linkedEntityId: string;
  linkedEntityType: string;
  isPasswordChanged: boolean;
}

export interface AuthData {
  user: User;
  token: string;
  timestamp: number;
}

export interface LoginResult {
  success: boolean;
  message?: string;
  token?: string;
  requirePasswordChange?: boolean;
  error?: string;
  user?: User;
  linkedEntityId?: string;
}

export interface ResetPasswordResult {
    success: boolean;
    error?: string;
}

export interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<LoginResult>;
  resetPassword: (email: string, password: string) => Promise<ResetPasswordResult>;
  logout: () => void;
}