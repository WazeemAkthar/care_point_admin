export interface User {
  username: string;
  role: string;
}

export interface AuthData {
  user: User;
  token: string;
  timestamp: number;
}

export interface LoginResult {
  success: boolean;
  error?: string;
}

export interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (username: string, password: string) => LoginResult;
  logout: () => void;
}