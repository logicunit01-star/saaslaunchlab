const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const width = 1200;
const height = 630;

// Shared SVG definitions
const defs = `
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#070F1E"/>
      <stop offset="50%" stop-color="#0B192C"/>
      <stop offset="100%" stop-color="#0F2848"/>
    </linearGradient>
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1E293B" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#0F172A" stop-opacity="0.95"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#334155" stroke-width="0.5" stroke-opacity="0.3"/>
    </pattern>
    <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#38BDF8"/>
    </marker>
    <marker id="arrowEmerald" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#34D399"/>
    </marker>
    <marker id="arrowPurple" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#A78BFA"/>
    </marker>
  </defs>
`;

// 1. Featured Image: SaaS Database Scaling: Indexing vs Read Replicas vs Sharding
const svgFeatured = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="240" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="120" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">ARCHITECTURE &amp; SCALE</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="36" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    SaaS Database Scaling Strategies
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    When to Use Indexing, Read Replicas, and Sharding in Multi-Tenant PostgreSQL
  </text>

  <!-- 3 Strategy Cards: 80, 435, 790 (width 330 each) -->
  <!-- Card 1: Indexing -->
  <g transform="translate(80, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" letter-spacing="1">1. DATABASE INDEXING</text>
    <text x="24" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="800" fill="#F8FAFC">Fast Retrieval</text>
    <text x="24" y="104" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#38BDF8">First Line of Optimization</text>

    <g transform="translate(24, 126)">
      <rect width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Eliminates full table scans</text>

      <rect y="44" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="67" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Composite B-Tree indexes</text>

      <rect y="88" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="111" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Zero additional cloud cost</text>

      <rect y="132" width="282" height="52" rx="6" fill="#0284C7" fill-opacity="0.15" stroke="#0284C7"/>
      <text x="12" y="153" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8">PRIMARY USE CASE:</text>
      <text x="12" y="171" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Frequently filtered &amp; sorted queries</text>
    </g>
  </g>

  <!-- Card 2: Read Replicas -->
  <g transform="translate(435, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399" letter-spacing="1">2. READ REPLICAS</text>
    <text x="24" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="800" fill="#F8FAFC">Scale Read Traffic</text>
    <text x="24" y="104" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#34D399">Distribute Reader Workload</text>

    <g transform="translate(24, 126)">
      <rect width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Offloads dashboards &amp; reports</text>

      <rect y="44" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="67" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Asynchronous replication stream</text>

      <rect y="88" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="111" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Preserves primary write capacity</text>

      <rect y="132" width="282" height="52" rx="6" fill="#059669" fill-opacity="0.15" stroke="#34D399"/>
      <text x="12" y="153" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">PRIMARY USE CASE:</text>
      <text x="12" y="171" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Read-heavy traffic (80%+ reads)</text>
    </g>
  </g>

  <!-- Card 3: Sharding -->
  <g transform="translate(790, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA" letter-spacing="1">3. DATABASE SHARDING</text>
    <text x="24" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="800" fill="#F8FAFC">Horizontal Scale</text>
    <text x="24" y="104" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#A78BFA">Distribute Data &amp; Writes</text>

    <g transform="translate(24, 126)">
      <rect width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Unlimited write &amp; storage scale</text>

      <rect y="44" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="67" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Tenant-based routing architecture</text>

      <rect y="88" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="111" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Enterprise tenant isolation</text>

      <rect y="132" width="282" height="52" rx="6" fill="#7C3AED" fill-opacity="0.15" stroke="#A78BFA"/>
      <text x="12" y="153" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA">PRIMARY USE CASE:</text>
      <text x="12" y="171" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Exhausted single-server capacity</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Measure before you scale: optimize queries and indexes before expanding infrastructure</text>
  </g>
</svg>
`;

// 2. Visual 2: Database Bottleneck Diagnosis Workflow
const svgDiagnosis = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="210" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="105" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">DIAGNOSTIC PROCESS</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    SaaS Database Bottleneck Diagnosis Workflow
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Pinpoint Root Causes Before Introducing Costly Infrastructure Upgrades
  </text>

  <!-- 5 Step Cards Horizontal Flow (80 to 1120 = 1040 total width) -->
  <!-- Width: 192 each, Gap: 20 -> 5 * 192 + 4 * 20 = 960 + 80 = 1040 -->

  <!-- Step 1: Monitor -->
  <g transform="translate(80, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#0284C7"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">1</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Monitor Metrics</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8">System Level</text>

    <g transform="translate(14, 115)">
      <rect width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="18" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">CPU &amp; Memory</text>
      <text x="10" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Usage saturation</text>

      <rect y="50" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Disk I/O &amp; IOPS</text>
      <text x="10" y="82" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Queue depth waits</text>

      <rect y="100" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Active Conns</text>
      <text x="10" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Pool exhaustion</text>
    </g>
  </g>

  <!-- Step 2: Identify Slow Queries -->
  <g transform="translate(292, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#0284C7"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">2</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Identify Slow SQL</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8">Telemetry Log</text>

    <g transform="translate(14, 115)">
      <rect width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="18" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">pg_stat_statements</text>
      <text x="10" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Aggregated runtime</text>

      <rect y="50" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Slow Query Log</text>
      <text x="10" y="82" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">&gt; 200ms latency</text>

      <rect y="100" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Tenant Origin</text>
      <text x="10" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Noisy neighbor check</text>
    </g>
  </g>

  <!-- Step 3: Execution Plan -->
  <g transform="translate(504, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#0284C7"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">3</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Explain Plan</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8">PostgreSQL Internal</text>

    <g transform="translate(14, 115)">
      <rect width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="18" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">EXPLAIN ANALYZE</text>
      <text x="10" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Actual vs plan cost</text>

      <rect y="50" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">BUFFERS Option</text>
      <text x="10" y="82" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Shared hit vs read</text>

      <rect y="100" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Check ANALYZE</text>
      <text x="10" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Table stats updated</text>
    </g>
  </g>

  <!-- Step 4: Pinpoint Root Cause -->
  <g transform="translate(716, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#0284C7"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">4</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Pinpoint Bottleneck</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8">Categorization</text>

    <g transform="translate(14, 115)">
      <rect width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="18" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Seq Scan on Table</text>
      <text x="10" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Missing index</text>

      <rect y="50" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Reader Congestion</text>
      <text x="10" y="82" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">High read concurrency</text>

      <rect y="100" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Write Saturation</text>
      <text x="10" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Disk IOPS bound</text>
    </g>
  </g>

  <!-- Step 5: Targeted Action -->
  <g transform="translate(928, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#059669"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">5</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Apply Exact Fix</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#34D399">Targeted Solution</text>

    <g transform="translate(14, 115)">
      <rect width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="18" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8">Add Composite Index</text>
      <text x="10" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Low cost, instant fix</text>

      <rect y="50" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#34D399">Deploy Read Replica</text>
      <text x="10" y="82" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Split read/write pools</text>

      <rect y="100" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#A78BFA">Partition or Shard</text>
      <text x="10" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">When single node fails</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Diagnose query behavior and workload telemetry before altering database architecture</text>
  </g>
</svg>
`;

// 3. Visual 3: Database Scaling Strategies Comparison
const svgComparison = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="210" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="105" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">STRATEGY COMPARISON</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    Database Scaling: Indexing vs Read Replicas vs Sharding
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Compare Core Architectural Trade-offs Across Workload, Cost, and Complexity
  </text>

  <!-- 3 Comparison Columns (80, 435, 790, width: 330) -->
  <!-- Indexing Column -->
  <g transform="translate(80, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#38BDF8" letter-spacing="1">INDEXING &amp; QUERY TUNING</text>

    <g transform="translate(24, 60)">
      <text y="14" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">PRIMARY BENEFIT</text>
      <text y="32" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#F8FAFC">Immediate Query Acceleration</text>

      <text y="70" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">DATA LOCATION</text>
      <text y="88" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#F8FAFC">Same database instance</text>

      <text y="126" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">WRITE THROUGHPUT SCALING</text>
      <text y="144" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#F87171">None (Slight write overhead)</text>

      <text y="182" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">ENGINEERING COMPLEXITY</text>
      <text y="200" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#34D399">Low to Moderate</text>

      <text y="238" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">MONTHLY INFRASTRUCTURE COST</text>
      <text y="256" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#38BDF8">$0 Additional Cost</text>
    </g>
  </g>

  <!-- Read Replicas Column -->
  <g transform="translate(435, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#34D399" letter-spacing="1">READ REPLICAS</text>

    <g transform="translate(24, 60)">
      <text y="14" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">PRIMARY BENEFIT</text>
      <text y="32" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#F8FAFC">Distribute Heavy Read Load</text>

      <text y="70" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">DATA LOCATION</text>
      <text y="88" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#F8FAFC">Replicated copies of database</text>

      <text y="126" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">WRITE THROUGHPUT SCALING</text>
      <text y="144" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#F87171">None (Primary handles all writes)</text>

      <text y="182" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">ENGINEERING COMPLEXITY</text>
      <text y="200" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#38BDF8">Moderate (Lag &amp; Routing)</text>

      <text y="238" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">MONTHLY INFRASTRUCTURE COST</text>
      <text y="256" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#34D399">+$90 – $350 / replica</text>
    </g>
  </g>

  <!-- Sharding Column -->
  <g transform="translate(790, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#A78BFA" letter-spacing="1">DATABASE SHARDING</text>

    <g transform="translate(24, 60)">
      <text y="14" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">PRIMARY BENEFIT</text>
      <text y="32" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#F8FAFC">Scale Storage &amp; Write Throughput</text>

      <text y="70" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">DATA LOCATION</text>
      <text y="88" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#F8FAFC">Distributed partitions across nodes</text>

      <text y="126" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">WRITE THROUGHPUT SCALING</text>
      <text y="144" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#34D399">Horizontal Scale across Shards</text>

      <text y="182" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">ENGINEERING COMPLEXITY</text>
      <text y="200" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#F87171">High / Architectural Overhaul</text>

      <text y="238" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">MONTHLY INFRASTRUCTURE COST</text>
      <text y="256" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#A78BFA">+$1,000 – $4,000+ / mo</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Choose the simplest strategy that eliminates your measured bottleneck</text>
  </g>
</svg>
`;

// 4. Visual 4: Read Replica Architecture
const svgReplicas = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">REPLICA ARCHITECTURE</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    SaaS Database Read Replica Architecture
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Splitting Transactional Writes from Read-Heavy Reports &amp; Dashboards
  </text>

  <!-- Architecture Diagram -->
  <!-- Top: SaaS App & Router -->
  <g transform="translate(80, 190)">
    <rect width="1040" height="70" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <text x="30" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#F8FAFC">SaaS Application Layer (Next.js / Node API Services)</text>
    <text x="30" y="52" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#94A3B8">Intelligent Connection Router: splits writes (writeDb) and eligible read queries (readDb)</text>
    
    <rect x="750" y="18" width="120" height="34" rx="6" fill="#0284C7" fill-opacity="0.2" stroke="#38BDF8"/>
    <text x="810" y="39" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8" text-anchor="middle">WRITES (Pool 1)</text>

    <rect x="890" y="18" width="120" height="34" rx="6" fill="#059669" fill-opacity="0.2" stroke="#34D399"/>
    <text x="950" y="39" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399" text-anchor="middle">READS (Pool 2)</text>
  </g>

  <!-- Left: Primary Database (Writes) -->
  <g transform="translate(80, 300)">
    <rect width="400" height="230" rx="12" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="2"/>
    <rect x="24" y="20" width="180" height="26" rx="6" fill="#0284C7" fill-opacity="0.2"/>
    <text x="34" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8">PRIMARY DATABASE (WRITES)</text>

    <text x="24" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="800" fill="#F8FAFC">PostgreSQL Primary</text>
    <text x="24" y="98" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#94A3B8">Handles 100% of mutations &amp; critical reads</text>

    <g transform="translate(24, 115)">
      <text y="14" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">• INSERT / UPDATE / DELETE operations</text>
      <text y="36" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">• Payment verification &amp; user credentials</text>
      <text y="58" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">• Strict ACID Immediate Consistency</text>
      <text y="80" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">• Writes Write-Ahead Log (WAL stream)</text>
    </g>
  </g>

  <!-- Replication Connector Arrow -->
  <g transform="translate(505, 395)">
    <line x1="0" y1="0" x2="80" y2="0" stroke="#34D399" stroke-width="3" stroke-dasharray="6,4" marker-end="url(#arrowEmerald)"/>
    <text x="40" y="-12" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399" text-anchor="middle">WAL Stream</text>
    <text x="40" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#94A3B8" text-anchor="middle">Async Replication</text>
  </g>

  <!-- Right: Read Replicas (Reads) -->
  <g transform="translate(610, 300)">
    <rect width="510" height="230" rx="12" fill="url(#cardGrad)" stroke="#34D399" stroke-width="2"/>
    <rect x="24" y="20" width="180" height="26" rx="6" fill="#059669" fill-opacity="0.2"/>
    <text x="34" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">READ REPLICAS (POOL)</text>

    <!-- Replica Node 1 -->
    <g transform="translate(24, 60)">
      <rect width="220" height="150" rx="8" fill="#0B192C" stroke="#334155"/>
      <text x="16" y="28" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Read Replica 1</text>
      <text x="16" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#34D399">Dashboard Queries</text>
      <text x="16" y="80" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• User activity history</text>
      <text x="16" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• Search &amp; browse</text>
      <text x="16" y="124" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Lag: 10–30ms</text>
    </g>

    <!-- Replica Node 2 -->
    <g transform="translate(266, 60)">
      <rect width="220" height="150" rx="8" fill="#0B192C" stroke="#334155"/>
      <text x="16" y="28" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Read Replica 2</text>
      <text x="16" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#34D399">Heavy Reporting</text>
      <text x="16" y="80" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• Monthly analytics</text>
      <text x="16" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• CSV / PDF export jobs</text>
      <text x="16" y="124" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Lag: 20–50ms</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Keep read-after-write operations on primary to prevent replication lag inconsistencies</text>
  </g>
</svg>
`;

// 5. Visual 5: Database Sharding Architecture
const svgSharding = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="250" height="30" rx="15" fill="#1E293B" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="125" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA" text-anchor="middle" letter-spacing="1.5">MULTI-TENANT SHARDING</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    Multi-Tenant Database Sharding Architecture
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Distributing Tenant Workloads &amp; Data Partitions Across Independent Database Clusters
  </text>

  <!-- Router Box (80, 200, 1040, 70) -->
  <g transform="translate(80, 200)">
    <rect width="1040" height="70" rx="10" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="30" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#F8FAFC">Application Tenant Router &amp; Shard Directory Service</text>
    <text x="30" y="52" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#94A3B8">Evaluates tenant_id: resolveTenantShard(tenantId) → Returns mapped database connection pool</text>
    
    <rect x="800" y="18" width="210" height="34" rx="6" fill="#7C3AED" fill-opacity="0.2" stroke="#A78BFA"/>
    <text x="905" y="39" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA" text-anchor="middle">SHARD MAPPING LOOKUP</text>
  </g>

  <!-- 4 Shard Cards (Width: 242, Gap: 24 -> 4 * 242 + 3 * 24 = 968 + 72 = 1040) -->
  <!-- Shard 1 -->
  <g transform="translate(80, 305)">
    <rect width="242" height="225" rx="10" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <rect x="16" y="16" width="100" height="22" rx="4" fill="#7C3AED" fill-opacity="0.2"/>
    <text x="66" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA" text-anchor="middle">SHARD NODE 1</text>
    <text x="16" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="800" fill="#F8FAFC">Tenants A – G</text>
    <text x="16" y="86" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8">Cluster 01 (PostgreSQL)</text>

    <g transform="translate(16, 105)">
      <rect width="210" height="34" rx="4" fill="#0B192C"/>
      <text x="10" y="21" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">15,000 Small Tenants</text>

      <rect y="42" width="210" height="34" rx="4" fill="#0B192C"/>
      <text x="10" y="63" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Independent Disk &amp; IOPS</text>
    </g>
  </g>

  <!-- Shard 2 -->
  <g transform="translate(346, 305)">
    <rect width="242" height="225" rx="10" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <rect x="16" y="16" width="100" height="22" rx="4" fill="#7C3AED" fill-opacity="0.2"/>
    <text x="66" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA" text-anchor="middle">SHARD NODE 2</text>
    <text x="16" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="800" fill="#F8FAFC">Tenants H – P</text>
    <text x="16" y="86" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8">Cluster 02 (PostgreSQL)</text>

    <g transform="translate(16, 105)">
      <rect width="210" height="34" rx="4" fill="#0B192C"/>
      <text x="10" y="21" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">15,000 Small Tenants</text>

      <rect y="42" width="210" height="34" rx="4" fill="#0B192C"/>
      <text x="10" y="63" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Dedicated Write Capacity</text>
    </g>
  </g>

  <!-- Shard 3 -->
  <g transform="translate(612, 305)">
    <rect width="242" height="225" rx="10" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <rect x="16" y="16" width="100" height="22" rx="4" fill="#7C3AED" fill-opacity="0.2"/>
    <text x="66" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA" text-anchor="middle">SHARD NODE 3</text>
    <text x="16" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="800" fill="#F8FAFC">Tenants Q – Z</text>
    <text x="16" y="86" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8">Cluster 03 (PostgreSQL)</text>

    <g transform="translate(16, 105)">
      <rect width="210" height="34" rx="4" fill="#0B192C"/>
      <text x="10" y="21" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">15,000 Small Tenants</text>

      <rect y="42" width="210" height="34" rx="4" fill="#0B192C"/>
      <text x="10" y="63" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Isolated Maintenance</text>
    </g>
  </g>

  <!-- Shard 4: Enterprise VIP -->
  <g transform="translate(878, 305)">
    <rect width="242" height="225" rx="10" fill="url(#cardGrad)" stroke="#34D399" stroke-width="2"/>
    <rect x="16" y="16" width="130" height="22" rx="4" fill="#059669" fill-opacity="0.2"/>
    <text x="81" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399" text-anchor="middle">VIP DEDICATED</text>
    <text x="16" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="800" fill="#F8FAFC">Enterprise Shard</text>
    <text x="16" y="86" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#34D399">Cluster 04 (Isolated)</text>

    <g transform="translate(16, 105)">
      <rect width="210" height="34" rx="4" fill="#0B192C"/>
      <text x="10" y="21" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Zero Noisy Neighbors</text>

      <rect y="42" width="210" height="34" rx="4" fill="#0B192C"/>
      <text x="10" y="63" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Custom SLA &amp; Backups</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Partition tenants using clean shard keys; avoid cross-shard transactional joins</text>
  </g>
</svg>
`;

// 6. Visual 6: SaaS Database Scaling Roadmap
const svgRoadmap = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="210" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="105" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">SCALING ROADMAP</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    SaaS Database Scaling Roadmap: 4 Stages of Growth
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Introduce Architectural Complexity Only When Measured Workload Justifies It
  </text>

  <!-- 4 Stage Cards (Width: 242, Gap: 24 -> 4 * 242 + 72 = 1040) -->
  <!-- Stage 1 -->
  <g transform="translate(80, 200)">
    <rect width="242" height="330" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="80" height="24" rx="4" fill="#0284C7"/>
    <text x="56" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF" text-anchor="middle">STAGE 1</text>
    <text x="16" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">Early-Stage MVP</text>
    <text x="16" y="94" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#38BDF8">1 – 1,000 Tenants</text>

    <g transform="translate(16, 115)">
      <rect width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Single PostgreSQL Node</text>

      <rect y="44" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Primary &amp; Foreign Key Indexes</text>

      <rect y="88" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">PgBouncer Connection Pool</text>

      <rect y="132" width="210" height="50" rx="4" fill="#0284C7" fill-opacity="0.15" stroke="#0284C7"/>
      <text x="10" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#38BDF8">GOAL:</text>
      <text x="10" y="170" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Clean schema &amp; fast development</text>
    </g>
  </g>

  <!-- Stage 2 -->
  <g transform="translate(346, 200)">
    <rect width="242" height="330" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="80" height="24" rx="4" fill="#0284C7"/>
    <text x="56" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF" text-anchor="middle">STAGE 2</text>
    <text x="16" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">Growing SaaS</text>
    <text x="16" y="94" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#38BDF8">1,000 – 10,000 Tenants</text>

    <g transform="translate(16, 115)">
      <rect width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Composite Query Indexes</text>

      <rect y="44" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Vertical Scaling (vCPU / RAM)</text>

      <rect y="88" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Redis Cache for Hot Data</text>

      <rect y="132" width="210" height="50" rx="4" fill="#0284C7" fill-opacity="0.15" stroke="#0284C7"/>
      <text x="10" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#38BDF8">GOAL:</text>
      <text x="10" y="170" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Eliminate query hotspots</text>
    </g>
  </g>

  <!-- Stage 3 -->
  <g transform="translate(612, 200)">
    <rect width="242" height="330" rx="10" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <rect x="16" y="20" width="80" height="24" rx="4" fill="#059669"/>
    <text x="56" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF" text-anchor="middle">STAGE 3</text>
    <text x="16" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">High-Growth SaaS</text>
    <text x="16" y="94" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#34D399">10k – 50,000 Tenants</text>

    <g transform="translate(16, 115)">
      <rect width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">1–2 Read Replicas (Offload)</text>

      <rect y="44" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Table Partitioning (by Date)</text>

      <rect y="88" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Read/Write Connection Routing</text>

      <rect y="132" width="210" height="50" rx="4" fill="#059669" fill-opacity="0.15" stroke="#34D399"/>
      <text x="10" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#34D399">GOAL:</text>
      <text x="10" y="170" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Scale concurrent dashboard reads</text>
    </g>
  </g>

  <!-- Stage 4 -->
  <g transform="translate(878, 200)">
    <rect width="242" height="330" rx="10" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <rect x="16" y="20" width="80" height="24" rx="4" fill="#7C3AED"/>
    <text x="56" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF" text-anchor="middle">STAGE 4</text>
    <text x="16" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">Enterprise Scale</text>
    <text x="16" y="94" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#A78BFA">50,000+ Tenants</text>

    <g transform="translate(16, 115)">
      <rect width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Tenant Sharding Architecture</text>

      <rect y="44" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Shard Directory &amp; Routing</text>

      <rect y="88" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">VIP Tenant Shard Isolation</text>

      <rect y="132" width="210" height="50" rx="4" fill="#7C3AED" fill-opacity="0.15" stroke="#A78BFA"/>
      <text x="10" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#A78BFA">GOAL:</text>
      <text x="10" y="170" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Unconstrained horizontal scale</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Follow a measured progression; do not shard until single-server capacity is fully exhausted</text>
  </g>
</svg>
`;

const images = [
  { name: 'saas-database-scaling.webp', svg: svgFeatured },
  { name: 'database-bottleneck-diagnosis-workflow.webp', svg: svgDiagnosis },
  { name: 'database-scaling-strategies-comparison.webp', svg: svgComparison },
  { name: 'read-replica-architecture.webp', svg: svgReplicas },
  { name: 'database-sharding-architecture.webp', svg: svgSharding },
  { name: 'database-scaling-roadmap.webp', svg: svgRoadmap },
];

async function generate() {
  const outputDir = path.join(__dirname, '../public/images/articles');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  for (const item of images) {
    const dest = path.join(outputDir, item.name);
    console.log(`Generating WebP: ${item.name}...`);
    await sharp(Buffer.from(item.svg))
      .webp({ quality: 90, lossless: false })
      .toFile(dest);
    const stats = fs.statSync(dest);
    console.log(`✓ Created ${item.name} (${Math.round(stats.size / 1024)} KB)`);
  }
}

generate().catch(err => {
  console.error('Error generating images:', err);
  process.exit(1);
});
