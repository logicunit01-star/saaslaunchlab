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

// 1. Featured Image: Product-Led Growth vs Sales-Led Growth vs Hybrid
const svgFeatured = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">GROWTH &amp; STRATEGY</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="36" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    Product-Led Growth vs. Sales-Led Growth
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Comparing Self-Serve Acquisition, Enterprise Sales Pipelines &amp; Hybrid Product-Led Sales
  </text>

  <!-- 3 Cards: 80, 435, 790 (width 330 each) -->
  <!-- Card 1: PLG -->
  <g transform="translate(80, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399" letter-spacing="1">1. PRODUCT-LED (PLG)</text>
    <text x="24" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="800" fill="#F8FAFC">Self-Serve Engine</text>
    <text x="24" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#34D399">Product Drives Activation</text>

    <g transform="translate(24, 124)">
      <rect width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Freemium or free trial signup</text>

      <rect y="44" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="67" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Fast self-serve onboarding</text>

      <rect y="88" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="111" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Transparent tier pricing</text>

      <rect y="132" width="282" height="52" rx="6" fill="#059669" fill-opacity="0.15" stroke="#34D399"/>
      <text x="12" y="153" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">BEST FOR:</text>
      <text x="12" y="171" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Broad tools &amp; quick time-to-value</text>
    </g>
  </g>

  <!-- Card 2: Hybrid PLS -->
  <g transform="translate(435, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" letter-spacing="1">2. HYBRID (PLS)</text>
    <text x="24" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="800" fill="#F8FAFC">Product-Led Sales</text>
    <text x="24" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#38BDF8">PQL Signals + Sales Assist</text>

    <g transform="translate(24, 124)">
      <rect width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Bottom-up user adoption</text>

      <rect y="44" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="67" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Usage-triggered outreach</text>

      <rect y="88" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="111" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Enterprise security upgrades</text>

      <rect y="132" width="282" height="52" rx="6" fill="#0284C7" fill-opacity="0.15" stroke="#38BDF8"/>
      <text x="12" y="153" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8">BEST FOR:</text>
      <text x="12" y="171" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Scaling from SMBs to enterprise</text>
    </g>
  </g>

  <!-- Card 3: SLG -->
  <g transform="translate(790, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA" letter-spacing="1">3. SALES-LED (SLG)</text>
    <text x="24" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="800" fill="#F8FAFC">Guided Pipeline</text>
    <text x="24" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#A78BFA">High-Touch Deal Execution</text>

    <g transform="translate(24, 124)">
      <rect width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Discovery calls &amp; custom demos</text>

      <rect y="44" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="67" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Compliance &amp; security reviews</text>

      <rect y="88" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="111" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Custom annual contracts &amp; SLAs</text>

      <rect y="132" width="282" height="52" rx="6" fill="#7C3AED" fill-opacity="0.15" stroke="#A78BFA"/>
      <text x="12" y="153" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA">BEST FOR:</text>
      <text x="12" y="171" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Complex enterprise deployments</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Match your go-to-market motion to contract value, buying complexity, and time-to-value</text>
  </g>
</svg>
`;

// 2. Visual 2: PLG vs SLG Customer Journey Comparison
const svgJourney = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">BUYER JOURNEY</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    PLG vs. SLG Customer Acquisition Funnel
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Experience-First Self-Service Onboarding vs. Qualification-First Enterprise Sales
  </text>

  <!-- Row 1: PLG Flow (80, 195, 1040, 155) -->
  <g transform="translate(80, 195)">
    <rect width="1040" height="155" rx="12" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <text x="24" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800" fill="#34D399" letter-spacing="1">PRODUCT-LED GROWTH (PLG) JOURNEY — PRODUCT DEMONSTRATES VALUE FIRST</text>

    <!-- 5 Step Boxes inside Row 1 (x: 24, 224, 424, 624, 824; width: 184, gap: 16) -->
    <g transform="translate(24, 52)">
      <rect width="184" height="82" rx="8" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">STEP 1</text>
      <text x="12" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Discover &amp; Sign Up</text>
      <text x="12" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#94A3B8">Free trial or freemium</text>
    </g>

    <g transform="translate(226, 52)">
      <rect width="184" height="82" rx="8" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">STEP 2</text>
      <text x="12" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Quick Onboarding</text>
      <text x="12" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#94A3B8">Complete core workflow</text>
    </g>

    <g transform="translate(428, 52)">
      <rect width="184" height="82" rx="8" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">STEP 3</text>
      <text x="12" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Experience Value</text>
      <text x="12" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#94A3B8">Users hit "aha" moment</text>
    </g>

    <g transform="translate(630, 52)">
      <rect width="184" height="82" rx="8" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">STEP 4</text>
      <text x="12" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Self-Serve Upgrade</text>
      <text x="12" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#94A3B8">Card checkout on limits</text>
    </g>

    <g transform="translate(832, 52)">
      <rect width="184" height="82" rx="8" fill="#059669" fill-opacity="0.2" stroke="#34D399"/>
      <text x="12" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">STEP 5</text>
      <text x="12" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#FFFFFF">Team Expansion</text>
      <text x="12" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#A7F3D0">Invites &amp; usage growth</text>
    </g>
  </g>

  <!-- Row 2: SLG Flow (80, 375, 1040, 155) -->
  <g transform="translate(80, 375)">
    <rect width="1040" height="155" rx="12" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="24" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800" fill="#A78BFA" letter-spacing="1">SALES-LED GROWTH (SLG) JOURNEY — HUMAN CONSULTATION GUIDES EVALUATION</text>

    <g transform="translate(24, 52)">
      <rect width="184" height="82" rx="8" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA">STEP 1</text>
      <text x="12" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Demo / Outreach</text>
      <text x="12" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#94A3B8">Lead qualification call</text>
    </g>

    <g transform="translate(226, 52)">
      <rect width="184" height="82" rx="8" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA">STEP 2</text>
      <text x="12" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Discovery &amp; Demo</text>
      <text x="12" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#94A3B8">Tailored solution walkthrough</text>
    </g>

    <g transform="translate(428, 52)">
      <rect width="184" height="82" rx="8" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA">STEP 3</text>
      <text x="12" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Security &amp; Spec</text>
      <text x="12" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#94A3B8">IT, compliance &amp; POC</text>
    </g>

    <g transform="translate(630, 52)">
      <rect width="184" height="82" rx="8" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA">STEP 4</text>
      <text x="12" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Contract &amp; Close</text>
      <text x="12" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#94A3B8">Custom quote &amp; SLA terms</text>
    </g>

    <g transform="translate(832, 52)">
      <rect width="184" height="82" rx="8" fill="#7C3AED" fill-opacity="0.2" stroke="#A78BFA"/>
      <text x="12" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA">STEP 5</text>
      <text x="12" y="48" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#FFFFFF">Guided Rollout</text>
      <text x="12" y="66" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#DDD6FE">Implementation &amp; CSM</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  PLG minimizes upfront purchase friction; SLG de-risks complex multi-stakeholder deals</text>
  </g>
</svg>
`;

// 3. Visual 3: Four PLG Entry & Monetization Models
const svgPlgModels = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#34D399" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399" text-anchor="middle" letter-spacing="1.5">PLG MONETIZATION</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    Four Common Product-Led Growth Entry Models
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    How Product-Led SaaS Companies Let Buyers Experience Value Before Talking to Sales
  </text>

  <!-- 4 Cards (Width: 242, Gap: 24) -->
  <g transform="translate(80, 200)">
    <rect width="242" height="325" rx="10" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <rect x="16" y="20" width="105" height="24" rx="4" fill="#059669" fill-opacity="0.25"/>
    <text x="68" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399" text-anchor="middle">1. FREEMIUM</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="19" font-weight="800" fill="#F8FAFC">Permanent Free Tier</text>
    <text x="16" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#94A3B8">Core utility stays free with</text>
    <text x="16" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#94A3B8">capacity or feature caps.</text>

    <rect x="16" y="142" width="210" height="72" rx="6" fill="#0B192C" stroke="#334155"/>
    <text x="26" y="164" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">Upgrade Trigger:</text>
    <text x="26" y="184" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#E2E8F0">Team invites, admin controls,</text>
    <text x="26" y="200" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#E2E8F0">or workspace limits</text>

    <rect x="16" y="226" width="210" height="76" rx="6" fill="#059669" fill-opacity="0.15" stroke="#34D399"/>
    <text x="26" y="248" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#34D399">WATCHOUT:</text>
    <text x="26" y="268" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#F8FAFC">Monitor support &amp; hosting</text>
    <text x="26" y="284" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#F8FAFC">cost of non-paying accounts</text>
  </g>

  <g transform="translate(346, 200)">
    <rect width="242" height="325" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="110" height="24" rx="4" fill="#0284C7" fill-opacity="0.25"/>
    <text x="71" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8" text-anchor="middle">2. FREE TRIAL</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="19" font-weight="800" fill="#F8FAFC">Time-Boxed Access</text>
    <text x="16" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#94A3B8">Full paid features unlocked</text>
    <text x="16" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#94A3B8">for 7 to 30 days.</text>

    <rect x="16" y="142" width="210" height="72" rx="6" fill="#0B192C" stroke="#334155"/>
    <text x="26" y="164" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8">Upgrade Trigger:</text>
    <text x="26" y="184" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#E2E8F0">Trial expiration after workflow</text>
    <text x="26" y="200" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#E2E8F0">habit has been built</text>

    <rect x="16" y="226" width="210" height="76" rx="6" fill="#0284C7" fill-opacity="0.15" stroke="#38BDF8"/>
    <text x="26" y="248" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#38BDF8">WATCHOUT:</text>
    <text x="26" y="268" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#F8FAFC">Users need fast onboarding to</text>
    <text x="26" y="284" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#F8FAFC">reach value before expiry</text>
  </g>

  <g transform="translate(612, 200)">
    <rect width="242" height="325" rx="10" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <rect x="16" y="20" width="120" height="24" rx="4" fill="#7C3AED" fill-opacity="0.25"/>
    <text x="76" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA" text-anchor="middle">3. USAGE-BASED</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="19" font-weight="800" fill="#F8FAFC">Pay-As-You-Grow</text>
    <text x="16" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#94A3B8">Low-friction credits or free</text>
    <text x="16" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#94A3B8">quota expanding with usage.</text>

    <rect x="16" y="142" width="210" height="72" rx="6" fill="#0B192C" stroke="#334155"/>
    <text x="26" y="164" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA">Upgrade Trigger:</text>
    <text x="26" y="184" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#E2E8F0">API volume, AI tokens,</text>
    <text x="26" y="200" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#E2E8F0">storage, or automated events</text>

    <rect x="16" y="226" width="210" height="76" rx="6" fill="#7C3AED" fill-opacity="0.15" stroke="#A78BFA"/>
    <text x="26" y="248" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#A78BFA">WATCHOUT:</text>
    <text x="26" y="268" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#F8FAFC">Keep metering transparent so</text>
    <text x="26" y="284" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#F8FAFC">bills remain predictable</text>
  </g>

  <g transform="translate(878, 200)">
    <rect width="242" height="325" rx="10" fill="url(#cardGrad)" stroke="#F59E0B" stroke-width="1.5"/>
    <rect x="16" y="20" width="125" height="24" rx="4" fill="#D97706" fill-opacity="0.25"/>
    <text x="78" y="37" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#FBBF24" text-anchor="middle">4. SELF-SERVICE</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="19" font-weight="800" fill="#F8FAFC">Direct Checkout</text>
    <text x="16" y="102" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#94A3B8">Clear plan tiers, billing portal</text>
    <text x="16" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#94A3B8">and instant provisioning.</text>

    <rect x="16" y="142" width="210" height="72" rx="6" fill="#0B192C" stroke="#334155"/>
    <text x="26" y="164" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#FBBF24">Upgrade Trigger:</text>
    <text x="26" y="184" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#E2E8F0">Immediate feature need or</text>
    <text x="26" y="200" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#E2E8F0">seat expansion in-app</text>

    <rect x="16" y="226" width="210" height="76" rx="6" fill="#D97706" fill-opacity="0.15" stroke="#F59E0B"/>
    <text x="26" y="248" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="700" fill="#FBBF24">WATCHOUT:</text>
    <text x="26" y="268" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#F8FAFC">Ensure pricing tiers do not</text>
    <text x="26" y="284" font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#F8FAFC">confuse self-serve buyers</text>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Many successful SaaS companies combine free entry with usage expansion and paid tiers</text>
  </g>
</svg>
`;

// 4. Visual 4: Go-To-Market Fit Across ACV & Product Complexity
const svgAcvSpectrum = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">HYBRID &amp; ACV FIT</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    Matching GTM Strategy to ACV &amp; Deal Complexity
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Why Contract Size, Sales Payroll Costs, and Buying Friction Dictate Pure PLG, Hybrid, or SLG
  </text>

  <!-- 3 Horizontal Tier Bands (80..1120 = 1040; 195, 310, 425; height 100 each) -->
  <!-- Band 1: Pure PLG -->
  <g transform="translate(80, 195)">
    <rect width="1040" height="102" rx="10" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <rect x="20" y="20" width="210" height="62" rx="8" fill="#059669" fill-opacity="0.2" stroke="#34D399"/>
    <text x="125" y="46" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800" fill="#34D399" text-anchor="middle">PURE PLG MOTION</text>
    <text x="125" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF" text-anchor="middle">Low ACV (&lt;$2,000 / yr)</text>

    <text x="255" y="40" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#F8FAFC">Self-Serve Onboarding, Automated Lifecycle Emails &amp; Credit Card Checkout</text>
    <text x="255" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#CBD5E1">Unit Economics: High human sales salaries cannot be recovered at $20–$100/mo price points.</text>
    <text x="255" y="84" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#34D399">Focus: Viral collaboration loops, low-friction signups, and fast self-serve upgrades</text>
  </g>

  <!-- Band 2: Hybrid Product-Led Sales -->
  <g transform="translate(80, 312)">
    <rect width="1040" height="102" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="2"/>
    <rect x="20" y="20" width="210" height="62" rx="8" fill="#0284C7" fill-opacity="0.2" stroke="#38BDF8"/>
    <text x="125" y="46" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800" fill="#38BDF8" text-anchor="middle">HYBRID (PLS) MOTION</text>
    <text x="125" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF" text-anchor="middle">Mid ACV ($2K – $15K / yr)</text>

    <text x="255" y="40" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#F8FAFC">Product Qualified Leads (PQLs) Trigger Targeted Sales-Assist Outreach</text>
    <text x="255" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#CBD5E1">Unit Economics: Users adopt bottom-up; sales closes multi-seat rollouts and annual enterprise plans.</text>
    <text x="255" y="84" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8">Focus: Usage telemetry alerts (e.g. 5+ invited seats, SSO/SOC2 requests, usage caps)</text>
  </g>

  <!-- Band 3: Enterprise SLG -->
  <g transform="translate(80, 429)">
    <rect width="1040" height="102" rx="10" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <rect x="20" y="20" width="210" height="62" rx="8" fill="#7C3AED" fill-opacity="0.2" stroke="#A78BFA"/>
    <text x="125" y="46" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800" fill="#A78BFA" text-anchor="middle">ENTERPRISE SLG MOTION</text>
    <text x="125" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#FFFFFF" text-anchor="middle">High ACV ($15K – $100K+)</text>

    <text x="255" y="40" font-family="system-ui, -apple-system, sans-serif" font-size="15" font-weight="700" fill="#F8FAFC">Account Executives, Solutions Engineers, Security Audits &amp; Multi-Year Contracts</text>
    <text x="255" y="64" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#CBD5E1">Unit Economics: Large ACVs justify long evaluation cycles, custom integrations, and dedicated onboarding.</text>
    <text x="255" y="84" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#A78BFA">Focus: Executive alignment, procurement readiness, SLAs, and account expansion</text>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  ACV ranges are illustrative planning guidelines; evaluate customer acquisition cost alongside LTV</text>
  </g>
</svg>
`;

// 5. Visual 5: PLG vs SLG Core Metrics Dashboard
const svgMetrics = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="230" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="115" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">METRICS FRAMEWORK</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    What Teams Measure: PLG vs. SLG KPIs
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Track Usage Signals and Self-Serve Funnel Speed vs. Pipeline Velocity and Deal Conversion
  </text>

  <!-- 2 Side-by-Side Metric Cards (80, 615; width 505, height 335) -->
  <!-- Col 1: PLG Metrics -->
  <g transform="translate(80, 195)">
    <rect width="505" height="335" rx="12" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800" fill="#34D399" letter-spacing="1">PRODUCT-LED GROWTH (PLG) TELEMETRY</text>

    <g transform="translate(24, 58)">
      <rect width="457" height="44" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="27" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#F8FAFC">Time-to-Value (TTV) — <tspan font-weight="500" fill="#94A3B8">Minutes until user reaches core outcome</tspan></text>

      <rect y="54" width="457" height="44" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="81" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#F8FAFC">Activation Rate — <tspan font-weight="500" fill="#94A3B8">% of signups completing key setup milestones</tspan></text>

      <rect y="108" width="457" height="44" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="135" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#F8FAFC">Product Qualified Leads — <tspan font-weight="500" fill="#94A3B8">Accounts hitting upgrade usage limits</tspan></text>

      <rect y="162" width="457" height="44" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="189" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#F8FAFC">Trial-to-Paid Conversion — <tspan font-weight="500" fill="#94A3B8">Self-serve upgrades without sales touch</tspan></text>

      <rect y="216" width="457" height="42" rx="6" fill="#059669" fill-opacity="0.15" stroke="#34D399"/>
      <text x="14" y="242" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399">Core Objective: Maximize low-friction adoption &amp; organic NRR</text>
    </g>
  </g>

  <!-- Col 2: SLG Metrics -->
  <g transform="translate(615, 195)">
    <rect width="505" height="335" rx="12" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="800" fill="#A78BFA" letter-spacing="1">SALES-LED GROWTH (SLG) TELEMETRY</text>

    <g transform="translate(24, 58)">
      <rect width="457" height="44" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="27" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#F8FAFC">Qualified Pipeline Coverage — <tspan font-weight="500" fill="#94A3B8">Total open SQL value vs quota target</tspan></text>

      <rect y="54" width="457" height="44" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="81" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#F8FAFC">Sales Cycle Length — <tspan font-weight="500" fill="#94A3B8">Average days from first call to signed contract</tspan></text>

      <rect y="108" width="457" height="44" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="135" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#F8FAFC">Demo-to-Close Win Rate — <tspan font-weight="500" fill="#94A3B8">% of qualified opportunities won</tspan></text>

      <rect y="162" width="457" height="44" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="189" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#F8FAFC">Average Contract Value (ACV) — <tspan font-weight="500" fill="#94A3B8">Annual commitment per closed deal</tspan></text>

      <rect y="216" width="457" height="42" rx="6" fill="#7C3AED" fill-opacity="0.15" stroke="#A78BFA"/>
      <text x="14" y="242" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA">Core Objective: Maximize deal predictability, ACV &amp; multi-year expansion</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Pair both dashboards with CAC payback period and LTV:CAC to protect unit economics</text>
  </g>
</svg>
`;

const images = [
  { name: 'product-led-growth-vs-sales-led-growth.webp', svg: svgFeatured },
  { name: 'plg-vs-slg-funnel-comparison.webp', svg: svgJourney },
  { name: 'plg-monetization-models.webp', svg: svgPlgModels },
  { name: 'plg-slg-hybrid-acv-spectrum.webp', svg: svgAcvSpectrum },
  { name: 'gtm-metrics-dashboard-plg-vs-slg.webp', svg: svgMetrics },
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
