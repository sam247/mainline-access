# Root scripts — Access repository

Access-only extract of the local-lead-engine monorepo.

**Default filter:** tooling resolves to `access` only (`scripts/lib/verticals.mjs`).

## Scripts retained

| Script | Purpose |
|--------|---------|
| `lib/verticals.mjs` | Vertical resolver |
| `blog-image-manifest.mjs` / `blog-place-images.mjs` | Blog image pipeline |
| `project-image-manifest.mjs` / `project-place-images.mjs` | Project image pipeline |
| `sync-assets-from-public.mjs` | Assets round-trip |
| `compress-public-images.mjs` | JPG compression |
| `verify-public-images.mjs` / `verify-unique-project-images.mjs` | Image checks |
| `generate-uk-coverage-map.mjs` | Coverage map data for engine |
| `gsc-striking-distance.mjs` | SEO striking-distance (`--vertical=access`) |

## Removed (not Access)

- `analyze-gsc-404s.mjs` (Groundworks)
- `verify-groundworks-discovery.mjs` (Groundworks)
- `vercel-ignore-build-surveys.sh` (Surveys)
- `verify-separation-invariants.mjs` (monorepo prep)

## npm scripts

```bash
npm run dev
npm run build
npm run start
```

All target `verticals-access`.
