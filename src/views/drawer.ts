/* ==========================================================================
 * Atlas of Sharn — Drawer panels, Codex, search, calendar & navigation
 *
 * District Dossier, Quarter Lore, Directory, Codex (Factions / Citizens /
 * Embassies / Visitor's Guide), NPC cards, faction & community spotlights,
 * Search Quick-Jump, the Living Calendar banner, and the view / drawer / lens
 * controllers.
 *
 * Everything is open canon: all 34 powers, 138 citizens (with their "Canon
 * Notes & Intrigue"), 14 foreign powers (with what really goes on behind each
 * embassy), 35 rumors and 210 locations. No DM/Player gating anywhere.
 *
 * Every dynamic string is HTML-escaped (`esc`), and every inline handler
 * argument is serialized with `jsArg`, so apostrophe names such as
 * `Khyber's Gate` and `Tavick's Landing` stay safe.
 * ========================================================================== */

import type {
  AtlasView,
  CodexLocationSub,
  CodexMode,
  CodexPurse,
  District,
  DrawerTab,
  Faction,
  FactionCategory,
  MapLens,
  Npc,
  PowerWebRelation,
  RegionName,
  Stratum,
} from '../types/atlas';
import { DISTRICTS, DISTRICT_BY_ID } from '../data/districts';
import { CLASS_COLORS, REGION_LORE, REGION_META, WARD_STATS, WATCH_COLORS } from '../data/regions';
import { FACTIONS, FACTION_BY_ID, FOREIGN_POWERS, FOREIGN_POWER_BY_ID } from '../data/factions';
import { NPCS, NPC_BY_ID } from '../data/npcs';
import { getWebLinkMeta } from '../data/power-web';
import {
  CALENDAR_BY_ID,
  CALENDAR_EVENTS,
  COMMUNITY_BY_ID,
  CULTURAL_COMMUNITIES,
  VISITOR_NEEDS,
} from '../data/almanac';
import { LOCATION_CATEGORIES } from '../data/locations-index';
import { state, isInFolio } from '../state/store';
import { appHooks } from '../state/hooks';
import { hideTooltip } from '../utils/dom';
import {
  LOCATION_INDEX,
  findFactionByText,
  getDistrictCivicBadges,
  getDistrictExtras,
  getDistrictFactions,
  getDistrictNpcs,
  getDistrictPurseBand,
  getDistrictStreetWord,
  getFactionNpcs,
  getVerticalNeighbors,
  matchesSearch,
} from '../utils/selectors';
import {
  esc,
  getDistrictCanonicalLocations,
  jsArg,
  openLocationModal,
  renderBuildingChip,
  renderLocationItemCard,
  renderSearchLocationRow,
  renderTowerPill,
  renderVisitorNeedCard,
  revealNpcCard,
} from './location-modals';

const isNarrowViewport = (): boolean => window.innerWidth < 1024;

function ensureDrawerOpenOnMobile(): void {
  if (isNarrowViewport() && !state.drawerOpen) toggleDrawer(true);
}

/** Inline `background / color / border` pill styling for a tone colour. */
function tonePillStyle(col: string): string {
  return `background:${esc(col)}1a; color:${esc(col)}; border:1px solid ${esc(col)}44;`;
}

function emptyState(msg: string): string {
  return `<div class="p-4 text-center text-xs ink-muted">${esc(msg)}</div>`;
}

/* --------------------------------------------------------------------------
 * 1. NPC card
 * ------------------------------------------------------------------------ */

const NPC_ROLE_TONES: Record<string, string> = {
  'Council & Crown': 'tone-accent',
  'Houses & Guilds': 'tone-info',
  'Law & Faith': 'tone-ok',
  Underworld: 'tone-danger',
  'Merchants & Hosts': 'tone-warn',
  'Shadow & Threats': 'tone-danger',
};

/** Openly visible editorial callout for an NPC's canonical intrigue. */
function renderNpcCanonNote(n: Npc): string {
  if (!n.canonNote) return '';
  return `
    <div class="atlas-callout callout-danger p-2.5 text-[10.5px] ink-secondary leading-relaxed">
      <strong class="atlas-eyebrow ink-danger block mb-0.5">Canon Notes &amp; Intrigue</strong>
      ${esc(n.canonNote)}
      ${n.page ? `<span class="block atlas-mono text-[9.5px] ink-muted mt-1">Sharn: City of Towers &middot; ${esc(n.page)}</span>` : ''}
    </div>`;
}

export function renderNpcCardHtml(n: Npc, showDistrictLink = true): string {
  const d = DISTRICT_BY_ID[n.districtId];
  const rTone = NPC_ROLE_TONES[n.role] || '';
  const inFolio = isInFolio('npcs', n.id);
  const facChips = (n.factionIds ?? [])
    .map((fid) => FACTION_BY_ID[fid])
    .filter((f): f is Faction => Boolean(f))
    .map(
      (f) => `
      <button type="button" onclick="openFactionDossier(${jsArg(f.id)}, true)" class="atlas-chip inline-flex items-center gap-1 px-2 py-0.5 text-[10px]">
        <span class="w-1.5 h-1.5 rounded-full" style="background:${esc(f.color)}"></span>
        <span>${esc(f.name)}</span>
      </button>`,
    )
    .join('');

  return `
    <details data-npc-id="${esc(n.id)}" class="atlas-card atlas-card-interactive overflow-hidden">
      <summary class="px-3 py-2 cursor-pointer flex items-center justify-between gap-2 select-none hover:bg-[var(--bg-subtle)] transition-colors">
        <div class="min-w-0">
          <div class="font-semibold text-xs ink-primary truncate">${esc(n.name)}${
            n.canonNote ? ' <span class="ink-danger text-[10px] ml-0.5" title="Canon Notes &amp; Intrigue">&#9673;</span>' : ''
          }</div>
          <div class="text-[10.5px] ink-muted truncate">${esc(n.title)}</div>
        </div>
        <span class="atlas-badge ${rTone} text-[9.5px] shrink-0">${esc(n.role)}</span>
      </summary>
      <div class="px-3 pb-3 pt-2 hairline-t space-y-2 text-[11px]">
        <div class="flex flex-wrap items-center justify-between gap-1 text-[10.5px]">
          <span class="ink-info font-medium">${esc(n.statline)}</span>
          <span class="atlas-mono text-[10px] ink-muted">${esc(n.page || n.role)}</span>
        </div>
        <div class="text-[10.5px] ink-muted flex flex-wrap items-center gap-1">
          <span><strong class="ink-secondary">Base:</strong> ${esc(n.location)}</span>
          ${
            showDistrictLink && d
              ? `<span>&middot; <button type="button" onclick="selectDistrict(${jsArg(d.id)}, true)" class="ink-accent hover:underline font-semibold">${esc(d.name)}</button></span>`
              : ''
          }
          <button type="button" onclick="toggleFolioItem('npcs', ${jsArg(n.id)})" class="ml-auto px-2 py-0.5 text-[10px] ${
            inFolio ? 'atlas-btn-solid' : 'atlas-btn-accent'
          }">${inFolio ? 'In Folio' : '+ Folio'}</button>
        </div>
        <p class="ink-secondary leading-relaxed">${esc(n.summary)}</p>
        ${renderNpcCanonNote(n)}
        ${facChips ? `<div class="flex flex-wrap gap-1 pt-0.5">${facChips}</div>` : ''}
      </div>
    </details>`;
}

/* --------------------------------------------------------------------------
 * 2. Faction & community spotlights
 * ------------------------------------------------------------------------ */

export function renderFactionSpotlightBanner(): void {
  const banner = document.getElementById('factionSpotlightBanner');
  if (!banner) return;
  const fac = state.activeFactionId ? FACTION_BY_ID[state.activeFactionId] : undefined;
  const comm = !fac && state.activeCommunityId ? COMMUNITY_BY_ID[state.activeCommunityId] : undefined;
  if (!fac && !comm) {
    banner.classList.add('hidden');
    banner.innerHTML = '';
    return;
  }
  banner.classList.remove('hidden');
  if (fac) {
    const hq = DISTRICT_BY_ID[fac.hqDistrictId];
    banner.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${esc(fac.color)}"></span>
      <span class="atlas-title font-bold text-sm ink-primary truncate">${esc(fac.name)}</span>
      <span class="hidden sm:inline atlas-mono text-[10px] ink-muted shrink-0">&middot; ${fac.territoryIds.length} districts</span>
      ${hq ? `<button type="button" onclick="selectDistrict(${jsArg(hq.id)}, true)" class="atlas-chip px-2 py-0.5 text-[10px] ink-info font-semibold shrink-0">HQ: ${esc(hq.name)}</button>` : ''}
      <button type="button" onclick="openFactionDossier(${jsArg(fac.id)}, false)" class="text-[11px] ink-accent hover:underline font-semibold shrink-0">Dossier</button>
      <button type="button" onclick="clearFactionSpotlight()" title="Clear Spotlight" aria-label="Clear faction spotlight" class="ml-0.5 ink-muted hover:ink-primary font-bold text-sm leading-none shrink-0">&times;</button>`;
  } else if (comm) {
    const firstD = comm.districtIds.map((id) => DISTRICT_BY_ID[id]).find(Boolean);
    banner.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${esc(comm.color)}"></span>
      <span class="atlas-title font-bold text-sm ink-primary truncate">${esc(comm.name)}</span>
      <span class="hidden sm:inline atlas-mono text-[10px] ink-muted shrink-0">&middot; ${comm.districtIds.length} enclaves (${esc(comm.pop)})</span>
      ${firstD ? `<button type="button" onclick="selectDistrict(${jsArg(firstD.id)}, true)" class="atlas-chip px-2 py-0.5 text-[10px] ink-ok font-semibold shrink-0">Visit ${esc(firstD.name)}</button>` : ''}
      <button type="button" onclick="clearFactionSpotlight()" title="Clear Community Spotlight" aria-label="Clear community spotlight" class="ml-0.5 ink-muted hover:ink-primary font-bold text-sm leading-none shrink-0">&times;</button>`;
  }
}

function rerenderSpotlightViews(): void {
  renderFactionSpotlightBanner();
  appHooks.renderMetroMap();
  appHooks.renderPlateauMap();
  renderCodex();
}

export function setFactionSpotlight(factionId: string, jumpToHq = false): void {
  const fac = FACTION_BY_ID[factionId];
  if (!fac) return;
  state.activeCommunityId = null;
  state.activeFactionId = state.activeFactionId === factionId && !jumpToHq ? null : factionId;
  if (state.activeFactionId && jumpToHq) {
    const hq = DISTRICT_BY_ID[fac.hqDistrictId];
    if (hq && state.view === 'map') {
      state.stratum = hq.stratum;
      appHooks.resetMapTransform();
    }
  }
  rerenderSpotlightViews();
}

export function setCommunitySpotlight(commId: string): void {
  const comm = COMMUNITY_BY_ID[commId];
  if (!comm) return;
  state.activeFactionId = null;
  state.activeCommunityId = state.activeCommunityId === commId ? null : commId;
  if (state.activeCommunityId && state.view === 'map') {
    const firstD = comm.districtIds.map((id) => DISTRICT_BY_ID[id]).find(Boolean);
    if (firstD) {
      state.stratum = firstD.stratum;
      appHooks.resetMapTransform();
    }
  }
  rerenderSpotlightViews();
}

export function clearFactionSpotlight(): void {
  state.activeFactionId = null;
  state.activeCommunityId = null;
  rerenderSpotlightViews();
}

/* --------------------------------------------------------------------------
 * 3. Codex entry points
 * ------------------------------------------------------------------------ */

export function openCodexView(mode: CodexMode = 'factions', sub: CodexLocationSub | null = null): void {
  state.codexMode = mode;
  if (sub) state.codexLocationSub = sub;
  state.codexFilter = 'all';
  if (mode !== 'factions') state.selectedFactionId = null;
  renderCodex();
  switchDrawerTab('codex');
  ensureDrawerOpenOnMobile();
}

export function openFactionDossier(factionId: string, toggleSpotlight = false): void {
  if (!FACTION_BY_ID[factionId]) return;
  state.codexMode = 'factions';
  state.selectedFactionId = factionId;
  if (toggleSpotlight) {
    state.activeCommunityId = null;
    state.activeFactionId = factionId;
    renderFactionSpotlightBanner();
    appHooks.renderMetroMap();
    appHooks.renderPlateauMap();
  }
  renderCodex();
  switchDrawerTab('codex');
  ensureDrawerOpenOnMobile();
}

/** "← All Factions" from an open faction dossier. */
export function closeFactionDossier(): void {
  state.selectedFactionId = null;
  renderCodex();
}

export function setCodexMode(mode: CodexMode): void {
  state.codexMode = mode;
  state.codexFilter = 'all';
  state.selectedFactionId = null;
  renderCodex();
}

export function setCodexLocationSub(sub: CodexLocationSub): void {
  state.codexLocationSub = sub;
  state.codexFilter = 'all';
  renderCodex();
}

export function setCodexPurse(purse: CodexPurse): void {
  state.codexPurse = purse;
  renderCodex();
}

export function setCodexFilter(flt: string): void {
  state.codexFilter = flt;
  renderCodex();
}

export function cycleDistrictRumors(): void {
  state.rumorOffset = (state.rumorOffset || 0) + 1;
  renderDistrictDetail();
}

/* --------------------------------------------------------------------------
 * 4. District Dossier
 * ------------------------------------------------------------------------ */

const STRATUM_LABELS: Record<Stratum, string> = {
  skyway: 'Skyway (Cloud Islands)',
  upper: 'Upper City',
  middle: 'Middle City',
  lower: 'Lower City',
  cogs: 'Subterranean Cogs & Depths',
};

const CIVIC_TONE_CLASS: Record<string, string> = {
  sky: 'tone-info',
  emerald: 'tone-ok',
  purple: 'tone-accent',
  amber: 'tone-warn',
};

function shortWardLabel(d: District): string {
  const plateau = d.ward.endsWith(' Plateau') && d.region.endsWith(' Plateau');
  const landing = d.ward.endsWith(' Landing') && d.region.endsWith(' Landing');
  return plateau || landing ? d.ward.slice(0, -8) : d.ward;
}

function renderScotCitePill(d: District): string {
  const cit = d.scotRef;
  return cit
    ? `<span class="loc-scot-pill" data-scot-ref="${esc(cit.shortLabel)}" title="${esc(cit.label)}">${esc(cit.shortLabel)}</span>`
    : '';
}

function renderDistrictGazetteerBlock(d: District): string {
  const towers = d.namedTowers ?? [];
  const buildings = d.buildings ?? [];
  const locItems = getDistrictCanonicalLocations(d.id);
  const hasScot = Boolean(d.firstImpression || towers.length || buildings.length || locItems.length || d.loreNotes);

  if (!hasScot) {
    return `
      <div class="space-y-1.5">
        <h3 class="atlas-eyebrow ink-accent">District Overview</h3>
        <p class="atlas-card text-xs ink-secondary leading-relaxed p-3">${esc(d.desc)}</p>
      </div>
      <div class="space-y-1.5">
        <h3 class="atlas-eyebrow ink-accent">Notable Landmarks &amp; Sites</h3>
        <div class="flex flex-wrap gap-1.5">
          ${(d.landmarks ?? []).map((l) => `<span class="atlas-well px-2.5 py-1 text-[11px] ink-secondary">&#9670; ${esc(l)}</span>`).join('')}
        </div>
      </div>`;
  }

  return `
    ${
      d.firstImpression
        ? `
      <div class="atlas-quote space-y-1">
        <div class="flex items-center justify-between gap-2">
          <span class="atlas-eyebrow ink-accent">Street-Level Atmosphere</span>
          <span class="atlas-mono text-[10px] ink-muted">${esc(d.ward)}</span>
        </div>
        <p class="atlas-title italic text-[13.5px] ink-primary leading-relaxed">&ldquo;${esc(d.firstImpression)}&rdquo;</p>
      </div>`
        : ''
    }
    ${
      towers.length
        ? `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <h3 class="atlas-eyebrow ink-accent">Named Towers &amp; Shafts</h3>
          ${renderScotCitePill(d)}
        </div>
        <div class="flex flex-wrap gap-1.5">${towers.map((t) => renderTowerPill(d.id, t)).join('')}</div>
      </div>`
        : ''
    }
    ${
      buildings.length
        ? `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <h3 class="atlas-eyebrow ink-accent">Notable Buildings &amp; Services</h3>
          <span class="text-[10px] ink-muted">Click to inspect</span>
        </div>
        <div class="atlas-well flex flex-wrap gap-1.5 p-2.5">${buildings.map((b) => renderBuildingChip(d.id, b)).join('')}</div>
      </div>`
        : ''
    }
    ${
      locItems.length
        ? `
      <div class="space-y-2">
        <div class="flex items-center justify-between gap-2">
          <h3 class="atlas-eyebrow ink-accent">Notable Locations, Venues &amp; Locals</h3>
          ${renderScotCitePill(d)}
        </div>
        <div class="space-y-2">${locItems.map((l) => renderLocationItemCard(l, { showDistrict: false })).join('')}</div>
      </div>`
        : ''
    }
    ${
      d.loreNotes
        ? `
      <div class="atlas-callout p-3 space-y-1">
        <div class="atlas-eyebrow ink-accent">District History &amp; Local Ways</div>
        <p class="text-[11px] ink-secondary leading-relaxed">${esc(d.loreNotes)}</p>
      </div>`
        : ''
    }`;
}

function renderWardProfile(d: District): string {
  const ws = WARD_STATS[d.ward];
  if (!ws) return '';
  return `
    <details class="atlas-card overflow-hidden">
      <summary class="px-3.5 py-2.5 cursor-pointer flex items-center justify-between hover:bg-[var(--bg-subtle)] transition-colors">
        <span class="atlas-eyebrow ink-accent">Ward Profile: ${esc(d.ward)}</span>
        <span class="atlas-mono text-[10px] ink-muted">Pop ${esc(ws.population)}</span>
      </summary>
      <div class="px-3.5 pb-3 pt-2 space-y-2 text-[11px] ink-secondary hairline-t">
        <div><strong class="ink-primary">Social Class:</strong> ${esc(ws.social)}</div>
        <div><strong class="ink-primary">Character:</strong> ${esc(ws.character)}</div>
        <div><strong class="ink-accent">Businesses:</strong> ${esc(ws.businesses)}</div>
        <div>
          <strong class="atlas-eyebrow ink-info block mb-1">Key Personalities</strong>
          <ul class="space-y-1 list-disc list-inside text-[10.5px]">${ws.personalities.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        </div>
      </div>
    </details>`;
}

function renderStreetWord(d: District): string {
  const allRumors = getDistrictStreetWord(d);
  if (!allRumors.length) return '';
  const off = (state.rumorOffset || 0) % allRumors.length;
  const shown = Array.from({ length: Math.min(3, allRumors.length) }, (_, i) => allRumors[(off + i) % allRumors.length]);
  return `
    <div class="atlas-callout callout-info p-3 space-y-2">
      <div class="flex items-center justify-between gap-2">
        <span class="atlas-eyebrow ink-info">Word on the Street</span>
        ${
          allRumors.length > 3
            ? `<button type="button" onclick="cycleDistrictRumors()" class="text-[10.5px] ink-info hover:underline font-semibold">More Rumors &rarr;</button>`
            : `<span class="text-[10px] ink-muted">Street Talk &amp; Gossip</span>`
        }
      </div>
      <div class="space-y-1.5">
        ${shown
          .map(
            (r) => `
          <div class="atlas-well p-2 text-[11px] ink-secondary leading-snug">
            <div class="flex items-center justify-between gap-2 text-[10px] mb-0.5">
              <span class="atlas-eyebrow ink-info">${esc(r.source)}</span>
              ${r.page ? `<span class="atlas-mono text-[9.5px] ink-muted">${esc(r.page)}</span>` : ''}
            </div>
            <p class="italic ink-primary">&ldquo;${esc(r.text)}&rdquo;</p>
          </div>`,
          )
          .join('')}
      </div>
    </div>`;
}

function renderDistrictFactions(d: District): string {
  const facs = getDistrictFactions(d.id);
  if (!facs.length) return '';
  return `
    <div class="space-y-1.5">
      <div class="flex items-center justify-between">
        <h3 class="atlas-eyebrow ink-accent">Active Factions &amp; Powers</h3>
        <span class="text-[10px] ink-muted">Click to inspect &amp; map turf</span>
      </div>
      <div class="flex flex-wrap gap-1.5">
        ${facs
          .map((f) => {
            const isHq = f.hqDistrictId === d.id;
            const active = state.activeFactionId === f.id;
            return `
            <button type="button" onclick="openFactionDossier(${jsArg(f.id)}, true)" class="atlas-chip ${active ? 'is-active' : ''} px-2.5 py-1 text-[10.5px] inline-flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full shrink-0" style="background:${esc(f.color)}"></span>
              <span>${esc(f.name)}</span>
              ${isHq ? '<span class="atlas-mono text-[9px] font-bold px-1 rounded bg-[var(--accent-soft)] ink-accent">HQ</span>' : ''}
            </button>`;
          })
          .join('')}
      </div>
    </div>`;
}

function renderNeighborButtons(list: District[], tone: 'info' | 'warn'): string {
  return list
    .map(
      (n) => `
      <button type="button" onclick="selectDistrict(${jsArg(n.id)}, true)" class="atlas-badge tone-${tone} px-2.5 py-1 text-[11px] rounded-md cursor-pointer hover:opacity-85">${esc(n.name)}</button>`,
    )
    .join('');
}

export function renderDistrictDetail(): void {
  const panel = document.getElementById('panelDetail');
  if (!panel) return;
  const d = DISTRICT_BY_ID[state.selectedId] ?? DISTRICTS[0];
  const regMeta = REGION_META[d.region];
  const extras = getDistrictExtras(d);
  const neighbors = getVerticalNeighbors(d);
  const socialCol = CLASS_COLORS[d.social] || '#78736a';
  const watchCol = WATCH_COLORS[d.watch] || '#78736a';
  const inFolio = isInFolio('districts', d.id);
  const badges = getDistrictCivicBadges(d);
  const npcs = getDistrictNpcs(d.id);
  const isDead = d.region === 'City of the Dead';

  panel.innerHTML = `
    <div class="atlas-card overflow-hidden">
      <div class="h-1 w-full" style="background:${esc(regMeta.color)}"></div>
      <div class="p-4">
        <div class="flex items-start justify-between gap-2">
          <div class="flex items-start gap-2.5">
            <span class="line-bullet w-8 h-8 text-sm mt-0.5" style="background:${esc(regMeta.color)}; color:${esc(regMeta.textCol)}">${esc(regMeta.code)}</span>
            <div>
              <div class="atlas-eyebrow" style="color:${esc(regMeta.color)}">${esc(d.region)} &middot; ${esc(shortWardLabel(d))}</div>
              <h2 class="atlas-title font-bold text-xl ink-primary mt-0.5 leading-tight">${esc(d.name)}</h2>
              <div class="text-xs ink-secondary mt-0.5 font-medium">${esc(d.districtType || d.type)}</div>
            </div>
          </div>
          <span class="px-2 py-0.5 rounded-full atlas-mono text-[10px] font-semibold uppercase shrink-0" style="${tonePillStyle(socialCol)}">${esc(d.social)}</span>
        </div>
        <div class="mt-3 pt-3 hairline-t flex flex-wrap gap-1.5">
          <button type="button" onclick="openRegionDossier(${jsArg(d.region)})" class="atlas-btn-accent px-2.5 py-1 text-[11px]">Region Lore &rarr;</button>
          <button type="button" onclick="focusOnPlateau(${jsArg(d.id)})" title="Highlight district on Plateau Map" class="atlas-btn px-2.5 py-1 text-[11px]">Map</button>
          <button type="button" onclick="toggleFolioItem('districts', ${jsArg(d.id)})" class="${inFolio ? 'atlas-btn-solid' : 'atlas-btn-accent'} px-2.5 py-1 text-[11px]">${inFolio ? 'In Folio' : '+ Folio'}</button>
          <button type="button" onclick="copyDistrictShareLink(${jsArg(d.id)}, this)" title="Copy shareable link to this district" class="atlas-btn px-2 py-1 text-[11px]">Copy Link</button>
        </div>
      </div>
    </div>

    <div class="atlas-card p-3.5 space-y-1.5" style="border-left: 3px solid ${esc(regMeta.color)};">
      <div class="flex items-center justify-between gap-2">
        <h3 class="atlas-eyebrow ink-accent">District Overview</h3>
        ${d.scotRef ? `<span class="atlas-mono text-[10px] ink-muted" title="${esc(d.scotRef.label)}">${esc(d.scotRef.shortLabel)}</span>` : `<span class="atlas-mono text-[10px] ink-muted">${esc(d.ward)}</span>`}
      </div>
      <p class="text-[12px] ink-primary leading-relaxed">${esc(d.blurb || d.desc)}</p>
    </div>

    <div class="grid grid-cols-2 gap-2 text-xs">
      <div class="atlas-card p-2.5">
        <div class="atlas-eyebrow">Elevation Tier</div>
        <div class="font-semibold ink-info mt-0.5">${esc(STRATUM_LABELS[d.stratum])}</div>
      </div>
      <div class="atlas-card p-2.5">
        <div class="atlas-eyebrow">Watch &amp; Safety</div>
        <div class="font-semibold mt-0.5" style="color:${esc(watchCol)}">${esc(d.watch)}</div>
      </div>
      <div class="atlas-card p-2.5">
        <div class="atlas-eyebrow">Ward Population</div>
        <div class="atlas-mono font-semibold ink-primary mt-0.5">${esc(extras.pop)}</div>
        <div class="text-[10px] ink-muted mt-0.5">${esc(extras.subPop)}</div>
      </div>
      <div class="atlas-card p-2.5">
        <div class="atlas-eyebrow">Manifest Zone</div>
        <div class="font-semibold mt-0.5 ${isDead ? 'ink-danger' : 'ink-ok'}">${isDead ? 'Outside Syrania' : 'Syrania Active'}</div>
      </div>
    </div>

    <div class="atlas-card px-3 py-2.5 space-y-1.5">
      <div class="text-[11px] ink-secondary leading-snug">${esc(extras.weather)}</div>
      ${
        badges.length
          ? `<div class="flex flex-wrap gap-1 pt-0.5">${badges
              .map((b) => `<span title="${esc(b.title)}" class="atlas-badge ${CIVIC_TONE_CLASS[b.tone] || 'tone-info'}">${esc(b.label)}</span>`)
              .join('')}</div>`
          : ''
      }
    </div>

    <div class="atlas-callout callout-warn px-3 py-2.5 text-[11px] ink-secondary leading-snug">
      <strong class="atlas-eyebrow ink-warn block mb-0.5">Traveler's Advisory &amp; Law</strong>
      ${esc(extras.advisory)}
    </div>

    ${renderStreetWord(d)}
    ${renderDistrictFactions(d)}
    ${renderDistrictGazetteerBlock(d)}

    ${
      npcs.length
        ? `
      <div class="space-y-1.5">
        <div class="flex items-center justify-between">
          <h3 class="atlas-eyebrow ink-accent">Notable Figures Here (${npcs.length})</h3>
          <button type="button" onclick="openCodexView('npcs')" class="text-[10.5px] ink-info hover:underline font-medium">All Citizens &rarr;</button>
        </div>
        <div class="space-y-1.5">${npcs.map((n) => renderNpcCardHtml(n, false)).join('')}</div>
      </div>`
        : ''
    }

    ${renderWardProfile(d)}

    <div class="space-y-2 pt-2.5 hairline-t">
      <h3 class="atlas-eyebrow ink-accent">Vertical Lift Connections</h3>
      ${
        neighbors.above.length
          ? `<div><div class="atlas-eyebrow ink-info mb-1">&uarr; Ascend</div><div class="flex flex-wrap gap-1.5">${renderNeighborButtons(neighbors.above, 'info')}</div></div>`
          : ''
      }
      ${
        neighbors.below.length
          ? `<div><div class="atlas-eyebrow ink-warn mb-1">&darr; Descend</div><div class="flex flex-wrap gap-1.5">${renderNeighborButtons(neighbors.below, 'warn')}</div></div>`
          : ''
      }
    </div>`;
}

/* --------------------------------------------------------------------------
 * 5. Quarter (Region) Lore
 * ------------------------------------------------------------------------ */

export function renderRegionLore(): void {
  const panel = document.getElementById('panelRegion');
  if (!panel) return;
  const region: RegionName = state.selectedRegion || 'Menthis Plateau';
  const meta = REGION_META[region];
  const lore = REGION_LORE[region];
  if (!meta || !lore) return;
  const regDistricts = DISTRICTS.filter((d) => d.region === region);
  const inFolio = isInFolio('regions', region);

  const selectorHtml = (Object.keys(REGION_META) as RegionName[])
    .map((rName) => {
      const rMeta = REGION_META[rName];
      const active = rName === region;
      return `
        <button type="button" onclick="openRegionDossier(${jsArg(rName)})" title="${esc(rName)}" aria-label="${esc(rName)}" aria-pressed="${active}" class="p-1 rounded-lg border transition-all flex items-center gap-1 ${
          active ? 'bg-[var(--bg-surface)] border-[var(--ink-primary)] shadow-sm scale-105' : 'bg-transparent border-transparent opacity-65 hover:opacity-100'
        }">
          <span class="line-bullet w-6 h-6 text-[11px]" style="background:${esc(rMeta.color)}; color:${esc(rMeta.textCol)}">${esc(rMeta.code)}</span>
        </button>`;
    })
    .join('');

  panel.innerHTML = `
    <div class="space-y-1.5">
      <div class="atlas-eyebrow">Select Sharn Quarter</div>
      <div class="atlas-well p-1.5 flex flex-wrap gap-1">${selectorHtml}</div>
    </div>

    <div class="atlas-card overflow-hidden">
      <div class="h-1 w-full" style="background:${esc(meta.color)}"></div>
      <div class="p-4">
        <div class="flex items-start justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <span class="line-bullet w-9 h-9 text-base" style="background:${esc(meta.color)}; color:${esc(meta.textCol)}">${esc(meta.code)}</span>
            <div>
              <div class="atlas-eyebrow" style="color:${esc(meta.color)}">${esc(lore.lineName)} &middot; ${regDistricts.length} Districts</div>
              <h2 class="atlas-title font-bold text-xl ink-primary leading-tight">${esc(region)}</h2>
            </div>
          </div>
          <button type="button" onclick="toggleFolioItem('regions', ${jsArg(region)})" class="px-2.5 py-1 text-[10.5px] shrink-0 ${
            inFolio ? 'atlas-btn-solid' : 'atlas-btn-accent'
          }">${inFolio ? 'Saved' : '+ Folio'}</button>
        </div>
        <p class="atlas-title italic text-[13px] ink-secondary mt-2.5 leading-snug">&ldquo;${esc(lore.tagline)}&rdquo;</p>
        <div class="mt-2.5 space-y-1 text-[11px] ink-secondary hairline-t pt-2.5">
          <div><span class="ink-muted">Population:</span> <strong class="atlas-mono ink-primary">${esc(lore.population)}</strong></div>
          <div><span class="ink-muted">Elevation:</span> <strong class="ink-info">${esc(lore.elevation)}</strong></div>
        </div>
      </div>
    </div>

    <div class="space-y-1.5">
      <h3 class="atlas-eyebrow ink-accent">Architecture &amp; Geography</h3>
      <p class="atlas-card text-xs ink-secondary leading-relaxed p-3">${esc(lore.architecture)}</p>
    </div>

    <div class="space-y-1.5">
      <h3 class="atlas-eyebrow ink-accent">Vertical Stratification</h3>
      <div class="space-y-1.5">
        ${lore.stratification
          .map(
            (s) => `
          <div class="atlas-card p-2.5">
            <div class="atlas-eyebrow ink-info">${esc(s.tier)}</div>
            <div class="ink-secondary mt-0.5 leading-relaxed text-[11px]">${esc(s.detail)}</div>
          </div>`,
          )
          .join('')}
      </div>
    </div>

    <div class="space-y-1.5">
      <h3 class="atlas-eyebrow ink-accent">Politics &amp; Active Powers</h3>
      <p class="atlas-card text-xs ink-secondary leading-relaxed p-3">${esc(lore.politics)}</p>
      <div class="flex flex-wrap gap-1.5 pt-1">
        ${lore.factions
          .map((label) => {
            const fac = findFactionByText(label);
            return fac
              ? `<button type="button" onclick="openFactionDossier(${jsArg(fac.id)}, true)" class="atlas-chip px-2 py-0.5 text-[10.5px] inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full" style="background:${esc(fac.color)}"></span><span>${esc(label)}</span></button>`
              : `<span class="atlas-badge text-[10.5px]">${esc(label)}</span>`;
          })
          .join('')}
      </div>
    </div>

    <div class="space-y-1.5">
      <h3 class="atlas-eyebrow ink-accent">Sights, Sounds &amp; Vibe</h3>
      <p class="atlas-quote atlas-title text-[13px] ink-primary italic leading-relaxed">${esc(lore.atmosphere)}</p>
    </div>

    <div class="space-y-1.5">
      <h3 class="atlas-eyebrow ink-accent">Quarter Lore &amp; Customs</h3>
      <ul class="space-y-1.5">
        ${lore.canonNotes
          .map(
            (h) => `
          <li class="atlas-callout p-2.5 text-[11px] ink-secondary leading-relaxed">
            <span class="ink-accent font-bold mr-1">&middot;</span> ${esc(h)}
          </li>`,
          )
          .join('')}
      </ul>
    </div>

    <div class="space-y-1.5 pt-2.5 hairline-t">
      <h3 class="atlas-eyebrow ink-accent">Districts in ${esc(region)} (${regDistricts.length})</h3>
      <div class="flex flex-wrap gap-1.5">
        ${regDistricts
          .map((d) => `<button type="button" onclick="selectDistrict(${jsArg(d.id)}, true)" class="atlas-btn px-2 py-1 text-[11px]">${esc(d.name)}</button>`)
          .join('')}
      </div>
    </div>`;
}

/* --------------------------------------------------------------------------
 * 6. Directory
 * ------------------------------------------------------------------------ */

export function renderDirectory(): void {
  const panel = document.getElementById('panelDirectory');
  if (!panel) return;

  const grouped = new Map<RegionName, Map<string, District[]>>();
  for (const d of DISTRICTS) {
    if (!matchesSearch(d)) continue;
    let wards = grouped.get(d.region);
    if (!wards) grouped.set(d.region, (wards = new Map()));
    const list = wards.get(d.ward);
    if (list) list.push(d);
    else wards.set(d.ward, [d]);
  }

  if (grouped.size === 0) {
    panel.innerHTML = `<div class="p-4 text-center text-xs ink-muted">No districts, venues, or citizens match &ldquo;${esc(state.searchQuery)}&rdquo;.</div>`;
    return;
  }

  let html = '';
  for (const [region, wards] of grouped) {
    const meta = REGION_META[region];
    const count = [...wards.values()].reduce((a, b) => a + b.length, 0);
    html += `
      <details open class="atlas-card overflow-hidden">
        <summary class="px-3 py-2 cursor-pointer flex items-center justify-between hover:bg-[var(--bg-subtle)] transition-colors select-none">
          <div class="flex items-center gap-2">
            <span class="line-bullet w-5 h-5 text-[10px]" style="background:${esc(meta.color)}; color:${esc(meta.textCol)}">${esc(meta.code)}</span>
            <span class="font-semibold text-xs ink-primary">${esc(region)}</span>
          </div>
          <div class="flex items-center gap-1.5">
            <span role="button" tabindex="0" onclick="event.preventDefault(); openRegionDossier(${jsArg(region)})"
              onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault(); openRegionDossier(${jsArg(region)});}"
              class="text-[10.5px] ink-accent hover:underline px-1 font-medium cursor-pointer">Lore</span>
            <span class="atlas-mono text-[10px] ink-muted atlas-well px-1.5 py-0.5 rounded-full">${count}</span>
          </div>
        </summary>
        <div class="px-2.5 pb-2.5 space-y-2 hairline-t pt-2">
          ${[...wards.entries()]
            .map(
              ([ward, list]) => `
            <div>
              <div class="atlas-eyebrow px-1 mb-1">${esc(ward)}</div>
              <div class="space-y-1">
                ${list
                  .map((d) => {
                    const sel = d.id === state.selectedId;
                    return `
                    <button type="button" onclick="selectDistrict(${jsArg(d.id)}, true)" class="w-full px-2.5 py-1.5 rounded-md text-left text-xs flex items-center justify-between gap-2 transition-colors border ${
                      sel
                        ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] ink-accent font-semibold'
                        : 'bg-transparent hover:bg-[var(--bg-subtle)] ink-secondary border-transparent'
                    }"${sel ? ' aria-current="true"' : ''}>
                      <span class="truncate">${esc(d.name)}</span>
                      <span class="text-[10px] ink-muted shrink-0">${esc(d.type)}</span>
                    </button>`;
                  })
                  .join('')}
              </div>
            </div>`,
            )
            .join('')}
        </div>
      </details>`;
  }
  panel.innerHTML = html;
}

/* --------------------------------------------------------------------------
 * 7. Codex
 * ------------------------------------------------------------------------ */

const FACTION_FILTERS: Array<'all' | FactionCategory> = [
  'all',
  'Government & Law',
  'Dragonmarked Houses',
  'Academies & Guilds',
  'Organized Crime',
  'Shadow & Faith',
];

const NPC_ROLE_FILTERS = [
  'all',
  'Council & Crown',
  'Houses & Guilds',
  'Foreign Envoys & Spies',
  'Law & Faith',
  'Underworld',
  'Merchants & Hosts',
  'Shadow & Threats',
];

const PURSE_PILLS: Array<{ id: CodexPurse; label: string }> = [
  { id: 'all', label: 'All Standing' },
  { id: 'upscale', label: 'Aristocratic / Wealthy' },
  { id: 'mid', label: 'Middle / Working' },
  { id: 'lower', label: 'Poor / Squalid / Cogs' },
];

const isOfficialMission = (status: string): boolean => status === 'Official Embassy' || status === 'Official Consulate';

function filterPill(label: string, value: string, active: boolean, handler: string, size = 'px-2.5 py-1 text-[10px]'): string {
  return `<button type="button" onclick="${handler}(${jsArg(value)})" class="atlas-chip ${active ? 'is-active' : ''} ${size}" aria-pressed="${active}">${esc(label)}</button>`;
}

function segBtn(label: string, active: boolean, onclick: string): string {
  return `<button type="button" onclick="${onclick}" class="atlas-seg-btn justify-center text-[10.5px] px-1.5 ${active ? 'is-active' : ''}" aria-pressed="${active}">${label}</button>`;
}

function webLinkTitle(aId: string, bId: string, type: PowerWebRelation): string {
  const lk = getWebLinkMeta(aId, bId, type);
  return lk ? `${lk.tag} (${lk.ref}): ${lk.note}` : '';
}

function renderFactionDossier(f: Faction, topBar: string): string {
  const hq = DISTRICT_BY_ID[f.hqDistrictId];
  const isSpot = state.activeFactionId === f.id;
  const members = getFactionNpcs(f.id);
  const allies = (f.allies ?? []).map((id) => FACTION_BY_ID[id]).filter((x): x is Faction => Boolean(x));
  const rivals = (f.rivals ?? []).map((id) => FACTION_BY_ID[id]).filter((x): x is Faction => Boolean(x));
  const inFolio = isInFolio('factions', f.id);
  const bondChip = (o: Faction, type: PowerWebRelation) =>
    `<button type="button" onclick="openFactionDossier(${jsArg(o.id)}, false)" title="${esc(webLinkTitle(f.id, o.id, type))}" class="atlas-chip px-2 py-0.5 text-[10px] inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full" style="background:${esc(o.color)}"></span>${esc(o.name)}</button>`;

  return `
    ${topBar}
    <div class="space-y-3 pt-1">
      <div class="flex items-center justify-between gap-2">
        <button type="button" onclick="closeFactionDossier()" class="atlas-btn px-2.5 py-1 text-[11px]">&larr; All Factions</button>
        <span class="atlas-mono text-[10px] ink-muted">${esc(f.category)}</span>
      </div>

      <div class="atlas-card overflow-hidden">
        <div class="h-1 w-full" style="background:${esc(f.color)}"></div>
        <div class="p-3.5 space-y-2.5">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="atlas-eyebrow" style="color:${esc(f.color)}">${esc(f.category)}</div>
              <h2 class="atlas-title font-bold text-lg ink-primary mt-0.5 leading-tight">${esc(f.name)}</h2>
              ${f.page ? `<div class="atlas-mono text-[10px] ink-muted mt-0.5">${esc(f.page)}</div>` : ''}
            </div>
            <div class="flex flex-col items-end gap-1 shrink-0">
              <button type="button" onclick="setFactionSpotlight(${jsArg(f.id)}, true)" class="px-2.5 py-1 text-[10.5px] ${isSpot ? 'atlas-btn-solid' : 'atlas-btn-accent'}">${isSpot ? 'Turf Mapped (Clear)' : 'Highlight Turf'}</button>
              <div class="flex items-center gap-1">
                <button type="button" onclick="openPowerWebForFaction(${jsArg(f.id)})" class="atlas-btn px-2 py-0.5 text-[10px] ink-info">Power Web</button>
                <button type="button" onclick="toggleFolioItem('factions', ${jsArg(f.id)})" class="px-2 py-0.5 text-[10px] ${inFolio ? 'atlas-btn-solid' : 'atlas-btn-accent'}">${inFolio ? 'In Folio' : '+ Folio'}</button>
              </div>
            </div>
          </div>
          <p class="text-[11.5px] ink-secondary leading-relaxed">${esc(f.summary)}</p>
        </div>
      </div>

      <div class="atlas-card p-3 space-y-1">
        <h3 class="atlas-eyebrow ink-accent">Operations &amp; Canon Intrigue</h3>
        <p class="text-[11px] ink-secondary leading-relaxed">${esc(f.operations)}</p>
      </div>

      <div class="space-y-1.5">
        <h3 class="atlas-eyebrow ink-accent">Headquarters &amp; Turf (${f.territoryIds.length})</h3>
        <div class="flex flex-wrap gap-1.5">
          ${hq ? `<button type="button" onclick="selectDistrict(${jsArg(hq.id)}, true)" class="atlas-btn-accent px-2 py-1 text-[11px]">HQ: ${esc(hq.name)}</button>` : ''}
          ${f.territoryIds
            .filter((id) => id !== f.hqDistrictId)
            .map((id) => DISTRICT_BY_ID[id])
            .filter(Boolean)
            .map((td) => `<button type="button" onclick="selectDistrict(${jsArg(td.id)}, true)" class="atlas-btn px-2 py-1 text-[11px]">${esc(td.name)}</button>`)
            .join('')}
        </div>
      </div>

      ${
        allies.length || rivals.length
          ? `
        <div class="grid grid-cols-1 gap-2">
          ${
            allies.length
              ? `<div class="atlas-callout callout-ok p-2.5 space-y-1.5"><div class="atlas-eyebrow ink-ok">Allies &amp; Partners</div><div class="flex flex-wrap gap-1">${allies.map((a) => bondChip(a, 'ally')).join('')}</div></div>`
              : ''
          }
          ${
            rivals.length
              ? `<div class="atlas-callout callout-danger p-2.5 space-y-1.5"><div class="atlas-eyebrow ink-danger">Rivals &amp; Enemies</div><div class="flex flex-wrap gap-1">${rivals.map((r) => bondChip(r, 'rival')).join('')}</div></div>`
              : ''
          }
        </div>`
          : ''
      }

      ${
        members.length
          ? `<div class="space-y-1.5"><h3 class="atlas-eyebrow ink-accent">Key Leaders &amp; Operatives (${members.length})</h3><div class="space-y-1.5">${members.map((n) => renderNpcCardHtml(n, true)).join('')}</div></div>`
          : ''
      }
    </div>`;
}

export function renderCodex(): void {
  const panel = document.getElementById('panelCodex');
  if (!panel) return;
  const q = (state.searchQuery || '').toLowerCase();

  const matchedFactions = FACTIONS.filter((f) => {
    if (!q) return true;
    const hq = DISTRICT_BY_ID[f.hqDistrictId];
    const members = getFactionNpcs(f.id)
      .map((n) => `${n.name} ${n.title}`)
      .join(' ');
    return `${f.name} ${f.category} ${f.summary} ${f.operations} ${hq ? hq.name : ''} ${members}`.toLowerCase().includes(q);
  });

  const matchedNpcs = NPCS.filter((n) => {
    if (!q) return true;
    const d = DISTRICT_BY_ID[n.districtId];
    const fNames = (n.factionIds ?? []).map((id) => FACTION_BY_ID[id]?.name ?? '').join(' ');
    return `${n.name} ${n.title} ${n.statline} ${n.role} ${n.location} ${n.summary} ${n.canonNote ?? ''} ${d ? `${d.name} ${d.region}` : ''} ${fNames}`
      .toLowerCase()
      .includes(q);
  });

  const matchedLocs = LOCATION_INDEX.filter((l) => {
    if (!q) return true;
    return `${l.name} ${l.role} ${l.category} ${l.detail} ${l.districtName} ${l.region} ${l.ward}`.toLowerCase().includes(q);
  });

  const mode = state.codexMode;
  const topBar = `
    <div class="sticky top-0 z-10 pb-2.5 pt-0.5 space-y-2 hairline-b" style="background: var(--bg-chrome);">
      <div class="atlas-seg w-full grid grid-cols-4" role="group" aria-label="Codex sections">
        ${segBtn(`Factions (${matchedFactions.length})`, mode === 'factions', "setCodexMode('factions')")}
        ${segBtn(`Citizens (${matchedNpcs.length})`, mode === 'npcs', "setCodexMode('npcs')")}
        ${segBtn('Embassies', mode === 'embassies', "setCodexMode('embassies')")}
        ${segBtn('Guide', mode === 'locations', "setCodexMode('locations')")}
      </div>
    </div>`;

  /* ----- Foreign embassies & diplomatic missions (SCoT pp. 115–123) ----- */
  if (mode === 'embassies') {
    const matchedPowers = FOREIGN_POWERS.filter((fp) => {
      if (!q) return true;
      const envoyNames = (fp.envoyIds ?? []).map((id) => NPC_BY_ID[id]?.name ?? '').join(' ');
      return `${fp.name} ${fp.status} ${fp.mandate} ${fp.reality} ${envoyNames}`.toLowerCase().includes(q);
    });
    const officialCount = FOREIGN_POWERS.filter((fp) => isOfficialMission(fp.status)).length;
    const otherCount = FOREIGN_POWERS.length - officialCount;
    panel.innerHTML = `
      ${topBar}
      <div class="flex items-center justify-between gap-2 pt-1">
        <span class="text-[10.5px] ink-muted">${officialCount} Official Missions &amp; ${otherCount} Envoys &amp; Enclave Powers</span>
        <button type="button" onclick="openGazetteerVolume('embassies-shadows')" class="text-[10.5px] ink-accent hover:underline font-semibold">Read Vol. III &rarr;</button>
      </div>
      <div class="space-y-2">
        ${
          matchedPowers
            .map((fp) => {
              const mainDist = DISTRICT_BY_ID[fp.districtId];
              const encDist = DISTRICT_BY_ID[fp.enclaveDistrictId];
              const envoys = (fp.envoyIds ?? []).map((id) => NPC_BY_ID[id]).filter((n): n is Npc => Boolean(n));
              const official = isOfficialMission(fp.status);
              return `
              <div class="atlas-card overflow-hidden">
                <div class="h-1 w-full" style="background:${esc(fp.color)}"></div>
                <div class="p-3 space-y-2">
                  <div class="flex items-start justify-between gap-2">
                    <div>
                      <h4 class="atlas-title font-bold text-sm ink-primary leading-tight">${esc(fp.name)}</h4>
                      <div class="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10px]">
                        <span class="atlas-badge ${official ? 'tone-ok' : 'tone-warn'} text-[9.5px]">${esc(fp.status)}</span>
                        ${mainDist ? `<button type="button" onclick="selectDistrict(${jsArg(mainDist.id)}, true)" class="ink-accent hover:underline font-semibold">${esc(mainDist.name)}</button>` : ''}
                        ${
                          encDist && encDist.id !== mainDist?.id
                            ? `<span class="ink-muted">&middot; Enclave: <button type="button" onclick="selectDistrict(${jsArg(encDist.id)}, true)" class="ink-info hover:underline">${esc(encDist.name)}</button></span>`
                            : ''
                        }
                      </div>
                    </div>
                    <span class="atlas-mono text-[9.5px] ink-muted shrink-0">${esc(fp.page)}</span>
                  </div>
                  <p class="text-[11px] ink-secondary leading-relaxed"><strong class="ink-primary">Mandate:</strong> ${esc(fp.mandate)}</p>
                  ${
                    fp.reality
                      ? `
                    <div class="atlas-callout callout-danger p-2 text-[10.5px] ink-secondary leading-relaxed">
                      <strong class="atlas-eyebrow ink-danger block mb-0.5">Behind the Embassy &middot; Canonical Reality</strong>
                      ${esc(fp.reality)}
                    </div>`
                      : ''
                  }
                  ${
                    envoys.length
                      ? `<div class="flex flex-wrap gap-1 pt-0.5">${envoys
                          .map((n) => `<button type="button" onclick="jumpSearchItem('npc', ${jsArg(n.id)})" class="atlas-chip px-2 py-0.5 text-[10px] font-medium">${esc(n.name)}</button>`)
                          .join('')}</div>`
                      : ''
                  }
                </div>
              </div>`;
            })
            .join('') || emptyState('No embassies match your search.')
        }
      </div>`;
    return;
  }

  /* ----- Factions ----- */
  if (mode === 'factions') {
    const selectedFac = state.selectedFactionId ? FACTION_BY_ID[state.selectedFactionId] : undefined;
    if (selectedFac) {
      panel.innerHTML = renderFactionDossier(selectedFac, topBar);
      return;
    }
    const filteredFacs = matchedFactions.filter((f) => state.codexFilter === 'all' || f.category === state.codexFilter);
    const pillsHtml = FACTION_FILTERS.map((c) => filterPill(c === 'all' ? 'All' : c, c, state.codexFilter === c, 'setCodexFilter')).join('');
    const cardsHtml = filteredFacs
      .map((f) => {
        const hq = DISTRICT_BY_ID[f.hqDistrictId];
        const isSpot = state.activeFactionId === f.id;
        const memberCount = getFactionNpcs(f.id).length;
        return `
        <div class="atlas-card atlas-card-interactive p-3 space-y-1.5" style="${isSpot ? 'border-color: var(--accent);' : ''}">
          <div class="flex items-start justify-between gap-2">
            <button type="button" onclick="openFactionDossier(${jsArg(f.id)}, false)" class="text-left min-w-0 flex-1 group">
              <div class="flex items-center gap-1.5">
                <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${esc(f.color)}"></span>
                <span class="font-semibold text-xs ink-primary group-hover:ink-accent truncate">${esc(f.name)}</span>
              </div>
              <div class="text-[10px] ink-muted mt-0.5">${esc(f.category)} &middot; HQ: ${esc(hq ? hq.name : f.hqDistrictId)}</div>
            </button>
            <button type="button" onclick="setFactionSpotlight(${jsArg(f.id)}, false)" title="Toggle Faction Turf on Map" class="px-2 py-0.5 text-[10px] shrink-0 ${isSpot ? 'atlas-btn-solid' : 'atlas-btn'}">${isSpot ? 'Mapped' : 'Map'}</button>
          </div>
          <p class="text-[11px] ink-secondary leading-snug line-clamp-2">${esc(f.summary)}</p>
          <div class="flex items-center justify-between text-[10px] ink-muted pt-0.5">
            <span class="atlas-mono">${f.territoryIds.length} districts &middot; ${memberCount} citizens</span>
            <button type="button" onclick="openFactionDossier(${jsArg(f.id)}, false)" class="ink-accent hover:underline font-semibold">Inspect &rarr;</button>
          </div>
        </div>`;
      })
      .join('');

    panel.innerHTML = `
      ${topBar}
      <div class="flex items-center justify-between gap-2 pt-1">
        <span class="text-[10.5px] ink-muted">${FACTIONS.length} Civic, Guild, Faith &amp; Shadow Powers</span>
        <button type="button" onclick="switchView('web')" class="text-[10.5px] ink-info hover:underline font-semibold">Open Power Web &rarr;</button>
      </div>
      <div class="flex flex-wrap gap-1">${pillsHtml}</div>
      <div class="space-y-2">${cardsHtml || emptyState('No factions match your filter.')}</div>`;
    return;
  }

  /* ----- Citizens ----- */
  if (mode === 'npcs') {
    const filteredNpcs = matchedNpcs.filter((n) => state.codexFilter === 'all' || n.role === state.codexFilter);
    const pillsHtml = NPC_ROLE_FILTERS.map((r) => filterPill(r === 'all' ? 'All' : r, r, state.codexFilter === r, 'setCodexFilter')).join('');
    panel.innerHTML = `
      ${topBar}
      <div class="flex flex-wrap gap-1 pt-1">${pillsHtml}</div>
      <div class="space-y-1.5">${filteredNpcs.map((n) => renderNpcCardHtml(n, true)).join('') || emptyState('No citizens match your filter.')}</div>`;
    return;
  }

  /* ----- Visitor's Guide: needs & prices / communities / all 210 venues ----- */
  const sub = state.codexLocationSub;
  const subBtn = (label: string, value: CodexLocationSub) =>
    `<button type="button" onclick="setCodexLocationSub(${jsArg(value)})" class="atlas-seg-btn justify-center text-[10.5px] ${sub === value ? 'is-active' : ''}" aria-pressed="${sub === value}">${label}</button>`;
  const locSubBar = `
    <div class="atlas-seg w-full grid grid-cols-3" role="group" aria-label="Visitor's Guide sections">
      ${subBtn(`Needs (${VISITOR_NEEDS.length})`, 'needs')}
      ${subBtn(`Enclaves (${CULTURAL_COMMUNITIES.length})`, 'communities')}
      ${subBtn(`Venues (${matchedLocs.length})`, 'venues')}
    </div>`;

  if (sub === 'needs') {
    const matchedNeeds = VISITOR_NEEDS.filter((n) => {
      if (!q) return true;
      const distNames = n.districtIds.map((id) => DISTRICT_BY_ID[id]?.name ?? '').join(' ');
      const pricesTxt = n.prices.map((p) => `${p[0]} ${p[1]}`).join(' ');
      return `${n.title} ${n.tag} ${n.summary} ${pricesTxt} ${distNames}`.toLowerCase().includes(q);
    });
    panel.innerHTML = `
      ${topBar}
      ${locSubBar}
      <div class="text-[10.5px] ink-muted px-0.5">What brings you to Sharn? Everyday city services, civic permits &amp; typical prices.</div>
      <div class="space-y-2.5">${matchedNeeds.map(renderVisitorNeedCard).join('') || emptyState('No services match your search.')}</div>`;
    return;
  }

  if (sub === 'communities') {
    const matchedComms = CULTURAL_COMMUNITIES.filter((c) => {
      if (!q) return true;
      const distNames = c.districtIds.map((id) => DISTRICT_BY_ID[id]?.name ?? '').join(' ');
      return `${c.name} ${c.summary} ${c.pop} ${distNames}`.toLowerCase().includes(q);
    });
    panel.innerHTML = `
      ${topBar}
      ${locSubBar}
      <div class="text-[10.5px] ink-muted px-0.5">Ancestral enclaves, immigrant quarters &amp; shared neighborhoods across the spires.</div>
      <div class="space-y-2">
        ${
          matchedComms
            .map((c) => {
              const isSpot = state.activeCommunityId === c.id;
              return `
              <div class="atlas-card p-3 space-y-2" style="${isSpot ? 'border-color: var(--ok-ink);' : ''}">
                <div class="flex items-start justify-between gap-2">
                  <div>
                    <div class="flex items-center gap-1.5">
                      <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${esc(c.color)}"></span>
                      <h4 class="atlas-title font-bold text-sm ink-primary">${esc(c.name)}</h4>
                    </div>
                    <div class="atlas-mono text-[10px] ink-muted mt-0.5">${esc(c.pop)}${c.page ? ` &middot; ${esc(c.page)}` : ''}</div>
                  </div>
                  <button type="button" onclick="setCommunitySpotlight(${jsArg(c.id)})" class="px-2 py-1 text-[10px] shrink-0 ${isSpot ? 'atlas-btn-solid' : 'atlas-btn'}">${isSpot ? 'Mapped' : 'Map Enclaves'}</button>
                </div>
                <p class="text-[11px] ink-secondary leading-relaxed">${esc(c.summary)}</p>
                <div class="flex flex-wrap gap-1 pt-0.5">
                  ${c.districtIds
                    .map((id) => DISTRICT_BY_ID[id])
                    .filter(Boolean)
                    .map((d) => `<button type="button" onclick="selectDistrict(${jsArg(d.id)}, true)" class="atlas-chip px-2 py-0.5 text-[10px] font-medium">${esc(d.name)}</button>`)
                    .join('')}
                </div>
              </div>`;
            })
            .join('') || emptyState('No communities match your search.')
        }
      </div>`;
    return;
  }

  const filteredLocs = matchedLocs.filter((l) => {
    if (state.codexFilter !== 'all' && l.category !== state.codexFilter) return false;
    if (state.codexPurse === 'all') return true;
    const d = DISTRICT_BY_ID[l.districtId];
    return Boolean(d) && getDistrictPurseBand(d.social) === state.codexPurse;
  });
  const sortedLocs = [...filteredLocs.filter((l) => l.tier === 'major'), ...filteredLocs.filter((l) => l.tier !== 'major')];
  const pillsHtml = ['all', ...LOCATION_CATEGORIES]
    .map((c) => filterPill(c === 'all' ? 'All' : c, c, state.codexFilter === c, 'setCodexFilter'))
    .join('');
  const pursePills = PURSE_PILLS.map((p) => filterPill(p.label, p.id, state.codexPurse === p.id, 'setCodexPurse', 'px-2 py-0.5 text-[9.5px]')).join('');

  panel.innerHTML = `
    ${topBar}
    ${locSubBar}
    <div class="flex flex-wrap gap-1 pt-0.5">${pillsHtml}</div>
    <div class="flex flex-wrap gap-1">${pursePills}</div>
    <div class="space-y-2">
      ${sortedLocs.map((l) => renderLocationItemCard(l.loc, { showDistrict: true })).join('') || emptyState('No locations match your filters.')}
    </div>`;
}

/* --------------------------------------------------------------------------
 * 8. Navigation controllers
 * ------------------------------------------------------------------------ */

/** Re-render the district-dependent views and panels. */
function renderSelectionViews(): void {
  appHooks.renderMetroMap();
  appHooks.renderPlateauMap();
  appHooks.renderElevationView();
  renderDistrictDetail();
  renderRegionLore();
  renderDirectory();
}

export function selectDistrict(id: string, jumpStratum = false): void {
  hideTooltip();
  const d = DISTRICT_BY_ID[id];
  if (!d) return;
  state.selectedId = id;
  state.selectedRegion = d.region;
  state.rumorOffset = 0;
  if (jumpStratum && state.stratum !== d.stratum) state.stratum = d.stratum;
  renderSelectionViews();
  switchDrawerTab('detail');
  ensureDrawerOpenOnMobile();
}

export function focusOnPlateau(id: string): void {
  const d = DISTRICT_BY_ID[id];
  if (!d) return;
  state.stratum = d.stratum;
  switchView('map');
  appHooks.resetMapTransform();
  appHooks.renderPlateauMap();
}

export function openRegionDossier(region: RegionName): void {
  if (!REGION_LORE[region]) return;
  state.selectedRegion = region;
  renderRegionLore();
  switchDrawerTab('region');
  ensureDrawerOpenOnMobile();
}

const VIEW_SECTIONS: Record<AtlasView, { section: string; button: string }> = {
  metro: { section: 'viewMetro', button: 'btnViewMetro' },
  map: { section: 'viewMap', button: 'btnViewMap' },
  elevation: { section: 'viewElevation', button: 'btnViewElevation' },
  web: { section: 'viewWeb', button: 'btnViewWeb' },
};

export function switchView(view: AtlasView): void {
  if (!VIEW_SECTIONS[view]) return;
  state.view = view;
  for (const [v, ids] of Object.entries(VIEW_SECTIONS) as Array<[AtlasView, { section: string; button: string }]>) {
    document.getElementById(ids.section)?.classList.toggle('hidden', v !== view);
    const btn = document.getElementById(ids.button);
    if (btn) {
      btn.className = `atlas-seg-btn${v === view ? ' is-active' : ''}`;
      btn.setAttribute('aria-pressed', String(v === view));
    }
  }
  if (view === 'metro') {
    appHooks.renderMetroLineBar();
    appHooks.renderMetroMap();
  }
  if (view === 'map') appHooks.renderPlateauMap();
  if (view === 'elevation') appHooks.renderElevationView();
  if (view === 'web') appHooks.renderPowerWeb();
  hideTooltip();
}

const DRAWER_TABS: DrawerTab[] = ['detail', 'region', 'codex', 'directory', 'numbers'];

export function switchDrawerTab(tab: DrawerTab): void {
  if (!DRAWER_TABS.includes(tab)) return;
  state.drawerTab = tab;
  for (const t of DRAWER_TABS) {
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    document.getElementById(`panel${cap}`)?.classList.toggle('hidden', t !== tab);
    const btn = document.getElementById(`tab${cap}`);
    if (btn) {
      btn.className = `atlas-drawer-tab${t === tab ? ' is-active' : ''}`;
      btn.setAttribute('aria-selected', String(t === tab));
    }
  }
}

export function toggleDrawer(force?: boolean): void {
  state.drawerOpen = typeof force === 'boolean' ? force : !state.drawerOpen;
  document.getElementById('drawerBackdrop')?.classList.toggle('hidden', !state.drawerOpen);
  document.getElementById('sideDrawer')?.classList.toggle('translate-x-full', !state.drawerOpen);
}

export function changeLens(lens: MapLens): void {
  if (lens !== 'region' && lens !== 'class' && lens !== 'watch') return;
  state.lens = lens;
  for (const id of ['lensSelect', 'lensSelectMobile']) {
    const sel = document.getElementById(id) as HTMLSelectElement | null;
    if (sel && sel.value !== lens) sel.value = lens;
  }
  appHooks.renderMetroMap();
  appHooks.renderPlateauMap();
}

/** Re-render every view and drawer panel (initial boot, theme switch). */
export function renderAll(): void {
  appHooks.renderMetroLineBar();
  appHooks.renderMetroMap();
  appHooks.renderPlateauMap();
  appHooks.renderElevationView();
  appHooks.renderPowerWeb();
  renderFactionSpotlightBanner();
  renderHolidayBanner();
  renderDistrictDetail();
  renderRegionLore();
  renderDirectory();
  renderCodex();
}

/* --------------------------------------------------------------------------
 * 9. Search & Quick-Jump
 * ------------------------------------------------------------------------ */

export type SearchJumpKind = 'district' | 'faction' | 'npc' | 'embassy' | 'location' | 'holiday';

export function hideSearchQuickJump(): void {
  document.getElementById('searchResultsPop')?.classList.add('hidden');
}

export function jumpSearchItem(kind: SearchJumpKind, id: string): void {
  hideSearchQuickJump();
  switch (kind) {
    case 'district':
      selectDistrict(id, true);
      break;
    case 'faction':
      if (FACTION_BY_ID[id]) openFactionDossier(id, true);
      break;
    case 'npc': {
      const n = NPC_BY_ID[id];
      if (n) revealNpcCard(n.id, n.districtId);
      break;
    }
    case 'embassy':
      if (FOREIGN_POWER_BY_ID[id]) {
        state.codexMode = 'embassies';
        state.selectedFactionId = null;
        renderCodex();
        switchDrawerTab('codex');
        ensureDrawerOpenOnMobile();
      }
      break;
    case 'location':
      openLocationModal(id, { selectDistrict: true, jumpStratum: true });
      break;
    case 'holiday':
      setActiveHoliday(id, true);
      break;
  }
}

interface QuickJumpItem {
  kind: Exclude<SearchJumpKind, 'location'>;
  id: string;
  name: string;
  sub: string;
}

export function renderSearchQuickJump(queryText: string): void {
  const pop = document.getElementById('searchResultsPop');
  if (!pop) return;
  const q = (queryText || '').trim().toLowerCase();
  if (q.length < 2) {
    pop.classList.add('hidden');
    pop.innerHTML = '';
    return;
  }

  const groups: Array<{ title: string; html: string }> = [];
  const rowHtml = (it: QuickJumpItem) => `
    <button type="button" onclick="jumpSearchItem(${jsArg(it.kind)}, ${jsArg(it.id)})" class="w-full text-left px-2.5 py-1.5 rounded hover:bg-[var(--bg-subtle)] transition-colors flex items-center justify-between gap-2">
      <span class="text-[11.5px] font-medium ink-primary truncate">${esc(it.name)}</span>
      <span class="text-[10px] ink-muted truncate max-w-[140px] shrink-0">${esc(it.sub)}</span>
    </button>`;
  const push = (title: string, items: QuickJumpItem[]) => {
    if (items.length) groups.push({ title, html: items.map(rowHtml).join('') });
  };

  push(
    'Districts',
    DISTRICTS.filter((d) => `${d.name} ${d.ward} ${d.region} ${d.type}`.toLowerCase().includes(q))
      .slice(0, 5)
      .map((d) => ({ kind: 'district', id: d.id, name: d.name, sub: `${d.region} · ${d.ward}` })),
  );
  push(
    'Citizens',
    NPCS.filter((n) => `${n.name} ${n.title} ${n.location}`.toLowerCase().includes(q))
      .slice(0, 4)
      .map((n) => ({ kind: 'npc', id: n.id, name: n.name, sub: n.title })),
  );
  push(
    'Foreign Missions',
    FOREIGN_POWERS.filter((fp) => `${fp.name} ${fp.status} ${fp.mandate} ${fp.reality}`.toLowerCase().includes(q))
      .slice(0, 3)
      .map((fp) => ({ kind: 'embassy', id: fp.id, name: fp.name, sub: fp.status })),
  );
  push(
    'Powers & Guilds',
    FACTIONS.filter((f) => `${f.name} ${f.category}`.toLowerCase().includes(q))
      .slice(0, 4)
      .map((f) => ({ kind: 'faction', id: f.id, name: f.name, sub: f.category })),
  );

  const locs = LOCATION_INDEX.filter((l) => `${l.name} ${l.role} ${l.category} ${l.districtName}`.toLowerCase().includes(q))
    .sort((a, b) => (a.tier === 'major' ? 0 : 1) - (b.tier === 'major' ? 0 : 1))
    .slice(0, 5);
  if (locs.length) groups.push({ title: 'Venues & Landmarks', html: locs.map((l) => renderSearchLocationRow(l.loc)).join('') });

  push(
    'Living Calendar',
    CALENDAR_EVENTS.filter((h) => `${h.name} ${h.date}`.toLowerCase().includes(q))
      .slice(0, 3)
      .map((h) => ({ kind: 'holiday', id: h.id, name: h.name, sub: h.date })),
  );

  pop.innerHTML = groups.length
    ? groups
        .map(
          (g) => `
      <div class="pt-1 first:pt-0">
        <div class="atlas-eyebrow px-2 py-0.5 ink-accent">${esc(g.title)}</div>
        ${g.html}
      </div>`,
        )
        .join('')
    : `<div class="p-3 text-[11px] ink-muted text-center">No matching districts, citizens, venues, or missions.</div>`;
  pop.classList.remove('hidden');
}

export function handleSearch(val: string): void {
  state.searchQuery = String(val ?? '').trim();
  document.getElementById('clearSearchBtn')?.classList.toggle('hidden', !state.searchQuery);
  document.getElementById('searchShortcutHint')?.classList.toggle('hidden', Boolean(state.searchQuery));

  const matches = DISTRICTS.filter(matchesSearch);
  const badge = document.getElementById('headerCountBadge');
  if (badge) badge.textContent = state.searchQuery ? `${matches.length} of ${DISTRICTS.length}` : `${DISTRICTS.length} districts`;

  if (state.searchQuery && matches.length > 0 && state.view === 'map' && !matches.some((m) => m.stratum === state.stratum)) {
    state.stratum = matches[0].stratum;
  }

  appHooks.renderMetroMap();
  appHooks.renderPlateauMap();
  appHooks.renderElevationView();
  renderDirectory();
  renderCodex();
  renderSearchQuickJump(val);
}

export function clearSearch(): void {
  const inp = document.getElementById('searchInput') as HTMLInputElement | null;
  if (inp) inp.value = '';
  hideSearchQuickJump();
  handleSearch('');
}

/* --------------------------------------------------------------------------
 * 10. Living Calendar
 * ------------------------------------------------------------------------ */

export function populateHolidayDropdown(): void {
  const opts = CALENDAR_EVENTS.map((ev) => `<option value="${esc(ev.id)}">${esc(ev.date)}: ${esc(ev.name)}</option>`).join('');
  const sel = document.getElementById('holidaySelect') as HTMLSelectElement | null;
  if (sel) {
    sel.innerHTML = `<option value="">Calendar: Year-Round</option>${opts}`;
    sel.value = state.activeHolidayId;
  }
  const selMob = document.getElementById('holidaySelectMobile') as HTMLSelectElement | null;
  if (selMob) {
    selMob.innerHTML = `<option value="">Calendar: All</option>${opts}`;
    selMob.value = state.activeHolidayId;
  }
}

export function setActiveHoliday(holId: string, jumpToFirst = false): void {
  state.activeHolidayId = CALENDAR_BY_ID[holId] ? holId : '';
  for (const id of ['holidaySelect', 'holidaySelectMobile']) {
    const sel = document.getElementById(id) as HTMLSelectElement | null;
    if (sel) sel.value = state.activeHolidayId;
  }
  if (state.activeHolidayId && jumpToFirst) {
    const ev = CALENDAR_BY_ID[state.activeHolidayId];
    const firstD = ev.districtIds.map((id) => DISTRICT_BY_ID[id]).find(Boolean);
    if (firstD && state.view === 'map') {
      state.stratum = firstD.stratum;
      appHooks.resetMapTransform();
    }
  }
  renderHolidayBanner();
  appHooks.renderMetroMap();
  appHooks.renderPlateauMap();
  appHooks.renderElevationView();
  renderDistrictDetail();
}

export function renderHolidayBanner(): void {
  const banner = document.getElementById('holidayBanner');
  if (!banner) return;
  const ev = state.activeHolidayId ? CALENDAR_BY_ID[state.activeHolidayId] : undefined;
  if (!ev) {
    banner.classList.add('hidden');
    banner.innerHTML = '';
    return;
  }
  banner.classList.remove('hidden');
  const dChips = ev.districtIds
    .map((id) => DISTRICT_BY_ID[id])
    .filter(Boolean)
    .map((d) => `<button type="button" onclick="selectDistrict(${jsArg(d.id)}, true)" class="atlas-chip px-2 py-0.5 text-[10px] ink-accent font-semibold">${esc(d.name)}</button>`)
    .join('');
  banner.innerHTML = `
    <div class="space-y-1.5">
      <div class="flex items-start justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-2 py-0.5 rounded-full atlas-mono text-[10px] font-semibold uppercase tracking-wider text-white" style="background:${esc(ev.color)}">${esc(ev.date)}</span>
          <span class="atlas-title font-bold text-sm sm:text-base ink-primary">${esc(ev.name)}</span>
          <span class="atlas-mono text-[10px] ink-muted">${esc(ev.category)}${ev.page ? ` &middot; ${esc(ev.page)}` : ''}</span>
        </div>
        <button type="button" onclick="setActiveHoliday('')" title="Clear Calendar Event" aria-label="Clear calendar event" class="ink-muted hover:ink-primary font-bold text-sm leading-none px-1">&times;</button>
      </div>
      <p class="text-[11px] ink-secondary leading-relaxed">${esc(ev.summary)}</p>
      <div class="flex flex-wrap items-center gap-1 pt-0.5">
        <span class="text-[10.5px] ink-accent font-semibold mr-1">Active Quarters:</span>
        ${dChips}
      </div>
    </div>`;
}
