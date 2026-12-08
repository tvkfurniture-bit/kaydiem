/**
 * ============================================================================
 * Kaydiem Script Lab — Conversion-Focused Venture Opportunity Card
 * File: src/components/ventures/VentureCard.tsx
 * Dependencies: types, appConfig, AuthContext, AppDataContext, CommonUI, VisualAssets
 * ============================================================================
 */

import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  GitCompare,
  Share2,
  Sparkles
} from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import type { Project } from '../../types';
import { StatusBadge } from '../ui/CommonUI';
import { VentureImageWithFallback } from '../visuals/VisualAssets';

export const VentureCard: React.FC<{ project: Project }> = ({ project }) => {
  const { user } = useAuth();
  const {
    compareIds,
    toggleCompare,
    shortlistIds,
    toggleShortlist,
    openInquiryModal,
    pushToast
  } = useAppData();

  const isCompared = compareIds.includes(project.ProjectID);
  const isShortlisted = shortlistIds.includes(project.ProjectID);

  const handleShare = async () => {
    const refSuffix = user?.ReferralCode ? `?ref=${encodeURIComponent(user.ReferralCode)}` : '';
    const shareUrl = `${window.location.origin}${window.location.pathname}#/ventures/${project.Slug}${refSuffix}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: project.ProjectName,
          text: project.Tagline,
          url: shareUrl
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      pushToast('success', 'Venture Link Copied', 'Shareable dossier URL copied to clipboard.');
    } catch {
      pushToast('info', 'Share Venture', shareUrl);
    }
  };

  return (
    <article className="card-surface group flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
      {/* Visual Header */}
      <div className="relative overflow-hidden">
        <Link to={`/ventures/${project.Slug}`} className="block">
          <VentureImageWithFallback
            imageUrl={project.ImageURL}
            projectName={project.ProjectName}
            category={project.Category}
            className="h-48 w-full transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Top Badges & Action Controls */}
        <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.IsFeatured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                <Sparkles className="h-3 w-3 text-amber-400" />
                Featured
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => void toggleShortlist(project.ProjectID)}
              aria-label={isShortlisted ? 'Remove from shortlist' : 'Save to shortlist'}
              title={isShortlisted ? 'Saved in Shortlist' : 'Bookmark Venture'}
              className={`rounded-full p-2 backdrop-blur-sm transition ${
                isShortlisted
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/90 text-slate-700 hover:bg-white dark:bg-slate-900/90 dark:text-slate-200'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={isShortlisted ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={handleShare}
              aria-label={`Share ${project.ProjectName}`}
              title="Share Venture Link"
              className="rounded-full bg-white/90 p-2 text-slate-700 backdrop-blur-sm transition hover:bg-white dark:bg-slate-900/90 dark:text-slate-200"
            >
              <Share2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {project.Category}
          </span>
          <StatusBadge value={project.PartnershipAvailability} />
        </div>

        <Link to={`/ventures/${project.Slug}`} className="mt-2 block">
          <h3 className="font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
            {project.ProjectName}
          </h3>
        </Link>

        <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
          {project.ReadinessLabel} • <span className="font-mono">{project.ProjectID}</span>
        </p>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.ShortDescription}
        </p>

        {/* Top Capabilities Preview */}
        {project.Features && project.Features.length > 0 && (
          <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
            {project.Features.slice(0, 2).map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                <span className="line-clamp-1">{feat}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Commercial Summary Bar */}
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60">
          <div>
            <span className="block text-[10px] font-semibold uppercase text-slate-400">
              Participation
            </span>
            <span className="text-xs font-bold text-slate-900 dark:text-white">
              {project.Price || 'Partnership'}
            </span>
          </div>
          <div>
            <span className="block text-[10px] font-semibold uppercase text-slate-400">
              Profit Share
            </span>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {project.ProfitShare || 'Negotiable'}
            </span>
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="mt-5 flex flex-wrap items-center gap-2 pt-1">
          <Link
            to={`/ventures/${project.Slug}`}
            className="btn-primary flex-1 py-2 text-xs"
          >
            <span>Explore Dossier</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => openInquiryModal(project, 'PARTNERSHIP')}
            className="btn-secondary py-2 text-xs"
          >
            Apply / Demo
          </button>

          <button
            type="button"
            onClick={() => toggleCompare(project.ProjectID)}
            aria-pressed={isCompared}
            title="Compare Venture"
            className={`rounded-lg border p-2 text-xs transition ${
              isCompared
                ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                : 'border-slate-300 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
          >
            <GitCompare className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
};
