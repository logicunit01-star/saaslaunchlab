"use client";

import React, { useState, useMemo } from "react";

// Self-contained SVG Icon Components
const IconAlertTriangle = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
    <path d="M12 9v4"/>
    <path d="M12 17h.01"/>
  </svg>
);

const IconWrench = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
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

type DebtCategory = "database" | "architecture" | "testing" | "code" | "security";

export function TechDebtCalculator() {
  const [developers, setDevelopers] = useState<number>(4);
  const [monthlyCostPerDev, setMonthlyCostPerDev] = useState<number>(6500);
  const [reworkPercent, setReworkPercent] = useState<number>(20);
  const [primaryDebt, setPrimaryDebt] = useState<DebtCategory>("database");
  const [hasProductionIncidents, setHasProductionIncidents] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const assessment = useMemo(() => {
    const validDevs = Math.max(1, Number(developers) || 1);
    const validCost = Math.max(1000, Number(monthlyCostPerDev) || 1000);
    const validRework = Math.max(5, Math.min(60, Number(reworkPercent) || 5));

    const monthlyPayroll = validDevs * validCost;
    const monthlyDragCost = Math.round(monthlyPayroll * (validRework / 100));
    const quarterlyDragCost = monthlyDragCost * 3;
    const annualDragCost = monthlyDragCost * 12;

    // 260 working days/yr * validDevs * (validRework / 100) / 5 days per week = dev-weeks lost/yr
    const lostDevWeeksPerYear = Math.round((validDevs * 52) * (validRework / 100));

    let priority: "P0: Critical" | "P1: High" | "P2: Moderate" = "P2: Moderate";
    let recommendedCapacityPct = 15;
    let actionPlan = "";
    let quickWin = "";

    if (hasProductionIncidents || primaryDebt === "security" || validRework >= 35) {
      priority = "P0: Critical";
      recommendedCapacityPct = 30;
    } else if (validRework >= 20 || primaryDebt === "database" || primaryDebt === "architecture") {
      priority = "P1: High";
      recommendedCapacityPct = 20;
    } else {
      priority = "P2: Moderate";
      recommendedCapacityPct = 15;
    }

    switch (primaryDebt) {
      case "database":
        actionPlan = "Run EXPLAIN (ANALYZE, BUFFERS) on top slow queries, enforce tenant_id composite indexes, and test schema migrations in staging before touching production.";
        quickWin = "Add missing composite indexes on hot billing and dashboard tables first.";
        break;
      case "architecture":
        actionPlan = "Extract duplicated business logic (pricing, permissions, webhooks) into single-source services without attempting an all-at-once full system rewrite.";
        quickWin = "Define strict interface boundaries around the most frequently modified module.";
        break;
      case "testing":
        actionPlan = "Stop relying on manual QA before every release. Write end-to-end tests covering authentication, tenant isolation, and Stripe/billing webhooks first.";
        quickWin = "Block merges on PRs missing automated coverage for revenue-critical endpoints.";
        break;
      case "code":
        actionPlan = "Apply the Boy Scout rule incrementally: add tests before touching fragile modules, remove dead branches, and document complex domain rules.";
        quickWin = "Refactor the 3 highest-churn files causing recurring sprint delays.";
        break;
      case "security":
        actionPlan = "Audit outdated dependencies with known CVEs, enforce server-side tenant authorization across all APIs, and eliminate hardcoded secrets or manual deploy steps.";
        quickWin = "Automate dependency vulnerability scanning and cross-tenant integration tests in CI.";
        break;
    }

    return {
      monthlyDragCost,
      quarterlyDragCost,
      annualDragCost,
      lostDevWeeksPerYear,
      priority,
      recommendedCapacityPct,
      actionPlan,
      quickWin
    };
  }, [developers, monthlyCostPerDev, reworkPercent, primaryDebt, hasProductionIncidents]);

  const copySummary = () => {
    const text = `SaaS Technical Debt Impact Estimate (Illustrative):
Team: ${developers} engineers ($${monthlyCostPerDev.toLocaleString()}/mo avg)
Estimated Rework Drag: ${reworkPercent}%
Monthly Drag Cost: $${assessment.monthlyDragCost.toLocaleString()} / mo
Quarterly Drag Cost: $${assessment.quarterlyDragCost.toLocaleString()} / qtr
Annual Engineering Time Lost: ~${assessment.lostDevWeeksPerYear} developer-weeks / yr
Priority Classification: ${assessment.priority}
Suggested Maintenance Allocation: ${assessment.recommendedCapacityPct}% of sprint capacity
First Step: ${assessment.actionPlan}
Generated via SaaS Launch Lab (saaslaunchlab.com)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const resetAll = () => {
    setDevelopers(4);
    setMonthlyCostPerDev(6500);
    setReworkPercent(20);
    setPrimaryDebt("database");
    setHasProductionIncidents(false);
  };

  return (
    <div className="my-10 rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-50 via-white to-slate-50/50 p-5 sm:p-7 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200/80">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 mb-1.5">
            <IconWrench className="w-3.5 h-3.5 text-sky-600" />
            Interactive Engineering Estimator
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            SaaS Technical Debt Cost &amp; Priority Calculator
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Estimate how much engineering rework costs your SaaS quarterly and get a prioritized remediation plan.
          </p>
        </div>

        <button
          onClick={resetAll}
          type="button"
          className="self-start sm:self-center inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors bg-white px-2.5 py-1.5 rounded-lg border border-slate-200"
        >
          <IconRotateCcw className="w-3.5 h-3.5" />
          Reset Inputs
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6">
        {/* Left Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Team Size & Monthly Loaded Cost */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-sm font-semibold text-slate-800">
                  Engineering Team Size
                </label>
                <span className="text-xs font-mono font-medium text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                  {developers} devs
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                step="1"
                value={developers}
                onChange={(e) => setDevelopers(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                <span>1 dev</span>
                <span>15 devs</span>
                <span>30 devs</span>
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-800 block mb-1.5">
                Avg. Monthly Cost / Engineer (USD)
              </label>
              <input
                type="number"
                min="1000"
                max="30000"
                step="500"
                value={monthlyCostPerDev}
                onChange={(e) => setMonthlyCostPerDev(Number(e.target.value))}
                className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono"
              />
            </div>
          </div>

          {/* 2. Rework & Friction Percentage */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-sm font-semibold text-slate-800">
                Sprint Time Lost to Avoidable Rework &amp; Workarounds
              </label>
              <span className="text-xs font-mono font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                {reworkPercent}% drag
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="50"
              step="5"
              value={reworkPercent}
              onChange={(e) => setReworkPercent(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
            />
            <div className="flex justify-between text-[11px] text-slate-500 mt-1">
              <span>Healthy (5–10%)</span>
              <span>Moderate Friction (20%)</span>
              <span>Severe Slowdown (40%+)</span>
            </div>
          </div>

          {/* 3. Primary Technical Debt Category */}
          <div>
            <label className="text-sm font-semibold text-slate-800 block mb-1.5">
              Primary Bottleneck Area
            </label>
            <select
              value={primaryDebt}
              onChange={(e) => setPrimaryDebt(e.target.value as DebtCategory)}
              className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            >
              <option value="database">Database Debt: Slow queries, missing indexes, risky migrations</option>
              <option value="architecture">Architecture Debt: Tightly coupled modules &amp; duplicated billing/auth logic</option>
              <option value="testing">Testing &amp; Release Debt: Manual QA bottlenecks &amp; regression bugs</option>
              <option value="code">Code Debt: Fragile functions &amp; temporary workarounds left in production</option>
              <option value="security">Security &amp; Dependency Debt: Outdated packages &amp; inconsistent authorization</option>
            </select>
          </div>

          {/* 4. Production Incident Toggle */}
          <div className="bg-white p-3.5 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Is Technical Debt Causing Customer-Facing Bugs or Outages?
                </p>
                <p className="text-xs text-slate-500">
                  Elevates remediation priority to P0/Critical and adjusts sprint maintenance buffer.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHasProductionIncidents(!hasProductionIncidents)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  hasProductionIncidents ? "bg-rose-600" : "bg-slate-300"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    hasProductionIncidents ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Right Output Panel (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-900 text-slate-100 p-5 shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                Illustrative Debt Estimate
              </span>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  assessment.priority.startsWith("P0")
                    ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                    : assessment.priority.startsWith("P1")
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                    : "bg-sky-500/20 text-sky-300 border border-sky-500/30"
                }`}
              >
                {assessment.priority}
              </span>
            </div>

            <div className="mb-3">
              <span className="text-xs text-slate-400 block">Estimated Quarterly Rework Cost</span>
              <span className="text-3xl font-extrabold text-white font-mono">
                ${assessment.quarterlyDragCost.toLocaleString()}
              </span>
              <span className="text-xs text-slate-400 ml-1.5">/ quarter</span>
            </div>

            <div className="grid grid-cols-2 gap-2 my-3 py-3 border-y border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5">Monthly Drag</span>
                <span className="text-amber-300 font-mono font-bold text-sm">
                  ${assessment.monthlyDragCost.toLocaleString()} / mo
                </span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Lost Output / Year</span>
                <span className="text-sky-300 font-mono font-bold text-sm">
                  ~{assessment.lostDevWeeksPerYear} dev-weeks
                </span>
              </div>
              <div className="mt-1 col-span-2">
                <span className="text-slate-400 block mb-0.5">Suggested Maintenance Capacity</span>
                <span className="text-emerald-400 font-semibold">
                  Allocate ~{assessment.recommendedCapacityPct}% of each sprint to targeted debt payoff
                </span>
              </div>
            </div>

            {/* Actionable Next Step */}
            <div className="space-y-2 text-xs">
              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800">
                <span className="text-sky-400 font-semibold block mb-1">Recommended First Action:</span>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  {assessment.actionPlan}
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-200 text-[11px] leading-relaxed">
                <span className="font-semibold block mb-0.5">Quick Win:</span>
                {assessment.quickWin}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-slate-800 flex items-center justify-between gap-3">
            <span className="text-[10px] text-slate-400 leading-tight">
              Illustrative estimate only; not a fixed benchmark.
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
                  Copy Estimate
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Rule-of-Thumb Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-slate-200/80 text-xs">
        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            P0: Security &amp; Reliability
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Address tenant isolation flaws, critical CVEs, and outage triggers immediately before shipping new features.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            P1: Velocity Bottlenecks
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Refactor high-churn modules and slow queries that force multi-day workarounds on every sprint ticket.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            P2/P3: Boy Scout Rule
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Clean up minor code smells incrementally when modifying nearby files instead of scheduling full rewrites.
          </p>
        </div>
      </div>
    </div>
  );
}
