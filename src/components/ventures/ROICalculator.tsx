/**
 * ============================================================================
 * Kaydiem Script Lab — Deterministic Venture ROI & Profit-Share Calculator
 * File: src/components/ventures/ROICalculator.tsx
 * Dependencies: types, appConfig, calculators, VisualAssets
 * ============================================================================
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Calculator, Info, RefreshCw } from 'lucide-react';
import { formatCurrency } from '../../config/appConfig';
import type { Project } from '../../types';
import {
  calculateROIProjection,
  extractBuyoutPriceFromProject,
  extractPercentageFromProfitShare
} from '../../utils/calculators';
import { DeterministicBarChart } from '../visuals/VisualAssets';

export const ROICalculator: React.FC<{
  project?: Project | null;
  currency?: string;
  onApplyClick?: (mode: 'PARTNERSHIP' | 'BUYOUT', summaryNote: string) => void;
}> = ({ project, currency = 'INR', onApplyClick }) => {
  const defaultShare = useMemo(
    () => extractPercentageFromProfitShare(project?.ProfitShare, 40),
    [project?.ProfitShare]
  );
  const defaultBuyout = useMemo(
    () => extractBuyoutPriceFromProject(project || undefined) || 224999,
    [project]
  );

  const [mode, setMode] = useState<'PARTNERSHIP' | 'BUYOUT'>('PARTNERSHIP');
  const [activeClients, setActiveClients] = useState<number>(50);
  const [monthlyFeePerClient, setMonthlyFeePerClient] = useState<number>(999);
  const [newClientsPerMonth, setNewClientsPerMonth] = useState<number>(5);
  const [onboardingFeePerClient, setOnboardingFeePerClient] = useState<number>(3000);
  const [monthlyOperatingCost, setMonthlyOperatingCost] = useState<number>(2500);
  const [partnerSharePct, setPartnerSharePct] = useState<number>(defaultShare);
  const [buyoutPrice, setBuyoutPrice] = useState<number>(defaultBuyout);

  useEffect(() => {
    setPartnerSharePct(defaultShare);
    setBuyoutPrice(defaultBuyout);
  }, [defaultShare, defaultBuyout]);

  const effectiveSharePct = mode === 'BUYOUT' ? 100 : partnerSharePct;

  const result = useMemo(
    () =>
      calculateROIProjection({
        activeClients,
        monthlyFeePerClient,
        newClientsPerMonth,
        onboardingFeePerClient,
        monthlyOperatingCost,
        partnerSharePct: effectiveSharePct,
        buyoutPrice: mode === 'BUYOUT' ? buyoutPrice : 0
      }),
    [
      activeClients,
      monthlyFeePerClient,
      newClientsPerMonth,
      onboardingFeePerClient,
      monthlyOperatingCost,
      effectiveSharePct,
      buyoutPrice,
      mode
    ]
  );

  const handleReset = () => {
    setActiveClients(50);
    setMonthlyFeePerClient(999);
    setNewClientsPerMonth(5);
    setOnboardingFeePerClient(3000);
    setMonthlyOperatingCost(2500);
    setPartnerSharePct(defaultShare);
    setBuyoutPrice(defaultBuyout);
  };

  const scenarioSummary = `${mode} Model: ${activeClients} active clients @ ${formatCurrency(monthlyFeePerClient, currency)}/mo = ${formatCurrency(result.partnerMonthlyEarnings, currency)}/mo projected partner share.`;

  return (
    <div className="card-surface overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="flex items-center gap-2.5">
          <div className="rounded-lg bg-blue-600 p-2 text-white">
            <Calculator className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Deterministic Venture ROI &amp; Profit-Share Modeler
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {project ? `Modeling ${project.ProjectName}` : 'Adjust assumptions to inspect transparent unit economics'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setMode('PARTNERSHIP')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                mode === 'PARTNERSHIP'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              Founding Partner ({partnerSharePct}%)
            </button>
            <button
              type="button"
              onClick={() => setMode('BUYOUT')}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                mode === 'BUYOUT'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              Turnkey Buyout (100%)
            </button>
          </div>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset assumptions"
            title="Reset assumptions"
            className="btn-secondary p-2"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-12">
        {/* Left Inputs */}
        <div className="space-y-4 lg:col-span-6">
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
              <label htmlFor="roi-active-clients">Active Paying Customers / Stores</label>
              <span className="font-mono">{activeClients}</span>
            </div>
            <input
              id="roi-active-clients"
              type="range"
              min={1}
              max={500}
              step={1}
              value={activeClients}
              onChange={(e) => setActiveClients(Number(e.target.value))}
              className="mt-1.5 w-full accent-blue-600"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="roi-monthly-fee" className="label-text">
                Monthly Fee ({currency})
              </label>
              <input
                id="roi-monthly-fee"
                type="number"
                min={0}
                value={monthlyFeePerClient}
                onChange={(e) => setMonthlyFeePerClient(Math.max(0, Number(e.target.value)))}
                className="input-field font-mono"
              />
            </div>

            <div>
              <label htmlFor="roi-new-clients" className="label-text">
                New Onboardings / Month
              </label>
              <input
                id="roi-new-clients"
                type="number"
                min={0}
                value={newClientsPerMonth}
                onChange={(e) => setNewClientsPerMonth(Math.max(0, Number(e.target.value)))}
                className="input-field font-mono"
              />
            </div>

            <div>
              <label htmlFor="roi-onboarding-fee" className="label-text">
                Onboarding Fee / Client ({currency})
              </label>
              <input
                id="roi-onboarding-fee"
                type="number"
                min={0}
                value={onboardingFeePerClient}
                onChange={(e) => setOnboardingFeePerClient(Math.max(0, Number(e.target.value)))}
                className="input-field font-mono"
              />
            </div>

            <div>
              <label htmlFor="roi-op-cost" className="label-text">
                Direct Monthly Costs ({currency})
              </label>
              <input
                id="roi-op-cost"
                type="number"
                min={0}
                value={monthlyOperatingCost}
                onChange={(e) => setMonthlyOperatingCost(Math.max(0, Number(e.target.value)))}
                className="input-field font-mono"
              />
            </div>
          </div>

          {mode === 'PARTNERSHIP' ? (
            <div>
              <label htmlFor="roi-share-pct" className="label-text">
                Partner Net Profit Share (%)
              </label>
              <input
                id="roi-share-pct"
                type="number"
                min={0}
                max={100}
                value={partnerSharePct}
                onChange={(e) => setPartnerSharePct(Math.min(100, Math.max(0, Number(e.target.value))))}
                className="input-field font-mono"
              />
            </div>
          ) : (
            <div>
              <label htmlFor="roi-buyout-price" className="label-text">
                Turnkey System Acquisition Price ({currency})
              </label>
              <input
                id="roi-buyout-price"
                type="number"
                min={0}
                value={buyoutPrice}
                onChange={(e) => setBuyoutPrice(Math.max(0, Number(e.target.value)))}
                className="input-field font-mono"
              />
            </div>
          )}

          <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
            <span>
              <strong>Mathematical Simulation Only:</strong> Outputs are calculated deterministically from your inputs above and do not constitute guaranteed sales or income.
            </span>
          </div>
        </div>

        {/* Right Deterministic Outputs */}
        <div className="flex flex-col justify-between space-y-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/50 lg:col-span-6">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
              <span className="text-[11px] font-semibold uppercase text-slate-400">
                Your Monthly Share ({effectiveSharePct}%)
              </span>
              <p className="mt-1 font-mono text-xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                {formatCurrency(result.partnerMonthlyEarnings, currency)}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900">
              <span className="text-[11px] font-semibold uppercase text-slate-400">
                Annualized Run-Rate
              </span>
              <p className="mt-1 font-mono text-xl font-bold tabular-nums text-slate-900 dark:text-white">
                {formatCurrency(result.annualizedPartnerEarnings, currency)}
              </p>
            </div>
          </div>

          <DeterministicBarChart
            items={[
              {
                label: 'Monthly Recurring Revenue (MRR)',
                value: result.monthlyRecurringRevenue,
                formatted: formatCurrency(result.monthlyRecurringRevenue, currency),
                colorClass: 'bg-blue-600'
              },
              {
                label: 'Monthly Onboarding Fees',
                value: result.monthlyOnboardingRevenue,
                formatted: formatCurrency(result.monthlyOnboardingRevenue, currency),
                colorClass: 'bg-indigo-500'
              },
              {
                label: 'Net Distributable Profit',
                value: result.monthlyNetDistributableProfit,
                formatted: formatCurrency(result.monthlyNetDistributableProfit, currency),
                colorClass: 'bg-emerald-500'
              },
              {
                label: 'Direct Monthly Operating Cost',
                value: result.monthlyOperatingCost,
                formatted: formatCurrency(result.monthlyOperatingCost, currency),
                colorClass: 'bg-amber-500'
              }
            ]}
          />

          <div className="space-y-1.5 border-t border-slate-200 pt-3 text-xs dark:border-slate-800">
            <div className="flex justify-between">
              <span className="text-slate-500 dark:text-slate-400">Total Monthly Gross Revenue</span>
              <span className="font-mono font-semibold tabular-nums">
                {formatCurrency(result.totalMonthlyGrossRevenue, currency)}
              </span>
            </div>
            {mode === 'PARTNERSHIP' ? (
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">
                  Tech &amp; Infrastructure Share ({100 - effectiveSharePct}%)
                </span>
                <span className="font-mono font-semibold tabular-nums">
                  {formatCurrency(result.founderMonthlyShare, currency)}
                </span>
              </div>
            ) : (
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Estimated Buyout Payback</span>
                <span className="font-mono font-semibold tabular-nums text-blue-600 dark:text-blue-400">
                  {result.estimatedBuyoutPaybackMonths !== null
                    ? `${result.estimatedBuyoutPaybackMonths} months`
                    : 'N/A (increase net profit)'}
                </span>
              </div>
            )}
          </div>

          {onApplyClick && (
            <button
              type="button"
              onClick={() => onApplyClick(mode, scenarioSummary)}
              className="btn-emerald w-full"
            >
              Proceed with {mode === 'BUYOUT' ? 'Turnkey Buyout' : 'Founding Partnership'} Inquiry
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
