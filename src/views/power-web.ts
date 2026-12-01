/* ==========================================================================
 * Atlas of Sharn — Interactive Power Web (faction alliances & rivalries)
 *
 * Two boards:
 *   - `city`   — all 28 Sharn City Powers (21 civic/underworld/arcane/shadow
 *                powers + the 7 Sharn-stakeholder Dragonmarked Houses) and
 *                their 60 city bonds. Inter-house bonds live on the other board.
 *   - `houses` — all 13 Dragonmarked Houses and their 19 inter-house bonds.
 *
 * One open edition: every power, every bond and every SCoT page citation is
 * always shown. There is no DM/Player split.
 *
 * Ported from the legacy single-file `index.html` (section 10C).
 * ========================================================================== */

import type {
  Faction,
  PowerWebLink,
  PowerWebLinkKey,
  PowerWebRelation,
  WebBoard,
} from '../types/atlas';
import { DISTRICT_BY_ID } from '../data/districts';
import { DRAGONMARKED_HOUSE_IDS, FACTIONS, FACTION_BY_ID, SHARN_CITY_HOUSE_IDS } from '../data/factions';
import { getWebLinkKey, getWebLinkMeta } from '../data/power-web';
import { state } from '../state/store';
import { appHooks, registerHooks } from '../state/hooks';
import type { ClientPoint } from '../utils/dom';
import { el, escapeHtml, getThemeTokens, hideTooltip, moveTooltip, showTooltipHtml } from '../utils/dom';

/* --------------------------------------------------------------------------
 * Types
 * ------------------------------------------------------------------------ */

/** A deduplicated, undirected on-board bond. `a` < `b` alphabetically. */
export interface WebEdge {
  key: PowerWebLinkKey;
  a: string;
  b: string;
  type: PowerWebRelation;
  meta: PowerWebLink | null;
}

/** Rendered strand + its baseline (un-hovered) visual state. */
export interface WebEdgeEl {
  el: SVGPathElement;
  hitEl: SVGPathElement;
  midDot: SVGCircleElement;
  labelG: SVGGElement;
  a: string;
  b: string;
  key: PowerWebLinkKey;
  type: PowerWebRelation;
  isFilterActive: boolean;
  baseOpacity: number;
  baseWidth: number;
  baseDotR: number;
  baseDotOpacity: number;
  baseLabelVisible: boolean;
  midX: number;
  midY: number;
  pillW: number;
}

/** Rendered faction card + its baseline visual state. */
export interface WebNodeEl {
  g: SVGGElement;
  card: SVGRectElement;
  baseOpacity: number;
  baseStroke: string;
}

export interface WebPoint {
  x: number;
  y: number;
}

export interface WebStateCache {
  edgeEls: WebEdgeEl[];
  nodeEls: Record<string, WebNodeEl>;
  pos: Record<string, WebPoint>;
  edges: WebEdge[];
  canvasH: number;
}

interface WebFilterDef {
  id: string;
  label: string;
}

interface WebZone {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  label: string;
}

type Seed = [x: number, y: number];
type ZoneBound = [minX: number, maxX: number, minY: number, maxY: number];

/* --------------------------------------------------------------------------
 * Internal render cache (read by hover/highlight helpers)
 * ------------------------------------------------------------------------ */

let _webStateCache: WebStateCache = { edgeEls: [], nodeEls: {}, pos: {}, edges: [], canvasH: 780 };

/** The live render cache (edge/node elements, positions, on-board edges). */
export function getWebStateCache(): WebStateCache {
  return _webStateCache;
}

/* --------------------------------------------------------------------------
 * Helpers
 * ------------------------------------------------------------------------ */

const LINK_KEY_RE = /^.+--.+:(ally|rival)$/;

function asLinkKey(raw: string | undefined): PowerWebLinkKey | null {
  return raw && LINK_KEY_RE.test(raw) ? (raw as PowerWebLinkKey) : null;
}

function asWebBoard(raw: string | undefined): WebBoard | null {
  return raw === 'city' || raw === 'houses' ? raw : null;
}

/** Split `"a--b:type"` into its two faction ids. */
function linkEnds(key: PowerWebLinkKey): [string, string] {
  const [a, b] = key.split(':')[0].split('--');
  return [a, b];
}

/** Whether a faction id belongs on the given board. */
function isOnBoard(id: string, board: WebBoard): boolean {
  return board === 'houses'
    ? DRAGONMARKED_HOUSE_IDS.has(id)
    : !DRAGONMARKED_HOUSE_IDS.has(id) || SHARN_CITY_HOUSE_IDS.has(id);
}

function fallbackMeta(type: PowerWebRelation): PowerWebLink {
  return { tag: type === 'ally' ? 'Allied Pact' : 'Active Rivalry', ref: 'SCoT', note: '' };
}

/**
 * Bind one delegated click listener per container element. Containers keep
 * their identity across renders (only their innerHTML changes), so binding
 * once avoids stacking duplicate listeners.
 */
const delegatedContainers = new WeakSet<HTMLElement>();
function bindDelegatedClicks(container: HTMLElement, handler: (target: HTMLElement, e: MouseEvent) => void): void {
  if (delegatedContainers.has(container)) return;
  delegatedContainers.add(container);
  container.addEventListener('click', (e) => {
    const t = e.target instanceof Element ? e.target : null;
    const hit = t ? t.closest<HTMLElement>('[data-web-action]') : null;
    if (!hit || !container.contains(hit)) return;
    handler(hit, e);
  });
}

/** Shared action dispatcher for filter bar, selection strip and ledger. */
function handleWebAction(target: HTMLElement): void {
  const { webAction, factionId, edgeKey, board, districtId, filter } = target.dataset;
  switch (webAction) {
    case 'filter':
      if (filter) setWebFilter(filter);
      break;
    case 'focus':
      if (factionId) focusWebFaction(factionId);
      break;
    case 'select-link': {
      const key = asLinkKey(edgeKey);
      if (key) selectWebLink(key, target.dataset.scroll === '1');
      break;
    }
    case 'open-board':
      if (factionId) openPowerWebForFaction(factionId, asWebBoard(board));
      break;
    case 'select-district':
      if (districtId) appHooks.selectDistrict(districtId, true);
      break;
    case 'spotlight':
      if (factionId) {
        appHooks.setFactionSpotlight(factionId, true);
        appHooks.switchView('map');
      }
      break;
    default:
      break;
  }
}

/* --------------------------------------------------------------------------
 * Board / filter / focus / selection controls
 * ------------------------------------------------------------------------ */

export function setWebBoard(board: WebBoard): void {
  hideTooltip();
  state.webBoard = board === 'houses' ? 'houses' : 'city';
  state.webFilter = 'all';
  const target = state.webBoard;
  if (state.webFocusId && !isOnBoard(state.webFocusId, target)) {
    state.webFocusId = null;
  }
  if (state.webSelectedLink) {
    const [a, b] = linkEnds(state.webSelectedLink);
    const bothHouses = DRAGONMARKED_HOUSE_IDS.has(a) && DRAGONMARKED_HOUSE_IDS.has(b);
    const validOnTarget =
      target === 'houses' ? bothHouses : !bothHouses && isOnBoard(a, target) && isOnBoard(b, target);
    if (!validOnTarget) {
      state.webSelectedLink = null;
    }
  }
  renderPowerWeb();
}

export function openPowerWebForFaction(fid: string, preferredBoard: WebBoard | null = null): void {
  hideTooltip();
  if (preferredBoard === 'houses' && DRAGONMARKED_HOUSE_IDS.has(fid)) {
    state.webBoard = 'houses';
  } else if (preferredBoard === 'city' && isOnBoard(fid, 'city')) {
    state.webBoard = 'city';
  } else {
    state.webBoard = DRAGONMARKED_HOUSE_IDS.has(fid) ? 'houses' : 'city';
  }
  state.webFilter = 'all';
  state.webSelectedLink = null;
  state.webFocusId = FACTION_BY_ID[fid] ? fid : null;
  appHooks.switchView('web');
}

export function setWebFilter(f: string): void {
  hideTooltip();
  state.webFilter = f;
  renderPowerWeb();
}

export function focusWebFaction(fid: string): void {
  hideTooltip();
  if (!FACTION_BY_ID[fid]) return;
  state.webSelectedLink = null;
  state.webFocusId = state.webFocusId === fid ? null : fid;
  renderPowerWeb();
  if (state.webFocusId) {
    appHooks.openFactionDossier(fid, false);
  }
}

export function selectWebLink(key: PowerWebLinkKey, scrollIntoView = false): void {
  hideTooltip();
  state.webSelectedLink = state.webSelectedLink === key ? null : key;
  if (state.webSelectedLink) {
    if (state.webFocusId) {
      const pair = linkEnds(state.webSelectedLink);
      if (!pair.includes(state.webFocusId)) {
        state.webFocusId = null;
      }
    }
    if (state.webFilter !== 'all' && Array.isArray(_webStateCache.edgeEls)) {
      const match = _webStateCache.edgeEls.find((it) => it.key === state.webSelectedLink);
      if (!match || !match.isFilterActive) {
        state.webFilter = 'all';
      }
    }
  }
  renderPowerWeb();
  if (scrollIntoView && state.webSelectedLink) {
    const bar = document.getElementById('webSelectedBar');
    if (bar && typeof bar.scrollIntoView === 'function') {
      bar.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
}

/* --------------------------------------------------------------------------
 * Label layout & hover highlighting
 * ------------------------------------------------------------------------ */

interface PlacedLabel {
  item: WebEdgeEl;
  x: number;
  y: number;
  w: number;
}

/** Nudge visible strand pills apart vertically so they never overlap. */
export function layoutVisibleWebLabels(items: WebEdgeEl[]): void {
  const visible = items.filter((it) => it.labelG && it.labelG.style.display !== 'none');
  if (!visible.length) return;
  const maxY = (_webStateCache.canvasH || 780) - 48;
  const placed: PlacedLabel[] = visible
    .map((it) => ({
      item: it,
      x: Math.max(110, Math.min(1210, it.midX)),
      y: Math.max(36, Math.min(maxY, it.midY)),
      w: it.pillW || 150,
    }))
    .sort((a, b) => a.y - b.y);

  for (let pass = 0; pass < 24; pass++) {
    for (let i = 0; i < placed.length; i++) {
      for (let j = i + 1; j < placed.length; j++) {
        const A = placed[i];
        const B = placed[j];
        if (Math.abs(A.x - B.x) < (A.w + B.w) * 0.52) {
          const dy = B.y - A.y;
          if (Math.abs(dy) < 22) {
            const push = (22 - Math.abs(dy)) * 0.58;
            const dir = dy >= 0 ? 1 : -1;
            A.y = Math.max(34, A.y - dir * push);
            B.y = Math.min(maxY + 2, B.y + dir * push);
          }
        }
      }
    }
  }
  placed.forEach((p) => {
    const dx = p.x - p.item.midX;
    const dy = p.y - p.item.midY;
    p.item.labelG.setAttribute(
      'transform',
      Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4 ? `translate(${dx.toFixed(1)}, ${dy.toFixed(1)})` : '',
    );
  });
}

export function restoreWebVisualState(): void {
  const { edgeEls, nodeEls } = _webStateCache;
  edgeEls.forEach((item) => {
    item.el.setAttribute('stroke-opacity', String(item.baseOpacity));
    item.el.setAttribute('stroke-width', String(item.baseWidth));
    if (item.midDot) {
      item.midDot.setAttribute('r', String(item.baseDotR));
      item.midDot.setAttribute('fill-opacity', String(item.baseDotOpacity));
    }
    if (item.labelG) {
      item.labelG.style.display = item.baseLabelVisible ? '' : 'none';
    }
  });
  Object.values(nodeEls).forEach((item) => {
    item.g.setAttribute('opacity', String(item.baseOpacity));
    if (item.card) item.card.setAttribute('stroke', item.baseStroke);
  });
  layoutVisibleWebLabels(edgeEls);
}

/** Spotlight one strand and its two endpoints; `null` restores the baseline. */
export function highlightWebLink(key: PowerWebLinkKey | null): void {
  const { edgeEls, nodeEls } = _webStateCache;
  if (!edgeEls.length) return;
  if (!key) {
    restoreWebVisualState();
    return;
  }
  const T = getThemeTokens();
  const target = edgeEls.find((it) => it.key === key);
  if (!target) return;
  edgeEls.forEach((item) => {
    const isThis = item.key === key;
    item.el.setAttribute('stroke-opacity', String(isThis ? 1 : Math.min(item.baseOpacity, 0.12)));
    item.el.setAttribute('stroke-width', String(isThis ? 3.4 : 0.9));
    if (item.midDot) {
      item.midDot.setAttribute('r', String(isThis ? 5.2 : 2.6));
      item.midDot.setAttribute('fill-opacity', String(isThis ? 1 : 0.14));
    }
    if (item.labelG) {
      item.labelG.style.display = isThis || item.baseLabelVisible ? '' : 'none';
    }
  });
  Object.entries(nodeEls).forEach(([id, item]) => {
    const isEnd = id === target.a || id === target.b;
    item.g.setAttribute('opacity', String(isEnd ? 1 : 0.22));
    if (item.card) {
      item.card.setAttribute('stroke', isEnd ? (target.type === 'ally' ? T.ally : T.rival) : item.baseStroke);
    }
  });
  layoutVisibleWebLabels(edgeEls);
}

/** Hover preview of a faction's allies & rivals (ignored while focus/pin is locked). */
export function highlightWebNeighborhood(fid: string | null): void {
  if (state.webFocusId || state.webSelectedLink) return; // locked click state takes precedence
  const { edgeEls, nodeEls } = _webStateCache;
  if (!edgeEls.length) return;
  const T = getThemeTokens();
  if (!fid) {
    restoreWebVisualState();
    return;
  }
  if (!FACTION_BY_ID[fid]) return;
  const allySet = new Set<string>();
  const rivalSet = new Set<string>();
  edgeEls.forEach((item) => {
    if (item.a === fid) (item.type === 'ally' ? allySet : rivalSet).add(item.b);
    else if (item.b === fid) (item.type === 'ally' ? allySet : rivalSet).add(item.a);
  });
  edgeEls.forEach((item) => {
    const touches = item.a === fid || item.b === fid;
    item.el.setAttribute('stroke-opacity', String(touches ? 0.95 : 0.06));
    item.el.setAttribute('stroke-width', String(touches ? 2.5 : 0.8));
    if (item.midDot) {
      item.midDot.setAttribute('r', String(touches ? 4.2 : 2.2));
      item.midDot.setAttribute('fill-opacity', String(touches ? 0.95 : 0.1));
    }
    if (item.labelG) {
      item.labelG.style.display = touches && item.isFilterActive ? '' : 'none';
    }
  });
  Object.entries(nodeEls).forEach(([id, item]) => {
    const isTarget = id === fid;
    const isAlly = allySet.has(id);
    const isRival = rivalSet.has(id);
    item.g.setAttribute('opacity', String(isTarget || isAlly || isRival ? 1 : 0.16));
    if (item.card) {
      if (isTarget) item.card.setAttribute('stroke', T.accent);
      else if (isAlly) item.card.setAttribute('stroke', T.ally);
      else if (isRival) item.card.setAttribute('stroke', T.rival);
      else item.card.setAttribute('stroke', item.baseStroke);
    }
  });
  layoutVisibleWebLabels(edgeEls);
}

/* --------------------------------------------------------------------------
 * Alliance & Rivalry Ledger
 * ------------------------------------------------------------------------ */

export function renderWebLinkLedger(activeEdges: WebEdge[], totalEdges: WebEdge[], focusFac: Faction | null): void {
  const box = document.getElementById('webLinkLedger');
  if (!box) return;
  bindDelegatedClicks(box, handleWebAction);
  const pinnedKey = state.webSelectedLink;
  const sorted = [...activeEdges].sort((x, y) => {
    if (x.key === pinnedKey) return -1;
    if (y.key === pinnedKey) return 1;
    if (x.type !== y.type) return x.type === 'ally' ? -1 : 1;
    return x.key.localeCompare(y.key);
  });
  const cardsHtml = sorted
    .map((ed) => {
      const fa = FACTION_BY_ID[ed.a];
      const fb = FACTION_BY_ID[ed.b];
      if (!fa || !fb) return '';
      const meta = ed.meta || fallbackMeta(ed.type);
      const isPinned = pinnedKey === ed.key;
      const isAlly = ed.type === 'ally';
      return `
        <div data-ledger-edge="${escapeHtml(ed.key)}" data-web-action="select-link" data-edge-key="${escapeHtml(ed.key)}" data-scroll="1"
             class="atlas-card atlas-card-interactive p-3 space-y-1.5 cursor-pointer"
             style="${isPinned ? `border: 1.5px solid var(--accent); background: var(--bg-subtle);` : `border-left: 3px solid var(${isAlly ? '--ok-ink' : '--danger-ink'});`}">
          <div class="flex flex-wrap items-center justify-between gap-1.5">
            <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold ink-primary">
              <span class="w-2 h-2 rounded-full shrink-0" style="background:${fa.color}"></span>
              <span>${escapeHtml(fa.name)}</span>
              <span class="ink-muted">&harr;</span>
              <span class="w-2 h-2 rounded-full shrink-0" style="background:${fb.color}"></span>
              <span>${escapeHtml(fb.name)}</span>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <span class="atlas-badge ${isAlly ? 'tone-ok' : 'tone-danger'} text-[9.5px] uppercase">${isAlly ? 'Ally' : 'Rival'}</span>
              <span class="atlas-mono text-[9.5px] px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] ink-muted">${escapeHtml(meta.ref)}</span>
            </div>
          </div>
          <div class="text-[11px] font-bold ${isPinned ? 'ink-accent' : 'ink-primary'}">${escapeHtml(meta.tag)}</div>
          <p class="text-[11px] ink-secondary leading-snug">${escapeHtml(meta.note)}</p>
        </div>
      `;
    })
    .join('');

  box.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 pb-2 hairline-b">
      <div>
        <h3 class="atlas-title font-bold text-sm ink-primary">Alliance &amp; Rivalry Ledger</h3>
        <p class="text-[11px] ink-muted">Click any entry or web strand to inspect the history behind that alliance or rivalry.</p>
      </div>
      <span class="atlas-badge tone-accent text-[10.5px]">Showing ${sorted.length} of ${totalEdges.length} Connections${focusFac ? ` &middot; ${escapeHtml(focusFac.name)}` : ''}</span>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-2">${cardsHtml}</div>
  `;
}

/* --------------------------------------------------------------------------
 * Board layout data
 * ------------------------------------------------------------------------ */

const HOUSE_FILTERS: WebFilterDef[] = [
  { id: 'all', label: 'All House Intrigue' },
  { id: 'allies', label: 'House Alliances' },
  { id: 'rivals', label: 'House Rivalries' },
  { id: 'pillars', label: 'Pillar Four' },
  { id: 'schism', label: 'Shadow Schism' },
];

const CITY_FILTERS: WebFilterDef[] = [
  { id: 'all', label: 'All Bonds' },
  { id: 'allies', label: 'Alliances Only' },
  { id: 'rivals', label: 'Rivalries Only' },
  { id: 'houses', label: 'Houses & City Stakes' },
  { id: 'boromar', label: 'Syndicate Turf War' },
  { id: 'shadow', label: 'Shadow & Conspiracies' },
];

const HOUSE_ZONES_DARK: WebZone[] = [
  { x: 18, y: 18, w: 635, h: 248, fill: '#f97316', label: 'THE FOUR PILLAR HOUSES IN SHARN' },
  { x: 668, y: 18, w: 634, h: 248, fill: '#38bdf8', label: 'TRADE, TRANSPORT & BEASTCRAFT' },
  { x: 18, y: 280, w: 635, h: 248, fill: '#10b981', label: 'HOSPITALITY, HEALING & FINDING' },
  { x: 668, y: 280, w: 634, h: 248, fill: '#c084fc', label: 'SHADOW SCHISM & WARNING GUILD' },
];
const HOUSE_ZONES_LIGHT: WebZone[] = [
  { x: 18, y: 18, w: 635, h: 248, fill: '#c2410c', label: 'THE FOUR PILLAR HOUSES IN SHARN' },
  { x: 668, y: 18, w: 634, h: 248, fill: '#0284c7', label: 'TRADE, TRANSPORT & BEASTCRAFT' },
  { x: 18, y: 280, w: 635, h: 248, fill: '#059669', label: 'HOSPITALITY, HEALING & FINDING' },
  { x: 668, y: 280, w: 634, h: 248, fill: '#6d28d9', label: 'SHADOW SCHISM & WARNING GUILD' },
];
const CITY_ZONES_DARK: WebZone[] = [
  { x: 18, y: 18, w: 635, h: 192, fill: '#d1a45c', label: 'HIGH SOCIETY, COUNCIL & PUBLIC FAITH' },
  { x: 18, y: 224, w: 635, h: 170, fill: '#34d399', label: 'CROWN LAW & CITY WATCH' },
  { x: 18, y: 408, w: 635, h: 192, fill: '#fb7185', label: 'STREET SYNDICATES & UNDERWORLD TURF' },
  { x: 668, y: 18, w: 634, h: 376, fill: '#38bdf8', label: 'DRAGONMARKED HOUSES — SHARN STAKEHOLDERS' },
  { x: 668, y: 408, w: 634, h: 192, fill: '#a78bfa', label: 'MORGRAVE, ARCANE CIRCLES & ADVENTURER GUILDS' },
  { x: 18, y: 614, w: 1284, h: 176, fill: '#c084fc', label: 'HIDDEN CONSPIRACIES & CULT SHADOWS' },
];
const CITY_ZONES_LIGHT: WebZone[] = [
  { x: 18, y: 18, w: 635, h: 192, fill: '#9a671f', label: 'HIGH SOCIETY, COUNCIL & PUBLIC FAITH' },
  { x: 18, y: 224, w: 635, h: 170, fill: '#059669', label: 'CROWN LAW & CITY WATCH' },
  { x: 18, y: 408, w: 635, h: 192, fill: '#be123c', label: 'STREET SYNDICATES & UNDERWORLD TURF' },
  { x: 668, y: 18, w: 634, h: 376, fill: '#0284c7', label: 'DRAGONMARKED HOUSES — SHARN STAKEHOLDERS' },
  { x: 668, y: 408, w: 634, h: 192, fill: '#6d28d9', label: 'MORGRAVE, ARCANE CIRCLES & ADVENTURER GUILDS' },
  { x: 18, y: 614, w: 1284, h: 176, fill: '#7e22ce', label: 'HIDDEN CONSPIRACIES & CULT SHADOWS' },
];

const HOUSE_SEEDS: Record<string, Seed> = {
  'house-cannith': [175, 95],
  'house-kundarak': [495, 95],
  'house-deneith': [175, 205],
  'house-sivis': [495, 205],
  'house-lyrandar': [840, 102],
  'house-orien': [1135, 102],
  'house-vadalis': [985, 205],
  'house-ghallanda': [195, 365],
  'house-jorasco': [490, 365],
  'house-tharashk': [342, 468],
  'house-phiarlan': [840, 365],
  'house-medani': [1135, 365],
  'house-thuranni': [985, 468],
};
const HOUSE_ZONE_BOUNDS: Record<string, ZoneBound> = {
  'house-cannith': [126, 545, 62, 240],
  'house-kundarak': [126, 545, 62, 240],
  'house-deneith': [126, 545, 62, 240],
  'house-sivis': [126, 545, 62, 240],
  'house-lyrandar': [776, 1194, 62, 240],
  'house-orien': [776, 1194, 62, 240],
  'house-vadalis': [776, 1194, 62, 240],
  'house-ghallanda': [126, 545, 324, 502],
  'house-jorasco': [126, 545, 324, 502],
  'house-tharashk': [126, 545, 324, 502],
  'house-phiarlan': [776, 1194, 324, 502],
  'house-medani': [776, 1194, 324, 502],
  'house-thuranni': [776, 1194, 324, 502],
};
const CITY_SEEDS: Record<string, Seed> = {
  'sixty-families': [175, 84],
  'city-council': [495, 84],
  'sovereign-host': [175, 166],
  'silver-flame': [495, 166],

  'kings-citadel': [185, 290],
  'guardians-of-the-gate': [495, 290],
  'sharn-watch': [340, 356],

  'boromar-clan': [175, 474],
  'the-tyrants': [495, 474],
  'house-tarkanan': [175, 556],
  daask: [495, 556],

  'house-kundarak': [825, 84],
  'house-lyrandar': [1135, 84],
  'house-sivis': [825, 166],
  'house-orien': [1135, 166],
  'house-cannith': [825, 248],
  'house-deneith': [1135, 248],
  'house-tharashk': [980, 330],

  'morgrave-university': [830, 474],
  'clifftop-guild': [1140, 474],
  'wizards-circles': [830, 556],
  'deathsgate-guild': [1140, 556],

  'the-aurum': [235, 676],
  'dreaming-dark': [660, 676],
  'lords-of-dust': [1085, 676],
  'emerald-claw': [235, 754],
  'dragon-below': [660, 754],
  'children-of-winter': [1085, 754],
};
const CITY_ZONE_BOUNDS: Record<string, ZoneBound> = {
  'sixty-families': [126, 545, 62, 186],
  'city-council': [126, 545, 62, 186],
  'sovereign-host': [126, 545, 62, 186],
  'silver-flame': [126, 545, 62, 186],
  'kings-citadel': [126, 545, 268, 370],
  'guardians-of-the-gate': [126, 545, 268, 370],
  'sharn-watch': [126, 545, 268, 370],
  'boromar-clan': [126, 545, 452, 576],
  'the-tyrants': [126, 545, 452, 576],
  'house-tarkanan': [126, 545, 452, 576],
  daask: [126, 545, 452, 576],
  'house-kundarak': [776, 1194, 62, 370],
  'house-lyrandar': [776, 1194, 62, 370],
  'house-sivis': [776, 1194, 62, 370],
  'house-orien': [776, 1194, 62, 370],
  'house-cannith': [776, 1194, 62, 370],
  'house-deneith': [776, 1194, 62, 370],
  'house-tharashk': [776, 1194, 62, 370],
  'morgrave-university': [776, 1194, 452, 576],
  'clifftop-guild': [776, 1194, 452, 576],
  'wizards-circles': [776, 1194, 452, 576],
  'deathsgate-guild': [776, 1194, 452, 576],
  'the-aurum': [130, 1190, 656, 768],
  'dreaming-dark': [130, 1190, 656, 768],
  'lords-of-dust': [130, 1190, 656, 768],
  'emerald-claw': [130, 1190, 656, 768],
  'dragon-below': [130, 1190, 656, 768],
  'children-of-winter': [130, 1190, 656, 768],
};

const BOROMAR_SET: ReadonlySet<string> = new Set([
  'boromar-clan',
  'daask',
  'house-tarkanan',
  'the-tyrants',
  'city-council',
  'sharn-watch',
  'kings-citadel',
  'guardians-of-the-gate',
]);
const SHADOW_SET: ReadonlySet<string> = new Set([
  'the-aurum',
  'dreaming-dark',
  'emerald-claw',
  'lords-of-dust',
  'children-of-winter',
  'dragon-below',
  'kings-citadel',
  'sharn-watch',
  'house-tarkanan',
  'the-tyrants',
  'daask',
  'silver-flame',
  'sixty-families',
  'house-deneith',
  'house-cannith',
]);
const PILLAR_SET: ReadonlySet<string> = new Set(['house-cannith', 'house-deneith', 'house-kundarak', 'house-sivis']);
const SCHISM_SET: ReadonlySet<string> = new Set([
  'house-phiarlan',
  'house-thuranni',
  'house-medani',
  'house-deneith',
  'house-sivis',
]);

const CITY_SUBTITLE =
  'Interactive alliance and rivalry web across all 28 Sharn powers, conspiracies, and stakeholder Houses (click any node or strand)';
const HOUSES_SUBTITLE =
  'Inter-house commerce, guilds, and rivalries across all 13 Dragonmarked Houses—hover or click any strand to inspect the bond.';

/* --------------------------------------------------------------------------
 * Main renderer
 * ------------------------------------------------------------------------ */

export function renderPowerWeb(): void {
  const svg = document.getElementById('webSvg');
  const filterBar = document.getElementById('webFilterBar');
  const selBar = document.getElementById('webSelectedBar');
  if (!svg) return;
  hideTooltip();
  const T = getThemeTokens();
  const onHousesBoard = state.webBoard === 'houses';
  const board: WebBoard = onHousesBoard ? 'houses' : 'city';

  const btnCity = document.getElementById('btnWebBoardCity');
  const btnHouses = document.getElementById('btnWebBoardHouses');
  if (btnCity) btnCity.classList.toggle('is-active', !onHousesBoard);
  if (btnHouses) btnHouses.classList.toggle('is-active', onHousesBoard);

  const webSub = document.getElementById('webSubtitle');
  if (webSub) {
    webSub.textContent = onHousesBoard ? HOUSES_SUBTITLE : CITY_SUBTITLE;
  }

  const filters = onHousesBoard ? HOUSE_FILTERS : CITY_FILTERS;
  if (!filters.some((fl) => fl.id === state.webFilter)) {
    state.webFilter = 'all';
  }
  if (filterBar) {
    bindDelegatedClicks(filterBar, handleWebAction);
    filterBar.innerHTML = filters
      .map(
        (f) => `
          <button type="button" data-web-action="filter" data-filter="${escapeHtml(f.id)}" class="atlas-chip ${
            state.webFilter === f.id ? 'is-active' : ''
          } px-2.5 py-1 text-[11px]">${escapeHtml(f.label)}</button>
        `,
      )
      .join('');
  }

  svg.innerHTML = '';
  const W = 1320;
  const H = onHousesBoard ? 580 : 828;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  el('rect', { x: 0, y: 0, width: W, height: H, fill: T.canvasBg }, svg);

  // Subtle geopolitical zone panels (semantic tiers)
  const zones = onHousesBoard
    ? T.isDark
      ? HOUSE_ZONES_DARK
      : HOUSE_ZONES_LIGHT
    : T.isDark
      ? CITY_ZONES_DARK
      : CITY_ZONES_LIGHT;
  zones.forEach((z) => {
    el(
      'rect',
      {
        x: z.x,
        y: z.y,
        width: z.w,
        height: z.h,
        rx: 8,
        fill: z.fill,
        'fill-opacity': T.isDark ? 0.04 : 0.055,
        stroke: z.fill,
        'stroke-opacity': T.isDark ? 0.2 : 0.22,
        'stroke-width': 1,
      },
      svg,
    );
    const zt = el(
      'text',
      {
        x: z.x + 12,
        y: z.y + 17,
        fill: z.fill,
        'fill-opacity': T.isDark ? 0.78 : 0.88,
        'font-size': '9.5',
        'font-weight': '700',
        'letter-spacing': '1.2',
      },
      svg,
    );
    zt.textContent = z.label;
  });

  // Semantic initial anchors + deterministic collision-free spring relaxation
  const seeds = onHousesBoard ? HOUSE_SEEDS : CITY_SEEDS;
  const zoneBounds = onHousesBoard ? HOUSE_ZONE_BOUNDS : CITY_ZONE_BOUNDS;

  const allFactions = FACTIONS;
  const boardFactions = allFactions.filter((f) => isOnBoard(f.id, board));
  const boardSet = new Set(boardFactions.map((f) => f.id));
  const pos: Record<string, WebPoint> = {};
  boardFactions.forEach((f) => {
    const s = seeds[f.id] || [W / 2, H / 2];
    pos[f.id] = { x: s[0], y: s[1] };
  });

  const PW = 216;
  const PH = 48;
  for (let iter = 0; iter < 160; iter++) {
    const forces: Record<string, { fx: number; fy: number }> = {};
    boardFactions.forEach((f) => {
      forces[f.id] = { fx: 0, fy: 0 };
    });
    boardFactions.forEach((a) => {
      if (iter < 130) {
        a.allies.forEach((bid) => {
          if (!pos[bid]) return;
          if (!onHousesBoard && DRAGONMARKED_HOUSE_IDS.has(a.id) && DRAGONMARKED_HOUSE_IDS.has(bid)) return;
          const dx = pos[bid].x - pos[a.id].x;
          const dy = pos[bid].y - pos[a.id].y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist > 220) {
            forces[a.id].fx += (dx / dist) * 0.35;
            forces[a.id].fy += (dy / dist) * 0.35;
          }
        });
      }
      boardFactions.forEach((b) => {
        if (a.id === b.id) return;
        const dx = pos[a.id].x - pos[b.id].x;
        const dy = pos[a.id].y - pos[b.id].y;
        const ox = PW - Math.abs(dx);
        const oy = PH - Math.abs(dy);
        if (ox > 0 && oy > 0) {
          if (ox < oy) forces[a.id].fx += (dx >= 0 ? 1 : -1) * ox * 0.42;
          else forces[a.id].fy += (dy >= 0 ? 1 : -1) * oy * 0.42;
        }
      });
    });
    boardFactions.forEach((f) => {
      const s = seeds[f.id] || [W / 2, H / 2];
      if (iter < 130) {
        forces[f.id].fx += (s[0] - pos[f.id].x) * 0.08;
        forces[f.id].fy += (s[1] - pos[f.id].y) * 0.08;
      }
      const bnd: ZoneBound = zoneBounds[f.id] || [126, W - 126, 62, H - 56];
      pos[f.id].x = Math.max(bnd[0], Math.min(bnd[1], pos[f.id].x + forces[f.id].fx * 0.4));
      pos[f.id].y = Math.max(bnd[2], Math.min(bnd[3], pos[f.id].y + forces[f.id].fy * 0.4));
    });
  }

  // Build deduplicated canonical on-board undirected edges
  const seenEdges = new Set<string>();
  const edges: WebEdge[] = [];
  const addEdges = (a: Faction, ids: readonly string[], type: PowerWebRelation): void => {
    ids.forEach((bid) => {
      if (!FACTION_BY_ID[bid] || !boardSet.has(bid)) return;
      if (!onHousesBoard && DRAGONMARKED_HOUSE_IDS.has(a.id) && DRAGONMARKED_HOUSE_IDS.has(bid)) return;
      const key = getWebLinkKey(a.id, bid, type);
      if (seenEdges.has(key)) return;
      seenEdges.add(key);
      const [x, y] = [a.id, bid].sort();
      edges.push({ key, a: x, b: y, type, meta: getWebLinkMeta(x, y, type) });
    });
  };
  boardFactions.forEach((a) => {
    addEdges(a, a.allies, 'ally');
    addEdges(a, a.rivals, 'rival');
  });

  const focusId = state.webFocusId && boardSet.has(state.webFocusId) ? state.webFocusId : null;
  const focusFac: Faction | null = focusId ? (FACTION_BY_ID[focusId] ?? null) : null;
  const pinnedKey = state.webSelectedLink;
  const pinnedEdgeObj: WebEdge | null = pinnedKey ? (edges.find((ed) => ed.key === pinnedKey) ?? null) : null;
  if (pinnedKey && !pinnedEdgeObj) state.webSelectedLink = null;

  const isEdgeFilterMatch = (ed: WebEdge): boolean => {
    if (state.webFilter === 'allies' && ed.type !== 'ally') return false;
    if (state.webFilter === 'rivals' && ed.type !== 'rival') return false;
    if (onHousesBoard) {
      if (state.webFilter === 'pillars' && !(PILLAR_SET.has(ed.a) && PILLAR_SET.has(ed.b))) return false;
      if (state.webFilter === 'schism' && !(SCHISM_SET.has(ed.a) && SCHISM_SET.has(ed.b))) return false;
    } else {
      if (state.webFilter === 'houses' && !(DRAGONMARKED_HOUSE_IDS.has(ed.a) !== DRAGONMARKED_HOUSE_IDS.has(ed.b)))
        return false;
      if (state.webFilter === 'boromar' && !(BOROMAR_SET.has(ed.a) && BOROMAR_SET.has(ed.b))) return false;
      if (state.webFilter === 'shadow' && !(SHADOW_SET.has(ed.a) && SHADOW_SET.has(ed.b))) return false;
    }
    return true;
  };

  const filterMatchedEdges = edges.filter(isEdgeFilterMatch);
  const focusAllies = new Set<string>();
  const focusRivals = new Set<string>();
  if (focusFac) {
    filterMatchedEdges.forEach((ed) => {
      if (ed.a === focusFac.id) (ed.type === 'ally' ? focusAllies : focusRivals).add(ed.b);
      else if (ed.b === focusFac.id) (ed.type === 'ally' ? focusAllies : focusRivals).add(ed.a);
    });
  }
  const relatedSet: Set<string> | null = focusFac
    ? new Set([focusFac.id, ...focusAllies, ...focusRivals])
    : pinnedEdgeObj
      ? new Set([pinnedEdgeObj.a, pinnedEdgeObj.b])
      : null;

  const houseStakeNodes = new Set<string>(SHARN_CITY_HOUSE_IDS);
  if (!onHousesBoard) {
    edges.forEach((ed) => {
      if (DRAGONMARKED_HOUSE_IDS.has(ed.a) !== DRAGONMARKED_HOUSE_IDS.has(ed.b)) {
        houseStakeNodes.add(ed.a);
        houseStakeNodes.add(ed.b);
      }
    });
  }

  const isNodeRelevant = (f: Faction): boolean => {
    if (relatedSet && !relatedSet.has(f.id)) return false;
    if (onHousesBoard) {
      if (state.webFilter === 'pillars' && !PILLAR_SET.has(f.id)) return false;
      if (state.webFilter === 'schism' && !SCHISM_SET.has(f.id)) return false;
    } else {
      if (state.webFilter === 'houses' && !houseStakeNodes.has(f.id)) return false;
      if (state.webFilter === 'boromar' && !BOROMAR_SET.has(f.id)) return false;
      if (state.webFilter === 'shadow' && !SHADOW_SET.has(f.id)) return false;
    }
    return true;
  };

  const edgeGroup = el('g', {}, svg);
  const edgeHitGroup = el('g', {}, svg);
  const nodeGroup = el('g', {}, svg);
  const labelGroup = el('g', {}, svg);

  _webStateCache = { edgeEls: [], nodeEls: {}, pos, edges, canvasH: H };
  const cache = _webStateCache;

  const wireEdgeInteraction = (targetNode: SVGElement, ed: WebEdge, meta: PowerWebLink): void => {
    targetNode.addEventListener('click', (e) => {
      e.stopPropagation();
      selectWebLink(ed.key);
    });
    targetNode.addEventListener('mouseenter', (e) => {
      e.stopPropagation();
      highlightWebLink(ed.key);
      showLinkWebTooltip(ed, meta, e);
    });
    targetNode.addEventListener('mousemove', moveTooltip);
    targetNode.addEventListener('mouseleave', () => {
      highlightWebLink(null);
      hideTooltip();
    });
  };

  const activeLedgerEdges: WebEdge[] = [];

  // Draw smooth bowed strands + hit paths + midpoint dots + reference pill labels
  edges.forEach((ed) => {
    if (state.webFilter === 'allies' && ed.type !== 'ally') return;
    if (state.webFilter === 'rivals' && ed.type !== 'rival') return;
    const pa = pos[ed.a];
    const pb = pos[ed.b];
    if (!pa || !pb) return;

    const isFilterActive = isEdgeFilterMatch(ed);
    let active = isFilterActive;
    if (pinnedEdgeObj) active = ed.key === pinnedEdgeObj.key;
    else if (focusId) active = isFilterActive && (ed.a === focusId || ed.b === focusId);

    if (active) activeLedgerEdges.push(ed);

    const dx = pb.x - pa.x;
    const dy = pb.y - pa.y;
    const dist = Math.hypot(dx, dy) || 1;
    const nx = -dy / dist;
    const ny = dx / dist;
    const bowSign = ed.type === 'ally' ? 1 : -1;
    const bow = bowSign * Math.min(34, dist * 0.14);
    const ctrlX = (pa.x + pb.x) / 2 + nx * bow;
    const ctrlY = (pa.y + pb.y) / 2 + ny * bow;
    const pathD = `M ${pa.x.toFixed(1)},${pa.y.toFixed(1)} Q ${ctrlX.toFixed(1)},${ctrlY.toFixed(1)} ${pb.x.toFixed(1)},${pb.y.toFixed(1)}`;
    const midX = 0.25 * pa.x + 0.5 * ctrlX + 0.25 * pb.x;
    const midY = 0.25 * pa.y + 0.5 * ctrlY + 0.25 * pb.y;

    const isPinned = pinnedKey === ed.key;
    const baseOpacity = isPinned ? 1 : active ? (focusId ? 0.92 : T.isDark ? 0.44 : 0.48) : 0.08;
    const baseWidth = isPinned ? 3.2 : active ? (focusId ? 2.4 : 1.5) : 0.8;
    const strokeCol = ed.type === 'ally' ? T.ally : T.rival;

    const pathEl = el(
      'path',
      {
        d: pathD,
        fill: 'none',
        stroke: strokeCol,
        'stroke-width': baseWidth,
        'stroke-dasharray': ed.type === 'rival' ? '5 4' : 'none',
        'stroke-opacity': baseOpacity,
      },
      edgeGroup,
    );

    const hitEl = el(
      'path',
      {
        d: pathD,
        fill: 'none',
        stroke: 'transparent',
        'stroke-width': 14,
        class: 'web-edge-hit',
        'data-edge-key': ed.key,
        cursor: 'pointer',
      },
      edgeHitGroup,
    );

    const baseDotR = isPinned ? 5 : active ? (focusId ? 4 : 3) : 2;
    const baseDotOpacity = isPinned ? 1 : active ? 0.72 : 0.14;
    const midDot = el(
      'circle',
      {
        cx: midX.toFixed(1),
        cy: midY.toFixed(1),
        r: baseDotR,
        fill: strokeCol,
        'fill-opacity': baseDotOpacity,
        stroke: isPinned ? T.accent : T.canvasBg,
        'stroke-width': isPinned ? 1.8 : 1,
        class: 'web-edge-hit',
        'data-edge-key': ed.key,
        cursor: 'pointer',
      },
      edgeHitGroup,
    );

    const meta = ed.meta || fallbackMeta(ed.type);
    const baseLabelVisible = isPinned || (Boolean(focusId) && active);
    const pillLabel = `${meta.tag} \u00B7 ${meta.ref.replace('SCoT ', '')}`;
    const pillW = Math.min(208, Math.max(82, pillLabel.length * 4.25 + 22));
    const labelG = el(
      'g',
      {
        class: 'web-edge-pill',
        'data-edge-key': ed.key,
        cursor: 'pointer',
      },
      labelGroup,
    );
    if (!baseLabelVisible) labelG.style.display = 'none';

    el(
      'rect',
      {
        x: (midX - pillW / 2).toFixed(1),
        y: (midY - 9.2).toFixed(1),
        width: pillW.toFixed(1),
        height: 18.4,
        rx: 9.2,
        fill: isPinned ? T.cardFocusFill : T.cardFill,
        stroke: isPinned ? T.accent : strokeCol,
        'stroke-width': isPinned ? 1.8 : 1.1,
      },
      labelG,
    );
    el(
      'circle',
      {
        cx: (midX - pillW / 2 + 8.5).toFixed(1),
        cy: midY.toFixed(1),
        r: 2.7,
        fill: strokeCol,
      },
      labelG,
    );
    const lt = el(
      'text',
      {
        x: (midX - pillW / 2 + 14.5).toFixed(1),
        y: (midY + 2.9).toFixed(1),
        fill: T.textPrimary,
        'font-size': '8.2',
        'font-weight': isPinned ? '700' : '600',
      },
      labelG,
    );
    lt.textContent = pillLabel;

    wireEdgeInteraction(hitEl, ed, meta);
    wireEdgeInteraction(midDot, ed, meta);
    wireEdgeInteraction(labelG, ed, meta);

    cache.edgeEls.push({
      el: pathEl,
      hitEl,
      midDot,
      labelG,
      a: ed.a,
      b: ed.b,
      key: ed.key,
      type: ed.type,
      isFilterActive,
      baseOpacity,
      baseWidth,
      baseDotR,
      baseDotOpacity,
      baseLabelVisible,
      midX,
      midY,
      pillW,
    });
  });

  // Draw crisp architectural pill nodes inside canvas
  boardFactions.forEach((f) => {
    const p = pos[f.id];
    if (!p) return;
    const relevant = isNodeRelevant(f);
    const isFocus = f.id === focusId;
    const isPinnedEnd = pinnedEdgeObj ? pinnedEdgeObj.a === f.id || pinnedEdgeObj.b === f.id : false;
    const isAllyRel = focusFac ? focusAllies.has(f.id) : false;
    const isRivalRel = focusFac ? focusRivals.has(f.id) : false;
    const baseOpacity = relevant ? 1 : 0.16;

    const g = el('g', { class: 'web-node', opacity: baseOpacity, cursor: 'pointer' }, nodeGroup);

    const labelText = f.name
      .replace(' & ', '/')
      .replace('Church of the ', '')
      .replace('Adventurers\x27 ', '')
      .replace('University', 'Univ.')
      .replace(' (Esoteric & Starlight)', '')
      .replace(' (Esoteric/Starlight)', '')
      .replace('Redcloak Battalion', 'Redcloaks');
    const cardW = Math.min(216, Math.max(118, labelText.length * 6.4 + 34));
    const cardH = 29;

    let strokeCol = f.color + (T.isDark ? '99' : '77');
    let strokeW = 1.3;
    if (isFocus) {
      strokeCol = T.accent;
      strokeW = 2.2;
    } else if (isPinnedEnd && pinnedEdgeObj) {
      strokeCol = pinnedEdgeObj.type === 'ally' ? T.ally : T.rival;
      strokeW = 2.1;
    } else if (isAllyRel) {
      strokeCol = T.ally;
      strokeW = 2.0;
    } else if (isRivalRel) {
      strokeCol = T.rival;
      strokeW = 2.0;
    }

    const card = el(
      'rect',
      {
        x: (p.x - cardW / 2).toFixed(1),
        y: (p.y - cardH / 2).toFixed(1),
        width: cardW,
        height: cardH,
        rx: 6,
        fill: isFocus || isPinnedEnd ? T.cardFocusFill : T.cardFill,
        stroke: strokeCol,
        'stroke-width': strokeW,
      },
      g,
    );

    el(
      'circle',
      {
        cx: (p.x - cardW / 2 + 12).toFixed(1),
        cy: p.y.toFixed(1),
        r: 4.5,
        fill: f.color,
      },
      g,
    );

    const lbl = el(
      'text',
      {
        x: (p.x - cardW / 2 + 21).toFixed(1),
        y: (p.y + 3.5).toFixed(1),
        fill: isFocus ? T.accent : T.textPrimary,
        'font-size': '10',
        'font-weight': isFocus || isPinnedEnd ? '700' : '600',
      },
      g,
    );
    lbl.textContent = labelText;

    if (focusId && (isAllyRel || isRivalRel)) {
      const tagCol = isAllyRel ? T.ally : T.rival;
      el(
        'rect',
        {
          x: (p.x + cardW / 2 - 34).toFixed(1),
          y: (p.y - cardH / 2 - 9).toFixed(1),
          width: 34,
          height: 13,
          rx: 4,
          fill: tagCol,
        },
        g,
      );
      const bt = el(
        'text',
        {
          x: (p.x + cardW / 2 - 17).toFixed(1),
          y: (p.y - cardH / 2 + 0.5).toFixed(1),
          fill: '#ffffff',
          'font-size': '7.8',
          'font-weight': '800',
          'text-anchor': 'middle',
        },
        g,
      );
      bt.textContent = isAllyRel ? 'ALLY' : 'RIVAL';
    }

    cache.nodeEls[f.id] = { g, card, baseOpacity, baseStroke: strokeCol };

    g.addEventListener('click', (e) => {
      e.stopPropagation();
      focusWebFaction(f.id);
    });
    g.addEventListener('mouseenter', (e) => {
      highlightWebNeighborhood(f.id);
      showFactionWebTooltip(f, e);
    });
    g.addEventListener('mousemove', moveTooltip);
    g.addEventListener('mouseleave', () => {
      highlightWebNeighborhood(null);
      hideTooltip();
    });
  });

  layoutVisibleWebLabels(cache.edgeEls);

  // Footer legend bar inside SVG
  const legY = H - 18;
  el('line', { x1: 280, y1: legY, x2: 312, y2: legY, stroke: T.ally, 'stroke-width': 2.5 }, svg);
  const lt1 = el('text', { x: 318, y: legY + 4, fill: T.allyText, 'font-size': '10.5', 'font-weight': '600' }, svg);
  lt1.textContent = 'Solid = Allies & Patronage';
  el(
    'line',
    { x1: 495, y1: legY, x2: 527, y2: legY, stroke: T.rival, 'stroke-width': 2.5, 'stroke-dasharray': '5 4' },
    svg,
  );
  const lt2 = el('text', { x: 533, y: legY + 4, fill: T.rivalText, 'font-size': '10.5', 'font-weight': '600' }, svg);
  lt2.textContent = 'Dashed = Active Rivalries';
  const lt3 = el('text', { x: 705, y: legY + 4, fill: T.textMuted, 'font-size': '10', 'font-weight': '500' }, svg);
  lt3.textContent = '(Hover or click any strand or dot to inspect that tie)';

  // Focus or pinned-link summary strip above SVG
  if (selBar) {
    bindDelegatedClicks(selBar, handleWebAction);
    if (pinnedEdgeObj && !focusFac) {
      renderPinnedStrip(selBar, pinnedEdgeObj);
    } else if (focusFac) {
      renderFocusStrip(selBar, {
        focusFac,
        onHousesBoard,
        edges,
        filterMatchedEdges,
        allFactions,
        pinnedEdgeObj,
      });
    } else {
      selBar.classList.add('hidden');
      selBar.innerHTML = '';
    }
  }

  renderWebLinkLedger(activeLedgerEdges, edges, focusFac);
}

/* --------------------------------------------------------------------------
 * Selection strip (#webSelectedBar)
 * ------------------------------------------------------------------------ */

function factionChipButton(f: Faction): string {
  return `<button type="button" data-web-action="focus" data-faction-id="${escapeHtml(f.id)}" class="atlas-btn px-2 py-0.5 text-[11px] font-semibold inline-flex items-center gap-1.5">
      <span class="w-2 h-2 rounded-full" style="background:${f.color}"></span>${escapeHtml(f.name)}
    </button>`;
}

function renderPinnedStrip(selBar: HTMLElement, pinned: WebEdge): void {
  const fa = FACTION_BY_ID[pinned.a];
  const fb = FACTION_BY_ID[pinned.b];
  if (!fa || !fb) {
    selBar.classList.add('hidden');
    selBar.innerHTML = '';
    return;
  }
  const meta = pinned.meta || { tag: 'Cited Linkage', ref: 'SCoT', note: '' };
  const isAlly = pinned.type === 'ally';
  selBar.classList.remove('hidden');
  selBar.innerHTML = `
    <div class="space-y-1.5 w-full">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <span class="atlas-badge ${isAlly ? 'tone-ok' : 'tone-danger'} uppercase text-[10px]">${isAlly ? 'Allied Bond' : 'Active Rivalry'}</span>
          ${factionChipButton(fa)}
          <span class="ink-muted">&harr;</span>
          ${factionChipButton(fb)}
          <span class="atlas-mono text-[10px] px-2 py-0.5 rounded bg-[var(--bg-subtle)] ink-accent font-semibold">${escapeHtml(meta.ref)}</span>
        </div>
        <button type="button" data-web-action="select-link" data-edge-key="${escapeHtml(pinned.key)}" class="atlas-btn px-2 py-0.5 text-[11px]">Unpin Bond &times;</button>
      </div>
      <div class="text-xs leading-relaxed ink-secondary">
        <strong class="ink-primary">${escapeHtml(meta.tag)}:</strong> ${escapeHtml(meta.note)}
      </div>
    </div>
  `;
}

interface FocusStripInput {
  focusFac: Faction;
  onHousesBoard: boolean;
  edges: WebEdge[];
  filterMatchedEdges: WebEdge[];
  allFactions: readonly Faction[];
  pinnedEdgeObj: WebEdge | null;
}

function renderFocusStrip(selBar: HTMLElement, input: FocusStripInput): void {
  const { focusFac, onHousesBoard, edges, filterMatchedEdges, allFactions, pinnedEdgeObj } = input;
  const hq = DISTRICT_BY_ID[focusFac.hqDistrictId];
  const allBoardEdgeKeys = new Set<string>(edges.map((ed) => ed.key));
  const filteredBoardEdgeKeys = new Set<string>(filterMatchedEdges.map((ed) => ed.key));
  const onBoardAllies: string[] = [];
  const onBoardRivals: string[] = [];
  const crossBoardTies: string[] = [];
  const seenCross = new Set<string>();
  const seenOn = new Set<string>();

  const registerRel = (other: Faction, type: PowerWebRelation): void => {
    if (!other || other.id === focusFac.id) return;
    const key = getWebLinkKey(focusFac.id, other.id, type);
    const meta = getWebLinkMeta(focusFac.id, other.id, type);
    const refPart = meta ? ` (${meta.ref})` : '';
    const tone = type === 'ally' ? 'tone-ok' : 'tone-danger';
    if (allBoardEdgeKeys.has(key)) {
      if (!filteredBoardEdgeKeys.has(key) || seenOn.has(key)) return;
      seenOn.add(key);
      const title = meta ? `${meta.tag}${refPart}` : '';
      const html = `<button type="button" data-web-action="select-link" data-edge-key="${escapeHtml(key)}" title="${escapeHtml(title)}" class="atlas-badge ${tone} cursor-pointer hover:opacity-85 text-left"><strong>${escapeHtml(other.name)}</strong>${meta ? ` &mdash; ${escapeHtml(`${meta.tag}${refPart}`)}` : ''}</button>`;
      if (type === 'ally') onBoardAllies.push(html);
      else onBoardRivals.push(html);
    } else {
      if (seenCross.has(key)) return;
      seenCross.add(key);
      const targetBoard: WebBoard = onHousesBoard ? 'city' : 'houses';
      const targetLabel = targetBoard === 'city' ? 'Sharn City Powers' : 'Dragonmarked Houses & Intrigue';
      const title = `Open on ${targetLabel} board${meta ? ` \u00B7 ${meta.tag}${refPart}` : ''}`;
      crossBoardTies.push(
        `<button type="button" data-web-action="open-board" data-faction-id="${escapeHtml(other.id)}" data-board="${targetBoard}" title="${escapeHtml(title)}" class="atlas-badge ${tone} cursor-pointer hover:opacity-85 text-left"><strong>${escapeHtml(other.name)}</strong> (${type === 'ally' ? 'Ally' : 'Rival'})${meta ? ` &mdash; ${escapeHtml(`${meta.tag}${refPart}`)}` : ''} &rarr;</button>`,
      );
    }
  };

  allFactions.forEach((other) => {
    if (other.id === focusFac.id) return;
    if (focusFac.allies.includes(other.id) || other.allies.includes(focusFac.id)) {
      registerRel(other, 'ally');
    }
    if (focusFac.rivals.includes(other.id) || other.rivals.includes(focusFac.id)) {
      registerRel(other, 'rival');
    }
  });

  const pinMeta = pinnedEdgeObj ? pinnedEdgeObj.meta : null;
  const fid = escapeHtml(focusFac.id);
  const boardJumpBtn = SHARN_CITY_HOUSE_IDS.has(focusFac.id)
    ? onHousesBoard
      ? `<button type="button" data-web-action="open-board" data-faction-id="${fid}" data-board="city" class="atlas-btn px-2 py-0.5 text-[10.5px] ink-info">Sharn City Board &rarr;</button>`
      : `<button type="button" data-web-action="open-board" data-faction-id="${fid}" data-board="houses" class="atlas-btn px-2 py-0.5 text-[10.5px] ink-info">Dragonmarked Intrigue Board &rarr;</button>`
    : '';
  selBar.classList.remove('hidden');
  selBar.innerHTML = `
    <div class="space-y-1.5 w-full">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <span class="w-2.5 h-2.5 rounded-full" style="background:${focusFac.color}"></span>
          <strong class="atlas-title text-sm ink-primary">${escapeHtml(focusFac.name)}</strong>
          ${hq ? `<button type="button" data-web-action="select-district" data-district-id="${escapeHtml(hq.id)}" class="atlas-btn px-2 py-0.5 text-[10.5px] ink-info">HQ: ${escapeHtml(hq.name)}</button>` : ''}
          <button type="button" data-web-action="spotlight" data-faction-id="${fid}" class="atlas-btn-accent px-2.5 py-0.5 text-[10.5px]">Show Turf on Plateau Map &rarr;</button>
          ${boardJumpBtn}
        </div>
        <button type="button" data-web-action="focus" data-faction-id="${fid}" class="atlas-btn px-2 py-0.5 text-[11px]">Clear Focus &times;</button>
      </div>
      ${
        onBoardAllies.length || onBoardRivals.length
          ? `<div class="flex flex-wrap items-center gap-1.5 text-[10.5px]">
        ${onBoardAllies.length ? `<span class="ink-ok font-semibold">Allies:</span> ${onBoardAllies.join('')}` : ''}
        ${onBoardRivals.length ? `<span class="ink-danger font-semibold ml-1">Rivals:</span> ${onBoardRivals.join('')}` : ''}
      </div>`
          : ''
      }
      ${
        crossBoardTies.length
          ? `<div class="flex flex-wrap items-center gap-1.5 text-[10.5px] pt-1 hairline-t">
        <span class="ink-info font-semibold">${onHousesBoard ? 'Sharn City Ties:' : 'Inter-House Intrigue:'}</span> ${crossBoardTies.join('')}
      </div>`
          : ''
      }
      ${pinMeta ? `<div class="pt-1.5 hairline-t text-[11px] ink-secondary"><strong class="ink-accent">${escapeHtml(pinMeta.tag)} (${escapeHtml(pinMeta.ref)}):</strong> ${escapeHtml(pinMeta.note)}</div>` : ''}
    </div>
  `;
}

/* --------------------------------------------------------------------------
 * Tooltips
 * ------------------------------------------------------------------------ */

export function showLinkWebTooltip(ed: WebEdge, meta: PowerWebLink | null, e: ClientPoint): void {
  const fa = FACTION_BY_ID[ed.a];
  const fb = FACTION_BY_ID[ed.b];
  const isAlly = ed.type === 'ally';
  showTooltipHtml(
    `
    <div class="flex items-center justify-between gap-2 mb-1">
      <span class="atlas-badge ${isAlly ? 'tone-ok' : 'tone-danger'} text-[9.5px] uppercase">${isAlly ? 'Alliance' : 'Rivalry'}</span>
      <span class="atlas-mono text-[9.5px] ink-muted">${escapeHtml(meta ? meta.ref : 'SCoT')}</span>
    </div>
    <div class="text-[11px] font-semibold ink-primary leading-tight">${escapeHtml(fa ? fa.name : ed.a)} &harr; ${escapeHtml(fb ? fb.name : ed.b)}</div>
    <div class="text-[11px] font-bold ink-accent mt-1">${escapeHtml(meta ? meta.tag : isAlly ? 'Allied Bond' : 'Rivalry')}</div>
    ${meta && meta.note ? `<div class="text-[10.5px] ink-secondary leading-snug mt-1">${escapeHtml(meta.note)}</div>` : ''}
    <div class="text-[9.5px] ink-muted mt-1.5 pt-1 hairline-t">Click strand to pin reference</div>
  `,
    e,
  );
}

export function showFactionWebTooltip(f: Faction, e: ClientPoint): void {
  const hq = DISTRICT_BY_ID[f.hqDistrictId];
  const visEdges = Array.isArray(_webStateCache.edges)
    ? _webStateCache.edges.filter((ed) => ed.a === f.id || ed.b === f.id)
    : [];
  const allyCnt = visEdges.length ? visEdges.filter((ed) => ed.type === 'ally').length : f.allies.length;
  const rivalCnt = visEdges.length ? visEdges.filter((ed) => ed.type === 'rival').length : f.rivals.length;
  showTooltipHtml(
    `
    <div class="flex items-center gap-1.5 mb-0.5">
      <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${f.color}"></span>
      <strong class="ink-primary text-xs">${escapeHtml(f.name)}</strong>
    </div>
    <div class="text-[10px] ink-muted">${escapeHtml(f.category)} &middot; HQ: ${escapeHtml(hq ? hq.name : f.hqDistrictId)}</div>
    <div class="atlas-mono text-[10px] mt-1 flex items-center gap-2">
      <span class="ink-ok">${allyCnt} Allies</span>
      <span class="ink-muted">&middot;</span>
      <span class="ink-danger">${rivalCnt} Rivals</span>
    </div>
  `,
    e,
  );
}

/* --------------------------------------------------------------------------
 * Hook registration
 * ------------------------------------------------------------------------ */

registerHooks({ renderPowerWeb, openPowerWebForFaction });
