/**
 * ============================================================================
 * Kaydiem Script Lab — Custom Visual Storytelling & SVG Mockups
 * File: src/components/visuals/VisualAssets.tsx
 * Dependencies: react, lucide-react, src/types/index.ts
 * ============================================================================
 */

import React, { useState } from 'react';
import {
  Activity,
  Bot,
  CalendarCheck,
  CheckCircle2,
  Cpu,
  FolderLock,
  Layers,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import type { Project } from '../../types';

/**
 * Hero Venture OS Mockup — Visually communicates turnkey portfolio & automated operations.
 * Uses real passed Project fields (or clean architectural labels) with zero fabricated stats.
 */
export const HeroVentureOSMockup: React.FC<{ featuredProject?: Project }> = ({ featuredProject }) => {
  const title = featuredProject?.ProjectName || 'Turnkey SaaS Venture OS';
  const category = featuredProject?.Category || 'SaaS / Automation';
  const readiness = featuredProject?.ReadinessLabel || 'Turnkey Ready • Partner Open';
  const share = featuredProject?.ProfitShare || 'Transparent Profit Split';

  return (
    <div className="relative mx-auto w-full max-w-xl">
      {/* Subtle ambient glow (restrained, high-trust Stripe/Linear style) */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-600/15 via-emerald-500/10 to-slate-400/10 blur-xl"
      />
      <div className="card-surface relative overflow-hidden border-slate-200/90 shadow-xl dark:border-slate-700">
        {/* Window Chrome */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
            kaydiem-venture-os • live architecture
          </span>
          <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            ₹0 Server Overhead
          </span>
        </div>

        <div className="space-y-4 p-5">
          {/* Active Venture Header */}
          <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {category}
              </span>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{readiness}</p>
            </div>
            <span className="rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white">
              {share}
            </span>
          </div>

          {/* Deterministic Split + Automation Nodes */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Automation Pipeline</span>
                <Activity className="h-3.5 w-3.5 text-emerald-500" />
              </div>
              <div className="mt-2.5 space-y-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Lead &amp; Gmail Auto-Dispatch</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Calendar Demo Sync</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Drive Deal Room Provision</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Revenue Engine</span>
                <TrendingUp className="h-3.5 w-3.5 text-blue-500" />
              </div>
              {/* Clean SVG vector bar chart illustration */}
              <svg viewBox="0 0 180 72" className="mt-2 w-full" aria-hidden="true">
                <rect x="6" y="42" width="22" height="24" rx="4" className="fill-slate-200 dark:fill-slate-700" />
                <rect x="38" y="34" width="22" height="32" rx="4" className="fill-blue-300 dark:fill-blue-800" />
                <rect x="70" y="24" width="22" height="42" rx="4" className="fill-blue-500" />
                <rect x="102" y="16" width="22" height="50" rx="4" className="fill-blue-600" />
                <rect x="134" y="6" width="22" height="60" rx="4" className="fill-emerald-500" />
              </svg>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Deterministic ROI &amp; Ledger Model
              </p>
            </div>
          </div>

          {/* Google Free Stack Status Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-900 px-3.5 py-2.5 text-[11px] text-slate-200 dark:bg-slate-950">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              RBAC + Audit Logs Active
            </span>
            <span className="font-mono text-slate-400">Apps Script • Sheets • Drive • Gemini</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Renders Venture Image with automatic custom SVG SaaS Card fallback on error or missing URL.
 */
export const VentureImageWithFallback: React.FC<{
  imageUrl?: string;
  projectName: string;
  category: string;
  className?: string;
}> = ({ imageUrl, projectName, category, className = 'h-48 w-full' }) => {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <img
        src={imageUrl}
        alt={`${projectName} — ${category} product preview`}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-5 text-white ${className}`}
      role="img"
      aria-label={`${projectName} visual preview`}
    >
      <svg
        viewBox="0 0 400 200"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        aria-hidden="true"
      >
        <defs>
          <pattern id="kslGrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="white" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="400" height="200" fill="url(#kslGrid)" />
        <circle cx="330" cy="48" r="54" fill="#2563EB" opacity="0.45" />
        <circle cx="360" cy="150" r="36" fill="#059669" opacity="0.45" />
      </svg>

      <div className="relative z-10 flex items-center justify-between">
        <span className="rounded-md bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider backdrop-blur-sm">
          {category}
        </span>
        <Layers className="h-5 w-5 text-blue-300" />
      </div>

      <div className="relative z-10">
        <p className="font-display text-xl font-bold tracking-tight text-white">{projectName}</p>
        <p className="mt-1 text-xs text-slate-300">Kaydiem Script Lab • Turnkey Venture Asset</p>
      </div>
    </div>
  );
};

/**
 * Four distinct custom illustrations for alternating Homepage feature sections.
 */
export const FeatureIllustration: React.FC<{
  variant: 'architecture' | 'automation' | 'ledger' | 'dealroom';
}> = ({ variant }) => {
  if (variant === 'architecture') {
    return (
      <div className="card-surface p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Zero-Overhead Google Cloud Architecture
          </span>
          <Cpu className="h-4 w-4 text-blue-600" />
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          {[
            { title: 'Frontend UI', sub: 'Static React SPA' },
            { title: 'Logic Engine', sub: 'Apps Script API' },
            { title: 'Data & Files', sub: 'Sheets + Drive' }
          ].map((node, i) => (
            <div
              key={node.title}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white">
                0{i + 1}
              </div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">{node.title}</p>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{node.sub}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'automation') {
    return (
      <div className="card-surface p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Autonomous Operations Engine
          </span>
          <Bot className="h-4 w-4 text-emerald-600" />
        </div>
        <div className="space-y-2.5">
          {[
            { id: 'AUT-01', label: 'Instant Lead Capture & Gmail Confirmation', state: 'Event Trigger' },
            { id: 'AUT-02', label: 'Google Calendar Conflict-Free Demo Slot', state: 'Calendar Sync' },
            { id: 'AUT-05', label: '72h Stalled Prospect Follow-Up (Quota Safe)', state: 'Daily 09:00' },
            { id: 'AUT-09', label: 'Partner Subscription Renewal Alerts', state: '7d & 1d Prior' }
          ].map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs dark:border-slate-800"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">{item.id}</span>
                <span className="font-medium text-slate-700 dark:text-slate-200">{item.label}</span>
              </div>
              <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                {item.state}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'ledger') {
    return (
      <div className="card-surface p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Deterministic Settlement Formula
          </span>
          <TrendingUp className="h-4 w-4 text-blue-600" />
        </div>
        <div className="space-y-2 rounded-xl bg-slate-900 p-4 font-mono text-xs text-slate-100">
          <div className="flex justify-between text-slate-400">
            <span>Gross Venture Revenue</span>
            <span>A</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Verified Direct Costs</span>
            <span>− B</span>
          </div>
          <div className="border-t border-slate-700 pt-2 flex justify-between font-semibold text-white">
            <span>Net Distributable Profit</span>
            <span>= max(0, A − B)</span>
          </div>
          <div className="flex justify-between font-bold text-emerald-400">
            <span>Partner Share Payout</span>
            <span>= Net × Share%</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card-surface p-6">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
          Human-Approved Deal Room &amp; Handover
        </span>
        <FolderLock className="h-4 w-4 text-amber-600" />
      </div>
      <div className="grid grid-cols-2 gap-3 text-xs">
        {[
          { icon: <FolderLock className="h-4 w-4 text-blue-500" />, title: 'Drive Deal Room', desc: 'Auto-created on approval' },
          { icon: <CalendarCheck className="h-4 w-4 text-emerald-500" />, title: 'Launch Milestones', desc: 'Week 1 to Month 3 tasks' },
          { icon: <ShieldCheck className="h-4 w-4 text-amber-500" />, title: 'Role Isolation', desc: 'Partner-only access' },
          { icon: <Activity className="h-4 w-4 text-indigo-500" />, title: 'Audit Trail', desc: 'Immutable action logs' }
        ].map((card) => (
          <div key={card.title} className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
            <div className="mb-1.5">{card.icon}</div>
            <p className="font-bold text-slate-900 dark:text-white">{card.title}</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Interactive Homepage Interface Showcase (clearly labelled as Interface Preview).
 */
export const DashboardShowcaseMockup: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'partner' | 'admin'>('partner');

  return (
    <div className="card-surface overflow-hidden shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('partner')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === 'partner'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            Partner &amp; Buyer Portal
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('admin')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              activeTab === 'admin'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            Founder Admin Command Centre
          </button>
        </div>
        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          Interface Architecture Preview
        </span>
      </div>

      <div className="grid gap-6 p-6 md:grid-cols-3">
        {activeTab === 'partner' ? (
          <>
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <p className="text-xs font-semibold uppercase text-slate-400">Deal Room</p>
              <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                Drive Documentation &amp; Manuals
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                Access pitch decks, technical handover guides, and onboarding templates tied strictly to your approved ventures.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <p className="text-xs font-semibold uppercase text-slate-400">Launch Tracker</p>
              <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                Guided Week-by-Week Milestones
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                Submit milestone evidence URLs and track live launch completion percentage from Week 1 through Month 3.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <p className="text-xs font-semibold uppercase text-slate-400">Financial Transparency</p>
              <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                Verified Profit-Share Ledger
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                Inspect every monthly revenue/cost breakdown, submit UTR payment references, and track referral attributions.
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <p className="text-xs font-semibold uppercase text-slate-400">Portfolio CMS</p>
              <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                31-Column Venture Manager
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                Publish or update digital businesses directly into Google Sheets with instant cache invalidation and slug validation.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <p className="text-xs font-semibold uppercase text-slate-400">Deal Approval</p>
              <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                1-Click Partner Provisioning
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                Approve qualified leads to automatically provision Drive folders, partner roles, and launch milestone tasks.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
              <p className="text-xs font-semibold uppercase text-slate-400">AI &amp; Automation</p>
              <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                Gemini Co-Pilot &amp; Audit Logs
              </p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
                Generate qualification briefs, run quota-safe email campaigns, and review immutable security audit trails.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/**
 * Reusable proportional bar visualizer for deterministic ROI & Analytics breakdowns.
 */
export const DeterministicBarChart: React.FC<{
  items: Array<{ label: string; value: number; formatted: string; colorClass: string }>;
}> = ({ items }) => {
  const maxVal = Math.max(1, ...items.map((i) => i.value));
  return (
    <div className="space-y-3">
      {items.map((item) => {
        const pct = Math.min(100, Math.max(2, Math.round((item.value / maxVal) * 100)));
        return (
          <div key={item.label} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-600 dark:text-slate-300">{item.label}</span>
              <span className="font-mono font-bold tabular-nums text-slate-900 dark:text-white">
                {item.formatted}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-300 ${item.colorClass}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
