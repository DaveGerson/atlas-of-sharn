# Maintaining and Updating the *Atlas of Sharn*

## 1. Repository and File Layout

The Atlas is a zero-build modular static web application hosted directly from the `DaveGerson/atlas-of-sharn` repository (`main` branch) on GitHub Pages.

| Path | Role | Notes |
| --- | --- | --- |
| [`index.html`](./index.html) | GitHub Pages entrypoint & core runtime | Core HTML shell (`#viewMap`, `#viewElevation`, `#viewMetro`, `#viewWeb`, `#sideDrawer`, `#folioModal`, `#locationModal`), design tokens, district/faction/NPC datasets, and bootstrap. |
| [`styles/location-modals.css`](./styles/location-modals.css) | Location UI & Modal stylesheet | Scoped `--loc-*` tokens, category pigments (`tavern`, `magic`, `temple`, `market`, `guild`, `watch`, `transit`, `underworld`, `landmark`), item cards, census pills, price ledgers, and Minor/Major/Picker modal layouts. |
| [`data/locations-canon.js`](./data/locations-canon.js) | Canonical Locations & SCoT Citations | Exposes `window.SHARN_LOCATIONS_CANON` (`districtCitations`, `visitorNeedCitations`, 36 `majorLocations`, 174 `minorLocations`, `venueKeyIndex`, `mapPinTargets`, `mapPinPublicTargets`, `towerMatches`, and lookup helpers). |
| [`js/location-modals.js`](./js/location-modals.js) | Modular Location Item & Modal Engine | Inline 16×16 SVG category/tower/building glyphs, item card/pill/ledger/search renderers, Minor/Major/Picker modal rendering, focus trap, cross-navigation, and `?loc=` deep-linking. |
| [`docs/location-ui-design-spec.md`](./docs/location-ui-design-spec.md) | Location UI & Modal Design Spec | Reference DOM specification, visual taxonomy, accessibility contract, and Player-Safe rules. |
| [`scripts/chrome_audit.mjs`](./scripts/chrome_audit.mjs) | Headless E2E & spoiler audit | Validates JS syntax, Player/DM/Mobile views, and Player-Safe leak checks; writes PNGs to `.audit-out/`. |
| [`MAINTENANCE.md`](./MAINTENANCE.md) | Developer reference | Section map, Player-Safe projection rules, update recipes, and deploy workflow. |
| [`AGENTS.md`](./AGENTS.md) / [`CLAUDE.md`](./CLAUDE.md) | Agent instructions | Concise invariants and validation workflow for coding agents in Orca worktrees. |
| [`DEPLOY_TO_GOOGLE_SITES.md`](./DEPLOY_TO_GOOGLE_SITES.md) | Google Sites embed reference | Covers URL embed, raw embed snippet, and Apps Script options. |
| [`apps_script/`](./apps_script/) | Google Apps Script mirror wrapper | Optional legacy wrapper if hosting via Apps Script instead of GitHub Pages. |

- **Live Player URL:** `https://davegerson.github.io/atlas-of-sharn/`
- **Live DM URL:** `https://davegerson.github.io/atlas-of-sharn/?dm=1`
- **Google Sites Embed URL:** `https://davegerson.github.io/atlas-of-sharn/?embed=1`

> Any push to `origin/main` updates GitHub Pages and Google Sites pages embedded **By URL** automatically within ~30–60 seconds. No re-embedding in Google Sites is needed.

---

## 2. Inside `index.html` & Companion Modules

Core shell markup, design tokens, SVG views, and district/faction/NPC datasets live in [`index.html`](./index.html), paired with [`styles/location-modals.css`](./styles/location-modals.css), [`data/locations-canon.js`](./data/locations-canon.js), and [`js/location-modals.js`](./js/location-modals.js). Key sections inside `index.html` appear in this order:

| Section | Symbol / Element | What It Controls |
| --- | --- | --- |
| Header, Canvas, Drawer & Modals | `<header>`, `#viewMetro`, `#viewMap`, `#viewWeb`, `#viewElevation`, `#sideDrawer`, `#folioModal`, `#locationModal` | Navigation tabs, search bar, lens/holiday dropdowns, canvas viewports, right sidebar (`District`, `Region`, `Codex`, `All 97`, `Almanac`), Gazetteer Folio print modal, and Location Dossier / Picker modal. |
| **1–1B** | `REGION_META`, `WARD_STATS` | Quarter colors, codes, population counts, social tiers, and ward-level personalities. |
| **2–2B** | `REGION_LORE`, `SCOT_DETAILS`, `DISTRICT_BLURBS` | Quarter essays, full venue/building/history entries per district, and 1-paragraph overview blurbs. |
| **3–3C** | `DISTRICTS`, `FACTIONS`, `NPCS`, `FOREIGN_POWERS` | Core datasets: 97 districts (`pts` polygons, `metroCoords`, `stratum`, `watch`), 34 factions (13 Dragonmarked Houses, 4 Academies & Guilds, 17 Crown/Syndicates/Shadow groups), 138 citizens, and 14 embassies/enclaves. |
| **3E–3F** | `MAP_ICONS`, `PUBLIC_DISTRICT_BLURBS`, `DM_ONLY_*`, `DM_ONLY_NAMED_TOWERS`, `SCOT_HIDDEN_BUILDINGS`, `PUBLIC_SCOT_BUILDING_REPLACEMENTS`, `getVisibleNamedTowers()`, `PUBLIC_*_OVERRIDES`, `applyDmMode()`, `toggleDmMode()` | Landmark map pins plus the Player-Safe vs. DM Mode projection layer and toggle helpers. |
| **4–4B** | `state`, `CALENDAR_EVENTS`, `VISITOR_NEEDS`, `CULTURAL_COMMUNITIES`, `CANON_RUMORS`, `REGION_FALLBACK_RUMORS` | Runtime state (`view: 'map'`, `dmMode: false` defaults), 15 Living Calendar holidays, everyday services/prices, cultural enclaves, and street rumors. |
| **5–8** | `renderMetroMap()`, `renderPlateauMap()`, `renderElevationView()` | Three interactive SVG views (Transit Map, Plateau Map, Skyline Cutaway) and shared theme/tooltip helpers. |
| **9–10** | `renderDistrictDetail()`, `renderRegionLore()`, `renderDirectory()`, `renderCodex()`, search & navigation handlers | Right-drawer panel renderers, quick-jump search (`matchesSearch`, `renderSearchQuickJump`, `jumpSearchItem`), and URL sharing (`getShareableAtlasUrl`). |
| **10C** | `POWER_WEB_LINKS`, `renderPowerWeb()`, `renderWebLinkLedger()` | Two-board alliance/rivalry web (`Sharn City Powers` & `Dragonmarked Houses & Intrigue`), cross-board focus links, and filterable citation ledger. |
| **10D** | `GAZETTEER_VOLUMES`, `loadGazetteerPreset()`, `renderFolioContent()`, `buildFolioMarkdown()` | Curated reference volumes (`I`–`IV` plus `Grand Tour`), HTML reader modal, print CSS, and `.md` export. |
| **11** | `window.onload` + `js/location-modals.js` | Parses query parameters (`?dm=1`, `?view=`, `?board=`, `?district=`, `?loc=`, `?faction=`, `?link=`, `?theme=`, `?folio=1`), applies DM/theme state, builds `LOCATION_INDEX`, renders all views, and opens any deep-linked Location Modal. |

---

## 3. Player-Safe Mode vs. DM View

By default, the atlas loads in **Player-Safe Mode** (`state.dmMode = false`):

- **Hidden factions (`DM_ONLY_FACTIONS`, 6 groups):** *The Aurum, Dreaming Dark, Lords of Dust, Order of the Emerald Claw, Children of Winter, Cults of the Dragon Below*. In Player Mode, the **Sharn City Powers** board shows **22 public powers** (15 public institutions/syndicates including street profiles for *House Tarkanan* and *The Tyrants*, plus the **7 Sharn-stakeholder Dragonmarked Houses** in `SHARN_CITY_HOUSE_IDS` inside their own zone panel separate from *Morgrave* and guilds, with internal moles, Dragon Towers / Shifting Hall safehouses, and covert `DM_ONLY_WEB_LINKS` deals redacted via `PUBLIC_FACTION_OVERRIDES` and `PUBLIC_NPC_OVERRIDES`) instead of all 28 powers, hiding those 6 conspiracies and `Hidden Conspiracies` filter pills. The **Dragonmarked Houses & Intrigue** board shows all **13 Dragonmarked Houses** (`DRAGONMARKED_HOUSE_IDS`) and their 19 inter-house bonds in both modes.
- **Hidden NPCs (`DM_ONLY_NPCS`, 14 figures) & Cover Personas (`PUBLIC_NPC_OVERRIDES`):** Undercover agents, monsters in disguise, and cult heads (such as *Tirashana, Gath, Zathara & Nethatar, Chyrassk, Calderus*) are omitted from Player Mode. Dual-role officials (*Bestan ir'Tonn, Kilk, Silaena Cazal, Maira ir'Talan, Sadran d'Deneith*, etc.) display public cover profiles without `Hidden Agenda` callouts or red secret indicators.
- **Scrubbed Venues, Towers, Buildings, Blurbs, Cutaway Tags & Rumors:** `DM_ONLY_VENUE_NAMES`, `PUBLIC_VENUE_OVERRIDES`, `DM_ONLY_NAMED_TOWERS`, `SCOT_HIDDEN_BUILDINGS`, `PUBLIC_SCOT_BUILDING_REPLACEMENTS`, `getVisibleNamedTowers()`, `PUBLIC_LORE_NOTES`, `PUBLIC_DISTRICTS_META`, `PUBLIC_DISTRICT_BLURBS`, `PUBLIC_WARD_OVERRIDES`, `PUBLIC_REGION_OVERRIDES`, `PUBLIC_FACTION_OVERRIDES`, `PUBLIC_WEB_LINKS`, `PUBLIC_MAP_ICON_OVERRIDES`, `PUBLIC_GAZETTEER_VOLUMES`, and `r.dmOnly` keep campaign plots, Cutaway `[Aurum]` / `[Boromar]` / `[Quori Mole]` / `[Tyrants Persona]` tags, Embassy espionage spoilers, and `SCoT pp.` citations hidden in Player Mode.
- **Unlocking Secrets:** Append `?dm=1` to any URL, or click **Unlock DM Secrets** at the bottom of the **Almanac** drawer tab (guarded by a confirmation prompt).
- **Safe Sharing:** `getShareableAtlasUrl()` explicitly deletes `dm` from query parameters (`params.delete('dm')`). Even when browsing in `?dm=1`, clicking **Copy Link** copies a Player-Safe URL.

### Revealing Secrets Over Time as Your Campaign Progresses

When your players uncover a conspiracy or NPC cover during play and you want the public map to reflect their discovery:

1. **Reveal a faction** (e.g., The Aurum or The Dreaming Dark): delete its ID from `DM_ONLY_FACTIONS`.
2. **Reveal an NPC or drop their cover:** remove their ID from `DM_ONLY_NPCS` or delete their entry from `PUBLIC_NPC_OVERRIDES` (edit `NPCS` if you want a partially updated summary without revealing all DM notes).
3. **Reveal a hidden venue, tower, blurb, or bond:** remove its entry from `DM_ONLY_VENUE_NAMES`, `DM_ONLY_WEB_LINKS`, `DM_ONLY_NAMED_TOWERS`, `PUBLIC_VENUE_OVERRIDES`, `PUBLIC_DISTRICT_BLURBS`, or `PUBLIC_WEB_LINKS`.
4. Never strip a secret from the base DM objects (`SCOT_DETAILS`, `NPCS`, `FACTIONS`, `POWER_WEB_LINKS`) unless you want to overwrite `?dm=1` canon as well.

---

## 4. Common Update Recipes

### Editing a District, Venue, or Rumor
1. **1-paragraph overview:** Update the district's key in `DISTRICT_BLURBS` (DM) and, if public-facing details differ, `PUBLIC_DISTRICT_BLURBS` (Player).
2. **Street impression, venues, named towers, buildings, or history:** Edit the district's entry in `SCOT_DETAILS`. Remember to mirror any public redactions in `DM_ONLY_VENUE_NAMES`, `PUBLIC_VENUE_OVERRIDES`, `DM_ONLY_NAMED_TOWERS`, `SCOT_HIDDEN_BUILDINGS`, `PUBLIC_SCOT_BUILDING_REPLACEMENTS`, or `PUBLIC_LORE_NOTES`.
3. **Major vs. Minor Location Modals & *Sharn: City of Towers* (`SCoT`) Citations ([`data/locations-canon.js`](./data/locations-canon.js)):**
   - **Major Institutions (`majorLocations[slug]`):** Iconic city landmarks and multi-wing complexes (e.g., `morgrave-university`, `kings-citadel`, `the-korranath`). Provide `slug`, `key`, `tier: "major"`, `name`, `subtitle`, `category`, `catKey`, `districtId`, `scotRef` (`chapter`, `section`, `pages`, `shortLabel`, `ledgerLabel`, `label`), `summary`, `architecture`, `wings` (with per-wing `scotPage`), `services`, `accessNote`, `npcIds`, `factionIds`, `hooks`, `dmSecrets`, and `dmOnly`.
   - **Minor Venues (`minorLocations["${districtId}::${venueName}"]`):** Taverns, shops, shrines, salons, and enclaves. Provide `key`, `tier: "minor"`, `name` (plus optional `publicName` for Player Mode), `subtitle` (plus optional `dmSubtitle` shown only in `?dm=1`), `districtId`, `category`, `catKey`, `scotRef`, `atmosphere`, `summary`, `services` / `pricing`, `npcIds`, `factionIds`, `hooks`, `dmSecrets`, and `dmOnly` (`true` hides the venue completely in Player Mode). Set `standalone: true` if the location is not already listed in `SCOT_DETAILS[districtId].venues`.
   - **Index & Pin Bindings:** Register `SCOT_DETAILS` name aliases (including `PUBLIC_VENUE_OVERRIDES` names) in `venueKeyIndex`, bind `MAP_ICONS` pins in `mapPinTargets` (and `mapPinPublicTargets` when a pin's public venue set differs), and bind named towers in `towerMatches`. District-level and `VISITOR_NEEDS` book citations live in `districtCitations[districtId]` and `visitorNeedCitations[needId]`.
4. **Street rumors:** Add `{ districtIds: ['...'], source: 'Tavern Talk', text: '...', dmOnly: true/false, page: '...' }` to `CANON_RUMORS`. Omit `dmOnly: true` for public rumors.
5. **Key map pin:** Edit `MAP_ICONS` (`type` must be one of `watch`, `tavern`, `magic`, `temple`, `market`, `transit`, `underworld`) and bind its target canonical location key(s) in `SHARN_LOCATIONS_CANON.mapPinTargets`. If the label contains secrets, map the public label in `PUBLIC_MAP_ICON_OVERRIDES` and public targets in `mapPinPublicTargets`.

### Adding or Updating an NPC
1. Add an entry inside `NPCS` with a unique kebab-case `id`, valid `districtId`, `factionIds` array, `role` (`Council & Crown`, `Houses & Guilds`, `Foreign Envoys & Spies`, `Law & Faith`, `Underworld`, `Merchants & Hosts`, or `Shadow & Threats`), `title`, `statline`, `location`, `summary`, and optional `secret`.
2. If the NPC is clandestine:
   - Hide completely in Player Mode by adding `id` to `DM_ONLY_NPCS`, **or**
   - Provide a public cover identity in `PUBLIC_NPC_OVERRIDES` (`name`, `title`, `statline`, `location`, `factionIds`, `summary`).

### Adding a Faction or Updating the Power Web
1. Add the faction object to `FACTIONS` (with `id`, `name`, `category`—such as `Dragonmarked Houses`, `Academies & Guilds`, `Government & Law`, `Organized Crime`, or `Shadow & Faith`—`hqDistrictId`, `territoryIds`, `summary`, `operations`, `allies`, `rivals`, `color`). For a Dragonmarked House, add its ID to `DRAGONMARKED_HOUSE_IDS` (and to `SHARN_CITY_HOUSE_IDS` if it should also sit in the **Sharn City Powers** stakeholder panel).
2. Keep `allies` and `rivals` **symmetric** across both factions, and register every bond in `POWER_WEB_LINKS` using the alphabetical canonical key:
   - Sort the two faction IDs alphabetically (`a < b`).
   - Key format: `"${a}--${b}:ally"` or `"${a}--${b}:rival"`.
   - Value: `{ tag: "...", ref: "...", note: "..." }`.
3. Add a Player-Safe override in `PUBLIC_WEB_LINKS` if `POWER_WEB_LINKS[key].note` reveals secret plots, or add wholly covert alliances to `DM_ONLY_WEB_LINKS`.
4. Add anchor coordinates inside `renderPowerWeb()`'s layout tables so the faction sits cleanly on its board(s):
   - `houseSeeds` and `houseZoneBounds` on the **Dragonmarked Houses & Intrigue** board (`1320×580`, all 13 `DRAGONMARKED_HOUSE_IDS`, 19 inter-house bonds), and/or
   - `citySeeds` and `cityZoneBounds` on the **Sharn City Powers** board (`1320×640` Player View / `1320×828` DM View, city factions plus the 7 `SHARN_CITY_HOUSE_IDS`, showing City-to-City + House-to-City bonds).

### Editing Living Calendar Events or Gazetteer Volumes
- **Calendar:** Edit `CALENDAR_EVENTS` (`id`, `date`, `name`, `summary`, `districtIds`, `color`, `page`).
- **Curated Gazetteer Folios:** Edit `GAZETTEER_VOLUMES` (DM) and `PUBLIC_GAZETTEER_VOLUMES` (Player). Check that every `districts`, `factions`, and `npcs` ID exists in its master list—and that Player volumes never include IDs in `DM_ONLY_FACTIONS` or `DM_ONLY_NPCS`.
- **Player-Safe checks on Search:** Because `matchesSearch()` and `renderSearchQuickJump()` pull from `getVisibleNpcs()`, `getVisibleFactions()`, `getVisibleVenues()`, `getPublicDistrictMeta()`, and `getPublicDistrictBlurb()`, updating projection maps keeps Player search automatically spoiler-free.

---

## 5. Supported URL Query Parameters

Combine parameters freely on either the standalone URL or `/?embed=1`:

| Parameter | Values | Effect |
| --- | --- | --- |
| `dm` | `1` | Unlocks Game Master View (`state.dmMode = true`). Stripped automatically by **Copy Link**. |
| `view` | `map`, `elevation`, `metro`, `web` | Opens the app directly on Plateau Map (default), Skyline Cutaway, Transit Map, or Power Web. |
| `board` | `city` (default), `houses` | Selects **Sharn City Powers** (`city`) or **Dragonmarked Houses & Intrigue** (`houses`) on the Power Web. |
| `district` | Any district ID (e.g. `university-district`, `twelve-pillars`) | Selects that district, sets its tier/quarter, and opens its dossier. |
| `loc` (or `location`) | Canonical location key (e.g. `morgrave-university`, `clifftop::The Drunken Dragon`, or synthesized `tower::<districtId>::<name>`) | Selects the parent district and opens `#locationModal` directly to that Major or Minor dossier. Ignored in Player Mode if the location is `dmOnly`. Stripped of `dm` when copied via **Copy Link**. |
| `faction` | Any visible faction ID (e.g. `city-council`, `house-cannith`) | Pre-focuses `state.webFocusId` (pair with `&view=web` to open directly on the Power Web). Auto-switches to `board=houses` for Dragonmarked Houses unless `board=` is specified. Ignored in Player Mode if DM-only. |
| `link` | Canonical bond key (e.g. `boromar-clan--city-council:ally`) | Pre-pins that Power Web bond (pair with `&view=web` to open directly on the Power Web). Auto-switches to `board=houses` if both endpoints are Dragonmarked Houses unless `board=` is set. Ignored in Player Mode if either faction is hidden. |
| `theme` | `light` (default), `dark` | Forces Alabaster Paper (`light`) or Night Graphite (`dark`), overriding saved browser preference. |
| `embed` | `1` | Enables compact Google Sites iframe mode (`html.atlas-embedded`). |
| `folio` | `1` | Opens the Gazetteer Folio reader on startup. |

---

## 6. Testing, Previewing, and Deploying

Run all commands from the repository root after editing `index.html`, `styles/`, `data/`, or `js/`:

### 1. Preview Locally
Serve the repository over HTTP (avoid `file://` when testing URL parameters or fonts):

```bash
python3 -m http.server 18765 --bind 127.0.0.1
```

Then inspect:
- Player View: `http://127.0.0.1:18765/`
- Deep-Linked Location Modal: `http://127.0.0.1:18765/?loc=morgrave-university`
- DM View: `http://127.0.0.1:18765/?dm=1`

### 2. Validate Syntax, Headless Chrome Views & Player-Safe Guards
Run the repo-local audit script (validates all inline `<script>` blocks, exercises Player/DM/Mobile views in headless Chrome, checks Codex category splits and Power Web counts, scans Player-Mode state for leaks, and saves PNGs under gitignored `.audit-out/`):

```bash
node scripts/chrome_audit.mjs
```

### 3. Commit and Publish to GitHub Pages
Stage your changed files explicitly, commit, push to `main`, and verify the live Pages build:

```bash
git status --short && \
git add index.html styles/location-modals.css data/locations-canon.js js/location-modals.js && \
git commit -m "Describe your update" && \
git push origin main
```

Wait ~20–30 seconds, then verify GitHub Pages finished building cleanly:

```bash
gh api /repos/DaveGerson/atlas-of-sharn/pages/builds/latest --jq '{status: .status, commit: .commit, error: .error}' && \
curl -sI https://davegerson.github.io/atlas-of-sharn/ | head -n 5
```

If you see `status: "built"`, `error: null`, and `HTTP/2 200`, both the public site and any Google Sites page using `By URL` embed (`?embed=1`) are live.
