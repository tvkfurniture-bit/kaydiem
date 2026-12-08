/**
 * ============================================================================
 * Kaydiem Script Lab — Public Website Layout, Navigation & Footer
 * File: src/components/layout/PublicLayout.tsx
 * Dependencies: AuthContext, AppDataContext, appConfig, CommonUI
 * ============================================================================
 */

import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  GitCompare,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Moon,
  Shield,
  Sun,
  X
} from 'lucide-react';
import { buildWhatsAppUrl, isBackendConfigured } from '../../config/appConfig';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo, ModalDialog, StatusBadge } from '../ui/CommonUI';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/ventures', label: 'Ventures' },
  { to: '/models', label: 'Models' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/about', label: 'About' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact', label: 'Contact' }
];

export const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const {
    settings,
    projects,
    portfolioError,
    refreshPortfolio,
    isDark,
    toggleTheme,
    compareIds,
    compareOpen,
    setCompareOpen,
    clearCompare,
    openInquiryModal,
    setAiDrawerOpen
  } = useAppData();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const comparedProjects = projects.filter((p) => compareIds.includes(p.ProjectID));
  const brandName = settings.brand.brandName || 'Kaydiem Script Lab';
  const whatsappHref =
    settings.social.whatsapp ||
    buildWhatsAppUrl(
      settings.brand.whatsappNumber,
      `Hi ${brandName}! I would like to explore your turnkey digital business opportunities.`
    );

  const handleLogout = async () => {
    await logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0" aria-label={`${brandName} Home`}>
            <BrandLogo brandName={brandName} />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => setAiDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Bot className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>AI Advisor</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {isAuthenticated && user ? (
              <>
                <Link
                  to={isAdmin ? '/admin' : '/portal'}
                  className="btn-primary py-2 text-xs"
                >
                  {isAdmin ? <Shield className="h-3.5 w-3.5" /> : <LayoutDashboard className="h-3.5 w-3.5" />}
                  <span>{isAdmin ? 'Admin Centre' : 'Partner Portal'}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  aria-label="Sign out"
                  className="btn-secondary p-2"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary py-2 text-xs">
                  Sign In
                </Link>
                <button
                  type="button"
                  onClick={() => openInquiryModal(projects[0] || null, 'DEMO')}
                  className="btn-primary py-2 text-xs"
                >
                  <span>Book Demo</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setAiDrawerOpen(true)}
              aria-label="Open AI Portfolio Advisor"
              className="rounded-lg border border-slate-200 p-2 text-blue-600 dark:border-slate-800 dark:text-blue-400"
            >
              <Bot className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded-lg p-2 text-slate-600 dark:text-slate-300"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="rounded-lg border border-slate-200 p-2 text-slate-700 dark:border-slate-800 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 lg:hidden">
            <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-4 flex flex-col gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
              {isAuthenticated ? (
                <>
                  <Link
                    to={isAdmin ? '/admin' : '/portal'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-primary w-full"
                  >
                    {isAdmin ? 'Open Admin Command Centre' : 'Open Partner Portal'}
                  </Link>
                  <button type="button" onClick={handleLogout} className="btn-secondary w-full">
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-secondary w-full"
                  >
                    Partner Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-primary w-full"
                  >
                    Create Partner Account
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Honest Backend Configuration / Connection Alert */}
      {(!isBackendConfigured() || portfolioError) && (
        <div className="border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/60 dark:text-amber-200">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
            <span>
              <strong>Backend Notice:</strong>{' '}
              {!isBackendConfigured()
                ? 'VITE_GAS_WEBAPP_URL is not configured yet. Deploy backend/Code.gs as a Google Apps Script Web App and set VITE_GAS_WEBAPP_URL in your environment.'
                : portfolioError}
            </span>
            <button
              type="button"
              onClick={() => void refreshPortfolio()}
              className="rounded border border-amber-400 px-2.5 py-1 font-semibold hover:bg-amber-100 dark:border-amber-700 dark:hover:bg-amber-900"
            >
              Retry Connection
            </button>
          </div>
        </div>
      )}

      {/* Main Page Content */}
      <main className="flex-1">{children}</main>

      {/* Floating Venture Comparison Bar */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border border-slate-300 bg-slate-900 px-4 py-2 text-xs text-white shadow-xl dark:border-slate-700">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <GitCompare className="h-4 w-4 text-blue-400" />
            {compareIds.length}/3 Selected
          </span>
          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className="rounded-full bg-blue-600 px-3 py-1 font-semibold text-white hover:bg-blue-500"
          >
            Compare Ventures
          </button>
          <button
            type="button"
            onClick={clearCompare}
            className="text-slate-300 hover:text-white"
            aria-label="Clear comparison"
          >
            Clear
          </button>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      <ModalDialog
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        title="Side-by-Side Venture Comparison"
        subtitle="Evaluate business models, readiness, profit share, and technical stacks."
        maxWidthClass="max-w-5xl"
      >
        {comparedProjects.length === 0 ? (
          <p className="text-sm text-slate-500">No ventures selected for comparison.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
              <thead>
                <tr>
                  <th className="py-2 pr-4 font-semibold uppercase text-slate-400">Attribute</th>
                  {comparedProjects.map((p) => (
                    <th key={p.ProjectID} className="px-3 py-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                      {p.ProjectName}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-500">Category</td>
                  {comparedProjects.map((p) => (
                    <td key={p.ProjectID} className="px-3 py-3">{p.Category}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-500">Availability</td>
                  {comparedProjects.map((p) => (
                    <td key={p.ProjectID} className="px-3 py-3">
                      <StatusBadge value={p.PartnershipAvailability} />
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-500">Readiness</td>
                  {comparedProjects.map((p) => (
                    <td key={p.ProjectID} className="px-3 py-3">{p.ReadinessLabel}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-500">Profit Share</td>
                  {comparedProjects.map((p) => (
                    <td key={p.ProjectID} className="px-3 py-3 font-semibold text-emerald-600 dark:text-emerald-400">
                      {p.ProfitShare || '—'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-500">Pricing / Model</td>
                  {comparedProjects.map((p) => (
                    <td key={p.ProjectID} className="px-3 py-3">{p.Price}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-500">Tech Stack</td>
                  {comparedProjects.map((p) => (
                    <td key={p.ProjectID} className="px-3 py-3">{p.TechnologyStack}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-semibold text-slate-500">Action</td>
                  {comparedProjects.map((p) => (
                    <td key={p.ProjectID} className="px-3 py-3">
                      <Link
                        to={`/ventures/${p.Slug}`}
                        onClick={() => setCompareOpen(false)}
                        className="btn-primary px-3 py-1.5 text-xs"
                      >
                        Open Dossier
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </ModalDialog>

      {/* Comprehensive Commercial Footer */}
      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4">
              <BrandLogo brandName={brandName} />
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {settings.brand.tagline ||
                  'Turn technology into independently operated, highly automated businesses that create measurable value and sustainable recurring income.'}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
                {settings.social.linkedin && (
                  <a
                    href={settings.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300"
                  >
                    LinkedIn
                  </a>
                )}
                {settings.social.x && (
                  <a
                    href={settings.social.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300"
                  >
                    X
                  </a>
                )}
                {settings.social.youtube && (
                  <a
                    href={settings.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300"
                  >
                    YouTube
                  </a>
                )}
                {settings.social.instagram && (
                  <a
                    href={settings.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300"
                  >
                    Instagram
                  </a>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                Portfolio
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li><Link to="/ventures" className="hover:text-blue-600">All Ventures</Link></li>
                <li><Link to="/models" className="hover:text-blue-600">Buyout &amp; Partner Models</Link></li>
                <li><Link to="/how-it-works" className="hover:text-blue-600">How Launch Works</Link></li>
                <li><Link to="/faqs" className="hover:text-blue-600">Frequently Asked Questions</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                Partner Access
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li><Link to="/login" className="hover:text-blue-600">Partner Sign In</Link></li>
                <li><Link to="/register" className="hover:text-blue-600">Register Account</Link></li>
                <li><Link to="/portal" className="hover:text-blue-600">Partner Portal</Link></li>
                <li><Link to="/contact" className="hover:text-blue-600">Book Live Demo</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
                Legal &amp; Governance
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li><Link to="/legal/terms" className="hover:text-blue-600">Terms &amp; Conditions</Link></li>
                <li><Link to="/legal/privacy" className="hover:text-blue-600">Privacy Policy</Link></li>
                <li><Link to="/legal/cookies" className="hover:text-blue-600">Cookie &amp; Storage Notice</Link></li>
                <li><Link to="/about" className="hover:text-blue-600">About {brandName}</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} {brandName}. All rights reserved.</p>
            <p>
              Default Currency: {settings.brand.defaultCurrency} ({settings.brand.currencySymbol}) • WhatsApp: +{settings.brand.whatsappNumber}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
