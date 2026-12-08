/**
 * ============================================================================
 * Kaydiem Script Lab — Custom Visual Storytelling & SVG Mockup Components
 * File: src/components/visuals/VisualAssets.tsx
 * Dependencies: react, lucide-react, src/types/index.ts
 * ============================================================================
 */

import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Database,
  FileText,
  Layers,
  Mail,
  ShieldCheck,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import type { Project } from '../../types';

/**
 * Hero right-column realistic Venture OS Mockup.
 * Grounded dynamically in the real featured Project (when loaded) with zero fake metrics.
 */
export const HeroVentureOSMockup: React.FC<{ featuredProject?: Project }> = ({
  featuredProject
}) => {
  const title = featuredProject?.ProjectName || 'Turnkey SaaS & AI Venture OS';
  const category = featuredProject?.Category || 'Digital Business Portfolio';
  const status = featuredProject?.ReadinessLabel || 'Built & Ready to Monetize';
  const share = featuredProject?.ProfitShare || 'Transparent Profit Share / Buyout';

  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Subtle geometric glow behind mockup */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600/15 via-emerald-500/10 to-slate-900/5 blur-2xl dark:from-blue-500/20 dark:via-emerald-500/10"
      />

      <div className="card-surface relative overflow-hidden border-slate-200/90 shadow-xl dark:border-slate-700/80">
        {/* Browser chrome bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="rounded-md bg-white px-3 py-0.5 font-mono text-[11px] text-slate-500 shadow-sm dark:bg-slate-900 dark:text-slate-400">
            kaydiem-script-lab / venture-os
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Live Schema
          </span>
        </div>

        {/* Mockup Workspace */}
        <div className="space-y-4 p-5">
          {/* Active Venture Header */}
          <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {category}
              </span>
              <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{status}</p>
            </div>
            <span className="rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-xs font-semibold text-white dark:bg-blue-600">
              {share}
            </span>
          </div>

          {/* Connected Automation Pipeline */}
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Automated Partner Onboarding Architecture
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { icon: <Layers className="h-4 w-4 text-blue-600" />, label: 'Dossier & ROI', sub: 'Instant Calc' },
                { icon: <Calendar className="h-4 w-4 text-indigo-600" />, label: 'Calendar Demo', sub: 'Auto Slot' },
                { icon: <FileText className="h-4 w-4 text-emerald-600" />, label: 'Drive Vault', sub: 'Deal Room' },
                { icon: <Mail className="h-4 w-4 text-amber-600" />, label: 'Gmail & Audit', sub: 'Traceable' }
              ].map((node) => (
                <div
                  key={node.label}
                  className="rounded-lg border border-slate-200 bg-white p-2.5 text-left dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="mb-1.5 inline-flex rounded-md bg-slate-100 p-1.5 dark:bg-slate-800">
                    {node.icon}
                  </div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">{node.label}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">{node.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Deterministic Split Bar Visualization */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Deterministic Settlement Engine
              </span>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Net = Gross − Verified Costs
              </span>
            </div>
            <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-full w-[40%] bg-emerald-500" title="Partner Share Model" />
              <div className="h-full w-[60%] bg-blue-600" title="Technology & Founder Infrastructure" />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Partner Growth &amp; Sales Share
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-blue-600" />
                Tech Infrastructure &amp; Support
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Resilient Venture Cover Banner:
 * Renders remote ImageURL with lazy loading, or gracefully renders a bespoke
 * schematic illustration if the URL is empty or blocked.
 */
export const VentureMediaBanner: React.FC<{
  project: Pick<Project, 'ProjectID' | 'ProjectName' | 'Category' | 'ImageURL' | 'ReadinessLabel'>;
  className?: string;
}> = ({ project, className = 'h-48' }) => {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(project.ImageURL) && !imgError;

  if (showImage) {
    return (
      <div className={`relative w-full overflow-hidden bg-slate-900 ${className}`}>
        <img
          src={project.ImageURL}
          alt={`${project.ProjectName} preview`}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent" />
        <span className="absolute bottom-3 left-3 rounded-md bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
          {project.ProjectID}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-5 text-white ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 320 160"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
      >
        <defs>
          <pattern id={`grid-${project.ProjectID}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="320" height="160" fill={`url(#grid-${project.ProjectID})`} />
        <circle cx="265" cy="40" r="48" fill="#2563EB" opacity="0.35" />
        <circle cx="290" cy="115" r="34" fill="#059669" opacity="0.35" />
      </svg>

      <div className="relative flex items-center justify-between">
        <span className="rounded-md bg-white/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-blue-200">
          {project.ProjectID}
        </span>
        <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
          {project.Category}
        </span>
      </div>

      <div className="relative">
        <p className="font-display text-lg font-bold tracking-tight text-white">
          {project.ProjectName}
        </p>
        <p className="mt-0.5 text-xs text-slate-300">{project.ReadinessLabel}</p>
      </div>
    </div>
  );
};

/**
 * Feature Illustration 1: Zero-Server Google Cloud Stack
 */
export const FeatureIllustrationArchitecture: React.FC = () => (
  <div className="card-surface p-6">
    <div className="mb-4 flex items-center justify-between">
      <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
        Zero-Overhead Infrastructure
      </span>
      <Database className="h-4 w-4 text-slate-400" />
    </div>
    <div className="space-y-3">
      {[
        { layer: '01 • Edge Static Frontend', detail: 'React + TypeScript on GitHub Pages', badge: '₹0 / mo' },
        { layer: '02 • Authoritative API Engine', detail: 'Google Apps Script Web App + Triggers', badge: 'Automated' },
        { layer: '03 • Structured Cloud Store', detail: 'Google Sheets + Drive Vault + Backups', badge: 'Audited' }
      ].map((item) => (
        <div
          key={item.layer}
          className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950"
        >
          <div>
            <p className="text-xs font-bold text-slate-900 dark:text-white">{item.layer}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{item.detail}</p>
          </div>
          <span className="rounded-md bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            {item.badge}
          </span>
        </div>
      ))}
    </div>
  </div>
);

/**
 * Feature Illustration 2: Automated Partner Onboarding & Operations
 */
export const FeatureIllustrationAutomation: React.FC = () => (
  <div className="card-surface p-6">
    <div className="mb-4 flex items-center justify-between">
      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
        Event-Driven Operations
      </span>
      <Sparkles className="h-4 w-4 text-amber-500" />
    </div>
    <div className="space-y-3">
      {[
        { step: 'Inquiry Captured', desc: 'UTM + Referral attributed, Gmail confirmation dispatched' },
        { step: 'Calendar Demo Booked', desc: 'Free slot checked automatically & invite sent' },
        { step: 'Human Deal Approval', desc: 'Drive Deal Room & weekly milestones provisioned' },
        { step: 'Deterministic Ledger', desc: 'Net profit & partner share computed transparently' }
      ].map((row, idx) => (
        <div key={row.step} className="flex items-start gap-3">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 font-mono text-[11px] font-bold text-white">
            {idx + 1}
          </div>
          <div className="flex-1 border-b border-slate-100 pb-2.5 last:border-b-0 last:pb-0 dark:border-slate-800">
            <p className="text-xs font-bold text-slate-900 dark:text-white">{row.step}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{row.desc}</p>
          </div>
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
        </div>
      ))}
    </div>
  </div>
);

/**
 * Feature Illustration 3: Dual Participation Tracks
 */
export const FeatureIllustrationPartnership: React.FC = () => (
  <div className="card-surface p-6">
    <div className="mb-4 flex items-center justify-between">
      <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
        Flexible Commercial Entry
      </span>
      <ShieldCheck className="h-4 w-4 text-blue-600" />
    </div>
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-900 dark:bg-blue-950/30">
        <p className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
          Turnkey Acquisition
        </p>
        <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
          100% IP &amp; Codebase Ownership
        </p>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          Acquire complete software, manuals, and deployment architecture ready to monetize under your own brand.
        </p>
      </div>
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
          Founding Partnership
        </p>
        <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
          Net Profit-Share Model
        </p>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
          You lead customer acquisition and local demos while Kaydiem Script Lab handles engineering &amp; upgrades.
        </p>
      </div>
    </div>
  </div>
);

/**
 * Homepage Section 9: Partner Portal & Admin Command Centre Showcase
 */
export const PortalShowcaseIllustration: React.FC = () => (
  <div className="card-surface overflow-hidden border-slate-200 shadow-lg dark:border-slate-800">
    <div className="grid md:grid-cols-12">
      {/* Sidebar Preview */}
      <div className="border-b border-slate-200 bg-slate-900 p-5 text-slate-300 md:col-span-4 md:border-b-0 md:border-r dark:border-slate-800">
        <p className="font-display text-sm font-bold text-white">Partner &amp; Admin Workspace</p>
        <p className="mt-1 text-xs text-slate-400">Role-isolated command centre</p>
        <div className="mt-5 space-y-2 text-xs">
          {[
            'Deals & Applications',
            'Launch Milestones',
            'Google Drive Deal Room',
            'Deterministic Ledger',
            'Referral Attribution',
            'Support & Audit Trail'
          ].map((item, i) => (
            <div
              key={item}
              className={`rounded-lg px-3 py-2 font-medium ${
                i === 0 ? 'bg-blue-600 text-white' : 'bg-slate-800/60 text-slate-300'
              }`}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content Preview */}
      <div className="space-y-4 p-6 md:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Transparent Execution &amp; Financial Accounting
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Every milestone, document permission, and profit-share calculation is tracked in real time.
            </p>
          </div>
          <TrendingUp className="h-5 w-5 text-emerald-600" />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
            <p className="text-[11px] font-semibold uppercase text-slate-500">Milestones</p>
            <p className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-white">
              Week 1 → Month 3
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
            <p className="text-[11px] font-semibold uppercase text-slate-500">Deal Room</p>
            <p className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-white">
              Drive Access Control
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
            <p className="text-[11px] font-semibold uppercase text-slate-500">Ledger</p>
            <p className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-white">
              Verified INR Splits
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            Human-in-the-Loop Governance
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            No automated payment verification or contract approval happens without explicit Admin sign-off and an immutable Audit Log entry.
          </p>
        </div>
      </div>
    </div>
  </div>
);
