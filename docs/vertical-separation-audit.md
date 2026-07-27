# Phase 0 – Vertical Separation Readiness Audit

**Date:** 2026-07-27  
**Status:** Preparation only — no repositories created, no routes renamed, no functionality removed.  
**Recommended first split:** Groundworks repository (with a vendored/copied `engine` package).

This audit makes a future repository split **mechanical rather than exploratory**. Copying the monorepo and deleting unused workspaces should be low-risk once the Phase 1 prep checklist in §8 is done.

---

## Executive summary

| Dimension | Finding |
|-----------|---------|
| **Code imports between verticals** | **None.** No TypeScript file in one vertical imports another. |
| **Hard shared dependency** | All three apps depend on the `engine` workspace (`file:../../engine`). |
| **Deliberate brand coupling** | `engine/data/mainline-group.ts` + footers/About/`sameAs` + partner service links. |
| **Runtime backend coupling** | Access + Surveys Twilio routes **bridge to Groundworks** by default. |
| **Largest / hardest product** | Groundworks (~655 files): marketplace, Neon, Stripe, network directory, careers, L5. |
| **Leanest products** | Access (~312) and Surveys (~316): SEO lead sites, no DB/auth. |
| **Shared CMS** | **Does not exist** — content is TypeScript datasets. |
| **Shared authentication** | **Does not exist** — marketplace auth is Groundworks-only. |
| **Duplicated UI** | ~50 shadcn files copied per vertical; engine holds only 3 primitives. |

**Verdict:** The monorepo is already **workspace-isolated at the app layer**. Separation risk is concentrated in (1) the shared `engine` package, (2) Mainline Group URL/entity links, (3) Twilio bridge, (4) root scripts/assets, and (5) Groundworks commercial surface area that must travel with the first extract.

---

## 1. Inventory

Every significant folder/module is categorised into **exactly one** bucket below.

### 1.1 Groundworks only

| Path | Notes |
|------|-------|
| `verticals/groundworks/` (entire app) | Standalone Next.js product |
| `verticals/groundworks/app/admin/**` | Marketplace admin portal |
| `verticals/groundworks/app/contractor/**` | Contractor portal |
| `verticals/groundworks/app/network/**` | Contractor directory, map, claims, opportunities |
| `verticals/groundworks/app/careers/**`, `whistleblowing` | Careers + whistleblowing |
| `verticals/groundworks/app/construction-leads/**`, `tenders/**`, `sectors/**` | Commercial acquisition surfaces |
| `verticals/groundworks/app/api/marketplace/**`, `admin/**`, `contractor/**`, `network/**`, `webhooks/stripe` | Commercial APIs |
| `verticals/groundworks/lib/marketplace/**`, `auth/**`, `db/**`, `stripe/**`, `storage/**` | Neon/Stripe/Blob/OTP |
| `verticals/groundworks/lib/networkContractors/**`, `networkOpportunities/**` | Network product |
| `verticals/groundworks/lib/seo/**`, `controlledTerritoryGeneration.ts`, `contractorIntent/**` | GW commercial SEO |
| `verticals/groundworks/drizzle/**`, `drizzle.config.ts` | Schema + migrations |
| `verticals/groundworks/scripts/**` | DB seed, network import |
| `verticals/groundworks/data/marketplace/**`, `networkContractors/**`, `sectors*`, `careers*`, commercial guides | Content datasets |
| `verticals/groundworks/app/groundworks-cost-calculator/**` | Calculator route |
| `scripts/verify-groundworks-discovery.mjs` | GW discovery checks |
| `scripts/analyze-gsc-404s.mjs` | Reads GW paths only |
| `docs/GROUNDWORKS-COMMERCIAL-SEO-IMPLEMENTATION.md` | GW SEO notes |
| `verticals/groundworks/docs/NEON-DATABASE.md`, `GROUNDWORKS_TWILIO_SETUP.md` | Ops docs |

**Engine modules that are Groundworks-named (should leave engine before Access/Surveys fork):**

| Path | Marker |
|------|--------|
| `engine/components/content/GroundworksCostHubPage.tsx` | `@separation-bound groundworks-only` |
| `engine/components/content/GroundworksCostHubSections.tsx` | `@separation-bound groundworks-only` |
| `engine/components/tools/GroundworksCostCalculator.tsx` | `@separation-bound groundworks-only` |
| `engine/tools/groundworksCostCalculatorLogic.ts` | `@separation-bound groundworks-only` |

**Approx scale:** ~655 files, 88 pages, 31 API routes, 37 services, 7 topic hubs, L5 topic×location live.

---

### 1.2 Access only

| Path | Notes |
|------|-------|
| `verticals/access/` (entire app) | Standalone Next.js product |
| Topic hubs | `/cctv-problems`, `/cctv-guides`, `/access-control-guides`, `/perimeter-security-guides`, `/data-cabling-guides`, `/security-upgrades` |
| `/industries/**`, `/access-problems/**` | Industry + access problem pages |
| `verticals/access/data/programmaticTopics/**` | ~45 programmatic topics; L5 uses subset |
| `verticals/access/lib/topicLocationConfig.ts` | L5 route slug set |
| Near-me | `/access-control-systems-near-me` |
| Sitemaps | Full segmented set **including** `sitemap-topic-locations.xml` |

**Approx scale:** ~312 files, 41 pages, 4 API routes, 5 services, 6 hubs, L5 live (~9 route slugs × locations). Brand tier: **maintenance**.

---

### 1.3 Surveys only

| Path | Notes |
|------|-------|
| `verticals/surveys/` (entire app) | Standalone Next.js product |
| Topic hubs (14) | `/survey-issues`, `/survey-guides`, `/commercial-surveys`, … |
| Legacy drain routes | `/do-i-need-a-drain-survey`, `/drain-survey-cost`, `/drainage-faq`, `/drain-insurance/**`, redirects in `next.config.mjs` |
| Near-me | `/topographical-survey-near-me` (legacy `/drain-*-near-me` → 301) |
| `verticals/surveys/lib/alignedTerritoryGeneration.ts` | Territory generation helpers |
| `scripts/vercel-ignore-build-surveys.sh` | Vercel rebuild filter |
| Sitemaps | Segmented **without** topic-locations (no L5) |

**Approx scale:** ~316 files, 61 pages, 5 API routes, ~13 services, 14 hubs, **no L5**. Brand tier: **active**.

---

### 1.4 Shared Engine

Reusable page templates, geo data, SEO builders, schema, validation, CTA/phone helpers.

| Path | Role | Reusable? |
|------|------|-----------|
| `engine/components/LocationPage.tsx` | L4 template | Yes — but embeds multi-vertical `getServiceFamily` heuristics |
| `engine/components/ServiceDetailContent.tsx` | L2 body | Yes — same family branching |
| `engine/components/HubPage.tsx`, `InfoPage.tsx`, `ProblemPage.tsx` | L3 templates | Yes |
| `engine/components/TopicLocationPage.tsx` | L5 template | Yes (Access + Groundworks) |
| `engine/components/NearMePage.tsx`, `ServiceAreasHub.tsx`, `NearMeLocationList.tsx` | Local SEO hubs | Yes |
| `engine/components/content/GuidePage.tsx`, `GuidesHubPage.tsx`, `FlagshipGuidePage.tsx`, … | Guide kit | Yes (generic) |
| `engine/components/ArticleDetailPage.tsx`, `ProjectDetailPage.tsx` | Blog/projects | Yes |
| `engine/components/navigation/**` | Nav shell | Yes |
| `engine/components/footer/GroupFooter.tsx` | Group footer chrome | Yes (data-driven) |
| `engine/components/maps/**`, `MapEmbed.tsx`, `UkCoverageMap.tsx` | Maps | Yes |
| `engine/data/locations.ts` | Canonical locations | **Must stay shared or be copied with care** |
| `engine/data/location-neighbours.ts`, `uk-location-hierarchy.ts`, `ukCoverageMapRegions.ts`, `serviceAreasDirectory.ts`, `key-location-ids.ts` | Geo helpers | Yes |
| `engine/data/aligned-contractor-territory-locations.ts` | Appendix locations | Shared by GW + Surveys |
| `engine/data/projects.ts` | Project generators | Yes — but keyed by `verticalId` |
| `engine/utils/metadata.ts`, `sitemap.ts`, `locationContext.ts`, … | SEO/utils | Yes — metadata has per-vertical slug maps |
| `engine/lib/pageWeighting.ts`, `phone/handleCallClick.ts`, `contentVariants.ts` | Analytics/CTA | Yes |
| `engine/schema/**` | JSON-LD | Yes |
| `engine/types/**` | Domain types | Yes |
| `engine/validation/**` | Lead form validation | Yes |
| `engine/tools/DiagnosisTool.tsx`, `CostEstimator.tsx` | Interactive tools | Partially — CostEstimator defaults are drain-shaped |
| `engine/components/ui/{button,card,navigation-menu}` | Thin shared UI | Yes |

**Not genuinely shared (engine leakage — extract before multi-repo engine forks):**

- Groundworks cost hub + calculator (marked `@separation-bound`).
- Drain-flavoured defaults (`ProblemPage` default `problemsBasePath = "/drain-problems"`).
- Hardcoded foundation/drain copy branches inside `LocationPage` / `ServiceDetailContent`.

---

### 1.5 Shared UI

| Path | Notes |
|------|-------|
| `engine/components/ui/*` (3 files) | True shared primitives |
| `engine/components/{TrustStrip,BreadcrumbNav,TrackablePhoneLink,CTA*,…}` | Shared chrome/CTA atoms |
| `verticals/*/components/ui/*` (~50 each) | **Duplicated** shadcn trees — not shared at runtime; copy-paste drift risk |

**Separation implication:** Each extracted repo keeps its own `components/ui`. Do not attempt to unify before split unless packaging a real design-system package.

---

### 1.6 Shared SEO

| Path | Notes |
|------|-------|
| `engine/utils/metadata.ts` | Title/description builders + vertical slug maps |
| `engine/utils/sitemap.ts` | `buildSitemapEntries` (Surveys-style single sitemap helper) |
| `verticals/{access,groundworks,surveys}/lib/sitemapXml.ts` | Segmented sitemap XML helpers (duplicated pattern) |
| `verticals/*/app/sitemap*.xml/route.ts` | Per-vertical sitemap routes |
| `engine/lib/pageWeighting.ts` | Tier/type attrs |
| `engine/schema/**` | Structured data |
| `seo/striking-distance-targets.json` | Shared SEO automation config |
| `scripts/gsc-striking-distance.mjs` | Multi-vertical GSC script |
| `docs/*Performance*.csv` | Per-vertical GSC exports (filenames still GW-domain prefixed) |

---

### 1.7 Shared CMS

| Status | Detail |
|--------|--------|
| **None** | No Sanity, Contentful, Strapi, Payload, etc. |
| Content model | TypeScript datasets under `verticals/*/data/` (+ large inline arrays in Surveys `lib/data.ts`) |
| Future | If a CMS is introduced, it should be **per-product**, not a monorepo-shared CMS |

---

### 1.8 Shared Authentication

| Status | Detail |
|--------|--------|
| **None across verticals** | No NextAuth, Supabase Auth, Clerk, Auth0 |
| Groundworks-only | Cookie OTP marketplace session (`lib/auth/session.ts`), admin/contractor portals, network claim OTP |
| Lead forms | Public forms only (Resend ± Google Sheets) on all verticals |

---

### 1.9 Shared Utilities

| Path | Notes |
|------|-------|
| `engine/utils/cn.ts`, `inlineLinks.ts`, `ctaVariants.ts`, `quoteFormCta.ts`, `trackEvent.ts`, `imageAlt.ts` | Generic helpers |
| `engine/validation/lead.ts`, `api-issues.ts` | Form validation |
| `verticals/*/lib/utils.ts` | Per-vertical re-exports / local helpers (often `cn` duplicates) |
| Root `scripts/*` image/SEO tooling | Multi-vertical ops utilities |

**Phase 0 change:** `engine/utils/imageAlt.ts` default suffix changed from `"drainage service"` → `"service"` (verticals already pass `imageAltNoLocationSuffix` via config).

---

### 1.10 Shared Types

| Path | Notes |
|------|-------|
| `engine/types/index.ts` | `Service`, `Location`, `HubData`, `InfoPageData`, `ProblemData`, `CompanyInfo`, `VerticalConfig`, … |
| `engine/types/seo-metadata.ts` | SEO metadata shape |
| `engine/data/mainline-group.ts` | `MainlineDivisionId`, tier types |
| `verticals/*/types/` | Thin vertical-local types where present |

---

### 1.11 Shared Infrastructure

| Path | Notes |
|------|-------|
| Root `package.json` workspaces | `engine` + three verticals; default scripts target Groundworks |
| `engine/package.json` | Shared package exports / peer deps |
| Yarn/npm lockfiles | Monorepo lock |
| `assets/` | Shared image staging (~210 files; prefixed `groundworks-*`, `access-*`, `surveys-*`, plus legacy `drains-*` / `scaffolding-*`) |
| `scripts/{blog,project,images,verify}*` | Multi-vertical asset pipeline |
| `scripts/generate-uk-coverage-map.mjs` | Writes engine coverage map data |
| Vercel projects | Assumed one deploy per vertical (no `vercel.json` in repo); Surveys has ignore-build script |
| Env patterns | Shared names: `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_PHONE_NUMBER`, `RESEND_API_KEY`, `GOOGLE_SHEETS_*`, Twilio vars |
| Google Sheets / Resend | Operational coupling if credentials/sheet IDs are reused across deploys |

**Groundworks-only infra:** Neon (`DATABASE_URL`), Stripe, Vercel Blob, Mapbox token for network map, marketplace/careers/network env vars.

---

## 2. Coupling analysis

For each coupling: **why it exists**, **remain shared?** or **move into vertical**.

### 2.1 Engine package dependency

| | |
|--|--|
| **Why** | Avoid duplicating LocationPage, SEO helpers, locations, schema across apps. |
| **Decision** | **Remain shared as a package** (npm/git submodule/vendored copy). First Groundworks repo should **vendor a full engine copy**, then delete GW-only modules from Access/Surveys’ engine over time. |
| **Risk** | High — ~80–160 import sites per vertical. |

### 2.2 Canonical locations dataset

| | |
|--|--|
| **Why** | Single geo source of truth for L4/L5 URLs across Mainline sites. |
| **Decision** | **Remain shared conceptually**; on split, either (a) publish `engine` as private package with locations, or (b) copy `locations.ts` into each repo and accept drift. Prefer (a). |
| **GW/Surveys only** | Aligned territory appendix + Essex appendix (GW) — vertical-owned overlays. |

### 2.3 Mainline Group entity layer (`mainline-group.ts`)

| | |
|--|--|
| **Why** | Brand/entity graph: footers, About promo, JSON-LD `sameAs`. |
| **Decision** | **Remain as config** after split (env or small `group.json` per repo). Do **not** hard-require a live monorepo. Sister URLs stay as absolute outbound links. |
| **Files** | `engine/data/mainline-group.ts`; `verticals/*/lib/groupPresence.ts`; layouts’ `sameAs`; Footers; GW/Surveys About. |

### 2.4 Partner / crossVertical / ecosystem links

| | |
|--|--|
| **Why** | SEO + brand cross-sell Groundworks ↔ Surveys (Access maintenance). |
| **Decision** | **Move into vertical config** as absolute URLs (already mostly config-driven). Keep outbound links after split. |
| **Live** | ServiceDetailContent partner paragraphs (all 3); Surveys `commercial-surveys` page; `config.crossVerticalLinks`. |
| **Dead wiring** | `mainlineEcosystemLinks.ts` (GW + Surveys) — **defined but not passed** to `LocationPage.ecosystemExternalLinks`. `ContentRelatedLinks` / `crossVerticalLinks` prop path appears unused. Document only — do not delete in Phase 0. |

### 2.5 Twilio bridge (Access/Surveys → Groundworks)

| | |
|--|--|
| **Why** | Single Twilio voice implementation hosted on Groundworks. |
| **Decision** | **Must be redesigned before Access/Surveys can run without GW.** Options: (a) each vertical owns Twilio routes; (b) keep a small shared telephony service; (c) keep bridge URL via env pointing at GW after split. |
| **Files** | `verticals/access/app/api/twilio/{voice,register-intent}/route.ts`; same under Surveys; real impl under Groundworks. Default host: `https://mainlinegroundworks.co.uk`. |

### 2.6 Parallel lead / call-tracking APIs

| | |
|--|--|
| **Why** | Same conversion pattern (Resend + Sheets + track-call-click). |
| **Decision** | **Per-vertical copies are fine** — pattern sharing, not runtime coupling. On split, each keeps its own `/api/leads` and `/api/track-call-click`. |
| **Ops note** | Confirm Sheet IDs and Resend domains are not accidentally shared before cutting over. |

### 2.7 Root scripts & assets

| | |
|--|--|
| **Why** | One image/SEO tooling pipeline for all verticals. |
| **Decision** | **Copy scripts into the first extracted repo** filtered to that vertical; keep multi-vertical scripts in the residual monorepo until Access/Surveys split. |
| **GW-only scripts** | Move with Groundworks. Surveys ignore-build stays with Surveys. |

### 2.8 Duplicated `components/ui`

| | |
|--|--|
| **Why** | Historical shadcn scaffold per app. |
| **Decision** | **Leave duplicated** for split simplicity. Optional later: extract `@mainline/ui` — not required for Phase 1. |

### 2.9 Multi-vertical heuristics inside page templates

| | |
|--|--|
| **Why** | One template serves drains/surveys/access/groundworks copy families. |
| **Decision** | **Eventually verticalise** via props/`VerticalConfig` only. Pre-split: acceptable; post-Groundworks-extract: strip unused families from GW’s engine copy gradually. |
| **Hotspots** | `LocationPage.tsx`, `ServiceDetailContent.tsx`, `metadata.ts` slug maps, `projects.ts` prompts, `handleCallClick` theme tags. |

### 2.10 Marketplace / Neon / Stripe / Network

| | |
|--|--|
| **Why** | Groundworks commercial platform. |
| **Decision** | **Groundworks-only — travels with Phase 1 extract.** No Access/Surveys dependency. |
| **Doc drift** | `docs/COMMERCIAL-PLATFORM.md` still describes “no login/DB/portal” — **outdated**; marketplace already ships. |

### 2.11 Navigation configs

| | |
|--|--|
| **Why** | Per-vertical mega menus. |
| **Decision** | Already vertical-owned (`lib/navigationGroups.ts`). **No cross-vertical nav items in Headers.** |

### 2.12 Service registries

| | |
|--|--|
| **Why** | Each vertical’s `lib/data.ts` owns `services`. |
| **Decision** | Already separated. Engine does not own service lists. |

---

## 3. Phase 0 coupling reductions (done)

No routes renamed, no files moved between packages, no behaviour changes to pages/APIs.

| Change | Purpose |
|--------|---------|
| `@separation-bound groundworks-only` JSDoc on GW cost hub + calculator modules | Mechanical extraction checklist for Phase 1 |
| `@separation-note` on `ProblemPage` drain default | Flags Surveys legacy default for later removal |
| `imageAlt` default `"drainage service"` → `"service"` | Removes drain bias; verticals already override via config |

**Explicitly deferred (do not do yet):**

- Moving GW cost modules out of engine
- Deleting unused `mainlineEcosystemLinks` / unwiring Access `GroupFooter` (doc says remove; code still renders — product decision)
- Splitting `getServiceFamily` out of LocationPage
- Deduplicating `components/ui` trees
- Changing Twilio bridge architecture

---

## 4. Shared engine audit

### 4.1 Genuinely reusable (keep in shared engine long-term)

- Page templates: Location, Hub, Info, Problem, TopicLocation, NearMe, ServiceAreas, Guide/Flagship kits, Article/Project detail
- Navigation shell, GroupFooter chrome, CTA atoms, TrackablePhoneLink
- Locations + UK hierarchy + neighbours + coverage map data
- Metadata/sitemap helpers, schema, page weighting, lead validation
- Types (`VerticalConfig`, etc.)
- Maps primitives (NetworkMap used by GW network; still reusable)

### 4.2 Reusable but polluted (genericise before Access/Surveys engine fork)

| Item | Issue | Target state |
|------|-------|--------------|
| `LocationPage` / `ServiceDetailContent` | Hardcoded drain/foundation/access family branches | Prop-driven copy only |
| `ProblemPage` | Default `/drain-problems` | Require `problemsBasePath` (no default) or default `/problems` |
| `CostEstimator` | Pipe/depth drain defaults | Fully props-driven; no drain defaults |
| `metadata.ts` | Hardcoded per-vertical title maps | Move maps into vertical config or title-template modules |
| `internalLinkTargets.ts` | GW keyword scoring | Vertical-supplied scorers |
| `handleCallClick` themes | GW-shaped query themes | Vertical-supplied theme map |
| `projects.ts` | Per-vertical prompts in engine | Vertical-owned project data + generic generator |

### 4.3 Groundworks-specific in engine (extract with Phase 1)

- `GroundworksCostHubPage` / `GroundworksCostHubSections`
- `GroundworksCostCalculator` + `groundworksCostCalculatorLogic`

Keep in engine for now (apps import them); **copy into Groundworks and delete from residual engine** when Access remains in monorepo, or leave in GW’s vendored engine only after split.

### 4.4 Auth / CMS / analytics

| Layer | In engine? |
|-------|------------|
| Auth | No |
| CMS | No |
| Analytics | Thin (`trackEvent`, call_click, page attrs) — keep shared |
| Phone tracking client | Yes — keep; API routes stay per vertical |

---

## 5. Navigation & cross-vertical reference audit

**Do not remove these yet.** Catalogue only.

### 5.1 Headers (intra-vertical only)

| Vertical | Config | Sister-site links? |
|----------|--------|--------------------|
| Groundworks | `lib/navigationGroups.ts` + `resourcesMenu.ts` | **No** |
| Access | `lib/navigationGroups.ts` | **No** |
| Surveys | `lib/navigationGroups.ts` | **No** |

### 5.2 Footers — Mainline Group links

| Site | Source | Links |
|------|--------|-------|
| Groundworks | `groupPresence` → `GroupFooter` | Groundworks, Surveys |
| Surveys | same | Surveys, Groundworks |
| Access | same | Access, Groundworks, Surveys |

UTM: `appendMainlineGroupFooterUtm` in `GroupFooter`.

### 5.3 About pages — group promotion

| Site | Behaviour |
|------|-----------|
| Groundworks | `aboutGroupPromotion` cards → sister **active** division |
| Surveys | same |
| Access | No About group section (promotion returns `null`); Footer still shows group links |

### 5.4 Layout JSON-LD `sameAs`

All three `app/layout.tsx` files use `mainlineGroupLinksForSite` → **all three division homepages**.

### 5.5 Service / content internal→external links

| File | Direction |
|------|-----------|
| `verticals/groundworks/components/pages/ServiceDetailContent.tsx` | → Surveys `/services/topographical-survey` |
| `verticals/surveys/components/pages/ServiceDetailContent.tsx` | → Groundworks `/services/groundworks-contractors` |
| `verticals/access/components/pages/ServiceDetailContent.tsx` | → Surveys `/services/topographical-survey` |
| `verticals/surveys/app/commercial-surveys/page.tsx` | → GW commercial/foundation/site-prep paths |
| `config.ts` `crossVerticalLinks` (all 3) | Configured; **render path currently unused** |
| `lib/mainlineEcosystemLinks.ts` (GW, Surveys) | **Defined, not wired** to LocationPage |

### 5.6 Sitemaps

| Vertical | Cross-vertical URLs in sitemaps? |
|----------|----------------------------------|
| All | **No** — sitemaps list own-domain URLs only |

### 5.7 Service registries

| Vertical | Registry | Cross-registry imports? |
|----------|----------|-------------------------|
| All | `lib/data.ts` `services` | **No** |

### 5.8 Runtime API references

| From | To |
|------|----|
| Access Twilio routes | `TWILIO_BRIDGE_BASE_URL` \|\| `https://mainlinegroundworks.co.uk` |
| Surveys Twilio routes | same |

---

## 6. Separation roadmap

### Recommended sequence

**Phase 1 — Groundworks repository (first)**  
**Phase 2 — Access repository**  
**Phase 3 — Surveys repository (or keep Surveys in residual monorepo longer)**

Rationale: Groundworks is the primary commercial product and already the default workspace. Access is next as a lean SEO app with L5. Surveys can remain in the residual monorepo longest (legacy drain redirects, active brand pairing with GW).

---

### Phase 1 — Groundworks repository

**Goal:** `mainlinegroundworks` (or similar) as its own git repo + Vercel project, independent of Access/Surveys source trees.

**Include:**

1. Copy/vendor entire `engine/` into the new repo (or publish private `@mainline/engine` and depend on it).
2. Copy `verticals/groundworks/` → app root (or keep `verticals/groundworks` path initially for lower churn).
3. Root scripts filtered to Groundworks image/SEO needs + GW-only scripts.
4. `assets/` subset: `groundworks-*` + blog images used by GW.
5. Neon/Stripe/Blob/Mapbox/Twilio env — already GW-owned.
6. Keep outbound Surveys links and footer/sameAs (absolute URLs).
7. Continue serving Twilio **for** Access/Surveys via bridge until Phase 2/3 own telephony or env still points here.

**Exclude / delete from new repo:**

- `verticals/access`, `verticals/surveys`
- Access/Surveys-only scripts (`vercel-ignore-build-surveys.sh`)
- Non-GW assets (`access-*`, `surveys-*`, legacy drains/scaffolding) unless still referenced

**Pre-extract checklist (manual attention — see §8):**

- [ ] Decide engine strategy: vendor vs private package
- [ ] Extract or accept GW cost modules inside vendored engine
- [ ] Inventory env vars from Vercel GW project
- [ ] Confirm Twilio still accepts Access/Surveys bridge after DNS/CORS/webhook assumptions
- [ ] Update root workspace scripts so residual monorepo defaults to Access or Surveys
- [ ] Soft-launch: build + smoke L4/L5/marketplace/network

**Complexity:** **High**  
Largest surface (marketplace + DB + network + L5 + commercial guides). Engine vendoring is the main mechanical step; commercial runtime is the main risk.

**Estimate:** 3–6 engineering days for mechanical extract + build green; +2–4 days for deploy/env/Twilio/smoke of commercial flows.

---

### Phase 2 — Access repository

**Goal:** Independent Access app; stop depending on monorepo Groundworks source (may still HTTP-bridge Twilio).

**Include:** `engine` (copy or package) + `verticals/access` + Access assets/scripts.

**Special work:**

- Twilio: own implementation **or** keep `TWILIO_BRIDGE_BASE_URL` → Groundworks production
- Footer still lists GW + Surveys (config)
- L5 + topic-locations sitemap must stay intact
- Remove/adjust maintenance-tier docs as needed

**Complexity:** **Medium**  
Lean app, but L5 + segmented sitemaps + Twilio bridge dependency.

**Estimate:** 2–4 days mechanical + deploy; +1 day telephony decision.

---

### Phase 3 — Surveys repository

**Goal:** Independent Surveys product (or final residual monorepo collapse).

**Include:** `engine` + `verticals/surveys` + Surveys assets; preserve drain legacy redirects.

**Special work:**

- Partner links to Groundworks must remain absolute
- Aligned territory appendix ownership
- Twilio same decision as Access
- Largest hub surface + legacy URL matrix — regression-test redirects carefully

**Complexity:** **Medium–High** (redirect surface), but **no** marketplace/DB.

**Estimate:** 2–4 days mechanical; +1–2 days redirect/SEO regression.

---

### Residual monorepo (during Phases 1–2)

After Phase 1, residual repo holds Access + Surveys + engine + shared scripts. Default `package.json` scripts should stop assuming Groundworks. Optionally slim engine by removing `@separation-bound` GW modules once GW no longer consumes this engine.

---

## 7. Recommended first repository to split

### **Groundworks**

Reasons:

1. Product maturity and commercial uniqueness (marketplace, network, Neon, Stripe).
2. Already the monorepo default (`dev`/`build`/`start` → `verticals-groundworks`).
3. Access/Surveys do not import Groundworks code — only URLs and Twilio HTTP.
4. Separating Groundworks first forces a clean engine packaging decision that Access/Surveys can reuse.
5. Aligns with brand tier: Groundworks is an **active** primary delivery business.

Access is the correct **second** split (lean, maintenance tier, L5 already self-contained). Surveys can wait.

---

## 8. Files requiring manual attention

These will **not** split cleanly by “copy folder / delete siblings” alone.

### 8.1 Must decide / reconfigure

| File / area | Why |
|-------------|-----|
| `engine/data/mainline-group.ts` | Hardcoded sister domains — become env/config per repo |
| `verticals/*/lib/groupPresence.ts` | Thin wrappers — fine, but verify footer policy per product |
| `verticals/*/app/layout.tsx` | `sameAs` lists all divisions |
| `verticals/*/config.ts` | `partnerBaseUrl`, `crossVerticalLinks`, `baseUrl` |
| Access + Surveys `app/api/twilio/*` | Bridge host dependency |
| Groundworks `app/api/twilio/*` | May keep serving sister sites |
| Root `package.json` | Workspaces + default scripts |
| `scripts/gsc-striking-distance.mjs` | Hardcoded three-domain config |
| Image scripts (`blog-*`, `project-*`, `verify-*`) | Vertical arrays |
| `assets/` | Mixed vertical + legacy prefixes |
| Vercel env / Sheet IDs / Resend domains | Ops coupling invisible in git |
| `docs/COMMERCIAL-PLATFORM.md` | Outdated vs live marketplace — update when splitting |

### 8.2 Engine pollution to resolve over time

| File | Action |
|------|--------|
| `engine/components/content/GroundworksCost*` | Move to GW on/after Phase 1 |
| `engine/components/tools/GroundworksCostCalculator.tsx` | Move with logic module |
| `engine/tools/groundworksCostCalculatorLogic.ts` | Move |
| `engine/components/LocationPage.tsx` | Strip unused families post-split |
| `engine/components/ServiceDetailContent.tsx` | Same |
| `engine/components/ProblemPage.tsx` | Remove `/drain-problems` default |
| `engine/utils/metadata.ts` | Relocate vertical title maps |
| `engine/utils/internalLinkTargets.ts` | Vertical scorers |
| `engine/lib/phone/handleCallClick.ts` | Theme map injection |
| `engine/data/projects.ts` | Split prompts per product |
| `engine/tools/CostEstimator.tsx` | Remove drain defaults |

### 8.3 Dead / inconsistent wiring (product decision, not auto-delete)

| Item | Notes |
|------|-------|
| `verticals/groundworks/lib/mainlineEcosystemLinks.ts` | Unused |
| `verticals/surveys/lib/mainlineEcosystemLinks.ts` | Unused |
| `config.crossVerticalLinks` → `ContentRelatedLinks` | Appears unwired |
| Access Footer `GroupFooter` | Still present; `MAINLINE-BRAND-REFOCUS.md` says remove |
| `engine/components/MainlineGroupLinks.tsx` | Exported, unused in verticals |

### 8.4 Mechanical copy list (Phase 1 Groundworks)

```
engine/                          # full copy (then optionally trim later)
verticals/groundworks/           # entire tree
scripts/                         # filter to GW-relevant
assets/groundworks-*             # + blog images referenced by GW posts
AGENTS.md                        # trim to GW+engine
docs/                            # subset: commercial SEO, linking playbook, this audit
package.json                     # single-workspace or engine+app
```

### 8.5 Smoke-test matrix after Phase 1 extract

- [ ] Homepage, service hub, L4 location, L5 topic×location
- [ ] Near-me + service-areas
- [ ] Cost calculator + cost hub
- [ ] Marketplace login / lead unlock / Stripe webhook
- [ ] Network map + claim profile
- [ ] Careers + contact lead email
- [ ] Sitemaps index + five children
- [ ] Footer/About/sameAs still resolve to live sister domains
- [ ] Access/Surveys Twilio bridge still works against GW production

---

## 9. Coupling summary (one-page)

```
┌─────────────────┐     file:engine      ┌──────────────────┐
│   Groundworks   │◄────────────────────►│     engine       │
│  (marketplace,  │                      │  templates, SEO, │
│   network, DB)  │                      │  locations, UI   │
└────────┬────────┘                      └────────▲─────────┘
         │ HTTP Twilio bridge                     │
         ▼                                        │
┌─────────────────┐                      ┌────────┴─────────┐
│     Access      │◄─── file:engine ─────│     Surveys      │
│  (maintenance)  │                      │ (active, no L5)  │
└─────────────────┘                      └──────────────────┘

Absolute URL coupling (keep after split):
  Footer / About / sameAs / partner service links
  (mainline-group + config.partnerBaseUrl)

No TS imports between verticals.
No shared CMS. No shared auth.
```

| Coupling | Shared after split? | Owner |
|----------|---------------------|-------|
| Engine templates + locations | Yes (package/vendor) | Platform |
| Mainline Group URLs | Config/env | Each product |
| Twilio implementation | Decide | GW today; optional per product |
| Marketplace/Neon/Stripe | No | Groundworks |
| UI shadcn trees | No (copies) | Each product |
| Root image scripts | Copy/filter | Each product |
| Sister promotional links | Absolute URLs | Each product |

---

## 10. Success criteria for “copy is low risk”

Phase 0 is complete when:

1. This document exists and is the checklist for Phase 1.
2. Cross-vertical **code** imports remain zero.
3. Groundworks-only engine modules are **labelled** for extraction.
4. Drain-biased shared defaults are reduced where safe (`imageAlt`).
5. Teams know the **manual attention list** (§8) before cutting a repo.

**Next concrete action (Phase 1 kickoff):** choose engine packaging (vendor vs private npm), create the Groundworks repo from a filtered copy, green the production build, then cut Vercel over with env parity — without deleting Access/Surveys from the residual monorepo until Access Phase 2.

---

*End of Phase 0 audit. Do not create repositories or rename routes until Phase 1 is explicitly started.*
