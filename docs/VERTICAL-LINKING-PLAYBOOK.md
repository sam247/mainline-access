# Vertical linking playbook

This document describes how verticals in the local-lead-engine monorepo cross-link to each other.

**Operating group:** Mainline Groundworks and Mainline Surveys are the primary delivery businesses. Cross-promotion between these two sites is encouraged where contextually relevant.

**Preserved assets (no active cross-sell from operating sites):**

- **Mainline Access** (maintenance) — live and indexable; standalone; not promoted from Groundworks or Surveys

Do not add new promotional links from Groundworks or Surveys to `mainlineaccess.co.uk`.

---

## Rules

1. **Active cross-links are Groundworks ↔ Surveys only.** Use absolute URLs and config-driven partner base URLs (`getMainlineDivisionBaseUrl` or vertical `config.ts` partner paths).
2. **Links must be contextual** — natural sentences on service or overview content, not generic “partner sites” blocks.
3. **Group footers** use `verticals/{vertical}/lib/groupPresence.ts` → `getMainlineGroupFooterLinks` (see AGENTS.md). Do not import `mainlineGroupLinksForSite` in Footer/About except layout `sameAs`.
4. **Access** does not receive promotional links from other verticals; its About page does not include group division grids.

---

## Example patterns (operating group)

### Groundworks → Surveys

- **When:** Pre-construction, setting out, or utility mapping before groundworks.
- **Example:** “Larger construction projects may require a [topographical or utility survey](https://mainlinesurveys.co.uk/services/topographical-survey) before groundworks begin.”
- **Destination:** mainlinesurveys.co.uk

### Surveys → Groundworks

- **When:** Structural enabling, foundations, or civils after survey deliverables.
- **Example:** “Where structural groundworks or foundations are required after survey, see [Mainline Groundworks](https://mainlinegroundworks.co.uk/services/groundworks-contractors).”
- **Destination:** mainlinegroundworks.co.uk

### Surveys — drain-adjacent copy (stay on Surveys)

- **When:** Drainage survey *information* on the Surveys site (legacy drain-themed URLs).
- **Prefer internal links** (e.g. `/do-i-need-a-drain-survey`, survey guides) rather than outbound links to retired drainage domains.

---

## Deprecated patterns (do not add on Groundworks or Surveys)

- Surveys → Access or Groundworks → Access as **new** promotional cross-links
- “Multiple specialist divisions” or equal-weight group lists in marketing copy
- Footer or About links to Access from Groundworks or Surveys

Existing indexed content is not bulk-rewritten; this playbook governs **new and promotional** coupling only.

---

## Implementation checklist (Groundworks or Surveys)

- [ ] `lib/groupPresence.ts` exports `footerGroupLinks` and `footerGroupSectionLabel` (no direct `mainline-group` imports in Footer/About).
- [ ] `crossVerticalLinks` in `config.ts` points only to the other operating vertical (or is empty).
- [ ] Service detail / ecosystem appendix links use `getMainlineDivisionBaseUrl("surveys" | "groundworks")` where cross-domain URLs are needed.
- [ ] No outbound promo to maintenance domains.

---

## Reference: vertical IDs, tiers, and domains

| verticalId   | Site name            | Tier          | Domain                    |
|--------------|----------------------|---------------|---------------------------|
| groundworks  | Mainline Groundworks | active        | mainlinegroundworks.co.uk |
| surveys      | Mainline Surveys     | active        | mainlinesurveys.co.uk     |
| access       | Mainline Access      | maintenance   | mainlineaccess.co.uk      |

Use `verticalId` in analytics, reporting, and lead source fields.

See also [`COMMERCIAL-PLATFORM.md`](./COMMERCIAL-PLATFORM.md) for future commercial evolution (documentation only).
