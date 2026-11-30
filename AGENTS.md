# Agents Guide — Atlas of Sharn

Static single-file interactive atlas for *Sharn: City of Towers*, hosted directly from `main` on GitHub Pages (`https://davegerson.github.io/atlas-of-sharn/`). There is no build step, bundler, or package manifest.

## Canonical Files & Context Pointers

- **`index.html`** — Canonical single-file HTML/CSS/JS application (~17,411 lines). Make all runtime and dataset edits directly here.
- **`MAINTENANCE.md`** — Read before editing `DISTRICTS`, `FACTIONS`, `NPCS`, `POWER_WEB_LINKS`, `GAZETTEER_VOLUMES`, URL query parameters, or Player-Safe projection tables (`PUBLIC_*`, `DM_ONLY_*`).
- **`DEPLOY_TO_GOOGLE_SITES.md`** — Read when modifying Google Sites iframe integration (`?embed=1`, `google_sites_embed_snippet.html`) or `apps_script/`.
- **`scripts/chrome_audit.mjs`** — End-to-end JS syntax, headless Chrome UI, and Player-Safe leak verification script.

## Non-Negotiable Invariants

1. **Player-Safe by Default (`state.dmMode = false`):** Every player-facing renderer (`matchesSearch`, `renderDistrictDetail`, `renderRegionLore`, `renderDirectory`, `renderCodex`, `renderPowerWeb`, `renderWebLinkLedger`, `renderFolioContent`, `buildFolioMarkdown`, hover tooltips) must read projected data through `getPublic*` / `getVisible*` / `DM_ONLY_*` guards—never raw secrets (`SCOT_DETAILS`, `FACTIONS`, `NPCS`, `POWER_WEB_LINKS`, `GAZETTEER_VOLUMES`). `getShareableAtlasUrl()` strips `dm` from copied links.
2. **Power Web Separation:** Inter-house bonds belong on `board=houses` (**Dragonmarked Houses & Intrigue**, 13 Houses, 19 bonds). City-to-City and House-to-City bonds belong on `board=city` (**Sharn City Powers**, 22 public / 28 DM nodes including the 7 `SHARN_CITY_HOUSE_IDS` stakeholders in their own zone panel separate from Academies & Guilds). Keep `FACTIONS` `allies`/`rivals` symmetric and register every bond alphabetically in `POWER_WEB_LINKS`.
3. **Sandbox-Safe State & Assets:** Wrap any `localStorage` access in `try/catch` (`safeStorageGet`/`safeStorageSet`) so third-party Google Sites iframes never throw. Keep `.audit-out/` gitignored; never add `*.pdf` or `.env*` files.

## Verification & Git Workflow

Run the full check from the repository root after editing `index.html`:

```bash
node scripts/chrome_audit.mjs
```

Screenshots render into gitignored `.audit-out/`. Inspect Power Web or Cutaway PNGs when changing layout coordinates or SVG rendering. Stage modified files explicitly by name (`git add index.html ...`) and push to `origin/main` to publish live to GitHub Pages.
