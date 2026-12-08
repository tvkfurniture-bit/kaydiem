/**
 * ============================================================================
 * Kaydiem Script Lab — Authenticated Portal & Admin Dashboard Layout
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
  FolderLock,
  IndianRupee,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Menu,
  Moon,
  Rocket,
  Share2,
  Shield,
  Sun,
  Users,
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

const PARTNER_NAV: NavItem[] = [
  { to: '/portal', label: 'Overview', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
  { to: '/portal/deals', label: 'My Deals & Inquiries', icon: <Briefcase className="h-4 w-4" /> },
  { to: '/portal/milestones', label: 'Launch Milestones', icon: <CheckSquare className="h-4 w-4" /> },
  { to: '/portal/documents', label: 'Deal Room & Docs', icon: <FolderLock className="h-4 w-4" /> },
  { to: '/portal/financials', label: 'Financials & Ledger', icon: <IndianRupee className="h-4 w-4" /> },
  { to: '/portal/referrals', label: 'Referrals & Growth', icon: <Share2 className="h-4 w-4" /> },
  { to: '/portal/support', label: 'Support & Profile', icon: <LifeBuoy className="h-4 w-4" /> }
];

const ADMIN_NAV: NavItem[] = [
  { to: '/admin', label: 'Command Overview', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
  { to: '/admin/ventures', label: 'Ventures Portfolio CMS', icon: <Rocket className="h-4 w-4" /> },
  { to: '/admin/crm', label: 'Leads, Deals & Users', icon: <Users className="h-4 w-4" /> },
  { to: '/admin/operations', label: 'Tasks, Docs & Tickets', icon: <FolderLock className="h-4 w-4" /> },
  { to: '/admin/finance', label: 'Finance & Campaigns', icon: <IndianRupee className="h-4 w-4" /> },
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

  const brandName = settings.brand.brandName || 'Kaydiem Script Lab';
  const navItems = mode === 'admin' && isAdmin ? ADMIN_NAV : PARTNER_NAV;

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const renderNavLinks = (onItemClick?: () => void) => (
    <nav className="space-y-1 px-3 py-4" aria-label={`${mode} navigation`}>
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={onItemClick}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
            }`
          }
        >
          {item.icon}
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 lg:flex">
        <div className="flex h-16 items-center border-b border-slate-200 px-5 dark:border-slate-800">
          <Link to="/" aria-label="Return to Public Site">
            <BrandLogo brandName={brandName} />
          </Link>
        </div>

        <div className="px-4 pt-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
              {user?.FullName || 'Authenticated User'}
            </p>
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <StatusBadge value={user?.Role || 'APPLICANT'} />
              <span className="truncate font-mono text-[10px] text-slate-500">{user?.UserID}</span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">{renderNavLinks()}</div>

        <div className="space-y-2 border-t border-slate-200 p-4 dark:border-slate-800">
          {isAdmin && (
            <Link
              to={mode === 'admin' ? '/portal' : '/admin'}
              className="btn-secondary w-full justify-start text-xs"
            >
              <Shield className="h-3.5 w-3.5 text-blue-600" />
              <span>{mode === 'admin' ? 'Switch to Partner View' : 'Switch to Admin Centre'}</span>
            </Link>
          )}
          <Link to="/" className="btn-secondary w-full justify-start text-xs">
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Public Portfolio</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-slate-950/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="flex w-72 flex-col bg-white dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800">
              <BrandLogo brandName={brandName} />
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
                className="rounded-lg p-1.5 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{renderNavLinks(() => setSidebarOpen(false))}</div>
            <div className="space-y-2 border-t border-slate-200 p-4 dark:border-slate-800">
              {isAdmin && (
                <Link
                  to={mode === 'admin' ? '/portal' : '/admin'}
                  onClick={() => setSidebarOpen(false)}
                  className="btn-secondary w-full text-xs"
                >
                  {mode === 'admin' ? 'Partner View' : 'Admin Centre'}
                </Link>
              )}
              <Link to="/" onClick={() => setSidebarOpen(false)} className="btn-secondary w-full text-xs">
                Public Site
              </Link>
              <button type="button" onClick={handleLogout} className="btn-secondary w-full text-xs text-rose-600">
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg border border-slate-200 p-2 text-slate-600 dark:border-slate-800 dark:text-slate-300 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                {title}
              </h1>
              {subtitle && (
                <p className="hidden truncate text-xs text-slate-500 dark:text-slate-400 sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {actions}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
};
