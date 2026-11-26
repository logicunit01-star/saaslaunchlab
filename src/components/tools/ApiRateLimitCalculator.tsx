"use client";

import React, { useState, useMemo } from "react";

// Self-contained SVG Icon Components
const IconShield = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
);

const IconZap = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>
  </svg>
);

const IconClock = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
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

type TierType = "public" | "authenticated" | "pro_api" | "enterprise" | "ai_endpoint";
type AlgorithmType = "sliding_window" | "token_bucket" | "fixed_window";

export function ApiRateLimitCalculator() {
  const [tier, setTier] = useState<TierType>("authenticated");
  const [algorithm, setAlgorithm] = useState<AlgorithmType>("sliding_window");
  const [activeUsers, setActiveUsers] = useState<number>(1500);
  const [payloadKb, setPayloadKb] = useState<number>(4);
  const [copied, setCopied] = useState<boolean>(false);

  const policy = useMemo(() => {
    let requestsPerMin = 120;
    let burstAllowance = 25;
    let limitHeader = "120";
    let windowSeconds = 60;
    let tierName = "Authenticated Web Client";
    let keyStrategy = "tenant_id:user_id";
    let recommendation = "";
    let warning = "";

    switch (tier) {
      case "public":
        requestsPerMin = 30;
        burstAllowance = 10;
        limitHeader = "30";
        windowSeconds = 60;
        tierName = "Anonymous / Public Endpoints";
        keyStrategy = "client_ip:endpoint_hash";
        recommendation = "Apply strict IP rate limits with CAPTCHA or Turnstile challenge on repeated 429 threshold.";
        warning = "Do not set limits too high on login or registration endpoints to prevent automated credential stuffing.";
        break;
      case "authenticated":
        requestsPerMin = 120;
        burstAllowance = 30;
        limitHeader = "120";
        windowSeconds = 60;
        tierName = "Standard SaaS User (Browser / App)";
        keyStrategy = "tenant_id:user_id";
        recommendation = "Rate limit per authenticated user session. Allows smooth UI navigation while preventing runaway client loops.";
        warning = "Never rate limit authenticated web users purely by IP, as corporate offices share a single egress NAT gateway.";
        break;
      case "pro_api":
        requestsPerMin = 600;
        burstAllowance = 100;
        limitHeader = "600";
        windowSeconds = 60;
        tierName = "Developer API Key (Pro Tier)";
        keyStrategy = "api_key_id:organization_id";
        recommendation = "Enforce rate limit at the API Gateway layer using API Key hash. Pair with monthly total quota enforcement.";
        warning = "Provide detailed Retry-After and standard RFC 6585 headers so programmatic clients can back off smoothly.";
        break;
      case "enterprise":
        requestsPerMin = 3000;
        burstAllowance = 500;
        limitHeader = "3000";
        windowSeconds = 60;
        tierName = "Enterprise High-Throughput Key";
        keyStrategy = "enterprise_tenant_id";
        recommendation = "Dedicated token bucket with high burst tolerance for bulk ingestion and ERP/CRM continuous sync.";
        warning = "Ensure backend database connection pooling and replica routing can sustain peak burst throughput without lock contention.";
        break;
      case "ai_endpoint":
        requestsPerMin = 20;
        burstAllowance = 5;
        limitHeader = "20";
        windowSeconds = 60;
        tierName = "AI Generation / LLM Endpoint";
        keyStrategy = "tenant_id:user_id:ai_tokens";
        recommendation = "Rate limit by both request frequency (RPM) and token usage (TPM). Queue long-running tasks asynchronously.";
        warning = "Returning synchronous 504 timeouts drains cloud credits. Return 202 Accepted and deliver results via webhook or polling.";
        break;
    }

    // Monthly estimates
    // Assume average user consumes ~8% of their theoretical max rate during working hours
    const avgDailyRequestsPerUser = Math.round(requestsPerMin * 0.08 * 60 * 8); // 8 hours daily
    const totalMonthlyRequests = Math.round(avgDailyRequestsPerUser * activeUsers * 22); // 22 work days
    const totalEgressGb = Math.round((totalMonthlyRequests * payloadKb) / (1024 * 1024));
    const redisMemoryMb = Math.max(2, Math.round((activeUsers * 128) / 1024)); // ~128 bytes per sliding window key

    return {
      requestsPerMin,
      burstAllowance,
      limitHeader,
      windowSeconds,
      tierName,
      keyStrategy,
      recommendation,
      warning,
      totalMonthlyRequests,
      totalEgressGb,
      redisMemoryMb
    };
  }, [tier, activeUsers, payloadKb]);

  const copyHeaders = () => {
    const text = `HTTP/1.1 429 Too Many Requests
RateLimit-Limit: ${policy.limitHeader}
RateLimit-Remaining: 0
RateLimit-Reset: ${policy.windowSeconds}
Retry-After: ${Math.round(policy.windowSeconds / 2)}
Content-Type: application/json

{
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests. Limit of ${policy.requestsPerMin} requests per minute exceeded.",
    "retryAfterSeconds": ${Math.round(policy.windowSeconds / 2)},
    "keyStrategy": "${policy.keyStrategy}"
  }
}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const resetAll = () => {
    setTier("authenticated");
    setAlgorithm("sliding_window");
    setActiveUsers(1500);
    setPayloadKb(4);
  };

  return (
    <div className="my-10 rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-50 via-white to-slate-50/50 p-5 sm:p-7 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200/80">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 mb-1.5">
            <IconShield className="w-3.5 h-3.5 text-sky-600" />
            Interactive Policy Calculator
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            SaaS API Rate Limit &amp; Capacity Calculator
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Design production rate limits, burst allowances, and estimate bandwidth across API consumer tiers.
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

      {/* Grid Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6">
        {/* Left Form Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Client / Consumer Tier */}
          <div>
            <label className="text-sm font-semibold text-slate-800 block mb-1.5">
              API Consumer Profile
            </label>
            <select
              value={tier}
              onChange={(e) => setTier(e.target.value as TierType)}
              className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            >
              <option value="public">Public / Anonymous Endpoints (Login, Signup, Health)</option>
              <option value="authenticated">Standard Authenticated User (Web App &amp; Mobile UI)</option>
              <option value="pro_api">Developer API Key (Pro Tier Integrations &amp; Webhooks)</option>
              <option value="enterprise">Enterprise Dedicated Key (Continuous Sync &amp; Bulk Ops)</option>
              <option value="ai_endpoint">AI / LLM Generation Endpoint (Token &amp; Compute Intensive)</option>
            </select>
          </div>

          {/* 2. Rate Limiting Algorithm */}
          <div>
            <label className="text-sm font-semibold text-slate-800 block mb-1.5">
              Rate Limiting Algorithm
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setAlgorithm("sliding_window")}
                className={`p-2.5 rounded-lg border text-left text-xs transition-colors ${
                  algorithm === "sliding_window"
                    ? "border-sky-600 bg-sky-50/80 text-sky-950 font-semibold"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className="font-bold flex items-center gap-1 mb-0.5">
                  <IconClock className="w-3 h-3 text-sky-600" />
                  Sliding Window
                </div>
                <span className="text-[11px] text-slate-500 block">Best for SaaS; smooths boundary spikes.</span>
              </button>

              <button
                type="button"
                onClick={() => setAlgorithm("token_bucket")}
                className={`p-2.5 rounded-lg border text-left text-xs transition-colors ${
                  algorithm === "token_bucket"
                    ? "border-sky-600 bg-sky-50/80 text-sky-950 font-semibold"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className="font-bold flex items-center gap-1 mb-0.5">
                  <IconZap className="w-3 h-3 text-sky-600" />
                  Token Bucket
                </div>
                <span className="text-[11px] text-slate-500 block">Allows burst while constraining sustained rate.</span>
              </button>

              <button
                type="button"
                onClick={() => setAlgorithm("fixed_window")}
                className={`p-2.5 rounded-lg border text-left text-xs transition-colors ${
                  algorithm === "fixed_window"
                    ? "border-sky-600 bg-sky-50/80 text-sky-950 font-semibold"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className="font-bold flex items-center gap-1 mb-0.5">
                  <IconShield className="w-3 h-3 text-sky-600" />
                  Fixed Window
                </div>
                <span className="text-[11px] text-slate-500 block">Simple, but permits 2x spikes at window edges.</span>
              </button>
            </div>
          </div>

          {/* 3. Sliders: Active Consumers & Average Payload */}
          <div className="space-y-4 pt-1">
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-sm font-semibold text-slate-800">
                  Active Consumers / Keys in this Tier
                </label>
                <span className="text-xs font-mono font-medium text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                  {activeUsers.toLocaleString()} consumers
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="20000"
                step="50"
                value={activeUsers}
                onChange={(e) => setActiveUsers(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                <span>Small (50)</span>
                <span>Mid-market (5,000)</span>
                <span>Scale (20,000+)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-sm font-semibold text-slate-800">
                  Average Response Payload Size (JSON)
                </label>
                <span className="text-xs font-mono font-medium text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                  {payloadKb} KB / response
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                step="1"
                value={payloadKb}
                onChange={(e) => setPayloadKb(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                <span>Light payload (1 KB)</span>
                <span>Standard (15 KB)</span>
                <span>Heavy list payload (50 KB)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Recommended Output Card (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-900 text-slate-100 p-5 shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                Recommended Rate Policy
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {policy.requestsPerMin} RPM Limit
              </span>
            </div>

            <h4 className="text-lg font-bold text-white mb-1.5 leading-snug">
              {policy.tierName}
            </h4>

            {/* Metric Grid */}
            <div className="grid grid-cols-2 gap-2 my-3 py-3 border-y border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5">Allowed Burst</span>
                <span className="text-emerald-400 font-mono font-bold text-base">
                  +{policy.burstAllowance} req
                </span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Partition Key</span>
                <span className="text-sky-300 font-mono font-medium text-[11px] truncate block">
                  {policy.keyStrategy}
                </span>
              </div>
              <div className="mt-1">
                <span className="text-slate-400 block mb-0.5">Est. Egress</span>
                <span className="text-white font-mono font-semibold">
                  ~{policy.totalEgressGb} GB / mo
                </span>
              </div>
              <div className="mt-1">
                <span className="text-slate-400 block mb-0.5">Redis Key Cache</span>
                <span className="text-white font-mono font-semibold">
                  ~{policy.redisMemoryMb} MB RAM
                </span>
              </div>
            </div>

            {/* Recommendations & Headers */}
            <div className="space-y-2 text-xs">
              <div className="bg-slate-950/70 p-2.5 rounded-lg border border-slate-800">
                <span className="text-sky-400 font-semibold block mb-0.5">Policy Strategy:</span>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  {policy.recommendation}
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200 text-[11px] leading-relaxed">
                <span className="font-semibold block mb-0.5">Security Notice:</span>
                {policy.warning}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-4 pt-3.5 border-t border-slate-800 flex items-center justify-between gap-3">
            <span className="text-[11px] text-slate-400 font-mono truncate">
              HTTP 429 + Retry-After headers
            </span>
            <button
              onClick={copyHeaders}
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
                  Copy 429 Schema
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Implementation Reference */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-slate-200/80 text-xs">
        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            1. User / Token Partitioning
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Always bind authenticated rate limits to <code>organization_id:user_id</code> or API key hash, not raw client IP addresses.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
            <span className="w-2 h-2 rounded-full bg-sky-500"></span>
            2. Standardized RFC Headers
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Emit <code>RateLimit-Limit</code>, <code>RateLimit-Remaining</code>, and <code>Retry-After</code> so programmatic clients back off automatically.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            3. Graceful 429 Degradation
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            For critical operations (e.g. billing checkouts or webhooks), provide a secondary burst token queue rather than hard dropping requests.
          </p>
        </div>
      </div>
    </div>
  );
}
