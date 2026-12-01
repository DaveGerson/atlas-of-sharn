# Atlas of Sharn — Location UI & Modal System Design Specification

**Implementation:** [`src/views/location-modals.ts`](../src/views/location-modals.ts) (renderers, modal engine, deep links), [`src/data/locations-index.ts`](../src/data/locations-index.ts) (210 location records, citations, resolvers), and [`src/data/locations-major.ts`](../src/data/locations-major.ts) (36 Major dossiers, **lazy chunk**)  
**Companion Stylesheet:** [`src/styles/location-modals.css`](../src/styles/location-modals.css) (imported by `src/styles/main.css`; compiled into `dist/assets/index-*.css`)  
**Canon Model:** *Open canon*. Every location, wing, NPC, faction and Canon Note is visible to every visitor. There is no DM/Player split, no `dmOnly` location flag and no `?dm=1` mode.  
**Design Aesthetic:** *Eberron Brass-and-Alabaster Architectural Gazetteer* — crisp editorial hairline borders, `Newsreader` display serif, `Plus Jakarta Sans` UI sans, `IBM Plex Mono` civic tabular data, zero neon glow, dual theme (`:root` Alabaster Paper & `html.dark-atlas` Night Graphite).

---

## 1. Visual Taxonomy & Category Mapping

Every location item card, category medallion, and modal binds its pigment identity through a single `data-loc-cat` attribute defined in `src/styles/location-modals.css`.

### 1.1 Category Key Table (`LOCATION_CATEGORIES` & `ICON_TYPES` → `data-loc-cat`)

| Canonical Category / Source | `data-loc-cat` Key | Light Pigment (`--loc-cat`) | Dark Pigment (`--loc-cat`) | Glyph Concept (16×16 SVG) |
|---|---|---|---|---|
| `Taverns & Inns` / `tavern` | `tavern` | `#c26d0a` (Hearth Ochre) | `#f59e0b` | Tankard / Hearth mug |
| `Magic & Arcane` / `magic` | `magic` | `#6d28d9` (Arcane Indigo) | `#a78bfa` | 4-point arcane star |
| `Temples & Shrines` / `temple` | `temple` | `#a16207` (Sovereign Gold) | `#eab308` | Flame / Sanctuary arch |
| `Markets & Shops` / `market` | `market` | `#047857` (Guild Emerald) | `#34d399` | Coin / Scales emblem |
| `Guilds & Houses` | `guild` | `#8f5c1a` (House Brass) | `#d1a45c` | Compass / Seal crest |
| `Civic & Watch` / `watch` | `watch` | `#0369a1` (Brelish Cerulean) | `#38bdf8` | Heraldic Watch shield |
| `transit` (Airships, Rail, Docks) | `transit` | `#0e7490` (Lightning Teal) | `#22d3ee` | Lightning / Winged rail |
| `Underworld` / `underworld` | `underworld` | `#b91c1c` (Boromar Oxblood) | `#fb7185` | Shadow mask / Dagger |
| `Landmarks & Culture` / default | `landmark` | `#57534e` (Architectural Stone) | `#a8a29e` | Classical fluted pillar |

### 1.2 Canonical Inline SVG Glyph Library (`16×16` viewBox, `aria-hidden="true"`)

Use crisp vector glyphs everywhere—never emojis. All icons inherit `currentColor` (`stroke="currentColor"` / `fill="currentColor"`).

```html
<!-- tavern -->
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M3 4.5h7v7.5a1.5 1.5 0 0 1-1.5 1.5h-4A1.5 1.5 0 0 1 3 12V4.5Z"/>
  <path d="M10 6h2a1.5 1.5 0 0 1 0 3h-2"/>
  <path d="M2.5 4.5h8"/>
</svg>

<!-- magic -->
<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
  <path d="M8 1.5 9.8 6.2 14.5 8 9.8 9.8 8 14.5 6.2 9.8 1.5 8 6.2 6.2Z"/>
</svg>

<!-- temple -->
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M8 2c2.4 2.8 4 4.8 4 7a4 4 0 0 1-8 0c0-2.2 1.6-4.2 4-7Z"/>
  <path d="M8 8.5v3"/>
</svg>

<!-- market -->
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
  <circle cx="8" cy="8" r="5.5"/>
  <circle cx="8" cy="8" r="2" fill="currentColor" stroke="none"/>
</svg>

<!-- guild -->
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M8 2 13 5v6l-5 3-5-3V5l5-3Z"/>
  <circle cx="8" cy="8" r="1.5" fill="currentColor" stroke="none"/>
</svg>

<!-- watch -->
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">
  <path d="M8 2 13 3.8v4.1c0 3-2.1 5-5 6.1-2.9-1.1-5-3.1-5-6.1V3.8L8 2Z"/>
</svg>

<!-- transit -->
<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
  <path d="M9.3 1.5 3.6 8.5h4l-.9 6 5.7-7h-4l.9-6Z"/>
</svg>

<!-- underworld -->
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M2.5 5.5 8 7.2l5.5-1.7-1 5.2L9.4 9.3 8 11l-1.4-1.7-3.1 1.4-1-5.2Z"/>
</svg>

<!-- landmark / Major Pillar Crest -->
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M2.5 4.5 8 2l5.5 2.5"/>
  <path d="M3 5.5h10M4.5 5.5v6.5M8 5.5v6.5M11.5 5.5v6.5M2.5 13h11"/>
</svg>

<!-- scot-book (for .loc-scot-pill & modal source ledger) -->
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M3 3h4a2 2 0 0 1 2 2v8a1.5 1.5 0 0 0-1.5-1.5H3V3Z"/>
  <path d="M13 3H9a2 2 0 0 0-2 2v8a1.5 1.5 0 0 1 1.5-1.5H13V3Z"/>
</svg>

<!-- chevron-right -->
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="m6 3.5 4.5 4.5L6 12.5"/>
</svg>
```

---

## 2. Unified Atlas Item UI Elements

### 2.1 Location Item Cards (District Dossier & Codex "Venues")

**Key Rule — Valid Nested Interactivity:** Cards in Codex contain a clickable District chip alongside the main card click target. Never nest `<button>` inside `<button>`. Instead, render `<article class="loc-item-card ...">` with a primary `<button type="button" class="loc-item-trigger">` (whose `::after` pseudo-element covers the full card) and elevate secondary controls (such as the Codex district jump chip) with `.loc-item-nested-action` (`position: relative; z-index: 2`).

#### A. Major Landmark / Institution Card (`.loc-item-card.loc-item-major`)

Visually distinguished by a **3.5px quarter/brass architectural spine**, warm parchment/obsidian subtle gradient surface, inner hairline frame (`::before`), `Newsreader` serif title, brass `MAJOR LANDMARK` tier pill, `SCoT` source badge, and explicit `Open Dossier →` cue.

```html
<article
  class="loc-item-card loc-item-major"
  data-loc-tier="major"
  data-loc-cat="magic"
  data-loc-key="morgrave-university"
  data-scot-ref="SCoT pp. 46–48"
  style="--loc-quarter-color: #7c3aed;"
>
  <div class="flex items-start gap-2.5">
    <span class="loc-medallion loc-medallion-lg" aria-hidden="true">
      <!-- landmark / category SVG -->
    </span>
    <div class="min-w-0 flex-1">
      <div class="flex flex-wrap items-center gap-1.5 mb-1">
        <span class="loc-tier-pill loc-tier-pill-major">Major Landmark</span>
        <span class="loc-cat-pill">Magic &amp; Arcane</span>
      </div>
      <button
        type="button"
        class="loc-item-trigger loc-item-name block"
        onclick="openLocationModal('morgrave-university')"
        aria-haspopup="dialog"
      >
        Morgrave University
      </button>
      <!-- Optional Codex-only District Context Row (keep nested button above stretched link) -->
      <div class="flex flex-wrap items-center gap-1.5 text-[10.5px] mt-0.5">
        <button
          type="button"
          onclick="selectDistrict('university-district', true)"
          class="loc-item-nested-action inline-flex items-center gap-1 ink-accent hover:underline font-semibold"
        >
          <span class="w-2 h-2 rounded-full" style="background:#7c3aed"></span>
          <span>University District</span>
        </button>
        <span class="ink-muted">&middot; Upper-Middle</span>
        <span class="ink-muted">&middot; Premier Academy</span>
      </div>
    </div>
  </div>

  <p class="text-[11px] ink-secondary leading-relaxed mt-2 line-clamp-2">
    Sharn's iconic dome-and-spires seat of Xen'drik scholarship, museums, and arcane research...
  </p>

  <div class="loc-item-footer">
    <span class="loc-scot-pill" title="Sharn: City of Towers — Ch. 2, pp. 46–48">
      <!-- scot-book SVG -->
      <span>SCoT pp. 46–48</span>
    </span>
    <span class="loc-dossier-cue" aria-hidden="true">
      <span>Open Dossier</span>
      <span>&rarr;</span>
    </span>
  </div>
</article>
```

#### B. Minor Venue Card (`.loc-item-card.loc-item-minor`)

Compact, tactile gazetteer card with a **2.5px category pigment spine**, compact `28×28` category glyph medallion, `Plus Jakarta Sans` semi-bold title, role badge, description, restrained `SCoT p. XX` pill, and subtle right-hand inspect chevron.

```html
<article
  class="loc-item-card loc-item-minor"
  data-loc-tier="minor"
  data-loc-cat="tavern"
  data-loc-key="clifftop::The Drunken Dragon"
  data-scot-ref="SCoT p. 51"
>
  <div class="flex items-start gap-2.5">
    <span class="loc-medallion" aria-hidden="true">
      <!-- tavern SVG -->
    </span>
    <div class="min-w-0 flex-1">
      <div class="flex items-start justify-between gap-2">
        <button
          type="button"
          class="loc-item-trigger loc-item-name"
          onclick="openLocationModal('clifftop::The Drunken Dragon')"
          aria-haspopup="dialog"
        >
          The Drunken Dragon
        </button>
        <span class="loc-chevron mt-0.5" aria-hidden="true"><!-- chevron-right SVG --></span>
      </div>
      <div class="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10.5px]">
        <!-- In Codex, include .loc-item-nested-action district button here -->
        <span class="loc-cat-pill">Tavern</span>
        <span class="ink-muted truncate">Adventurers' watering hole</span>
      </div>
      <p class="text-[11px] ink-secondary leading-relaxed mt-1.5 line-clamp-2">
        Boisterous Clifftop tavern favored by guild explorers swapping Xen'drik tall tales...
      </p>
      <div class="flex items-center justify-between gap-2 mt-2">
        <span class="loc-scot-pill" title="Sharn: City of Towers — Ch. 2, p. 51">
          <!-- scot-book SVG -->
          <span>SCoT p. 51</span>
        </span>
        <span class="text-[10px] ink-muted">Inspect &rsaquo;</span>
      </div>
    </div>
  </div>
</article>
```

**Sort Hint (District Dossier):** Render Major Landmark cards first within "Notable Locations, Venues & Locals" (preserving relative order within each tier) so landmark institutions anchor the top of the list cleanly.

---

### 2.2 Named Tower & Shaft Pills (`.loc-tower-pill`) & Notable Building Census Chips (`.loc-building-chip`)

Upgrade passive `<span>` badges inside `renderDistrictDetail` into interactive `<button type="button">` pills.

```html
<!-- Named Towers & Vertical Shafts -->
<div class="space-y-1.5">
  <div class="flex items-center justify-between gap-2">
    <h3 class="atlas-eyebrow ink-accent">Named Towers &amp; Shafts</h3>
    <span class="loc-scot-pill" data-scot-ref="SCoT p. 46">SCoT p. 46</span>
  </div>
  <div class="flex flex-wrap gap-1.5">
    <button
      type="button"
      class="loc-tower-pill"
      data-loc-kind="tower"
      data-district-id="university-district"
      data-tower-name="Lareth Hall"
      data-scot-ref="SCoT p. 46"
      aria-haspopup="dialog"
      onclick="openTowerOrBuildingModal('tower', 'university-district', 'Lareth Hall')"
    >
      <span class="loc-tower-glyph" aria-hidden="true">&#9650;</span>
      <span>Lareth Hall</span>
    </button>
  </div>
</div>

<!-- Notable Buildings & Services Census -->
<div class="space-y-1.5">
  <div class="flex items-center justify-between gap-2">
    <h3 class="atlas-eyebrow ink-accent">Notable Buildings &amp; Services</h3>
    <span class="text-[10px] ink-muted">Click to inspect</span>
  </div>
  <div class="atlas-well flex flex-wrap gap-1.5 p-2.5">
    <button
      type="button"
      class="loc-building-chip"
      data-loc-kind="building"
      data-district-id="clifftop"
      data-building-name="Esoteric Order of Aureon"
      data-scot-ref="SCoT p. 51"
      aria-haspopup="dialog"
      onclick="openTowerOrBuildingModal('building', 'clifftop', 'Esoteric Order of Aureon')"
    >
      Esoteric Order of Aureon
    </button>
  </div>
</div>
```

**Resolution Behavior for Towers & Census Buildings (`openTowerOrBuildingModal`):**
0. **Spoofing guard:** the tower/building name must appear in that district's `namedTowers` / `buildings` census (`includes` check). Anything else (for example `?loc=building::clifftop::Arbitrary%20Spoof`) is rejected and no modal opens.
1. First check if the clicked tower/building name matches an existing Major or Minor location entry in that district (e.g., clicking `Sun Tower` or `Dezina Museum` or `Esoteric Order of Aureon`). If so, open that full canonical Major/Minor modal directly!
2. Otherwise, synthesize a focused **Minor Location Modal** (`data-variant="minor"`, `data-loc-cat="landmark"` for towers or inferred category for census buildings) showing:
   - Tier pill: `Tower & Shaft` or `District Census`
   - District / Ward / Quarter breadcrumb + Social Tier badge
   - District's canonical street-level atmosphere & business character (`WARD_STATS[d.ward].businesses` / `scot.firstImpression`)
   - Verified canonical district `SCoT` source footer from the district citation (`resolveTowerOrBuilding()` in `src/data/locations-index.ts`).

---

### 2.3 Goods, Services & Prices Items (`VISITOR_NEEDS`)

Upgrade `renderCodex` (`state.codexLocationSub === 'needs'`) to use `.loc-needs-card`, `.loc-price-ledger`, `.loc-price-row`, and `.loc-scot-inline-footer` backed by `VISITOR_NEED_CITATIONS[n.id]` (`src/data/locations-index.ts`).

```html
<article class="loc-needs-card" data-loc-cat="market" data-need-id="lodging">
  <div class="loc-needs-head">
    <span class="loc-medallion" aria-hidden="true"><!-- mapped category SVG --></span>
    <div class="min-w-0 flex-1">
      <div class="atlas-eyebrow ink-info">Lodging &amp; Hospitality</div>
      <h4 class="atlas-title font-bold text-[15px] ink-primary leading-snug mt-0.5">
        Inns, Suites &amp; Skyway penthouses
      </h4>
    </div>
  </div>

  <div class="px-3 pb-3 space-y-2.5">
    <p class="text-[11px] ink-secondary leading-relaxed">...</p>

    <div class="loc-price-ledger" role="list">
      <div class="loc-price-row" role="listitem">
        <span class="loc-price-label">Squalid hostel bunk (Lower Dura)</span>
        <span class="loc-price-value">2 sp / night</span>
      </div>
      <div class="loc-price-row" role="listitem">
        <span class="loc-price-label">Gold Dragon Inn suite (Upper Central)</span>
        <span class="loc-price-value">4 gp / night</span>
      </div>
    </div>

    <div class="flex flex-wrap gap-1 pt-0.5">
      <button type="button" onclick="selectDistrict('boldreis-hearth', true)" class="atlas-chip px-2 py-0.5 text-[10px] ink-accent font-medium">
        Boldrei's Hearth
      </button>
    </div>
  </div>

  <footer class="loc-scot-inline-footer" data-scot-ref="SCoT Ch. 5, pp. 136–138">
    <span class="inline-flex items-center gap-1.5">
      <!-- scot-book SVG -->
      <span>Sharn: City of Towers &middot; Ch. 5, pp. 136–138</span>
    </span>
    <span class="uppercase tracking-wider opacity-75">Tariff Ledger</span>
  </footer>
</article>
```

---

### 2.4 Map Pins (`MAP_ICONS`) & Search Quick-Jump Items

#### A. SVG Map Pin Affordance (`renderLocationSvgIcon`)
- Add class `loc-map-pin` (and `loc-map-pin-multi` when `resolvedTargets.length > 1`) plus `role="button"`, `tabindex="0"`, and `aria-label="Inspect <label> in <district>"` to the pin `<g>` element.
- Add a subtle concentric hover ring `<circle class="loc-pin-ring" cx="0" cy="0" r="11.2" fill="none" stroke="meta.color" stroke-width="1.3" stroke-dasharray="2.5 2"/>` behind the pin circle.
- When `resolvedTargets.length > 1`, optionally render a crisp tiny count pip at `(6.5, -6.5)` (`r="3.8"`, filled `meta.color`, white `5.5px` mono numeral) so users immediately know the pin bundles multiple venues.
- **Click / Enter Behavior:**
  - Resolve `resolvePinTargets(districtId, label)` (backed by `MAP_PIN_TARGETS["${ic.districtId}::${ic.label}"]`). No visibility filtering applies: every target is open canon.
  - `targets.length === 1`: open `#locationModal` directly for that location (Minor or Major).
  - `targets.length >= 2`: open `#locationModal` in `picker` variant listing the targets.
  - `targets.length === 0` (fallback): select the district as before (`selectDistrict(districtObj.id, false)`).
- **Tooltip Cue (`showIconTooltip`):** Append a `.loc-tooltip-cue` footer:
  - Single venue: `<span>Click to open dossier</span><span>SCoT p. XX</span>`
  - Bundled pin (`N >= 2`): `<span>Click to inspect ${N} locations &rarr;</span>`

#### B. Global Search Quick-Jump (`#searchResultsPop`)
In `renderSearchQuickJump`, change the `Venues & Landmarks` group from `kind: 'district'` to `kind: 'location'` with the resolved canonical key (`slug` or `"${districtId}::${venueName}"`). Render each row using `.loc-search-row`:

```html
<button type="button" onclick="jumpSearchItem('location', 'morgrave-university')" class="loc-search-row">
  <div class="flex items-center gap-2 min-w-0">
    <span class="w-2 h-2 rounded-full shrink-0" style="background: var(--loc-cat-magic)"></span>
    <span class="text-[11.5px] font-semibold ink-primary truncate">Morgrave University</span>
    <span class="loc-tier-pill loc-tier-pill-major">Major</span>
  </div>
  <div class="flex items-center gap-1.5 shrink-0">
    <span class="text-[10px] ink-muted truncate max-w-[100px]">University District</span>
    <span class="loc-scot-pill">p. 46</span>
  </div>
</button>
```

---

## 3. Unified Modal Container Shell (`#locationModal`)

Place **one** shared modal root directly below `#folioModal` in the `index.html` shell (it ships in `dist/index.html`; `src/views/location-modals.ts` fills `#locationDialog` at runtime). Its `data-variant` (`minor` | `major` | `picker`) and `data-loc-cat` drive all sizing, spacing, and pigment rules.

```html
<!-- ==================== LOCATION DETAIL & DISAMBIGUATION MODAL ==================== -->
<div
  id="locationModal"
  class="loc-modal-backdrop hidden"
  role="presentation"
  onclick="if (event.target === this) closeLocationModal()"
>
  <div
    id="locationDialog"
    class="loc-modal-dialog loc-modal-minor"
    role="dialog"
    aria-modal="true"
    aria-labelledby="locModalTitle"
    aria-describedby="locModalSubtitle"
    tabindex="-1"
    data-variant="minor"
    data-loc-cat="tavern"
  >
    <!-- Populated dynamically by renderLocationModal() -->
  </div>
</div>
```

> **Note on `.hidden` safety:** `src/styles/location-modals.css` applies `display: flex` ONLY on `.loc-modal-backdrop:not(.hidden)`. Adding `.hidden` always hides the modal cleanly without `!important`.

---

## 4. Minor Location Modal ("Gazetteer Venue Card")

**Dimensions:** `max-width: 540px` desktop (`loc-modal-dialog loc-modal-minor`), bottom-docked rounded drawer (`max-height: 88vh`, top drag handle `.loc-sheet-handle`) on `<640px`.  
**Use Cases:** Taverns, inns, shops, shrines, eateries, underworld dens, guild offices, and synthesized Tower/Building census plates (e.g., *The Drunken Dragon*, *Ellfate's Eatery*, *Vundry's Curios*, *The Cracked Mirror*).

### Exact DOM Structure inside `#locationDialog`

```html
<!-- 1. Category 3px top hairline + mobile bottom-sheet handle -->
<div class="loc-modal-topbar" aria-hidden="true"></div>
<div class="loc-sheet-handle" aria-hidden="true"></div>

<!-- 2. Sticky Gazetteer Header -->
<header class="loc-modal-header">
  <!-- Optional Back-to-Picker pill when opened from a multi-venue MAP_ICONS pin -->
  <!-- <button type="button" class="loc-back-picker-btn" onclick="reopenLastLocationPicker()">&larr; Back to 2 venues at this pin</button> -->

  <div class="flex items-start justify-between gap-3">
    <div class="flex items-start gap-3 min-w-0">
      <span class="loc-medallion loc-medallion-lg mt-0.5" aria-hidden="true">
        <!-- category SVG -->
      </span>
      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-1.5 mb-1">
          <span class="loc-tier-pill loc-tier-pill-minor">Minor Venue</span>
          <span class="loc-cat-pill">Taverns &amp; Inns</span>
        </div>
        <h2 id="locModalTitle" class="atlas-title font-bold text-[21px] sm:text-[23px] ink-primary leading-tight">
          The Drunken Dragon
        </h2>
        <p id="locModalSubtitle" class="text-xs ink-secondary font-medium mt-0.5">
          Boisterous adventurers' tavern &amp; guild hangout
        </p>
      </div>
    </div>

    <button type="button" class="loc-modal-close" onclick="closeLocationModal()" aria-label="Close location modal">
      <svg viewBox="0 0 16 16" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
        <path d="M4 4l8 8M12 4l-8 8"/>
      </svg>
    </button>
  </div>

  <!-- Clickable District / Ward / Quarter Breadcrumb + Social Standing Badge -->
  <div class="loc-breadcrumb-row">
    <button type="button" class="loc-breadcrumb-btn" onclick="jumpFromLocationModalToDistrict('clifftop')">
      <span class="w-2 h-2 rounded-full shrink-0" style="background:#c81e3a"></span>
      <span>Clifftop</span>
    </button>
    <span aria-hidden="true">&middot;</span>
    <span>Upper Dura</span>
    <span aria-hidden="true">&middot;</span>
    <span>Dura</span>
    <span class="px-2 py-0.5 rounded-full atlas-mono text-[9.5px] font-semibold uppercase ml-auto"
          style="background:#0596691a; color:#059669; border:1px solid #05966944;">
      Middle
    </span>
  </div>
</header>

<!-- 3. Scrollable Gazetteer Body -->
<div class="loc-modal-body space-y-4">
  <!-- Street-Level Atmosphere Pull Quote (render if atmosphere present) -->
  <div class="loc-atmosphere">
    <div class="atlas-eyebrow mb-1" style="color: var(--loc-cat-ink);">Street-Level Atmosphere</div>
    <p>"Sprawling across two bridge-linked balconies above the Dagger River cliffs..."</p>
  </div>

  <!-- Canonical Description -->
  <section class="loc-section">
    <h3 class="atlas-eyebrow ink-accent">Overview</h3>
    <p class="text-[12.5px] ink-primary leading-relaxed">
      Canonical description text from SCOT_DETAILS / minorLocations...
    </p>
  </section>

  <!-- Typical Prices / Services Ledger (omit section if empty) -->
  <section class="loc-section">
    <h3 class="atlas-eyebrow ink-accent">Typical Prices &amp; Services</h3>
    <div class="loc-price-ledger" role="list">
      <div class="loc-price-row" role="listitem">
        <span class="loc-price-label">Mug of Brelish ale &amp; hot stew</span>
        <span class="loc-price-value">3 sp</span>
      </div>
    </div>
  </section>

  <!-- Known Locals / Proprietors (omit if npcIds is empty) -->
  <section class="loc-section">
    <h3 class="atlas-eyebrow ink-accent">Proprietor &amp; Known Locals</h3>
    <div class="space-y-1.5">
      <button type="button" class="loc-npc-mini" onclick="jumpFromLocationModalToNpc('npc-id')">
        <div class="min-w-0">
          <div class="text-xs font-semibold ink-primary truncate">NPC Name</div>
          <div class="text-[10.5px] ink-muted truncate">Role / Title</div>
        </div>
        <span class="text-[10.5px] ink-accent font-semibold shrink-0">Inspect &rarr;</span>
      </button>
    </div>
  </section>

  <!-- Affiliated Factions (omit if factionIds is empty) -->
  <section class="loc-section">
    <h3 class="atlas-eyebrow ink-accent">Affiliated Factions</h3>
    <div class="flex flex-wrap gap-1.5">
      <button type="button" class="atlas-chip px-2.5 py-1 text-[10.5px] inline-flex items-center gap-1.5"
              onclick="jumpFromLocationModalToFaction('clifftop-guild')">
        <span class="w-2 h-2 rounded-full shrink-0" style="background:#0d9466"></span>
        <span>Clifftop Adventurers' Guild</span>
      </button>
    </div>
  </section>

  <!-- Local Rumors / Hooks (omit if empty) -->
  <section class="loc-section">
    <h3 class="atlas-eyebrow ink-info">Word Inside</h3>
    <div class="space-y-1.5">
      <div class="loc-hook-item">"Hook or local rumor text..."</div>
    </div>
  </section>

  <!-- Canon Notes & Intrigue: rendered whenever the record has `canonNotes` (always visible) -->
  <section class="loc-canon-callout" aria-label="Canon Notes &amp; Intrigue">
    <div class="loc-canon-callout-head"><!-- scot-book SVG --><span>Canon Notes &amp; Intrigue</span></div>
    <h3 class="loc-canon-callout-title">Canon Notes &amp; Intrigue</h3>
    <p>Canonical hidden-hand lore from the book...</p>
    <div class="loc-canon-callout-cite">Sharn: City of Towers · Ch. 2, p. 51</div>
  </section>
</div>

<!-- 4. Sticky Canonical Source & Quick Action Footer -->
<footer class="loc-modal-footer">
  <div class="loc-scot-ledger" data-scot-ref="SCoT Ch. 2, p. 51">
    <!-- scot-book SVG (13x13) -->
    <span class="truncate">
      <span class="loc-scot-ledger-book">Sharn: City of Towers</span> &middot; Ch. 2, p. 51
    </span>
  </div>

  <div class="flex flex-wrap items-center gap-1.5">
    <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToDistrict('clifftop')">District</button>
    <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToMap('clifftop')">Map</button>
    <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="copyLocationShareLink('clifftop::The Drunken Dragon', this)">Copy Link</button>
    <button type="button" class="atlas-btn-solid px-2.5 py-1 text-[11px]" onclick="closeLocationModal()">Close</button>
  </div>
</footer>
```

---

## 5. Major Location Modal ("Institutional Dossier")

**Dimensions:** `max-width: 840px`, `max-height: 88vh` desktop (`loc-modal-dialog loc-modal-major`), full-bleed bottom-anchored sheet (`max-height: 95vh`) on `<640px`.  
**Layout:** Sticky architectural masthead + 2-column responsive dossier body (`1.45fr / 1fr` on `>=900px`, single-column on narrow viewports) + sticky canonical source ledger footer.  
**Use Cases:** Iconic Sharn institutions & grand landmarks (e.g., *Morgrave University*, *The King's Citadel*, *The Korranath*, *Kundarak Bank & The Vaults*, *Council Hall (Sun Tower)*, *Cornerstone Arena*, *Pavilion of the Host*, *Terminus Station*, *Cannith Forgehold*).

### Exact DOM Structure inside `#locationDialog`

```html
<!-- 1. Quarter-colored 4px Architectural Band + Mobile Sheet Handle -->
<div class="loc-modal-topbar" aria-hidden="true"></div>
<div class="loc-sheet-handle" aria-hidden="true"></div>

<!-- 2. Sticky Architectural Masthead -->
<header class="loc-modal-header">
  <!-- Optional Back-to-Picker pill when opened from a multi-venue MAP_ICONS pin -->

  <div class="flex items-start justify-between gap-3">
    <div class="flex items-start gap-3.5 min-w-0">
      <!-- Engraved Brass Crest / Landmark Emblem -->
      <span class="loc-medallion loc-medallion-crest mt-0.5" aria-hidden="true">
        <!-- landmark pillar SVG or category SVG -->
      </span>
      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-1.5 mb-1">
          <span class="loc-tier-pill loc-tier-pill-major">Major Institution</span>
          <span class="loc-cat-pill">Magic &amp; Arcane</span>
        </div>
        <h2 id="locModalTitle" class="atlas-title font-bold text-[24px] sm:text-[28px] ink-primary leading-[1.12]">
          Morgrave University
        </h2>
        <p id="locModalSubtitle" class="atlas-title italic text-[13.5px] sm:text-[14.5px] ink-secondary mt-0.5">
          The City of Towers' premier seat of Xen'drik lore, antiquities, and arcane study
        </p>
      </div>
    </div>

    <button type="button" class="loc-modal-close" onclick="closeLocationModal()" aria-label="Close institutional dossier">
      <svg viewBox="0 0 16 16" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
        <path d="M4 4l8 8M12 4l-8 8"/>
      </svg>
    </button>
  </div>

  <!-- Clickable District / Ward / Elevation / Watch Meta Ribbon -->
  <div class="loc-breadcrumb-row">
    <button type="button" class="loc-breadcrumb-btn" onclick="jumpFromLocationModalToDistrict('university-district')">
      <span class="line-bullet w-4 h-4 text-[9px]" style="background:#7c3aed; color:#ffffff">M</span>
      <span>University District</span>
    </button>
    <span aria-hidden="true">&middot;</span>
    <span>Upper Menthis Plateau</span>
    <span aria-hidden="true">&middot;</span>
    <span class="atlas-mono text-[10px]">Upper City</span>
    <span aria-hidden="true">&middot;</span>
    <span class="atlas-mono text-[10px] font-semibold" style="color:#059669">Watch: Heavy</span>
  </div>

  <!-- Quick Action Toolbar -->
  <div class="loc-action-strip">
    <button type="button" class="atlas-btn-accent px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToDistrict('university-district')">
      District Dossier &rarr;
    </button>
    <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToMap('university-district')">
      Show on Map
    </button>
    <!-- Render only when visibleFactionIds.length > 0 -->
    <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToWeb('morgrave-university')">
      Power Web
    </button>
    <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="toggleFolioItem('districts', 'university-district'); renderCurrentLocationModal();">
      + District Folio
    </button>
    <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="copyLocationShareLink('morgrave-university', this)">
      Copy Link
    </button>
  </div>
</header>

<!-- 3. Scrollable 2-Column Dossier Body -->
<div class="loc-modal-body">
  <div class="loc-major-grid">

    <!-- PRIMARY COLUMN (1.45fr on desktop) -->
    <div class="loc-major-main">
      <!-- Canonical Significance & Architecture -->
      <section class="loc-section">
        <h3 class="atlas-eyebrow ink-accent">Canonical Significance &amp; Overview</h3>
        <p class="text-[12.5px] ink-primary leading-relaxed">
          Primary editorial summary from majorLocations[slug].summary...
        </p>
        <!-- Architecture Callout (render if architecture present) -->
        <div class="loc-arch-note">
          <div class="atlas-eyebrow ink-accent mb-1">Architecture &amp; Physical Plan</div>
          Five soaring spires encircling a central domed tower atop Upper Menthis...
        </div>
      </section>

      <!-- Wings, Halls & Sub-Locations (render if wings.length > 0) -->
      <section class="loc-section">
        <div class="loc-section-head">
          <h3 class="atlas-eyebrow ink-accent">Wings, Halls &amp; Sub-Locations</h3>
          <span class="atlas-mono text-[10px] ink-muted">6 Architectural Plates</span>
        </div>
        <div class="loc-wings-list">
          <div class="loc-wing-card">
            <div class="loc-wing-head">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="loc-wing-name">Lareth Hall</span>
                <span class="atlas-badge tone-accent text-[9px] uppercase">Main Administration &amp; Lecture Spire</span>
              </div>
              <span class="loc-scot-pill">SCoT p. 46</span>
            </div>
            <p class="loc-wing-detail">Houses the offices of Master Larrian ir'Morgrave and the central registry...</p>
          </div>
          <!-- Additional wings: Bridge of Antiquity, Dezina Museum, Aureon's Spire, Shava House, Dalannan Tower -->
        </div>
      </section>

      <!-- Services, Access & Tariffs (render if services.length > 0 or accessNote present) -->
      <section class="loc-section">
        <h3 class="atlas-eyebrow ink-accent">Services, Access &amp; Tariffs</h3>
        <div class="loc-access-note">
          <strong>Access Policy:</strong> Public grounds and museum open by day; vault stacks require faculty sponsorship.
        </div>
        <div class="loc-price-ledger" role="list">
          <div class="loc-price-row" role="listitem">
            <span class="loc-price-label">Dezina Museum general admission</span>
            <span class="loc-price-value">1 sp</span>
          </div>
          <div class="loc-price-row" role="listitem">
            <span class="loc-price-label">Sage consultation / Xen'drik translation</span>
            <span class="loc-price-value">10–50 gp</span>
          </div>
        </div>
      </section>

      <!-- Hooks & Street Talk (render if hooks.length > 0) -->
      <section class="loc-section">
        <h3 class="atlas-eyebrow ink-info">Hooks &amp; Street Talk</h3>
        <div class="space-y-1.5">
          <div class="loc-hook-item">A recently returned Xen'drik expedition is quietly seeking discreet couriers...</div>
        </div>
      </section>
    </div>

    <!-- SECONDARY RAIL (1fr on desktop, subtle tinted background) -->
    <aside class="loc-major-rail" aria-label="Institutional facts and affiliates">
      <!-- Quick Facts Spec Grid -->
      <section class="loc-section">
        <h3 class="atlas-eyebrow ink-accent">Architectural Quick Facts</h3>
        <div class="loc-facts-grid">
          <div class="loc-fact-cell">
            <div class="atlas-eyebrow">Quarter</div>
            <div class="loc-fact-val">Menthis Plateau</div>
          </div>
          <div class="loc-fact-cell">
            <div class="atlas-eyebrow">Social Standing</div>
            <div class="loc-fact-val" style="color:#65a30d">Upper-Middle</div>
          </div>
          <div class="loc-fact-cell">
            <div class="atlas-eyebrow">Watch &amp; Security</div>
            <div class="loc-fact-val" style="color:#059669">Heavy</div>
          </div>
          <div class="loc-fact-cell">
            <div class="atlas-eyebrow">Elevation Tier</div>
            <div class="loc-fact-val">Upper City</div>
          </div>
        </div>
      </section>

      <!-- Leadership & Notable Figures (omit if empty) -->
      <section class="loc-section">
        <h3 class="atlas-eyebrow ink-accent">Leadership &amp; Notable Figures</h3>
        <div class="space-y-1.5">
          <button type="button" class="loc-npc-mini" onclick="jumpFromLocationModalToNpc('larrian-irmorgrave')">
            <div class="min-w-0">
              <div class="text-xs font-semibold ink-primary truncate">Master Larrian ir'Morgrave</div>
              <div class="text-[10.5px] ink-muted truncate">Master of Morgrave University</div>
            </div>
            <span class="text-[10.5px] ink-accent font-semibold shrink-0">Inspect &rarr;</span>
          </button>
        </div>
      </section>

      <!-- Controlling Factions & Power Stakes (omit if empty) -->
      <section class="loc-section">
        <h3 class="atlas-eyebrow ink-accent">Controlling Factions &amp; Stakes</h3>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" class="atlas-chip px-2.5 py-1 text-[10.5px] inline-flex items-center gap-1.5"
                  onclick="jumpFromLocationModalToFaction('morgrave-university')">
            <span class="w-2 h-2 rounded-full shrink-0" style="background:#7c3aed"></span>
            <span>Morgrave University</span>
            <span class="atlas-mono text-[9px] font-bold px-1 rounded bg-[var(--accent-soft)] ink-accent">HQ</span>
          </button>
        </div>
      </section>

      <!-- Canon Notes & Intrigue (always visible; amber wash + crimson-ink rule in light and dark) -->
      <section class="loc-canon-callout" aria-label="Canon Notes &amp; Intrigue">
        <div class="loc-canon-callout-head"><!-- scot-book SVG --><span>Canon Notes &amp; Intrigue</span></div>
        <h3 class="loc-canon-callout-title">Canon Notes &amp; Intrigue</h3>
        <p>Canonical hidden-hand lore from the book...</p>
        <div class="loc-canon-callout-cite">Sharn: City of Towers · Ch. 1, pp. 12, 17, 23; Ch. 2, pp. 68–72</div>
      </section>
    </aside>
  </div>
</div>

<!-- 4. Sticky Canonical Source Ledger Footer -->
<footer class="loc-modal-footer">
  <div class="loc-scot-ledger" data-scot-ref="SCoT Ch. 2 & 3, pp. 46–48, 86–88">
    <!-- scot-book SVG (14x14) -->
    <span>
      <span class="loc-scot-ledger-book">Sharn: City of Towers</span>
      &middot; Ch. 2 &amp; 3, pp. 46–48, 86–88
    </span>
  </div>
  <div class="flex items-center gap-2">
    <span class="atlas-mono text-[9.5px] ink-muted hidden sm:inline">Eberron Campaign Setting (2004)</span>
    <button type="button" class="atlas-btn-solid px-3 py-1 text-[11px]" onclick="closeLocationModal()">Close</button>
  </div>
</footer>
```

---

## 6. Multi-Venue Map Pin Disambiguation Picker (`data-variant="picker"`)

Triggered when a user clicks a `MAP_ICONS` pin (e.g., `"Drunken Dragon & Clifftop Guild"` or `"Classic Theater, Atrium & Rupa's"`) that resolves to **2 or more locations** in `MAP_PIN_TARGETS` (`src/data/locations-index.ts`).

**Behavior Rules:**
1. Resolve the pin's target keys with `resolvePinTargets()`. If only 1 target exists, skip the picker and open that location's Minor/Major modal directly.
2. When 2+ targets exist, render `#locationDialog` with class `loc-modal-dialog loc-modal-picker` (`max-width: 480px`, bottom-sheet on `<640px`).
3. Store `state.lastLocationPicker = { districtId, pinLabel, keys }` so clicking an option opens its Minor/Major modal with a **`← Back to N venues at this pin`** button (`.loc-back-picker-btn`) at the top of the header.
4. Support `ArrowDown` / `ArrowUp` focus movement between `.loc-picker-option` buttons, `Enter`/`Space` to open, and `Escape` to close.

### Exact DOM Structure inside `#locationDialog`

```html
<div class="loc-modal-topbar" aria-hidden="true"></div>
<div class="loc-sheet-handle" aria-hidden="true"></div>

<header class="loc-modal-header">
  <div class="flex items-start justify-between gap-3">
    <div class="flex items-start gap-2.5 min-w-0">
      <span class="loc-medallion loc-medallion-lg mt-0.5" aria-hidden="true"><!-- pin icon SVG --></span>
      <div class="min-w-0">
        <div class="atlas-eyebrow ink-accent">2 Locations at This Pin</div>
        <h2 id="locModalTitle" class="atlas-title font-bold text-[19px] ink-primary leading-snug mt-0.5">
          Drunken Dragon &amp; Clifftop Guild
        </h2>
        <p id="locModalSubtitle" class="text-[11px] ink-muted mt-0.5">
          Clifftop &middot; Upper Dura &middot; Choose a site to inspect
        </p>
      </div>
    </div>
    <button type="button" class="loc-modal-close" onclick="closeLocationModal()" aria-label="Close venue picker">&times;</button>
  </div>
</header>

<div class="loc-modal-body">
  <div class="loc-picker-list" role="list">
    <!-- Example Major Option -->
    <button type="button" class="loc-picker-option is-major" data-loc-cat="guild"
            style="--loc-quarter-color:#c81e3a"
            onclick="openLocationModal('clifftop-adventurers-guild', { fromPicker: true })">
      <div class="flex items-start gap-2.5 min-w-0">
        <span class="loc-medallion mt-0.5" aria-hidden="true"><!-- guild SVG --></span>
        <div class="min-w-0">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="atlas-title font-bold text-[14px] ink-primary">Clifftop Adventurers' Guild</span>
            <span class="loc-tier-pill loc-tier-pill-major">Major</span>
          </div>
          <div class="text-[11px] ink-secondary truncate mt-0.5">Premier explorers' guild &amp; job board</div>
          <div class="mt-1"><span class="loc-scot-pill">SCoT p. 51</span></div>
        </div>
      </div>
      <span class="loc-chevron" aria-hidden="true"><!-- chevron-right SVG --></span>
    </button>

    <!-- Example Minor Option -->
    <button type="button" class="loc-picker-option" data-loc-cat="tavern"
            onclick="openLocationModal('clifftop::The Drunken Dragon', { fromPicker: true })">
      <div class="flex items-start gap-2.5 min-w-0">
        <span class="loc-medallion mt-0.5" aria-hidden="true"><!-- tavern SVG --></span>
        <div class="min-w-0">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="font-semibold text-[12.5px] ink-primary">The Drunken Dragon</span>
            <span class="loc-tier-pill loc-tier-pill-minor">Minor</span>
          </div>
          <div class="text-[11px] ink-secondary truncate mt-0.5">Adventurers' tavern &amp; watering hole</div>
          <div class="mt-1"><span class="loc-scot-pill">SCoT p. 51</span></div>
        </div>
      </div>
      <span class="loc-chevron" aria-hidden="true"><!-- chevron-right SVG --></span>
    </button>
  </div>
</div>

<footer class="loc-modal-footer">
  <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToDistrict('clifftop')">
    Open Clifftop District &rarr;
  </button>
  <button type="button" class="atlas-btn-solid px-2.5 py-1 text-[11px]" onclick="closeLocationModal()">Close</button>
</footer>
```

---

## 7. Accessibility, Keyboard, Focus Trap & Interaction Contract

1. **Focus Management:**
   - On `openLocationModal(...)`, store `lastTriggerEl = document.activeElement` (only if not already inside `#locationModal`).
   - Hide `#hoverTooltip` and `#searchResultsPop` immediately so tooltips never float over the modal.
   - Move focus into `#locationDialog` (or its `.loc-modal-close` button on open; for `picker`, move focus to the first `.loc-picker-option`).
   - Trap `Tab` and `Shift+Tab` across focusable descendants inside `#locationDialog`.
   - On `closeLocationModal()`, add `.hidden` to `#locationModal`, clear `state.activeLocationKey` (and update URL query param if syncing), and restore `lastTriggerEl.focus({ preventScroll: true })` if still connected to DOM.
2. **Escape Key Priority (`initKeyboardShortcuts`):**
   - `Escape` closes `#locationModal` **first** (if visible).
   - Only if `#locationModal` is closed does `Escape` close `#folioModal`, and only if both are closed does it clear `state.searchQuery`.
3. **Cross-Navigation Helpers (`jumpFromLocationModalTo*`):**
   - `jumpFromLocationModalToDistrict(districtId)`: close modal → `selectDistrict(districtId, true)`.
   - `jumpFromLocationModalToMap(districtId)`: close modal → `focusOnPlateau(districtId)`.
   - `jumpFromLocationModalToFaction(factionId)`: close modal → `openFactionDossier(factionId, true)`.
   - `jumpFromLocationModalToWeb(factionId)`: close modal → switch to Power Web view (`setView('web')`) focused on `factionId`.
   - `jumpFromLocationModalToNpc(npcId)`: close modal → `jumpSearchItem('npc', npcId)`.
4. **Deep-Linking & Shareable URL (`?loc=<key>`):**
   - `copyLocationShareLink(locKey, btn)` copies a clean URL with `?loc=<encodeURIComponent(locKey)>` (plus `district=` and, in dark mode, `theme=dark`; no `dm` parameter exists).
   - On page init, if `?loc=` resolves (`resolveLocation()` or a verified synthesized `tower::`/`building::` key), select its parent district and open `#locationModal`. Spoofed synthesized keys are ignored. A legacy `?dm=1` is ignored.

---

## 8. Open-Canon Invariants & Lazy Major Dossiers

The atlas is open canon. There is no `state.dmMode`, no `.dm-only` class and no `getPublic*` / `getVisible*` projection layer. The invariants that replace Player-Safe gating:

1. **Canon Notes are always rendered.** `canonNotes` (Minor and Major) render in `.loc-canon-callout` under the heading *Canon Notes & Intrigue*, followed by the SCoT citation line. Omit the section only when the record has no `canonNotes`. Never reintroduce `.loc-dm-callout`, `.dm-only`, "DM Secrets" or "Unlock DM Secrets" wording; `scripts/chrome_audit.mjs` asserts none of them reach the DOM or CSS.
2. **Lazy `locations-major.ts`.** The 36 Major dossiers (wings, services, access notes, canon notes, 148 wings in total) live in `src/data/locations-major.ts`, which Vite emits as `dist/assets/locations-major-*.js`. It is fetched only when a Major modal opens, through `await loadMajorDossier(key)` (`src/data/locations-index.ts`). Never import it statically; `vite.config.ts` fails the build if it lands in an eager chunk.
   - **Progressive paint:** `openLocationModal()` paints the overview immediately from the eager `LocationSummary` (title, subtitle, breadcrumb, quick facts, SCoT footer) and shows `.loc-dossier-loading` (`aria-busy="true"`). When the chunk arrives it fills the wings, services, access note, leadership, factions and Canon Notes.
   - **Stale-load guard:** an `openSeq` token drops a late dossier if the user has already opened another modal or closed this one.
   - **Never in the initial request:** the audit proves the chunk is absent from the first page load's network log and present after opening `morgrave-university`.
3. **Spoof-proof census items.** Synthesized `tower::` / `building::` keys must match the district's `namedTowers` / `buildings` census, otherwise the modal refuses to open (API and `?loc=` alike).
4. **Escaped by construction.** All dynamic text goes through `esc` / `escapeAttr`; inline-handler arguments go through `jsArg` / `escapeJsSingle`. Searching `<img src=x onerror=...>` must stay inert.
5. **Keyboard guard.** The `/` search shortcut must not steal focus while `#locationModal` or `#folioModal` is open; Escape closes the location modal first.

---

## 9. Integration Checklist (Vite + TypeScript)

- [ ] `src/main.ts` imports `./styles/main.css`, which `@import`s `./location-modals.css`. Tailwind is precompiled by PostCSS; there is no CDN `<script>`. The `--loc-*` variables inherit `:root` and `html.dark-atlas`.
- [ ] `src/views/location-modals.ts` imports data only from `src/data/locations-index.ts` (eager) and reaches the Major dossiers only through `loadMajorDossier()` (lazy).
- [ ] `#locationModal` / `#locationDialog` sit directly after `#folioModal` in `index.html`; the modal handlers are published on `window` by `Object.assign(window, ...)` in `src/main.ts` for the inline `on*` attributes.
- [ ] Upgraded renderers:
  1. `renderDistrictDetail()` (`src/views/drawer.ts`): Named Towers (`.loc-tower-pill`), Notable Buildings (`.loc-building-chip`), and Notable Locations/Venues (`.loc-item-major` vs `.loc-item-minor` + `.loc-scot-pill`), each carrying `data-scot-ref`.
  2. `renderCodex()`: `VISITOR_NEEDS` (`.loc-needs-card` + `.loc-price-ledger` + `.loc-scot-inline-footer`) and `Venues` (all 210 cards, `data-scot-ref` on every one).
  3. `renderLocationSvgIcon()` & `showIconTooltip()` (`src/views/plateau-map.ts`): `.loc-map-pin`, `.loc-pin-ring`, multi-target badge, click → modal/picker, `.loc-tooltip-cue`.
  4. `renderSearchQuickJump()` & `jumpSearchItem()`: `.loc-search-row` opening `#locationModal` directly for `Venues & Landmarks`.
  5. `initKeyboardShortcuts()` (`src/main.ts`) and the capture-phase listeners in `initLocationModalListeners()`: Escape closes `#locationModal` first, focus trap inside `#locationDialog`, arrow keys in `picker`.
- [ ] Verify with `npm run check && npm run audit` (typecheck, data validation, build, then 70+ headless-Chrome assertions against `dist/`).
