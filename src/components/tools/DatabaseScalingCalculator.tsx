"use client";

import React, { useState, useMemo } from "react";

// Self-contained SVG Icon Components
const IconDatabase = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="9" ry="3"/>
    <path d="M3 5V19A9 3 0 0 0 21 19V5"/>
    <path d="M3 12A9 3 0 0 0 21 12"/>
  </svg>
);

const IconCpu = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="16" height="16" x="4" y="4" rx="2"/>
    <rect width="6" height="6" x="9" y="9" rx="1"/>
    <path d="M15 2v2"/>
    <path d="M15 20v2"/>
    <path d="M2 15h2"/>
    <path d="M2 9h2"/>
    <path d="M20 15h2"/>
    <path d="M20 9h2"/>
    <path d="M9 2v2"/>
    <path d="M9 20v2"/>
  </svg>
);

const IconLayers = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/>
    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/>
    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>
  </svg>
);

const IconAlertCircle = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" x2="12" y1="8" y2="12"/>
    <line x1="12" x2="12.01" y1="16" y2="16"/>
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

type BottleneckType = "slow_queries" | "read_overload" | "connection_exhaustion" | "table_size" | "write_saturation";
type WorkloadType = "read_heavy" | "balanced" | "write_heavy";

export function DatabaseScalingCalculator() {
  const [tenants, setTenants] = useState<number>(2500);
  const [workload, setWorkload] = useState<WorkloadType>("read_heavy");
  const [bottleneck, setBottleneck] = useState<BottleneckType>("slow_queries");
  const [allowsLag, setAllowsLag] = useState<boolean>(true);
  const [tableRowsMillions, setTableRowsMillions] = useState<number>(10);
  const [copied, setCopied] = useState<boolean>(false);

  const analysis = useMemo(() => {
    let recommendation = "";
    let strategyType: "indexing" | "replicas" | "sharding" | "partitioning" | "pooling" = "indexing";
    let estCostMonthly = 0;
    let complexity: "Low" | "Moderate" | "High" | "Extreme" = "Low";
    let immediateAction = "";
    let caveat = "";
    let targetMetric = "";

    if (bottleneck === "slow_queries") {
      strategyType = "indexing";
      recommendation = "Targeted B-Tree / Composite Indexing & Query Plan Tuning";
      complexity = "Low";
      estCostMonthly = 0;
      immediateAction = "Run `EXPLAIN (ANALYZE, BUFFERS)` on the slowest 5 queries. Replace Seq Scans on tenant_id + sort columns with composite indexes.";
      caveat = "Do not over-index write-heavy tables; each additional index adds overhead to INSERT and UPDATE operations.";
      targetMetric = "Execution time < 50ms & Buffer Shared Hit ratio > 99%";
    } else if (bottleneck === "read_overload") {
      if (allowsLag) {
        strategyType = "replicas";
        recommendation = "Add Read Replica(s) with Read/Write Pool Splitting";
        complexity = "Moderate";
        estCostMonthly = tenants > 10000 ? 240 : 95;
        immediateAction = "Deploy 1 read replica. Route heavy reports, analytics dashboards, and export jobs to `READ_REPLICA_URL` while keeping transactional writes on the primary.";
        caveat = "Account for asynchronous replication lag (10-100ms). Never route read-after-write operations (e.g. checkout verification) to replicas.";
        targetMetric = "Primary DB CPU < 60% & Replication lag < 100ms";
      } else {
        strategyType = "indexing";
        recommendation = "Redis Cache Layer + Materialized Views / Vertical Scaling";
        complexity = "Moderate";
        estCostMonthly = 75;
        immediateAction = "Since queries cannot tolerate replication delay, cache hot tenant data in Redis and evaluate instance resize (RAM/vCPU).";
        caveat = "Ensure cache invalidation is deterministic across tenant updates.";
        targetMetric = "Cache hit ratio > 85% & Primary DB CPU < 65%";
      }
    } else if (bottleneck === "connection_exhaustion") {
      strategyType = "pooling";
      recommendation = "Deploy PgBouncer / Connection Pooler in Transaction Mode";
      complexity = "Low";
      estCostMonthly = 25;
      immediateAction = "Place PgBouncer between your stateless application instances (Next.js/Node/Fargate) and PostgreSQL. Configure pool_mode = transaction.";
      caveat = "Named prepared statements and session-level variables require specific PgBouncer settings.";
      targetMetric = "Active backend server connections < 80% of max_connections";
    } else if (bottleneck === "table_size") {
      if (tableRowsMillions > 50) {
        strategyType = "partitioning";
        recommendation = "PostgreSQL Native Table Partitioning (Range by Date or List by Tenant)";
        complexity = "Moderate";
        estCostMonthly = 0;
        immediateAction = "Partition large audit, event, or transaction tables by date range (e.g., monthly). Enable partition pruning so queries only scan relevant chunks.";
        caveat = "Foreign keys and global unique constraints across partitioned tables require careful schema design in PostgreSQL.";
        targetMetric = "Autovacuum completion time & Partition pruning confirmed in EXPLAIN";
      } else {
        strategyType = "indexing";
        recommendation = "Partial Indexes + BRIN Indexes for Timestamp Columns";
        complexity = "Low";
        estCostMonthly = 0;
        immediateAction = "Use BRIN indexes on naturally sorted timestamps or partial indexes (WHERE status = 'active') to save memory.";
        caveat = "BRIN indexes are only effective when physical heap data is ordered sequentially.";
        targetMetric = "Index size reduced by 60–80% vs standard B-tree";
      }
    } else if (bottleneck === "write_saturation") {
      if (tenants > 20000 || tableRowsMillions > 150) {
        strategyType = "sharding";
        recommendation = "Tenant-Based Horizontal Database Sharding";
        complexity = "Extreme";
        estCostMonthly = 950;
        immediateAction = "Implement a Tenant Shard Directory router. Distribute tenants across 3–4 discrete PostgreSQL database clusters based on tenant_id hash.";
        caveat = "Sharding breaks cross-tenant ACID transactions and makes global reporting complex. Exhaust query tuning and vertical scaling first.";
        targetMetric = "Write IOPS balanced evenly across shards without single hotspot node";
      } else {
        strategyType = "indexing";
        recommendation = "Vertical Scaling (IOPS Upgrade / Provisioned GP3) + Batch Writes";
        complexity = "Moderate";
        estCostMonthly = 180;
        immediateAction = "Increase storage IOPS, tune `checkpoint_completion_target = 0.9` & `wal_buffers`, and batch bulk insert records.";
        caveat = "Vertical scaling buys time, but write throughput eventually hits hardware ceilings at very high scale.";
        targetMetric = "Disk write queue depth < 2 & IOPS utilization < 75%";
      }
    }

    return {
      recommendation,
      strategyType,
      complexity,
      estCostMonthly,
      immediateAction,
      caveat,
      targetMetric
    };
  }, [tenants, workload, bottleneck, allowsLag, tableRowsMillions]);

  const copyPlan = () => {
    const text = `SaaS Database Scaling Recommendation:
Strategy: ${analysis.recommendation}
Complexity: ${analysis.complexity}
Estimated Cloud Cost: $${analysis.estCostMonthly}/mo
Action: ${analysis.immediateAction}
Warning: ${analysis.caveat}
Target Metric: ${analysis.targetMetric}
Generated via SaaS Launch Lab (saaslaunchlab.com)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const resetAll = () => {
    setTenants(2500);
    setWorkload("read_heavy");
    setBottleneck("slow_queries");
    setAllowsLag(true);
    setTableRowsMillions(10);
  };

  return (
    <div className="my-10 rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-50 via-white to-slate-50/50 p-5 sm:p-7 shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200/80">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 mb-1.5">
            <IconDatabase className="w-3.5 h-3.5 text-sky-600" />
            Interactive Scaling Tool
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            SaaS Database Scaling Strategy Advisor
          </h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Diagnose bottlenecks and determine whether to use indexing, read replicas, or sharding.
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

      {/* Grid Inputs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6">
        {/* Left Form Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Tenant / User Count */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-sm font-semibold text-slate-800">
                Active Tenants / Customers
              </label>
              <span className="text-xs font-mono font-medium text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                {tenants.toLocaleString()} tenants
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="50000"
              step="200"
              value={tenants}
              onChange={(e) => setTenants(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
            />
            <div className="flex justify-between text-[11px] text-slate-600 mt-1">
              <span>Early (100)</span>
              <span>Growth (10,000)</span>
              <span>Scale (50,000+)</span>
            </div>
          </div>

          {/* 2. Primary Bottleneck Observed */}
          <div>
            <label className="text-sm font-semibold text-slate-800 block mb-1.5">
              Primary Bottleneck Symptom
            </label>
            <select
              value={bottleneck}
              onChange={(e) => setBottleneck(e.target.value as BottleneckType)}
              className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            >
              <option value="slow_queries">Slow Queries: High latency & Sequential Table Scans</option>
              <option value="read_overload">Read Traffic: Primary DB CPU spikes on Dashboards/Reports</option>
              <option value="connection_exhaustion">Connection Limits: Max connections & pool exhaustion</option>
              <option value="table_size">Growing Table Size: Autovacuum slow & table &gt; 10M rows</option>
              <option value="write_saturation">Write Saturation: High Disk Write IOPS & WAL contention</option>
            </select>
          </div>

          {/* 3. Workload Ratio & Table Size */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-slate-800 block mb-1.5">
                Workload Ratio
              </label>
              <select
                value={workload}
                onChange={(e) => setWorkload(e.target.value as WorkloadType)}
                className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="read_heavy">Read-Heavy (80% Read / 20% Write)</option>
                <option value="balanced">Balanced (50% Read / 50% Write)</option>
                <option value="write_heavy">Write-Heavy (20% Read / 80% Write)</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold text-slate-800 block mb-1.5">
                Largest Table Size (Rows)
              </label>
              <select
                value={tableRowsMillions}
                onChange={(e) => setTableRowsMillions(Number(e.target.value))}
                className="w-full text-sm rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="2">Under 2 Million Rows</option>
                <option value="10">10 Million Rows</option>
                <option value="50">50 Million Rows</option>
                <option value="200">200+ Million Rows</option>
              </select>
            </div>
          </div>

          {/* 4. Replication Lag Tolerance */}
          <div className="bg-white p-3.5 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Can Reporting/Analytics Tolerate ~50ms Replication Lag?
                </p>
                <p className="text-xs text-slate-500">
                  Necessary for offloading reads to asynchronous read replicas.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAllowsLag(!allowsLag)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  allowsLag ? "bg-emerald-600" : "bg-slate-300"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    allowsLag ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Right Recommended Output Card (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-900 text-slate-100 p-5 shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                Recommended Action
              </span>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  analysis.complexity === "Low"
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                    : analysis.complexity === "Moderate"
                    ? "bg-sky-500/20 text-sky-300 border border-sky-500/30"
                    : "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                }`}
              >
                {analysis.complexity} Complexity
              </span>
            </div>

            <h4 className="text-lg font-bold text-white mb-2 leading-snug">
              {analysis.recommendation}
            </h4>

            <div className="grid grid-cols-2 gap-2 my-4 py-3 border-y border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5">Estimated Cost Impact</span>
                <span className="text-emerald-400 font-mono font-bold text-base">
                  {analysis.estCostMonthly === 0 ? "$0 / mo (Zero infra)" : `+$${analysis.estCostMonthly} / mo`}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Primary Target</span>
                <span className="text-sky-300 font-semibold">
                  {analysis.strategyType === "indexing"
                    ? "Query Execution Speed"
                    : analysis.strategyType === "replicas"
                    ? "Read Load Distribution"
                    : analysis.strategyType === "pooling"
                    ? "Connection Stability"
                    : analysis.strategyType === "partitioning"
                    ? "Large Table Pruning"
                    : "Write & Storage Scale"}
                </span>
              </div>
            </div>

            {/* Technical Instruction */}
            <div className="space-y-2 text-xs">
              <div className="bg-slate-950/70 p-3 rounded-lg border border-slate-800">
                <span className="text-sky-400 font-semibold block mb-1">Recommended Implementation:</span>
                <p className="text-slate-300 leading-relaxed font-mono text-[11px]">
                  {analysis.immediateAction}
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-200 text-[11px] leading-relaxed">
                <span className="font-semibold block mb-0.5">Caveat / Constraint:</span>
                {analysis.caveat}
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
            <span className="text-[11px] text-slate-400 font-mono truncate">
              {analysis.targetMetric}
            </span>
            <button
              onClick={copyPlan}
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
                  Copy Plan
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
            1. Database Indexing
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Eliminates sequential scans on large tables. Low cost, immediate latency drop, but does not scale write throughput.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
            <span className="w-2 h-2 rounded-full bg-sky-500"></span>
            2. Read Replicas
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Offloads dashboard queries, background jobs, and heavy reports. Requires connection routing and tolerance for replication lag.
          </p>
        </div>

        <div className="p-3 rounded-xl bg-white border border-slate-200">
          <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            3. Database Sharding
          </div>
          <p className="text-slate-600 text-[11px] leading-relaxed">
            Partitions tenants across independent database servers. Scales writes and storage horizontally, but adds high architectural complexity.
          </p>
        </div>
      </div>
    </div>
  );
}
