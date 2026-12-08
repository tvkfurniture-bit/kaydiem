/**
 * ============================================================================
 * Kaydiem Script Lab — Authenticated Portal & Admin Dashboard Shell
 * File: src/components/layout/DashboardLayout.tsx
 * Dependencies: AuthContext, AppDataContext, CommonUI
 * ============================================================================
 */

import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Activity,
  Briefcase,
  CheckSquare,
  ExternalLink,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Menu,
  Moon,
  Share2,
  Shield,
  Sun,
  Users,
  Wallet,
  X
} from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { BrandLogo, StatusBadge } from '../ui/CommonUI';

interface NavItem {
  to: string;
  label: string;
  icon: React.ReactNode;
  end?: boolean;
}

const PORTAL_NAV: NavItem[] = [
  { to: '/portal', label: 'Overview', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
  { to: '/portal/deals', label: 'Applications & Deals', icon: <Briefcase className="h-4 w-4" /> },
  { to: '/portal/milestones', label: 'Launch Milestones', icon: <CheckSquare className="h-4 w-4" /> },
  { to: '/portal/documents', label: 'Deal Room & Docs', icon: <FileText className="h-4 w-4" /> },
  { to: '/portal/financials', label: 'Financials & Ledger', icon: <Wallet className="h-4 w-4" /> },
  { to: '/portal/referrals', label: 'Referrals & Growth', icon: <Share2 className="h-4 w-4" /> },
  { to: '/portal/support', label: 'Support & Profile', icon: <LifeBuoy className="h-4 w-4" /> }
];

const ADMIN_NAV: NavItem[] = [
  { to: '/admin', label: 'Executive Overview', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
  { to: '/admin/ventures', label: 'Portfolio Ventures', icon: <FolderKanban className="h-4 w-4" /> },
  { to: '/admin/crm', label: 'Leads, Deals & Users', icon: <Users className="h-4 w-4" /> },
  { to: '/admin/operations', label: 'Milestones, Docs & Support', icon: <CheckSquare className="h-4 w-4" /> },
  { to: '/admin/finance', label: 'Ledger & Campaigns', icon: <Wallet className="h-4 w-4" /> },
  { to: '/admin/automation', label: 'Automation, AI & Audit', icon: <Activity className="h-4 w-4" /> }
];

export const DashboardLayout: React.FC<{
  mode: 'portal' | 'admin';
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}> = ({ mode, title, subtitle, actions, children }) => {
  const { user, isAdmin, logout } = useAuth();
  const { settings, isDark, toggleTheme } = useAppData();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = mode === 'admin' ? ADMIN_NAV : PORTAL_NAV;
  const brandName = settings.brand.brandName || 'Kaydiem Script Lab';

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white px-4 py-5 dark:bg-slate-950">
      <div>
        <div className="mb-6 flex items-center justify-between px-1">
          <Link to="/" onClick={() => setSidebarOpen(false)}>
            <BrandLogo brandName={brandName} />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-500 lg:hidden"
            aria-label="Close navigation sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-4 px-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            {mode === 'admin' ? 'Founder Command Centre' : 'Partner & Buyer Workspace'}
          </span>
        </div>

        <nav className="space-y-1" aria-label="Dashboard navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white'
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800">
        {isAdmin && (
          <Link
            to={mode === 'admin' ? '/portal' : '/admin'}
            onClick={() => setSidebarOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300"
          >
            <Shield className="h-3.5 w-3.5" />
            <span>{mode === 'admin' ? 'Switch to Partner View' : 'Open Admin Centre'}</span>
          </Link>
        )}

        <Link
          to="/ventures"
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>Public Portfolio</span>
        </Link>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
          <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
            {user?.FullName || 'Authenticated User'}
          </p>
          <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">{user?.Email}</p>
          <div className="mt-2 flex items-center justify-between">
            <StatusBadge value={user?.Role || 'APPLICANT'} />
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 dark:text-rose-400"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 dark:border-slate-800 lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{SidebarContent}</div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-slate-950/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div
            className="h-full w-72 border-r border-slate-200 shadow-2xl dark:border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            {SidebarContent}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 px-4 py-3.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open dashboard menu"
                className="rounded-lg border border-slate-200 p-2 text-slate-700 dark:border-slate-800 dark:text-slate-200 lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h1 className="font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {actions}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
};
