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
