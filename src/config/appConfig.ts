/**
 * ============================================================================
 * Kaydiem Script Lab — Frontend Configuration & Formatting Utilities
 * File: src/config/appConfig.ts
 * Dependencies: src/types/index.ts
 * ============================================================================
 */

import type { BrandSettings } from '../types';

function readEnvVar(key: string): string {
  try {
    const meta = import.meta as unknown as { env?: Record<string, string | undefined> };
    return meta?.env?.[key]?.trim() || '';
  } catch {
    return '';
  }
}

export const GAS_WEBAPP_URL: string = readEnvVar('VITE_GAS_WEBAPP_URL');

export function isBackendConfigured(): boolean {
  return Boolean(GAS_WEBAPP_URL && /^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/i.test(GAS_WEBAPP_URL));
}

export const DEFAULT_BRAND: BrandSettings = {
  brandName: 'Kaydiem Script Lab',
  tagline: 'Turn technology into independently operated, highly automated businesses.',
  defaultCurrency: 'INR',
  currencySymbol: '₹',
  whatsappNumber: '966572652151',
  supportEmail: '',
  paymentInstructions:
    'Direct Bank / UPI transfer instructions are issued upon deal approval. Submit your UTR/Reference number inside the Partner Portal for deterministic verification.'
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'ksl_session_token',
  THEME_MODE: 'ksl_theme_mode',
  REFERRAL_CODE: 'ksl_captured_ref',
  UTM_PARAMS: 'ksl_captured_utm',
  SHORTLIST_LOCAL: 'ksl_local_shortlist'
} as const;

/**
 * Formats a numeric value deterministically according to currency (INR uses en-IN grouping).
 */
export function formatCurrency(amount: number | string | undefined | null, currency = 'INR'): string {
  const num = Number(amount ?? 0);
  if (!Number.isFinite(num)) return '₹0';
  const code = (currency || 'INR').toUpperCase();
  const locale = code === 'INR' ? 'en-IN' : 'en-US';
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: code,
      maximumFractionDigits: Number.isInteger(num) ? 0 : 2
    }).format(num);
  } catch {
    return `${code === 'INR' ? '₹' : code + ' '}${num.toLocaleString(locale)}`;
  }
}

/**
 * Formats an ISO or YYYY-MM-DD date cleanly.
 */
export function formatDate(value: string | undefined | null): string {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Formats an ISO timestamp with time cleanly.
 */
export function formatDateTime(value: string | undefined | null): string {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

/**
 * Builds a clean WhatsApp click-to-chat URL with encoded pitch text.
 */
export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const digits = (phoneNumber || DEFAULT_BRAND.whatsappNumber).replace(/[^\d]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
