/**
 * ============================================================================
 * Kaydiem Script Lab — Public Ventures Portfolio Catalogue Page
 * File: src/pages/public/VenturesPage.tsx
 * Dependencies: AppDataContext, PublicLayout, VentureCard, CommonUI
 * ============================================================================
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Bookmark, Filter, Layers, Search, Sparkles } from 'lucide-react';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { EmptyState, ErrorBanner, LoadingSkeleton } from '../../components/ui/CommonUI';
import { VentureCard } from '../../components/ventures/VentureCard';
import { useAppData } from '../../context/AppDataContext';

export const VenturesPage: React.FC = () => {
  const {
    projects,
    settings,
    loadingPortfolio,
    portfolioError,
    refreshPortfolio,
    shortlistIds,
    openInquiryModal
  } = useAppData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [availabilityFilter, setAvailabilityFilter] = useState('ALL');
  const [onlyShortlisted, setOnlyShortlisted] = useState(false);
  const [sortBy, setSortBy] = useState<'order' | 'featured' | 'name'>('order');

  useEffect(() => {
    document.title = `Ventures Catalogue | ${settings.brand.brandName}`;
  }, [settings.brand.brandName]);

  const categories = useMemo(() => {
    const unique = new Set<string>();
    projects.forEach((p) => {
      if (p.Category) unique.add(p.Category);
    });
    return ['ALL', ...Array.from(unique)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = projects.filter((p) => {
      if (selectedCategory !== 'ALL' && p.Category !== selectedCategory) return false;
      if (availabilityFilter !== 'ALL' && p.PartnershipAvailability !== availabilityFilter) {
        return false;
      }
      if (onlyShortlisted && !shortlistIds.includes(p.ProjectID)) return false;

      if (!q) return true;
      const haystack = [
        p.ProjectID,
        p.ProjectName,
        p.Category,
        p.Tagline,
        p.ShortDescription,
        p.TechnologyStack,
        p.TargetCustomers
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'featured') {
        if (a.IsFeatured !== b.IsFeatured) return a.IsFeatured ? -1 : 1;
        return a.DisplayOrder - b.DisplayOrder;
      }
      if (sortBy === 'name') {
        return a.ProjectName.localeCompare(b.ProjectName);
      }
      return a.DisplayOrder - b.DisplayOrder;
    });
  }, [projects, searchQuery, selectedCategory, availabilityFilter, onlyShortlisted, shortlistIds, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('ALL');
    setAvailabilityFilter('ALL');
    setOnlyShortlisted(false);
    setSortBy('order');
  };

  return (
    <PublicLayout>
      {/* Catalogue Header */}
      <section className="border-b border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/70 dark:text-blue-300">
                <Layers className="h-3.5 w-3.5" />
                Ready-to-Launch Digital Business Portfolio
              </span>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Turnkey Ventures &amp; SaaS Opportunities
              </h1>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
                Inspect validated software assets, compare unit economics, run deterministic ROI projections, and choose between full turnkey acquisition or founding partnership.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-950">
                <span className="block text-slate-500 dark:text-slate-400">Public Ventures</span>
                <span className="font-mono text-lg font-bold text-slate-900 dark:text-white">
                  {projects.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => openInquiryModal(projects[0] || null, 'DEMO')}
                className="btn-primary"
              >
                <Sparkles className="h-4 w-4" />
                <span>Request Portfolio Walkthrough</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Search & Filter Bar */}
        <div className="card-surface mb-8 space-y-4 p-4 sm:p-5">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by venture name, stack, market, or ID..."
                className="input-field pl-9"
              />
            </div>

            <div className="md:col-span-3">
              <select
                aria-label="Filter by availability"
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
                className="input-field"
              >
                <option value="ALL">All Availability</option>
                <option value="OPEN_FOR_PARTNER">Open for Partner</option>
                <option value="BUYOUT_ONLY">Buyout Only</option>
                <option value="WAITLIST">Waitlist</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Sort ventures"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'order' | 'featured' | 'name')}
                className="input-field"
              >
                <option value="order">Portfolio Order</option>
                <option value="featured">Featured First</option>
                <option value="name">Name (A–Z)</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="button"
                onClick={() => setOnlyShortlisted((v) => !v)}
                aria-pressed={onlyShortlisted}
                className={`flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${
                  onlyShortlisted
                    ? 'border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" fill={onlyShortlisted ? 'currentColor' : 'none'} />
                <span>Shortlist ({shortlistIds.length})</span>
              </button>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
              <Filter className="h-3.5 w-3.5" />
              Categories:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white dark:bg-blue-600'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {cat === 'ALL' ? 'All Categories' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Content States */}
        {portfolioError && (
          <div className="mb-6">
            <ErrorBanner message={portfolioError} onRetry={() => void refreshPortfolio()} />
          </div>
        )}

        {loadingPortfolio ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <LoadingSkeleton rows={2} />
            <LoadingSkeleton rows={2} />
            <LoadingSkeleton rows={2} />
          </div>
        ) : filteredProjects.length === 0 ? (
          <EmptyState
            icon={<Layers className="h-6 w-6" />}
            title="No Matching Ventures Found"
            description={
              projects.length === 0
                ? 'No public ventures have been published yet, or the backend connection has not been configured.'
                : 'Try adjusting your search keywords, category, or availability filters.'
            }
            action={
              projects.length > 0 ? (
                <button type="button" onClick={resetFilters} className="btn-secondary">
                  Reset All Filters
                </button>
              ) : undefined
            }
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <VentureCard key={project.ProjectID} project={project} />
            ))}
          </div>
        )}
      </section>
    </PublicLayout>
  );
};
