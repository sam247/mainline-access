# ACCESS_EXTRACTION_REPORT.md

**Date:** 2026-07-27  
**Phase:** 2 – Access Repository Extraction  
**Source monorepo:** `/Users/sampettiford/Documents/Cursor/React Sites/local-lead-engine` (**unchanged** — still contains Groundworks, Access, Surveys)  
**Standalone repository:** `/Users/sampettiford/Documents/Cursor/React Sites/mainline-access`

Behavioural parity only. Full `engine/` retained. Groundworks and Surveys removed from this copy only.

---

## Summary

| Item | Result |
|------|--------|
| New working directory | `…/mainline-access` |
| Workspaces | `engine` + `verticals/access` only |
| Default scripts | `npm run dev\|build\|start` → Access |
| Build | **PASS** (`EXIT:0`, Next.js 14.2.35) |
| Source monorepo | Intact (`verticals/{access,groundworks,surveys}` still present) |
| Git | `git init` in new directory (no remote; no commits required) |

---

## What was copied

```
engine/                          # full engine (including @separation-bound GW modules — left in place)
verticals/access/                # entire Access Next.js app
scripts/                         # Access tooling set (see scripts/README.md)
assets/access-*.jpg              # Access project image staging only
docs/                            # audit + linking playbooks + Access GSC CSV
seo/                             # striking-distance artefacts
package.json                     # Access-only workspaces
PHASE1_READINESS.md              # historical prep reference
AGENTS.md                        # architecture reference (still multi-vertical prose)
.gitignore
```

## What was removed (from this copy only)

| Removed | Reason |
|---------|--------|
| `verticals/groundworks/` | Unrelated product |
| `verticals/surveys/` | Unrelated product |
| `assets/groundworks-*`, `assets/surveys-*`, legacy `drains-*` / `scaffolding-*` | Non-Access assets |
| `scripts/analyze-gsc-404s.mjs` | Groundworks-only |
| `scripts/verify-groundworks-discovery.mjs` | Groundworks-only |
| `scripts/vercel-ignore-build-surveys.sh` | Surveys-only |
| `scripts/verify-separation-invariants.mjs` | Monorepo prep helper |
| Root `node_modules` / `.next` / `.git` | Not copied (fresh install) |
| GW/Surveys GSC CSVs | Non-Access |

---

## Workspace simplification

**Before (monorepo):** `engine`, `verticals/surveys`, `verticals/access`, `verticals/groundworks`  

**After (this repo):**

```json
"workspaces": ["engine", "verticals/access"]
```

Root scripts:

```bash
npm run dev     # → verticals-access
npm run build   # → verticals-access
npm run start   # → verticals-access
```

Engine dependency unchanged: `"engine": "file:../../engine"`.  
`next.config.mjs` still has `transpilePackages: ["engine"]` and existing redirects.

---

## Preserved behaviour (parity checklist)

| Concern | Status |
|---------|--------|
| URLs / routes | Unchanged under `verticals/access/app` (41 `page.tsx`) |
| SEO metadata / page templates | Via shared `engine` + Access config |
| Lead forms | `/api/leads` preserved |
| Call tracking | `/api/track-call-click` preserved |
| Twilio bridge | `/api/twilio/voice` + `register-intent` still proxy via `TWILIO_BRIDGE_BASE_URL` → Groundworks default |
| Sitemaps | Index + services, service-locations, topics, topic-locations, static |
| Redirects | `next.config.mjs` (`/cost` → `/companies-cost`) |
| Analytics | `GoogleAnalytics.tsx` + `NEXT_PUBLIC_GA_ID` |
| Env var names | Same as `verticals/access/.env.example` |
| Mainline Group footer / `sameAs` | Still via `engine/data/mainline-group` + `groupPresence` |
| Partner link to Surveys | Still in Access `config.ts` / ServiceDetailContent |

---

## Final build verification

```bash
cd "/Users/sampettiford/Documents/Cursor/React Sites/mainline-access"
npm install --no-fund --no-audit
NODE_OPTIONS='--max-old-space-size=4096' npm run build
```

**Result:** success (`EXIT:0`).

Notable output includes segmented sitemaps and L4/L5 static generation for Access services and topic×location routes.

---

## Final file inventory

| Area | Count / notes |
|------|----------------|
| Total source files (excl. `node_modules`, `.next`, `.git`) | **499** |
| `engine/` files | **130** |
| `verticals/access/` files | **313** |
| App pages (`page.tsx`) | **41** |
| API routes (`route.ts`) | **4** (`leads`, `track-call-click`, `twilio/voice`, `twilio/register-intent`) |
| Sitemap route handlers | **6** (index + 5 segments) |
| Topic hubs | cctv-problems, cctv-guides, access-control-guides, perimeter-security-guides, data-cabling-guides, security-upgrades (+ industries, access-problems) |
| Near-me | `/access-control-systems-near-me` |
| Assets staged | **32** `access-*.jpg` |
| Disk after build | ~2.2G (incl. `node_modules` ~795M, `.next` ~1.3G) |

### Top-level layout

```
mainline-access/
  assets/
  docs/
  engine/
  scripts/
  seo/
  verticals/access/
  package.json
  ACCESS_EXTRACTION_REPORT.md
  PHASE1_READINESS.md
  AGENTS.md
  .gitignore
```

---

## Environment variables (unchanged names)

From `verticals/access/.env.example`:

| Variable | Required for |
|----------|----------------|
| `NEXT_PUBLIC_GA_ID` | Analytics |
| `NEXT_PUBLIC_PHONE_NUMBER` | Public Twilio inbound / UI / schema |
| `RESEND_API_KEY` | Lead email |
| `GOOGLE_SHEETS_SHEET_ID` | Lead + call logging |
| `GOOGLE_SHEETS_CLIENT_EMAIL` | Sheets auth |
| `GOOGLE_SHEETS_PRIVATE_KEY` | Sheets auth |
| `TWILIO_BRIDGE_BASE_URL` | Bridge to Groundworks Twilio (default `https://mainlinegroundworks.co.uk`) |

---

## Manual deployment steps

1. **Create remote repository** (GitHub/GitLab) for Access, e.g. `mainline-access`.
2. **Push this working tree** from `/Users/sampettiford/Documents/Cursor/React Sites/mainline-access` (first commit + remote).
3. **Create / retarget Vercel project**  
   - Root directory: repository root (or `verticals/access` if you prefer app-as-root later — current layout expects monorepo-style root with workspaces).  
   - Install command: `npm install`  
   - Build command: `npm run build`  
   - Output: Next.js from `verticals-access` workspace.
4. **Copy env vars** from the existing Access Vercel project into the new project using `.env.example` names above. Do not rename vars.
5. **Confirm Twilio**  
   - Keep `TWILIO_BRIDGE_BASE_URL` pointing at live Groundworks (`https://mainlinegroundworks.co.uk` or override).  
   - Access does **not** host the real Twilio voice webhook; Groundworks still does.
6. **Confirm Resend + Google Sheets**  
   - Sending domain / Sheet ID for Access only (avoid accidental shared production Sheet if ops want isolation).
7. **Domain**  
   - Keep `mainlineaccess.co.uk` on this deployment; do not change Access DNS until build + preview smoke pass.
8. **Smoke test after deploy**  
   - `/`  
   - One service hub (e.g. `/services/commercial-cctv-installation`)  
   - One L4 page (`/{service}/{location}`)  
   - One L5 topic×location if used  
   - `/access-control-systems-near-me`  
   - `/sitemap.xml` → child sitemaps  
   - Contact/lead submit  
   - `tel:` click / track-call-click  
   - Twilio dial still bridges to Groundworks
9. **Do not delete Access from the monorepo** until this standalone deploy is proven (optional later cleanup).

---

## Explicit non-goals (not done)

- No architecture redesign  
- No engine cleanup of Groundworks-named modules  
- No route renames  
- No Twilio ownership move off Groundworks  
- No changes to the existing monorepo / Groundworks product source  

---

## Stop criteria

Phase 2 Access extraction is complete when:

1. Standalone directory exists with Access + full engine only  
2. `npm run build` succeeds in that directory  
3. This report exists  

**Build verification: PASSED.**
