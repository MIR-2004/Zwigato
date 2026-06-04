import React, { createContext, useState, useEffect } from 'react';
import { authApi } from '../api/authApi.js';
import { TOKEN_KEY, USER_KEY } from '../utils/constants.js';

export interface AuthContextType {
  user: any | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: any) => Promise<void>;
  register: (details: any) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: any) => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem(TOKEN_KEY);
      const storedUser = localStorage.getItem(USER_KEY);
      
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        
        try {
          // Verify session freshness
          const profileRes: any = await authApi.getProfile();
          if (profileRes.success) {
            setUser(profileRes.data);
            localStorage.setItem(USER_KEY, JSON.stringify(profileRes.data));
          }
        } catch (e) {
          // Token expired or server unreachable - clean up
          logout();
        }
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (credentials: any) => {
    setIsLoading(true);
    try {
      const res: any = await authApi.login(credentials);
      if (res.success) {
        setToken(res.data.token);
        setUser(res.data);
        localStorage.setItem(TOKEN_KEY, res.data.token);
        localStorage.setItem(USER_KEY, JSON.stringify(res.data));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (details: any) => {
    setIsLoading(true);
    try {
      const res: any = await authApi.register(details);
      if (res.success) {
        setToken(res.data.token);
        setUser(res.data);
        localStorage.setItem(TOKEN_KEY, res.data.token);
        localStorage.setItem(USER_KEY, JSON.stringify(res.data));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  };

  const updateProfile = async (updates: any) => {
    const res: any = await authApi.updateProfile(updates);
    if (res.success) {
      setUser(res.data);
      localStorage.setItem(USER_KEY, JSON.stringify(res.data));
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      isAuthenticated: !!token,
      isLoading,
      login,
      register,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};
