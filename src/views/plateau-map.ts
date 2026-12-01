/* ==========================================================================
 * Atlas of Sharn — View 2: Stratified Topographic Plateau Map (SVG)
 * ========================================================================== */

import type { District, MapIcon, Stratum } from '../types/atlas';
import { DISTRICTS } from '../data/districts';
import { CLASS_COLORS, REGION_META, WATCH_COLORS } from '../data/regions';
import { FACTION_BY_ID } from '../data/factions';
import { CALENDAR_BY_ID, COMMUNITY_BY_ID } from '../data/almanac';
import { ICON_TYPES, MAP_ICONS_BY_DISTRICT, resolveLocation, resolvePinTargets } from '../data/locations-index';
import { state } from '../state/store';
import { appHooks, registerHooks } from '../state/hooks';
import {
  el,
  escapeHtml,
  getCentroid,
  getDistrictColor,
  getThemeTokens,
  hideTooltip,
  moveTooltip,
  showTooltip,
  showTooltipHtml,
  type ClientPoint,
} from '../utils/dom';
import { matchesSearch } from '../utils/selectors';

const STRATA: Stratum[] = ['skyway', 'upper', 'middle', 'lower', 'cogs'];

/* --------------------------------------------------------------------------
 * Location pins
 * ------------------------------------------------------------------------ */

/**
 * Draw one clickable map pin. Clicking (when not a pan-drag) calls
 * `appHooks.openLocationByMapPin(districtId, label)`; a pin that bundles
 * 2+ canonical locations shows a count pip and gets `.loc-map-pin-multi`.
 */
export function renderLocationSvgIcon(
  ic: MapIcon,
  cx: number,
  cy: number,
  parent: Element,
  districtObj: District | null,
  scale = 1,
): SVGGElement {
  const meta = ICON_TYPES[ic.type] || ICON_TYPES.market;
  const T = getThemeTokens();
  const resolvedTargets = districtObj ? resolvePinTargets(districtObj.id, ic.label) : [];
  const isMulti = resolvedTargets.length > 1;

  const g = el('g', {
    transform: `translate(${cx}, ${cy}) scale(${scale})`,
    class: `loc-map-pin${isMulti ? ' loc-map-pin-multi' : ''} cursor-pointer`,
    role: 'button',
    tabindex: '0',
    'aria-haspopup': 'dialog',
    'aria-label': `Inspect ${ic.label}${districtObj ? ` in ${districtObj.name}` : ''}`,
    style: 'filter: drop-shadow(0 1px 2px rgba(0,0,0,0.22));',
  }, parent);

  // Concentric hover/focus ring cue
  el('circle', { class: 'loc-pin-ring', cx: 0, cy: 0, r: 11.2, fill: 'none', stroke: meta.color, 'stroke-width': 1.3, 'stroke-dasharray': '2.5 2' }, g);
  // Pin disc with category pigment border
  el('circle', { cx: 0, cy: 0, r: 8.5, fill: T.pinBg, stroke: meta.color, 'stroke-width': 1.7 }, g);

  // Minimal vector glyph inside the r=8.5 badge
  switch (ic.type) {
    case 'watch':
      el('path', { d: 'M 0,-4.8 L 4,-3.2 L 4,0.6 C 4,3.1 0,5.1 0,5.1 C 0,5.1 -4,3.1 -4,0.6 L -4,-3.2 Z', fill: meta.color }, g);
      break;
    case 'tavern':
      el('rect', { x: -3.4, y: -3.2, width: 5.2, height: 6.8, rx: 1, fill: meta.color }, g);
      el('path', { d: 'M 1.8,-1.8 L 3.8,-1.8 L 3.8,2 L 1.8,2', fill: 'none', stroke: meta.color, 'stroke-width': 1.2 }, g);
      el('line', { x1: -3.4, y1: -3.6, x2: 1.8, y2: -3.6, stroke: meta.color, 'stroke-width': 1.4 }, g);
      break;
    case 'magic':
      el('path', { d: 'M 0,-5.4 L 1.4,-1.4 L 5.4,0 L 1.4,1.4 L 0,5.4 L -1.4,1.4 L -5.4,0 L -1.4,-1.4 Z', fill: meta.color }, g);
      break;
    case 'temple':
      el('path', { d: 'M 0,-5.2 C 2.2,-2.2 3.8,-0.3 3.8,1.7 C 3.8,3.9 2.1,5 0,5 C -2.1,5 -3.8,3.9 -3.8,1.7 C -3.8,-0.3 -2.2,-2.2 0,-5.2 Z', fill: meta.color }, g);
      break;
    case 'market':
      el('circle', { cx: 0, cy: 0, r: 4.2, fill: 'none', stroke: meta.color, 'stroke-width': 1.5 }, g);
      el('circle', { cx: 0, cy: 0, r: 1.6, fill: meta.color }, g);
      break;
    case 'transit':
      el('path', { d: 'M 1.2,-5 L -3.5,0.4 L 0,0.4 L -1.2,5 L 3.5,-0.4 L 0,-0.4 Z', fill: meta.color }, g);
      break;
    case 'underworld':
      el('path', { d: 'M -4.6,-2 L 0,-0.6 L 4.6,-2 L 3.8,2.5 L 1.2,1.2 L 0,2.5 L -1.2,1.2 L -3.8,2.5 Z', fill: meta.color }, g);
      break;
  }

  // Multi-venue count pip
  if (isMulti) {
    el('circle', { cx: 6.5, cy: -6.5, r: 3.8, fill: meta.color, stroke: T.pinBg, 'stroke-width': 0.9 }, g);
    el('text', { x: 6.5, y: -4.5, fill: '#ffffff', 'font-size': '5.5', 'font-weight': '700', 'text-anchor': 'middle', 'pointer-events': 'none' }, g).textContent = String(resolvedTargets.length);
  }

  if (districtObj) {
    const triggerPinModal = (): void => {
      appHooks.openLocationByMapPin(districtObj.id, ic.label);
    };
    g.addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.mapDragMoved) return;
      triggerPinModal();
    });
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        triggerPinModal();
      }
    });
    g.addEventListener('mouseenter', (e) => showIconTooltip(ic, districtObj, e));
    g.addEventListener('mousemove', (e) => moveTooltip(e));
    g.addEventListener('mouseleave', hideTooltip);
  }
  return g;
}

/** Pin hover card: label, category, district, and a click cue with SCoT citation. */
export function showIconTooltip(ic: MapIcon, d: District, e: ClientPoint): void {
  const imeta = ICON_TYPES[ic.type] || ICON_TYPES.market;
  const meta = REGION_META[d.region];
  const targets = resolvePinTargets(d.id, ic.label);
  let cueHtml = '';
  if (targets.length === 1) {
    const rec = resolveLocation(targets[0]);
    const shortRef = rec?.scotRef?.shortLabel || '';
    cueHtml = `<div class="loc-tooltip-cue"><span>Click to open dossier</span>${shortRef ? `<span>${escapeHtml(shortRef)}</span>` : ''}</div>`;
  } else if (targets.length >= 2) {
    cueHtml = `<div class="loc-tooltip-cue"><span>Click to inspect ${targets.length} locations &rarr;</span></div>`;
  }
  showTooltipHtml(
    `
    <div class="flex items-center gap-1.5 mb-0.5">
      <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${imeta.color}"></span>
      <strong class="ink-primary text-xs">${escapeHtml(ic.label)}</strong>
    </div>
    <div class="text-[10.5px] ink-accent font-semibold">${escapeHtml(imeta.label)}</div>
    <div class="text-[10px] ink-muted mt-0.5">${escapeHtml(d.name)} (${meta.code}) &middot; ${escapeHtml(d.ward)}</div>
    ${cueHtml}
  `,
    e,
  );
}

/* --------------------------------------------------------------------------
 * Render
 * ------------------------------------------------------------------------ */

const SKYBRIDGES: ReadonlyArray<readonly [number, number, number, number]> = [
  [414, 368, 448, 370], [406, 445, 456, 445],
  [395, 535, 448, 560], [535, 272, 542, 318],
  [655, 270, 646, 322], [748, 255, 766, 285],
  [682, 376, 742, 378], [676, 448, 746, 450],
  [575, 468, 578, 532], [712, 565, 756, 535],
];

export function renderPlateauMap(): void {
  const layerBase = document.getElementById('layerBase');
  const layerInfra = document.getElementById('layerInfra');
  const layerDistricts = document.getElementById('layerDistricts');
  const layerLandmarks = document.getElementById('layerLandmarks');
  const layerLabels = document.getElementById('layerLabels');
  if (!layerBase || !layerInfra || !layerDistricts || !layerLandmarks || !layerLabels) return;

  layerBase.innerHTML = '';
  layerInfra.innerHTML = '';
  layerDistricts.innerHTML = '';
  layerLandmarks.innerHTML = '';
  layerLabels.innerHTML = '';

  const T = getThemeTokens();

  // Stratum selector buttons
  STRATA.forEach((st) => {
    const btn = document.getElementById(`st-${st}`);
    if (btn) btn.className = `atlas-stratum-btn${state.stratum === st ? ' is-active' : ''}`;
  });

  const isCogs = state.stratum === 'cogs';
  const isSkyway = state.stratum === 'skyway';

  // 1. Base backdrop (water / magma / cloud)
  el('rect', { x: 0, y: 0, width: 1120, height: 780, fill: isCogs ? 'url(#magmaGrad)' : 'url(#waterGrad)' }, layerBase);

  if (!isCogs) {
    // Landmass & cliff outline (eastern Breland & northern cliffs)
    el('path', {
      d: 'M 190,0 L 1120,0 L 1120,660 Q 940,685 750,700 Q 520,725 320,680 Q 175,630 140,460 Q 120,300 185,150 Z',
      fill: T.landFill, stroke: T.landStroke, 'stroke-width': 1.8,
    }, layerBase);
    const waterOp = T.isDark ? 0.45 : 0.72;
    el('text', { x: 70, y: 410, fill: T.waterLabel, 'fill-opacity': waterOp, 'font-size': '15', 'font-weight': '700', 'letter-spacing': '6', transform: 'rotate(-85 70 410)', 'text-anchor': 'middle' }, layerBase).textContent = 'DAGGER RIVER';
    el('text', { x: 430, y: 748, fill: T.waterLabel, 'fill-opacity': waterOp, 'font-size': '15', 'font-weight': '700', 'letter-spacing': '8', 'text-anchor': 'middle' }, layerBase).textContent = 'THE HILT';
  }

  if (isSkyway) {
    el('ellipse', { cx: 568, cy: 330, rx: 245, ry: 125, fill: 'url(#cloudGrad)' }, layerBase);
  }

  // 2. Plateau outlines & skybridges
  if (!isCogs && !isSkyway) {
    // Central Plateau walled ring (SCoT)
    el('polygon', {
      points: '442,334 608,308 690,334 686,474 456,474',
      fill: 'none', stroke: REGION_META['Central Plateau'].color, 'stroke-width': 2.2, 'stroke-dasharray': '6 4', 'stroke-opacity': 0.75,
    }, layerInfra);

    // Lightning rail entering Terminus on the lower stratum
    if (state.stratum === 'lower') {
      el('line', { x1: 950, y1: 465, x2: 1110, y2: 465, stroke: REGION_META['Skyway'].color, 'stroke-width': 4, 'stroke-dasharray': '10 5' }, layerInfra);
      el('text', { x: 1098, y: 454, fill: T.skyText, 'font-size': '10', 'font-weight': '800', 'text-anchor': 'end' }, layerInfra).textContent = '\u26A1 LIGHTNING RAIL';
    }

    SKYBRIDGES.forEach(([x1, y1, x2, y2]) => {
      el('line', { x1, y1, x2, y2, stroke: T.accent, 'stroke-width': 3.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.58 }, layerInfra);
    });
  }

  // 3. Districts on the active stratum
  const activeList = DISTRICTS.filter((d) => d.stratum === state.stratum);

  // Optional transit track overlay
  if (state.showTransitOverlay) {
    const byReg = new Map<District['region'], District[]>();
    activeList.forEach((d) => {
      const list = byReg.get(d.region);
      if (list) list.push(d);
      else byReg.set(d.region, [d]);
    });
    byReg.forEach((list, reg) => {
      if (list.length < 2) return;
      const pts = list.map((d) => getCentroid(d.pts));
      const dStr = 'M ' + pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L ');
      el('path', { d: dStr, fill: 'none', stroke: T.lineCasing, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-opacity': 0.78 }, layerLandmarks);
      el('path', { d: dStr, fill: 'none', stroke: REGION_META[reg].color, 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-opacity': 0.92 }, layerLandmarks);
    });
  }

  const activeFac = state.activeFactionId ? FACTION_BY_ID[state.activeFactionId] ?? null : null;
  const activeComm = !activeFac && state.activeCommunityId ? COMMUNITY_BY_ID[state.activeCommunityId] ?? null : null;
  const activeHol = state.activeHolidayId ? CALENDAR_BY_ID[state.activeHolidayId] ?? null : null;
  // Every district carries a full SCoT gazetteer entry, so all get the "canon" outline.
  const canonStroke = T.isDark ? '#fde047' : '#ffffff';

  activeList.forEach((d) => {
    const isSelected = d.id === state.selectedId;
    const isMatch = matchesSearch(d);
    const inFac = activeFac ? activeFac.hqDistrictId === d.id || activeFac.territoryIds.includes(d.id) : true;
    const inComm = activeComm ? activeComm.districtIds.includes(d.id) : true;
    const isFacHq = activeFac ? activeFac.hqDistrictId === d.id : false;
    const inHol = activeHol ? activeHol.districtIds.includes(d.id) : true;
    const facLit = Boolean(activeFac && inFac);
    const commLit = Boolean(activeComm && inComm);
    const holLit = Boolean(activeHol && inHol);
    const col = facLit && activeFac ? activeFac.color : commLit && activeComm ? activeComm.color : getDistrictColor(d);
    const [cx, cy] = getCentroid(d.pts);
    const visible = isMatch && inFac && inComm && inHol;

    const baseOp = T.isDark ? 0.65 : 0.76;
    let stroke: string;
    if (isSelected) stroke = T.textPrimary;
    else if (isFacHq) stroke = '#ffffff';
    else if (holLit && activeHol) stroke = activeHol.color;
    else if (facLit && activeFac) stroke = activeFac.color;
    else if (commLit && activeComm) stroke = activeComm.color;
    else stroke = canonStroke;

    const poly = el('polygon', {
      points: d.pts.map((p) => p.join(',')).join(' '),
      fill: col,
      'fill-opacity': visible ? (isSelected ? 0.94 : facLit || commLit || holLit ? 0.84 : baseOp) : 0.14,
      stroke,
      'stroke-width': isSelected ? 2.8 : isFacHq ? 2.6 : 1.8,
      class: `district-poly ${isSelected ? 'selected' : ''}`,
    }, layerDistricts);

    poly.addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.mapDragMoved) return;
      appHooks.selectDistrict(d.id, false);
    });
    poly.addEventListener('mouseenter', (e) => showTooltip(d, e));
    poly.addEventListener('mousemove', (e) => moveTooltip(e));
    poly.addEventListener('mouseleave', hideTooltip);

    if (!visible) return;

    if (holLit && activeHol) {
      el('circle', { cx, cy: cy - 11, r: 16, fill: activeHol.color, 'fill-opacity': 0.22, stroke: activeHol.color, 'stroke-width': 2, 'stroke-dasharray': '4 3', 'pointer-events': 'none' }, layerLandmarks);
    }
    if (isFacHq && activeFac) {
      el('circle', { cx, cy: cy - 9, r: 10, fill: activeFac.color, 'fill-opacity': 0.35, stroke: '#ffffff', 'stroke-width': 1.8, 'pointer-events': 'none' }, layerLandmarks);
    }
    if (state.showTransitOverlay) {
      el('circle', { cx, cy: cy - 9, r: isSelected ? 5.6 : 4, fill: T.hubFill, stroke: T.hubStroke, 'stroke-width': 1.8, 'pointer-events': 'none' }, layerLandmarks);
    }
    // Iconic Morgrave dome + 5 ring spires
    if (d.id === 'university-district') {
      el('circle', { cx, cy: cy - 11, r: 13, fill: REGION_META['Central Plateau'].color, 'fill-opacity': 0.28, stroke: T.isDark ? '#fef08a' : '#7a4f13', 'stroke-width': 1.2, 'pointer-events': 'none' }, layerLandmarks);
      for (let i = 0; i < 5; i++) {
        const ang = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        el('circle', { cx: cx + Math.cos(ang) * 20, cy: cy - 11 + Math.sin(ang) * 20, r: 2.8, fill: T.accent, stroke: T.cardFill, 'stroke-width': 0.9, 'pointer-events': 'none' }, layerLandmarks);
      }
    }

    // Canonical key location pins
    const icons = MAP_ICONS_BY_DISTRICT[d.id];
    if (state.showMapIcons && icons) {
      icons.forEach((ic) => {
        renderLocationSvgIcon(ic, cx + ic.dx, cy + ic.dy, layerLandmarks, d, 0.92);
      });
    }

    el('text', {
      x: cx, y: cy + 12,
      fill: '#ffffff', 'font-size': '9.5', 'font-weight': isSelected ? '800' : '600',
      'text-anchor': 'middle', 'pointer-events': 'none',
      style: `paint-order: stroke; stroke: ${T.labelHalo}; stroke-width: 2.8px; stroke-linejoin: round;`,
    }, layerLabels).textContent = d.name;
  });

  renderMapLegend();
  applyMapTransform();
}

/** Collapsible `#mapLegend` for the active lens, plus pin glyph key when icons are on. */
export function renderMapLegend(): void {
  const box = document.getElementById('mapLegend');
  if (!box) return;
  // Preserve the user's open/closed choice across re-renders.
  const prev = box.querySelector('details');
  const wasOpen = prev ? prev.open : true;

  let items: Array<[string, string]>;
  let title = 'City Quarters';
  if (state.lens === 'class') {
    title = 'Social Standing';
    items = Object.entries(CLASS_COLORS);
  } else if (state.lens === 'watch') {
    title = 'Watch & Safety';
    items = Object.entries(WATCH_COLORS);
  } else {
    items = Object.entries(REGION_META).map(([k, v]) => [`(${v.code}) ${k}`, v.color]);
  }
  const iconLegend = state.showMapIcons
    ? `
      <div class="mt-2 pt-2 hairline-t">
        <div class="atlas-eyebrow ink-accent mb-1">Key Location Icons</div>
        <div class="grid grid-cols-1 gap-0.5">
          ${Object.values(ICON_TYPES)
            .map(
              (t) => `
            <div class="flex items-center gap-1.5 text-[10px] ink-secondary">
              <span class="w-2 h-2 rounded-full shrink-0 border border-[var(--border-strong)]" style="background:${t.color}"></span>
              <span class="truncate">${escapeHtml(t.label)}</span>
            </div>`,
            )
            .join('')}
        </div>
      </div>`
    : '';
  box.innerHTML = `
    <details ${wasOpen ? 'open' : ''} class="group">
      <summary class="cursor-pointer select-none flex items-center justify-between gap-2 list-none">
        <span class="atlas-eyebrow ink-accent">${escapeHtml(title)}</span>
        <span class="atlas-mono text-[9.5px] ink-muted group-open:hidden">Show</span>
        <span class="atlas-mono text-[9.5px] ink-muted hidden group-open:inline">Hide</span>
      </summary>
      <div class="mt-1.5 space-y-1">
        ${items
          .map(
            ([label, col]) => `
          <div class="flex items-center gap-1.5 text-[10.5px] ink-secondary">
            <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${col}"></span>
            <span class="truncate">${escapeHtml(label)}</span>
          </div>`,
          )
          .join('')}
        ${iconLegend}
      </div>
    </details>
  `;
}

/* --------------------------------------------------------------------------
 * Controls
 * ------------------------------------------------------------------------ */

export function setStratum(st: Stratum): void {
  state.stratum = st;
  renderPlateauMap();
}

function toggleButtonMarkup(id: string, on: boolean, label: string): void {
  const btn = document.getElementById(id);
  if (!btn) return;
  btn.className = `${on ? 'atlas-btn-accent' : 'atlas-btn'} px-2.5 h-7 text-[11px] flex items-center gap-1.5`;
  btn.innerHTML = `<span class="w-1.5 h-1.5 rounded-full ${on ? 'bg-current' : 'bg-[var(--ink-muted)]'}"></span><span>${label}: ${on ? 'ON' : 'OFF'}</span>`;
}

export function toggleTransitOverlay(): void {
  state.showTransitOverlay = !state.showTransitOverlay;
  toggleButtonMarkup('btnTransitOverlay', state.showTransitOverlay, 'Spans');
  renderPlateauMap();
}

export function toggleMapIcons(): void {
  state.showMapIcons = !state.showMapIcons;
  toggleButtonMarkup('btnMapIcons', state.showMapIcons, 'Icons');
  appHooks.renderMetroMap();
  renderPlateauMap();
}

/* --------------------------------------------------------------------------
 * Pan & zoom
 * ------------------------------------------------------------------------ */

export function applyMapTransform(): void {
  const world = document.getElementById('mapWorld');
  if (world) {
    world.setAttribute('transform', `translate(${state.panX}, ${state.panY}) scale(${state.zoom})`);
  }
}

export function zoomMap(factor: number): void {
  state.zoom = Math.max(0.65, Math.min(3.2, state.zoom * factor));
  applyMapTransform();
}

export function resetMapTransform(): void {
  state.zoom = 1;
  state.panX = 0;
  state.panY = 0;
  applyMapTransform();
}

let mapInteractionsBound = false;

/**
 * Wheel zoom and mouse/touch pan. A drag of more than 5px sets
 * `state.mapDragMoved`, which suppresses the click that ends the drag.
 * Window blur and document mouseleave reset the drag. Idempotent.
 */
export function initMapInteractions(): void {
  const vp = document.getElementById('mapViewport');
  if (!vp || mapInteractionsBound) return;
  mapInteractionsBound = true;
  let originX = 0;
  let originY = 0;

  vp.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      zoomMap(e.deltaY < 0 ? 1.14 : 0.88);
    },
    { passive: false },
  );
  vp.addEventListener('mousedown', (e) => {
    state.isDragging = true;
    state.mapDragMoved = false;
    originX = e.clientX;
    originY = e.clientY;
    state.dragStartX = e.clientX - state.panX;
    state.dragStartY = e.clientY - state.panY;
  });
  window.addEventListener('mousemove', (e) => {
    if (!state.isDragging) return;
    if (Math.hypot(e.clientX - originX, e.clientY - originY) > 5) {
      state.mapDragMoved = true;
    }
    state.panX = e.clientX - state.dragStartX;
    state.panY = e.clientY - state.dragStartY;
    applyMapTransform();
  });
  window.addEventListener('mouseup', () => {
    state.isDragging = false;
  });
  window.addEventListener('blur', () => {
    state.isDragging = false;
    state.mapDragMoved = false;
  });
  document.addEventListener('mouseleave', () => {
    state.isDragging = false;
  });

  vp.addEventListener(
    'touchstart',
    (e) => {
      const t = e.touches[0];
      if (e.touches.length === 1 && t) {
        state.isDragging = true;
        state.mapDragMoved = false;
        originX = t.clientX;
        originY = t.clientY;
        state.dragStartX = t.clientX - state.panX;
        state.dragStartY = t.clientY - state.panY;
      }
    },
    { passive: true },
  );
  vp.addEventListener(
    'touchmove',
    (e) => {
      const t = e.touches[0];
      if (!state.isDragging || e.touches.length !== 1 || !t) return;
      if (Math.hypot(t.clientX - originX, t.clientY - originY) > 5) {
        state.mapDragMoved = true;
      }
      state.panX = t.clientX - state.dragStartX;
      state.panY = t.clientY - state.dragStartY;
      applyMapTransform();
    },
    { passive: true },
  );
  vp.addEventListener('touchend', () => {
    state.isDragging = false;
  });
}

registerHooks({ renderPlateauMap, resetMapTransform });
