# Mainline brand refocus — implementation reference

Phase 1 code changes are specified in the Cursor plan `mainline_brand_refocus`. This file mirrors rules for agents when `AGENTS.md` cannot be edited in the current session.

## Brand tiers (`engine/data/mainline-group.ts`)

| Tier | Verticals |
|------|-----------|
| `active` | groundworks, surveys |
| `maintenance` | access |

## Import rules

- **Footers / About (promo):** `verticals/{v}/lib/groupPresence.ts` → `getMainlineGroupFooterLinks`, `getMainlineGroupAboutPromotion`, `getMainlineGroupFooterSectionLabel`
- **Layout `sameAs`:** `mainlineGroupLinksForSite(verticalConfig.baseUrl)` — all division domains
- **Cross-domain URLs:** `getMainlineDivisionBaseUrl("surveys" | "groundworks")` — not `MAINLINE_GROUP_DIVISIONS.find(...)`

## Footer link order

| Site | Links |
|------|--------|
| groundworks | Groundworks → Surveys |
| surveys | Surveys → Groundworks |
| access | Access → Groundworks → Surveys |

## About pages

- **Groundworks / Surveys:** two-business section only; no Access cards
- **Access:** remove Mainline Group section and `GroupFooter` entirely

## Active cross-links

Groundworks ↔ Surveys only on operating sites. No new promo to mainlineaccess.co.uk from Groundworks or Surveys.

## Phase 2 (this repo state)

Documentation only: [`COMMERCIAL-PLATFORM.md`](./COMMERCIAL-PLATFORM.md). No API, form, or schema changes until lead volume justifies a lead store or portal.
