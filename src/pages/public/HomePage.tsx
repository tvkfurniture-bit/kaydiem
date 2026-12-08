/**
 * ============================================================================
 * Kaydiem Script Lab — Flagship Conversion Homepage
 * File: src/pages/public/HomePage.tsx
 * Dependencies: PublicLayout, AppDataContext, CommonUI, VisualAssets,
 *               VentureCard, ROICalculator
 * ============================================================================
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  Globe2,
  Layers,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Star,
  TrendingUp,
  Users,
  XCircle
} from 'lucide-react';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { EmptyState, LoadingSkeleton, StatusBadge } from '../../components/ui/CommonUI';
import { ROICalculator } from '../../components/ventures/ROICalculator';
import { VentureCard } from '../../components/ventures/VentureCard';
import {
  DashboardShowcaseMockup,
  FeatureIllustration,
  HeroVentureOSMockup
} from '../../components/visuals/VisualAssets';
import { buildWhatsAppUrl } from '../../config/appConfig';
import { useAppData } from '../../context/AppDataContext';

export const HomePage: React.FC = () => {
  const { projects, settings, reviews, loadingPortfolio, openInquiryModal, setAiDrawerOpen } =
    useAppData();

  const [openFaqId, setOpenFaqId] = useState<string | null>(settings.faqs[0]?.id || null);

  const featuredProjects = projects.filter((p) => p.IsFeatured);
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 3);
  const primaryProject = displayProjects[0] || projects[0];
  const brandName = settings.brand.brandName || 'Kaydiem Script Lab';

  const whatsappHref =
    settings.social.whatsapp ||
    buildWhatsAppUrl(
      settings.brand.whatsappNumber,
      `Hi ${brandName}! I explored your Venture Portfolio and would like to discuss partnership or buyout options.`
    );

  return (
    <PublicLayout>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white py-14 dark:border-slate-800 dark:bg-slate-950 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-300">
              <Rocket className="h-3.5 w-3.5" />
              <span>{brandName} • Turnkey SaaS &amp; AI Business Portfolio</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl sm:leading-[1.12]">
              Launch Validated Digital Businesses Without Months of Engineering.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Acquire ready-to-monetize SaaS systems outright or join as a Founding Partner. We handle the software architecture, infrastructure, and upgrades—you focus on sales and recurring revenue.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to="/ventures" className="btn-primary px-5 py-3 text-sm">
                <span>Explore Turnkey Ventures</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => openInquiryModal(primaryProject || null, 'PARTNERSHIP')}
                className="btn-secondary px-5 py-3 text-sm"
              >
                Apply as Founding Partner
              </button>
              <button
                type="button"
                onClick={() => setAiDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                <Bot className="h-4 w-4" />
                <span>Ask AI Advisor</span>
              </button>
            </div>

            {/* Trust / Architectural Readiness Pillars */}
            <div className="grid grid-cols-2 gap-3 border-t border-slate-200 pt-5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400 sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>Built &amp; Ready to Deploy</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>Lean Google Cloud Stack</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>Transparent Profit Ledger</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroVentureOSMockup featuredProject={primaryProject} />
          </div>
        </div>
      </section>

      {/* 2. CREDIBILITY / ARCHITECTURAL HIGHLIGHTS STRIP */}
      <section className="border-b border-slate-200 bg-slate-50 py-6 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 text-center sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { label: 'Participation Models', value: 'Buyout • Partner • Agency' },
            { label: 'Infrastructure Overhead', value: 'Free-Tier Google First' },
            { label: 'Settlement Math', value: '100% Deterministic' },
            { label: 'Governance', value: 'Human-Approved & Audited' }
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl bg-white px-4 py-3 shadow-sm dark:bg-slate-900">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {stat.label}
              </p>
              <p className="mt-1 text-xs font-bold text-slate-900 dark:text-white sm:text-sm">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. PROBLEM VS SOLUTION COMPARISON */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Why Turnkey Venture Participation
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Skip the 6-Month Engineering Bottleneck
            </h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              Most founders burn capital before validating sales. {brandName} delivers finished software systems with clear go-to-market economics.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="card-surface border-rose-200/70 p-6 dark:border-rose-900/50">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Traditional Custom Software Build
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {[
                  '4–9 months of hiring, architecture, and debugging before your first customer demo.',
                  'High upfront engineering cost with unvalidated product-market fit.',
                  'Ongoing monthly cloud server bills and maintenance headaches.',
                  'Zero ready-made onboarding manuals, pitch assets, or sales playbooks.'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-surface border-emerald-200 bg-emerald-50/30 p-6 dark:border-emerald-900/60 dark:bg-emerald-950/20">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {brandName} Portfolio Approach
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-200">
                {[
                  'Launch under your brand or as a Founding Partner in days, not months.',
                  'Defined problem, target buyer, revenue model, and risk notes documented upfront.',
                  'Lean Google Workspace / Apps Script / Cloud stack built for low fixed costs.',
                  'Dedicated Partner Portal with Drive Deal Room, milestones, and profit-share ledger.'
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED VENTURES SHOWCASE */}
      <section className="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Active Portfolio
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                Featured Turnkey Business Opportunities
              </h2>
            </div>
            <Link to="/ventures" className="btn-secondary text-xs">
              <span>View Full Portfolio</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8">
            {loadingPortfolio ? (
              <LoadingSkeleton rows={3} />
            ) : displayProjects.length === 0 ? (
              <EmptyState
                icon={<Layers className="h-6 w-6" />}
                title="No Public Ventures Published Yet"
                description="Once the Administrator publishes ventures in the Projects sheet, they appear here automatically."
                action={
                  <Link to="/contact" className="btn-primary text-xs">
                    Contact {brandName}
                  </Link>
                }
              />
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {displayProjects.map((project) => (
                  <VentureCard key={project.ProjectID} project={project} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. ALTERNATING VISUAL FEATURE BLOCKS */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Built for Automation &amp; Scale
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Every Venture Ships with Operational Discipline
            </h2>
          </div>

          {/* Row 1: Text Left / Visual Right */}
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                01 • Lean Infrastructure
              </span>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Google-First Architecture That Keeps Fixed Costs Near Zero
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Instead of locking partners into expensive VPS clusters on Day 1, our platforms leverage Google Apps Script, Sheets, Drive, Gmail, and Calendar within transparent free-tier quotas—keeping unit margins high from your very first customer.
              </p>
            </div>
            <FeatureIllustration variant="architecture" />
          </div>

          {/* Row 2: Visual Left / Text Right */}
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <FeatureIllustration variant="automation" />
            </div>
            <div className="order-1 space-y-4 lg:order-2">
              <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                02 • Automated Operations
              </span>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Automated Lead Capture, Calendar Demos &amp; Follow-Ups
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Every inquiry is confirmed automatically via Gmail, checked against Calendar availability, scored with optional Gemini AI briefs, and followed up on schedule—without manual spreadsheet copy-pasting.
              </p>
            </div>
          </div>

          {/* Row 3: Text Left / Visual Right */}
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                03 • Deterministic Accounting
              </span>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Transparent Net Distributable Profit &amp; Buyout Ledgers
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Every partnership settlement and retainer invoice is computed deterministically on the backend, verified by human approval, and visible in real time inside the Partner Portal.
              </p>
            </div>
            <FeatureIllustration variant="ledger" />
          </div>

          {/* Row 4: Visual Left / Text Right */}
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <FeatureIllustration variant="dealroom" />
            </div>
            <div className="order-1 space-y-4 lg:order-2">
              <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                04 • Structured Handover
              </span>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Private Google Drive Deal Rooms &amp; Week-by-Week Launch Tasks
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                Once approved, partners receive role-isolated access to technical manuals, pitch assets, and a guided milestone checklist designed to get your first paying clients live quickly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS WORKFLOW */}
      <section className="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              End-to-End Journey
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              From Discovery to Active Venture Launch
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: '01',
                title: 'Evaluate Dossier & ROI',
                desc: 'Review target markets, risk notes, tech stack, and run deterministic revenue simulations.'
              },
              {
                step: '02',
                title: 'Book Live Demo',
                desc: 'Schedule a Google Calendar product walkthrough and select Partnership or Turnkey Buyout.'
              },
              {
                step: '03',
                title: 'Approval & Deal Room',
                desc: 'Upon approval, receive your Drive Deal Room, onboarding tasks, and portal access.'
              },
              {
                step: '04',
                title: 'Launch & Scale Revenue',
                desc: 'Execute Week 1–Month 3 milestones while our team supports infrastructure and upgrades.'
              }
            ].map((item) => (
              <div key={item.step} className="card-surface p-5">
                <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INTERFACE & DASHBOARD SHOWCASE */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Unified Operations Platform
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Built-In Partner Portal &amp; Admin Command Centre
            </h2>
          </div>
          <DashboardShowcaseMockup />
        </div>
      </section>

      {/* 8. TARGET USE CASES / BUYER PERSONAS */}
      <section className="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Who Participates
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Designed for Operators, Agencies &amp; Digital Asset Buyers
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: <Rocket className="h-5 w-5 text-blue-600" />,
                title: 'Tech Entrepreneurs',
                desc: 'Skip the blank-page engineering cycle and launch a validated software brand immediately.'
              },
              {
                icon: <Building2 className="h-5 w-5 text-emerald-600" />,
                title: 'Digital Agencies',
                desc: 'Add recurring SaaS subscriptions to your existing client base instead of one-off retainers.'
              },
              {
                icon: <Users className="h-5 w-5 text-amber-600" />,
                title: 'Regional Sales Partners',
                desc: 'Run live product demos in local territories with zero coding required on your part.'
              },
              {
                icon: <Briefcase className="h-5 w-5 text-indigo-600" />,
                title: 'Asset Investors',
                desc: 'Acquire turnkey digital systems with full IP handover, manuals, and clear unit economics.'
              }
            ].map((uc) => (
              <div key={uc.title} className="card-surface p-5">
                <div className="mb-3 inline-flex rounded-lg bg-slate-100 p-2.5 dark:bg-slate-800">
                  {uc.icon}
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {uc.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {uc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. INTERACTIVE DETERMINISTIC ROI CALCULATOR */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Unit Economics Simulator
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                Model Your Monthly SaaS &amp; Profit-Share Economics
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              100% deterministic math based on your inputs
            </span>
          </div>
          <ROICalculator project={primaryProject} />
        </div>
      </section>

      {/* 10. PARTICIPATION MODELS & PRICING OVERVIEW */}
      <section className="border-y border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Flexible Commercial Tracks
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Choose How You Want to Participate
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {[
              {
                name: 'Founding Partnership',
                badge: 'Low / Zero Dev Cost',
                desc: 'Join as a sales & growth partner on an agreed Net Distributable Profit split (e.g. 40%).',
                points: [
                  'Full technology & upgrades handled by Kaydiem Script Lab',
                  'Guided Week 1–Month 3 launch milestones',
                  'Transparent monthly settlement ledger'
                ],
                track: 'PARTNERSHIP' as const,
                highlight: true
              },
              {
                name: 'Turnkey IP & System Buyout',
                badge: '100% Ownership',
                desc: 'Acquire complete source code, setup manuals, and full commercial control for one-time buyout pricing.',
                points: [
                  'Keep 100% of recurring customer revenue',
                  'Deploy under your own brand & domain',
                  'Optional ongoing engineering support retainer'
                ],
                track: 'BUYOUT' as const,
                highlight: false
              },
              {
                name: 'Regional Agency License',
                badge: 'Territory & Multi-Client',
                desc: 'Designed for digital agencies and regional distributors onboarding local business clients at scale.',
                points: [
                  'Bundle SaaS subscriptions with onboarding & hardware',
                  'White-label commercial positioning',
                  'Dedicated partner support channel'
                ],
                track: 'AGENCY_LICENSE' as const,
                highlight: false
              }
            ].map((plan) => (
              <div
                key={plan.name}
                className={`card-surface flex flex-col justify-between p-6 ${
                  plan.highlight ? 'border-blue-600 ring-1 ring-blue-600' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {plan.name}
                    </h3>
                    <StatusBadge value={plan.badge} />
                  </div>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{plan.desc}</p>
                  <ul className="mt-5 space-y-2.5 text-xs text-slate-700 dark:text-slate-200">
                    {plan.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openInquiryModal(primaryProject || null, plan.track)}
                  className={`mt-6 w-full ${plan.highlight ? 'btn-primary' : 'btn-secondary'}`}
                >
                  Apply for {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. VERIFIED TESTIMONIALS & PARTNER REVIEWS (NO FABRICATION) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Partner Feedback
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Verified Partner &amp; Buyer Reviews
            </h2>
          </div>

          <div className="mt-10">
            {reviews.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-3">
                {reviews.slice(0, 6).map((rev) => (
                  <div key={rev.ReviewID} className="card-surface p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-0.5 text-amber-500">
                        {Array.from({ length: rev.Rating }).map((_, idx) => (
                          <Star key={idx} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <StatusBadge value="VERIFIED" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      &ldquo;{rev.Comment}&rdquo;
                    </p>
                    <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        {rev.AuthorName}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {rev.RoleOrCompany}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="card-surface mx-auto max-w-2xl border-dashed p-8 text-center">
                <ShieldCheck className="mx-auto h-8 w-8 text-blue-600 dark:text-blue-400" />
                <p className="mt-3 text-sm font-bold text-slate-900 dark:text-white">
                  Verified Partner Reviews Placeholder (Zero Fabricated Testimonials)
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {brandName} does not display invented reviews or synthetic ratings. Genuine partner feedback submitted inside the Partner Portal appears here automatically once verified by an Administrator.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 12. FAQS ACCORDION */}
      <section className="border-t border-slate-200 bg-white py-16 dark:border-slate-800 dark:bg-slate-900/40 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Clarity First
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {settings.faqs.slice(0, 5).map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="card-surface overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-900 dark:text-white"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 text-center">
            <Link to="/faqs" className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400">
              View All FAQs →
            </Link>
          </div>
        </div>
      </section>

      {/* 13. FINAL CONVERSION CTA */}
      <section className="bg-slate-900 py-16 text-white dark:bg-slate-950">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 lg:flex-row lg:text-left">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <Globe2 className="h-4 w-4" />
              <span>Ready to Launch Your Next Digital Asset?</span>
            </div>
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Book a 5-Minute Live Demo or Apply as a Partner
            </h2>
            <p className="max-w-xl text-sm text-slate-300">
              Inspect a working system live, review exact unit economics, and choose the participation track that fits your goals.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => openInquiryModal(primaryProject || null, 'DEMO')}
              className="btn-primary px-5 py-3"
            >
              <span>Book Live Demo</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-emerald px-5 py-3"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
