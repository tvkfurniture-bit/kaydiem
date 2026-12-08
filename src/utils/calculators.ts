/**
 * ============================================================================
 * Kaydiem Script Lab — Deterministic Calculators & Validation Utilities
 * File: src/utils/calculators.ts
 * Dependencies: src/types/index.ts
 * ============================================================================
 */

import type {
  LedgerEntryType,
  Project,
  ROICalculationInput,
  ROICalculationOutput
} from '../types';

export function roundCurrency(value: number): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  return Math.round((num + Number.EPSILON) * 100) / 100;
}

/**
 * Pure deterministic Venture ROI & Profit-Share simulator.
 * Zero randomness or fabricated guarantees—purely models user-supplied inputs.
 */
export function calculateROIProjection(input: ROICalculationInput): ROICalculationOutput {
  const activeClients = Math.max(0, Math.floor(Number(input.activeClients) || 0));
  const monthlyFee = Math.max(0, Number(input.monthlyFeePerClient) || 0);
  const newClients = Math.max(0, Math.floor(Number(input.newClientsPerMonth) || 0));
  const onboardingFee = Math.max(0, Number(input.onboardingFeePerClient) || 0);
  const operatingCost = Math.max(0, Number(input.monthlyOperatingCost) || 0);
  const sharePct = Math.min(100, Math.max(0, Number(input.partnerSharePct) || 0));
  const buyoutPrice = Math.max(0, Number(input.buyoutPrice) || 0);

  const monthlyRecurringRevenue = roundCurrency(activeClients * monthlyFee);
  const monthlyOnboardingRevenue = roundCurrency(newClients * onboardingFee);
  const totalMonthlyGrossRevenue = roundCurrency(monthlyRecurringRevenue + monthlyOnboardingRevenue);
  const monthlyNetDistributableProfit = Math.max(0, roundCurrency(totalMonthlyGrossRevenue - operatingCost));

  const partnerMonthlyEarnings = roundCurrency(monthlyNetDistributableProfit * (sharePct / 100));
  const founderMonthlyShare = roundCurrency(monthlyNetDistributableProfit - partnerMonthlyEarnings);
  const annualizedPartnerEarnings = roundCurrency(partnerMonthlyEarnings * 12);

  // For Turnkey Buyout (100% owner keeps entire monthly net distributable profit)
  const estimatedBuyoutPaybackMonths =
    buyoutPrice > 0 && monthlyNetDistributableProfit > 0
      ? Math.round((buyoutPrice / monthlyNetDistributableProfit) * 10) / 10
      : null;

  return {
    monthlyRecurringRevenue,
    monthlyOnboardingRevenue,
    totalMonthlyGrossRevenue,
    monthlyOperatingCost: roundCurrency(operatingCost),
    monthlyNetDistributableProfit,
    partnerMonthlyEarnings,
    founderMonthlyShare,
    annualizedPartnerEarnings,
    estimatedBuyoutPaybackMonths
  };
}

/**
 * Exact client-side mirror of backend/LedgerService.gs calculateDeterministicSettlement.
 */
export function calculateDeterministicLedgerSettlement(
  grossRevenue: number,
  directCosts: number,
  partnerSharePct: number,
  entryType: LedgerEntryType
) {
  const gross = Math.max(0, roundCurrency(Number(grossRevenue) || 0));
  const costs = Math.max(0, roundCurrency(Number(directCosts) || 0));
  const pct = Math.min(100, Math.max(0, Number(partnerSharePct) || 0));
  const netDistributableProfit = Math.max(0, roundCurrency(gross - costs));

  let partnerPayableAmount = 0;
  if (entryType === 'MONTHLY_SETTLEMENT') {
    partnerPayableAmount = roundCurrency(netDistributableProfit * (pct / 100));
  } else if (entryType === 'REFERRAL_CREDIT') {
    partnerPayableAmount = gross;
  }

  return {
    grossRevenue: gross,
    directCosts: costs,
    netDistributableProfit,
    partnerSharePctApplied: pct,
    partnerPayableAmount
  };
}

/**
 * Extracts numeric percentage from strings like "40% Net Distributable Profit".
 */
export function extractPercentageFromProfitShare(profitShareText: string | undefined, fallback = 40): number {
  if (!profitShareText) return fallback;
  const match = String(profitShareText).match(/(\d+(?:\.\d+)?)\s*%/);
  if (!match) return fallback;
  const pct = Number(match[1]);
  return Number.isFinite(pct) && pct >= 0 && pct <= 100 ? pct : fallback;
}

/**
 * Attempts to extract a numeric buyout price from Price or BusinessModel (e.g. "₹2,24,999").
 */
export function extractBuyoutPriceFromProject(project: Partial<Project> | undefined): number {
  if (!project) return 0;
  const sources = [project.Price || '', project.BusinessModel || '', project.FullDescription || ''];
  for (const src of sources) {
    const match = String(src).match(/₹\s*([\d,]{4,12})/);
    if (match) {
      const cleaned = Number(match[1].replace(/,/g, ''));
      if (Number.isFinite(cleaned) && cleaned >= 1000) {
        return cleaned;
      }
    }
  }
  return 0;
}

export function isValidEmail(email: string): boolean {
  const s = String(email || '').trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) && s.length <= 160;
}

export function isValidHttpUrl(url: string): boolean {
  const s = String(url || '').trim();
  if (!s) return true;
  return /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(s);
}

export interface CapturedTrackingParams {
  referralCode: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
}

/**
 * Reads referral and UTM tracking parameters from URL search or hash query string.
 */
export function extractTrackingParams(urlSearch: string, urlHash: string): CapturedTrackingParams {
  const combined = new URLSearchParams(urlSearch);
  if (urlHash && urlHash.includes('?')) {
    const hashQuery = urlHash.split('?')[1];
    const hashParams = new URLSearchParams(hashQuery);
    hashParams.forEach((val, key) => {
      if (!combined.has(key)) combined.set(key, val);
    });
  }

  return {
    referralCode: (combined.get('ref') || '').trim().toUpperCase(),
    utmSource: (combined.get('utm_source') || '').trim(),
    utmMedium: (combined.get('utm_medium') || '').trim(),
    utmCampaign: (combined.get('utm_campaign') || '').trim()
  };
}
