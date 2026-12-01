/* ==========================================================================
 * Atlas of Sharn — View 3: Vertical Cross-Section & Skyline Cutaway (SVG)
 *
 * All 97 districts as clickable tiles stacked by plateau and ward, with four
 * overlays. Every canonical council tag and watch note is shown openly.
 * ========================================================================== */

import type { District, ElevationOverlay, RegionName, SocialClass, WatchLevel } from '../types/atlas';
import { DISTRICTS, DISTRICT_BY_ID } from '../data/districts';
import { CLASS_COLORS, REGION_META, WARD_STATS, WATCH_COLORS } from '../data/regions';
import { state } from '../state/store';
import { appHooks, registerHooks } from '../state/hooks';
import { el as svgEl, escapeHtml, getThemeTokens, hideTooltip, moveTooltip, showTooltip, type SvgAttrs } from '../utils/dom';
import { matchesSearch } from '../utils/selectors';

/* --------------------------------------------------------------------------
 * Overlays
 * ------------------------------------------------------------------------ */

export interface ElevationOverlayMeta {
  id: ElevationOverlay;
  label: string;
  desc: string;
}

export const ELEVATION_OVERLAYS: readonly ElevationOverlayMeta[] = [
  { id: 'strata', label: 'Architecture & Wards', desc: "All 20 wards stacked by plateau and elevation across Syrania's manifest zone." },
  { id: 'climate', label: 'Weather by Tier', desc: 'How altitude shifts Sharn from crisp alpine winds on Skyway down to scorching volcanic heat in the Cogs.' },
  { id: 'history', label: '10,000 Years of Ruins', desc: "Going downward travels back in time: modern 998 YK spires built atop Galifar ruins, War of the Mark vaults, and ancient Ja'Shaarat." },
  { id: 'watch', label: 'Watch & Security Map', desc: '2,126 Watch officers across 4 garrisons, 500 Deneith Blademarks, and 60 Kundarak Silver Guard—versus the unpatrolled lower zones.' },
];

export function setElevationOverlay(mode?: ElevationOverlay | null): void {
  hideTooltip();
  state.elevationOverlay = mode || 'strata';
  renderElevationView();
}

export interface ElevationWatchMeta {
  label: string;
  /** Hex tone for the frame / sub-label. */
  tone: string;
  detail: string;
}

/** Garrison summary for a ward name (or a special id such as `'the-depths'`). */
export function getElevationWatchMeta(wardOrId: string): ElevationWatchMeta {
  if (
    wardOrId === 'fallen' || wardOrId === 'the-depths' || wardOrId === 'Ashblack' || wardOrId === 'Blackbones' ||
    wardOrId === "Khyber's Gate" || wardOrId === 'Upper Cogs' || wardOrId === 'Down Below'
  ) {
    return { label: 'ZERO WATCH PATROL', tone: '#dc2626', detail: 'Outside regular Sharn Watch patrols (sewer purification stones only).' };
  }
  if (wardOrId === "Upper Tavick's Landing") {
    return { label: '596 Watch + 500 Deneith (No Bribes)', tone: '#0284c7', detail: 'Incorruptible Black Arch Watch + 500 House Deneith Blademarks with equal arrest powers.' };
  }
  if (wardOrId.includes("Tavick's")) {
    return { label: '596 Black Arch Watch (Straight)', tone: '#0891b2', detail: "Cmdr. Iyanna ir'Talan's incorruptible garrison (179 day / 209 eve / 208 night)." };
  }
  if (wardOrId === 'Upper Central Plateau') {
    return { label: '504 Watch + 60 Silver Guard + Citadel', tone: '#b8820b', detail: "Sword Point HQ prioritizes Upper/Middle Central; 60 Kundarak Silver Guard defend vaults; King's Citadel oversight." };
  }
  if (wardOrId.includes('Central')) {
    return { label: '504 Sword Point Watch', tone: '#c98a12', detail: '504 guards across shifts (152 day / 176 eve / 176 night); Lower Central gets thin patrols.' };
  }
  if (wardOrId.includes('Northedge')) {
    return { label: 'Minimal Sword Point Patrols', tone: '#0d9466', detail: 'Shared with Sword Point (504 total); peaceful streets are practically ignored by Watch captains.' };
  }
  if (wardOrId.includes('Menthis')) {
    return { label: '450 Warden Towers Watch', tone: '#7c3aed', detail: '450 Watch officers stationed at Warden Towers (135 day / 158 eve / 157 night).' };
  }
  if (wardOrId.includes('Dura') || wardOrId === 'Cliffside') {
    return { label: '576 Daggerwatch (Bribable/Thin Low)', tone: '#c81e3a', detail: '576 guards share all of Dura & Cliffside (173 day / 202 eve / 201 night); mostly avoid Lower Dura.' };
  }
  if (wardOrId === 'Skyway') {
    return { label: 'Private & Skyway Watch Patrols', tone: '#0284c7', detail: 'Air-access noble islands guarded by Watch patrols and Tain household retinues.' };
  }
  return {
    label: 'Zero Regular Watch (Warden Shrine)',
    tone: '#57534e',
    detail: 'Guarded chiefly by Silver Flame hermit Warden Gaia Sotharr against lich Gath.',
  };
}

/* --------------------------------------------------------------------------
 * Static layout tables
 * ------------------------------------------------------------------------ */

interface WardRow {
  ward: string;
  councilor: string;
  climate: string;
  era: string;
}

interface PlateauColumn {
  region: RegionName;
  x: number;
  pop: string;
  hist: string;
  wards: [WardRow, WardRow, WardRow];
}

/** Five main plateaus × three ward chambers, with canonical council tags shown openly. */
const PLATEAU_COLS: readonly PlateauColumn[] = [
  {
    region: 'Dura', x: 174, pop: '55,400', hist: 'Over Shaarat & Old Sharn',
    wards: [
      { ward: 'Upper Dura', councilor: 'Borian Haldorak [Aurum]', climate: 'Breezy \u00B7 Sunlit Sandstone', era: 'Galifar Spire Tops' },
      { ward: 'Middle Dura', councilor: 'Hruit [Owl-Rider Druid]', climate: 'Hot \u00B7 Humid \u00B7 Market Noise', era: 'Mid-Era Guilds & Arches' },
      { ward: 'Lower Dura', councilor: 'Ilyra Boromar [Boromar]', climate: 'Shadowed \u00B7 Dense Fog \u00B7 15ft Walls', era: '918 Crystalfall & Shaarat Ruins' },
    ],
  },
  {
    region: 'Central Plateau', x: 376, pop: '30,400', hist: 'Tain Gold & Galifar Walls',
    wards: [
      { ward: 'Upper Central Plateau', councilor: 'Javan Tomollan + Mayor Cathan', climate: 'Cool Sea Breeze \u00B7 Light Rain', era: '998 YK Capitol Crowns' },
      { ward: 'Middle Central Plateau', councilor: 'Sorik Sensos', climate: 'Warm Air \u00B7 Everbright Lit', era: '12-House Enclave Bastions' },
      { ward: 'Lower Central Plateau', councilor: 'Sava Kharisa', climate: 'Humid Arches \u00B7 Cozy Inns', era: 'Ancient Walled Foundations' },
    ],
  },
  {
    region: 'Menthis Plateau', x: 578, pop: '25,200', hist: 'Unwalled Dome & Spires',
    wards: [
      { ward: 'Upper Menthis Plateau', councilor: 'Thurik Davandi [Boromar]', climate: 'Clear & Cool \u00B7 Grand Stages', era: 'Morgrave Learning Spires' },
      { ward: 'Middle Menthis Plateau', councilor: 'Caskar Halavik [Boromar]', climate: 'Warm \u00B7 Everbright Lanterns', era: 'Guild & Theater Bridges' },
      { ward: 'Lower Menthis Plateau', councilor: 'Savia Potellas', climate: 'Steamy Nightlife Heat', era: 'Deep Masonry Foundations' },
    ],
  },
  {
    region: 'Northedge', x: 780, pop: '15,800', hist: 'Quiet Densewood Rim',
    wards: [
      { ward: 'Upper Northedge', councilor: 'Maza Thadian', climate: 'Cool Leafy Terrace Breezes', era: 'Aereni Densewood Spires' },
      { ward: 'Middle Northedge', councilor: 'Doran Cantar', climate: 'Calm & Mild Neighborhoods', era: 'Galifar Dwarf Masons' },
      { ward: 'Lower Northedge', councilor: 'Shassa Tarr', climate: 'Damp Timber & Market Haze', era: '832 YK Fathen Martyrdom' },
    ],
  },
  {
    region: "Tavick's Landing", x: 982, pop: '46,800', hist: 'Old Road & Lightning Rail',
    wards: [
      { ward: "Upper Tavick's Landing", councilor: "Bestan ir'Tonn [Quori Mole]", climate: 'Crisp Height \u00B7 Strict Passes', era: 'Noble & Blademark Enclaves' },
      { ward: "Middle Tavick's Landing", councilor: 'Dalaina Ironhand', climate: 'Warm \u00B7 Arena Crowds & Steam', era: 'War-Era Guilds & Exiles' },
      { ward: "Lower Tavick's Landing", councilor: 'Kilk [Tyrants Persona]', climate: 'Dense Mist \u00B7 Rail Exhaust', era: '994 High Walls Refugees' },
    ],
  },
];

const CLASS_SHORT: Record<SocialClass, string> = {
  Aristocratic: 'Aristo',
  Wealthy: 'Wealthy',
  'Upper-Middle': 'Up-Mid',
  Middle: 'Middle',
  Working: 'Work',
  Poor: 'Poor',
  Squalid: 'Squalid',
  Industrial: 'Indust.',
  Uninhabited: 'Ruins',
};

const WATCH_SHORT: Record<WatchLevel, string> = {
  Elite: 'ELITE',
  Heavy: 'HEAVY',
  Moderate: 'MOD',
  Light: 'LIGHT',
  Corrupt: 'BRIBED',
  None: 'ZERO',
};

const SKY_SUBS: Record<string, string> = {
  azure: 'Cloudpool Estates & Azure Gateway',
  brilliant: 'Tain Manor (Tain Gala) & Celestial Vista',
};

const COTD_SUBS: Record<string, string> = {
  'dragon-crypts': 'Warden Tower \u00B7 60 Families',
  'haldens-tomb': "Halden Vault & Gath's Cult",
};

const COG_SUBS: Record<string, string> = {
  ashblack: 'Cannith Forgehold, Keldoran & Volcanic Heat',
  blackbones: "Pool of Onatar's Tears, Red Hammer & Warforged",
  'khybers-gate': 'Shamukaar, Daask, Closed Circle & Lords of Dust',
};

const trunc = (str: string, max: number): string => (str.length > max ? `${str.slice(0, max - 1)}\u2026` : str);

/* --------------------------------------------------------------------------
 * Render
 * ------------------------------------------------------------------------ */

function renderOverlayBar(ovMode: ElevationOverlay): void {
  const overlayBar = document.getElementById('elevationOverlayBar');
  if (!overlayBar) return;
  overlayBar.innerHTML = ELEVATION_OVERLAYS.map(
    (o) => `
    <button type="button" data-elevation-overlay="${o.id}" class="atlas-chip ${ovMode === o.id ? 'is-active' : ''} px-2.5 py-1 text-[11px]">
      ${escapeHtml(o.label)}
    </button>`,
  ).join('');
  overlayBar.querySelectorAll<HTMLButtonElement>('button[data-elevation-overlay]').forEach((btn) => {
    btn.addEventListener('click', () => setElevationOverlay(btn.dataset.elevationOverlay as ElevationOverlay));
  });
}

function renderStatsBar(ovMode: ElevationOverlay, hasQuery: boolean, matchCount: number, selDist: District | undefined): void {
  const statsBar = document.getElementById('elevationStatsBar');
  if (!statsBar) return;
  const activeOv = ELEVATION_OVERLAYS.find((o) => o.id === ovMode) || ELEVATION_OVERLAYS[0];
  const total = DISTRICTS.length;
  statsBar.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 w-full">
      <div><strong class="ink-accent">${escapeHtml(activeOv.label)}:</strong> ${escapeHtml(activeOv.desc)}</div>
      <div class="flex items-center gap-2 shrink-0">
        ${
          hasQuery
            ? `<span class="atlas-badge tone-info px-2 py-0.5 text-[10px]">${matchCount} / ${total} matching</span>`
            : `<span class="atlas-badge tone-accent px-2 py-0.5 text-[10px]">All ${total} Districts Displayed</span>`
        }
        <span class="atlas-mono text-[10px] ink-muted">Tower walls: 15 ft base &rarr; 10 ft mid &rarr; 5 ft crown</span>
      </div>
    </div>
    ${
      selDist
        ? `
      <div class="w-full pt-1.5 mt-0.5 hairline-t text-[11px] leading-snug ink-secondary">
        <strong class="ink-primary">${escapeHtml(selDist.name)}</strong>
        <span class="ink-muted">(${escapeHtml(selDist.ward)} &middot; ${escapeHtml(selDist.social)} &middot; Watch: ${escapeHtml(selDist.watch)}):</span>
        ${escapeHtml(selDist.blurb || selDist.desc)}
      </div>`
        : ''
    }
  `;
}

export function renderElevationView(): void {
  const svg = document.getElementById('elevationSvg');
  if (!svg) return;

  const ovMode: ElevationOverlay = state.elevationOverlay || 'strata';
  const hasQuery = Boolean(state.searchQuery && state.searchQuery.trim());
  const matchCount = hasQuery ? DISTRICTS.filter(matchesSearch).length : DISTRICTS.length;
  const selDist = DISTRICT_BY_ID[state.selectedId] || DISTRICTS[0];

  renderOverlayBar(ovMode);
  renderStatsBar(ovMode, hasQuery, matchCount, selDist);

  svg.innerHTML = '';
  const T = getThemeTokens();
  /** Local `el` that appends to the cutaway SVG by default. */
  const el = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: SvgAttrs = {}, parent: Element = svg) =>
    svgEl(tag, attrs, parent);
  const text = (attrs: SvgAttrs, content: string, parent: Element = svg): SVGTextElement => {
    const t = el('text', attrs, parent);
    t.textContent = content;
    return t;
  };

  const bindDistrictNode = (g: SVGGElement, d: District): void => {
    g.setAttribute('data-district-id', d.id);
    if (hasQuery && !matchesSearch(d)) g.setAttribute('opacity', '0.26');
    g.addEventListener('click', (ev) => {
      ev.stopPropagation();
      hideTooltip();
      appHooks.selectDistrict(d.id, true);
    });
    g.addEventListener('mouseenter', (ev) => {
      ev.stopPropagation();
      showTooltip(d, ev);
    });
    g.addEventListener('mousemove', moveTooltip);
    g.addEventListener('mouseleave', hideTooltip);
  };

  hideTooltip();

  // 1. Sky & subterranean backdrop
  el('rect', { x: 0, y: 0, width: 1420, height: 790, fill: T.canvasBg });
  el('rect', { x: 0, y: 790, width: 1420, height: 200, fill: T.isDark ? '#141110' : '#ebe5da' });
  el('line', { x1: 0, y1: 790, x2: 1420, y2: 790, stroke: T.isDark ? '#5c3c28' : '#a88a68', 'stroke-width': 2 });

  // Dagger River & The Hilt harbor channel (left)
  el('rect', { x: 10, y: 24, width: 38, height: 952, rx: 6, fill: T.waterFill, stroke: T.waterStroke, 'stroke-width': 1 });
  el('rect', { x: 10, y: 774, width: 1172, height: 16, fill: T.waterFill, 'fill-opacity': 0.88 });
  text({ x: 29, y: 420, fill: T.waterLabel, 'font-size': '10', 'font-weight': '700', 'letter-spacing': '2.5', 'text-anchor': 'middle', transform: 'rotate(-90 29 420)' }, 'DAGGER RIVER & HILT BAY');

  // Horizontal elevation band guides
  [
    { y: 100, tag: 'SKYWAY (1+ MI)', col: T.skyText },
    { y: 148, tag: 'UPPER TIER', col: T.accent },
    { y: 362, tag: 'MIDDLE TIER', col: T.isDark ? '#6ee7b7' : '#047857' },
    { y: 576, tag: 'LOWER TIER', col: T.isDark ? '#fdba74' : '#9a3412' },
  ].forEach((b) => {
    el('line', { x1: 56, y1: b.y, x2: 1184, y2: b.y, stroke: b.col, 'stroke-opacity': T.isDark ? 0.22 : 0.24, 'stroke-width': 1, 'stroke-dasharray': '4 5' });
    text({ x: 58, y: b.y - 5, fill: b.col, 'font-size': '8.2', 'font-weight': '700', 'letter-spacing': '0.9' }, b.tag);
  });

  // Syrania manifest-zone boundary before the City of the Dead
  el('line', { x1: 1192, y1: 16, x2: 1192, y2: 782, stroke: T.rival, 'stroke-width': 1.8, 'stroke-dasharray': '6 4', 'stroke-opacity': 0.72 });
  text({ x: 1186, y: 400, fill: T.rivalText, 'font-size': '8.5', 'font-weight': '700', 'letter-spacing': '1.2', 'text-anchor': 'middle', transform: 'rotate(-90 1186 400)' }, 'SYRANIA AURA ENDS (NO FLIGHT)');

  // 2. Floating Skyway cloud zone
  el('rect', { x: 400, y: 16, width: 558, height: 76, rx: 34, fill: T.skyBg, 'fill-opacity': 0.72, stroke: T.skyStroke, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' });
  text({ x: 679, y: 32, fill: T.skyText, 'font-size': '9', 'font-weight': '700', 'letter-spacing': '1', 'text-anchor': 'middle' }, "SKYWAY \u00B7 SOLIDIFIED FORCE-CLOUD ISLANDS (POP. 1,200 \u00B7 EVIX IR'MARASHA)");

  DISTRICTS.filter((d) => d.ward === 'Skyway').forEach((dist, idx) => {
    const px = 424 + idx * 268;
    const pw = 242;
    const isSel = state.selectedId === dist.id;
    const isHit = hasQuery && matchesSearch(dist);
    const g = el('g', { cursor: 'pointer' });
    el('rect', {
      x: px, y: 42, width: pw, height: 42, rx: 14,
      fill: isSel ? T.cardFocusFill : T.cardFill,
      stroke: isSel || isHit ? T.accent : REGION_META['Skyway'].color,
      'stroke-width': isSel ? 2.2 : isHit ? 1.8 : 1.5,
    }, g);
    text({ x: px + pw / 2, y: 59, fill: T.textPrimary, 'font-size': '10.5', 'font-weight': '700', 'text-anchor': 'middle' }, dist.id === 'azure' ? 'Azure (Skyway West)' : 'Brilliant (Tain Seat)', g);
    const sub =
      ovMode === 'climate' ? 'Alpine Sea Breeze \u00B7 Clear Sky'
      : ovMode === 'watch' ? 'Skyway Watch & House Patrols'
      : ovMode === 'history' ? 'Syrania Solidified Cloud Spires'
      : SKY_SUBS[dist.id] || dist.type;
    text({ x: px + pw / 2, y: 74, fill: T.textMuted, 'font-size': '8.7', 'text-anchor': 'middle' }, sub, g);
    bindDistrictNode(g, dist);
  });

  // 3. Cliffside waterfront bluff (all 4 Cliffside districts)
  const cliffDists = DISTRICTS.filter((d) => d.ward === 'Cliffside');
  const cliffColor = REGION_META['Cliffside'].color;
  const cliffSel = cliffDists.some((d) => d.id === state.selectedId);
  el('polygon', {
    points: '60,582 164,590 164,776 54,776',
    fill: ovMode === 'watch' ? (T.isDark ? '#2a161a' : '#fef2f2') : T.cardFill,
    stroke: cliffSel ? T.accent : cliffColor,
    'stroke-width': cliffSel ? 2 : 1.4,
  });
  [
    { y: 601, t: 'CLIFFSIDE', size: 9.2, weight: 800, col: cliffColor },
    {
      y: 614,
      t: ovMode === 'watch' ? '576 Watch (Dura)' : ovMode === 'climate' ? 'Humid Mist' : ovMode === 'history' ? 'Old Sea Piers' : 'Pop. 8,800 \u00B7 4 Dist.',
      size: 8.1, weight: 600, col: T.textMuted,
    },
    { y: 626, t: 'Ilyra Boromar', size: 7.7, weight: 600, col: T.accent },
  ].forEach((ln) => {
    text({ x: 109, y: ln.y, fill: ln.col, 'font-size': ln.size, 'font-weight': ln.weight, 'text-anchor': 'middle' }, ln.t);
  });
  cliffDists.forEach((dist, ci) => {
    const cy = 635 + ci * 33;
    const dSel = state.selectedId === dist.id;
    const isHit = hasQuery && matchesSearch(dist);
    const chipG = el('g', { cursor: 'pointer' });
    el('rect', {
      x: 61, y: cy, width: 96, height: 27, rx: 4,
      fill: dSel ? cliffColor : isHit ? T.cardFocusFill : T.isDark ? '#25242c' : '#f3efe6',
      stroke: dSel ? '#facc15' : isHit ? T.accent : T.cardStroke,
      'stroke-width': dSel ? 1.8 : isHit ? 1.5 : 1,
    }, chipG);
    const pipCol = dSel ? '#ffffff' : ovMode === 'watch' ? WATCH_COLORS[dist.watch] : CLASS_COLORS[dist.social];
    el('rect', { x: 63, y: cy + 4, width: 3, height: 19, rx: 1.5, fill: pipCol }, chipG);
    text({ x: 70, y: cy + 16.5, fill: dSel ? '#ffffff' : T.textPrimary, 'font-size': '8.2', 'font-weight': dSel ? '700' : '600' }, dist.name, chipG);
    bindDistrictNode(chipG, dist);
  });

  // 4. Five main plateaus × three ward chambers (all 84 plateau districts)
  [148 + 101, 362 + 101, 576 + 101].forEach((sy) => {
    for (let ci = 0; ci < PLATEAU_COLS.length - 1; ci++) {
      const x1 = PLATEAU_COLS[ci].x + 192;
      const x2 = PLATEAU_COLS[ci + 1].x;
      el('line', { x1, y1: sy, x2, y2: sy, stroke: T.bridgeStroke, 'stroke-width': 3.5, 'stroke-opacity': 0.55 });
    }
  });

  const selectedWard = DISTRICT_BY_ID[state.selectedId]?.ward;
  const wardYs = [148, 362, 576] as const;

  PLATEAU_COLS.forEach((col) => {
    const meta = REGION_META[col.region];
    // Tapered spire header crest
    el('polygon', {
      points: `${col.x + 28},108 ${col.x + 164},108 ${col.x + 192},142 ${col.x},142`,
      fill: meta.color, 'fill-opacity': T.isDark ? 0.22 : 0.14, stroke: meta.color, 'stroke-width': 1.2,
    });
    text({ x: col.x + 96, y: 124, fill: T.textPrimary, 'font-size': '11', 'font-weight': '700', 'text-anchor': 'middle' }, col.region);
    text({ x: col.x + 96, y: 137, fill: T.textMuted, 'font-size': '8.6', 'text-anchor': 'middle' }, ovMode === 'history' ? col.hist : `Pop. ${col.pop}`);

    col.wards.forEach((wObj, wi) => {
      const y = wardYs[wi];
      const ws = WARD_STATS[wObj.ward];
      const wardPop = ws ? ws.population : '?';
      const wardDists = DISTRICTS.filter((d) => d.ward === wObj.ward);
      const hasSel = selectedWard === wObj.ward;
      const watchInfo = getElevationWatchMeta(wObj.ward);

      let boxFill = T.cardFill;
      let boxStroke = hasSel ? T.accent : meta.color;
      if (ovMode === 'watch') {
        boxStroke = watchInfo.tone;
        boxFill = T.isDark ? '#1c1d24' : '#ffffff';
      } else if (ovMode === 'climate') {
        boxFill =
          wi === 0 ? (T.isDark ? '#16202a' : '#f0f7fc')
          : wi === 1 ? (T.isDark ? '#241e18' : '#fef9f0')
          : T.isDark ? '#1d191b' : '#f7f2f0';
      }

      const wg = el('g', { cursor: 'pointer' });
      el('rect', { x: col.x, y, width: 192, height: 202, rx: 6, fill: hasSel ? T.cardFocusFill : boxFill, stroke: boxStroke, 'stroke-width': hasSel ? 2.2 : 1.3 }, wg);
      el('rect', { x: col.x, y, width: 5, height: 202, rx: 2, fill: ovMode === 'watch' ? watchInfo.tone : meta.color }, wg);

      text({ x: col.x + 11, y: y + 16, fill: T.textPrimary, 'font-size': '9.8', 'font-weight': '700' }, wObj.ward.replace(' Plateau', '').replace(" Tavick's Landing", " Tavick's"), wg);
      text({ x: col.x + 183, y: y + 16, fill: T.textMuted, 'font-size': '8.4', 'font-weight': '600', 'text-anchor': 'end' }, `${wardPop} \u00B7 ${wardDists.length}`, wg);

      const wSubText =
        ovMode === 'watch' ? watchInfo.label
        : ovMode === 'climate' ? wObj.climate
        : ovMode === 'history' ? wObj.era
        : wObj.councilor;
      text({ x: col.x + 11, y: y + 30, fill: ovMode === 'watch' ? watchInfo.tone : T.accent, 'font-size': '8.1', 'font-weight': '600' }, trunc(wSubText, 34), wg);

      const n = wardDists.length;
      const startY = n <= 4 ? y + 46 : n === 5 ? y + 42 : n === 6 ? y + 40 : y + 39;
      const pitch = n <= 4 ? 40 : n === 5 ? 30 : n === 6 ? 26 : 22.5;
      const chipH = n <= 4 ? 32 : n === 5 ? 24 : n === 6 ? 21 : 19;

      wardDists.forEach((dist, di) => {
        const py = startY + di * pitch;
        const dSel = state.selectedId === dist.id;
        const isHit = hasQuery && matchesSearch(dist);
        const chipG = el('g', { cursor: 'pointer' }, wg);
        el('rect', {
          x: col.x + 10, y: py, width: 174, height: chipH, rx: 4,
          fill: dSel ? meta.color : isHit ? T.cardFocusFill : T.isDark ? '#25242c' : '#f3efe6',
          stroke: dSel ? '#facc15' : isHit ? T.accent : T.cardStroke,
          'stroke-width': dSel ? 1.8 : isHit ? 1.5 : 1,
        }, chipG);

        const pipCol = dSel ? '#ffffff' : ovMode === 'watch' ? WATCH_COLORS[dist.watch] : CLASS_COLORS[dist.social];
        el('rect', { x: col.x + 12.5, y: py + 3.5, width: 3.2, height: chipH - 7, rx: 1.5, fill: pipCol }, chipG);

        text({
          x: col.x + 19,
          y: chipH >= 30 ? py + 13 : py + chipH * 0.67,
          fill: dSel ? '#ffffff' : T.textPrimary,
          'font-size': n >= 7 ? '8.4' : '8.7',
          'font-weight': dSel ? '700' : '600',
        }, trunc(dist.name, 22), chipG);

        if (chipH >= 30) {
          text({
            x: col.x + 19, y: py + 24.5,
            fill: dSel ? 'rgba(255,255,255,0.88)' : T.textMuted,
            'font-size': '7.4', 'font-weight': '500',
          }, trunc(ovMode === 'watch' ? `Watch: ${dist.watch}` : dist.type, 28), chipG);
        }

        const rightTag = ovMode === 'watch' ? WATCH_SHORT[dist.watch] || dist.watch : CLASS_SHORT[dist.social] || dist.social;
        const rCol = dSel ? 'rgba(255,255,255,0.92)' : ovMode === 'watch' ? WATCH_COLORS[dist.watch] : T.textMuted;
        text({
          x: col.x + 179,
          y: chipH >= 30 ? py + 13 : py + chipH * 0.65,
          fill: rCol,
          'font-size': '6.8', 'font-weight': '700',
          'text-anchor': 'end',
        }, rightTag, chipG);

        bindDistrictNode(chipG, dist);
      });

      // Clicking the ward chamber (outside a chip) opens its first district.
      wg.addEventListener('click', () => {
        const first = wardDists[0];
        if (first) appHooks.selectDistrict(first.id, true);
      });
    });
  });

  // 5. Right margin: City of the Dead + metrics key card
  const cotdDists = DISTRICTS.filter((d) => d.ward === 'City of the Dead');
  const cotdColor = REGION_META['City of the Dead'].color;
  const cotdSel = cotdDists.some((d) => d.id === state.selectedId);
  el('rect', {
    x: 1204, y: 148, width: 202, height: 202, rx: 8,
    fill: cotdSel ? T.cardFocusFill : T.cotdBg,
    stroke: cotdSel ? T.accent : cotdColor,
    'stroke-width': cotdSel ? 2.2 : 1.4,
  });
  [
    { y: 167, t: 'CITY OF THE DEAD', s: '9.6', w: '800', c: T.cotdText },
    { y: 181, t: 'Pop. 800 \u00B7 Outside Syrania', s: '8.3', w: '600', c: T.textMuted },
    {
      y: 195,
      t: ovMode === 'climate' ? 'Wind-Swept Cliff Tombs' : ovMode === 'watch' ? 'Warden Gaia vs. Lich Gath' : 'Skycoaches & flight fail here',
      s: '8.2', w: '600', c: T.rivalText,
    },
  ].forEach((ln) => {
    text({ x: 1216, y: ln.y, fill: ln.c, 'font-size': ln.s, 'font-weight': ln.w }, ln.t);
  });

  cotdDists.forEach((dist, ci) => {
    const py = 207 + ci * 48;
    const dSel = state.selectedId === dist.id;
    const isHit = hasQuery && matchesSearch(dist);
    const cg = el('g', { cursor: 'pointer' });
    el('rect', {
      x: 1215, y: py, width: 180, height: 42, rx: 5,
      fill: dSel ? cotdColor : isHit ? T.cardFocusFill : T.cardFill,
      stroke: dSel ? '#facc15' : isHit ? T.accent : T.cardStroke,
      'stroke-width': dSel ? 1.8 : 1.1,
    }, cg);
    text({ x: 1225, y: py + 17, fill: dSel ? '#ffffff' : T.textPrimary, 'font-size': '9.4', 'font-weight': '700' }, dist.name, cg);
    text({ x: 1225, y: py + 31, fill: dSel ? 'rgba(255,255,255,0.88)' : T.textMuted, 'font-size': '8', 'font-weight': '500' }, COTD_SUBS[dist.id] || dist.type, cg);
    bindDistrictNode(cg, dist);
  });
  [
    { y: 318, t: 'No aerial flight past cliff edge', c: T.rivalText },
    { y: 334, t: 'Darkeye sipped in shadows below', c: T.textMuted },
  ].forEach((ln) => {
    text({ x: 1216, y: ln.y, fill: ln.c, 'font-size': '8.1', 'font-weight': '500' }, ln.t);
  });

  // Architectural reference key card
  el('rect', { x: 1204, y: 362, width: 202, height: 414, rx: 8, fill: T.keyBg, stroke: T.keyStroke, 'stroke-width': 1.2 });
  [
    { y: 384, t: 'VERTICAL CITY METRICS', s: '9.2', w: '800', c: T.accent },
    { y: 405, t: `Districts Shown: ${DISTRICTS.length} / ${DISTRICTS.length}`, s: '8.9', w: '700', c: T.textPrimary },
    { y: 421, t: 'Stacked Wards: 20 / 20', s: '8.8', w: '600', c: T.textSecondary },
    { y: 441, t: 'Settled Residents: 190,600', s: '8.9', w: '600', c: T.textPrimary },
    { y: 457, t: 'Total Metropolis: 211,850', s: '8.9', w: '600', c: T.textPrimary },
    { y: 478, t: 'Spire Height: 100 ft to ~1 mi', s: '8.5', w: '500', c: T.textSecondary },
    { y: 494, t: 'Wall Taper: 15 ft \u2192 10 ft \u2192 5 ft', s: '8.5', w: '500', c: T.textSecondary },
    { y: 510, t: 'Sky-Safety: 25-galifar bounty', s: '8.5', w: '500', c: T.textSecondary },
    { y: 536, t: 'SHARN WATCH: 2,126 ACTIVE', s: '8.8', w: '700', c: T.skyText },
    { y: 553, t: '504 Sword \u00B7 576 Daggerwatch', s: '8.3', w: '500', c: T.textMuted },
    { y: 569, t: '450 Warden \u00B7 596 Black Arch', s: '8.3', w: '500', c: T.textMuted },
    { y: 587, t: '+500 Deneith Blademarks', s: '8.3', w: '600', c: T.textPrimary },
    { y: 603, t: '+60 Kundarak Silver Guard', s: '8.3', w: '600', c: T.textPrimary },
    { y: 632, t: 'CUTAWAY READING GUIDE', s: '8.8', w: '800', c: T.accent },
    { y: 650, t: '\u25AE Left pip: Social Standing (or Watch status)', s: '8.1', w: '500', c: T.textSecondary },
    { y: 666, t: '\u25AE Search dims non-matching tiles', s: '8.1', w: '500', c: T.textSecondary },
    { y: 682, t: '\u25AE Gold frame: Active selection', s: '8.1', w: '500', c: T.textSecondary },
    { y: 710, t: `Click any of the ${DISTRICTS.length} district tiles`, s: '8.3', w: '600', c: T.accent },
    { y: 725, t: 'to open its dossier & guide.', s: '8.3', w: '500', c: T.textMuted },
  ].forEach((ln) => {
    text({ x: 1216, y: ln.y, fill: ln.c, 'font-size': ln.s, 'font-weight': ln.w }, ln.t);
  });

  // 6. Subterranean tiers: Down Below (Sewers + Depths) & Upper Cogs
  const downBelowMeta: Record<string, { x: number; w: number; title: string; desc: string; col: string }> = {
    'the-sewers': {
      x: 174, w: 608,
      title: 'The Sewers (Down Below)',
      desc: ovMode === 'watch' ? 'Water Purifiers Patrolled \u00B7 Quiet Folk'
        : ovMode === 'history' ? 'Halfling/Shifter Clans & Old Aqueducts'
        : 'Quiet Folk Goblins & Rival Sewer Clans (Drainage Pipes)',
      col: '#57534e',
    },
    'the-depths': {
      x: 794, w: 612,
      title: 'The Depths (Old Sharn Ruins)',
      desc: ovMode === 'watch' ? 'ZERO WATCH \u00B7 SEALED RUINS'
        : ovMode === 'history' ? "Ja'Shaarat (10,000+ Yrs) & War of the Mark Vaults"
        : "Ancient Goblinoid Ja'Shaarat & War of the Mark Seal Vaults",
      col: '#9a3412',
    },
  };
  DISTRICTS.filter((d) => d.ward === 'Down Below').forEach((dist) => {
    const sub = downBelowMeta[dist.id] || { x: 174, w: 608, title: dist.name, desc: dist.type, col: '#57534e' };
    const isSel = state.selectedId === dist.id;
    const isHit = hasQuery && matchesSearch(dist);
    const g = el('g', { cursor: 'pointer' });
    el('rect', {
      x: sub.x, y: 800, width: sub.w, height: 70, rx: 6,
      fill: isSel ? T.cardFocusFill : T.cardFill,
      stroke: isSel || isHit ? T.accent : sub.col,
      'stroke-width': isSel ? 2.2 : isHit ? 1.8 : 1.3,
    }, g);
    text({ x: sub.x + 14, y: 825, fill: T.textPrimary, 'font-size': '10.4', 'font-weight': '700' }, sub.title, g);
    text({ x: sub.x + 14, y: 845, fill: ovMode === 'watch' ? T.rivalText : T.textSecondary, 'font-size': '9' }, sub.desc, g);
    bindDistrictNode(g, dist);
  });

  // Upper Cogs volcanic bedrock chamber
  el('rect', { x: 174, y: 882, width: 1232, height: 96, rx: 8, fill: T.cogsBg, stroke: T.cogsStroke, 'stroke-width': 1.5 });
  text(
    { x: 188, y: 901, fill: T.cogsText, 'font-size': '9.5', 'font-weight': '800', 'letter-spacing': '1.2' },
    ovMode === 'watch' ? 'UPPER COGS (POP. 6,200) \u2022 ZERO SHARN WATCH GARRISON \u2022 NOLAN TORANAK'
      : ovMode === 'climate' ? 'UPPER COGS \u2022 OPPRESSIVE VOLCANIC HEAT & MAGMA CONDUITS'
      : 'THE COGS & VOLCANIC LAKE OF MAGMA (POP. 6,200) \u2022 CANNITH FORGES & KHYBER UNDERCITY',
  );

  DISTRICTS.filter((d) => d.ward === 'Upper Cogs').forEach((dist, ci) => {
    const cx = 188 + ci * 405;
    const isSel = state.selectedId === dist.id;
    const isHit = hasQuery && matchesSearch(dist);
    const g = el('g', { cursor: 'pointer' });
    el('rect', {
      x: cx, y: 910, width: 394, height: 56, rx: 6,
      fill: isSel ? '#431407' : '#2c1309',
      stroke: isSel ? '#facc15' : isHit ? T.accent : '#ea580c',
      'stroke-width': isSel ? 2.2 : isHit ? 1.8 : 1.2,
    }, g);
    text({ x: cx + 14, y: 932, fill: '#fef3c7', 'font-size': '10.4', 'font-weight': '700' }, dist.name, g);
    text({ x: cx + 14, y: 951, fill: '#fdba74', 'font-size': '8.9' }, ovMode === 'watch' ? 'Zero Watch Patrols \u00B7 Private Guards Only' : COG_SUBS[dist.id] || dist.type, g);
    bindDistrictNode(g, dist);
  });
}

registerHooks({ renderElevationView });
