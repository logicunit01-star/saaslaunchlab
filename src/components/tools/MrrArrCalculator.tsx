"use client";

import React, { useState, useMemo } from "react";

// Self-contained SVG Icon Components
const IconTrendingUp = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
    <polyline points="16 7 22 7 22 13"/>
  </svg>
);

const IconCheck = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const IconCopy = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
  </svg>
);

const IconRotateCcw = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
    <path d="M3 3v5h5"/>
  </svg>
);

export function MrrArrCalculator() {
  // Billing Cycle Normalization Inputs
  const [monthlyCustomers, setMonthlyCustomers] = useState<number>(100);
  const [monthlyPrice, setMonthlyPrice] = useState<number>(50);
  const [annualCustomers, setAnnualCustomers] = useState<number>(40);
  const [annualPrice, setAnnualPrice] = useState<number>(1200);

  // Monthly Movement Inputs
  const [newMrr, setNewMrr] = useState<number>(1500);
  const [expansionMrr, setExpansionMrr] = useState<number>(500);
  const [reactivationMrr, setReactivationMrr] = useState<number>(200);
  const [contractionMrr, setContractionMrr] = useState<number>(300);
  const [churnedMrr, setChurnedMrr] = useState<number>(700);
  const [copied, setCopied] = useState<boolean>(false);

  const metrics = useMemo(() => {
    const validMonthlyCust = Math.max(0, Number(monthlyCustomers) || 0);
    const validMonthlyPrice = Math.max(0, Number(monthlyPrice) || 0);
    const validAnnualCust = Math.max(0, Number(annualCustomers) || 0);
    const validAnnualPrice = Math.max(0, Number(annualPrice) || 0);

    const normalizedMonthlyMrr = Math.round(validMonthlyCust * validMonthlyPrice);
    const normalizedAnnualMrr = Math.round((validAnnualCust * validAnnualPrice) / 12);
    const startingMrr = normalizedMonthlyMrr + normalizedAnnualMrr;

    const validNew = Math.max(0, Number(newMrr) || 0);
    const validExp = Math.max(0, Number(expansionMrr) || 0);
    const validReact = Math.max(0, Number(reactivationMrr) || 0);
    const validContr = Math.max(0, Number(contractionMrr) || 0);
    const validChurn = Math.max(0, Number(churnedMrr) || 0);

    const netNewMrr = validNew + validExp + validReact - validContr - validChurn;
    const endingMrr = Math.max(0, startingMrr + netNewMrr);
    const endingArr = endingMrr * 12;
    const startingArr = startingMrr * 12;

    const mrrGrowthRate = startingMrr > 0 ? ((endingMrr - startingMrr) / startingMrr) * 100 : 0;
    const totalCustomers = validMonthlyCust + validAnnualCust;
    const arpu = totalCustomers > 0 ? Math.round(endingMrr / totalCustomers) : 0;

    return {
      normalizedMonthlyMrr,
      normalizedAnnualMrr,
      startingMrr,
      startingArr,
      netNewMrr,
      endingMrr,
      endingArr,
      mrrGrowthRate,
      arpu,
      totalCustomers
    };
  }, [monthlyCustomers, monthlyPrice, annualCustomers, annualPrice, newMrr, expansionMrr, reactivationMrr, contractionMrr, churnedMrr]);

  const copySummary = () => {
    const text = `SaaS MRR & ARR Revenue Report (Illustrative):
Starting MRR: $${metrics.startingMrr.toLocaleString()} (Monthly: $${metrics.normalizedMonthlyMrr.toLocaleString()} + Annual Normalized: $${metrics.normalizedAnnualMrr.toLocaleString()})
New MRR: +$${newMrr.toLocaleString()}
Expansion MRR: +$${expansionMrr.toLocaleString()}
Reactivation MRR: +$${reactivationMrr.toLocaleString()}
Contraction MRR: -$${contractionMrr.toLocaleString()}
Churned MRR: -$${churnedMrr.toLocaleString()}
Net New MRR: ${metrics.netNewMrr >= 0 ? "+" : "-"}$${Math.abs(metrics.netNewMrr).toLocaleString()}
Ending MRR: $${metrics.endingMrr.toLocaleString()}
Ending ARR Run Rate: $${metrics.endingArr.toLocaleString()}
Monthly MRR Growth Rate: ${metrics.mrrGrowthRate.toFixed(1)}%
Generated via SaaS Launch Lab (saaslaunchlab.com)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const resetAll = () => {
    setMonthlyCustomers(100);
    setMonthlyPrice(50);
    setAnnualCustomers(40);
    setAnnualPrice(1200);
    setNewMrr(1500);
    setExpansionMrr(500);
    setReactivationMrr(200);
    setContractionMrr(300);
    setChurnedMrr(700);
  };

  return (
    <div className="my-10 rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-50 via-white to-slate-50/50 p-5 sm:p-7 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200/80">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 mb-1.5">
            <IconTrendingUp className="w-3.5 h-3.5 text-sky-600" />
            Interactive Revenue Calculator
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            SaaS MRR &amp; ARR Growth Calculator
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Normalize monthly and annual plans, model Net New MRR movements, and project your ARR run rate.
          </p>
        </div>

        <button
          onClick={resetAll}
          type="button"
          className="self-start sm:self-center inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors bg-white px-2.5 py-1.5 rounded-lg border border-slate-200"
        >
          <IconRotateCcw className="w-3.5 h-3.5" />
          Reset Example
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6">
        {/* Left Inputs (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Group 1: Active Subscription Base */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                1. Starting Subscription Base (Normalized)
              </span>
              <span className="text-xs font-mono font-semibold text-sky-700">
                Starting MRR: ${metrics.startingMrr.toLocaleString()}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Monthly Subscribers
                </label>
                <input
                  type="number"
                  min="0"
                  value={monthlyCustomers}
                  onChange={(e) => setMonthlyCustomers(Number(e.target.value))}
                  className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Monthly Plan Price (USD)
                </label>
                <input
                  type="number"
                  min="0"
                  value={monthlyPrice}
                  onChange={(e) => setMonthlyPrice(Number(e.target.value))}
                  className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Annual Subscribers
                </label>
                <input
                  type="number"
                  min="0"
                  value={annualCustomers}
                  onChange={(e) => setAnnualCustomers(Number(e.target.value))}
                  className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Annual Upfront Price (USD/yr)
                </label>
                <input
                  type="number"
                  min="0"
                  value={annualPrice}
                  onChange={(e) => setAnnualPrice(Number(e.target.value))}
                  className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Group 2: Monthly MRR Movement */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
              2. Monthly MRR Movements (USD)
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-semibold text-emerald-700 block mb-1">
                  + New MRR
                </label>
                <input
                  type="number"
                  min="0"
                  step="100"
                  value={newMrr}
                  onChange={(e) => setNewMrr(Number(e.target.value))}
                  className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-emerald-700 block mb-1">
                  + Expansion MRR
                </label>
                <input
                  type="number"
                  min="0"
                  step="50"
                  value={expansionMrr}
                  onChange={(e) => setExpansionMrr(Number(e.target.value))}
                  className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-emerald-700 block mb-1">
                  + Reactivation MRR
                </label>
                <input
                  type="number"
                  min="0"
                  step="50"
                  value={reactivationMrr}
                  onChange={(e) => setReactivationMrr(Number(e.target.value))}
                  className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="text-xs font-semibold text-rose-700 block mb-1">
                  − Contraction MRR (Downgrades)
                </label>
                <input
                  type="number"
                  min="0"
                  step="50"
                  value={contractionMrr}
                  onChange={(e) => setContractionMrr(Number(e.target.value))}
                  className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500 font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-rose-700 block mb-1">
                  − Churned MRR (Cancellations)
                </label>
                <input
                  type="number"
                  min="0"
                  step="50"
                  value={churnedMrr}
                  onChange={(e) => setChurnedMrr(Number(e.target.value))}
                  className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500 font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Output Panel (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-900 text-slate-100 p-5 shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                Calculated Run Rate
              </span>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  metrics.mrrGrowthRate > 0
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    : metrics.mrrGrowthRate < 0
                    ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                    : "bg-slate-700 text-slate-300"
                }`}
              >
                {metrics.mrrGrowthRate >= 0 ? "+" : ""}
                {metrics.mrrGrowthRate.toFixed(1)}% MoM
              </span>
            </div>

            <div className="mb-3">
              <span className="text-xs text-slate-400 block">Ending Annual Recurring Revenue (ARR)</span>
              <span className="text-3xl font-extrabold text-white font-mono">
                ${metrics.endingArr.toLocaleString()}
              </span>
              <span className="text-xs text-slate-400 ml-1.5">/ yr run rate</span>
            </div>

            <div className="grid grid-cols-2 gap-3 my-3 py-3 border-y border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5">Ending MRR</span>
                <span className="text-sky-300 font-mono font-bold text-base">
                  ${metrics.endingMrr.toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Net New MRR</span>
                <span
                  className={`font-mono font-bold text-base ${
                    metrics.netNewMrr >= 0 ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {metrics.netNewMrr >= 0 ? "+" : "-"}${Math.abs(metrics.netNewMrr).toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Normalized Annual Plans</span>
                <span className="text-slate-200 font-mono font-semibold">
                  ${metrics.normalizedAnnualMrr.toLocaleString()} / mo
                </span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Blended ARPU</span>
                <span className="text-slate-200 font-mono font-semibold">
                  ${metrics.arpu.toLocaleString()} / cust
                </span>
              </div>
            </div>

            <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800 text-[11px] text-slate-300 leading-relaxed space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-slate-400">Starting MRR:</span>
                <span>${metrics.startingMrr.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-mono text-emerald-400">
                <span>Added (New + Exp + React):</span>
                <span>+${(newMrr + expansionMrr + reactivationMrr).toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-mono text-rose-400">
                <span>Lost (Contraction + Churn):</span>
                <span>−${(contractionMrr + churnedMrr).toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-mono font-bold text-white border-t border-slate-800 pt-1 mt-1">
                <span>Ending ARR (MRR × 12):</span>
                <span>${metrics.endingArr.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-slate-800 flex items-center justify-between gap-3">
            <span className="text-[10px] text-slate-400 leading-tight">
              Excludes one-time fees &amp; upfront cash spikes.
            </span>
            <button
              onClick={copySummary}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-sky-600 hover:bg-sky-500 text-white transition-colors shrink-0"
            >
              {copied ? (
                <>
                  <IconCheck className="w-3.5 h-3.5 text-white" />
                  Copied!
                </>
              ) : (
                <>
                  <IconCopy className="w-3.5 h-3.5" />
                  Copy Report
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Rule-of-Thumb Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-slate-200/80 text-xs">
        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="font-bold text-slate-900 mb-1">
            Normalize Every Interval
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Always divide annual upfront subscriptions by 12 and quarterly plans by 3 when calculating monthly MRR.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="font-bold text-slate-900 mb-1">
            Exclude One-Time Fees
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Setup fees, consulting, and hardware charges belong in total cash receipts, never in MRR or ARR.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="font-bold text-slate-900 mb-1">
            Separate Movement Drivers
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Pair net ARR run rate with New, Expansion, Contraction, and Churned MRR so growth drivers stay visible.
          </p>
        </div>
      </div>
    </div>
  );
}
