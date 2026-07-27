# PHASE1_READINESS.md

**Date:** 2026-07-27  
**Phase:** Monolith preparation (no repositories created)  
**Follows:** [`docs/vertical-separation-audit.md`](docs/vertical-separation-audit.md) (Phase 0)

This phase makes repository extraction **mechanical**. It does not create repos, move engine files, rename routes, delete verticals, or change product behaviour.

---

## What changed in Phase 1

| Change | Purpose |
|--------|---------|
| Root `dev` / `build` / `start` no longer target Groundworks | Removes default-workspace assumption |
| Explicit `*:groundworks`, `*:access`, `*:surveys` + `build:all` | Per-vertical entry points |
| `scripts/lib/verticals.mjs` + `--vertical=` on shared tooling | Scripts work after single-product copy |
| `scripts/README.md` | Copy sets per future repository |
| `scripts/verify-separation-invariants.mjs` | Automated zero-coupling + script checks |
| Complete `.env.example` per vertical | Every env var documented by product |
| External dependency matrix (below) | Twilio / Mapbox / Resend / Sheets / etc. |

**Not done (by design):** no engine file moves, no route renames, no vertical deletions, no new git remotes.

---

## How to run each vertical

```bash
npm run dev:groundworks    # or :access / :surveys
npm run build:groundworks  # or :access / :surveys
npm run build:all
npm run start:groundworks  # or :access / :surveys
npm run verify:separation
```

Bare `npm run dev|build|start` prints an error and exits non-zero.

---

## Environment variables (by vertical)

Canonical lists live in:

- `verticals/groundworks/.env.example`
- `verticals/access/.env.example`
- `verticals/surveys/.env.example`

### Shared names (each deploy has its own values)

| Variable | Groundworks | Access | Surveys | Purpose |
|----------|:-----------:|:------:|:-------:|---------|
| `NEXT_PUBLIC_GA_ID` | ✓ | ✓ | ✓ | GA4 |
| `NEXT_PUBLIC_PHONE_NUMBER` | ✓ | ✓ | ✓ | Public Twilio inbound (E.164) |
| `RESEND_API_KEY` | ✓ | ✓ | ✓ | Lead / transactional email |
| `GOOGLE_SHEETS_SHEET_ID` | ✓ | ✓ | ✓ | Lead + call logging |
| `GOOGLE_SHEETS_CLIENT_EMAIL` | ✓ | ✓ | ✓ | Sheets service account |
| `GOOGLE_SHEETS_PRIVATE_KEY` | ✓ | ✓ | ✓ | Sheets service account |

### Access + Surveys only

| Variable | Purpose |
|----------|---------|
| `TWILIO_BRIDGE_BASE_URL` | Proxies voice/register-intent to Groundworks (default `https://mainlinegroundworks.co.uk`) |

### Groundworks only

| Variable | Service | Purpose |
|----------|---------|---------|
| `DATABASE_URL` | Neon | Marketplace + network Postgres |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob | Lead document uploads |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` | Stripe | Lead unlocks |
| `MARKETPLACE_BASE_URL` / `MARKETPLACE_OTP_SECRET` | App | Stripe redirects + OTP HMAC |
| `FORWARD_PHONE_NUMBER` | Twilio | Server-only dial target |
| `GOOGLE_SHEETS_WEBHOOK_URL` | Zapier/Sheets | Twilio status call log webhook |
| `TWILIO_GA4_ENABLED` / `GA4_MEASUREMENT_ID` / `GA4_API_SECRET` | GA4 MP | Call events from status webhook |
| `NEXT_PUBLIC_MAPBOX_TOKEN` | Mapbox | `/network` map |
| `RESEND_FROM_EMAIL` / `CAREERS_INBOX_EMAIL` / `LEADS_INBOX_EMAIL` | Resend | Careers applications |
| `NETWORK_CLAIMS_NOTIFY_EMAIL` / `LEADS_NOTIFY_EMAIL` | Resend | Network claim alerts |
| `NETWORK_CONTRACTORS_SHEET_ID` | Sheets | Optional network import sheet |
| `OPPORTUNITY_RECOMMENDER_STRATEGY` | App | Optional opportunities strategy |

### Engine (consumed via Groundworks network UI)

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_MAPBOX_TOKEN` | `engine/components/maps/NetworkMap.tsx` |

---

## External dependencies

| Dependency | Groundworks | Access | Surveys | Coupling note |
|------------|:-----------:|:------:|:-------:|---------------|
| **Resend** | ✓ | ✓ | ✓ | Per-domain sending; separate API keys recommended |
| **Google Sheets** | ✓ | ✓ | ✓ | Confirm Sheet IDs are not accidentally shared across Vercel projects before extract |
| **Twilio** | **Hosts** voice + status | Bridges to GW | Bridges to GW | Access/Surveys depend on GW HTTP until they own Twilio |
| **Mapbox** | ✓ (network map) | — | — | Groundworks-only |
| **Neon Postgres** | ✓ | — | — | Groundworks-only |
| **Stripe** | ✓ | — | — | Groundworks-only |
| **Vercel Blob** | ✓ | — | — | Groundworks-only |
| **GA4** | ✓ | ✓ | ✓ | Separate measurement IDs per site |
| **Disclosurely** | Whistleblowing link (hardcoded URL) | — | — | External SaaS; no env var |

---

## Engine imports

- Verticals depend on `"engine": "file:../../engine"` and `transpilePackages: ["engine"]`.
- Engine does **not** import `verticals/*`.
- Groundworks-named modules remain in engine (labelled `@separation-bound` in Phase 0); **not moved** in Phase 1.

---

## Script isolation

See [`scripts/README.md`](scripts/README.md) for per-repository copy sets.

Shared tooling accepts:

```bash
node scripts/blog-image-manifest.mjs --vertical=groundworks
node scripts/compress-public-images.mjs --vertical=access,surveys
```

Missing `verticals/{id}` directories are skipped (supports post-extract single-product trees).

---

## Verification results

Run anytime:

```bash
npm run verify:separation
```

Expected: **PASSED** (zero cross-vertical imports; vertical-explicit root scripts; `.env.example` + `scripts/README.md` present).

Independent builds (Phase 1 gate) — verified 2026-07-27:

| Command | Result |
|---------|--------|
| `npm run build:access` | **PASS** (Next.js 14.2.35) |
| `npm run build:surveys` | **PASS** (Next.js 14.2.35) |
| `npm run build:groundworks` | **PASS** (Next.js 14.2.35; use `NODE_OPTIONS=--max-old-space-size=8192` if typecheck OOMs) |

**Note:** Groundworks static generation needs several GB of free disk. Access/Surveys `.next` caches can be removed before a Groundworks build on smaller disks.

---

## Final checklist — safe to duplicate?

Use this before cutting a Groundworks (or other) repository. All boxes must be checked.

### Invariants (automated)

- [x] Zero TypeScript/JS imports between `verticals/groundworks`, `verticals/access`, `verticals/surveys`
- [x] Engine does not import vertical packages
- [x] Root `dev` / `build` / `start` do not default to Groundworks
- [x] Explicit `dev|build|start` scripts exist for all three verticals
- [x] `npm run verify:separation` passes
- [x] `scripts/README.md` documents copy sets
- [x] Each vertical has a complete `.env.example`

### Builds (run before extract)

- [x] `npm run build:groundworks` succeeds
- [x] `npm run build:access` succeeds
- [x] `npm run build:surveys` succeeds

### Ops (manual — not in git)

- [ ] Vercel env for each project inventoried against the matching `.env.example`
- [ ] Confirm Google Sheet IDs / Resend domains are intentional (shared vs separate)
- [ ] Twilio: Access/Surveys `TWILIO_BRIDGE_BASE_URL` points at live Groundworks after DNS cutover plan is known
- [ ] Engine packaging decision recorded: **vendor full `engine/`** vs **private npm package** (Phase 0 §8.1)

### Explicitly deferred (do not block “safe to duplicate”)

- Moving `@separation-bound` Groundworks cost modules out of engine
- Deleting unused `mainlineEcosystemLinks` / Access Footer policy change
- Creating git repositories / remotes
- Renaming routes or deleting verticals from the monorepo

---

## Mechanical Groundworks extract (next step — not executed)

When creating the Groundworks repo, copy:

```
engine/
verticals/groundworks/
scripts/   # per scripts/README.md Groundworks set
assets/    # groundworks-* (+ GW blog ids)
package.json  # trim workspaces to engine + groundworks; restore single-app scripts
PHASE1_READINESS.md
docs/vertical-separation-audit.md
AGENTS.md  # trim later
```

Then delete Access/Surveys from **that** copy only. Leave this monorepo intact until Access Phase 2.

---

## Stop criteria

Phase 1 is complete when this file exists, `verify:separation` passes, env/deps are documented, root scripts are vertical-explicit, and all three vertical builds have been verified (checklist above).

**Do not create repositories in this phase.**
