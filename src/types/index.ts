/**
 * ============================================================================
 * Kaydiem Script Lab — Domain & API Type Definitions
 * File: src/types/index.ts
 * ============================================================================
 */

export type UserRole = 'GUEST' | 'APPLICANT' | 'PARTNER' | 'ADMIN';
export type UserStatus = 'ACTIVE' | 'PENDING' | 'SUSPENDED';

export type PartnershipAvailability =
  | 'OPEN_FOR_PARTNER'
  | 'WAITLIST'
  | 'CLOSED'
  | 'BUYOUT_ONLY';

export type TrackType = 'DEMO' | 'PARTNERSHIP' | 'BUYOUT' | 'AGENCY_LICENSE';

export type InquiryStatus =
  | 'NEW'
  | 'QUALIFIED'
  | 'DEMO_SCHEDULED'
  | 'DUE_DILIGENCE'
  | 'APPROVED'
  | 'REJECTED'
  | 'ARCHIVED';

export type DealType = 'FOUNDING_PARTNER' | 'TURNKEY_BUYOUT' | 'REGIONAL_LICENSE';
export type AgreementStatus = 'PENDING_NDA' | 'SIGNED' | 'ACTIVE' | 'COMPLETED' | 'TERMINATED';
export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'SUBMITTED' | 'COMPLETED';

export type LedgerEntryType =
  | 'BUYOUT_PAYMENT'
  | 'MONTHLY_SETTLEMENT'
  | 'REFERRAL_CREDIT'
  | 'SUPPORT_RETAINER';

export type PaymentStatus = 'RECORDED' | 'VERIFIED' | 'PAYOUT_PENDING' | 'PAID';
export type DocAccessLevel = 'PUBLIC' | 'REGISTERED' | 'PARTNER_ONLY' | 'ADMIN_ONLY';

/**
 * Matches all 31 columns of Google Sheet Data.csv + parsed helper arrays.
 */
export interface Project {
  ProjectID: string;
  ProjectName: string;
  Slug: string;
  Category: string;
  Tagline: string;
  ShortDescription: string;
  FullDescription: string;
  Problem: string;
  Solution: string;
  FeaturesJSON: string;
  TargetCustomers: string;
  BusinessModel: string;
  RevenueStreamsJSON: string;
  DevelopmentStatus: string;
  ReadinessLabel: string;
  TechnologyStack: string;
  FounderContribution: string;
  PartnerContribution: string;
  PartnershipAvailability: PartnershipAvailability | string;
  ProfitShare: string;
  LaunchMilestonesJSON: string;
  RiskNotes: string;
  ImageURL: string;
  DemoURL: string;
  WebsiteURL: string;
  IsFeatured: boolean;
  IsPublic: boolean;
  DisplayOrder: number;
  LastUpdated: string;
  BuyURL: string;
  Price: string;
  Features: string[];
  RevenueStreams: string[];
  LaunchMilestones: string[];
}

export interface User {
  UserID: string;
  FullName: string;
  Email: string;
  Phone: string;
  Role: UserRole;
  CompanyOrAgency: string;
  CityCountry: string;
  ReferralCode: string;
  ReferredByCode: string;
  ShortlistedProjectIDs: string[];
  Status: UserStatus;
  CreatedAt: string;
  LastLoginAt: string;
}

export interface Inquiry {
  InquiryID: string;
  ProjectID: string;
  UserID: string;
  ApplicantName: string;
  ApplicantEmail: string;
  ApplicantPhone: string;
  TrackType: TrackType;
  ExperienceSummary: string;
  TargetTerritory: string;
  BudgetRange: string;
  Status: InquiryStatus;
  ScheduledDemoAt: string;
  CalendarEventID: string;
  MeetLink: string;
  ReferralCodeUsed: string;
  UtmSource: string;
  UtmMedium: string;
  UtmCampaign: string;
  FollowUpCount: number;
  LastFollowUpAt: string;
  AISummary?: string;
  AdminNotes?: string;
  CreatedAt: string;
  UpdatedAt: string;
}

export interface Deal {
  DealID: string;
  InquiryID: string;
  ProjectID: string;
  PartnerUserID: string;
  DealType: DealType;
  PartnerSharePct: number;
  BuyoutPrice: number;
  Currency: string;
  Territory: string;
  DriveFolderURL: string;
  AgreementStatus: AgreementStatus;
  LaunchProgressPct: number;
  BillingCycle: string;
  NextRenewalDate: string;
  RenewalAmount: number;
  AutoRemind: boolean;
  LastReminderAt: string;
  ApprovedByAdminID: string;
  StartDate: string;
  CreatedAt: string;
}

export interface MilestoneTask {
  TaskID: string;
  DealID: string;
  AssignedUserID: string;
  Title: string;
  Description: string;
  PhaseLabel: string;
  DueDate: string;
  Status: TaskStatus;
  EvidenceURL: string;
  CompletedAt: string;
}

export interface DealDocument {
  DocID: string;
  ProjectID: string;
  DealID: string;
  Title: string;
  DocCategory: string;
  DriveFileID: string;
  AccessLevel: DocAccessLevel;
  FileURL: string;
  UploadedAt: string;
}

export interface LedgerEntry {
  LedgerID: string;
  DealID: string;
  PartnerUserID: string;
  ProjectID: string;
  PeriodLabel: string;
  EntryType: LedgerEntryType;
  GrossRevenue: number;
  DirectCosts: number;
  NetDistributableProfit: number;
  PartnerSharePctApplied: number;
  PartnerPayableAmount: number;
  Currency: string;
  PaymentStatus: PaymentStatus;
  PaymentReference: string;
  VerifiedByAdminID: string;
  CreatedAt: string;
}

export interface LedgerSummary {
  totalGrossRevenue: number;
  totalDirectCosts: number;
  totalNetDistributableProfit: number;
  totalPartnerPayable: number;
  totalVerifiedPaid: number;
  totalPendingPayout: number;
}

export interface ReferralRecord {
  ReferralID: string;
  ReferrerUserID: string;
  ReferralCode: string;
  ReferredInquiryID: string;
  ReferredUserID: string;
  Status: string;
  RewardNote: string;
  CreatedAt: string;
}

export interface AppNotification {
  NotificationID: string;
  UserID: string;
  Title: string;
  Message: string;
  Type: 'INFO' | 'ACTION_REQUIRED' | 'SUCCESS' | 'ALERT';
  LinkPath: string;
  IsRead: boolean;
  CreatedAt: string;
}

export interface SupportTicket {
  TicketID: string;
  UserID: string;
  DealID: string;
  Subject: string;
  Category: string;
  Priority: string;
  Message: string;
  AdminReply: string;
  Status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  CreatedAt: string;
  UpdatedAt: string;
}

export interface VerifiedReview {
  ReviewID: string;
  ProjectID: string;
  UserID: string;
  AuthorName: string;
  RoleOrCompany: string;
  Rating: number;
  Comment: string;
  IsVerified: boolean;
  IsPublic: boolean;
  ApprovedByAdminID: string;
  CreatedAt: string;
}

export interface AuditLogEntry {
  LogID: string;
  Timestamp: string;
  ActorUserID: string;
  ActorRole: string;
  Action: string;
  TargetEntity: string;
  TargetID: string;
  DetailsJSON: string;
  Outcome: 'SUCCESS' | 'DENIED' | 'ERROR';
}

export interface AutomationJob {
  JobID: string;
  AutomationID: string;
  PayloadJSON: string;
  Status: 'COMPLETED' | 'FAILED' | 'RETRY_NEEDED';
  ErrorMessage: string;
  ExecutedAt: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface BrandSettings {
  brandName: string;
  tagline?: string;
  defaultCurrency: string;
  currencySymbol: string;
  whatsappNumber: string;
  supportEmail?: string;
  paymentInstructions?: string;
}

export interface SocialLinks {
  whatsapp?: string;
  linkedin?: string;
  x?: string;
  youtube?: string;
  instagram?: string;
}

export interface PublicSettings {
  brand: BrandSettings;
  social: SocialLinks;
  faqs: FaqItem[];
}

export interface PublicPortfolioPayload {
  projects: Project[];
  settings: PublicSettings;
  reviews: VerifiedReview[];
}

export interface PortalDataPayload {
  inquiries: Inquiry[];
  deals: Deal[];
  tasks: MilestoneTask[];
  documents: DealDocument[];
  ledger: LedgerEntry[];
  referrals: ReferralRecord[];
  notifications: AppNotification[];
  tickets: SupportTicket[];
}

export interface AdminOverviewBundle {
  projects: Project[];
  inquiries: Inquiry[];
  users: User[];
  deals: Deal[];
  ledgerSummary: LedgerSummary;
  tickets: SupportTicket[];
  referrals: ReferralRecord[];
}

export interface AdminOperationsBundle {
  deals: Deal[];
  tasks: MilestoneTask[];
  documents: DealDocument[];
  tickets: SupportTicket[];
  referrals: ReferralRecord[];
}

export interface AdminAutomationBundle {
  auditLogs: AuditLogEntry[];
  automationJobs: AutomationJob[];
  telemetry: {
    gmailRemainingDailyQuota: number;
    geminiConfigured: boolean;
    driveRootConfigured: boolean;
    driveBackupConfigured: boolean;
  };
}

export interface ApiResponse<T> {
  ok: boolean;
  code: string;
  message: string;
  data: T;
  meta?: {
    brand: string;
    apiVersion: string;
    timestamp: string;
  };
}

export interface ROICalculationInput {
  activeClients: number;
  monthlyFeePerClient: number;
  newClientsPerMonth: number;
  onboardingFeePerClient: number;
  monthlyOperatingCost: number;
  partnerSharePct: number;
  buyoutPrice: number;
}

export interface ROICalculationOutput {
  monthlyRecurringRevenue: number;
  monthlyOnboardingRevenue: number;
  totalMonthlyGrossRevenue: number;
  monthlyOperatingCost: number;
  monthlyNetDistributableProfit: number;
  partnerMonthlyEarnings: number;
  founderMonthlyShare: number;
  annualizedPartnerEarnings: number;
  estimatedBuyoutPaybackMonths: number | null;
}
