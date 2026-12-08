/**
 * ============================================================================
 * Kaydiem Script Lab — Authentication Context
 * File: src/context/AuthContext.tsx
 * Dependencies: src/types/index.ts, src/services/apiClient.ts
 * ============================================================================
 */

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { apiClient, getStoredToken, setStoredToken } from '../services/apiClient';
import type { User } from '../types';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isPartner: boolean;
  loadingAuth: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (payload: {
    fullName: string;
    email: string;
    phone?: string;
    password: string;
    companyOrAgency?: string;
    cityCountry?: string;
    referredByCode?: string;
  }) => Promise<User>;
  bootstrapAdmin: (payload: {
    bootstrapSecret: string;
    fullName: string;
    email: string;
    password: string;
    phone?: string;
    cityCountry?: string;
  }) => Promise<User>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  updateProfile: (payload: {
    fullName?: string;
    phone?: string;
    companyOrAgency?: string;
    cityCountry?: string;
    shortlistedProjectIDs?: string[];
  }) => Promise<User>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loadingAuth, setLoadingAuth] = useState<boolean>(true);

  const hydrateSession = useCallback(async () => {
    const token = getStoredToken();
    if (!token) {
      setUser(null);
      setLoadingAuth(false);
      return;
    }

    try {
      const res = await apiClient.getSessionUser();
      setUser(res.user);
    } catch {
      setStoredToken('');
      setUser(null);
    } finally {
      setLoadingAuth(false);
    }
  }, []);

  useEffect(() => {
    void hydrateSession();
  }, [hydrateSession]);

  const login = useCallback(async (email: string, password: string): Promise<User> => {
    const res = await apiClient.login({ email, password });
    setStoredToken(res.token);
    setUser(res.user);
    return res.user;
  }, []);

  const register = useCallback(
    async (payload: {
      fullName: string;
      email: string;
      phone?: string;
      password: string;
      companyOrAgency?: string;
      cityCountry?: string;
      referredByCode?: string;
    }): Promise<User> => {
      const res = await apiClient.register(payload);
      setStoredToken(res.token);
      setUser(res.user);
      return res.user;
    },
    []
  );

  const bootstrapAdmin = useCallback(
    async (payload: {
      bootstrapSecret: string;
      fullName: string;
      email: string;
      password: string;
      phone?: string;
      cityCountry?: string;
    }): Promise<User> => {
      const res = await apiClient.bootstrapAdmin(payload);
      setStoredToken(res.token);
      setUser(res.user);
      return res.user;
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      if (getStoredToken()) {
        await apiClient.logout();
      }
    } catch {
      // Clear local session regardless of network outcome
    } finally {
      setStoredToken('');
      setUser(null);
    }
  }, []);

  const refreshUser = useCallback(async () => {
    if (!getStoredToken()) return;
    const res = await apiClient.getSessionUser();
    setUser(res.user);
  }, []);

  const updateProfile = useCallback(
    async (payload: {
      fullName?: string;
      phone?: string;
      companyOrAgency?: string;
      cityCountry?: string;
      shortlistedProjectIDs?: string[];
    }): Promise<User> => {
      const res = await apiClient.updateOwnProfile(payload);
      setUser(res.user);
      return res.user;
    },
    []
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.Role === 'ADMIN',
      isPartner: user?.Role === 'PARTNER' || user?.Role === 'ADMIN',
      loadingAuth,
      login,
      register,
      bootstrapAdmin,
      logout,
      refreshUser,
      updateProfile
    }),
    [user, loadingAuth, login, register, bootstrapAdmin, logout, refreshUser, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
