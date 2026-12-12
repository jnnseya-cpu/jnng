# Security Policy

## Our posture (and an honest limit)

This project is hardened in depth — a strict Content-Security-Policy and the
full set of security response headers (HSTS preload, `X-Frame-Options: DENY`,
`X-Content-Type-Options: nosniff`, a restrictive `Permissions-Policy`), no
secrets in the repository or client bundle, least-privilege CI, and automated
scanning and patching (see below).

We do **not** claim the site is "unhackable" or "impenetrable." No responsible
engineering can guarantee that. We aim instead for defense-in-depth,
least-privilege, and fast detection and remediation — so that realistic attacks
are hard, expensive, and short-lived.

## Automated detection and fixing

Every push and pull request runs:

- **CodeQL** static analysis (security-and-quality queries).
- **Dependency audit** (`npm audit`, failing on high/critical) and **dependency
  review** on PRs.
- **Secret scanning** (gitleaks over full history).
- **Type-check and production build** gates.

Fixes are automated but never blind:

- **Dependabot** opens grouped update PRs weekly; CI verifies each before merge.
- A weekly **Autofix** workflow applies only safe, non-breaking fixes, proves
  they still type-check and build, and opens a PR for human review. Nothing is
  force-fixed and nothing is auto-merged.

## Output encoding (XSS defense)

All structured-data (`application/ld+json`) blocks are serialized through
`jsonLdHtml()` in `src/lib/seo.ts`, which escapes `<`, `>` and `&` so content
can never break out of its `<script>` element — this matters because
`src/content/articles.ts` is an AI content drop-zone. The weekly newsletter
builder (`scripts/newsletter-build.mjs`) HTML-escapes every content field and
allows only `http(s)` URLs in links.

## Known limitations (accepted risk, with rationale)

We prefer honesty over a false "all clear":

- **CSP uses `script-src 'unsafe-inline'`.** A statically-exported site served
  from a CDN has no per-request layer to issue a nonce, and Next's hydration
  bootstrap and the JSON-LD blocks are inline, so a strict nonce policy is not
  practical without abandoning static export. The main inline-injection vector
  (JSON-LD breakout) is instead closed by output encoding above; `'unsafe-inline'`
  remains a defense-in-depth gap, not an open hole. Revisit if the app moves to
  per-request rendering.
- **GitHub Actions are pinned to version tags, not commit SHAs.** Pinning every
  `uses:` to a full commit SHA is the stronger supply-chain posture (resolve
  with `gh api repos/<owner>/<action>/commits/<tag> --jq .sha`, e.g.
  `gh api repos/actions/checkout/commits/v4 --jq .sha`). Dependabot's
  `github-actions` ecosystem is enabled to keep pins current. Blast radius is
  bounded by least-privilege job permissions; the only write-privileged job is
  Autofix.

## Reporting a vulnerability

Please report suspected vulnerabilities privately, not in a public issue:

- Email **security@groupejnn.com** (or the maintainers' contact on
  https://groupejnn.com/contact), or
- Open a **GitHub private security advisory** on this repository
  (Security → Advisories → "Report a vulnerability").

Include the affected URL or file, reproduction steps, and the impact you
observed. We aim to acknowledge within **3 business days** and to agree a
remediation timeline from there. Please give us a reasonable window to fix an
issue before any public disclosure; we will credit reporters who ask to be
credited.

## Supported versions

The deployed site is built from the latest `main`. Security fixes land on
`main` and deploy automatically; there are no separately maintained older
versions.
