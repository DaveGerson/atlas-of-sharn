# Agents Guide — Atlas of Sharn

Zero-build modular static interactive atlas for *Sharn: City of Towers*, hosted directly from `main` on GitHub Pages (`https://davegerson.github.io/atlas-of-sharn/`). There is no bundler, build step, or package manifest.

## Canonical Files & Context Pointers

- **`index.html`** — Entrypoint HTML, core layout/design tokens, SVG map/cutaway/web views, district/faction/NPC datasets, and bootstrap (`window.onload`).
- **`styles/location-modals.css`** — Editorial Brass-and-Alabaster stylesheet for Major/Minor location item cards, tower/building census pills, visitor need price ledgers, and `#locationModal` / `#locationDialog` variants (`minor`, `major`, `picker`).
- **`data/locations-canon.js`** — Canonical location & *Sharn: City of Towers* (`SCoT`) citation database (`window.SHARN_LOCATIONS_CANON`: `districtCitations`, `visitorNeedCitations`, `majorLocations`, `minorLocations`, `venueKeyIndex`, `mapPinTargets`, `mapPinPublicTargets`, `towerMatches`, and lookup helpers).
- **`js/location-modals.js`** — Modular location item renderers (`renderLocationItemCard`, `renderTowerPill`, `renderBuildingChip`, `renderVisitorNeedCard`, `renderSearchLocationRow`), Minor/Major/Picker modal engine, keyboard focus trap, cross-navigation, and `?loc=` deep-linking.
- **`docs/location-ui-design-spec.md`** — UI/UX design specification for location cards, category glyphs, modal variants, ARIA/keyboard rules, and Player-Safe DOM omission.
- **`MAINTENANCE.md`** — Read before editing `DISTRICTS`, `FACTIONS`, `NPCS`, `POWER_WEB_LINKS`, `GAZETTEER_VOLUMES`, `SHARN_LOCATIONS_CANON`, URL query parameters (`?loc=`, `?district=`, etc.), or Player-Safe projection tables (`PUBLIC_*`, `DM_ONLY_*`).
- **`DEPLOY_TO_GOOGLE_SITES.md`** — Read when modifying Google Sites iframe integration (`?embed=1`, `google_sites_embed_snippet.html`) or `apps_script/`.
- **`scripts/chrome_audit.mjs`** — End-to-end JS syntax, headless Chrome UI, and Player-Safe leak verification script.

## Non-Negotiable Invariants

1. **Player-Safe by Default (`state.dmMode = false`):** Every player-facing renderer (`matchesSearch`, `renderDistrictDetail`, `renderRegionLore`, `renderDirectory`, `renderCodex`, `renderPowerWeb`, `renderWebLinkLedger`, `renderFolioContent`, `buildFolioMarkdown`, `js/location-modals.js`, hover tooltips) must read projected data through `getPublic*` / `getVisible*` / `getProjectedLocation` / `DM_ONLY_*` guards—never raw secrets (`SCOT_DETAILS`, `FACTIONS`, `NPCS`, `POWER_WEB_LINKS`, `GAZETTEER_VOLUMES`, or `dmSecrets` / `dmSubtitle` / `dmOnly` location entries). In Player Mode, `.loc-dm-callout` is omitted from the DOM completely and `dmOnly` `?loc=` deep-links are ignored. Both `getShareableAtlasUrl()` and `copyLocationShareLink()` strip `dm` from copied links.
2. **Power Web Separation:** Inter-house bonds belong on `board=houses` (**Dragonmarked Houses & Intrigue**, 13 Houses, 19 bonds). City-to-City and House-to-City bonds belong on `board=city` (**Sharn City Powers**, 22 public / 28 DM nodes including the 7 `SHARN_CITY_HOUSE_IDS` stakeholders in their own zone panel separate from Academies & Guilds). Keep `FACTIONS` `allies`/`rivals` symmetric and register every bond alphabetically in `POWER_WEB_LINKS`.
3. **Sandbox-Safe State & Assets:** Wrap any `localStorage` access in `try/catch` (`safeStorageGet`/`safeStorageSet`) so third-party Google Sites iframes never throw. Keep `.audit-out/` gitignored; never add `*.pdf` or `.env*` files.

## Verification & Git Workflow

Run the full check from the repository root after editing `index.html`, `styles/`, `data/`, or `js/`:

```bash
node scripts/chrome_audit.mjs
```

Screenshots render into gitignored `.audit-out/`. Inspect Power Web or Cutaway PNGs when changing layout coordinates or SVG rendering. Stage modified files explicitly by name (`git add index.html styles/location-modals.css data/locations-canon.js js/location-modals.js ...`) and push to `origin/main` to publish live to GitHub Pages.
