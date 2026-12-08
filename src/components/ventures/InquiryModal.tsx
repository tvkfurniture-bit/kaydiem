/**
 * ============================================================================
 * Kaydiem Script Lab — Multi-Track Venture Inquiry & Demo Booking Modal
 * File: src/components/ventures/InquiryModal.tsx
 * Dependencies: types, appConfig, calculators, apiClient, AuthContext,
 *               AppDataContext, CommonUI
 * ============================================================================
 */

import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppUrl } from '../../config/appConfig';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../services/apiClient';
import type { TrackType } from '../../types';
import { isValidEmail } from '../../utils/calculators';
import { ModalDialog, StatusBadge } from '../ui/CommonUI';

const TRACK_OPTIONS: Array<{ value: TrackType; label: string; desc: string }> = [
  { value: 'DEMO', label: 'Live Product Demo', desc: '5–15 min walkthrough with founder' },
  { value: 'PARTNERSHIP', label: 'Founding Partnership', desc: 'Revenue / profit-share launch' },
  { value: 'BUYOUT', label: 'Turnkey IP Buyout', desc: '100% full codebase acquisition' },
  { value: 'AGENCY_LICENSE', label: 'Agency / Regional License', desc: 'Resell to existing SMB clients' }
];

export const InquiryModal: React.FC = () => {
  const { user } = useAuth();
  const {
    projects,
    settings,
    tracking,
    inquiryModalState,
    closeInquiryModal,
    pushToast
  } = useAppData();

  const [projectId, setProjectId] = useState('');
  const [trackType, setTrackType] = useState<TrackType>('DEMO');
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [targetTerritory, setTargetTerritory] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [preferredDemoLocal, setPreferredDemoLocal] = useState('');
  const [experienceSummary, setExperienceSummary] = useState('');
  const [referralCodeUsed, setReferralCodeUsed] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [receipt, setReceipt] = useState<{
    inquiryId: string;
    status: string;
    calendarStatus: string;
    scheduledDemoAt: string;
    emailDispatched: boolean;
  } | null>(null);

  useEffect(() => {
    if (!inquiryModalState.open) return;
    setErrorMsg('');
    setReceipt(null);
    setTrackType(inquiryModalState.track || 'DEMO');
    setProjectId(
      inquiryModalState.project?.ProjectID || projects[0]?.ProjectID || ''
    );
    if (user) {
      setApplicantName((prev) => prev || user.FullName || '');
      setApplicantEmail((prev) => prev || user.Email || '');
      setApplicantPhone((prev) => prev || user.Phone || '');
      setTargetTerritory((prev) => prev || user.CityCountry || '');
    }
    if (tracking.referralCode) {
      setReferralCodeUsed(tracking.referralCode);
    }
  }, [inquiryModalState.open, inquiryModalState.project, inquiryModalState.track, projects, user, tracking.referralCode]);

  const selectedProject = projects.find((p) => p.ProjectID === projectId) || inquiryModalState.project;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!projectId) {
      setErrorMsg('Please select a venture from the portfolio.');
      return;
    }
    if (!applicantName.trim()) {
      setErrorMsg('Full name is required.');
      return;
    }
    if (!isValidEmail(applicantEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!applicantPhone.trim()) {
      setErrorMsg('Phone or WhatsApp number is required.');
      return;
    }

    let preferredDemoAt = '';
    if (preferredDemoLocal) {
      const dt = new Date(preferredDemoLocal);
      if (!Number.isNaN(dt.getTime())) {
        preferredDemoAt = dt.toISOString();
      }
    }

    setSubmitting(true);
    try {
      const res = await apiClient.submitInquiry({
        projectId,
        applicantName: applicantName.trim(),
        applicantEmail: applicantEmail.trim(),
        applicantPhone: applicantPhone.trim(),
        trackType,
        targetTerritory: targetTerritory.trim(),
        budgetRange: budgetRange.trim(),
        experienceSummary: experienceSummary.trim(),
        preferredDemoAt,
        referralCodeUsed: referralCodeUsed.trim().toUpperCase(),
        utmSource: tracking.utmSource,
        utmMedium: tracking.utmMedium,
        utmCampaign: tracking.utmCampaign
      });
      setReceipt(res);
      pushToast('success', 'Application Submitted', `Reference ID: ${res.inquiryId}`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    settings.brand.whatsappNumber,
    `Hi ${settings.brand.brandName}! I just submitted inquiry ${receipt?.inquiryId || ''} for ${selectedProject?.ProjectName || 'a venture'} (${trackType}).`
  );

  return (
    <ModalDialog
      open={inquiryModalState.open}
      onClose={closeInquiryModal}
      title={receipt ? 'Submission Confirmed' : 'Apply, Book Demo, or Request Buyout'}
      subtitle={
        receipt
          ? 'Your request has been logged in our Venture Operations CRM.'
          : 'Select your participation track and optionally request a live Google Calendar demo slot.'
      }
      maxWidthClass="max-w-2xl"
    >
      {receipt ? (
        <div className="space-y-5">
          <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/50">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div className="space-y-1 text-sm">
              <p className="font-bold text-emerald-900 dark:text-emerald-200">
                Reference ID: <span className="font-mono">{receipt.inquiryId}</span>
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-emerald-800 dark:text-emerald-300">Current Status:</span>
                <StatusBadge value={receipt.status} />
              </div>
              <p className="text-xs text-emerald-700 dark:text-emerald-300">
                {receipt.calendarStatus === 'SCHEDULED'
                  ? `Calendar demo scheduled for ${new Date(receipt.scheduledDemoAt).toLocaleString()}.`
                  : receipt.calendarStatus === 'SLOT_CONFLICT'
                    ? 'Your requested slot had a calendar conflict—our founder will confirm an alternate slot shortly.'
                    : receipt.emailDispatched
                      ? 'A confirmation email has been dispatched to your inbox.'
                      : 'Your inquiry is saved in our CRM queue.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-3">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-emerald"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Fast-Track on WhatsApp</span>
            </a>
            <button type="button" onClick={closeInquiryModal} className="btn-primary">
              Done
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMsg && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-200">
              {errorMsg}
            </div>
          )}

          {/* Participation Track Selector */}
          <div>
            <span className="label-text">1. Select Participation Track</span>
            <div className="grid gap-2 sm:grid-cols-2">
              {TRACK_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setTrackType(opt.value)}
                  className={`rounded-xl border p-3 text-left transition ${
                    trackType === opt.value
                      ? 'border-blue-600 bg-blue-50/70 ring-1 ring-blue-600 dark:bg-blue-950/50'
                      : 'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{opt.label}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inq-project" className="label-text">
                2. Target Venture *
              </label>
              <select
                id="inq-project"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="input-field"
                required
              >
                {projects.length === 0 && <option value="">No public ventures loaded</option>}
                {projects.map((p) => (
                  <option key={p.ProjectID} value={p.ProjectID}>
                    {p.ProjectName} ({p.Price})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="inq-name" className="label-text">
                Full Name *
              </label>
              <input
                id="inq-name"
                type="text"
                value={applicantName}
                onChange={(e) => setApplicantName(e.target.value)}
                placeholder="Your full name"
                className="input-field"
                required
              />
            </div>

            <div>
              <label htmlFor="inq-email" className="label-text">
                Email Address *
              </label>
              <input
                id="inq-email"
                type="email"
                value={applicantEmail}
                onChange={(e) => setApplicantEmail(e.target.value)}
                placeholder="you@company.com"
                className="input-field"
                required
              />
            </div>

            <div>
              <label htmlFor="inq-phone" className="label-text">
                Phone / WhatsApp *
              </label>
              <input
                id="inq-phone"
                type="tel"
                value={applicantPhone}
                onChange={(e) => setApplicantPhone(e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className="input-field"
                required
              />
            </div>

            <div>
              <label htmlFor="inq-territory" className="label-text">
                City / Target Territory
              </label>
              <input
                id="inq-territory"
                type="text"
                value={targetTerritory}
                onChange={(e) => setTargetTerritory(e.target.value)}
                placeholder="e.g., Bengaluru / Maharashtra / UAE"
                className="input-field"
              />
            </div>

            <div>
              <label htmlFor="inq-budget" className="label-text">
                Expected Commitment / Budget
              </label>
              <input
                id="inq-budget"
                type="text"
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                placeholder="e.g., Partnership / ₹2.25L Buyout"
                className="input-field"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inq-demo-slot" className="label-text inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-blue-600" />
                <span>Preferred Live Demo Slot (Optional)</span>
              </label>
              <input
                id="inq-demo-slot"
                type="datetime-local"
                value={preferredDemoLocal}
                onChange={(e) => setPreferredDemoLocal(e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label htmlFor="inq-ref" className="label-text">
                Partner Referral Code (Optional)
              </label>
              <input
                id="inq-ref"
                type="text"
                value={referralCodeUsed}
                onChange={(e) => setReferralCodeUsed(e.target.value.toUpperCase())}
                placeholder="e.g., KSL-A1B2C"
                className="input-field font-mono uppercase"
              />
            </div>
          </div>

          <div>
            <label htmlFor="inq-notes" className="label-text">
              Background, Sales Channel, or Questions
            </label>
            <textarea
              id="inq-notes"
              rows={3}
              value={experienceSummary}
              onChange={(e) => setExperienceSummary(e.target.value)}
              placeholder="Briefly describe your target customer network, agency experience, or questions about the venture..."
              className="input-field"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Instant confirmation sent via Gmail • Zero spam
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={closeInquiryModal} className="btn-secondary">
                Cancel
              </button>
              <button type="submit" disabled={submitting} className="btn-primary">
                <Send className="h-4 w-4" />
                <span>{submitting ? 'Submitting...' : 'Submit Application'}</span>
              </button>
            </div>
          </div>
        </form>
      )}
    </ModalDialog>
  );
};
