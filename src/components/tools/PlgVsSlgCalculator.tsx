"use client";

import React, { useState, useMemo } from "react";

// Self-contained SVG Icon Components
const IconCompass = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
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

type SetupComplexity = "self_serve" | "guided" | "enterprise";
type BuyerStructure = "individual" | "team_lead" | "committee";

export function PlgVsSlgCalculator() {
  const [acv, setAcv] = useState<number>(2400);
  const [setupComplexity, setSetupComplexity] = useState<SetupComplexity>("self_serve");
  const [buyerStructure, setBuyerStructure] = useState<BuyerStructure>("team_lead");
  const [monthlyLeads, setMonthlyLeads] = useState<number>(1000);
  const [conversionRate, setConversionRate] = useState<number>(4);
  const [copied, setCopied] = useState<boolean>(false);

  const model = useMemo(() => {
    const validAcv = Math.max(120, Number(acv) || 120);
    const validLeads = Math.max(10, Number(monthlyLeads) || 10);
    const validConv = Math.max(0.5, Math.min(40, Number(conversionRate) || 1));

    // Score PLG vs SLG fit
    let plgScore = 0;
    if (validAcv <= 1800) plgScore += 3;
    else if (validAcv <= 12000) plgScore += 2;
    else plgScore += 0;

    if (setupComplexity === "self_serve") plgScore += 3;
    else if (setupComplexity === "guided") plgScore += 1;

    if (buyerStructure === "individual") plgScore += 3;
    else if (buyerStructure === "team_lead") plgScore += 2;

    let recommendedModel: "Product-Led Growth (PLG)" | "Hybrid (Product-Led Sales)" | "Sales-Led Growth (SLG)" = "Hybrid (Product-Led Sales)";
    let badgeTone: "emerald" | "sky" | "purple" = "sky";
    let primaryMotion = "";
    let pricingRecommendation = "";
    let keyFocusMetric = "";
    let warning = "";

    if (plgScore >= 7) {
      recommendedModel = "Product-Led Growth (PLG)";
      badgeTone = "emerald";
      primaryMotion = "Self-serve signup with automated onboarding, contextual upgrade prompts, and viral workspace invites.";
      pricingRecommendation = "Transparent monthly/annual tiers with freemium or 14-day free trial entry.";
      keyFocusMetric = "Time-to-Value (TTV), Activation Rate & Trial-to-Paid %";
      warning = "Watch free-tier support and cloud costs so non-paying trial users do not erode unit margins.";
    } else if (plgScore >= 4) {
      recommendedModel = "Hybrid (Product-Led Sales)";
      badgeTone = "sky";
      primaryMotion = "Self-serve trial for bottom-up adoption paired with sales-assist triggered by Product Qualified Leads (PQLs).";
      pricingRecommendation = "Published self-serve plans plus a Custom/Enterprise tier for security & procurement.";
      keyFocusMetric = "PQL Conversion Rate, Expansion MRR & Sales-Assist Win Rate";
      warning = "Define clear handoff triggers so sales reps focus only on high-intent workspaces rather than low-ACV signups.";
    } else {
      recommendedModel = "Sales-Led Growth (SLG)";
      badgeTone = "purple";
      primaryMotion = "Demo requests, qualification discovery, tailored technical POCs, security review, and guided onboarding.";
      pricingRecommendation = "Annual or multi-year custom contracts with implementation support and SLAs.";
      keyFocusMetric = "Qualified Pipeline Coverage, Win Rate, Sales Cycle & Average ACV";
      warning = "Avoid offering manual custom demos to tiny prospects where CAC exceeds first-year contract value.";
    }

    const monthlyNewCustomers = Math.max(1, Math.round(validLeads * (validConv / 100)));
    const monthlyNewArr = monthlyNewCustomers * validAcv;
    const monthlyNewMrr = Math.round(monthlyNewArr / 12);

    // Illustrative CAC viability check: rough rule-of-thumb sustainable CAC ceiling (~33% of 1st yr ACV or 12mo payback)
    const maxHealthyCac = Math.round(validAcv * 0.65);

    return {
      recommendedModel,
      badgeTone,
      primaryMotion,
      pricingRecommendation,
      keyFocusMetric,
      warning,
      monthlyNewCustomers,
      monthlyNewArr,
      monthlyNewMrr,
      maxHealthyCac
    };
  }, [acv, setupComplexity, buyerStructure, monthlyLeads, conversionRate]);

  const copyRecommendation = () => {
    const text = `SaaS Go-To-Market Fit Summary (Illustrative):
Recommended Model: ${model.recommendedModel}
Target ACV: $${acv.toLocaleString()} / yr
Setup Profile: ${setupComplexity} | Buyer: ${buyerStructure}
Estimated New Customers / Mo: ${model.monthlyNewCustomers} (${conversionRate}% of ${monthlyLeads.toLocaleString()} leads/signups)
Projected New MRR Added: +$${model.monthlyNewMrr.toLocaleString()} / mo (+$${model.monthlyNewArr.toLocaleString()} New ARR/mo)
Illustrative CAC Guardrail (<8mo payback): ~$${model.maxHealthyCac.toLocaleString()}
Motion: ${model.primaryMotion}
Primary Metrics: ${model.keyFocusMetric}
Generated via SaaS Launch Lab (saaslaunchlab.com)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const resetAll = () => {
    setAcv(2400);
    setSetupComplexity("self_serve");
    setBuyerStructure("team_lead");
    setMonthlyLeads(1000);
    setConversionRate(4);
  };

  return (
    <div className="my-10 rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-50 via-white to-slate-50/50 p-5 sm:p-7 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200/80">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 mb-1.5">
            <IconCompass className="w-3.5 h-3.5 text-sky-600" />
            Interactive Strategy Advisor
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            PLG vs. SLG Strategy &amp; Pipeline Calculator
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Evaluate contract size, onboarding friction, and buyer profile to choose your optimal go-to-market motion.
          </p>
        </div>

        <button
          onClick={resetAll}
          type="button"
          className="self-start sm:self-center inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors bg-white px-2.5 py-1.5 rounded-lg border border-slate-200"
        >
          <IconRotateCcw className="w-3.5 h-3.5" />
          Reset Defaults
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6">
        {/* Left Inputs (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Target Annual Contract Value (ACV) */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-sm font-semibold text-slate-800">
                Target Annual Contract Value (ACV)
              </label>
              <span className="text-xs font-mono font-medium text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                ${acv.toLocaleString()} / yr (${Math.round(acv / 12).toLocaleString()}/mo)
              </span>
            </div>
            <input
              type="range"
              min="300"
              max="50000"
              step="300"
              value={acv}
              onChange={(e) => setAcv(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
            />
            <div className="flex justify-between text-[11px] text-slate-500 mt-1">
              <span>Low ACV ($300/yr)</span>
              <span>Mid-Market ($10k–$15k)</span>
              <span>Enterprise ($50k+/yr)</span>
            </div>
          </div>

          {/* 2. Onboarding & Setup Complexity */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-slate-800 block mb-1.5">
                Setup &amp; Time to Value
              </label>
              <select
                value={setupComplexity}
                onChange={(e) => setSetupComplexity(e.target.value as SetupComplexity)}
                className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="self_serve">Self-Serve (Value in &lt; 15 mins)</option>
                <option value="guided">Moderate (Requires API / Data Sync)</option>
                <option value="enterprise">Complex (Security Review &amp; Custom Setup)</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-800 block mb-1.5">
                Typical Buyer &amp; Approval
              </label>
              <select
                value={buyerStructure}
                onChange={(e) => setBuyerStructure(e.target.value as BuyerStructure)}
                className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="individual">Individual / End-User Credit Card</option>
                <option value="team_lead">Team Lead / Department Manager</option>
                <option value="committee">Multi-Stakeholder &amp; Procurement</option>
              </select>
            </div>
          </div>

          {/* 3. Funnel Volume & Conversion */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
              Illustrative Monthly Acquisition Funnel
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-slate-700">
                    Monthly Signups / Leads
                  </label>
                  <span className="text-xs font-mono text-slate-700">
                    {monthlyLeads.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="10000"
                  step="50"
                  value={monthlyLeads}
                  onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-semibold text-slate-700">
                    Trial / Lead Conversion %
                  </label>
                  <span className="text-xs font-mono text-slate-700">
                    {conversionRate}%
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="0.5"
                  value={conversionRate}
                  onChange={(e) => setConversionRate(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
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
                Recommended GTM Strategy
              </span>
              <span
                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                  model.badgeTone === "emerald"
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    : model.badgeTone === "sky"
                    ? "bg-sky-500/20 text-sky-300 border border-sky-500/30"
                    : "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                }`}
              >
                {model.badgeTone === "emerald" ? "Self-Serve Fit" : model.badgeTone === "sky" ? "Hybrid Fit" : "Enterprise Fit"}
              </span>
            </div>

            <h4 className="text-xl font-extrabold text-white mb-2 leading-snug">
              {model.recommendedModel}
            </h4>

            <div className="grid grid-cols-2 gap-2.5 my-3 py-3 border-y border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5">New MRR Added / Mo</span>
                <span className="text-emerald-400 font-mono font-bold text-base">
                  +${model.monthlyNewMrr.toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">New Deals / Mo</span>
                <span className="text-sky-300 font-mono font-bold text-base">
                  {model.monthlyNewCustomers.toLocaleString()} accounts
                </span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">New ARR Added / Mo</span>
                <span className="text-slate-200 font-mono font-semibold">
                  +${model.monthlyNewArr.toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Max CAC Guardrail</span>
                <span className="text-amber-300 font-mono font-semibold">
                  ~${model.maxHealthyCac.toLocaleString()} / deal
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800">
                <span className="text-sky-400 font-semibold block mb-0.5">Go-To-Market Playbook:</span>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  {model.primaryMotion}
                </p>
              </div>

              <div className="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800">
                <span className="text-emerald-400 font-semibold block mb-0.5">Core Metrics to Track:</span>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  {model.keyFocusMetric}
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200 text-[11px] leading-relaxed">
                <span className="font-semibold block mb-0.5">Execution Watchout:</span>
                {model.warning}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-slate-800 flex items-center justify-between gap-3">
            <span className="text-[10px] text-slate-400 leading-tight">
              Illustrative model based on your inputs.
            </span>
            <button
              onClick={copyRecommendation}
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
                  Copy Strategy
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Comparison Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-slate-200/80 text-xs">
        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Product-Led (PLG)
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Best when users can activate quickly on their own and annual contract prices cannot sustain high outbound sales overhead.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
            <span className="w-2 h-2 rounded-full bg-sky-500"></span>
            Hybrid (Product-Led Sales)
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Combines frictionless self-serve product trials with proactive sales outreach when high-value accounts hit usage milestones.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            Sales-Led (SLG)
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Essential for complex workflows, custom integrations, security compliance reviews, and multi-stakeholder enterprise contracts.
          </p>
        </div>
      </div>
    </div>
  );
}
