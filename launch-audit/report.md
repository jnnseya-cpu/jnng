# Launch Audit — groupejnn.com (public marketing/portfolio site)

**RC SHA:** `8e5997eaac57704b516563e9d69547b5dce319c9` · **Date:** 2026-10-24 ·
**Environment:** local production build (`next start`), mirroring the Vercel static deploy ·
**Cycles run:** 1 attack pass + 1 fix pass (dependency hardening + file cleanup), re-verified.

## 1. Executive verdict

**CONDITIONAL GO** for this site, conditioned on two human actions (reviewed legal text;
production env config). No open P0/P1. The engineering artefact is clean, secure,
type-safe, accessible and build-deterministic, with evidence (see `evidence-ledger.md`).

This verdict covers **only** the static marketing site. The product platforms with real
backends (KODA, CONSTRUX, MarketWar OS) are **not in this repository**; their honest
verdict is **NO-GO (UNTESTED)** until this prompt is run against each with sandbox access.

## 2. Immediate launch blockers

| ID | Sev | Area | Blocker | Required correction | Status |
|----|-----|------|---------|---------------------|--------|
| LGL-1 | P2 | Compliance | Placeholder legal text live on privacy/cookies/terms/accessibility while the contact form collects personal data | Replace with lawyer-reviewed copy; remove the `reviewNote` banner | Needs human (legal) |
| CFG-1 | P3 | Config | Form endpoints unset (mailto fallback active, not a failure) | Set `NEXT_PUBLIC_CONTACT_ENDPOINT` / `_NEWSLETTER_ENDPOINT` in Vercel | Owner config |

## 3. Gate results

| Gate | Status | Note |
|------|--------|------|
| Build integrity | PASS | Deterministic, traceable to RC; e2e suite real and green |
| Truth & fitness for purpose | PASS | No stubbed-as-real claims; novice journeys reach value |
| Critical functionality | PASS | 166/166 routes 200; forms wired w/ fallback; no false success |
| Security | PASS | 0 P0/P1; strict CSP/HSTS; 0 secrets; no auth surface to bypass |
| Data integrity | N/A | No database in this repo |
| Financial integrity | N/A | No payments in this repo |
| Performance | PASS | Static/CDN; sub-10 ms TTFB local; Core Web Vitals headroom |
| Reliability | PARTIAL | Static site has no runtime deps to cascade; Vercel rollback owner-verified |
| Observability | PARTIAL | @vercel/analytics + optional GoatCounter; no error-monitoring wired (low need for static) |
| Privacy & compliance | FAIL | Placeholder legal text (LGL-1) |
| Operational readiness | PARTIAL | Vercel deploy on merge; rollback not auditor-tested |

## 4. Truth audit summary
Every public claim traced to real code or real external platform links. No fake dashboards,
dead buttons, forms posting nowhere, or features that skip their backend. Impact metrics
gated on `verified:true` (nothing unverified renders). Monogram logos and founder-portrait
fallback are documented intentional placeholders. `/news` announcements self-flag as an
editorial calendar in preparation (owner to confirm before heavy promotion).

## 5. Novice-user findings
Journeys (discover a platform → understand it → contact / visit the live product) work on a
360 px viewport; nav, language switch, directory filter/search and forms all operate, with
plain-language validation and graceful fallbacks. No abandonment traps found.

## 8. Security findings
No injection/XSS/secret-exposure/open-storage findings (static site, no server input
surface, no auth). Dependency CVEs remediated to zero. Headers hardened. No client source maps.

## 15. Fixes implemented this audit
- `next` 16.3.2→16.4.3, `zod` 4.4.3→4.6.7, `sharp`→0.35.5, `source-map-js` pinned `^1.2.2`
  (overrides); `engines.node >=22.23.4`. `npm audit` 4→0. Targeted installs, not `audit fix`.
- Removed orphaned `external-link.tsx`, duplicate `public/icon.svg`, stale `preview/index.html`;
  README points to `globals.css` as the one design source of truth.

## 17. Human Action List
1. **Legal sign-off (LGL-1)** — supply reviewed privacy/cookies/terms/accessibility copy.
   *Why it blocks:* a live site collecting contact data must not ship placeholder legal text.
   *On receipt:* I replace the content and drop the banner, then re-verify.
2. **Production env vars (CFG-1)** — set form endpoints, GoatCounter, Meta Pixel/GA IDs in Vercel.
   *On receipt:* forms POST directly; view counts and consented analytics activate.
3. **Vercel rollback drill** — owner confirms instant-rollback to previous deployment once.
4. **Run this prompt per product platform** (KODA / CONSTRUX / MarketWar OS) with sandbox
   keys to earn a real verdict for the money/auth/AI systems.

## 20. Final decision
**This release is approved only for a restricted launch**: deploy the site freely, but gate
the *public* announcement on items 1–2 above. The code itself has no open blocker within
engineering control.
