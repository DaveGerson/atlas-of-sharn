# Maintaining and Updating the *Atlas of Sharn*

## 1. Repository and File Layout

The Atlas is a **Vite 8 + TypeScript (strict) + precompiled Tailwind 3** single-page app in the `DaveGerson/atlas-of-sharn` repository. Pushing to `main` runs GitHub Actions, which builds `dist/` and deploys it to GitHub Pages. It is **open canon**: no DM/Player split, no hidden data, no `?dm=1` mode.

| Path | Role | Notes |
| --- | --- | --- |
| [`index.html`](./index.html) | Vite entry shell | Markup only: header, `#viewMetro`, `#viewMap`, `#viewWeb`, `#viewElevation`, `#sideDrawer`, `#folioModal`, `#locationModal`. No inline scripts/styles, no Tailwind CDN. |
| [`src/main.ts`](./src/main.ts) | Application entry | Imports `./styles/main.css`; `registerHooks`; `Object.assign(window, shellHandlers, templateHandlers)` for inline `on*` attributes; `window.__ATLAS__` (read by the audit); keyboard shortcuts; URL bootstrap. |
| [`src/types/atlas.ts`](./src/types/atlas.ts) | Shared types | `District`, `Faction`, `Npc`, `LocationSummary`, `MajorLocationDossier`, `PowerWebLink`, `AtlasState`, `AtlasWindowHandlers`, etc. Use `import type`. |
| [`src/data/`](./src/data/) | Canon data | `regions`, `districts` (97), `locations-index` (210 + resolvers), `locations-major` (36 dossiers, **lazy**), `factions` (34 + 14 foreign powers), `npcs` (138), `power-web` (79), `almanac` (calendar, 11 needs, 12 enclaves, 35 rumors), `gazetteers` (5 volumes). |
| [`src/views/`](./src/views/) | UI | `metro-map`, `plateau-map`, `cutaway`, `power-web`, `drawer`, `location-modals`, `folio`. Each SVG view self-registers its renderer in `appHooks` on import. |
| [`src/state/`](./src/state/) | State | `store.ts` (`state`, theme/folio persistence, share links, `safeStorage*`), `hooks.ts` (cross-module hook registry; avoids import cycles). |
| [`src/utils/`](./src/utils/) | Helpers | `dom.ts` (`esc`, `escapeAttr`, `escapeJsSingle`, `jsArg`, theme, tooltips), `selectors.ts` (search/location index). |
| [`src/styles/`](./src/styles/) | CSS | `main.css` (tokens, `.atlas-*`, Tailwind layers; utilities last) `@import`s `location-modals.css` (`--loc-*`, cards, modals, `.loc-canon-callout`). |
| [`scripts/validate-data.mjs`](./scripts/validate-data.mjs) | Data validator | `npm run validate`: counts, referential integrity, symmetry, SCoT citations, no DM/Player remnants. |
| [`scripts/chrome_audit.mjs`](./scripts/chrome_audit.mjs) | E2E audit | `npm run audit`: static `dist/` checks + headless Chrome CDP assertions against the built site; PNGs to `.audit-out/`. |
| [`vite.config.ts`](./vite.config.ts) | Build config | `base: './'`; guard plugin fails the build if `locations-major.ts` lands in an eager chunk. |
| `tailwind.config.ts`, `postcss.config.cjs`, `tsconfig.json` | Tooling | Tailwind scans `./index.html` and `./src/**`. |
| [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml) | CI/CD | `npm ci` → typecheck → validate → build → upload `dist/` → deploy to Pages. |
| [`docs/location-ui-design-spec.md`](./docs/location-ui-design-spec.md) | UI spec | DOM and accessibility contract for cards, modals and the picker. |
| [`DEPLOY_TO_GOOGLE_SITES.md`](./DEPLOY_TO_GOOGLE_SITES.md), `google_sites_embed_snippet.html` | Embeds | Google Sites `?embed=1` iframe setup. |
| [`apps_script/`](./apps_script/) | Archived | Legacy Apps Script wrapper for the retired single-file build. Do not use. |
| `dist/`, `node_modules/`, `.audit-out/` | Generated | Gitignored. |

- **Live URL:** `https://davegerson.github.io/atlas-of-sharn/`
- **Google Sites Embed URL:** `https://davegerson.github.io/atlas-of-sharn/?embed=1`

> Any push to `origin/main` rebuilds GitHub Pages and updates Google Sites pages embedded **By URL** within ~1–2 minutes. No re-embedding is needed.

---

## 2. Architecture Notes

- **Bundles (`npm run build`):** `dist/index.html`, `dist/assets/index-*.css` (precompiled Tailwind + editorial CSS), `dist/assets/index-*.js` (entry, ~0.9 MB: all 97 districts, 34 factions, 138 NPCs, 210 location summaries), and `dist/assets/locations-major-*.js` (~100 kB, the 36 Major dossiers).
- **Lazy Major dossiers:** `openLocationModal()` paints a Major overview from the eager `LocationSummary`, then `await loadMajorDossier(key)` (`src/data/locations-index.ts`, a dynamic `import('./locations-major')`) fills wings, services, access and Canon Notes. Never statically import `locations-major.ts`; the build guard and the audit both enforce it.
- **Inline handlers:** `index.html` and template strings still use `onclick="fn(...)"`. Every such function must be listed in `shellHandlers` (static HTML) or `templateHandlers` (template strings) in `src/main.ts`. Encode arguments with `jsArg()` / `escapeJsSingle()`.
- **Cross-module calls:** views call each other through `appHooks` (`src/state/hooks.ts`), not direct imports. `main.ts` registers the drawer, modal and folio hooks.
- **Escaping:** interpolate untrusted or data-driven text only via `esc` / `escapeAttr` (HTML/attributes) and `jsArg` / `escapeJsSingle` (inline-handler arguments).
- **Persistence:** `localStorage` keys `sharn_atlas_theme` and `sharn_canon_folio_v1`, always through `safeStorageGet` / `safeStorageSet` (sandboxed iframes throw).

---

## 3. Open Canon: Canon Notes & Intrigue

Everything the book says is shown openly. What older versions hid behind a DM toggle is now ordinary data:

- **`canonNotes`** on a Minor location (`LocationSummary`) or Major dossier (`MajorLocationDossier`) and **`canonNote`** on an `Npc` render as **Canon Notes & Intrigue** (`.loc-canon-callout`, amber wash, always visible in light and dark). Omit the field when there is nothing to say.
- Factions such as *The Aurum*, *Dreaming Dark*, *Lords of Dust*, *Order of the Emerald Claw*, *Children of Winter*, and *Cults of the Dragon Below* sit on the city Power Web (28 powers) and in the Codex (34 factions). The **Shadow & Conspiracies** filter pill is always available.
- The Cutaway shows canonical tags (`[Aurum]`, `[Boromar]`, `[Quori Mole]`, `[Tyrants Persona]`, lich Gath, the Darkeye note).
- Do **not** add `dmMode`, `dmOnly`, `dmSecrets`, `DM_ONLY_*`, `PUBLIC_*`, `.dm-only` or `.loc-dm-callout`. `npm run validate` fails on DM/Player remnants in `src/data/`, and the audit checks the DOM and CSS.
- A legacy `?dm=1` in an old bookmark is ignored.

---

## 4. Common Update Recipes

After any edit: `npm run check && npm run audit` (see §6).

### Editing a District, Venue, or Rumor
1. **District fields:** edit the record in `src/data/districts.ts` (`blurb`, `firstImpression`, `namedTowers`, `buildings`, `loreNotes`, `scotRef`, `page`, `districtType`). `metroCoords` are precomputed; change them only if the polygon or station layout moves.
2. **Census integrity:** `namedTowers` / `buildings` are the allow-list for synthesized `tower::` / `building::` modals. A name that is not in the district's lists will be rejected on purpose.
3. **Location modals & *Sharn: City of Towers* (`SCoT`) citations:**
   - **Minor venue** (`LOCATIONS` in `src/data/locations-index.ts`): `key: "${districtId}::${venueName}"`, `tier: "minor"`, `name`, `subtitle`, `districtId`, `category`, `catKey`, `scotRef` (`chapter`, `section`, `pages`, `shortLabel`, `ledgerLabel`, `label`), `summary`, `atmosphere`, `services`, `npcIds`, `factionIds`, `hooks`, `canonNotes?`, `standalone?`.
   - **Major institution:** add the summary to `LOCATIONS` (`key` = slug such as `morgrave-university`, `tier: "major"`) **and** the dossier to `MAJOR_DOSSIERS` in `src/data/locations-major.ts` (`architecture`, `wings` with per-wing `scotPage`, `services`, `accessNote`, `hooks`, `canonNotes`). Both must exist.
   - **Aliases & pins:** register alternate SCoT spellings in `VENUE_ALIASES`, bind map pins in `MAP_PIN_TARGETS["${districtId}::${pinLabel}"]` (a pin with 2+ targets opens the picker), and bind named towers to standalone locations in `TOWER_MATCHES`.
   - Visitor-need citations are derived in `VISITOR_NEED_CITATIONS` from `VISITOR_NEEDS[*].scotRef`.
   - Update totals only if counts change: `npm run validate` pins 97 / 210 (36 + 174) / 34 / 138 / 79.
4. **Street rumors:** add `{ districtIds: ['...'], source: 'Tavern Talk', text: '...', page: '...' }` to `CANON_RUMORS` in `src/data/almanac.ts`.
5. **Key map pin:** add to `MAP_ICONS` (`type` is one of `watch`, `tavern`, `magic`, `temple`, `market`, `transit`, `underworld`; `dx`/`dy` offset from the district centroid) and bind its targets in `MAP_PIN_TARGETS`.

### Adding or Updating an NPC
1. Add an entry to `NPCS` (`src/data/npcs.ts`) with a unique kebab-case `id`, valid `districtId`, `factionIds`, `role` (`Council & Crown`, `Houses & Guilds`, `Foreign Envoys & Spies`, `Law & Faith`, `Underworld`, `Merchants & Hosts`, or `Shadow & Threats`), `title`, `statline`, `location`, `summary`, `page`, and optional `canonNote`.
2. Link the NPC from relevant locations via `npcIds` and from `ForeignPower.envoyIds` for embassies.

### Adding a Faction or Updating the Power Web
1. Add the faction to `FACTIONS` (`src/data/factions.ts`: `id`, `name`, `category` such as `Dragonmarked Houses`, `Academies & Guilds`, `Government & Law`, `Organized Crime`, or `Shadow & Faith`; `hqDistrictId`, `territoryIds`, `summary`, `operations`, `allies`, `rivals`, `color`, `page`). For a Dragonmarked House, add the ID to `DRAGONMARKED_HOUSE_IDS` (and to `SHARN_CITY_HOUSE_IDS` if it also belongs in the city-board stakeholder panel).
2. Keep `allies` and `rivals` **symmetric** and register every bond in `POWER_WEB_LINKS` (`src/data/power-web.ts`) with an alphabetical key `"${a}--${b}:ally"` or `"${a}--${b}:rival"` and value `{ tag, ref, note }` (`ref` is the book citation shown in the ledger).
3. Place the node in `src/views/power-web.ts`: `HOUSE_SEEDS` / `HOUSE_ZONE_BOUNDS` for the **Dragonmarked Houses & Intrigue** board (13 Houses, 19 bonds) and/or `CITY_SEEDS` / `CITY_ZONE_BOUNDS` for the **Sharn City Powers** board (28 powers, 60 bonds, zones listed in `CITY_ZONES_*`).

### Editing the Living Calendar or Gazetteer Volumes
- **Calendar:** edit `CALENDAR_EVENTS` (`id`, `date`, `name`, `category`, `summary`, `districtIds`, `color`, `page`). The holiday dropdowns derive from it (15 events + "Year-Round" = 16 options).
- **Curated folios:** edit `GAZETTEER_VOLUMES` in `src/data/gazetteers.ts` (`grand-tour`, `governance-law`, `visitors-life`, `embassies-shadows`, `history-goods-depths`). Every `districts`, `factions`, and `npcs` id must exist; `npm run validate` checks it.

---

## 5. Supported URL Query Parameters

Combine parameters freely on either the standalone URL or `/?embed=1`:

| Parameter | Values | Effect |
| --- | --- | --- |
| `view` | `map`, `elevation`, `metro`, `web` | Opens the app directly on Plateau Map (default), Skyline Cutaway, Transit Map, or Power Web. |
| `board` | `city` (default), `houses` | Selects **Sharn City Powers** or **Dragonmarked Houses & Intrigue** on the Power Web. |
| `district` | Any district ID (e.g. `university-district`, `twelve-pillars`) | Selects that district, sets its tier/quarter, and opens its dossier. |
| `loc` (or `location`) | Location key (e.g. `morgrave-university`, `clifftop::The Drunken Dragon`, or a census item `tower::<districtId>::<name>` / `building::<districtId>::<name>`) | Selects the parent district and opens `#locationModal` on that dossier. Unknown keys and census names not in the district's lists are ignored. |
| `faction` (or `webFocus`) | Any faction ID (e.g. `city-council`, `house-cannith`) | Pre-focuses the Power Web (pair with `&view=web`). Auto-switches to `board=houses` for Dragonmarked Houses unless `board=` is given. |
| `link` | Canonical bond key (e.g. `boromar-clan--city-council:ally`) | Pre-pins that bond. Auto-switches to `board=houses` if both endpoints are Dragonmarked Houses unless `board=` is set. |
| `theme` | `light` (default), `dark` | Forces Alabaster Paper or Night Graphite, overriding the saved preference. |
| `embed` | `1` | Compact Google Sites iframe mode (`html.atlas-embedded`). |
| `folio` | `1` | Opens the Gazetteer Folio reader on startup. |

`dm` is **not** a parameter. Copy Link (`getShareableAtlasUrl()`, `copyLocationShareLink()`) builds `?district=` / `?loc=` (+ `theme=dark`) links with no mode flags.

---

## 6. Testing, Previewing, and Deploying

Run from the repository root (Node >= 20.19, `python3`, Google Chrome).

### 1. Develop & Preview
```bash
npm ci               # first time / after lockfile changes
npm run dev          # Vite dev server (HMR) at http://localhost:5173/
npm run preview      # serve the production build from dist/
```
Avoid `file://` (module scripts and fonts need HTTP).

### 2. Quality Gate
```bash
npm run check        # tsc --noEmit  →  validate-data  →  vite build
npm run audit        # E2E against dist/ (requires the build above)
```
`npm run audit`:
1. Statically checks `dist/`: `index.html` exists (otherwise exits non-zero with a hint to run `npm run build`), no `cdn.tailwindcss.com`, a precompiled `assets/index-*.css`, a separate `assets/locations-major-*.js` that is absent from the entry bundle.
2. Serves `dist/` via `python3 -m http.server`, drives headless Chrome over CDP with `Network.enable` set before the first navigation, and asserts **zero console errors, uncaught exceptions and failed requests** while covering: boot counts (97 / 34 / 138 / 210 / 79) and no `#dmModeBadge` / "Unlock DM Secrets" / `.dm-only`; the lazy chunk is not requested at boot and is fetched when `morgrave-university` opens; Plateau Map items with `data-scot-ref`; search + XSS escaping; Cutaway (97 districts, canonical tags); both Power Web boards (28/60 and 13/19, SCoT refs, filters, cross-board focus); all four Codex tabs; Minor and Major modals in light and dark; pin picker, synthesized tower/building modals, spoofed `?loc=` rejection, `?loc=` and legacy `?dm=1` deep links; all 5 folio volumes and the `/` shortcut guard; and a 390×844 mobile pass.
3. Writes PNGs to gitignored `.audit-out/`, including the hero shots `v2_01_plateau_map_light.png`, `v2_02_power_web_city.png`, `v2_03_major_modal_light.png`, `v2_04_major_modal_dark.png`, `v2_05_mobile_major_modal.png`. Open them after any CSS or layout change and look for Tailwind purge regressions, clipping, and overlap.

Environment overrides: `CHROME_BIN`, `AUDIT_PORT`, `AUDIT_DBG_PORT`, `AUDIT_OUT_DIR`, `AUDIT_BRAIN_DIR` (also copy the `v2_*` shots there).

> Mobile emulation note: the audit uses `mobile: false` at 390×844. Chrome's `mobile: true` mode inflates `innerWidth` / `innerHeight` (397 / 858 even for an empty page), which would make the overflow checks meaningless.

### 3. Commit and Publish to GitHub Pages
Stage files explicitly (never `git add -A`), commit, and push to `main`:

```bash
git status --short && \
git add src/data/factions.ts src/views/power-web.ts && \
git commit -m "Describe your update" && \
git push origin main
```

The `Deploy Atlas of Sharn to GitHub Pages` workflow builds and publishes `dist/`. In the GitHub repository, **Settings → Pages → Build and deployment → Source** must be **GitHub Actions**. Verify:

```bash
gh run list --workflow deploy-pages.yml --limit 1
curl -sI https://davegerson.github.io/atlas-of-sharn/ | head -n 5
```

If the run is `completed / success` and the URL returns `HTTP/2 200`, both the public site and any Google Sites page embedded **By URL** (`?embed=1`) are live.
