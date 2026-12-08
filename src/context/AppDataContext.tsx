/**
 * ============================================================================
 * Kaydiem Script Lab — Global Portfolio, Theme, Tracking & UI State Context
 * File: src/context/AppDataContext.tsx
 * Dependencies: src/types/index.ts, src/config/appConfig.ts,
 *               src/services/apiClient.ts, src/utils/calculators.ts,
 *               src/context/AuthContext.tsx
 * ============================================================================
 */

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_BRAND, STORAGE_KEYS } from '../config/appConfig';
import { apiClient } from '../services/apiClient';
import type {
  Project,
  PublicSettings,
  TrackType,
  VerifiedReview
} from '../types';
import { extractTrackingParams, type CapturedTrackingParams } from '../utils/calculators';
import { useAuth } from './AuthContext';

export interface ToastItem {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message?: string;
}

interface AppDataContextValue {
  projects: Project[];
  settings: PublicSettings;
  reviews: VerifiedReview[];
  loadingPortfolio: boolean;
  portfolioError: string;
  refreshPortfolio: () => Promise<void>;

  isDark: boolean;
  toggleTheme: () => void;

  tracking: CapturedTrackingParams;

  compareIds: string[];
  compareOpen: boolean;
  setCompareOpen: (open: boolean) => void;
  toggleCompare: (projectId: string) => void;
  clearCompare: () => void;

  shortlistIds: string[];
  toggleShortlist: (projectId: string) => Promise<void>;

  inquiryModalState: { open: boolean; project: Project | null; track: TrackType };
  openInquiryModal: (project: Project | null, track?: TrackType) => void;
  closeInquiryModal: () => void;

  aiDrawerOpen: boolean;
  setAiDrawerOpen: (open: boolean) => void;

  toasts: ToastItem[];
  pushToast: (type: ToastItem['type'], title: string, message?: string) => void;
  dismissToast: (id: string) => void;
}

const DEFAULT_SETTINGS: PublicSettings = {
  brand: DEFAULT_BRAND,
  social: {
    whatsapp: `https://wa.me/${DEFAULT_BRAND.whatsappNumber}`
  },
  faqs: []
};

const AppDataContext = createContext<AppDataContextValue | undefined>(undefined);

export const AppDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAuthenticated, updateProfile } = useAuth();

  const [projects, setProjects] = useState<Project[]>([]);
  const [settings, setSettings] = useState<PublicSettings>(DEFAULT_SETTINGS);
  const [reviews, setReviews] = useState<VerifiedReview[]>([]);
  const [loadingPortfolio, setLoadingPortfolio] = useState<boolean>(true);
  const [portfolioError, setPortfolioError] = useState<string>('');

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.THEME_MODE) === 'dark';
    } catch {
      return false;
    }
  });

  const [tracking, setTracking] = useState<CapturedTrackingParams>({
    referralCode: '',
    utmSource: '',
    utmMedium: '',
    utmCampaign: ''
  });

  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState<boolean>(false);

  const [localShortlist, setLocalShortlist] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SHORTLIST_LOCAL);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [inquiryModalState, setInquiryModalState] = useState<{
    open: boolean;
    project: Project | null;
    track: TrackType;
  }>({ open: false, project: null, track: 'DEMO' });

  const [aiDrawerOpen, setAiDrawerOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (type: ToastItem['type'], title: string, message?: string) => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, type, title, message }]);
      setTimeout(() => {
        dismissToast(id);
      }, 5000);
    },
    [dismissToast]
  );

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME_MODE, isDark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [isDark]);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  // Capture referral code & UTM attribution on mount/navigation
  useEffect(() => {
    const parsed = extractTrackingParams(window.location.search, window.location.hash);
    try {
      const storedRef = sessionStorage.getItem(STORAGE_KEYS.REFERRAL_CODE) || '';
      const storedUtmRaw = sessionStorage.getItem(STORAGE_KEYS.UTM_PARAMS);
      const storedUtm = storedUtmRaw ? JSON.parse(storedUtmRaw) : {};

      const merged: CapturedTrackingParams = {
        referralCode: parsed.referralCode || storedRef,
        utmSource: parsed.utmSource || storedUtm.utmSource || '',
        utmMedium: parsed.utmMedium || storedUtm.utmMedium || '',
        utmCampaign: parsed.utmCampaign || storedUtm.utmCampaign || ''
      };

      if (merged.referralCode) {
        sessionStorage.setItem(STORAGE_KEYS.REFERRAL_CODE, merged.referralCode);
      }
      if (merged.utmSource || merged.utmMedium || merged.utmCampaign) {
        sessionStorage.setItem(STORAGE_KEYS.UTM_PARAMS, JSON.stringify(merged));
      }
      setTracking(merged);
    } catch {
      setTracking(parsed);
    }
  }, []);

  const refreshPortfolio = useCallback(async () => {
    setLoadingPortfolio(true);
    setPortfolioError('');
    try {
      const data = await apiClient.getPublicPortfolio();
      setProjects(Array.isArray(data.projects) ? data.projects : []);
      if (data.settings) {
        setSettings({
          brand: { ...DEFAULT_BRAND, ...(data.settings.brand || {}) },
          social: data.settings.social || DEFAULT_SETTINGS.social,
          faqs: Array.isArray(data.settings.faqs) ? data.settings.faqs : []
        });
      }
      setReviews(Array.isArray(data.reviews) ? data.reviews : []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load portfolio data.';
      setPortfolioError(msg);
    } finally {
      setLoadingPortfolio(false);
    }
  }, []);

  useEffect(() => {
    void refreshPortfolio();
  }, [refreshPortfolio]);

  const toggleCompare = useCallback(
    (projectId: string) => {
      setCompareIds((prev) => {
        if (prev.includes(projectId)) {
          return prev.filter((id) => id !== projectId);
        }
        if (prev.length >= 3) {
          pushToast('warning', 'Comparison Limit Reached', 'You can compare up to 3 ventures side-by-side.');
          return prev;
        }
        return [...prev, projectId];
      });
    },
    [pushToast]
  );

  const clearCompare = useCallback(() => {
    setCompareIds([]);
    setCompareOpen(false);
  }, []);

  const shortlistIds = useMemo(() => {
    if (isAuthenticated && user) {
      return user.ShortlistedProjectIDs || [];
    }
    return localShortlist;
  }, [isAuthenticated, user, localShortlist]);

  const toggleShortlist = useCallback(
    async (projectId: string) => {
      const exists = shortlistIds.includes(projectId);
      const next = exists ? shortlistIds.filter((id) => id !== projectId) : [...shortlistIds, projectId];

      if (isAuthenticated && user) {
        try {
          await updateProfile({ shortlistedProjectIDs: next });
          pushToast('info', exists ? 'Removed from Shortlist' : 'Saved to Your Shortlist');
        } catch (err) {
          pushToast('error', 'Shortlist Error', err instanceof Error ? err.message : 'Update failed.');
        }
      } else {
        setLocalShortlist(next);
        try {
          localStorage.setItem(STORAGE_KEYS.SHORTLIST_LOCAL, JSON.stringify(next));
        } catch {
          // ignore
        }
        pushToast('info', exists ? 'Removed from Shortlist' : 'Saved to Shortlist');
      }
    },
    [shortlistIds, isAuthenticated, user, updateProfile, pushToast]
  );

  const openInquiryModal = useCallback((project: Project | null, track: TrackType = 'DEMO') => {
    setInquiryModalState({ open: true, project, track });
  }, []);

  const closeInquiryModal = useCallback(() => {
    setInquiryModalState((prev) => ({ ...prev, open: false }));
  }, []);

  const value = useMemo<AppDataContextValue>(
    () => ({
      projects,
      settings,
      reviews,
      loadingPortfolio,
      portfolioError,
      refreshPortfolio,
      isDark,
      toggleTheme,
      tracking,
      compareIds,
      compareOpen,
      setCompareOpen,
      toggleCompare,
      clearCompare,
      shortlistIds,
      toggleShortlist,
      inquiryModalState,
      openInquiryModal,
      closeInquiryModal,
      aiDrawerOpen,
      setAiDrawerOpen,
      toasts,
      pushToast,
      dismissToast
    }),
    [
      projects,
      settings,
      reviews,
      loadingPortfolio,
      portfolioError,
      refreshPortfolio,
      isDark,
      toggleTheme,
      tracking,
      compareIds,
      compareOpen,
      toggleCompare,
      clearCompare,
      shortlistIds,
      toggleShortlist,
      inquiryModalState,
      openInquiryModal,
      closeInquiryModal,
      aiDrawerOpen,
      toasts,
      pushToast,
      dismissToast
    ]
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
};

export function useAppData(): AppDataContextValue {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error('useAppData must be used inside AppDataProvider');
  }
  return ctx;
}
