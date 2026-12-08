/**
 * ============================================================================
 * Kaydiem Script Lab — Public Navigation Header, Comparison Bar & Footer
 * File: src/components/layout/PublicLayout.tsx
 * Dependencies: react-router-dom, lucide-react, AuthContext, AppDataContext, CommonUI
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
  Sun,
  X
} from 'lucide-react';
import { buildWhatsAppUrl } from '../../config/appConfig';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo } from '../ui/CommonUI';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/ventures', label: 'Ventures' },
  { to: '/models', label: 'Models & Pricing' },
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/about', label: 'About' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact', label: 'Contact' }
];

export const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const {
    settings,
    isDark,
    toggleTheme,
    compareIds,
    setCompareOpen,
    clearCompare,
    openInquiryModal,
    setAiDrawerOpen,
    projects
  } = useAppData();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const brandName = settings.brand.brandName || 'Kaydiem Script Lab';
  const whatsappHref =
    settings.social.whatsapp ||
    buildWhatsAppUrl(
      settings.brand.whatsappNumber,
      `Hi ${brandName}! I would like to learn more about your turnkey digital business opportunities.`
    );

  const dashboardPath = isAdmin ? '/admin' : '/portal';

  const handleLogout = async () => {
    await logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Public Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0" onClick={() => setMobileMenuOpen(false)}>
            <BrandLogo brandName={brandName} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Action Cluster */}
          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => setAiDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              title="Ask AI Portfolio Advisor"
            >
              <Bot className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              AI Advisor
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {isAuthenticated ? (
              <>
                <Link to={dashboardPath} className="btn-primary py-2 text-xs">
                  <LayoutDashboard className="h-4 w-4" />
                  {isAdmin ? 'Admin Centre' : 'Partner Portal'}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn-secondary px-3 py-2 text-xs"
                  title={`Signed in as ${user?.FullName}`}
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary py-2 text-xs">
                  Partner Login
                </Link>
                <button
                  type="button"
                  onClick={() => openInquiryModal(projects[0] || null, 'DEMO')}
                  className="btn-primary py-2 text-xs"
                >
                  Book Demo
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
          <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 dark:border-slate-800 dark:bg-slate-950 lg:hidden">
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
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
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
                    to={dashboardPath}
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-primary w-full"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    {isAdmin ? 'Admin Command Centre' : 'Partner Portal'}
                  </Link>
                  <button type="button" onClick={handleLogout} className="btn-secondary w-full">
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openInquiryModal(projects[0] || null, 'DEMO');
                    }}
                    className="btn-primary w-full"
                  >
                    Book Live Demo
                  </button>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-secondary w-full"
                  >
                    Partner Login / Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Page Body */}
      <main className="flex-1">{children}</main>

      {/* Floating Comparison Bar */}
      {compareIds.length > 0 && (
        <div className="sticky bottom-3 z-30 mx-auto w-full max-w-2xl px-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-200 bg-slate-900 px-4 py-3 text-white shadow-2xl dark:border-blue-800">
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <GitCompare className="h-4 w-4 text-blue-400" />
              <span>
                <strong>{compareIds.length}</strong> of 3 ventures selected for comparison
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={clearCompare}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
              >
                Compare Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Comprehensive Footer */}
      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4">
              <BrandLogo brandName={brandName} />
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {settings.brand.tagline ||
                  'Turn technology into independently operated, highly automated businesses that create measurable value and sustainable recurring income.'}
              </p>
              {/* Configurable Social Links */}
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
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
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Portfolio
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <Link to="/ventures" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Explore All Ventures
                  </Link>
                </li>
                <li>
                  <Link to="/models" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Turnkey &amp; Partner Models
                  </Link>
                </li>
                <li>
                  <Link to="/how-it-works" className="hover:text-blue-600 dark:hover:text-blue-400">
                    How Onboarding Works
                  </Link>
                </li>
                <li>
                  <Link to="/faqs" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Frequently Asked Questions
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Partner Access
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <Link to="/login" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Partner / Buyer Login
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Create Partner Account
                  </Link>
                </li>
                <li>
                  <Link to="/portal" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Deal Room &amp; Portal
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Request Live Demo
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Legal &amp; Direct Desk
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <Link to="/legal/terms" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link to="/legal/privacy" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/legal/cookies" className="hover:text-blue-600 dark:hover:text-blue-400">
                    Cookie &amp; Storage Policy
                  </Link>
                </li>
                <li className="pt-1 font-mono text-xs text-slate-500">
                  WhatsApp: +{settings.brand.whatsappNumber || '966572652151'}
                </li>
                {settings.brand.supportEmail && (
                  <li className="font-mono text-xs text-slate-500">{settings.brand.supportEmail}</li>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-slate-800 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {brandName}. All rights reserved.
            </p>
            <p>Default Settlement Currency: {settings.brand.defaultCurrency || 'INR'}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
