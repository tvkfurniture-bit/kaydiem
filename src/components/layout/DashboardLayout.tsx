/**
 * ============================================================================
 * Kaydiem Script Lab — Authenticated Portal & Admin Workspace Layout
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
  Megaphone,
  Menu,
  Moon,
  Settings,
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
  { to: '/portal/deals', label: 'Deals & Applications', icon: <Briefcase className="h-4 w-4" /> },
  { to: '/portal/milestones', label: 'Launch Milestones', icon: <CheckSquare className="h-4 w-4" /> },
  { to: '/portal/documents', label: 'Deal Room Docs', icon: <FileText className="h-4 w-4" /> },
  { to: '/portal/financials', label: 'Financials & Ledger', icon: <Wallet className="h-4 w-4" /> },
  { to: '/portal/referrals', label: 'Referrals & Growth', icon: <Share2 className="h-4 w-4" /> },
  { to: '/portal/support', label: 'Support & Profile', icon: <LifeBuoy className="h-4 w-4" /> }
];

const ADMIN_NAV: NavItem[] = [
  { to: '/admin', label: 'Command Overview', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
  { to: '/admin/ventures', label: 'Venture Portfolio', icon: <FolderKanban className="h-4 w-4" /> },
  { to: '/admin/crm', label: 'Leads & Pipeline', icon: <Briefcase className="h-4 w-4" /> },
  { to: '/admin/users', label: 'Users & Partners', icon: <Users className="h-4 w-4" /> },
  { to: '/admin/operations', label: 'Operations & Docs', icon: <CheckSquare className="h-4 w-4" /> },
  { to: '/admin/finance', label: 'Financial Ledger', icon: <Wallet className="h-4 w-4" /> },
  { to: '/admin/campaigns', label: 'Campaigns & Growth', icon: <Megaphone className="h-4 w-4" /> },
  { to: '/admin/automation', label: 'Automation & AI', icon: <Activity className="h-4 w-4" /> },
  { to: '/admin/settings', label: 'Audit & Settings', icon: <Settings className="h-4 w-4" /> }
];

export const DashboardLayout: React.FC<{
  mode: 'portal' | 'admin';
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}> = ({ mode, title, subtitle, children }) => {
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
    <div className="flex h-full flex-col justify-between bg-white p-4 dark:bg-slate-900">
      <div>
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
          <Link to="/" onClick={() => setSidebarOpen(false)}>
            <BrandLogo brandName={brandName} />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 mb-2 px-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            {mode === 'admin' ? 'Admin Command Centre' : 'Partner & Buyer Workspace'}
          </span>
        </div>

        <nav className="space-y-1" aria-label="Workspace navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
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
      </div>

      <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-slate-800">
        {isAdmin && (
          <Link
            to={mode === 'admin' ? '/portal' : '/admin'}
            onClick={() => setSidebarOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <Shield className="h-3.5 w-3.5 text-blue-600" />
            <span>{mode === 'admin' ? 'Switch to Partner View' : 'Switch to Admin Centre'}</span>
          </Link>
        )}
        <Link
          to="/"
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          <span>Public Portfolio Site</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 dark:border-slate-800 lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">{SidebarContent}</div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] border-r border-slate-200 dark:border-slate-800">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open workspace navigation"
              className="rounded-lg border border-slate-200 p-2 text-slate-600 lg:hidden dark:border-slate-800 dark:text-slate-300"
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

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {user && (
              <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900 sm:flex">
                <span className="max-w-[140px] truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {user.FullName}
                </span>
                <StatusBadge value={user.Role} />
              </div>
            )}

            <button
              type="button"
              onClick={handleLogout}
              className="btn-secondary px-3 py-1.5 text-xs"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
};
