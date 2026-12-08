/**
 * ============================================================================
 * Kaydiem Script Lab — Venture Opportunity Detail Dossier Page
 * File: src/pages/public/VentureDetailPage.tsx
 * Dependencies: types, appConfig, apiClient, AuthContext, AppDataContext,
 *               PublicLayout, CommonUI, VisualAssets, ROICalculator, VentureCard
 * ============================================================================
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Cpu,
  ExternalLink,
  GitCompare,
  Layers,
  MessageCircle,
  Rocket,
  Share2,
  ShieldCheck,
  Star,
  Target,
  TrendingUp,
  Users
} from 'lucide-react';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { EmptyState, LoadingSkeleton, StatusBadge } from '../../components/ui/CommonUI';
import { ROICalculator } from '../../components/ventures/ROICalculator';
import { VentureCard } from '../../components/ventures/VentureCard';
import { VentureImageWithFallback } from '../../components/visuals/VisualAssets';
import { buildWhatsAppUrl, formatDate } from '../../config/appConfig';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { apiClient } from '../../services/apiClient';
import type { Project, VerifiedReview } from '../../types';

export const VentureDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { user } = useAuth();
  const {
    projects,
    reviews: globalReviews,
    settings,
    loadingPortfolio,
    shortlistIds,
    toggleShortlist,
    compareIds,
    toggleCompare,
    openInquiryModal,
    pushToast
  } = useAppData();

  const [fetchedProject, setFetchedProject] = useState<Project | null>(null);
  const [fetchedReviews, setFetchedReviews] = useState<VerifiedReview[]>([]);
  const [loadingSingle, setLoadingSingle] = useState<boolean>(false);
  const [notFoundError, setNotFoundError] = useState<string>('');

  const cachedProject = useMemo(
    () => projects.find((p) => p.Slug.toLowerCase() === String(slug || '').toLowerCase()) || null,
    [projects, slug]
  );

  const project = cachedProject || fetchedProject;

  useEffect(() => {
    if (!slug) return;
    if (cachedProject) {
      setNotFoundError('');
      return;
    }
    if (loadingPortfolio) return;

    let active = true;
    setLoadingSingle(true);
    setNotFoundError('');
    apiClient
      .getPublicProjectBySlug(slug)
      .then((res) => {
        if (!active) return;
        setFetchedProject(res.project);
        setFetchedReviews(res.reviews || []);
      })
      .catch((err) => {
        if (!active) return;
        setNotFoundError(err instanceof Error ? err.message : 'Venture not found.');
      })
      .finally(() => {
        if (active) setLoadingSingle(false);
      });

    return () => {
      active = false;
    };
  }, [slug, cachedProject, loadingPortfolio]);

  useEffect(() => {
    if (project) {
      document.title = `${project.ProjectName} | ${settings.brand.brandName}`;
    }
  }, [project, settings.brand.brandName]);

  const projectReviews = useMemo(() => {
    if (!project) return [];
    const fromGlobal = globalReviews.filter((r) => r.ProjectID === project.ProjectID);
    return fromGlobal.length > 0 ? fromGlobal : fetchedReviews;
  }, [project, globalReviews, fetchedReviews]);

  const relatedProjects = useMemo(() => {
    if (!project) return [];
    return projects.filter((p) => p.ProjectID !== project.ProjectID).slice(0, 3);
  }, [projects, project]);

  const handleShare = async (channel: 'copy' | 'whatsapp' | 'linkedin' | 'x') => {
    if (!project) return;
    const refSuffix = user?.ReferralCode ? `?ref=${encodeURIComponent(user.ReferralCode)}` : '';
    const shareUrl = `${window.location.origin}${window.location.pathname}#/ventures/${project.Slug}${refSuffix}`;
    const text = `${project.ProjectName} — ${project.Tagline}`;

    if (channel === 'whatsapp') {
      window.open(buildWhatsAppUrl('', `${text}\n\nExplore dossier: ${shareUrl}`), '_blank', 'noopener');
      return;
    }
    if (channel === 'linkedin') {
      window.open(
        `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
        '_blank',
        'noopener'
      );
      return;
    }
    if (channel === 'x') {
      window.open(
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`,
        '_blank',
        'noopener'
      );
      return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      pushToast('success', 'Link Copied', 'Venture dossier link copied to clipboard.');
    } catch {
      pushToast('info', 'Share URL', shareUrl);
    }
  };

  if (loadingPortfolio || loadingSingle) {
    return (
      <PublicLayout>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <LoadingSkeleton rows={5} />
        </div>
      </PublicLayout>
    );
  }

  if (!project || notFoundError) {
    return (
      <PublicLayout>
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
          <EmptyState
            icon={<Layers className="h-6 w-6" />}
            title="Venture Opportunity Not Found"
            description={notFoundError || 'This venture may be private, archived, or the link is incorrect.'}
            action={
              <Link to="/ventures" className="btn-primary">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Ventures Catalogue</span>
              </Link>
            }
          />
        </div>
      </PublicLayout>
    );
  }

  const isShortlisted = shortlistIds.includes(project.ProjectID);
  const isCompared = compareIds.includes(project.ProjectID);
  const hasExternalBuyUrl = Boolean(project.BuyURL && /^https?:\/\//i.test(project.BuyURL));
  const hasExternalWebsite = Boolean(project.WebsiteURL && /^https?:\/\//i.test(project.WebsiteURL));
  const whatsappDirectUrl = buildWhatsAppUrl(
    settings.brand.whatsappNumber,
    `Hi ${settings.brand.brandName}! I reviewed the ${project.ProjectName} (${project.ProjectID}) dossier and would like to discuss next steps.`
  );

  return (
    <PublicLayout>
      {/* Top Breadcrumb & Dossier Header */}
      <section className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/ventures"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Portfolio Catalogue</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void toggleShortlist(project.ProjectID)}
                className={`btn-secondary py-1.5 text-xs ${
                  isShortlisted ? 'border-blue-600 text-blue-600' : ''
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" fill={isShortlisted ? 'currentColor' : 'none'} />
                <span>{isShortlisted ? 'Shortlisted' : 'Shortlist'}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(project.ProjectID)}
                className={`btn-secondary py-1.5 text-xs ${
                  isCompared ? 'border-blue-600 text-blue-600' : ''
                }`}
              >
                <GitCompare className="h-3.5 w-3.5" />
                <span>{isCompared ? 'In Comparison' : 'Compare'}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleShare('copy')}
                className="btn-secondary py-1.5 text-xs"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Copy Link</span>
              </button>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Dossier Overview */}
            <div className="space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  {project.Category}
                </span>
                <StatusBadge value={project.PartnershipAvailability} />
                <span className="font-mono text-xs text-slate-400">
                  {project.ProjectID} • Updated {formatDate(project.LastUpdated)}
                </span>
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {project.ProjectName}
              </h1>

              <p className="text-lg font-medium text-slate-700 dark:text-slate-200">
                {project.Tagline}
              </p>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.FullDescription}
              </p>

              {/* Commercial Snapshot Strip */}
              <div className="grid gap-3 pt-2 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Development Status
                  </span>
                  <span className="mt-1 block text-xs font-bold text-slate-900 dark:text-white">
                    {project.DevelopmentStatus}
                  </span>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Profit Share
                  </span>
                  <span className="mt-1 block text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    {project.ProfitShare || 'Per Agreement'}
                  </span>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Participation Track
                  </span>
                  <span className="mt-1 block text-xs font-bold text-slate-900 dark:text-white">
                    {project.Price || 'Partnership / Buyout'}
                  </span>
                </div>
              </div>

              {/* Primary Conversion CTAs */}
              <div className="flex flex-wrap gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => openInquiryModal(project, 'PARTNERSHIP')}
                  className="btn-primary"
                >
                  <Rocket className="h-4 w-4" />
                  <span>Apply as Founding Partner</span>
                </button>
                <button
                  type="button"
                  onClick={() => openInquiryModal(project, 'DEMO')}
                  className="btn-secondary"
                >
                  Book Live Demo
                </button>
                <button
                  type="button"
                  onClick={() => openInquiryModal(project, 'BUYOUT')}
                  className="btn-secondary"
                >
                  Request Turnkey Buyout
                </button>
                <a
                  href={hasExternalBuyUrl ? project.BuyURL : whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-emerald"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>

            {/* Right Visual & Tech Summary Card */}
            <div className="space-y-4 lg:col-span-5">
              <div className="card-surface overflow-hidden">
                <VentureImageWithFallback
                  imageUrl={project.ImageURL}
                  projectName={project.ProjectName}
                  category={project.Category}
                  className="h-60 w-full"
                />
                <div className="space-y-3 p-5 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold text-slate-500">Readiness</span>
                    <span className="text-right font-semibold text-slate-900 dark:text-white">
                      {project.ReadinessLabel}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold text-slate-500">Demo Reference</span>
                    <span className="text-right font-medium text-slate-800 dark:text-slate-200">
                      {project.DemoURL || 'Available during live founder session'}
                    </span>
                  </div>
                  <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-500">
                      <Cpu className="h-3.5 w-3.5 text-blue-600" />
                      Technology Stack
                    </span>
                    <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                      {project.TechnologyStack || 'Google Apps Script & Cloud Stack'}
                    </p>
                  </div>
                  {hasExternalWebsite && (
                    <a
                      href={project.WebsiteURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary w-full py-2 text-xs"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Visit Live Product Website</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Social Share Strip */}
              <div className="card-surface flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs">
                <span className="font-semibold text-slate-500">Share this opportunity:</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => void handleShare('whatsapp')}
                    className="rounded-md bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-300"
                  >
                    WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleShare('linkedin')}
                    className="rounded-md bg-blue-50 px-2.5 py-1 font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-300"
                  >
                    LinkedIn
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleShare('x')}
                    className="rounded-md bg-slate-100 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  >
                    X
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Dossier Body */}
      <section className="mx-auto max-w-7xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        {/* Problem vs Solution */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card-surface border-l-4 border-l-amber-500 p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Validated Market Problem
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.Problem}
            </p>
          </div>
          <div className="card-surface border-l-4 border-l-emerald-500 p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Turnkey Technology Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.Solution}
            </p>
          </div>
        </div>

        {/* Features & Revenue Streams */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card-surface p-6">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Core Platform Capabilities
            </h2>
            <ul className="mt-4 space-y-3">
              {(project.Features || []).map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-surface p-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Business Model &amp; Revenue Streams
              </h2>
            </div>
            <p className="mt-3 rounded-lg bg-slate-50 p-3.5 text-sm font-medium text-slate-700 dark:bg-slate-950 dark:text-slate-200">
              {project.BusinessModel}
            </p>
            <ul className="mt-4 space-y-2.5">
              {(project.RevenueStreams || []).map((stream, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                  <span>{stream}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive Deterministic ROI Simulator */}
        <ROICalculator project={project} />

        {/* Eligibility + Founder vs Partner Split */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="card-surface p-6">
            <div className="flex items-center gap-2 text-blue-600">
              <Target className="h-5 w-5" />
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Ideal Buyers &amp; Eligibility
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.TargetCustomers}
            </p>
          </div>

          <div className="card-surface p-6">
            <div className="flex items-center gap-2 text-emerald-600">
              <ShieldCheck className="h-5 w-5" />
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                What {settings.brand.brandName} Provides
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.FounderContribution || 'Full codebase, cloud architecture, documentation, and technical support.'}
            </p>
          </div>

          <div className="card-surface p-6">
            <div className="flex items-center gap-2 text-amber-600">
              <Users className="h-5 w-5" />
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                What You Focus On (Partner)
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.PartnerContribution || 'Customer acquisition, demos, and regional market expansion.'}
            </p>
          </div>
        </div>

        {/* Launch Milestones & Risk Notes */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="card-surface p-6 lg:col-span-7">
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Structured Launch Milestones
            </h2>
            <div className="mt-4 space-y-4">
              {(project.LaunchMilestones || []).map((milestone, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 font-mono text-xs font-bold text-white">
                    {idx + 1}
                  </div>
                  <p className="pt-0.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {milestone}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="card-surface border-amber-200 bg-amber-50/50 p-6 dark:border-amber-900/60 dark:bg-amber-950/20 lg:col-span-5">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
              <AlertTriangle className="h-5 w-5" />
              <h2 className="font-display text-lg font-bold">
                Execution &amp; Risk Transparency
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {project.RiskNotes || 'Every digital venture requires consistent commercial execution and customer onboarding.'}
            </p>
          </div>
        </div>

        {/* Verified Reviews (Genuine Data Only / Clear Placeholder) */}
        <div className="card-surface p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Verified Partner &amp; Buyer Feedback
          </h2>
          {projectReviews.length === 0 ? (
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              <em>
                [Verified Partner Feedback Placeholder] No verified partner reviews have been published for {project.ProjectName} yet. Approved partners can submit genuine reviews directly from the Partner Portal.
              </em>
            </p>
          ) : (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {projectReviews.map((rev) => (
                <div
                  key={rev.ReviewID}
                  className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{rev.AuthorName}</p>
                      <p className="text-xs text-slate-500">{rev.RoleOrCompany}</p>
                    </div>
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: rev.Rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{rev.Comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related Portfolio Ventures */}
        {relatedProjects.length > 0 && (
          <div>
            <h2 className="mb-5 font-display text-xl font-bold text-slate-900 dark:text-white">
              Related Portfolio Opportunities
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((rel) => (
                <VentureCard key={rel.ProjectID} project={rel} />
              ))}
            </div>
          </div>
        )}
      </section>
    </PublicLayout>
  );
};
