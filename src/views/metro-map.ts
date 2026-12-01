/* ==========================================================================
 * Atlas of Sharn — View 1: NYC-style Sharn Transit & Skybridge Map
 *
 * Station positions come precomputed from `District.metroCoords`.
 * ========================================================================== */

import type { District, MetroPoint, RegionName } from '../types/atlas';
import { DISTRICTS } from '../data/districts';
import { REGION_META } from '../data/regions';
import { FACTION_BY_ID } from '../data/factions';
import { CALENDAR_BY_ID, COMMUNITY_BY_ID, ARRIVAL_GATEWAY_INFO } from '../data/almanac';
import { ICON_TYPES, MAP_ICONS_BY_DISTRICT } from '../data/locations-index';
import { state } from '../state/store';
import { appHooks, registerHooks } from '../state/hooks';
import { el, escapeHtml, getDistrictColor, getThemeTokens, hideTooltip, moveTooltip, showTooltip } from '../utils/dom';
import { matchesSearch } from '../utils/selectors';

/* --------------------------------------------------------------------------
 * Network definition
 * ------------------------------------------------------------------------ */

export type MetroTransferKind = 'bridge' | 'air' | 'cliff' | 'lift' | 'shaft';

/** `[fromId, toId, kind, label]` hub-to-hub connector. */
export type MetroTransfer = readonly [from: string, to: string, kind: MetroTransferKind, label: string];

export const METRO_TRANSFERS: readonly MetroTransfer[] = [
  // Upper Skybridges, Skyway Air Drops & Necropolis Cliff Bridges
  ['clifftop', 'highest-towers', 'bridge', 'Upper Skybridge (Dura \u2194 Central)'],
  ['highest-towers', 'university-district', 'bridge', 'Upper Skybridge (Central \u2194 Morgrave)'],
  ['university-district', 'crystal-bridge', 'bridge', 'Upper Skybridge (Menthis \u2194 Northedge)'],
  ['crystal-bridge', 'twelve-pillars', 'bridge', 'Upper Skybridge (Northedge \u2194 Twelve Pillars)'],
  ['highest-towers', 'azure', 'air', 'Skycoach / Air Lift (Highest Towers \u2194 Azure)'],
  ['university-district', 'brilliant', 'air', 'Skycoach / Air Lift (Morgrave \u2194 Brilliant)'],
  ['crystal-bridge', 'dragon-crypts', 'cliff', 'Necropolis Ridge Bridge (to Dragon Crypts)'],
  ['copper-arch', 'haldens-tomb', 'cliff', "Eastern Necropolis Bridge (to Halden's Tomb)"],
  // Mid-City Market & Guild Crosstown Bridges
  ['the-bazaar', 'tradefair', 'bridge', 'Mid-City Bridge (The Bazaar \u2194 Tradefair)'],
  ['dragon-towers', 'everbright', 'bridge', 'Mid-City Bridge (Dragon Towers \u2194 Everbright)'],
  ['everbright', 'holdfast', 'bridge', 'Mid-City Bridge (Menthis \u2194 Northedge)'],
  ['holdfast', 'deathsgate', 'bridge', 'Mid-City Bridge (Northedge \u2194 Deathsgate)'],
  // Lower Waterfront Lifts & Crosstown Spans
  ['ships-towers', 'precarious', 'lift', 'Cliffside Cargo Cranes (Docks \u2194 Precarious)'],
  ['ships-towers', 'callestan', 'lift', 'Cliffside Stairways (Waterfront \u2194 Callestan)'],
  ['precarious', 'boldreis-hearth', 'bridge', 'Lower Crosstown Bridge (Dura \u2194 Central)'],
  ['north-towers', 'center-bridge', 'bridge', 'Lower Crosstown Bridge (Central \u2194 Menthis)'],
  ['center-bridge', 'north-market', 'bridge', 'Lower Crosstown Bridge (Menthis \u2194 Northedge)'],
  ['north-market', 'cogsgate', 'bridge', 'Lower Crosstown Bridge (Northedge \u2194 Cogsgate)'],
  // Subterranean Cogs Lift Shafts
  ['precarious', 'ashblack', 'shaft', 'Western Cogs Shaft (Precarious \u2194 Ashblack)'],
  ['north-towers', 'khybers-gate', 'shaft', "Central Undercity Shaft (North Towers \u2194 Khyber's Gate)"],
  ['downstairs', 'the-sewers', 'shaft', 'Sewer Grate Descent (Downstairs \u2194 The Sewers)'],
  ['cogsgate', 'blackbones', 'shaft', 'Cogsgate Foundry Shaft (Cogsgate \u2194 Blackbones)'],
  ['terminus', 'the-depths', 'shaft', 'Eastern Ruins Descent (Terminus \u2194 The Depths)'],
];

export const MAJOR_METRO_HUBS: ReadonlySet<string> = new Set([
  'azure', 'brilliant', 'dragon-crypts', 'haldens-tomb',
  'clifftop', 'highest-towers', 'university-district', 'crystal-bridge', 'twelve-pillars', 'copper-arch',
  'the-bazaar', 'tradefair', 'dragon-towers', 'everbright', 'holdfast', 'deathsgate',
  'ships-towers', 'precarious', 'callestan', 'boldreis-hearth', 'north-towers', 'center-bridge', 'downstairs', 'north-market', 'cogsgate', 'terminus',
  'ashblack', 'khybers-gate', 'the-sewers', 'blackbones', 'the-depths',
]);

export interface MetroTrunkSpec {
  reg: RegionName;
  ids: string[];
  /** Horizontal trunk (bullet sits left of the first station). */
  horiz: boolean;
}

const COGS_ORDER = ['ashblack', 'khybers-gate', 'the-sewers', 'blackbones', 'the-depths'];

const idsOf = (region: RegionName): string[] => DISTRICTS.filter((d) => d.region === region).map((d) => d.id);

/** One trunk line per quarter, in station order. */
export function getMetroTrunkSpecs(): MetroTrunkSpec[] {
  return [
    { reg: 'Skyway', ids: ['azure', 'brilliant'], horiz: true },
    { reg: 'City of the Dead', ids: ['dragon-crypts', 'haldens-tomb'], horiz: true },
    { reg: 'Cliffside', ids: idsOf('Cliffside'), horiz: false },
    { reg: 'Dura', ids: idsOf('Dura'), horiz: false },
    { reg: 'Central Plateau', ids: idsOf('Central Plateau'), horiz: false },
    { reg: 'Menthis Plateau', ids: idsOf('Menthis Plateau'), horiz: false },
    { reg: 'Northedge', ids: idsOf('Northedge'), horiz: false },
    { reg: "Tavick's Landing", ids: idsOf("Tavick's Landing"), horiz: false },
    { reg: 'The Cogs', ids: COGS_ORDER, horiz: true },
  ];
}

/** Station positions keyed by district id (from precomputed `metroCoords`). */
const STATION_COORDS: Readonly<Record<string, MetroPoint>> = Object.fromEntries(
  DISTRICTS.map((d) => [d.id, d.metroCoords]),
);

/** SVG path that joins stations with 45° elbows (octilinear transit style). */
export function buildOctilinearPath(pts: readonly MetroPoint[]): string {
  const first = pts[0];
  if (!first) return '';
  let d = `M ${first.x},${first.y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    if (a.x !== b.x && a.y !== b.y) {
      const midY = Math.round((a.y + b.y) / 2);
      const elbow = Math.min(18, Math.abs(midY - a.y));
      d += ` L ${a.x},${midY - elbow} L ${b.x},${midY + elbow} L ${b.x},${b.y}`;
    } else {
      d += ` L ${b.x},${b.y}`;
    }
  }
  return d;
}

/* --------------------------------------------------------------------------
 * Pan & zoom
 * ------------------------------------------------------------------------ */

export function applyMetroTransform(): void {
  const world = document.getElementById('metroWorld');
  if (world) {
    world.setAttribute('transform', `translate(${state.metroPanX}, ${state.metroPanY}) scale(${state.metroZoom})`);
  }
}

export function zoomMetro(factor: number): void {
  state.metroZoom = Math.max(0.75, Math.min(2.8, state.metroZoom * factor));
  applyMetroTransform();
}

export function resetMetroTransform(): void {
  state.metroZoom = 1;
  state.metroPanX = 0;
  state.metroPanY = 0;
  applyMetroTransform();
}

let metroInteractionsBound = false;

/** Wheel zoom, mouse/touch pan, >5px drag click suppression, blur/mouseleave reset. Idempotent. */
export function initMetroInteractions(): void {
  const vp = document.getElementById('metroViewport');
  if (!vp || metroInteractionsBound) return;
  metroInteractionsBound = true;
  let originX = 0;
  let originY = 0;

  vp.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      zoomMetro(e.deltaY < 0 ? 1.12 : 0.89);
    },
    { passive: false },
  );
  vp.addEventListener('mousedown', (e) => {
    state.metroDragging = true;
    state.metroDragMoved = false;
    originX = e.clientX;
    originY = e.clientY;
    state.metroDragStartX = e.clientX - state.metroPanX;
    state.metroDragStartY = e.clientY - state.metroPanY;
  });
  window.addEventListener('mousemove', (e) => {
    if (!state.metroDragging) return;
    if (Math.hypot(e.clientX - originX, e.clientY - originY) > 5) {
      state.metroDragMoved = true;
    }
    state.metroPanX = e.clientX - state.metroDragStartX;
    state.metroPanY = e.clientY - state.metroDragStartY;
    applyMetroTransform();
  });
  window.addEventListener('mouseup', () => {
    state.metroDragging = false;
  });
  window.addEventListener('blur', () => {
    state.metroDragging = false;
    state.metroDragMoved = false;
  });
  document.addEventListener('mouseleave', () => {
    state.metroDragging = false;
  });

  vp.addEventListener(
    'touchstart',
    (e) => {
      const t = e.touches[0];
      if (e.touches.length === 1 && t) {
        state.metroDragging = true;
        state.metroDragMoved = false;
        originX = t.clientX;
        originY = t.clientY;
        state.metroDragStartX = t.clientX - state.metroPanX;
        state.metroDragStartY = t.clientY - state.metroPanY;
      }
    },
    { passive: true },
  );
  vp.addEventListener(
    'touchmove',
    (e) => {
      const t = e.touches[0];
      if (!state.metroDragging || e.touches.length !== 1 || !t) return;
      if (Math.hypot(t.clientX - originX, t.clientY - originY) > 5) {
        state.metroDragMoved = true;
      }
      state.metroPanX = t.clientX - state.metroDragStartX;
      state.metroPanY = t.clientY - state.metroDragStartY;
      applyMetroTransform();
    },
    { passive: true },
  );
  vp.addEventListener('touchend', () => {
    state.metroDragging = false;
  });
}

/* --------------------------------------------------------------------------
 * Line filter bar
 * ------------------------------------------------------------------------ */

export function renderMetroLineBar(): void {
  const bar = document.getElementById('metroLineBar');
  if (!bar) return;

  const allActive = state.metroFilterRegion === 'all';
  let html = `
    <button type="button" data-metro-line="all" class="atlas-chip ${allActive ? 'is-active' : ''} px-2.5 py-1 text-[11px] flex items-center gap-1.5">
      <span>All 9 Lines</span>
    </button>
  `;
  (Object.entries(REGION_META) as Array<[RegionName, (typeof REGION_META)[RegionName]]>).forEach(([reg, meta]) => {
    const active = state.metroFilterRegion === reg;
    html += `
      <button type="button" data-metro-line="${escapeHtml(reg)}" class="atlas-chip ${active ? 'is-active' : ''} px-2 py-1 text-[11px] flex items-center gap-1.5">
        <span class="line-bullet w-4 h-4 text-[9.5px]" style="background:${meta.color}; color:${meta.textCol}">${meta.code}</span>
        <span class="hidden sm:inline">${escapeHtml(reg)}</span>
      </button>
    `;
  });
  bar.innerHTML = html;
  bar.querySelectorAll<HTMLButtonElement>('button[data-metro-line]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.metroLine;
      if (v) filterMetroLine(v as RegionName | 'all');
    });
  });
}

/** Toggle a quarter's line (clicking the active line again restores all 9). */
export function filterMetroLine(region: RegionName | 'all'): void {
  state.metroFilterRegion = state.metroFilterRegion === region && region !== 'all' ? 'all' : region;
  renderMetroLineBar();
  renderMetroMap();
  if (region !== 'all') {
    appHooks.openRegionDossier(region);
  }
}

/** Jump to the transit view with one quarter's line isolated. */
export function spotlightRegion(region: RegionName): void {
  appHooks.switchView('metro');
  state.metroFilterRegion = region;
  renderMetroLineBar();
  renderMetroMap();
  appHooks.openRegionDossier(region);
}

/* --------------------------------------------------------------------------
 * Render
 * ------------------------------------------------------------------------ */

interface BoroughZone {
  reg: RegionName;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub: string;
  walled?: boolean;
}

const BOROUGH_ZONES: BoroughZone[] = [
  { reg: 'Dura', x: 222, y: 162, w: 225, h: 720, label: 'DURA PLATEAU', sub: 'Oldest Quarter \u2022 Docks to Clifftop' },
  { reg: 'Central Plateau', x: 482, y: 162, w: 235, h: 720, label: 'CENTRAL PLATEAU', sub: 'Walled Civic & Guild Heart', walled: true },
  { reg: 'Menthis Plateau', x: 752, y: 162, w: 235, h: 720, label: 'MENTHIS PLATEAU', sub: 'Morgrave & Theaters' },
  { reg: 'Northedge', x: 1008, y: 162, w: 215, h: 720, label: 'NORTHEDGE', sub: 'Quiet Residences & North Market' },
  { reg: "Tavick's Landing", x: 1254, y: 162, w: 252, h: 720, label: "TAVICK'S LANDING", sub: 'Overland Gate & Twelve Pillars' },
];

const isHorizontalStation = (d: District): boolean =>
  d.stratum === 'skyway' || d.region === 'City of the Dead' || d.stratum === 'cogs';

export function renderMetroMap(): void {
  const svg = document.getElementById('metroSvg');
  if (!svg) return;
  let world: Element | null = document.getElementById('metroWorld');
  if (!world) {
    svg.innerHTML = '';
    world = el('g', { id: 'metroWorld' }, svg);
  }
  world.innerHTML = '';
  const T = getThemeTokens();

  // 1. Editorial transit canvas backdrop
  el('rect', { x: 0, y: 0, width: 1620, height: 1060, fill: T.canvasBg }, world);

  // Dagger River curving down the west side into The Hilt
  el('path', { d: 'M 0,0 L 165,0 L 165,640 Q 165,785 210,875 L 1620,875 L 1620,922 L 0,922 Z', fill: T.waterFill }, world);
  el('path', { d: 'M 165,0 L 165,640 Q 165,785 210,875 L 1620,875', fill: 'none', stroke: T.waterStroke, 'stroke-width': 1.8 }, world);
  const waterOp = T.isDark ? 0.52 : 0.72;
  el('text', { x: 40, y: 400, fill: T.waterLabel, 'fill-opacity': waterOp, 'font-size': '13', 'font-weight': '700', 'letter-spacing': '7', transform: 'rotate(-90 40 400)', 'text-anchor': 'middle' }, world).textContent = 'DAGGER RIVER';
  el('text', { x: 890, y: 904, fill: T.waterLabel, 'fill-opacity': waterOp, 'font-size': '12', 'font-weight': '700', 'letter-spacing': '10', 'text-anchor': 'middle' }, world).textContent = 'THE HILT BAY & HARBOR WATERFRONT';

  // Stylized plateau borough zone blocks
  BOROUGH_ZONES.forEach((bz) => {
    const meta = REGION_META[bz.reg];
    const isDim = state.metroFilterRegion !== 'all' && state.metroFilterRegion !== bz.reg;
    el('rect', {
      x: bz.x, y: bz.y, width: bz.w, height: bz.h, rx: 10,
      fill: T.zoneFill, 'fill-opacity': T.isDark ? 0.75 : 0.92,
      stroke: bz.walled ? meta.color : T.zoneStroke,
      'stroke-opacity': isDim ? 0.16 : bz.walled ? 0.55 : 0.9,
      'stroke-width': bz.walled ? 1.8 : 1.1,
      'stroke-dasharray': bz.walled ? '6 4' : '',
    }, world);
    const ht = el('text', { x: bz.x + 14, y: 30, fill: T.isDark ? meta.color : meta.stroke, 'font-size': '10.5', 'font-weight': '800', 'letter-spacing': '0.6', opacity: isDim ? 0.3 : 1, cursor: 'pointer' }, world);
    ht.textContent = bz.label;
    el('text', { x: bz.x + 14, y: 42, fill: T.textMuted, 'font-size': '8.5', opacity: isDim ? 0.3 : 0.95 }, world).textContent = bz.sub;
    ht.addEventListener('click', () => filterMetroLine(bz.reg));
  });

  // Floating Skyway cloud disk, City of the Dead cliff ridge & Cogs magma trench
  el('rect', { x: 482, y: 54, width: 420, height: 86, rx: 43, fill: T.skyBg, 'fill-opacity': T.isDark ? 0.72 : 0.92, stroke: T.skyStroke, 'stroke-opacity': 0.7, 'stroke-width': 1.4, 'stroke-dasharray': '5 3' }, world);
  el('text', { x: 692, y: 71, fill: T.skyText, 'font-size': '9', 'font-weight': '700', 'letter-spacing': '1.2', 'text-anchor': 'middle' }, world).textContent = 'SKYWAY CLOUD-ISLANDS \u2022 1+ MILE ALOFT (AIR ACCESS ONLY)';

  el('rect', { x: 992, y: 54, width: 410, height: 86, rx: 10, fill: T.cotdBg, 'fill-opacity': T.isDark ? 0.88 : 0.95, stroke: T.cotdStroke, 'stroke-opacity': 0.65, 'stroke-width': 1.2 }, world);
  el('text', { x: 1197, y: 71, fill: T.cotdText, 'font-size': '9', 'font-weight': '700', 'letter-spacing': '1', 'text-anchor': 'middle' }, world).textContent = 'NORTHERN CLIFFS \u2022 CITY OF THE DEAD (OUTSIDE SYRANIA)';

  el('rect', { x: 222, y: 936, width: 1284, height: 102, rx: 10, fill: T.cogsBg, 'fill-opacity': 0.96, stroke: T.cogsStroke, 'stroke-opacity': 0.6, 'stroke-width': 1.4 }, world);
  el('text', { x: 242, y: 956, fill: T.cogsText, 'font-size': '9.5', 'font-weight': '700', 'letter-spacing': '1.2' }, world).textContent = 'THE COGS & SUBTERRANEAN DEPTHS \u2022 VOLCANIC FOUNDRIES, SEWERS & SEALED RUINS';

  // Elevation band hairlines (labels on the right margin keep Cliffside clear)
  [
    { y: 168, lbl: 'UPPER CITY', col: T.isDark ? '#d1a45c' : '#9a671f' },
    { y: 414, lbl: 'MIDDLE CITY', col: T.isDark ? '#6ee7b7' : '#047857' },
    { y: 660, lbl: 'LOWER & DOCKS', col: T.isDark ? '#fdba74' : '#9a3412' },
  ].forEach((g) => {
    el('line', { x1: 60, y1: g.y, x2: 1585, y2: g.y, stroke: g.col, 'stroke-opacity': T.isDark ? 0.16 : 0.22, 'stroke-width': 1, 'stroke-dasharray': '4 6' }, world);
    el('text', { x: 1582, y: g.y - 6, fill: g.col, 'fill-opacity': T.isDark ? 0.8 : 0.88, 'font-size': '8.8', 'font-weight': '700', 'letter-spacing': '1.1', 'text-anchor': 'end' }, world).textContent = g.lbl;
  });

  // 2. Station coords (precomputed)
  const stationCoords = STATION_COORDS;

  // 3. Map key box in the open top-left quadrant
  const legG = el('g', {}, world);
  el('rect', { x: 54, y: 48, width: 392, height: 96, rx: 8, fill: T.keyBg, stroke: T.keyStroke, 'stroke-width': 1.2 }, legG);
  el('text', { x: 68, y: 66, fill: T.accent, 'font-size': '9.5', 'font-weight': '700', 'letter-spacing': '1.2' }, legG).textContent = 'SHARN TRANSIT KEY (ALL 97 DISTRICTS)';
  el('rect', { x: 68, y: 78, width: 18, height: 10, rx: 5, fill: T.hubFill, stroke: T.hubStroke, 'stroke-width': 1.8 }, legG);
  el('text', { x: 92, y: 86.5, fill: T.textPrimary, 'font-size': '9.5', 'font-weight': '600' }, legG).textContent = 'Transfer Hub';
  el('circle', { cx: 185, cy: 83, r: 4.5, fill: REGION_META['Central Plateau'].color, stroke: T.keyBg, 'stroke-width': 1.4 }, legG);
  el('text', { x: 196, y: 86.5, fill: T.textSecondary, 'font-size': '9.5' }, legG).textContent = 'Local Stop';
  el('line', { x1: 270, y1: 83, x2: 300, y2: 83, stroke: T.bridgeStroke, 'stroke-width': 3.2, 'stroke-linecap': 'round' }, legG);
  el('text', { x: 306, y: 86.5, fill: T.textSecondary, 'font-size': '9.5' }, legG).textContent = 'Skybridge Span';
  el('line', { x1: 68, y1: 106, x2: 96, y2: 106, stroke: REGION_META['Skyway'].color, 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, legG);
  el('text', { x: 102, y: 109.5, fill: T.skyText, 'font-size': '9.5', 'font-weight': '600' }, legG).textContent = 'Air Drop / Rail';
  el('line', { x1: 196, y1: 106, x2: 224, y2: 106, stroke: REGION_META['The Cogs'].color, 'stroke-width': 2.5, 'stroke-dasharray': '5 3' }, legG);
  el('text', { x: 230, y: 109.5, fill: T.isDark ? '#fdba74' : '#c2410c', 'font-size': '9.5', 'font-weight': '600' }, legG).textContent = 'Deep Cogs Shaft';
  el('line', { x1: 325, y1: 106, x2: 352, y2: 106, stroke: T.textMuted, 'stroke-width': 2.5, 'stroke-dasharray': '3 3' }, legG);
  el('text', { x: 358, y: 109.5, fill: T.textSecondary, 'font-size': '9.5' }, legG).textContent = 'Cliff Span';
  el('text', { x: 68, y: 129, fill: T.textMuted, 'font-size': '9' }, legG).textContent = 'Skycoach fares: 1 silver sovereign/mi \u2022 Click any station to inspect district';

  // 4. Hub-to-hub skybridges, air corridors, cliff links & deep shafts
  const transferGroup = el('g', {}, world);
  METRO_TRANSFERS.forEach(([aId, bId, kind]) => {
    const p1 = stationCoords[aId];
    const p2 = stationCoords[bId];
    if (!p1 || !p2) return;
    const pathD = buildOctilinearPath([p1, p2]);
    if (kind === 'bridge') {
      el('path', { d: pathD, fill: 'none', stroke: T.bridgeCasing, 'stroke-width': 7.5, 'stroke-linecap': 'round' }, transferGroup);
      el('path', { d: pathD, fill: 'none', stroke: T.bridgeStroke, 'stroke-width': 2.8, 'stroke-linecap': 'round', 'stroke-opacity': T.isDark ? 0.6 : 0.72 }, transferGroup);
    } else if (kind === 'air') {
      el('path', { d: pathD, fill: 'none', stroke: REGION_META['Skyway'].color, 'stroke-width': 2.6, 'stroke-dasharray': '5 4', 'stroke-opacity': 0.7 }, transferGroup);
    } else if (kind === 'cliff') {
      el('path', { d: pathD, fill: 'none', stroke: T.textMuted, 'stroke-width': 2.5, 'stroke-dasharray': '4 4', 'stroke-opacity': 0.65 }, transferGroup);
    } else if (kind === 'lift') {
      el('path', { d: pathD, fill: 'none', stroke: REGION_META['Cliffside'].color, 'stroke-width': 2.8, 'stroke-dasharray': '6 3', 'stroke-opacity': 0.75 }, transferGroup);
    } else {
      el('path', { d: pathD, fill: 'none', stroke: REGION_META['The Cogs'].color, 'stroke-width': 2.8, 'stroke-dasharray': '6 4', 'stroke-opacity': 0.75 }, transferGroup);
    }
  });

  // Orien Lightning Rail overland track exiting Terminus eastbound
  const termPos = stationCoords['terminus'];
  if (termPos) {
    el('line', { x1: termPos.x, y1: termPos.y, x2: 1605, y2: termPos.y, stroke: REGION_META['Skyway'].color, 'stroke-width': 5, 'stroke-dasharray': '11 5', 'stroke-opacity': 0.9 }, transferGroup);
    el('text', { x: 1602, y: termPos.y - 10, fill: T.skyText, 'font-size': '9.5', 'font-weight': '800', 'text-anchor': 'end' }, transferGroup).textContent = '\u26A1 ORIEN LIGHTNING RAIL & OLD ROAD \u2192 WROAT';
  }

  // 5. Bold octilinear quarter transit arteries
  const lineGroup = el('g', {}, world);
  getMetroTrunkSpecs().forEach((spec) => {
    const meta = REGION_META[spec.reg];
    const isDim = state.metroFilterRegion !== 'all' && state.metroFilterRegion !== spec.reg;
    const pts = spec.ids.map((id) => stationCoords[id]).filter((p): p is MetroPoint => Boolean(p));
    const head = pts[0];
    if (pts.length < 2 || !head) return;
    const dPath = buildOctilinearPath(pts);

    el('path', { d: dPath, fill: 'none', stroke: T.lineCasing, 'stroke-width': 10.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: isDim ? 0.25 : 0.95 }, lineGroup);
    el('path', { d: dPath, fill: 'none', stroke: meta.color, 'stroke-width': 6.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: isDim ? 0.22 : 0.96 }, lineGroup);

    const bx = spec.horiz ? head.x - 32 : head.x;
    const by = spec.horiz ? head.y : head.y - 21;
    const bg = el('g', { cursor: 'pointer', opacity: isDim ? 0.35 : 1 }, lineGroup);
    el('circle', { cx: bx, cy: by, r: 11.5, fill: meta.color, stroke: T.lineCasing, 'stroke-width': 2 }, bg);
    el('text', { x: bx, y: by + 4, fill: meta.textCol, 'font-size': '11', 'font-weight': '800', 'text-anchor': 'middle' }, bg).textContent = meta.code;
    bg.addEventListener('click', () => filterMetroLine(spec.reg));
  });

  // 6. All 97 interactive stations, transfer capsules, gate badges & labels
  const stationGroup = el('g', {}, world);
  const activeFac = state.activeFactionId ? FACTION_BY_ID[state.activeFactionId] ?? null : null;
  const activeComm = !activeFac && state.activeCommunityId ? COMMUNITY_BY_ID[state.activeCommunityId] ?? null : null;
  const activeHol = state.activeHolidayId ? CALENDAR_BY_ID[state.activeHolidayId] ?? null : null;

  DISTRICTS.forEach((d) => {
    const pos = stationCoords[d.id];
    if (!pos) return;
    const isSelected = d.id === state.selectedId;
    const isHub = MAJOR_METRO_HUBS.has(d.id);
    const isLineVisible = state.metroFilterRegion === 'all' || state.metroFilterRegion === d.region;
    const isMatch = matchesSearch(d);
    const inFac = activeFac ? activeFac.hqDistrictId === d.id || activeFac.territoryIds.includes(d.id) : true;
    const isFacHq = activeFac ? activeFac.hqDistrictId === d.id : false;
    const inComm = activeComm ? activeComm.districtIds.includes(d.id) : true;
    const inHol = activeHol ? activeHol.districtIds.includes(d.id) : true;
    const opacity = isLineVisible && isMatch && inFac && inComm && inHol ? 1 : 0.16;

    const g = el('g', { class: `metro-station ${isSelected ? 'selected' : ''}`, opacity }, stationGroup);
    const dotColor = getDistrictColor(d);

    if (activeHol && inHol) {
      el('circle', { cx: pos.x, cy: pos.y, r: 13, fill: activeHol.color, 'fill-opacity': 0.24, stroke: activeHol.color, 'stroke-width': 2.2, 'stroke-dasharray': '3 2' }, g);
    }
    if (activeFac && inFac) {
      el('circle', { cx: pos.x, cy: pos.y, r: isFacHq ? 12.5 : 10, fill: activeFac.color, 'fill-opacity': isFacHq ? 0.35 : 0.18, stroke: activeFac.color, 'stroke-width': isFacHq ? 2.5 : 1.6 }, g);
    }
    if (activeComm && inComm) {
      el('circle', { cx: pos.x, cy: pos.y, r: 12, fill: activeComm.color, 'fill-opacity': 0.24, stroke: activeComm.color, 'stroke-width': 2.2 }, g);
    }

    // Station shape: MTA capsule for transfer hubs, crisp circle for local stops
    if (isHub) {
      el('rect', { x: pos.x - 9, y: pos.y - 5.5, width: 18, height: 11, rx: 5.5, fill: T.hubFill, stroke: T.hubStroke, 'stroke-width': 2, class: 'station-dot' }, g);
      el('circle', { cx: pos.x, cy: pos.y, r: 2.6, fill: dotColor }, g);
    } else {
      el('circle', { cx: pos.x, cy: pos.y, r: 4.5, fill: dotColor, stroke: T.cardFill, 'stroke-width': 1.6, class: 'station-dot' }, g);
    }

    const isHoriz = isHorizontalStation(d);
    const icons = MAP_ICONS_BY_DISTRICT[d.id];
    const ic0 = icons?.[0];
    if (state.showMapIcons && ic0 && opacity > 0.5) {
      const imeta = ICON_TYPES[ic0.type] || ICON_TYPES.market;
      const ix = isHoriz ? pos.x : pos.x - 14;
      const iy = isHoriz ? pos.y - 13 : pos.y;
      el('circle', { cx: ix, cy: iy, r: 3.8, fill: imeta.color, stroke: T.cardFill, 'stroke-width': 1.2 }, g);
    }

    const lx = isHoriz ? pos.x : pos.x + 13;
    const ly = isHoriz ? (d.stratum === 'cogs' ? pos.y + 22 : pos.y + 21) : pos.y + 3.5;
    const inCogs = d.stratum === 'cogs';
    const lblFill = inCogs
      ? isSelected ? '#fcd34d' : '#f2f0ea'
      : isSelected ? T.accent : isHub ? T.textPrimary : T.textSecondary;

    el('text', {
      x: lx, y: ly,
      fill: lblFill,
      'font-size': isHub ? '10.6' : '9.9',
      'font-weight': isHub || isSelected ? '700' : '500',
      'text-anchor': isHoriz ? 'middle' : 'start',
      class: 'station-label',
    }, g).textContent = d.name;

    // Compact arrival gateway badge on the major ports (SCoT p. 38)
    const gate = ARRIVAL_GATEWAY_INFO[d.id];
    if (gate && d.id !== 'grayflood' && d.id !== 'terminus' && opacity >= 0.5) {
      const gx = d.id === 'ships-towers' ? pos.x + 13 : lx + d.name.length * 6.3 + 12;
      const gy = d.id === 'ships-towers' ? pos.y - 12 : pos.y + 2.5;
      el('text', { x: gx, y: gy, fill: T.skyText, 'font-size': '8.2', 'font-weight': '700' }, g).textContent = gate.badge;
    }

    g.addEventListener('click', () => {
      if (state.metroDragMoved) return;
      appHooks.selectDistrict(d.id, false);
    });
    g.addEventListener('mouseenter', (e) => showTooltip(d, e));
    g.addEventListener('mousemove', (e) => moveTooltip(e));
    g.addEventListener('mouseleave', hideTooltip);
  });

  applyMetroTransform();
}

registerHooks({ renderMetroMap, renderMetroLineBar, spotlightRegion });
