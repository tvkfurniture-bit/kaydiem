/**
 * ============================================================================
 * Kaydiem Script Lab — Models, How It Works, About, Contact, FAQs & Legal Pages
 * File: src/pages/public/InfoAndLegalPages.tsx
 * Dependencies: appConfig, AppDataContext, apiClient, calculators,
 *               PublicLayout, VisualAssets, CommonUI
 * ============================================================================
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Layers,
  Mail,
  MessageCircle,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Users
} from 'lucide-react';
import { buildWhatsAppUrl } from '../../config/appConfig';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { StatusBadge } from '../../components/ui/CommonUI';
import { FeatureIllustration } from '../../components/visuals/VisualAssets';
import { useAppData } from '../../context/AppDataContext';
import { apiClient } from '../../services/apiClient';
import type { TrackType } from '../../types';
import { isValidEmail } from '../../utils/calculators';

/* ============================================================================
 * 1. PARTICIPATION MODELS & PRICING (/models)
 * ============================================================================ */
export const ModelsPricingPage: React.FC = () => {
  const { projects, settings, openInquiryModal } = useAppData();

  useEffect(() => {
    document.title = `Participation Models & Pricing | ${settings.brand.brandName}`;
  }, [settings.brand.brandName]);

  const models = [
    {
      name: 'Founding Partnership',
      badge: 'Low Capital Entry',
      highlight: 'Profit-Share Split (e.g. 40% Net)',
      description:
        'Launch a fully built SaaS or digital platform with zero software engineering overhead. Focus on customer acquisition and territory expansion while we maintain the codebase.',
      points: [
        'Complete ready-to-demo software infrastructure provided',
        'Deterministic Net Distributable Profit accounting in Partner Portal',
        'Google Drive Deal Room, pitch decks & onboarding milestones',
        'Ongoing bug fixes, upgrades & technical support'
      ],
      track: 'PARTNERSHIP' as TrackType,
      cta: 'Apply for Partnership'
    },
    {
      name: 'Turnkey IP & System Buyout',
      badge: '100% Ownership',
      highlight: 'One-Time Asset Acquisition',
      description:
        'Acquire complete ready-to-monetize software systems, documentation, and deployment guides under your own brand and keep 100% of recurring customer revenue.',
      points: [
        'Full software codebase & architecture handover',
        'Custom branding & domain deployment documentation',
        'Keep 100% of client subscriptions, setup fees & hardware margins',
        'Optional ongoing engineering support retainer available'
      ],
      track: 'BUYOUT' as TrackType,
      cta: 'Request Buyout Dossier'
    },
    {
      name: 'Regional Agency License',
      badge: 'B2B Agency Expansion',
      highlight: 'Recurring SaaS + Setup Fees',
      description:
        'Designed for agencies, IT consultants, and distributors looking to add high-margin recurring SaaS revenue streams across their existing SMB customer base.',
      points: [
        'Fast 5-minute live counter/client demo workflows',
        'Recurring monthly SaaS billing + upfront onboarding cash flow',
        'Territory coordination & partner referral tracking',
        'Dedicated support ticketing inside Partner Portal'
      ],
      track: 'AGENCY_LICENSE' as TrackType,
      cta: 'Explore Agency Licensing'
    }
  ];

  return (
    <PublicLayout>
      <section className="border-b border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/70 dark:text-blue-300">
            <Sparkles className="h-3.5 w-3.5" />
            Flexible Commercial Structures
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            Participation Models &amp; Acquisition Tracks
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-300">
            Whether you are an entrepreneur launching a SaaS brand, an agency expanding recurring revenue, or an investor acquiring turnkey digital assets, choose the structure aligned with your goals.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {models.map((m) => (
            <div key={m.name} className="card-surface flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                    {m.badge}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {m.name}
                </h2>
                <p className="mt-1 font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  {m.highlight}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {m.description}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 dark:border-slate-800">
                  {m.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openInquiryModal(projects[0] || null, m.track)}
                className="btn-primary mt-6 w-full"
              >
                <span>{m.cta}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-2">
          <FeatureIllustration variant="ledger" />
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Transparent, Deterministic Financial Settlement
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Every partnership and settlement is recorded in our verifiable financial ledger using exact arithmetic—no opaque deductions or unverified estimates. Verified bank or UPI payment references are tracked inside your Partner Portal.
            </p>
            <Link to="/ventures" className="btn-secondary">
              Browse Active Ventures &amp; ROI Calculators
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

/* ============================================================================
 * 2. HOW IT WORKS (/how-it-works)
 * ============================================================================ */
export const HowItWorksPage: React.FC = () => {
  const { projects, settings, openInquiryModal } = useAppData();

  useEffect(() => {
    document.title = `How It Works | ${settings.brand.brandName}`;
  }, [settings.brand.brandName]);

  const steps = [
    {
      num: '01',
      title: 'Evaluate Portfolio & Run ROI Projections',
      desc: 'Browse verified digital business dossiers, inspect problem/solution fit, technology stacks, and risk notes, and test scenarios with our deterministic ROI simulator.'
    },
    {
      num: '02',
      title: 'Book Live Demo or Submit Application',
      desc: 'Select Live Demo, Founding Partnership, Turnkey Buyout, or Agency License. Request a conflict-free Google Calendar walkthrough slot or connect directly via WhatsApp.'
    },
    {
      num: '03',
      title: 'Human Approval & Deal Room Provisioning',
      desc: 'Once approved, your account upgrades to Partner Access with a dedicated Google Drive Deal Room, technical manuals, and structured launch milestones.'
    },
    {
      num: '04',
      title: 'Execute Milestones & Build Recurring Revenue',
      desc: 'Follow Week 1 to Month 3 launch checklists inside your Partner Portal while our automation handles onboarding reminders, support tickets, and profit-share statements.'
    }
  ];

  return (
    <PublicLayout>
      <section className="border-b border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            From Selection to Commercial Launch in Days
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            A streamlined, highly automated 4-stage onboarding workflow engineered to eliminate technical bottlenecks.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.num} className="card-surface p-6">
              <span className="font-mono text-2xl font-bold text-blue-600 dark:text-blue-400">
                {s.num}
              </span>
              <h2 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                {s.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-2">
          <FeatureIllustration variant="dealroom" />
          <FeatureIllustration variant="automation" />
        </div>

        <div className="mt-12 rounded-2xl bg-slate-900 p-8 text-center text-white dark:bg-slate-900">
          <h2 className="font-display text-2xl font-bold">Ready to See a Live System in Action?</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            Schedule a live product walkthrough and review the operational checklist for your target market.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => openInquiryModal(projects[0] || null, 'DEMO')}
              className="btn-primary"
            >
              Book Live Demo
            </button>
            <Link to="/ventures" className="btn-secondary">
              Explore Ventures
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

/* ============================================================================
 * 3. ABOUT & VISION (/about)
 * ============================================================================ */
export const AboutPage: React.FC = () => {
  const { settings } = useAppData();
  const brandName = settings.brand.brandName;

  useEffect(() => {
    document.title = `About | ${brandName}`;
  }, [brandName]);

  return (
    <PublicLayout>
      <section className="border-b border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            <Building2 className="h-3.5 w-3.5" />
            About {brandName}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            Turning Technology into Independently Operated, Automated Businesses
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {brandName} builds and packages ready-to-launch digital businesses, SaaS platforms, and AI-powered operational tools designed for sustainable recurring income and minimal infrastructure overhead.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="card-surface p-6">
            <Layers className="h-6 w-6 text-blue-600" />
            <h2 className="mt-3 font-display text-lg font-bold">Validated Architecture</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Every project is structured around a defined target market, validated pain point, clear revenue engine, and honest operational risk notes.
            </p>
          </div>
          <div className="card-surface p-6">
            <Users className="h-6 w-6 text-emerald-600" />
            <h2 className="mt-3 font-display text-lg font-bold">Partner-First Division of Labour</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              We provide technical development, cloud architecture, documentation, and upgrades so partners can focus 100% on customer acquisition and market expansion.
            </p>
          </div>
          <div className="card-surface p-6">
            <ShieldCheck className="h-6 w-6 text-amber-600" />
            <h2 className="mt-3 font-display text-lg font-bold">Zero-Bloat Cost Discipline</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              By leveraging free-tier-optimised Google Cloud and Apps Script environments wherever practical, ventures keep fixed overheads near zero.
            </p>
          </div>
        </div>

        <FeatureIllustration variant="architecture" />
      </section>
    </PublicLayout>
  );
};

/* ============================================================================
 * 4. CONTACT & DIRECT INQUIRY (/contact)
 * ============================================================================ */
export const ContactPage: React.FC = () => {
  const { projects, settings, tracking, pushToast } = useAppData();
  const [projectId, setProjectId] = useState('');
  const [trackType, setTrackType] = useState<TrackType>('DEMO');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    document.title = `Contact & Live Demo | ${settings.brand.brandName}`;
    if (!projectId && projects[0]) {
      setProjectId(projects[0].ProjectID);
    }
  }, [settings.brand.brandName, projects, projectId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!projectId) {
      setErrorMsg('Please select a venture topic.');
      return;
    }
    if (!name.trim() || !isValidEmail(email) || !phone.trim()) {
      setErrorMsg('Please fill in your name, valid email, and phone/WhatsApp number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await apiClient.submitInquiry({
        projectId,
        applicantName: name.trim(),
        applicantEmail: email.trim(),
        applicantPhone: phone.trim(),
        trackType,
        experienceSummary: message.trim(),
        referralCodeUsed: tracking.referralCode,
        utmSource: tracking.utmSource,
        utmMedium: tracking.utmMedium,
        utmCampaign: tracking.utmCampaign
      });
      setSubmittedId(res.inquiryId);
      pushToast('success', 'Message Sent', `Inquiry ${res.inquiryId} recorded.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    settings.brand.whatsappNumber,
    `Hi ${settings.brand.brandName}! I would like to discuss your turnkey digital business portfolio.`
  );

  return (
    <PublicLayout>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <h1 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              Connect with {settings.brand.brandName}
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Schedule a live product demonstration, request a turnkey acquisition dossier, or ask about regional partnership availability.
            </p>

            <div className="card-surface space-y-4 p-5">
              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-5 w-5 text-emerald-600" />
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-400">Direct WhatsApp</p>
                  <p className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                    +{settings.brand.whatsappNumber}
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:underline"
                  >
                    Start WhatsApp Chat →
                  </a>
                </div>
              </div>

              {settings.brand.supportEmail && (
                <div className="flex items-start gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <Mail className="mt-0.5 h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-400">Support Email</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {settings.brand.supportEmail}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="card-surface p-6 lg:col-span-3">
            {submittedId ? (
              <div className="space-y-4 py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
                <h2 className="font-display text-xl font-bold">Inquiry Logged</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Reference ID: <span className="font-mono font-bold">{submittedId}</span>
                </p>
                <StatusBadge value="NEW" />
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedId('');
                      setMessage('');
                    }}
                    className="btn-secondary"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Send a Direct Inquiry
                </h2>

                {errorMsg && (
                  <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-200">
                    {errorMsg}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-project" className="label-text">Venture *</label>
                    <select
                      id="c-project"
                      value={projectId}
                      onChange={(e) => setProjectId(e.target.value)}
                      className="input-field"
                      required
                    >
                      {projects.length === 0 && <option value="">No ventures loaded</option>}
                      {projects.map((p) => (
                        <option key={p.ProjectID} value={p.ProjectID}>
                          {p.ProjectName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="c-track" className="label-text">Inquiry Track *</label>
                    <select
                      id="c-track"
                      value={trackType}
                      onChange={(e) => setTrackType(e.target.value as TrackType)}
                      className="input-field"
                    >
                      <option value="DEMO">Live Product Demo</option>
                      <option value="PARTNERSHIP">Founding Partnership</option>
                      <option value="BUYOUT">Turnkey Buyout</option>
                      <option value="AGENCY_LICENSE">Agency License</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="c-name" className="label-text">Full Name *</label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input-field"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="c-email" className="label-text">Email *</label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="input-field"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-phone" className="label-text">Phone / WhatsApp *</label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="c-msg" className="label-text">Message</label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your territory, goals, or preferred demo schedule..."
                    className="input-field"
                  />
                </div>

                <button type="submit" disabled={submitting} className="btn-primary w-full">
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Submitting...' : 'Submit Inquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

/* ============================================================================
 * 5. FAQs PAGE (/faqs)
 * ============================================================================ */
export const FaqsPage: React.FC = () => {
  const { settings } = useAppData();
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    document.title = `FAQs | ${settings.brand.brandName}`;
  }, [settings.brand.brandName]);

  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = settings.faqs || [];
    if (!q) return list;
    return list.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q)
    );
  }, [settings.faqs, search]);

  return (
    <PublicLayout>
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <HelpCircle className="mx-auto h-10 w-10 text-blue-600" />
          <h1 className="mt-3 font-display text-3xl font-extrabold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Clear answers about turnkey acquisitions, founding partnerships, technical infrastructure, and profit settlements.
          </p>
        </div>

        <div className="relative mt-8">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search FAQs..."
            className="input-field pl-10"
          />
        </div>

        <div className="mt-6 space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="card-surface p-8 text-center text-sm text-slate-500">
              No FAQs matched your search. Contact us directly on WhatsApp (+{settings.brand.whatsappNumber}).
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const expanded = openId === faq.id;
              return (
                <div key={faq.id} className="card-surface overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setOpenId(expanded ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                        {faq.category}
                      </span>
                      <p className="mt-0.5 font-display text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                        {faq.question}
                      </p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {expanded && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>
    </PublicLayout>
  );
};

/* ============================================================================
 * 6. LEGAL PAGES (/legal/terms, /legal/privacy, /legal/cookies)
 * ============================================================================ */
export const LegalPage: React.FC<{ type: 'terms' | 'privacy' | 'cookies' }> = ({ type }) => {
  const { settings } = useAppData();
  const brand = settings.brand.brandName;

  const titles = {
    terms: 'Terms & Conditions',
    privacy: 'Privacy Policy',
    cookies: 'Cookie & Browser Storage Notice'
  };

  useEffect(() => {
    document.title = `${titles[type]} | ${brand}`;
  }, [type, brand]);

  return (
    <PublicLayout>
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="card-surface space-y-6 p-6 sm:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              {brand} Governance
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              {titles[type]}
            </h1>
          </div>

          {type === 'terms' && (
            <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                <strong>1. Portfolio Evaluation &amp; Projections:</strong> All ROI and profit-share calculators provided on {brand} are deterministic modelling tools based strictly on user-supplied inputs. They do not constitute guaranteed revenue or financial returns.
              </p>
              <p>
                <strong>2. Partnership &amp; Acquisition Approvals:</strong> Submitting an inquiry or application does not create a binding partnership or license until reviewed, approved, and executed via formal agreement inside the Partner Deal Room.
              </p>
              <p>
                <strong>3. Intellectual Property:</strong> Software assets, documentation, and brand systems remain the intellectual property of {brand} unless expressly transferred under an executed Turnkey IP Buyout agreement.
              </p>
              <p>
                <strong>4. Settlements &amp; Verification:</strong> All buyout payments, retainers, and monthly profit-share settlements are subject to human administrative verification of payment references prior to status finalisation.
              </p>
            </div>
          )}

          {type === 'privacy' && (
            <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                <strong>1. Data We Collect:</strong> When you submit an inquiry, book a demo, or register a Partner account, we collect your name, email address, phone/WhatsApp number, territory, and application notes.
              </p>
              <p>
                <strong>2. How Data Is Stored &amp; Processed:</strong> Application data is processed via Google Apps Script and stored securely in {brand}&apos;s controlled Google Sheets and Google Drive Deal Rooms. Passwords are stored exclusively as iterated salted SHA-256 hashes.
              </p>
              <p>
                <strong>3. Communications:</strong> Transactional confirmations, demo Calendar invitations, and renewal reminders are dispatched via Gmail solely in connection with your active inquiries or approved deals.
              </p>
              <p>
                <strong>4. Data Access &amp; Deletion:</strong> Authenticated partners can review and update their profile in the Partner Portal or request account removal via Support or WhatsApp (+{settings.brand.whatsappNumber}).
              </p>
            </div>
          )}

          {type === 'cookies' && (
            <div className="space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                <strong>Essential Browser Storage Only:</strong> {brand} does not use third-party advertising cookies or cross-site behavioral tracking pixels.
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <code className="font-mono text-xs">sessionStorage (ksl_session_token)</code>: Stores your temporary opaque authentication token while your browser tab session is active and clears immediately on sign-out.
                </li>
                <li>
                  <code className="font-mono text-xs">sessionStorage (ksl_captured_ref / utm)</code>: Preserves referral or campaign attribution during your visit so partner referrals are credited accurately.
                </li>
                <li>
                  <code className="font-mono text-xs">localStorage (ksl_theme_mode / ksl_local_shortlist)</code>: Remembers your light/dark mode preference and shortlisted ventures across visits.
                </li>
              </ul>
            </div>
          )}
        </div>
      </article>
    </PublicLayout>
  );
};
