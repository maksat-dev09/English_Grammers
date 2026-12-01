import { useState, useEffect, useCallback } from 'react';
import { User } from '../types';
import { getCurrentUser, login as authLogin, register as authRegister, logout as authLogout, isAdmin as checkIsAdmin } from '../services/auth';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isLoading: boolean;
}

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isAdmin: false,
    isLoading: true,
  });

  useEffect(() => {
    const user = getCurrentUser();
    setAuthState({
      user,
      isAuthenticated: !!user,
      isAdmin: checkIsAdmin(user),
      isLoading: false,
    });
  }, []);

  const login = useCallback((email: string, password: string) => {
    const result = authLogin({ email, password });
    if (result.success && result.user) {
      setAuthState({
        user: result.user,
        isAuthenticated: true,
        isAdmin: checkIsAdmin(result.user),
        isLoading: false,
      });
    }
    return result;
  }, []);

  const register = useCallback((email: string, password: string) => {
    const result = authRegister({ email, password });
    if (result.success && result.user) {
      setAuthState({
        user: result.user,
        isAuthenticated: true,
        isAdmin: checkIsAdmin(result.user),
        isLoading: false,
      });
    }
    return result;
  }, []);

  const logout = useCallback(() => {
    authLogout();
    setAuthState({
      user: null,
      isAuthenticated: false,
      isAdmin: false,
      isLoading: false,
    });
  }, []);

  return {
    ...authState,
    login,
    register,
    logout,
  };
}
