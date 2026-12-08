/**
 * ============================================================================
 * Kaydiem Script Lab — Authenticated Partner & Admin Dashboard Layout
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
  FolderOpen,
  IndianRupee,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Menu,
  Moon,
  Rocket,
  Share2,
  ShieldCheck,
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

const PORTAL_NAV: NavItem[] = [
  { to: '/portal', label: 'Overview', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
  { to: '/portal/deals', label: 'My Deals & Apps', icon: <Briefcase className="h-4 w-4" /> },
  { to: '/portal/milestones', label: 'Launch Milestones', icon: <CheckSquare className="h-4 w-4" /> },
  { to: '/portal/documents', label: 'Deal Room Docs', icon: <FolderOpen className="h-4 w-4" /> },
  { to: '/portal/financials', label: 'Financials & Ledger', icon: <IndianRupee className="h-4 w-4" /> },
  { to: '/portal/referrals', label: 'Referrals & Growth', icon: <Share2 className="h-4 w-4" /> },
  { to: '/portal/support', label: 'Support & Profile', icon: <LifeBuoy className="h-4 w-4" /> }
];

const ADMIN_NAV: NavItem[] = [
  { to: '/admin', label: 'Executive Overview', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
  { to: '/admin/ventures', label: 'Ventures Portfolio', icon: <Rocket className="h-4 w-4" /> },
  { to: '/admin/crm', label: 'Leads & Users CRM', icon: <Users className="h-4 w-4" /> },
  { to: '/admin/operations', label: 'Operations & Docs', icon: <FolderOpen className="h-4 w-4" /> },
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

  const navItems = mode === 'admin' ? ADMIN_NAV : PORTAL_NAV;
  const brandName = settings.brand.brandName || 'Kaydiem Script Lab';

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const renderNavLinks = () => (
    <nav className="space-y-1 px-3 py-4" aria-label={mode === 'admin' ? 'Admin navigation' : 'Portal navigation'}>
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={() => setSidebarOpen(false)}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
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
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar (Persistent on Desktop, Drawer on Mobile) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800">
          <Link to="/" onClick={() => setSidebarOpen(false)}>
            <BrandLogo brandName={brandName} />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="rounded-lg p-1 text-slate-500 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Workspace Badge */}
        <div className="border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {mode === 'admin' ? 'Admin Command Centre' : 'Partner & Buyer Portal'}
            </span>
            {user && <StatusBadge value={user.Role} />}
          </div>
          {user && (
            <p className="mt-1 truncate text-xs font-medium text-slate-700 dark:text-slate-300">
              {user.FullName}
            </p>
          )}
        </div>

        <div className="flex-1 overflow-y-auto">{renderNavLinks()}</div>

        {/* Bottom Workspace Switcher */}
        <div className="space-y-2 border-t border-slate-200 p-3 dark:border-slate-800">
          {isAdmin && (
            <Link
              to={mode === 'admin' ? '/portal' : '/admin'}
              onClick={() => setSidebarOpen(false)}
              className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
                {mode === 'admin' ? 'Switch to Partner View' : 'Open Admin Centre'}
              </span>
            </Link>
          )}
          <Link
            to="/"
            className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <span>Public Portfolio Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/50"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar navigation"
              className="rounded-lg border border-slate-200 p-2 text-slate-600 dark:border-slate-700 dark:text-slate-300 lg:hidden"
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

          <div className="flex items-center gap-2">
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
