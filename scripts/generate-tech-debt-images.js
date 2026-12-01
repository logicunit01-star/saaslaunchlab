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

// 1. Featured Image: SaaS Technical Debt (Shortcut Today vs. Compounding Complexity Tomorrow)
const svgFeatured = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">MVP &amp; ENGINEERING</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="36" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    SaaS Technical Debt: Causes, Costs &amp; Solutions
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Managing Implementation Shortcuts Today vs. Compounding Development Complexity Tomorrow
  </text>

  <!-- 2 Side-by-Side Comparison Cards (80, 195, width 505, gap 30) -->
  <!-- Card 1: Short-Term Shortcut -->
  <g transform="translate(80, 195)">
    <rect width="505" height="330" rx="12" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="24" y="20" width="175" height="26" rx="6" fill="#0284C7" fill-opacity="0.2"/>
    <text x="111" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8" text-anchor="middle">DAY 1: LAUNCH SHORTCUT</text>

    <text x="24" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="800" fill="#F8FAFC">Fast Initial Delivery</text>
    <text x="24" y="100" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="500" fill="#94A3B8">Intentional compromise to validate product demand</text>

    <g transform="translate(24, 122)">
      <rect width="457" height="42" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Duplicated pricing logic inside checkout handler</text>

      <rect y="52" width="457" height="42" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Skipped automated regression test suites</text>

      <rect y="104" width="457" height="42" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="130" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Saves 2 engineering days before initial launch</text>

      <rect y="156" width="457" height="34" rx="6" fill="#0284C7" fill-opacity="0.15" stroke="#0284C7"/>
      <text x="14" y="177" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8">PRINCIPAL DEBT: Reasonable when tracked and scheduled</text>
    </g>
  </g>

  <!-- Card 2: Unmanaged Interest -->
  <g transform="translate(615, 195)">
    <rect width="505" height="330" rx="12" fill="url(#cardGrad)" stroke="#F59E0B" stroke-width="1.5"/>
    <rect x="24" y="20" width="215" height="26" rx="6" fill="#D97706" fill-opacity="0.2"/>
    <text x="131" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#FBBF24" text-anchor="middle">MONTH 12: COMPOUNDING INTEREST</text>

    <text x="24" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="800" fill="#F8FAFC">Slow, Fragile Iteration</text>
    <text x="24" y="100" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="500" fill="#94A3B8">Every new feature triggers rework across multiple systems</text>

    <g transform="translate(24, 122)">
      <rect width="457" height="42" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">⚠ Simple pricing change requires editing 5 modules</text>

      <rect y="52" width="457" height="42" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">⚠ Releases stalled by lengthy manual QA cycles</text>

      <rect y="104" width="457" height="42" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="130" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">⚠ Developers fear refactoring critical tenant flows</text>

      <rect y="156" width="457" height="34" rx="6" fill="#D97706" fill-opacity="0.15" stroke="#F59E0B"/>
      <text x="14" y="177" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#FBBF24">DEBT INTEREST: Paid repeatedly on every subsequent sprint</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Make technical debt visible, quantify its engineering drag, and pay it down progressively</text>
  </g>
</svg>
`;

// 2. Visual 2: Technical Debt Taxonomy (6 Core Layers)
const svgTaxonomy = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">DEBT TAXONOMY</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    Where Technical Debt Accumulates in SaaS Systems
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Six Architectural Layers Requiring Periodic Audits Beyond Application Source Code
  </text>

  <!-- 2x3 Grid (80, 435, 790) width 330, height 160 -->
  <!-- Row 1 -->
  <g transform="translate(80, 190)">
    <rect width="330" height="160" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <text x="20" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" letter-spacing="1">1. CODE DEBT</text>
    <text x="20" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">Duplicated Logic</text>
    <text x="20" y="92" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Multi-purpose mega-functions</text>
    <text x="20" y="114" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Copy-pasted billing &amp; auth rules</text>
    <text x="20" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8">Impact: Slower feature delivery</text>
  </g>

  <g transform="translate(435, 190)">
    <rect width="330" height="160" rx="10" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="20" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA" letter-spacing="1">2. ARCHITECTURE DEBT</text>
    <text x="20" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">Tight Coupling</text>
    <text x="20" y="92" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Blurred frontend/backend layers</text>
    <text x="20" y="114" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Rigid single-user design in multi-tenant app</text>
    <text x="20" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA">Impact: Risky cross-system changes</text>
  </g>

  <g transform="translate(790, 190)">
    <rect width="330" height="160" rx="10" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <text x="20" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399" letter-spacing="1">3. DATABASE DEBT</text>
    <text x="20" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">Schema &amp; Query Drag</text>
    <text x="20" y="92" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Missing composite tenant indexes</text>
    <text x="20" y="114" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Unsafe migrations &amp; orphan tables</text>
    <text x="20" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">Impact: Slow dashboards under load</text>
  </g>

  <!-- Row 2 -->
  <g transform="translate(80, 370)">
    <rect width="330" height="160" rx="10" fill="url(#cardGrad)" stroke="#F59E0B" stroke-width="1.5"/>
    <text x="20" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#FBBF24" letter-spacing="1">4. TESTING DEBT</text>
    <text x="20" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">Coverage Gaps</text>
    <text x="20" y="92" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• No tests on billing or auth flows</text>
    <text x="20" y="114" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Heavy reliance on manual regression QA</text>
    <text x="20" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#FBBF24">Impact: Post-release bugs &amp; fear</text>
  </g>

  <g transform="translate(435, 370)">
    <rect width="330" height="160" rx="10" fill="url(#cardGrad)" stroke="#F472B6" stroke-width="1.5"/>
    <text x="20" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#F472B6" letter-spacing="1">5. INFRASTRUCTURE DEBT</text>
    <text x="20" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">Fragile Releases</text>
    <text x="20" y="92" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Manual deploys without rollback safety</text>
    <text x="20" y="114" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Staging differs from production</text>
    <text x="20" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#F472B6">Impact: Downtime &amp; release anxiety</text>
  </g>

  <g transform="translate(790, 370)">
    <rect width="330" height="160" rx="10" fill="url(#cardGrad)" stroke="#F87171" stroke-width="1.5"/>
    <text x="20" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#F87171" letter-spacing="1">6. SECURITY &amp; DOCS DEBT</text>
    <text x="20" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">Hidden Exposure</text>
    <text x="20" y="92" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Outdated dependencies &amp; missing RBAC</text>
    <text x="20" y="114" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Tribal knowledge stuck in one person</text>
    <text x="20" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#F87171">Impact: Compliance &amp; onboarding risk</text>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Categorizing technical debt by system layer clarifies which fixes require migration vs. refactoring</text>
  </g>
</svg>
`;

// 3. Visual 3: Business Impact & Cost of Technical Debt
const svgCost = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#F59E0B" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#FBBF24" text-anchor="middle" letter-spacing="1.5">BUSINESS IMPACT</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    How Unmanaged Technical Debt Slows SaaS Growth
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Compounding Effects Across Engineering Velocity, Cloud Spend, and Customer Retention
  </text>

  <!-- 5 Vertical Flow Columns (Width 192, Gap 20) -->
  <g transform="translate(80, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#0284C7"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">1</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Delayed Features</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8">Velocity Drag</text>
    <rect x="14" y="118" width="164" height="182" rx="6" fill="#0B192C"/>
    <text x="24" y="144" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Illustrative Example:</text>
    <text x="24" y="168" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• Clean baseline: 5 days</text>
    <text x="24" y="188" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• With debt: 8 days</text>
    <text x="24" y="216" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8">+30 extra days / qtr</text>
    <text x="24" y="236" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">across 10 shipped features</text>
    <text x="24" y="276" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#F8FAFC">Competitors ship faster</text>
  </g>

  <g transform="translate(292, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#F59E0B" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#D97706"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">2</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Rework Costs</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#FBBF24">Payroll Drain</text>
    <rect x="14" y="118" width="164" height="182" rx="6" fill="#0B192C"/>
    <text x="24" y="144" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Illustrative Math:</text>
    <text x="24" y="168" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• 3 devs @ $6k/mo</text>
    <text x="24" y="188" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• 20% time in rework</text>
    <text x="24" y="216" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#FBBF24">$10,800 / quarter</text>
    <text x="24" y="236" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">spent revisiting old code</text>
    <text x="24" y="276" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#F8FAFC">High opportunity cost</text>
  </g>

  <g transform="translate(504, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#F87171" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#DC2626"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">3</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Recurring Bugs</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#F87171">System Fragility</text>
    <rect x="14" y="118" width="164" height="182" rx="6" fill="#0B192C"/>
    <text x="24" y="144" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Side-Effect Chains:</text>
    <text x="24" y="168" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• Small UI edits break</text>
    <text x="24" y="184" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">  billing or auth logic</text>
    <text x="24" y="216" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#F87171">Higher Escape Rate</text>
    <text x="24" y="236" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">and emergency hotfixes</text>
    <text x="24" y="276" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#F8FAFC">Unpredictable sprints</text>
  </g>

  <g transform="translate(716, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#7C3AED"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">4</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Scaling Friction</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#A78BFA">Cloud &amp; Infra Bloat</text>
    <rect x="14" y="118" width="164" height="182" rx="6" fill="#0B192C"/>
    <text x="24" y="144" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Bottlenecks Exposed:</text>
    <text x="24" y="168" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• Full table scans</text>
    <text x="24" y="188" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• Memory leaks</text>
    <text x="24" y="216" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA">Wasted Cloud Spend</text>
    <text x="24" y="236" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">upgrading servers to mask</text>
    <text x="24" y="276" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#F8FAFC">Margins compress</text>
  </g>

  <g transform="translate(928, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#059669"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">5</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Customer Churn</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#34D399">Retention Risk</text>
    <rect x="14" y="118" width="164" height="182" rx="6" fill="#0B192C"/>
    <text x="24" y="144" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">User Experience Hit:</text>
    <text x="24" y="168" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• Slow dashboards</text>
    <text x="24" y="188" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• Failed webhooks</text>
    <text x="24" y="216" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399">Trust Erosion</text>
    <text x="24" y="236" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">and higher support tickets</text>
    <text x="24" y="276" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#F8FAFC">Slower ARR expansion</text>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Track feature lead time, rework ratio, and change failure rate to justify remediation investments</text>
  </g>
</svg>
`;

// 4. Visual 4: Priority Matrix (Business Impact vs Remediation Effort)
const svgPriorityMatrix = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA" text-anchor="middle" letter-spacing="1.5">PRIORITIZATION MATRIX</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    SaaS Technical Debt Prioritization Matrix
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Evaluating Business Impact, Frequency, and Security Risk vs. Remediation Effort
  </text>

  <!-- 2x2 Quadrant Grid (80..1120 = 1040px; each cell 505x160, gap 30/20) -->
  <!-- Top-Left: High Impact / Low Effort (P0 Quick Wins) -->
  <g transform="translate(80, 190)">
    <rect width="505" height="160" rx="12" fill="url(#cardGrad)" stroke="#34D399" stroke-width="2"/>
    <rect x="20" y="18" width="165" height="24" rx="4" fill="#059669" fill-opacity="0.25"/>
    <text x="102" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399" text-anchor="middle">HIGH IMPACT • LOW EFFORT</text>
    <text x="20" y="70" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="800" fill="#F8FAFC">P0 / P1: Fix Immediately</text>
    <text x="20" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Add missing composite indexes on slow billing queries</text>
    <text x="20" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Enforce tenant_id scope tests on multi-tenant APIs</text>
    <text x="20" y="142" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">Highest ROI engineering fixes available</text>
  </g>

  <!-- Top-Right: High Impact / High Effort (P0/P1 Planned Initiatives) -->
  <g transform="translate(615, 190)">
    <rect width="505" height="160" rx="12" fill="url(#cardGrad)" stroke="#F87171" stroke-width="2"/>
    <rect x="20" y="18" width="175" height="24" rx="4" fill="#DC2626" fill-opacity="0.25"/>
    <text x="107" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#F87171" text-anchor="middle">HIGH IMPACT • HIGH EFFORT</text>
    <text x="20" y="70" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="800" fill="#F8FAFC">P0 / P1: Incremental Roadmap</text>
    <text x="20" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Automate fragile manual deployment &amp; rollback pipelines</text>
    <text x="20" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Extract tightly coupled monolith billing/auth modules</text>
    <text x="20" y="142" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#F87171">Protect with automated tests &amp; refactor incrementally</text>
  </g>

  <!-- Bottom-Left: Low Impact / Low Effort (P2 Opportunistic) -->
  <g transform="translate(80, 370)">
    <rect width="505" height="160" rx="12" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="20" y="18" width="165" height="24" rx="4" fill="#0284C7" fill-opacity="0.25"/>
    <text x="102" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8" text-anchor="middle">LOW IMPACT • LOW EFFORT</text>
    <text x="20" y="70" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="800" fill="#F8FAFC">P2: Fix When Touching Code</text>
    <text x="20" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Clean up duplicated email templates or UI helpers</text>
    <text x="20" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Update outdated internal developer docs &amp; variable names</text>
    <text x="20" y="142" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8">Apply the Boy Scout Rule during normal feature tickets</text>
  </g>

  <!-- Bottom-Right: Low Impact / High Effort (P3 Defer) -->
  <g transform="translate(615, 370)">
    <rect width="505" height="160" rx="12" fill="url(#cardGrad)" stroke="#64748B" stroke-width="1.5"/>
    <rect x="20" y="18" width="175" height="24" rx="4" fill="#475569" fill-opacity="0.4"/>
    <text x="107" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8" text-anchor="middle">LOW IMPACT • HIGH EFFORT</text>
    <text x="20" y="70" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="800" fill="#F8FAFC">P3: Defer or Ignore</text>
    <text x="20" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Full rewrite of stable legacy modules that rarely change</text>
    <text x="20" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#CBD5E1">• Cosmetic framework migrations without customer value</text>
    <text x="20" y="142" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#94A3B8">Avoid interrupting revenue work for pure aesthetics</text>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Focus engineering budget on debt affecting revenue, tenant security, and high-churn modules</text>
  </g>
</svg>
`;

// 5. Visual 5: 8-Area Technical Debt Audit Checklist
const svgAuditChecklist = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#34D399" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399" text-anchor="middle" letter-spacing="1.5">TECHNICAL AUDIT</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    SaaS Technical Debt Audit: 8 Diagnostic Areas
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Evaluate Code, Architecture, Database, Testing, Security &amp; Operations Systematically
  </text>

  <!-- 4x2 Grid (Width: 242, Gap: 24, Height: 160) -->
  <!-- Row 1 -->
  <g transform="translate(80, 190)">
    <rect width="242" height="160" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <text x="16" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8">1. CODE QUALITY</text>
    <text x="16" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Maintainability</text>
    <text x="16" y="90" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Duplicated logic checks</text>
    <text x="16" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Complex function splits</text>
    <text x="16" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#38BDF8">Risk: High maintenance</text>
  </g>

  <g transform="translate(346, 190)">
    <rect width="242" height="160" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <text x="16" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8">2. ARCHITECTURE</text>
    <text x="16" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Module Boundaries</text>
    <text x="16" y="90" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Tight coupling hotspots</text>
    <text x="16" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Service separation</text>
    <text x="16" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#38BDF8">Risk: Slow feature rollout</text>
  </g>

  <g transform="translate(612, 190)">
    <rect width="242" height="160" rx="10" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <text x="16" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399">3. DATABASE LAYER</text>
    <text x="16" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Queries &amp; Indexes</text>
    <text x="16" y="90" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• EXPLAIN query plans</text>
    <text x="16" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Safe schema migrations</text>
    <text x="16" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#34D399">Risk: Latency &amp; locks</text>
  </g>

  <g transform="translate(878, 190)">
    <rect width="242" height="160" rx="10" fill="url(#cardGrad)" stroke="#F59E0B" stroke-width="1.5"/>
    <text x="16" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#FBBF24">4. TESTING SUITE</text>
    <text x="16" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Safety Net</text>
    <text x="16" y="90" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Billing &amp; auth coverage</text>
    <text x="16" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Tenant isolation specs</text>
    <text x="16" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#FBBF24">Risk: Production regressions</text>
  </g>

  <!-- Row 2 -->
  <g transform="translate(80, 370)">
    <rect width="242" height="160" rx="10" fill="url(#cardGrad)" stroke="#F87171" stroke-width="1.5"/>
    <text x="16" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#F87171">5. SECURITY</text>
    <text x="16" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Access Controls</text>
    <text x="16" y="90" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Consistent RBAC rules</text>
    <text x="16" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Secret &amp; key hygiene</text>
    <text x="16" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#F87171">Risk: Security breaches</text>
  </g>

  <g transform="translate(346, 370)">
    <rect width="242" height="160" rx="10" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="16" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA">6. INFRASTRUCTURE</text>
    <text x="16" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">CI/CD &amp; Backups</text>
    <text x="16" y="90" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Automated pipelines</text>
    <text x="16" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Tested rollback restores</text>
    <text x="16" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#A78BFA">Risk: Operational outages</text>
  </g>

  <g transform="translate(612, 370)">
    <rect width="242" height="160" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <text x="16" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8">7. DOCUMENTATION</text>
    <text x="16" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">System Clarity</text>
    <text x="16" y="90" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Architecture ADRs</text>
    <text x="16" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Onboarding &amp; API docs</text>
    <text x="16" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#38BDF8">Risk: Single-person silos</text>
  </g>

  <g transform="translate(878, 370)">
    <rect width="242" height="160" rx="10" fill="url(#cardGrad)" stroke="#F472B6" stroke-width="1.5"/>
    <text x="16" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#F472B6">8. DEPENDENCIES</text>
    <text x="16" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Package Currency</text>
    <text x="16" y="90" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Active LTS frameworks</text>
    <text x="16" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#CBD5E1">• Patched CVE libraries</text>
    <text x="16" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#F472B6">Risk: Compatibility breaks</text>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Document all findings in a Technical Debt Register with clear ownership and priority</text>
  </g>
</svg>
`;

// 6. Visual 6: 30-Day Technical Debt Reduction Plan
const svgRoadmap = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">30-DAY ACTION PLAN</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    30-Day SaaS Technical Debt Reduction Roadmap
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Pay Down High-Risk Debt Incrementally Without Halting Customer Feature Delivery
  </text>

  <!-- 4 Week Columns (Width: 242, Gap: 24) -->
  <!-- Week 1 -->
  <g transform="translate(80, 200)">
    <rect width="242" height="330" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="84" height="24" rx="4" fill="#0284C7"/>
    <text x="58" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF" text-anchor="middle">WEEK 1</text>
    <text x="16" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">Identify &amp; Audit</text>
    <text x="16" y="94" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#38BDF8">Build Debt Register</text>

    <g transform="translate(16, 115)">
      <rect width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Audit fragile modules &amp; bugs</text>

      <rect y="44" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Inspect slow DB query logs</text>

      <rect y="88" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Check outdated packages</text>

      <rect y="132" width="210" height="50" rx="4" fill="#0284C7" fill-opacity="0.15" stroke="#0284C7"/>
      <text x="10" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#38BDF8">DELIVERABLE:</text>
      <text x="10" y="170" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Prioritized Debt Inventory</text>
    </g>
  </g>

  <!-- Week 2 -->
  <g transform="translate(346, 200)">
    <rect width="242" height="330" rx="10" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <rect x="16" y="20" width="84" height="24" rx="4" fill="#7C3AED"/>
    <text x="58" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF" text-anchor="middle">WEEK 2</text>
    <text x="16" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">Prioritize &amp; Guard</text>
    <text x="16" y="94" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#A78BFA">Protect Core Flows</text>

    <g transform="translate(16, 115)">
      <rect width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Rank P0/P1 business risks</text>

      <rect y="44" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Add auth &amp; billing tests</text>

      <rect y="88" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Set baseline DORA metrics</text>

      <rect y="132" width="210" height="50" rx="4" fill="#7C3AED" fill-opacity="0.15" stroke="#A78BFA"/>
      <text x="10" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#A78BFA">DELIVERABLE:</text>
      <text x="10" y="170" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Approved Remediation Plan</text>
    </g>
  </g>

  <!-- Week 3 -->
  <g transform="translate(612, 200)">
    <rect width="242" height="330" rx="10" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <rect x="16" y="20" width="84" height="24" rx="4" fill="#059669"/>
    <text x="58" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF" text-anchor="middle">WEEK 3</text>
    <text x="16" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">Execute Fixes</text>
    <text x="16" y="94" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#34D399">Targeted Refactoring</text>

    <g transform="translate(16, 115)">
      <rect width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Fix 1–2 top priority items</text>

      <rect y="44" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Add indexes &amp; upgrade pkgs</text>

      <rect y="88" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Automate CI/CD checks</text>

      <rect y="132" width="210" height="50" rx="4" fill="#059669" fill-opacity="0.15" stroke="#34D399"/>
      <text x="10" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#34D399">DELIVERABLE:</text>
      <text x="10" y="170" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Verified Fixes in Production</text>
    </g>
  </g>

  <!-- Week 4 -->
  <g transform="translate(878, 200)">
    <rect width="242" height="330" rx="10" fill="url(#cardGrad)" stroke="#F59E0B" stroke-width="1.5"/>
    <rect x="16" y="20" width="84" height="24" rx="4" fill="#D97706"/>
    <text x="58" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF" text-anchor="middle">WEEK 4</text>
    <text x="16" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">Measure &amp; Habit</text>
    <text x="16" y="94" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#FBBF24">Sustain Velocity</text>

    <g transform="translate(16, 115)">
      <rect width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Compare latency &amp; bugs</text>

      <rect y="44" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Reserve sprint capacity</text>

      <rect y="88" width="210" height="36" rx="4" fill="#0B192C"/>
      <text x="10" y="110" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Document ADR decisions</text>

      <rect y="132" width="210" height="50" rx="4" fill="#D97706" fill-opacity="0.15" stroke="#F59E0B"/>
      <text x="10" y="152" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#FBBF24">DELIVERABLE:</text>
      <text x="10" y="170" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Repeatable Maintenance Loop</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Identify → Assess → Prioritize → Remediate → Measure → Prevent recurring debt</text>
  </g>
</svg>
`;

const images = [
  { name: 'saas-technical-debt.webp', svg: svgFeatured },
  { name: 'technical-debt-taxonomy.webp', svg: svgTaxonomy },
  { name: 'technical-debt-business-cost.webp', svg: svgCost },
  { name: 'technical-debt-priority-matrix.webp', svg: svgPriorityMatrix },
  { name: 'saas-technical-debt-audit-areas.webp', svg: svgAuditChecklist },
  { name: 'technical-debt-30-day-roadmap.webp', svg: svgRoadmap },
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
