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
    <marker id="arrowSky" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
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

// 1. Featured Image: SaaS API Design Best Practices
const svgFeatured = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="250" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="125" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">API ARCHITECTURE &amp; SECURITY</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="36" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    SaaS API Design Best Practices
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Production Blueprint: Authentication, Rate Limits, Versioning &amp; Multi-Tenant Security
  </text>

  <!-- 3 Pillar Cards (80, 435, 790, width: 330 each) -->
  <!-- Card 1: Auth & Tenant Security -->
  <g transform="translate(80, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" letter-spacing="1">1. AUTH &amp; TENANT ISOLATION</text>
    <text x="24" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="800" fill="#F8FAFC">Secure Contract</text>
    <text x="24" y="104" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#38BDF8">Strict Server-Side Validation</text>

    <g transform="translate(24, 126)">
      <rect width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Bearer tokens &amp; OAuth 2.0</text>

      <rect y="44" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="67" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Verified organization_id scoping</text>

      <rect y="88" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="111" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Object-level RBAC checks</text>

      <rect y="132" width="282" height="52" rx="6" fill="#0284C7" fill-opacity="0.15" stroke="#0284C7"/>
      <text x="12" y="153" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8">CORE PRINCIPLE:</text>
      <text x="12" y="171" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Zero cross-tenant data leaks</text>
    </g>
  </g>

  <!-- Card 2: Rate Limits & Quotas -->
  <g transform="translate(435, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399" letter-spacing="1">2. RATE LIMITS &amp; QUOTAS</text>
    <text x="24" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="800" fill="#F8FAFC">Resource Guard</text>
    <text x="24" y="104" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#34D399">Abuse &amp; Cost Control</text>

    <g transform="translate(24, 126)">
      <rect width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Sliding window rate algorithms</text>

      <rect y="44" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="67" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Standard RFC 429 Retry-After</text>

      <rect y="88" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="111" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Plan-based usage quotas</text>

      <rect y="132" width="282" height="52" rx="6" fill="#059669" fill-opacity="0.15" stroke="#34D399"/>
      <text x="12" y="153" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">CORE PRINCIPLE:</text>
      <text x="12" y="171" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Predictable capacity &amp; cloud cost</text>
    </g>
  </g>

  <!-- Card 3: Versioning & Reliability -->
  <g transform="translate(790, 190)">
    <rect width="330" height="340" rx="12" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="24" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA" letter-spacing="1">3. VERSIONING &amp; RELIABILITY</text>
    <text x="24" y="78" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="800" fill="#F8FAFC">Safe Evolution</text>
    <text x="24" y="104" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#A78BFA">Zero Broken Integrations</text>

    <g transform="translate(24, 126)">
      <rect width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="23" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ URL versioning (/api/v1/)</text>

      <rect y="44" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="67" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ Idempotency-Key for mutations</text>

      <rect y="88" width="282" height="36" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="111" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="500" fill="#E2E8F0">✓ 202 Accepted async job workers</text>

      <rect y="132" width="282" height="52" rx="6" fill="#7C3AED" fill-opacity="0.15" stroke="#A78BFA"/>
      <text x="12" y="153" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA">CORE PRINCIPLE:</text>
      <text x="12" y="171" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Predictable contract for developers</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Build secure, reliable, and backward-compatible APIs from day one</text>
  </g>
</svg>
`;

// 2. Visual 2: Authentication vs Authorization
const svgAuth = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="260" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="130" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">SECURITY ARCHITECTURE</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    API Authentication vs. Authorization in SaaS
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Distinguishing "Who You Are" (Identity) from "What You Can Access" (Permissions &amp; Tenants)
  </text>

  <!-- 3 Flow Stage Cards: 80, 435, 790 (width 330 each) -->
  <!-- Stage 1: Authentication -->
  <g transform="translate(80, 200)">
    <rect width="330" height="320" rx="12" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="20" y="20" width="32" height="32" rx="6" fill="#0284C7"/>
    <text x="36" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">1</text>
    <text x="64" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8" letter-spacing="1">STAGE 1: AUTHENTICATION</text>
    <text x="64" y="52" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="800" fill="#F8FAFC">Who are you?</text>

    <g transform="translate(20, 75)">
      <rect width="290" height="50" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Incoming Request Token</text>
      <text x="14" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">Authorization: Bearer &lt;jwt&gt; | API Key</text>

      <rect y="60" width="290" height="50" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="82" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Cryptographic Signature</text>
      <text x="14" y="98" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">Validate signature, expiration &amp; issuer</text>

      <rect y="120" width="290" height="50" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="142" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Extract Principal Identity</text>
      <text x="14" y="158" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">user_id: "usr_991" (Valid Session)</text>

      <rect y="180" width="290" height="44" rx="6" fill="#0284C7" fill-opacity="0.15" stroke="#0284C7"/>
      <text x="14" y="200" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8">FAILURE RESULT:</text>
      <text x="14" y="215" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#F87171">HTTP 401 Unauthorized</text>
    </g>
  </g>

  <!-- Stage 2: Context Resolution -->
  <g transform="translate(435, 200)">
    <rect width="330" height="320" rx="12" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <rect x="20" y="20" width="32" height="32" rx="6" fill="#059669"/>
    <text x="36" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">2</text>
    <text x="64" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399" letter-spacing="1">STAGE 2: TENANT CONTEXT</text>
    <text x="64" y="52" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="800" fill="#F8FAFC">Which account?</text>

    <g transform="translate(20, 75)">
      <rect width="290" height="50" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Trusted Server Context</text>
      <text x="14" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">Resolved from DB / secure claims</text>

      <rect y="60" width="290" height="50" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="82" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Active Organization Scope</text>
      <text x="14" y="98" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">organization_id: "org_acme_corp"</text>

      <rect y="120" width="290" height="50" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="142" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Role &amp; Feature Entitlements</text>
      <text x="14" y="158" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">role: "member" • plan: "pro"</text>

      <rect y="180" width="290" height="44" rx="6" fill="#059669" fill-opacity="0.15" stroke="#34D399"/>
      <text x="14" y="200" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">SECURITY RULE:</text>
      <text x="14" y="215" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#34D399">Never trust client-supplied tenantId</text>
    </g>
  </g>

  <!-- Stage 3: Authorization -->
  <g transform="translate(790, 200)">
    <rect width="330" height="320" rx="12" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <rect x="20" y="20" width="32" height="32" rx="6" fill="#7C3AED"/>
    <text x="36" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">3</text>
    <text x="64" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA" letter-spacing="1">STAGE 3: AUTHORIZATION</text>
    <text x="64" y="52" font-family="system-ui, -apple-system, sans-serif" font-size="17" font-weight="800" fill="#F8FAFC">What can you do?</text>

    <g transform="translate(20, 75)">
      <rect width="290" height="50" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Object Ownership Check</text>
      <text x="14" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">WHERE id = :id AND org_id = :org_id</text>

      <rect y="60" width="290" height="50" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="82" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Action Permission Check</text>
      <text x="14" y="98" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">can(user, "delete:invoice") → False</text>

      <rect y="120" width="290" height="50" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="142" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">Field Masking &amp; Protection</text>
      <text x="14" y="158" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">Prevent editing protected role fields</text>

      <rect y="180" width="290" height="44" rx="6" fill="#7C3AED" fill-opacity="0.15" stroke="#A78BFA"/>
      <text x="14" y="200" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA">FAILURE RESULT:</text>
      <text x="14" y="215" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#F87171">HTTP 403 Forbidden</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Authentication verifies who you are; Authorization enforces what data you are allowed to see</text>
  </g>
</svg>
`;

// 3. Visual 3: Rate Limiting Architecture
const svgRateLimit = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="250" height="30" rx="15" fill="#1E293B" stroke="#34D399" stroke-width="1.5"/>
    <text x="125" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399" text-anchor="middle" letter-spacing="1.5">RATE LIMITING ENGINE</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    SaaS API Multi-Tier Rate Limiting Architecture
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    Protecting Backend Services with Tiered Throttling, Redis Counters, and Standard RFC 429 Headers
  </text>

  <!-- Architecture Flow -->
  <!-- Col 1: Incoming Traffic Tiers (80, 200, 310, 320) -->
  <g transform="translate(80, 200)">
    <rect width="310" height="320" rx="12" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <text x="20" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" letter-spacing="1">1. INCOMING TRAFFIC TIERS</text>
    <text x="20" y="56" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#F8FAFC">Client Request Sources</text>

    <g transform="translate(20, 75)">
      <rect width="270" height="48" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#F8FAFC">Anonymous / Public</text>
      <text x="12" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">IP Throttling: 30 req / min</text>

      <rect y="58" width="270" height="48" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="80" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8">Standard App Users</text>
      <text x="12" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">Session Cookie: 120 req / min</text>

      <rect y="116" width="270" height="48" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="138" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399">Pro API Developers</text>
      <text x="12" y="154" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">API Key Header: 600 req / min</text>

      <rect y="174" width="270" height="48" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="196" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA">Enterprise Tenants</text>
      <text x="12" y="212" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">High-Burst Quota: 3,000 req / min</text>
    </g>
  </g>

  <!-- Col 2: Rate Limit Decision Engine (425, 200, 350, 320) -->
  <g transform="translate(425, 200)">
    <rect width="350" height="320" rx="12" fill="url(#cardGrad)" stroke="#34D399" stroke-width="2"/>
    <text x="24" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399" letter-spacing="1">2. RATE LIMITER / GATEWAY</text>
    <text x="24" y="56" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#F8FAFC">Redis Sliding Window Check</text>

    <g transform="translate(20, 75)">
      <rect width="310" height="65" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8">Sliding Window Counter</text>
      <text x="14" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">ZADD key timestamp timestamp</text>
      <text x="14" y="56" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#94A3B8">ZREMRANGEBYSCORE key 0 (now - 60s)</text>

      <rect y="75" width="310" height="60" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="14" y="98" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#34D399">Evaluate Bucket State</text>
      <text x="14" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Current count &lt;= Tier Limit ?</text>

      <g transform="translate(0, 148)">
        <rect width="150" height="70" rx="6" fill="#059669" fill-opacity="0.15" stroke="#34D399"/>
        <text x="12" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">UNDER LIMIT</text>
        <text x="12" y="44" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#F8FAFC">Allow &amp; Forward</text>
        <text x="12" y="58" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#94A3B8">Attach Limit headers</text>

        <rect x="160" width="150" height="70" rx="6" fill="#DC2626" fill-opacity="0.15" stroke="#F87171"/>
        <text x="172" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#F87171">OVER LIMIT</text>
        <text x="172" y="44" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#F8FAFC">Block at Edge</text>
        <text x="172" y="58" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#94A3B8">Emit HTTP 429</text>
      </g>
    </g>
  </g>

  <!-- Col 3: Downstream Impact (810, 200, 310, 320) -->
  <g transform="translate(810, 200)">
    <rect width="310" height="320" rx="12" fill="url(#cardGrad)" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="20" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA" letter-spacing="1">3. ENFORCEMENT &amp; RESPONSE</text>
    <text x="20" y="56" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#F8FAFC">Downstream Protection</text>

    <g transform="translate(20, 75)">
      <rect width="270" height="68" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">ALLOWED (HTTP 200/201)</text>
      <text x="12" y="44" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">RateLimit-Limit: 120</text>
      <text x="12" y="58" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">RateLimit-Remaining: 114</text>

      <rect y="78" width="270" height="74" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="12" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#F87171">THROTTLED (HTTP 429)</text>
      <text x="12" y="44" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#E2E8F0">Retry-After: 30</text>
      <text x="12" y="60" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#94A3B8">code: "RATE_LIMIT_EXCEEDED"</text>

      <rect y="162" width="270" height="60" rx="6" fill="#7C3AED" fill-opacity="0.15" stroke="#A78BFA"/>
      <text x="12" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#A78BFA">BACKEND PROTECTION:</text>
      <text x="12" y="44" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">Zero CPU/DB load from throttled calls</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Rate limiting protects backend databases from resource exhaustion and spike billing</text>
  </g>
</svg>
`;

// 4. Visual 4: REST API Versioning v1 vs v2
const svgVersioning = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="250" height="30" rx="15" fill="#1E293B" stroke="#A78BFA" stroke-width="1.5"/>
    <text x="125" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#A78BFA" text-anchor="middle" letter-spacing="1.5">EVOLUTION &amp; STABILITY</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    SaaS REST API Versioning Strategy: v1 vs. v2
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    How to Ship Major Architectural Upgrades Without Breaking Existing Partner Integrations
  </text>

  <!-- 2 Side-by-Side Version Cards (Width: 505 each, Gap: 30) -->
  <!-- Col 1: Version 1 (Maintained / Deprecation Window) -->
  <g transform="translate(80, 195)">
    <rect width="505" height="330" rx="12" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="24" y="20" width="130" height="26" rx="6" fill="#0284C7" fill-opacity="0.2"/>
    <text x="89" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8" text-anchor="middle">API VERSION 1 (v1)</text>

    <text x="24" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">GET /api/v1/users/123</text>
    <text x="24" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#94A3B8">Existing Integrations &amp; Legacy Mobile Apps</text>

    <g transform="translate(24, 115)">
      <rect width="457" height="95" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="16" y="24" font-family="monospace" font-size="12" fill="#94A3B8">// Response Payload (v1 Contract)</text>
      <text x="16" y="44" font-family="monospace" font-size="12" fill="#E2E8F0">{"user": {</text>
      <text x="32" y="64" font-family="monospace" font-size="12" fill="#38BDF8">  "firstName": "Elena", "lastName": "Rostova",</text>
      <text x="32" y="82" font-family="monospace" font-size="12" fill="#94A3B8">  "email": "elena@saas.com" }}</text>

      <rect y="110" width="457" height="70" rx="6" fill="#0284C7" fill-opacity="0.12" stroke="#0284C7"/>
      <text x="16" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#38BDF8">LIFECYCLE STATUS: DEPRECATION WINDOW</text>
      <text x="16" y="150" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">• Sunset header announced: Sunset: Wed, 11 Nov 2027 00:00:00 GMT</text>
      <text x="16" y="166" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• Maintained with security fixes; zero breaking changes committed</text>
    </g>
  </g>

  <!-- Col 2: Version 2 (Modern Contract) -->
  <g transform="translate(615, 195)">
    <rect width="505" height="330" rx="12" fill="url(#cardGrad)" stroke="#34D399" stroke-width="2"/>
    <rect x="24" y="20" width="130" height="26" rx="6" fill="#059669" fill-opacity="0.2"/>
    <text x="89" y="38" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399" text-anchor="middle">API VERSION 2 (v2)</text>

    <text x="24" y="74" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC">GET /api/v2/users/123</text>
    <text x="24" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600" fill="#34D399">Modern API Spec &amp; Schema Enhancements</text>

    <g transform="translate(24, 115)">
      <rect width="457" height="95" rx="6" fill="#0B192C" stroke="#334155"/>
      <text x="16" y="24" font-family="monospace" font-size="12" fill="#94A3B8">// Response Payload (v2 Contract)</text>
      <text x="16" y="44" font-family="monospace" font-size="12" fill="#E2E8F0">{"user": {</text>
      <text x="32" y="64" font-family="monospace" font-size="12" fill="#34D399">  "fullName": "Elena Rostova",</text>
      <text x="32" y="82" font-family="monospace" font-size="12" fill="#E2E8F0">  "email": "elena@saas.com", "mfaEnabled": true }}</text>

      <rect y="110" width="457" height="70" rx="6" fill="#059669" fill-opacity="0.12" stroke="#34D399"/>
      <text x="16" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="700" fill="#34D399">ACTIVE PRODUCTION TARGET</text>
      <text x="16" y="150" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#F8FAFC">• Comprehensive OpenAPI 3.1 documentation and SDK generation</text>
      <text x="16" y="166" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="500" fill="#94A3B8">• Cleaner resource models, ISO 8601 timestamps, unified errors</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Keep existing versions functional during deprecation periods to protect enterprise trust</text>
  </g>
</svg>
`;

// 5. Visual 5: SaaS API Security Checklist
const svgChecklist = `
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  ${defs}
  <rect width="100%" height="100%" fill="url(#bgGrad)"/>
  <rect width="100%" height="100%" fill="url(#grid)"/>

  <!-- Top Badge -->
  <g transform="translate(80, 48)">
    <rect width="260" height="30" rx="15" fill="#1E293B" stroke="#0284C7" stroke-width="1.5"/>
    <text x="130" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="#38BDF8" text-anchor="middle" letter-spacing="1.5">PRODUCTION GATEWAY</text>
  </g>

  <!-- Main Headline -->
  <text x="80" y="122" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="800" fill="#F8FAFC" letter-spacing="-0.5">
    SaaS API Production Security Checklist
  </text>
  <text x="80" y="156" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="500" fill="#94A3B8">
    5 Critical Verification Pillars Before Launching Public Endpoints
  </text>

  <!-- 5 Horizontal / Vertical Cards: Width: 192 each, Gap: 20 (total 1040) -->
  <!-- Pillar 1: Tenant Isolation -->
  <g transform="translate(80, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#0284C7"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">1</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Tenant Isolation</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8">Zero Data Leaks</text>

    <g transform="translate(14, 115)">
      <rect width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="18" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Server Context</text>
      <text x="10" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Never trust client ID</text>

      <rect y="50" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Object Ownership</text>
      <text x="10" y="82" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Verify tenant per row</text>

      <rect y="100" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Cross-Tenant Test</text>
      <text x="10" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Automated test matrix</text>
    </g>
  </g>

  <!-- Pillar 2: Request Validation -->
  <g transform="translate(292, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#0284C7"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">2</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Input Validation</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8">Strict Schemas</text>

    <g transform="translate(14, 115)">
      <rect width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="18" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Allowlisted Fields</text>
      <text x="10" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Drop unknown keys</text>

      <rect y="50" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Payload Caps</text>
      <text x="10" y="82" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Max request body size</text>

      <rect y="100" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Schema Guard</text>
      <text x="10" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Zod / Typebox check</text>
    </g>
  </g>

  <!-- Pillar 3: Rate Limiting -->
  <g transform="translate(504, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#0284C7"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">3</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Rate Limiting</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8">Traffic Control</text>

    <g transform="translate(14, 115)">
      <rect width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="18" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Tiered Thresholds</text>
      <text x="10" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Free vs Pro vs Enterp.</text>

      <rect y="50" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Standard 429</text>
      <text x="10" y="82" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Retry-After headers</text>

      <rect y="100" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Sliding Window</text>
      <text x="10" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Prevents burst spikes</text>
    </g>
  </g>

  <!-- Pillar 4: Idempotency -->
  <g transform="translate(716, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#0284C7"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">4</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Safe Mutations</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#38BDF8">Idempotency Keys</text>

    <g transform="translate(14, 115)">
      <rect width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="18" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Idempotency-Key</text>
      <text x="10" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Unique request tokens</text>

      <rect y="50" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Duplicate Guard</text>
      <text x="10" y="82" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Zero double charges</text>

      <rect y="100" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Cached Result</text>
      <text x="10" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Replay saved payload</text>
    </g>
  </g>

  <!-- Pillar 5: Error Sanitation -->
  <g transform="translate(928, 200)">
    <rect width="192" height="320" rx="10" fill="url(#cardGrad)" stroke="#34D399" stroke-width="1.5"/>
    <rect x="16" y="20" width="32" height="32" rx="6" fill="#059669"/>
    <text x="32" y="42" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF" text-anchor="middle">5</text>
    <text x="16" y="76" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC">Error Sanitation</text>
    <text x="16" y="96" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#34D399">Zero Leakage</text>

    <g transform="translate(14, 115)">
      <rect width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="18" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">No Stack Traces</text>
      <text x="10" y="32" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Mask internal SQL</text>

      <rect y="50" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="68" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Standard RFC Format</text>
      <text x="10" y="82" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">code, message, details</text>

      <rect y="100" width="164" height="42" rx="4" fill="#0B192C"/>
      <text x="10" y="118" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#E2E8F0">Request ID Tag</text>
      <text x="10" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="10" font-weight="500" fill="#64748B">Traceable telemetry</text>
    </g>
  </g>

  <!-- Bottom Brand Footer -->
  <g transform="translate(80, 565)">
    <text x="0" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#F8FAFC" letter-spacing="0.5">SaaS Launch Lab</text>
    <text x="140" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B">•  Enforce production security controls before sharing API endpoints with external developers</text>
  </g>
</svg>
`;

const images = [
  { name: 'saas-api-design-best-practices.webp', svg: svgFeatured },
  { name: 'api-authentication-vs-authorization.webp', svg: svgAuth },
  { name: 'saas-api-rate-limiting.webp', svg: svgRateLimit },
  { name: 'rest-api-versioning-v1-v2.webp', svg: svgVersioning },
  { name: 'saas-api-security-checklist.webp', svg: svgChecklist },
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
