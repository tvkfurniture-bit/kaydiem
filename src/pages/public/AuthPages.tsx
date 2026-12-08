/**
 * ============================================================================
 * Kaydiem Script Lab — Authentication & One-Time Admin Bootstrap Pages
 * File: src/pages/public/AuthPages.tsx
 * Dependencies: AuthContext, AppDataContext, appConfig, calculators, PublicLayout
 * ============================================================================
 */

import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  KeyRound,
  Lock,
  MessageCircle,
  ShieldCheck,
  UserPlus
} from 'lucide-react';
import { buildWhatsAppUrl } from '../../config/appConfig';
import { PublicLayout } from '../../components/layout/PublicLayout';
import { useAppData } from '../../context/AppDataContext';
import { useAuth } from '../../context/AuthContext';
import { isValidEmail } from '../../utils/calculators';

/* ============================================================================
 * 1. LOGIN PAGE (/login)
 * ============================================================================ */
export const LoginPage: React.FC = () => {
  const { login, isAuthenticated, isAdmin } = useAuth();
  const { settings, pushToast } = useAppData();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    document.title = `Sign In | ${settings.brand.brandName}`;
    if (isAuthenticated) {
      navigate(isAdmin ? '/admin' : '/portal', { replace: true });
    }
  }, [isAuthenticated, isAdmin, navigate, settings.brand.brandName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!isValidEmail(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setErrorMsg('Please enter your password.');
      return;
    }

    setLoading(true);
    try {
      const user = await login(email.trim(), password);
      pushToast('success', 'Welcome Back', `Signed in as ${user.FullName}`);
      const redirectFrom = (location.state as { from?: string } | null)?.from;
      if (redirectFrom) {
        navigate(redirectFrom, { replace: true });
      } else {
        navigate(user.Role === 'ADMIN' ? '/admin' : '/portal', { replace: true });
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout>
      <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-14 sm:px-6">
        <div className="card-surface p-6 sm:p-8">
          <div className="text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Partner &amp; Admin Sign In
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Access your Deal Room, milestones, financial ledger, or Admin Command Centre.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-200"
              >
                {errorMsg}
              </div>
            )}

            <div>
              <label htmlFor="login-email" className="label-text">Email Address</label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="input-field"
                required
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="login-password" className="label-text mb-0">Password</label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
                >
                  Forgot password?
                </Link>
              </div>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="input-field"
                required
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full">
              <span>{loading ? 'Signing In...' : 'Sign In'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <p>
              New entrepreneur or agency partner?{' '}
              <Link to="/register" className="font-semibold text-blue-600 hover:underline dark:text-blue-400">
                Create an Account
              </Link>
            </p>
            <p>
              First-time founder setup?{' '}
              <Link to="/bootstrap-admin" className="font-semibold text-slate-700 hover:underline dark:text-slate-300">
                Initialize Admin Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};

/* ============================================================================
 * 2. REGISTER PAGE (/register)
 * ============================================================================ */
export const RegisterPage: React.FC = () => {
  const { register, isAuthenticated, isAdmin } = useAuth();
  const { settings, tracking, pushToast } = useAppData();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyOrAgency, setCompanyOrAgency] = useState('');
  const [cityCountry, setCityCountry] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [referredByCode, setReferredByCode] = useState(tracking.referralCode || '');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    document.title = `Create Account | ${settings.brand.brandName}`;
    if (isAuthenticated) {
      navigate(isAdmin ? '/admin' : '/portal', { replace: true });
    }
  }, [isAuthenticated, isAdmin, navigate, settings.brand.brandName]);

  useEffect(() => {
    if (tracking.referralCode && !referredByCode) {
      setReferredByCode(tracking.referralCode);
    }
  }, [tracking.referralCode, referredByCode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim()) {
      setErrorMsg('Full name is required.');
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const user = await register({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        companyOrAgency: companyOrAgency.trim(),
        cityCountry: cityCountry.trim(),
        password,
        referredByCode: referredByCode.trim().toUpperCase()
      });
      pushToast('success', 'Account Created', `Welcome to ${settings.brand.brandName}, ${user.FullName}!`);
      navigate('/portal', { replace: true });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout>
      <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
        <div className="card-surface p-6 sm:p-8">
          <div className="text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
              <UserPlus className="h-5 w-5" />
            </div>
            <h1 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Create Partner &amp; Buyer Account
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Track your applications, save shortlisted ventures, and generate your referral link.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-200"
              >
                {errorMsg}
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-name" className="label-text">Full Name *</label>
                <input
                  id="reg-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label htmlFor="reg-email" className="label-text">Email *</label>
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label htmlFor="reg-phone" className="label-text">Phone / WhatsApp</label>
                <input
                  id="reg-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="reg-city" className="label-text">City &amp; Country</label>
                <input
                  id="reg-city"
                  type="text"
                  value={cityCountry}
                  onChange={(e) => setCityCountry(e.target.value)}
                  placeholder="e.g., Mumbai, India"
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="reg-company" className="label-text">Company / Agency (Optional)</label>
                <input
                  id="reg-company"
                  type="text"
                  value={companyOrAgency}
                  onChange={(e) => setCompanyOrAgency(e.target.value)}
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="reg-ref" className="label-text">Referral Code (Optional)</label>
                <input
                  id="reg-ref"
                  type="text"
                  value={referredByCode}
                  onChange={(e) => setReferredByCode(e.target.value.toUpperCase())}
                  placeholder="e.g., KSL-XXXXX"
                  className="input-field font-mono uppercase"
                />
              </div>

              <div>
                <label htmlFor="reg-pass" className="label-text">Password (Min 8 chars) *</label>
                <input
                  id="reg-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field"
                  required
                  minLength={8}
                />
              </div>

              <div>
                <label htmlFor="reg-pass2" className="label-text">Confirm Password *</label>
                <input
                  id="reg-pass2"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="input-field"
                  required
                  minLength={8}
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full">
              <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-500 dark:text-slate-400">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-blue-600 hover:underline dark:text-blue-400">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </PublicLayout>
  );
};

/* ============================================================================
 * 3. FORGOT PASSWORD (/forgot-password)
 * ============================================================================ */
export const ForgotPasswordPage: React.FC = () => {
  const { settings } = useAppData();
  const [email, setEmail] = useState('');

  useEffect(() => {
    document.title = `Account Recovery | ${settings.brand.brandName}`;
  }, [settings.brand.brandName]);

  const recoveryWhatsappUrl = buildWhatsAppUrl(
    settings.brand.whatsappNumber,
    `Hi ${settings.brand.brandName} Support, I need assistance resetting the password for my registered account email: ${email || '[enter email]'}.`
  );

  return (
    <PublicLayout>
      <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
        <div className="card-surface space-y-5 p-6 sm:p-8">
          <div className="text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-400">
              <KeyRound className="h-5 w-5" />
            </div>
            <h1 className="mt-3 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Account Password Recovery
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              For partner security, account password resets are identity-verified by our Admin team before issuing fresh credentials.
            </p>
          </div>

          <div>
            <label htmlFor="rec-email" className="label-text">Your Registered Email</label>
            <input
              id="rec-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="input-field"
            />
          </div>

          <a
            href={recoveryWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-emerald w-full"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Request Verified Reset via WhatsApp</span>
          </a>

          <p className="text-center text-xs text-slate-500">
            <Link to="/login" className="font-semibold text-blue-600 hover:underline">
              ← Return to Sign In
            </Link>
          </p>
        </div>
      </div>
    </PublicLayout>
  );
};

/* ============================================================================
 * 4. ONE-TIME ADMIN BOOTSTRAP (/bootstrap-admin)
 * ============================================================================ */
export const AdminBootstrapPage: React.FC = () => {
  const { bootstrapAdmin } = useAuth();
  const { settings, pushToast } = useAppData();
  const navigate = useNavigate();

  const [bootstrapSecret, setBootstrapSecret] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    document.title = `Initialize Admin | ${settings.brand.brandName}`;
  }, [settings.brand.brandName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!bootstrapSecret.trim()) {
      setErrorMsg('Bootstrap secret from Apps Script Properties is required.');
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMsg('Valid Admin email is required.');
      return;
    }
    if (password.length < 10) {
      setErrorMsg('Admin password must be at least 10 characters.');
      return;
    }

    setLoading(true);
    try {
      await bootstrapAdmin({
        bootstrapSecret: bootstrapSecret.trim(),
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password
      });
      pushToast('success', 'Super Admin Initialized', 'Welcome to the Admin Command Centre.');
      navigate('/admin', { replace: true });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Admin initialization failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout>
      <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
        <div className="card-surface p-6 sm:p-8">
          <div className="text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-blue-600">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h1 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
              One-Time Super Admin Bootstrap
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Requires the <code className="font-mono">BOOTSTRAP_SECRET</code> stored in Apps Script Properties. Automatically locks once an Admin exists.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-200"
              >
                {errorMsg}
              </div>
            )}

            <div>
              <label htmlFor="boot-secret" className="label-text">Bootstrap Secret *</label>
              <input
                id="boot-secret"
                type="password"
                value={bootstrapSecret}
                onChange={(e) => setBootstrapSecret(e.target.value)}
                className="input-field font-mono"
                required
              />
            </div>

            <div>
              <label htmlFor="boot-name" className="label-text">Founder / Admin Full Name *</label>
              <input
                id="boot-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="input-field"
                required
              />
            </div>

            <div>
              <label htmlFor="boot-email" className="label-text">Admin Email *</label>
              <input
                id="boot-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                required
              />
            </div>

            <div>
              <label htmlFor="boot-phone" className="label-text">Phone / WhatsApp</label>
              <input
                id="boot-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label htmlFor="boot-pass" className="label-text">Admin Password (Min 10 chars) *</label>
              <input
                id="boot-pass"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                required
                minLength={10}
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? 'Initializing...' : 'Create Super Admin'}
            </button>
          </form>
        </div>
      </div>
    </PublicLayout>
  );
};
