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
  </defs>
`;

// 1. Featured Image: SaaS MRR vs ARR Overview
const svgFeatured = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">AUDITS &amp; ECONOMICS</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="36" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    SaaS MRR vs ARR: Formulas &amp; Metrics
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Tracking Monthly Subscription Momentum vs. Annualized Recurring Revenue Run Rate
  </text>

  <!-- 3 Cards: 80, 435, 790 (width 330 each) -->
  <!-- Card 1: MRR -->
  <g transform="translate(80, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" letter-spacing="1">1. MONTHLY RECURRING REVENUE</text>
    <text x="24" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="800" fill="#F8FAFC">$20,000 <tspan font-size="16" fill="#94A3B8">/ mo</tspan></text>
    <text x="24" y="106" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#38BDF8">Short-Term Operational Pulse</text>

    <g transform="translate(24, 128)">
      <rect width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Normalizes all billing cycles</text>

      <rect y="44" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="67" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Spots churn &amp; upgrades early</text>

      <rect y="88" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="111" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Excludes one-time setup fees</text>

      <rect y="132" width="282" height="50" rx="6" fill="#0284C7" fill-opacity="0.15" stroke="#0284C7"/>
      <text x="12" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8">FORMULA:</text>
      <text x="12" y="170" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#F8FAFC">Sum of Normalized Monthly Plans</text>
    </g>
  </g>

  <!-- Card 2: ARR -->
  <g transform="translate(435, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399" letter-spacing="1">2. ANNUAL RECURRING REVENUE</text>
    <text x="24" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="800" fill="#F8FAFC">$240,000 <tspan font-size="16" fill="#94A3B8">/ yr</tspan></text>
    <text x="24" y="106" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#34D399">Annualized Run-Rate Scale</text>

    <g transform="translate(24, 128)">
      <rect width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Long-term budget &amp; hiring</text>

      <rect y="44" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="67" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Enterprise contract alignment</text>

      <rect y="88" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="111" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Investor &amp; stakeholder reporting</text>

      <rect y="132" width="282" height="50" rx="6" fill="#059669" fill-opacity="0.15" stroke="#34D399"/>
      <text x="12" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">FORMULA:</text>
      <text x="12" y="170" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#F8FAFC">ARR = MRR × 12 Months</text>
    </g>
  </g>

  <!-- Card 3: Net New MRR Movements -->
  <g transform="translate(790, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA" letter-spacing="1">3. NET NEW MRR DRIVERS</text>
    <text x="24" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="800" fill="#F8FAFC">Growth Engine</text>
    <text x="24" y="106" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#A78BFA">What Moves Your Revenue Base</text>

    <g transform="translate(24, 128)">
      <rect width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#34D399">+ New &amp; Expansion MRR</text>

      <rect y="44" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="67" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#38BDF8">+ Reactivation MRR</text>

      <rect y="88" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="111" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#F87171">− Contraction &amp; Churned MRR</text>

      <rect y="132" width="282" height="50" rx="6" fill="#7C3AED" fill-opacity="0.15" stroke="#A78BFA"/>
      <text x="12" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA">PRINCIPLE:</text>
      <text x="12" y="170" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Decompose growth drivers monthly</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Track MRR for monthly operational visibility and ARR for annualized revenue scale</text>
  </g>
</svg>
`;

// 2. Visual 1: MRR vs ARR Side-by-Side Comparison ($10,000 vs $120,000)
const svgComparison = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">METRIC COMPARISON</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    SaaS MRR vs. ARR: One Base, Two Lenses
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Illustrative Example: 200 Active Subscribers Paying $50 / Month
  </text>

  <!-- 2 Side-by-Side Cards (Width: 505, Gap: 30) -->
  <!-- Card 1: MRR -->
  <g transform="translate(80, 195)">
    <rect width="505" height="330" rx="12" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="2"/>
    <rect x="24" y="20" width="160" height="26" rx="6" fill="#0284C7" fill-opacity="0.2"/>
    <text x="104" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8" text-anchor="middle">MONTHLY BASELINE (MRR)</text>

    <text x="24" y="84" font-family="system-ui, -apple-system, sans-serif" font-size="38" font-weight="800" fill="#F8FAFC">$10,000 <tspan font-size="18" fill="#94A3B8">MRR</tspan></text>
    <text x="24" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="500" fill="#38BDF8">200 Customers × $50 / Month</text>

    <g transform="translate(24, 132)">
      <rect width="457" height="44" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="27" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Time Basis: Single Calendar Month</text>

      <rect y="54" width="457" height="44" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="81" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Best For: Monitoring Upgrades, Churn &amp; Pricing Tests</text>

      <rect y="108" width="457" height="60" rx="6" fill="#0284C7" fill-opacity="0.15" stroke="#0284C7"/>
      <text x="14" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8">PRIMARY USERS:</text>
      <text x="14" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#F8FAFC">Founders, Product Teams &amp; Growth Operators</text>
    </g>
  </g>

  <!-- Card 2: ARR -->
  <g transform="translate(615, 195)">
    <rect width="505" height="330" rx="12" fill="url(#cardGrad)" stroke="#34D399" stroke-width="2"/>
    <rect x="24" y="20" width="180" height="26" rx="6" fill="#059669" fill-opacity="0.2"/>
    <text x="114" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399" text-anchor="middle">ANNUALIZED SCALE (ARR)</text>

    <text x="24" y="84" font-family="system-ui, -apple-system, sans-serif" font-size="38" font-weight="800" fill="#34D399">$120,000 <tspan font-size="18" fill="#94A3B8">ARR</tspan></text>
    <text x="24" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="500" fill="#34D399">$10,000 MRR × 12 Months</text>

    <g transform="translate(24, 132)">
      <rect width="457" height="44" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="27" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Time Basis: 12-Month Annualized Run Rate</text>

      <rect y="54" width="457" height="44" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="81" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Best For: Hiring Plans, Budgets &amp; Annual Contracts</text>

      <rect y="108" width="457" height="60" rx="6" fill="#059669" fill-opacity="0.15" stroke="#34D399"/>
      <text x="14" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">PRIMARY USERS:</text>
      <text x="14" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#F8FAFC">Founders, Finance Teams, Boards &amp; Investors</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  MRR and ARR express the exact same recurring subscription base across two different time horizons</text>
  </g>
</svg>
`;

// 3. Visual 2: Billing Cycle Normalization to Total MRR
const svgNormalization = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">MRR CALCULATION</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    How to Normalize Different Billing Cycles Into MRR
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Divide Multi-Month Contracts by Service Months; Exclude One-Time Setup Fees
  </text>

  <!-- 4 Flow Cards (Width: 242, Gap: 24) -->
  <!-- Card 1: Monthly -->
  <g transform="translate(80, 200)">
    <rect width="242" height="325" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="110" height="24" rx="4" fill="#0284C7" fill-opacity="0.2"/>
    <text x="71" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8" text-anchor="middle">MONTHLY PLANS</text>

    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="800" fill="#F8FAFC">50 Customers</text>
    <text x="16" y="100" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#94A3B8">$30 / month each</text>

    <g transform="translate(16, 125)">
      <rect width="210" height="58" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#94A3B8">Rule: Divide by 1</text>
      <text x="12" y="44" font-family="monospace" font-size="13" font-weight="700" fill="#E2E8F0">50 × $30 = $1,500</text>

      <rect y="75" width="210" height="90" rx="6" fill="#0284C7" fill-opacity="0.15" stroke="#0284C7"/>
      <text x="12" y="100" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#38BDF8">MRR CONTRIBUTION:</text>
      <text x="12" y="136" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="800" fill="#FFFFFF">$1,500</text>
    </g>
  </g>

  <!-- Card 2: Quarterly -->
  <g transform="translate(346, 200)">
    <rect width="242" height="325" rx="10" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <rect x="16" y="20" width="125" height="24" rx="4" fill="#7C3AED" fill-opacity="0.2"/>
    <text x="78" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA" text-anchor="middle">QUARTERLY PLANS</text>

    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="800" fill="#F8FAFC">20 Customers</text>
    <text x="16" y="100" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#94A3B8">$300 / quarter each</text>

    <g transform="translate(16, 125)">
      <rect width="210" height="58" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#94A3B8">Rule: Divide by 3 months</text>
      <text x="12" y="44" font-family="monospace" font-size="13" font-weight="700" fill="#E2E8F0">20 × ($300 ÷ 3)</text>

      <rect y="75" width="210" height="90" rx="6" fill="#7C3AED" fill-opacity="0.15" stroke="#A78BFA"/>
      <text x="12" y="100" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#A78BFA">MRR CONTRIBUTION:</text>
      <text x="12" y="136" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="800" fill="#FFFFFF">$2,000</text>
    </g>
  </g>

  <!-- Card 3: Annual -->
  <g transform="translate(612, 200)">
    <rect width="242" height="325" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="110" height="24" rx="4" fill="#0284C7" fill-opacity="0.2"/>
    <text x="71" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8" text-anchor="middle">ANNUAL PLANS</text>

    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="800" fill="#F8FAFC">10 Customers</text>
    <text x="16" y="100" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#94A3B8">$1,200 / year each</text>

    <g transform="translate(16, 125)">
      <rect width="210" height="58" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#94A3B8">Rule: Divide by 12 months</text>
      <text x="12" y="44" font-family="monospace" font-size="13" font-weight="700" fill="#E2E8F0">10 × ($1,200 ÷ 12)</text>

      <rect y="75" width="210" height="90" rx="6" fill="#0284C7" fill-opacity="0.15" stroke="#0284C7"/>
      <text x="12" y="100" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#38BDF8">MRR CONTRIBUTION:</text>
      <text x="12" y="136" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="800" fill="#FFFFFF">$1,000</text>
    </g>
  </g>

  <!-- Card 4: Total -->
  <g transform="translate(878, 200)">
    <rect width="242" height="325" rx="10" fill="url(#cardGrad)" stroke="#34D399" stroke-width="2"/>
    <rect x="16" y="20" width="130" height="24" rx="4" fill="#059669" fill-opacity="0.25"/>
    <text x="81" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399" text-anchor="middle">NORMALIZED TOTAL</text>

    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="800" fill="#F8FAFC">80 Subscribers</text>
    <text x="16" y="100" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#34D399">Combined Recurring Base</text>

    <g transform="translate(16, 125)">
      <rect width="210" height="58" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#94A3B8">Total Monthly Normalized:</text>
      <text x="12" y="44" font-family="monospace" font-size="13" font-weight="700" fill="#34D399">$1,500+$2,000+$1,000</text>

      <rect y="75" width="210" height="90" rx="6" fill="#059669" fill-opacity="0.18" stroke="#34D399"/>
      <text x="12" y="100" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#34D399">REPORTED METRICS:</text>
      <text x="12" y="128" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="800" fill="#FFFFFF">$4,500 MRR</text>
      <text x="12" y="150" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#34D399">$54,000 ARR Run Rate</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Never count upfront annual cash payments in full as a single month's MRR</text>
  </g>
</svg>
`;

// 4. Visual 3: SaaS MRR Waterfall Chart
const svgWaterfall = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA" text-anchor="middle" letter-spacing="1.5">MRR WATERFALL</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    Monthly Recurring Revenue Movement Waterfall
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Net New MRR Example: $10,000 Starting MRR → $11,200 Ending MRR (+12.0% MoM Growth)
  </text>

  <!-- Chart Area Card (80, 190, 1040, 340) -->
  <g transform="translate(80, 190)">
    <rect width="1040" height="340" rx="12" fill="url(#cardGrad)" stroke="#334155" stroke-width="1.5"/>

    <!-- Baseline Gridlines inside chart -->
    <line x1="60" y1="265" x2="980" y2="265" stroke="#475569" stroke-width="1"/>
    <line x1="60" y1="165" x2="980" y2="165" stroke="#334155" stroke-width="1" stroke-dasharray="4,4"/>
    <line x1="60" y1="65" x2="980" y2="65" stroke="#334155" stroke-width="1" stroke-dasharray="4,4"/>

    <!-- 7 Waterfall Columns (width 94 each, gap 36) -->
    <!-- 1. Starting MRR ($10,000) -->
    <g transform="translate(80, 0)">
      <rect x="0" y="95" width="96" height="170" rx="6" fill="#0284C7"/>
      <text x="48" y="82" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#38BDF8" text-anchor="middle">$10,000</text>
      <text x="48" y="292" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#CBD5E1" text-anchor="middle">Starting</text>
      <text x="48" y="308" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#64748B" text-anchor="middle">MRR</text>
    </g>

    <!-- 2. New MRR (+$1,500) -->
    <g transform="translate(212, 0)">
      <rect x="0" y="65" width="96" height="30" rx="4" fill="#10B981"/>
      <text x="48" y="54" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#34D399" text-anchor="middle">+$1,500</text>
      <text x="48" y="292" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#CBD5E1" text-anchor="middle">New</text>
      <text x="48" y="308" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#34D399" text-anchor="middle">Acquired</text>
    </g>

    <!-- 3. Expansion MRR (+$500) -->
    <g transform="translate(344, 0)">
      <rect x="0" y="53" width="96" height="14" rx="3" fill="#34D399"/>
      <text x="48" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#34D399" text-anchor="middle">+$500</text>
      <text x="48" y="292" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#CBD5E1" text-anchor="middle">Expansion</text>
      <text x="48" y="308" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#34D399" text-anchor="middle">Upgrades</text>
    </g>

    <!-- 4. Reactivation MRR (+$200) -->
    <g transform="translate(476, 0)">
      <rect x="0" y="46" width="96" height="9" rx="2" fill="#38BDF8"/>
      <text x="48" y="35" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#38BDF8" text-anchor="middle">+$200</text>
      <text x="48" y="292" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#CBD5E1" text-anchor="middle">Reactivation</text>
      <text x="48" y="308" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#38BDF8" text-anchor="middle">Win-backs</text>
    </g>

    <!-- 5. Contraction MRR (-$300) -->
    <g transform="translate(608, 0)">
      <rect x="0" y="46" width="96" height="12" rx="2" fill="#F59E0B"/>
      <text x="48" y="35" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#FBBF24" text-anchor="middle">−$300</text>
      <text x="48" y="292" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#CBD5E1" text-anchor="middle">Contraction</text>
      <text x="48" y="308" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#FBBF24" text-anchor="middle">Downgrades</text>
    </g>

    <!-- 6. Churned MRR (-$700) -->
    <g transform="translate(740, 0)">
      <rect x="0" y="58" width="96" height="22" rx="3" fill="#EF4444"/>
      <text x="48" y="98" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#F87171" text-anchor="middle">−$700</text>
      <text x="48" y="292" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#CBD5E1" text-anchor="middle">Churned</text>
      <text x="48" y="308" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F87171" text-anchor="middle">Cancelled</text>
    </g>

    <!-- 7. Ending MRR ($11,200) -->
    <g transform="translate(872, 0)">
      <rect x="0" y="75" width="96" height="190" rx="6" fill="#059669" stroke="#34D399" stroke-width="2"/>
      <text x="48" y="54" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="800" fill="#34D399" text-anchor="middle">$11,200</text>
      <text x="48" y="69" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#A7F3D0" text-anchor="middle">($134.4k ARR)</text>
      <text x="48" y="292" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#F8FAFC" text-anchor="middle">Ending</text>
      <text x="48" y="308" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#34D399" text-anchor="middle">MRR (+12%)</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Net New MRR = New + Expansion + Reactivation − Contraction − Churned MRR</text>
  </g>
</svg>
`;

// 5. Visual 4: 6-Month MRR and ARR Run-Rate Trend
const svgTrend = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="240" height="30" rx="15" fill="#1E293B" stroke="#34D399" stroke-width="1.5"/>
    <text x="120" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399" text-anchor="middle" letter-spacing="1.5">REVENUE PROGRESSION</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    Illustrative 6-Month SaaS MRR &amp; ARR Trajectory
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Tracking Monthly Recurring Revenue ($5,000 → $8,000) &amp; Annualized ARR Run Rate ($60,000 → $96,000)
  </text>

  <!-- Chart Container (80, 190, 1040, 340) -->
  <g transform="translate(80, 190)">
    <rect width="1040" height="340" rx="12" fill="url(#cardGrad)" stroke="#334155" stroke-width="1.5"/>

    <!-- Horizontal Gridlines -->
    <line x1="70" y1="260" x2="970" y2="260" stroke="#475569" stroke-width="1.5"/>
    <line x1="70" y1="190" x2="970" y2="190" stroke="#334155" stroke-width="1" stroke-dasharray="4,4"/>
    <line x1="70" y1="120" x2="970" y2="120" stroke="#334155" stroke-width="1" stroke-dasharray="4,4"/>
    <line x1="70" y1="50" x2="970" y2="50" stroke="#334155" stroke-width="1" stroke-dasharray="4,4"/>

    <!-- Y-Axis Labels -->
    <text x="58" y="264" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#64748B" text-anchor="end">$0</text>
    <text x="58" y="194" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#64748B" text-anchor="end">$3k</text>
    <text x="58" y="124" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#64748B" text-anchor="end">$6k</text>
    <text x="58" y="54" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#64748B" text-anchor="end">$9k</text>

    <!-- Bars (Jan: 5000 -> h=116, Feb: 5500 -> h=128, Mar: 6000 -> h=140, Apr: 6800 -> h=158, May: 7200 -> h=168, Jun: 8000 -> h=186) -->
    <!-- Jan -->
    <g transform="translate(110, 0)">
      <rect x="0" y="144" width="90" height="116" rx="6" fill="#0284C7" fill-opacity="0.85"/>
      <text x="45" y="114" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#F8FAFC" text-anchor="middle">$5,000</text>
      <text x="45" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8" text-anchor="middle">$60.0k ARR</text>
      <text x="45" y="290" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#CBD5E1" text-anchor="middle">January</text>
    </g>

    <!-- Feb -->
    <g transform="translate(260, 0)">
      <rect x="0" y="132" width="90" height="128" rx="6" fill="#0284C7" fill-opacity="0.9"/>
      <text x="45" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#F8FAFC" text-anchor="middle">$5,500</text>
      <text x="45" y="120" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8" text-anchor="middle">$66.0k ARR</text>
      <text x="45" y="290" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#CBD5E1" text-anchor="middle">February</text>
    </g>

    <!-- Mar -->
    <g transform="translate(410, 0)">
      <rect x="0" y="120" width="90" height="140" rx="6" fill="#0EA5E9"/>
      <text x="45" y="90" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#F8FAFC" text-anchor="middle">$6,000</text>
      <text x="45" y="108" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8" text-anchor="middle">$72.0k ARR</text>
      <text x="45" y="290" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#CBD5E1" text-anchor="middle">March</text>
    </g>

    <!-- Apr -->
    <g transform="translate(560, 0)">
      <rect x="0" y="102" width="90" height="158" rx="6" fill="#0EA5E9"/>
      <text x="45" y="72" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#F8FAFC" text-anchor="middle">$6,800</text>
      <text x="45" y="90" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#34D399" text-anchor="middle">$81.6k ARR</text>
      <text x="45" y="290" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#CBD5E1" text-anchor="middle">April</text>
    </g>

    <!-- May -->
    <g transform="translate(710, 0)">
      <rect x="0" y="92" width="90" height="168" rx="6" fill="#10B981"/>
      <text x="45" y="62" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="800" fill="#F8FAFC" text-anchor="middle">$7,200</text>
      <text x="45" y="80" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#34D399" text-anchor="middle">$86.4k ARR</text>
      <text x="45" y="290" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#CBD5E1" text-anchor="middle">May</text>
    </g>

    <!-- Jun -->
    <g transform="translate(860, 0)">
      <rect x="0" y="74" width="90" height="186" rx="6" fill="#059669" stroke="#34D399" stroke-width="2"/>
      <text x="45" y="44" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="800" fill="#34D399" text-anchor="middle">$8,000</text>
      <text x="45" y="62" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A7F3D0" text-anchor="middle">$96.0k ARR</text>
      <text x="45" y="290" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#FFFFFF" text-anchor="middle">June</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Illustrative example only (not an industry benchmark); examine movement drivers alongside trend lines</text>
  </g>
</svg>
`;

// 6. Visual 5: SaaS Revenue Dashboard Blueprint
const svgDashboard = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">REPORTING DASHBOARD</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    SaaS Recurring Revenue Dashboard Layout
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Combine Headline Run Rates With Movement Breakdowns and Customer Retention Metrics
  </text>

  <!-- 2x2 Dashboard Grid (Width: 505, Height: 160) -->
  <!-- Section 1: Revenue Overview -->
  <g transform="translate(80, 190)">
    <rect width="505" height="160" rx="12" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <text x="20" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" letter-spacing="1">SECTION 1: REVENUE OVERVIEW</text>
    <g transform="translate(20, 52)">
      <rect width="225" height="40" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="25" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#F8FAFC">Current MRR: $11,200</text>
      <rect x="240" width="225" height="40" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="252" y="25" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#34D399">Current ARR: $134,400</text>

      <rect y="50" width="225" height="40" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="75" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#CBD5E1">Paying Customers: 224</text>
      <rect x="240" y="50" width="225" height="40" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="252" y="75" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#38BDF8">MRR Growth Rate: +12.0%</text>
    </g>
  </g>

  <!-- Section 2: Revenue Movement -->
  <g transform="translate(615, 190)">
    <rect width="505" height="160" rx="12" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <text x="20" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399" letter-spacing="1">SECTION 2: MRR MOVEMENT BREAKDOWN</text>
    <g transform="translate(20, 52)">
      <rect width="225" height="40" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="25" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#34D399">+ New MRR: $1,500</text>
      <rect x="240" width="225" height="40" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="252" y="25" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#34D399">+ Expansion MRR: $500</text>

      <rect y="50" width="225" height="40" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="75" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#FBBF24">− Contraction: $300</text>
      <rect x="240" y="50" width="225" height="40" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="252" y="75" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#F87171">− Churned MRR: $700</text>
    </g>
  </g>

  <!-- Section 3: Customer Performance -->
  <g transform="translate(80, 370)">
    <rect width="505" height="160" rx="12" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="20" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA" letter-spacing="1">SECTION 3: CUSTOMER UNIT HEALTH</text>
    <g transform="translate(20, 52)">
      <rect width="225" height="40" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="25" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Blended ARPU: $50 / mo</text>
      <rect x="240" width="225" height="40" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="252" y="25" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Gross Revenue Churn Tracked</text>

      <rect y="50" width="465" height="40" rx="6" fill="#7C3AED" fill-opacity="0.15" stroke="#A78BFA"/>
      <text x="14" y="75" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#F8FAFC">Tracks New Customers, Cancelled Accounts, Upgrades &amp; Downgrades</text>
    </g>
  </g>

  <!-- Section 4: Reconciliation & Governance -->
  <g transform="translate(615, 370)">
    <rect width="505" height="160" rx="12" fill="url(#cardGrad)" stroke="#F59E0B" stroke-width="1.5"/>
    <text x="20" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#FBBF24" letter-spacing="1">SECTION 4: REPORTING GOVERNANCE</text>
    <g transform="translate(20, 52)">
      <rect width="225" height="40" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="25" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">✓ One-time fees separated</text>
      <rect x="240" width="225" height="40" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="252" y="25" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">✓ Annual plans ÷ 12 normalized</text>

      <rect y="50" width="465" height="40" rx="6" fill="#D97706" fill-opacity="0.15" stroke="#F59E0B"/>
      <text x="14" y="75" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#F8FAFC">Reconcile operating SaaS metrics with GAAP accounting monthly</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Pair headline MRR/ARR figures with churn and expansion telemetry before reporting to stakeholders</text>
  </g>
</svg>
`;

const images = [
  { name: 'saas-mrr-vs-arr.webp', svg: svgFeatured },
  { name: 'mrr-vs-arr-comparison.webp', svg: svgComparison },
  { name: 'mrr-billing-cycle-normalization.webp', svg: svgNormalization },
  { name: 'saas-mrr-waterfall-chart.webp', svg: svgWaterfall },
  { name: 'saas-mrr-arr-6-month-trend.webp', svg: svgTrend },
  { name: 'saas-revenue-dashboard-mockup.webp', svg: svgDashboard },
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
