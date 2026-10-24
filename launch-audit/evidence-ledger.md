# Evidence Ledger — groupejnn.com (marketing site)

RC SHA: `8e5997eaac57704b516563e9d69547b5dce319c9` · Environment: local production server
(`next start`, port 3100), reproducing the Vercel static build · Date: 2026-10-24.

Statuses: PASS · FAIL · PARTIAL · BLOCKED · NOT TESTED · N/A. BLOCKED/NOT TESTED never become PASS.

| ID | Test | Command / method | Result | Status |
|----|------|------------------|--------|--------|
| B-1 | Deterministic production build | `npm run build` at RC | exit 0; 176 static/SSG pages; all routes `○`/`●` | PASS |
| B-2 | Type safety | `npm run typecheck` (`tsc --noEmit`, strict) | exit 0, 0 errors | PASS |
| D-1 | Dependency vulnerability audit | `npm audit` | **0 vulnerabilities** (was 4: 1 critical, 3 high) | PASS |
| D-2 | Patched runtime guard | `engines.node >=22.23.4` added | present in package.json | PASS |
| R-1 | Full route crawl | curl all 166 sitemap URLs (en+fr, 12 top-level, 41 platform, 30 article slugs ×2) | 166/166 → 200 | PASS |
| R-2 | Special files | curl feed.xml, sitemap.xml, robots.txt, manifest.webmanifest, icon.svg, apple-icon.png, en+fr opengraph-image | 8/8 → 200 | PASS |
| R-3 | Negative: unknown slugs | `/en/platforms/<x>`, `/en/news/<x>`, `/en/zzz` | 404 (branded not-found) | PASS |
| R-4 | Negative: bad locale | `/de` | 307 redirect (proxy) | PASS |
| S-1 | Security headers (live) | `curl -D -` on `/en` | CSP, HSTS preload, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy all present; no `x-powered-by` | PASS |
| S-2 | Client source maps | `find .next/static -name '*.map'` | none shipped | PASS |
| S-3 | Secret scan (src + NEXT_PUBLIC_*) | agent sweep (sk_live/pk_/AKIA/ghp_/AIza/PEM/JWT) | 0 secrets; only `.env.example` tracked; ESP keys confined to GitHub Actions | PASS |
| A-1 | Accessibility (axe WCAG 2.2 AA) | `npm run test:e2e` axe pass, 6 key pages (en+fr) | 0 violations | PASS |
| A-2 | Functional e2e sweep | `npm run test:e2e` | ALL CHECKS PASSED (routes, filters, forms, external-link rel, mobile menu, headers, 404) | PASS |
| F-1 | Contact form | agent trace + e2e | Zod + honeypot + 2s timing check; POST to endpoint with mailto fallback when unset | PASS |
| F-2 | Newsletter form | agent trace | POST to endpoint with mailto fallback when unset | PASS |
| T-1 | Truth audit (stub hunt) | agent sweep of claims vs code | no fake dashboards, no dead buttons, no forms posting nowhere, no stubbed-as-real features | PASS |
| T-2 | Impact-metric gate | code read `impact.ts:17` + `impact/page.tsx:37` | `verified===true` filter enforced; nothing unverified renders | PASS |
| P-1 | Perf sample (static) | `curl -w` TTFB on /en, /platforms, article | TTFB 4–6 ms local; HTML 110–218 KB; chunks 1.1 MB total | PASS (CDN-served in prod) |
| SEO-1 | On-page SEO audit | `npm run seo` | 166 pages, avg 97/100 | PASS |
| LGL-1 | Legal page content | agent read `translations` + `legal-page.tsx` | **live "Placeholder content — to be replaced with reviewed legal text" banner** on privacy/cookies/terms/accessibility | FAIL (needs human: legal) |
| CFG-1 | Production env vars | `.env.example` + agent trace | CONTACT/NEWSLETTER endpoints, GOATCOUNTER, META_PIXEL/GA unset → graceful fallbacks | BLOCKED (owner config) |
| DR-1 | Deploy + rollback drill | — | Vercel instant-rollback mechanism exists; not exercised by auditor (no Vercel access) | NOT TESTED (owner) |

## Out of scope for this repo (separate product platforms)

Payments, mobile-money, database, auth/authz, multi-tenant storage, AI agents, webhooks,
financial ledgers and fraud controls do not exist in this repository. They live in the
KODA / CONSTRUX / MarketWar OS repos. Their verdict from here is **NO-GO (UNTESTED)** —
this prompt must be run per-platform against each, with sandbox keys and a safe staging env.
