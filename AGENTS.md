# Agents Guide: Atlas of Sharn

Open-canon interactive atlas for *Sharn: City of Towers* (SCoT), built with **Vite 8 + TypeScript (strict) + precompiled Tailwind 3** and published by **GitHub Actions to GitHub Pages** (`https://davegerson.github.io/atlas-of-sharn/`). Every district, faction, NPC, location and Canon Note is visible to every visitor. There is no DM/Player split.

## Canonical Files & Context Pointers

- **`index.html`**: Vite entry shell only (markup, `#viewMap` / `#viewElevation` / `#viewMetro` / `#viewWeb`, `#sideDrawer`, `#folioModal`, `#locationModal`). No inline `<script>`, no inline `<style>`, no Tailwind CDN. Ends with `<script type="module" src="/src/main.ts">`.
- **`src/main.ts`**: Imports `./styles/main.css`, registers hooks, publishes inline-handler functions on `window`, exposes `window.__ATLAS__` (used by the audit), and boots from URL params.
- **`src/data/`**: Typed datasets: `regions`, `districts` (97), `locations-index` (210 locations + resolvers + `loadMajorDossier`), `locations-major` (36 dossiers, **lazy**), `factions` (34), `npcs` (138), `power-web` (79 bonds), `almanac`, `gazetteers` (5 volumes).
- **`src/views/`**: `metro-map`, `plateau-map`, `cutaway`, `power-web`, `drawer` (District/Region/Codex/Directory/Almanac panels, search, calendar), `location-modals` (Minor/Major/Picker/synthesized modals, deep links), `folio`.
- **`src/state/`** (`store.ts` runtime `state`, `hooks.ts` cross-module hook registry), **`src/utils/`** (`dom.ts` escaping/theme/tooltips, `selectors.ts` search index), **`src/types/atlas.ts`** (all shared types).
- **`src/styles/`**: `main.css` (tokens, `.atlas-*` components, Tailwind layers) `@import`s `location-modals.css` (`--loc-*` tokens, item cards, modals, `.loc-canon-callout`).
- **`scripts/validate-data.mjs`**: Schema/canon validator for `src/data/*` (`npm run validate`). **`scripts/chrome_audit.mjs`**: E2E audit of the built `dist/` (`npm run audit`).
- **`docs/location-ui-design-spec.md`**: DOM/UX spec for location cards, modals, picker, and accessibility.
- **`MAINTENANCE.md`**: Read before editing data, adding a faction/NPC/location, changing URL params, or deploying. **`DEPLOY_TO_GOOGLE_SITES.md`**: Read for Google Sites embeds (`?embed=1`).

## Non-Negotiable Invariants

1. **Open canon.** Never reintroduce `state.dmMode`, `?dm=1` handling, `.dm-only`, `.loc-dm-callout`, `getPublic*` / `getVisible*` projections, `DM_ONLY_*` / `PUBLIC_*` tables, `dmOnly` / `dmSecrets` fields, `#dmModeBadge`, or "Unlock DM Secrets". Hidden-hand lore is called **Canon Notes & Intrigue** (`canonNotes` / `canonNote`) and renders in `.loc-canon-callout` with its SCoT citation. A legacy `?dm=1` is ignored.
2. **Lazy Major dossiers.** `src/data/locations-major.ts` must stay a separate chunk (`dist/assets/locations-major-*.js`). Reach it only via `await loadMajorDossier(key)`; never `import` it statically. `vite.config.ts` fails the build if it lands in an eager chunk, and the audit proves it is not requested at boot.
3. **Every location carries a SCoT citation.** All item cards, tower pills, building chips, needs cards and modal footers expose `data-scot-ref`. Keep `ScotCitation` (`ledgerLabel`, `label`) complete when adding data.
4. **Power Web separation.** Inter-house bonds belong on `board=houses` (13 Houses, 19 bonds). City-to-City and House-to-City bonds belong on `board=city` (28 powers, 60 bonds, including the 7 `SHARN_CITY_HOUSE_IDS` in their own zone). Keep `allies` / `rivals` symmetric and register every bond in `POWER_WEB_LINKS` under an alphabetical `a--b:ally|rival` key.
5. **Escape everything.** Interpolate dynamic text into HTML only through `esc` / `escapeAttr` / `escapeJsSingle` / `jsArg` (`src/utils/dom.ts`). Census tower/building keys (`tower::` / `building::`) must match the district's `namedTowers` / `buildings`; spoofed keys are rejected.
6. **Inline handlers need `window` publication.** Static `on*` attributes in `index.html` and template strings call globals; add any new handler to `shellHandlers` / `templateHandlers` in `src/main.ts`. Avoid cross-view imports: call through `appHooks` (`src/state/hooks.ts`).
7. **Sandbox-safe state & assets.** Wrap `localStorage` in `safeStorageGet` / `safeStorageSet` (Google Sites iframes). Use `import type` for types (`verbatimModuleSyntax`). Keep `dist/`, `node_modules/`, and `.audit-out/` gitignored; never commit `*.pdf` or `.env*`.

## Verification & Git Workflow

From the repository root (Node >= 20.19):

```bash
npm ci                       # first time
npm run check                # tsc --noEmit + data validation + vite build
npm run audit                # headless Chrome E2E against dist/ (needs a prior build)
```

`npm run audit` serves `dist/` with `python3 -m http.server`, asserts 0 console errors / uncaught exceptions, and writes PNGs to gitignored `.audit-out/` (inspect them after layout or CSS changes). If `dist/index.html` is missing it exits non-zero and tells you to run `npm run build`. Set `CHROME_BIN` if Chrome is not at `/usr/bin/google-chrome`, and `AUDIT_BRAIN_DIR` to also copy the five `v2_*` hero shots elsewhere.

Stage files explicitly by name (`git add src/data/factions.ts ...`), never `git add -A`. Pushing to `origin/main` triggers `.github/workflows/deploy-pages.yml` (npm ci, typecheck, validate, build, upload `dist/`, deploy).
