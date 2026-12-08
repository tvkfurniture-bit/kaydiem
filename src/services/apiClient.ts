/**
 * ============================================================================
 * Kaydiem Script Lab — Google Apps Script API Client
 * File: src/services/apiClient.ts
 * Dependencies: src/types/index.ts, src/config/appConfig.ts
 * ============================================================================
 */

import { GAS_WEBAPP_URL, isBackendConfigured, STORAGE_KEYS } from '../config/appConfig';
import type {
  AdminAutomationBundle,
  AdminOperationsBundle,
  AdminOverviewBundle,
  ApiResponse,
  Deal,
  DealDocument,
  Inquiry,
  LedgerEntry,
  LedgerSummary,
  MilestoneTask,
  PortalDataPayload,
  Project,
  PublicPortfolioPayload,
  SupportTicket,
  User,
  VerifiedReview
} from '../types';

export class ApiClientError extends Error {
  public readonly code: string;

  constructor(code: string, message: string) {
    super(message);
    this.name = 'ApiClientError';
    this.code = code;
  }
}

export function getStoredToken(): string {
  try {
    return sessionStorage.getItem(STORAGE_KEYS.AUTH_TOKEN) || '';
  } catch {
    return '';
  }
}

export function setStoredToken(token: string): void {
  try {
    if (token) {
      sessionStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
    } else {
      sessionStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    }
  } catch {
    // Ignore storage unavailability in restricted contexts
  }
}

async function apiPost<T>(action: string, payload: Record<string, unknown> = {}, includeToken = true): Promise<T> {
  if (!isBackendConfigured()) {
    throw new ApiClientError(
      'CONFIG_ERROR',
      'Google Apps Script Web App URL (VITE_GAS_WEBAPP_URL) is not configured.'
    );
  }

  const token = includeToken ? getStoredToken() : '';

  let response: Response;
  try {
    // Use text/plain to prevent CORS preflight OPTIONS requests, which GAS does not support
    response = await fetch(GAS_WEBAPP_URL, {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify({
        action,
        token,
        payload
      })
    });
  } catch (err) {
    throw new ApiClientError(
      'NETWORK_ERROR',
      err instanceof Error ? `Network error: ${err.message}` : 'Unable to reach backend service.'
    );
  }

  let parsed: ApiResponse<T>;
  try {
    parsed = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new ApiClientError('SERVER_ERROR', 'Received an invalid response from the backend service.');
  }

  if (!parsed || !parsed.ok) {
    const code = parsed?.code || 'SERVER_ERROR';
    if (code === 'UNAUTHORIZED') {
      setStoredToken('');
    }
    throw new ApiClientError(code, parsed?.message || 'Request failed.');
  }

  return parsed.data;
}

async function apiGetPublic<T>(action: string, params: Record<string, string> = {}): Promise<T> {
  if (!isBackendConfigured()) {
    throw new ApiClientError(
      'CONFIG_ERROR',
      'Google Apps Script Web App URL (VITE_GAS_WEBAPP_URL) is not configured.'
    );
  }

  const query = new URLSearchParams({ action, ...params });
  let response: Response;
  try {
    response = await fetch(`${GAS_WEBAPP_URL}?${query.toString()}`, {
      method: 'GET',
      redirect: 'follow'
    });
  } catch (err) {
    throw new ApiClientError(
      'NETWORK_ERROR',
      err instanceof Error ? `Network error: ${err.message}` : 'Unable to reach backend service.'
    );
  }

  let parsed: ApiResponse<T>;
  try {
    parsed = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new ApiClientError('SERVER_ERROR', 'Received an invalid JSON response from backend.');
  }

  if (!parsed || !parsed.ok) {
    throw new ApiClientError(parsed?.code || 'SERVER_ERROR', parsed?.message || 'Failed to load public data.');
  }
  return parsed.data;
}

export const apiClient = {
  // -------------------------------------------------------------------------
  // PUBLIC ENDPOINTS
  // -------------------------------------------------------------------------
  getPublicPortfolio: () => apiGetPublic<PublicPortfolioPayload>('getPublicPortfolio'),

  getPublicProjectBySlug: (slug: string) =>
    apiGetPublic<{ project: Project; reviews: VerifiedReview[] }>('getPublicProjectBySlug', { slug }),

  submitInquiry: (payload: {
    projectId: string;
    applicantName: string;
    applicantEmail: string;
    applicantPhone: string;
    trackType: string;
    experienceSummary?: string;
    targetTerritory?: string;
    budgetRange?: string;
    preferredDemoAt?: string;
    referralCodeUsed?: string;
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
  }) =>
    apiPost<{
      inquiryId: string;
      status: string;
      calendarStatus: string;
      scheduledDemoAt: string;
      emailDispatched: boolean;
    }>('submitInquiry', payload, true),

  publicAiAdvisor: (payload: { question: string; clientHint?: string }) =>
    apiPost<{ mode: string; answer: string }>('publicAiAdvisor', payload, false),

  register: (payload: {
    fullName: string;
    email: string;
    phone?: string;
    password: string;
    companyOrAgency?: string;
    cityCountry?: string;
    referredByCode?: string;
  }) =>
    apiPost<{ token: string; expiresAt: string; user: User }>(
      'register',
      { ...payload, userAgentHint: navigator.userAgent.slice(0, 100) },
      false
    ),

  login: (payload: { email: string; password: string }) =>
    apiPost<{ token: string; expiresAt: string; user: User }>(
      'login',
      { ...payload, userAgentHint: navigator.userAgent.slice(0, 100) },
      false
    ),

  logout: () => apiPost<{ loggedOut: boolean }>('logout', {}, true),

  bootstrapAdmin: (payload: {
    bootstrapSecret: string;
    fullName: string;
    email: string;
    password: string;
    phone?: string;
    cityCountry?: string;
  }) =>
    apiPost<{ token: string; expiresAt: string; user: User }>(
      'bootstrapAdmin',
      { ...payload, userAgentHint: navigator.userAgent.slice(0, 100) },
      false
    ),

  // -------------------------------------------------------------------------
  // AUTHENTICATED PARTNER / APPLICANT ENDPOINTS
  // -------------------------------------------------------------------------
  getSessionUser: () => apiPost<{ user: User }>('getSessionUser', {}, true),

  updateOwnProfile: (payload: {
    fullName?: string;
    phone?: string;
    companyOrAgency?: string;
    cityCountry?: string;
    shortlistedProjectIDs?: string[];
  }) => apiPost<{ user: User }>('updateOwnProfile', payload, true),

  changeOwnPassword: (payload: { currentPassword: string; newPassword: string }) =>
    apiPost<{ changed: boolean }>('changeOwnPassword', payload, true),

  getMyPortalData: () => apiPost<PortalDataPayload>('getMyPortalData', {}, true),

  updateMyTaskStatus: (payload: { taskId: string; status: string; evidenceUrl?: string }) =>
    apiPost<{ task: MilestoneTask }>('updateMyTaskStatus', payload, true),

  submitSupportTicket: (payload: {
    subject: string;
    category: string;
    priority: string;
    message: string;
    dealId?: string;
  }) => apiPost<{ ticket: SupportTicket }>('submitSupportTicket', payload, true),

  markNotificationRead: (notificationId: string) =>
    apiPost<{ notification: unknown }>('markNotificationRead', { notificationId }, true),

  submitPartnerReview: (payload: {
    projectId: string;
    rating: number;
    comment: string;
    roleOrCompany?: string;
  }) => apiPost<{ review: VerifiedReview }>('submitPartnerReview', payload, true),

  partnerSubmitPaymentReference: (payload: { ledgerId: string; paymentReference: string }) =>
    apiPost<{ entry: LedgerEntry }>('partnerSubmitPaymentReference', payload, true),

  // -------------------------------------------------------------------------
  // ADMIN COMMAND CENTRE ENDPOINTS
  // -------------------------------------------------------------------------
  adminSetupDatabase: () => apiPost<Record<string, unknown>>('adminSetupDatabase', {}, true),

  adminGetOverviewBundle: () => apiPost<AdminOverviewBundle>('adminGetOverviewBundle', {}, true),

  adminListProjects: () => apiPost<{ projects: Project[] }>('adminListProjects', {}, true),

  adminSaveProject: (payload: Partial<Project>) =>
    apiPost<{ project: Project }>('adminSaveProject', payload as Record<string, unknown>, true),

  adminDeleteProject: (projectId: string) =>
    apiPost<{ deleted: boolean; projectId: string }>('adminDeleteProject', { projectId }, true),

  adminListUsers: () => apiPost<{ users: User[] }>('adminListUsers', {}, true),

  adminUpdateUser: (payload: { userId: string; role?: string; status?: string }) =>
    apiPost<{ user: User }>('adminUpdateUser', payload, true),

  adminListInquiries: () => apiPost<{ inquiries: Inquiry[] }>('adminListInquiries', {}, true),

  adminUpdateInquiry: (payload: {
    inquiryId: string;
    status?: string;
    adminNotes?: string;
    scheduleDemoAt?: string;
  }) => apiPost<{ inquiry: Inquiry }>('adminUpdateInquiry', payload, true),

  adminApproveAndProvisionDeal: (payload: {
    inquiryId: string;
    dealType: string;
    partnerSharePct: number;
    buyoutPrice: number;
    currency?: string;
    territory?: string;
    billingCycle?: string;
    nextRenewalDate?: string;
    renewalAmount?: number;
    autoRemind?: boolean;
  }) =>
    apiPost<{ deal: Deal; tasksCreated: number; driveProvisioned: boolean }>(
      'adminApproveAndProvisionDeal',
      payload,
      true
    ),

  adminGetOperationsBundle: () => apiPost<AdminOperationsBundle>('adminGetOperationsBundle', {}, true),

  adminUpdateDeal: (payload: {
    dealId: string;
    agreementStatus?: string;
    driveFolderUrl?: string;
    nextRenewalDate?: string;
    renewalAmount?: number;
    autoRemind?: boolean;
  }) => apiPost<{ deal: Deal }>('adminUpdateDeal', payload, true),

  adminSaveTask: (payload: {
    taskId?: string;
    dealId?: string;
    title?: string;
    description?: string;
    phaseLabel?: string;
    dueDate?: string;
    status?: string;
  }) => apiPost<{ task: MilestoneTask }>('adminSaveTask', payload, true),

  adminSaveDocument: (payload: {
    projectId?: string;
    dealId?: string;
    title: string;
    docCategory: string;
    fileUrl: string;
    driveFileId?: string;
    accessLevel: string;
  }) => apiPost<{ document: DealDocument }>('adminSaveDocument', payload, true),

  adminReplyTicket: (payload: { ticketId: string; adminReply: string; status: string }) =>
    apiPost<{ ticket: SupportTicket }>('adminReplyTicket', payload, true),

  adminListLedger: () =>
    apiPost<{ entries: LedgerEntry[]; summary: LedgerSummary }>('adminListLedger', {}, true),

  adminRecordLedgerEntry: (payload: {
    dealId: string;
    periodLabel: string;
    entryType: string;
    grossRevenue: number;
    directCosts: number;
    partnerSharePct?: number;
    paymentReference?: string;
  }) => apiPost<{ entry: LedgerEntry }>('adminRecordLedgerEntry', payload, true),

  adminVerifyOrPayLedgerEntry: (payload: {
    ledgerId: string;
    paymentStatus: string;
    paymentReference?: string;
  }) => apiPost<{ entry: LedgerEntry }>('adminVerifyOrPayLedgerEntry', payload, true),

  adminListReviews: () => apiPost<{ reviews: VerifiedReview[] }>('adminListReviews', {}, true),

  adminModerateReview: (payload: { reviewId: string; isVerified: boolean; isPublic: boolean }) =>
    apiPost<{ review: VerifiedReview }>('adminModerateReview', payload, true),

  adminGetSettings: () =>
    apiPost<{ settings: Array<{ Key: string; Group: string; Value: unknown; UpdatedAt: string }> }>(
      'adminGetSettings',
      {},
      true
    ),

  adminSaveSetting: (payload: { key: string; group: string; value: unknown }) =>
    apiPost<{ setting: unknown }>('adminSaveSetting', payload, true),

  adminGetAutomationAndAudit: () =>
    apiPost<AdminAutomationBundle>('adminGetAutomationAndAudit', {}, true),

  adminRunDailyAutomationNow: () =>
    apiPost<{ prunedSessions: number; followupsSent: number; renewalRemindersSent: number }>(
      'adminRunDailyAutomationNow',
      {},
      true
    ),

  adminRunWeeklyBackupNow: () => apiPost<{ triggered: boolean }>('adminRunWeeklyBackupNow', {}, true),

  adminSendCampaignEmailBatch: (payload: { segment: string; subject: string; htmlBody: string }) =>
    apiPost<{ segment: string; attempted: number; sentCount: number; remainingDailyQuota: number }>(
      'adminSendCampaignEmailBatch',
      payload,
      true
    ),

  adminRunAiAssistant: (payload: { task: string; contextText: string }) =>
    apiPost<{ task: string; output: string }>('adminRunAiAssistant', payload, true),

  adminExportSnapshot: () =>
    apiPost<{ exportedAt: string; snapshot: Record<string, unknown[]> }>('adminExportSnapshot', {}, true)
};
