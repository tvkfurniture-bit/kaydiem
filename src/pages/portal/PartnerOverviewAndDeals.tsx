/**
 * ============================================================================
 * Kaydiem Script Lab — Partner Portal Overview & My Deals Pages
 * File: src/pages/portal/PartnerOverviewAndDeals.tsx
 * Dependencies: DashboardLayout, CommonUI, AuthContext, AppDataContext, apiClient
 * ============================================================================
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  Briefcase,
  CheckCircle2,
  CheckSquare,
  ExternalLink,
  IndianRupee,
  MessageSquarePlus,
  Share2,
  Star
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import {
  DataTable,
  EmptyState,
  ErrorBanner,
  KpiCard,
  LoadingSkeleton,
  ModalDialog,
  StatusBadge,
  type DataTableColumn
} from '../../components/ui/CommonUI';
import { formatCurrency, formatDate, formatDateTime } from '../../config/appConfig';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../services/apiClient';
import type { Deal, Inquiry, PortalDataPayload } from '../../types';

/* ============================================================================
 * 1. PARTNER PORTAL OVERVIEW (/portal)
 * ============================================================================ */
export const PartnerOverviewPage: React.FC = () => {
  const { user } = useAuth();
  const { projects, settings, openInquiryModal, pushToast } = useAppData();

  const [portalData, setPortalData] = useState<PortalDataPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Partner Verified Review modal state
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewProjectId, setReviewProjectId] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewRole, setReviewRole] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const loadPortal = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiClient.getMyPortalData();
      setPortalData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load portal dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    document.title = `Partner Portal | ${settings.brand.brandName}`;
    void loadPortal();
  }, [settings.brand.brandName, loadPortal]);

  const projectMap = useMemo(() => {
    const map: Record<string, string> = {};
    projects.forEach((p) => {
      map[p.ProjectID] = p.ProjectName;
    });
    return map;
  }, [projects]);

  const metrics = useMemo(() => {
    if (!portalData) {
      return { activeDeals: 0, pendingTasks: 0, totalPayable: 0, unreadNotifs: 0 };
    }
    const activeDeals = portalData.deals.filter((d) => d.AgreementStatus !== 'TERMINATED').length;
    const pendingTasks = portalData.tasks.filter((t) => t.Status !== 'COMPLETED').length;
    const totalPayable = portalData.ledger.reduce(
      (sum, row) => sum + Number(row.PartnerPayableAmount || 0),
      0
    );
    const unreadNotifs = portalData.notifications.filter((n) => !n.IsRead).length;
    return { activeDeals, pendingTasks, totalPayable, unreadNotifs };
  }, [portalData]);

  const handleMarkRead = async (notificationId: string) => {
    try {
      await apiClient.markNotificationRead(notificationId);
      setPortalData((prev) =>
        prev
          ? {
              ...prev,
              notifications: prev.notifications.map((n) =>
                n.NotificationID === notificationId ? { ...n, IsRead: true } : n
              )
            }
          : prev
      );
    } catch (err) {
      pushToast('error', 'Update Failed', err instanceof Error ? err.message : 'Could not mark read.');
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewProjectId || !reviewComment.trim()) return;
    setSubmittingReview(true);
    try {
      await apiClient.submitPartnerReview({
        projectId: reviewProjectId,
        rating: reviewRating,
        comment: reviewComment.trim(),
        roleOrCompany: reviewRole.trim() || user?.CompanyOrAgency || 'Partner'
      });
      pushToast(
        'success',
        'Feedback Submitted',
        'Your review has been submitted for Admin verification.'
      );
      setReviewOpen(false);
      setReviewComment('');
    } catch (err) {
      pushToast('error', 'Review Error', err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <DashboardLayout
      mode="portal"
      title={`Welcome, ${user?.FullName || 'Partner'}`}
      subtitle="Track your active ventures, launch milestones, deal room documents, and settlements."
      actions={
        <button
          type="button"
          onClick={() => openInquiryModal(projects[0] || null, 'PARTNERSHIP')}
          className="btn-primary py-2 text-xs"
        >
          Apply for New Venture
        </button>
      }
    >
      {error && (
        <div className="mb-6">
          <ErrorBanner message={error} onRetry={() => void loadPortal()} />
        </div>
      )}

      {loading ? (
        <LoadingSkeleton rows={4} />
      ) : portalData ? (
        <div className="space-y-8">
          {/* KPI Strip */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard
              label="Active Deals"
              value={metrics.activeDeals}
              sublabel={`${portalData.inquiries.length} total inquiries`}
              icon={<Briefcase className="h-5 w-5" />}
              accent="blue"
            />
            <KpiCard
              label="Open Launch Tasks"
              value={metrics.pendingTasks}
              sublabel={`${portalData.tasks.length} total milestones`}
              icon={<CheckSquare className="h-5 w-5" />}
              accent="amber"
            />
            <KpiCard
              label="Partner Earnings Recorded"
              value={formatCurrency(metrics.totalPayable, settings.brand.defaultCurrency)}
              sublabel={`${portalData.ledger.length} ledger entries`}
              icon={<IndianRupee className="h-5 w-5" />}
              accent="emerald"
            />
            <KpiCard
              label="Referrals Tracked"
              value={portalData.referrals.length}
              sublabel={`Code: ${user?.ReferralCode || '—'}`}
              icon={<Share2 className="h-5 w-5" />}
              accent="slate"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Active Deals Progress */}
            <div className="space-y-4 lg:col-span-2">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Active Ventures &amp; Launch Progress
                </h2>
                <Link to="/portal/deals" className="text-xs font-semibold text-blue-600 hover:underline">
                  View All Deals →
                </Link>
              </div>

              {portalData.deals.length === 0 ? (
                <EmptyState
                  icon={<Briefcase className="h-6 w-6" />}
                  title="No Provisioned Deals Yet"
                  description="Once your inquiry or partnership application is approved by our team, your venture Deal Room and launch milestones will appear here."
                  action={
                    <div className="flex flex-wrap justify-center gap-3">
                      <Link to="/ventures" className="btn-secondary text-xs">
                        Browse Ventures
                      </Link>
                      <button
                        type="button"
                        onClick={() => openInquiryModal(projects[0] || null, 'PARTNERSHIP')}
                        className="btn-primary text-xs"
                      >
                        Submit Application
                      </button>
                    </div>
                  }
                />
              ) : (
                <div className="space-y-4">
                  {portalData.deals.map((deal) => (
                    <div key={deal.DealID} className="card-surface p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                              {deal.DealID}
                            </span>
                            <StatusBadge value={deal.AgreementStatus} />
                          </div>
                          <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                            {projectMap[deal.ProjectID] || deal.ProjectID}
                          </h3>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {deal.DealType.replace(/_/g, ' ')} • Territory: {deal.Territory || 'Global'} • Share: {deal.PartnerSharePct}%
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {deal.DriveFolderURL && (
                            <a
                              href={deal.DriveFolderURL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-secondary py-1.5 text-xs"
                            >
                              <span>Drive Deal Room</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                          <Link to="/portal/milestones" className="btn-primary py-1.5 text-xs">
                            <span>Milestones</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>

                      <div className="mt-4">
                        <div className="mb-1 flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-600 dark:text-slate-300">
                            Onboarding &amp; Launch Progress
                          </span>
                          <span className="font-mono font-bold text-slate-900 dark:text-white">
                            {deal.LaunchProgressPct}%
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                          <div
                            className="h-full rounded-full bg-emerald-500 transition-all"
                            style={{ width: `${Math.min(100, Math.max(0, deal.LaunchProgressPct))}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Partner Feedback Trigger */}
              {portalData.deals.length > 0 && (
                <div className="card-surface flex flex-wrap items-center justify-between gap-4 p-4">
                  <div className="flex items-center gap-3">
                    <MessageSquarePlus className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        Share Verified Partner Feedback
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Help future entrepreneurs evaluate our systems (published only after Admin verification).
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setReviewProjectId(portalData.deals[0]?.ProjectID || projects[0]?.ProjectID || '');
                      setReviewOpen(true);
                    }}
                    className="btn-secondary text-xs"
                  >
                    Write Review
                  </button>
                </div>
              )}
            </div>

            {/* Notification Centre */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  <Bell className="h-4 w-4 text-blue-600" />
                  <span>Notifications</span>
                  {metrics.unreadNotifs > 0 && (
                    <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      {metrics.unreadNotifs}
                    </span>
                  )}
                </h2>
              </div>

              <div className="card-surface divide-y divide-slate-100 dark:divide-slate-800">
                {portalData.notifications.length === 0 ? (
                  <p className="p-5 text-center text-xs text-slate-500">
                    No notifications yet. Activity updates will appear here.
                  </p>
                ) : (
                  portalData.notifications.slice(0, 6).map((n) => (
                    <div
                      key={n.NotificationID}
                      className={`p-4 ${!n.IsRead ? 'bg-blue-50/40 dark:bg-blue-950/20' : ''}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-bold text-slate-900 dark:text-white">{n.Title}</p>
                        <StatusBadge value={n.Type} />
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{n.Message}</p>
                      <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                        <span>{formatDateTime(n.CreatedAt)}</span>
                        {!n.IsRead && (
                          <button
                            type="button"
                            onClick={() => void handleMarkRead(n.NotificationID)}
                            className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline"
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            Mark Read
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Verified Review Submission Modal */}
      <ModalDialog
        open={reviewOpen}
        onClose={() => setReviewOpen(false)}
        title="Submit Verified Partner Review"
        subtitle="Only genuine reviews from registered partners are published after Admin verification."
        maxWidthClass="max-w-lg"
      >
        <form onSubmit={handleReviewSubmit} className="space-y-4">
          <div>
            <label htmlFor="rev-project" className="label-text">Venture *</label>
            <select
              id="rev-project"
              value={reviewProjectId}
              onChange={(e) => setReviewProjectId(e.target.value)}
              className="input-field"
              required
            >
              {projects.map((p) => (
                <option key={p.ProjectID} value={p.ProjectID}>
                  {p.ProjectName}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="rev-rating" className="label-text">Rating (1–5)</label>
              <div className="flex items-center gap-1.5 pt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setReviewRating(star)}
                    aria-label={`Rate ${star} stars`}
                    className={`p-1 ${star <= reviewRating ? 'text-amber-500' : 'text-slate-300'}`}
                  >
                    <Star className="h-5 w-5" fill={star <= reviewRating ? 'currentColor' : 'none'} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="rev-role" className="label-text">Role / Company</label>
              <input
                id="rev-role"
                type="text"
                value={reviewRole}
                onChange={(e) => setReviewRole(e.target.value)}
                placeholder="e.g., Founding Partner, Pune"
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label htmlFor="rev-comment" className="label-text">Your Experience *</label>
            <textarea
              id="rev-comment"
              rows={3}
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="Share honest feedback on product quality, onboarding, and support..."
              className="input-field"
              required
            />
          </div>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setReviewOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={submittingReview} className="btn-primary">
              {submittingReview ? 'Submitting...' : 'Submit for Verification'}
            </button>
          </div>
        </form>
      </ModalDialog>
    </DashboardLayout>
  );
};

/* ============================================================================
 * 2. MY DEALS & INQUIRIES (/portal/deals)
 * ============================================================================ */
export const PartnerDealsPage: React.FC = () => {
  const { projects, settings, openInquiryModal } = useAppData();
  const [portalData, setPortalData] = useState<PortalDataPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await apiClient.getMyPortalData();
      setPortalData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load deals.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    document.title = `My Deals & Inquiries | ${settings.brand.brandName}`;
    void loadData();
  }, [settings.brand.brandName, loadData]);

  const projectMap = useMemo(() => {
    const map: Record<string, string> = {};
    projects.forEach((p) => {
      map[p.ProjectID] = p.ProjectName;
    });
    return map;
  }, [projects]);

  const dealColumns: DataTableColumn<Deal>[] = [
    {
      key: 'id',
      header: 'Deal ID',
      searchableText: (r) => `${r.DealID} ${projectMap[r.ProjectID] || r.ProjectID}`,
      render: (r) => (
        <div>
          <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
            {r.DealID}
          </span>
          <p className="text-xs font-semibold text-slate-900 dark:text-white">
            {projectMap[r.ProjectID] || r.ProjectID}
          </p>
        </div>
      )
    },
    {
      key: 'type',
      header: 'Track / Terms',
      searchableText: (r) => `${r.DealType} ${r.Territory}`,
      render: (r) => (
        <div className="text-xs">
          <p className="font-semibold">{r.DealType.replace(/_/g, ' ')}</p>
          <p className="text-slate-500">
            Share: {r.PartnerSharePct}% • Buyout: {formatCurrency(r.BuyoutPrice, r.Currency)}
          </p>
        </div>
      )
    },
    {
      key: 'renewal',
      header: 'Renewal / Cycle',
      render: (r) => (
        <div className="text-xs">
          <p>{r.BillingCycle || '—'}</p>
          {r.NextRenewalDate && (
            <p className="text-slate-500">
              Due {formatDate(r.NextRenewalDate)} ({formatCurrency(r.RenewalAmount, r.Currency)})
            </p>
          )}
        </div>
      )
    },
    {
      key: 'status',
      header: 'Status & Progress',
      render: (r) => (
        <div className="space-y-1">
          <StatusBadge value={r.AgreementStatus} />
          <p className="font-mono text-[11px] text-slate-500">{r.LaunchProgressPct}% complete</p>
        </div>
      )
    },
    {
      key: 'room',
      header: 'Deal Room',
      render: (r) =>
        r.DriveFolderURL ? (
          <a
            href={r.DriveFolderURL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
          >
            <span>Open Drive</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        ) : (
          <span className="text-xs text-slate-400">Pending</span>
        )
    }
  ];

  const inquiryColumns: DataTableColumn<Inquiry>[] = [
    {
      key: 'id',
      header: 'Inquiry ID',
      searchableText: (r) => `${r.InquiryID} ${projectMap[r.ProjectID] || r.ProjectID} ${r.TrackType}`,
      render: (r) => (
        <div>
          <span className="font-mono text-xs font-bold">{r.InquiryID}</span>
          <p className="text-xs text-slate-500">{projectMap[r.ProjectID] || r.ProjectID}</p>
        </div>
      )
    },
    {
      key: 'track',
      header: 'Track & Territory',
      searchableText: (r) => `${r.TrackType} ${r.TargetTerritory}`,
      render: (r) => (
        <div className="text-xs">
          <p className="font-semibold">{r.TrackType}</p>
          <p className="text-slate-500">{r.TargetTerritory || 'Global'}</p>
        </div>
      )
    },
    {
      key: 'demo',
      header: 'Scheduled Demo',
      render: (r) => <span className="text-xs">{formatDateTime(r.ScheduledDemoAt)}</span>
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <StatusBadge value={r.Status} />
    },
    {
      key: 'created',
      header: 'Submitted',
      render: (r) => <span className="text-xs text-slate-500">{formatDate(r.CreatedAt)}</span>
    }
  ];

  return (
    <DashboardLayout
      mode="portal"
      title="My Deals & Inquiries"
      subtitle="Review all provisioned venture deals and live status of submitted applications."
      actions={
        <button
          type="button"
          onClick={() => openInquiryModal(projects[0] || null, 'DEMO')}
          className="btn-primary py-2 text-xs"
        >
          New Inquiry / Demo
        </button>
      }
    >
      {error && (
        <div className="mb-6">
          <ErrorBanner message={error} onRetry={() => void loadData()} />
        </div>
      )}

      {loading ? (
        <LoadingSkeleton rows={4} />
      ) : portalData ? (
        <div className="space-y-10">
          <section className="space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Provisioned Partnerships &amp; Buyout Deals
            </h2>
            <DataTable
              rows={portalData.deals}
              columns={dealColumns}
              rowKey={(r) => r.DealID}
              searchPlaceholder="Search deals by ID or venture..."
              emptyTitle="No Approved Deals Yet"
              emptyDescription="Approved partnerships and turnkey buyouts will appear here with Deal Room links."
            />
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Submitted Applications &amp; Demo Requests
            </h2>
            <DataTable
              rows={portalData.inquiries}
              columns={inquiryColumns}
              rowKey={(r) => r.InquiryID}
              searchPlaceholder="Search inquiries..."
              emptyTitle="No Inquiries Submitted"
              emptyDescription="Apply for a venture partnership or book a live demo to track progress here."
            />
          </section>
        </div>
      ) : null}
    </DashboardLayout>
  );
};
