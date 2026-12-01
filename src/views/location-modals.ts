/* ==========================================================================
 * Atlas of Sharn — Location Item Renderers & Modal Dossier Engine
 *
 * One open, book-grounded reference: every canonical record, faction, NPC and
 * "Canon Notes & Intrigue" block is rendered for every reader. There is no
 * DM/Player split and no redaction layer.
 *
 *  - Item cards & pills: renderLocationItemCard, renderTowerPill,
 *    renderBuildingChip, renderVisitorNeedCard, renderSearchLocationRow.
 *  - Modal variants: Minor Venue (`.loc-modal-minor`), Major Institutional
 *    Dossier (`.loc-modal-major`, lazy-loaded via `loadMajorDossier`), Pin
 *    Picker (`.loc-modal-picker`) and synthesized Tower / Building plates.
 *  - Controllers: focus trap, Escape priority, picker arrow keys, opener focus
 *    restore, `?loc=` / `?location=` deep links and share links.
 *
 * `src/data/locations-major.ts` is NEVER imported here: Major dossiers come in
 * through `loadMajorDossier(key)` so Vite keeps them in a lazy chunk.
 * ========================================================================== */

import type {
  CensusItemKind,
  District,
  Faction,
  LocationCatKey,
  LocationCategory,
  LocationSummary,
  LocationWing,
  MajorLocationDossier,
  Npc,
  PriceRow,
  ScotCitation,
  Stratum,
  VisitorNeed,
} from '../types/atlas';
import { DISTRICT_BY_ID } from '../data/districts';
import { CLASS_COLORS, REGION_META, WARD_STATS, WATCH_COLORS } from '../data/regions';
import { FACTION_BY_ID, DRAGONMARKED_HOUSE_IDS, SHARN_CITY_HOUSE_IDS } from '../data/factions';
import { NPC_BY_ID } from '../data/npcs';
import { MARKET_PERMIT_INFO } from '../data/almanac';
import {
  VISITOR_NEED_CITATIONS,
  classifyLocationCategory,
  getLocationsByDistrict,
  loadMajorDossier,
  resolveLocation,
  resolvePinTargets,
  resolveTowerOrBuilding,
  resolveVenue,
} from '../data/locations-index';
import { state, isInFolio } from '../state/store';
import { appHooks } from '../state/hooks';
import { escapeHtml, hideTooltip } from '../utils/dom';
import { getDistrictFactions, getDistrictNpcs, getDistrictStreetWord } from '../utils/selectors';

/* --------------------------------------------------------------------------
 * 0. Escaping helpers (shared with drawer.ts / folio.ts)
 * ------------------------------------------------------------------------ */

/** HTML-escape for text nodes. */
export const esc = (val: unknown): string => escapeHtml(val == null ? '' : String(val));

/** HTML-escape for double-quoted attribute values. */
export const escapeAttr = esc;

/**
 * Escape a value for a single-quoted JS string literal inside a double-quoted
 * inline handler: `onclick="fn('${escapeJsSingle(name)}')"`. Safe for
 * apostrophe names such as `Khyber's Gate` or `Tavick's Landing`.
 */
export function escapeJsSingle(val: unknown): string {
  const js = String(val == null ? '' : val)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r?\n/g, '\\n');
  return esc(js);
}

/**
 * Serialize a value as a complete JS string literal for an inline handler:
 * `onclick="openLocationModal(${jsArg(key)})"`.
 */
export function jsArg(val: unknown): string {
  return esc(JSON.stringify(val == null ? '' : String(val)));
}

/* --------------------------------------------------------------------------
 * 1. Eleven canonical 16×16 glyphs + utility icons (currentColor, no emoji)
 * ------------------------------------------------------------------------ */

export const LOC_GLYPHS = {
  tavern: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5h7v7.5a1.5 1.5 0 0 1-1.5 1.5h-4A1.5 1.5 0 0 1 3 12V4.5Z"/><path d="M10 6h2a1.5 1.5 0 0 1 0 3h-2"/><path d="M2.5 4.5h8"/></svg>`,
  magic: `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.5 9.8 6.2 14.5 8 9.8 9.8 8 14.5 6.2 9.8 1.5 8 6.2 6.2Z"/></svg>`,
  temple: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2c2.4 2.8 4 4.8 4 7a4 4 0 0 1-8 0c0-2.2 1.6-4.2 4-7Z"/><path d="M8 8.5v3"/></svg>`,
  market: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2" fill="currentColor" stroke="none"/></svg>`,
  guild: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2 13 5v6l-5 3-5-3V5l5-3Z"/><circle cx="8" cy="8" r="1.5" fill="currentColor" stroke="none"/></svg>`,
  watch: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M8 2 13 3.8v4.1c0 3-2.1 5-5 6.1-2.9-1.1-5-3.1-5-6.1V3.8L8 2Z"/></svg>`,
  transit: `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M9.3 1.5 3.6 8.5h4l-.9 6 5.7-7h-4l.9-6Z"/></svg>`,
  underworld: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 5.5 8 7.2l5.5-1.7-1 5.2L9.4 9.3 8 11l-1.4-1.7-3.1 1.4-1-5.2Z"/></svg>`,
  landmark: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5 8 2l5.5 2.5"/><path d="M3 5.5h10M4.5 5.5v6.5M8 5.5v6.5M11.5 5.5v6.5M2.5 13h11"/></svg>`,
  tower: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 1.5 5.5 5h5L8 1.5Z"/><path d="M6 5v8.5h4V5"/><path d="M4 13.5h8"/><path d="M8 7.5v2"/></svg>`,
  building: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5 8 2.5l5.5 4"/><path d="M4 6v7.5h8V6"/><path d="M6.8 13.5v-3h2.4v3"/></svg>`,
  scotBook: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h4a2 2 0 0 1 2 2v8a1.5 1.5 0 0 0-1.5-1.5H3V3Z"/><path d="M13 3H9a2 2 0 0 0-2 2v8a1.5 1.5 0 0 1 1.5-1.5H13V3Z"/></svg>`,
  chevronRight: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5"/></svg>`,
  closeX: `<svg viewBox="0 0 16 16" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>`,
  mapPin: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 14.2s4.5-3.9 4.5-7.4a4.5 4.5 0 1 0-9 0c0 3.5 4.5 7.4 4.5 7.4Z"/><circle cx="8" cy="6.8" r="1.6" fill="currentColor" stroke="none"/></svg>`,
} as const;

export type LocGlyphName = keyof typeof LOC_GLYPHS;

const CATEGORY_TO_CATKEY: Record<LocationCategory, LocationCatKey> = {
  'Taverns & Inns': 'tavern',
  'Magic & Arcane': 'magic',
  'Temples & Shrines': 'temple',
  'Markets & Shops': 'market',
  'Guilds & Houses': 'guild',
  'Civic & Watch': 'watch',
  Underworld: 'underworld',
  'Landmarks & Culture': 'landmark',
};

const STRATUM_MODAL_LABELS: Record<Stratum, string> = {
  skyway: 'Skyway',
  upper: 'Upper City',
  middle: 'Middle City',
  lower: 'Lower City',
  cogs: 'The Cogs',
};

const DEFAULT_QUARTER_COLOR = '#9a671f';

export function getGlyphSvg(name: string | null | undefined): string {
  return (name && (LOC_GLYPHS as Record<string, string>)[name]) || LOC_GLYPHS.landmark;
}

/* --------------------------------------------------------------------------
 * 2. Modal view model
 * ------------------------------------------------------------------------ */

type ModalVariant = 'minor' | 'major' | 'picker';

/** Everything a modal or card renders, merged from index + (lazy) dossier. */
export interface LocationView {
  key: string;
  tier: 'major' | 'minor';
  name: string;
  subtitle: string;
  category: LocationCategory;
  catKey: LocationCatKey;
  districtId: string;
  district: District | null;
  scotRef: ScotCitation;
  atmosphere: string;
  summary: string;
  architecture: string;
  wings: LocationWing[];
  ledgerRows: PriceRow[];
  accessNote: string;
  hooks: string[];
  npcs: Npc[];
  factions: Faction[];
  canonNotes: string;
  /** Major only: dossier still loading from the lazy chunk. */
  loading: boolean;
  /** Major only: dossier chunk failed to load or had no entry. */
  dossierMissing: boolean;
  tierBadgeOverride: string | null;
  medallionGlyphOverride: LocGlyphName | null;
  synthesizedKind: CensusItemKind | null;
}

interface PickerContext {
  districtId: string;
  rawLabel: string;
  keys: string[];
}

interface SynthContext {
  kind: CensusItemKind;
  districtId: string;
  name: string;
}

export interface OpenLocationOpts {
  fromPicker?: boolean;
  preservePicker?: boolean;
  selectDistrict?: boolean;
  jumpStratum?: boolean;
}

const modalRuntime: {
  isOpen: boolean;
  variant: ModalVariant | null;
  activeKey: string | null;
  synthesized: SynthContext | null;
  fromPicker: boolean;
  lastPicker: PickerContext | null;
  lastTriggerEl: HTMLElement | null;
  /** Dossier for the currently open Major Location (after lazy load). */
  dossier: MajorLocationDossier | null;
} = {
  isOpen: false,
  variant: null,
  activeKey: null,
  synthesized: null,
  fromPicker: false,
  lastPicker: null,
  lastTriggerEl: null,
  dossier: null,
};

/** Request token: every open/close bumps it so stale lazy loads never paint. */
let openSeq = 0;

function fallbackCitation(d: District | null): ScotCitation {
  return (
    d?.scotRef ?? {
      chapter: 'Ch. 2: Life in Sharn',
      section: d ? d.name : 'Sharn',
      pages: '',
      shortLabel: 'SCoT',
      ledgerLabel: 'Ch. 2',
      label: 'Sharn: City of Towers',
    }
  );
}

function uniqueRecords<T>(ids: readonly string[] | undefined, table: Record<string, T>): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const id of ids ?? []) {
    if (!id || seen.has(id) || !table[id]) continue;
    seen.add(id);
    out.push(table[id]);
  }
  return out;
}

/**
 * Build the open view model for a canonical location. Pass the lazily loaded
 * dossier for Major Locations (or `undefined` while it is still loading).
 */
export function buildLocationView(
  loc: LocationSummary,
  dossier?: MajorLocationDossier | null,
): LocationView {
  const district = DISTRICT_BY_ID[loc.districtId] ?? null;
  const isMajor = loc.tier === 'major';
  const loading = isMajor && dossier === undefined;
  const d = dossier ?? null;
  const ledgerRows: PriceRow[] = isMajor
    ? (d?.services ?? [])
    : loc.pricing?.length
      ? loc.pricing
      : (loc.services ?? []);
  return {
    key: loc.key,
    tier: isMajor ? 'major' : 'minor',
    name: loc.name,
    subtitle: loc.subtitle || '',
    category: loc.category,
    catKey: loc.catKey || CATEGORY_TO_CATKEY[loc.category] || 'landmark',
    districtId: loc.districtId,
    district,
    scotRef: loc.scotRef ?? fallbackCitation(district),
    atmosphere: loc.atmosphere ?? '',
    summary: loc.summary || '',
    architecture: d?.architecture ?? '',
    wings: d?.wings ?? [],
    ledgerRows,
    accessNote: d?.accessNote ?? '',
    hooks: (isMajor ? d?.hooks : loc.hooks) ?? loc.hooks ?? [],
    npcs: uniqueRecords(loc.npcIds, NPC_BY_ID),
    factions: uniqueRecords(loc.factionIds, FACTION_BY_ID),
    canonNotes: (isMajor ? d?.canonNotes || loc.canonNotes : loc.canonNotes) ?? '',
    loading,
    dossierMissing: isMajor && dossier === null,
    tierBadgeOverride: null,
    medallionGlyphOverride: null,
    synthesizedKind: null,
  };
}

/** True when `name` is in the district's canonical census for `kind`. */
function isCensusMember(kind: CensusItemKind, district: District | undefined, name: string): boolean {
  if (!district) return false;
  const list = kind === 'tower' ? district.namedTowers : district.buildings;
  return Array.isArray(list) && list.includes(name);
}

/**
 * Synthesized Minor plate for a Named Tower or Building Census item without
 * its own dossier. Strict census membership blocks spoofed
 * `?loc=building::<district>::Arbitrary` deep links.
 */
export function buildSynthesizedView(
  kind: CensusItemKind,
  districtId: string,
  itemName: string,
): LocationView | null {
  const district = DISTRICT_BY_ID[districtId];
  if (!district || !itemName) return null;
  const cleanItem = String(itemName).trim();
  const isTower = kind === 'tower';
  if (!isCensusMember(kind, district, cleanItem)) return null;

  const wardStat = WARD_STATS[district.ward];
  const category: LocationCategory = isTower
    ? 'Landmarks & Culture'
    : classifyLocationCategory({ name: cleanItem }, district);
  const catKey = isTower ? 'landmark' : CATEGORY_TO_CATKEY[category] || 'landmark';
  const districtType = district.districtType || district.type;
  const subtitle = isTower
    ? `Named spire & vertical shaft in ${district.name} (${district.ward})`
    : `Notable ${districtType.toLowerCase()} census entry in ${district.name}`;
  const wardBiz = wardStat?.businesses
    ? ` Across ${district.ward}, establishments are typically ${wardStat.businesses.charAt(0).toLowerCase()}${wardStat.businesses.slice(1)}.`
    : '';
  const blurb = district.blurb || district.desc;
  const summary = isTower
    ? `${cleanItem} rises as one of the principal named towers and vertical transit shafts anchoring ${district.name} in ${district.ward}. ${blurb}`
    : `Recorded in the canonical Sharn building census for ${district.name} (${districtType}): ${cleanItem}.${wardBiz} ${blurb}`;

  const ledgerRows: PriceRow[] = [];
  if (wardStat?.businesses) ledgerRows.push(['Ward Trade Character', wardStat.businesses]);
  ledgerRows.push(['Social Standing & Watch', `${district.social} · Watch: ${district.watch}`]);
  const permit = MARKET_PERMIT_INFO[districtId];
  if (permit) ledgerRows.push(['Market Permit', permit.label]);

  return {
    key: `${kind}::${districtId}::${cleanItem}`,
    tier: 'minor',
    name: cleanItem,
    subtitle,
    category,
    catKey,
    districtId,
    district,
    scotRef: fallbackCitation(district),
    atmosphere: district.firstImpression || '',
    summary,
    architecture: '',
    wings: [],
    ledgerRows,
    accessNote: '',
    hooks: getDistrictStreetWord(district)
      .slice(0, 2)
      .map((r) => r.text),
    npcs: getDistrictNpcs(districtId).slice(0, 3),
    factions: getDistrictFactions(districtId).slice(0, 4),
    canonNotes: '',
    loading: false,
    dossierMissing: false,
    tierBadgeOverride: isTower ? 'Tower & Shaft' : 'District Census',
    medallionGlyphOverride: isTower ? 'tower' : 'building',
    synthesizedKind: kind,
  };
}

/** All canonical locations in a district, Major Landmarks first (SCoT order kept within tiers). */
export function getDistrictCanonicalLocations(districtId: string): LocationSummary[] {
  const all = getLocationsByDistrict(districtId);
  return [...all.filter((l) => l.tier === 'major'), ...all.filter((l) => l.tier !== 'major')];
}

/* --------------------------------------------------------------------------
 * 3. Item card & pill renderers
 * ------------------------------------------------------------------------ */

export interface LocationCardOpts {
  showDistrict?: boolean;
  preferCanonSummary?: boolean;
  /** Optional role / detail override (legacy venue rows). */
  role?: string;
  detail?: string;
}

function resolveCardInput(input: LocationSummary | string | null | undefined): LocationSummary | null {
  if (!input) return null;
  if (typeof input === 'string') return resolveLocation(input);
  return resolveLocation(input.key) ?? input;
}

function districtNestedButton(d: District, quarterColor: string): string {
  return `
    <button type="button" onclick="selectDistrict(${jsArg(d.id)}, true)"
      class="loc-item-nested-action inline-flex items-center gap-1 ink-accent hover:underline font-semibold">
      <span class="w-2 h-2 rounded-full" style="background:${esc(quarterColor)}"></span>
      <span>${esc(d.name)}</span>
    </button>`;
}

/** Location item card (District dossier "Notable Locations" + Codex "Venues"). */
export function renderLocationItemCard(
  input: LocationSummary | string | null | undefined,
  opts: LocationCardOpts = {},
): string {
  const loc = resolveCardInput(input);
  if (!loc) return '';
  const d = DISTRICT_BY_ID[loc.districtId] ?? null;
  const quarterColor = d ? REGION_META[d.region]?.color ?? DEFAULT_QUARTER_COLOR : DEFAULT_QUARTER_COLOR;
  const scotShort = loc.scotRef?.shortLabel || 'SCoT';
  const scotTitle = loc.scotRef?.label || 'Sharn: City of Towers';
  const showDistrict = Boolean(opts.showDistrict && d);
  const roleText = opts.role || loc.subtitle || loc.category;
  const descText = (opts.preferCanonSummary ? loc.summary : opts.detail || loc.summary) || '';
  const catKey = loc.catKey || CATEGORY_TO_CATKEY[loc.category] || 'landmark';

  if (loc.tier === 'major') {
    return `
      <article class="loc-item-card loc-item-major" data-loc-tier="major" data-loc-cat="${esc(catKey)}"
        data-loc-key="${esc(loc.key)}" data-scot-ref="${esc(scotShort)}" style="--loc-quarter-color: ${esc(quarterColor)};">
        <div class="flex items-start gap-2.5">
          <span class="loc-medallion loc-medallion-lg" aria-hidden="true">${getGlyphSvg(catKey)}</span>
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-1.5 mb-1">
              <span class="loc-tier-pill loc-tier-pill-major">Major Landmark</span>
              <span class="loc-cat-pill">${esc(loc.category)}</span>
            </div>
            <button type="button" class="loc-item-trigger loc-item-name block"
              onclick="openLocationModal(${jsArg(loc.key)})" aria-haspopup="dialog">${esc(loc.name)}</button>
            <div class="flex flex-wrap items-center gap-1.5 text-[10.5px] mt-0.5">
              ${
                showDistrict && d
                  ? `${districtNestedButton(d, quarterColor)}
                     <span class="ink-muted">&middot; ${esc(d.social)}</span>
                     ${roleText ? `<span class="ink-muted truncate">&middot; ${esc(roleText)}</span>` : ''}`
                  : `<span class="ink-secondary font-medium truncate">${esc(loc.subtitle || roleText)}</span>`
              }
            </div>
          </div>
        </div>
        <p class="text-[11px] ink-secondary leading-relaxed mt-2 line-clamp-2">${esc(descText)}</p>
        <div class="loc-item-footer">
          <span class="loc-scot-pill" title="${esc(scotTitle)}">${LOC_GLYPHS.scotBook}<span>${esc(scotShort)}</span></span>
          <span class="loc-dossier-cue" aria-hidden="true"><span>Open Dossier</span><span>&rarr;</span></span>
        </div>
      </article>`;
  }

  return `
    <article class="loc-item-card loc-item-minor" data-loc-tier="minor" data-loc-cat="${esc(catKey)}"
      data-loc-key="${esc(loc.key)}" data-scot-ref="${esc(scotShort)}">
      <div class="flex items-start gap-2.5">
        <span class="loc-medallion" aria-hidden="true">${getGlyphSvg(catKey)}</span>
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2">
            <button type="button" class="loc-item-trigger loc-item-name"
              onclick="openLocationModal(${jsArg(loc.key)})" aria-haspopup="dialog">${esc(loc.name)}</button>
            <span class="loc-chevron mt-0.5" aria-hidden="true">${LOC_GLYPHS.chevronRight}</span>
          </div>
          <div class="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10.5px]">
            ${
              showDistrict && d
                ? `${districtNestedButton(d, quarterColor)}<span class="ink-muted">&middot; ${esc(d.social)}</span>`
                : ''
            }
            <span class="loc-cat-pill">${esc(loc.category)}</span>
            ${roleText ? `<span class="ink-muted truncate">${esc(roleText)}</span>` : ''}
          </div>
          <p class="text-[11px] ink-secondary leading-relaxed mt-1.5 line-clamp-2">${esc(descText)}</p>
          <div class="flex items-center justify-between gap-2 mt-2">
            <span class="loc-scot-pill" title="${esc(scotTitle)}">${LOC_GLYPHS.scotBook}<span>${esc(scotShort)}</span></span>
            <span class="text-[10px] ink-muted">Inspect &rsaquo;</span>
          </div>
        </div>
      </div>
    </article>`;
}

function censusCitation(kind: CensusItemKind, districtId: string, name: string): ScotCitation {
  const bound = resolveTowerOrBuilding(kind, districtId, name);
  return bound?.scotRef ?? fallbackCitation(DISTRICT_BY_ID[districtId] ?? null);
}

/** Named Tower & Shaft pill. */
export function renderTowerPill(districtId: string, towerName: string): string {
  if (!districtId || !towerName) return '';
  const cit = censusCitation('tower', districtId, towerName);
  return `
    <button type="button" class="loc-tower-pill" data-loc-kind="tower" data-district-id="${esc(districtId)}"
      data-tower-name="${esc(towerName)}" data-scot-ref="${esc(cit.shortLabel)}" aria-haspopup="dialog"
      onclick="openTowerOrBuildingModal('tower', ${jsArg(districtId)}, ${jsArg(towerName)})">
      <span class="loc-tower-glyph inline-flex items-center" style="width:11px;height:11px;" aria-hidden="true">${LOC_GLYPHS.tower}</span>
      <span>${esc(towerName)}</span>
    </button>`;
}

/** Notable Building Census chip. */
export function renderBuildingChip(districtId: string, buildingName: string): string {
  if (!districtId || !buildingName) return '';
  const cit = censusCitation('building', districtId, buildingName);
  return `
    <button type="button" class="loc-building-chip" data-loc-kind="building" data-district-id="${esc(districtId)}"
      data-building-name="${esc(buildingName)}" data-scot-ref="${esc(cit.shortLabel)}" aria-haspopup="dialog"
      onclick="openTowerOrBuildingModal('building', ${jsArg(districtId)}, ${jsArg(buildingName)})">${esc(buildingName)}</button>`;
}

/** Visitor's Guide goods / services / prices ledger card. */
export function renderVisitorNeedCard(need: VisitorNeed | null | undefined): string {
  if (!need) return '';
  const cit = need.scotRef ?? VISITOR_NEED_CITATIONS[need.id];
  const catKey = cit?.catKey || 'market';
  const ledgerLabel = cit?.ledgerLabel || 'Ch. 1';
  const label = cit?.label || 'Sharn: City of Towers';
  return `
    <article class="loc-needs-card" data-loc-cat="${esc(catKey)}" data-need-id="${esc(need.id)}">
      <div class="loc-needs-head">
        <span class="loc-medallion" aria-hidden="true">${getGlyphSvg(catKey)}</span>
        <div class="min-w-0 flex-1">
          <div class="atlas-eyebrow ink-info">${esc(need.tag)}</div>
          <h4 class="atlas-title font-bold text-[15px] ink-primary leading-snug mt-0.5">${esc(need.title)}</h4>
        </div>
      </div>
      <div class="px-3 pb-3 space-y-2.5">
        <p class="text-[11px] ink-secondary leading-relaxed">${esc(need.summary)}</p>
        <div class="loc-price-ledger" role="list">
          ${(need.prices ?? [])
            .map(
              ([item, cost]) => `
            <div class="loc-price-row" role="listitem">
              <span class="loc-price-label">${esc(item)}</span>
              <span class="loc-price-value">${esc(cost)}</span>
            </div>`,
            )
            .join('')}
        </div>
        <div class="flex flex-wrap gap-1 pt-0.5">
          ${(need.districtIds ?? [])
            .map((id) => DISTRICT_BY_ID[id])
            .filter(Boolean)
            .map(
              (d) =>
                `<button type="button" onclick="selectDistrict(${jsArg(d.id)}, true)" class="atlas-chip px-2 py-0.5 text-[10px] ink-accent font-medium">${esc(d.name)}</button>`,
            )
            .join('')}
        </div>
      </div>
      <footer class="loc-scot-inline-footer" data-scot-ref="${esc(`SCoT ${ledgerLabel}`)}" title="${esc(label)}">
        <span class="inline-flex items-center gap-1.5 min-w-0 truncate">
          <span class="inline-flex shrink-0" style="width:12px;height:12px;">${LOC_GLYPHS.scotBook}</span>
          <span class="truncate">Sharn: City of Towers &middot; ${esc(ledgerLabel)}</span>
        </span>
        <span class="uppercase tracking-wider opacity-75 shrink-0">Tariff Ledger</span>
      </footer>
    </article>`;
}

/** Search Quick-Jump row for a location. */
export function renderSearchLocationRow(input: LocationSummary | string | null | undefined): string {
  const loc = resolveCardInput(input);
  if (!loc) return '';
  const dName = DISTRICT_BY_ID[loc.districtId]?.name ?? '';
  const shortPage = (loc.scotRef?.shortLabel || 'SCoT').replace(/^SCoT\s+/i, '');
  const catKey = loc.catKey || 'landmark';
  return `
    <button type="button" onclick="jumpSearchItem('location', ${jsArg(loc.key)})" class="loc-search-row">
      <div class="flex items-center gap-2 min-w-0">
        <span class="w-2 h-2 rounded-full shrink-0" style="background: var(--loc-cat-${esc(catKey)}, var(--accent))"></span>
        <span class="text-[11.5px] font-semibold ink-primary truncate">${esc(loc.name)}</span>
        ${loc.tier === 'major' ? `<span class="loc-tier-pill loc-tier-pill-major">Major</span>` : ''}
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <span class="text-[10px] ink-muted truncate max-w-[105px]">${esc(dName)}</span>
        <span class="loc-scot-pill">${esc(shortPage)}</span>
      </div>
    </button>`;
}

/* --------------------------------------------------------------------------
 * 4. Modal variant renderers
 * ------------------------------------------------------------------------ */

function renderBackToPickerBtnHtml(): string {
  if (!modalRuntime.fromPicker || !modalRuntime.lastPicker) return '';
  const keys = resolvePinTargets(modalRuntime.lastPicker.districtId, modalRuntime.lastPicker.rawLabel);
  if (keys.length < 2) return '';
  return `
    <button type="button" class="loc-back-picker-btn" onclick="reopenLastLocationPicker()">
      <span>&larr;</span>
      <span>Back to Pin Sites (${keys.length})</span>
    </button>`;
}

function renderLedgerRows(rows: PriceRow[]): string {
  return `
    <div class="loc-price-ledger" role="list">
      ${rows
        .map(
          ([label, val]) => `
        <div class="loc-price-row" role="listitem">
          <span class="loc-price-label">${esc(label)}</span>
          <span class="loc-price-value">${esc(val)}</span>
        </div>`,
        )
        .join('')}
    </div>`;
}

function renderNpcMiniList(npcs: Npc[]): string {
  return npcs
    .map(
      (n) => `
      <button type="button" class="loc-npc-mini" onclick="jumpFromLocationModalToNpc(${jsArg(n.id)})">
        <div class="min-w-0">
          <div class="text-xs font-semibold ink-primary truncate">${esc(n.name)}</div>
          <div class="text-[10.5px] ink-muted truncate">${esc(n.title)}</div>
        </div>
        <span class="text-[10.5px] ink-accent font-semibold shrink-0">Inspect &rarr;</span>
      </button>`,
    )
    .join('');
}

function renderFactionChips(factions: Faction[], hqDistrictId: string | null): string {
  return factions
    .map((f) => {
      const isHq = Boolean(hqDistrictId && f.hqDistrictId === hqDistrictId);
      return `
        <button type="button" class="atlas-chip px-2.5 py-1 text-[10.5px] inline-flex items-center gap-1.5"
          onclick="jumpFromLocationModalToFaction(${jsArg(f.id)})">
          <span class="w-2 h-2 rounded-full shrink-0" style="background:${esc(f.color)}"></span>
          <span>${esc(f.name)}</span>
          ${isHq ? `<span class="atlas-mono text-[9px] font-bold px-1 rounded bg-[var(--accent-soft)] ink-accent">HQ</span>` : ''}
        </button>`;
    })
    .join('');
}

function renderHooks(hooks: string[]): string {
  return hooks.map((h) => `<div class="loc-hook-item">${esc(h)}</div>`).join('');
}

/** Openly visible "Canon Notes & Intrigue" callout (always rendered, never gated). */
export function renderCanonCallout(notes: string, scotRef: ScotCitation | null): string {
  if (!notes) return '';
  const cite = scotRef ? `Sharn: City of Towers · ${scotRef.ledgerLabel}${scotRef.section ? ` (${scotRef.section})` : ''}` : '';
  return `
    <section class="loc-canon-callout" aria-label="Canon Notes &amp; Intrigue">
      <div class="loc-canon-callout-head">${LOC_GLYPHS.scotBook}<span>Canon Notes &amp; Intrigue</span></div>
      <p>${esc(notes)}</p>
      ${cite ? `<div class="loc-canon-callout-cite">${esc(cite)}</div>` : ''}
    </section>`;
}

function renderMinorModalInnerHtml(v: LocationView): string {
  const d = v.district;
  const regMeta = d ? REGION_META[d.region] : null;
  const regColor = regMeta?.color ?? DEFAULT_QUARTER_COLOR;
  const socialCol = (d && CLASS_COLORS[d.social]) || '#059669';
  const tierLabel = v.tierBadgeOverride || 'Minor Venue';
  const glyphName = v.medallionGlyphOverride || v.catKey;
  const scotLedger = v.scotRef?.ledgerLabel || 'Ch. 2';

  return `
    <div class="loc-modal-topbar" aria-hidden="true"></div>
    <div class="loc-sheet-handle" aria-hidden="true"></div>

    <header class="loc-modal-header">
      ${renderBackToPickerBtnHtml()}
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-start gap-3 min-w-0">
          <span class="loc-medallion loc-medallion-lg mt-0.5" aria-hidden="true">${getGlyphSvg(glyphName)}</span>
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5 mb-1">
              <span class="loc-tier-pill loc-tier-pill-minor">${esc(tierLabel)}</span>
              <span class="loc-cat-pill">${esc(v.category)}</span>
            </div>
            <h2 id="locModalTitle" class="atlas-title font-bold text-[21px] sm:text-[23px] ink-primary leading-tight">${esc(v.name)}</h2>
            <p id="locModalSubtitle" class="text-xs ink-secondary font-medium mt-0.5">${esc(v.subtitle)}</p>
          </div>
        </div>
        <button type="button" class="loc-modal-close" onclick="closeLocationModal()" aria-label="Close location modal">${LOC_GLYPHS.closeX}</button>
      </div>
      ${
        d
          ? `
        <div class="loc-breadcrumb-row">
          <button type="button" class="loc-breadcrumb-btn" onclick="jumpFromLocationModalToDistrict(${jsArg(d.id)})">
            <span class="w-2 h-2 rounded-full shrink-0" style="background:${esc(regColor)}"></span>
            <span>${esc(d.name)}</span>
          </button>
          <span aria-hidden="true">&middot;</span>
          <span>${esc(d.ward)}</span>
          <span aria-hidden="true">&middot;</span>
          <span>${esc(d.region)}</span>
          <span class="px-2 py-0.5 rounded-full atlas-mono text-[9.5px] font-semibold uppercase ml-auto"
            style="background:${esc(socialCol)}1a; color:${esc(socialCol)}; border:1px solid ${esc(socialCol)}44;">${esc(d.social)}</span>
        </div>`
          : ''
      }
    </header>

    <div class="loc-modal-body space-y-4">
      ${
        v.atmosphere
          ? `
        <div class="loc-atmosphere">
          <div class="atlas-eyebrow mb-1" style="color: var(--loc-cat-ink);">Street-Level Atmosphere</div>
          <p>&ldquo;${esc(v.atmosphere)}&rdquo;</p>
        </div>`
          : ''
      }
      <section class="loc-section">
        <h3 class="atlas-eyebrow ink-accent">Overview</h3>
        <p class="text-[12.5px] ink-primary leading-relaxed">${esc(v.summary)}</p>
      </section>
      ${
        v.ledgerRows.length
          ? `<section class="loc-section"><h3 class="atlas-eyebrow ink-accent">Typical Prices &amp; Services</h3>${renderLedgerRows(v.ledgerRows)}</section>`
          : ''
      }
      ${
        v.npcs.length
          ? `<section class="loc-section"><h3 class="atlas-eyebrow ink-accent">Proprietor &amp; Known Locals</h3><div class="space-y-1.5">${renderNpcMiniList(v.npcs)}</div></section>`
          : ''
      }
      ${
        v.factions.length
          ? `<section class="loc-section"><h3 class="atlas-eyebrow ink-accent">Affiliated Factions</h3><div class="flex flex-wrap gap-1.5">${renderFactionChips(v.factions, null)}</div></section>`
          : ''
      }
      ${
        v.hooks.length
          ? `<section class="loc-section"><h3 class="atlas-eyebrow ink-info">Word Inside &amp; Hooks</h3><div class="space-y-1.5">${renderHooks(v.hooks)}</div></section>`
          : ''
      }
      ${renderCanonCallout(v.canonNotes, v.scotRef)}
    </div>

    <footer class="loc-modal-footer">
      <div class="loc-scot-ledger" data-scot-ref="${esc(`SCoT ${scotLedger}`)}" title="${esc(v.scotRef?.label || '')}">
        <span class="inline-flex shrink-0" style="width:13px;height:13px;">${LOC_GLYPHS.scotBook}</span>
        <span class="truncate"><span class="loc-scot-ledger-book">Sharn: City of Towers</span> &middot; ${esc(scotLedger)}</span>
      </div>
      <div class="flex flex-wrap items-center gap-1.5">
        ${
          d
            ? `<button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToDistrict(${jsArg(d.id)})">District</button>
               <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToMap(${jsArg(d.id)})">Map</button>`
            : ''
        }
        <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="copyLocationShareLink(${jsArg(v.key)}, this)">Copy Link</button>
        <button type="button" class="atlas-btn-solid px-2.5 py-1 text-[11px]" onclick="closeLocationModal()">Close</button>
      </div>
    </footer>`;
}

function renderMajorModalInnerHtml(v: LocationView): string {
  const d = v.district;
  const regMeta = d ? REGION_META[d.region] : null;
  const socialCol = (d && CLASS_COLORS[d.social]) || '#059669';
  const watchCol = (d && WATCH_COLORS[d.watch]) || '#059669';
  const elevLabel = (d && STRATUM_MODAL_LABELS[d.stratum]) || 'Upper City';
  const scotLedger = v.scotRef?.ledgerLabel || 'Ch. 2';
  const scotSection = v.scotRef?.section || '';
  const inDistrictFolio = Boolean(d && isInFolio('districts', d.id));
  const primaryWebFaction = v.factions.length
    ? (v.factions.find((f) => d && f.hqDistrictId === d.id) ?? v.factions[0])
    : null;

  const loadingHtml = v.loading
    ? `<section class="loc-section loc-dossier-loading" aria-busy="true" aria-live="polite">
         <h3 class="atlas-eyebrow ink-accent">Institutional Dossier</h3>
         <p class="text-[11.5px] ink-muted italic">Unrolling the architectural plates, wings &amp; ledgers&hellip;</p>
       </section>`
    : v.dossierMissing
      ? `<section class="loc-section" role="status">
           <p class="text-[11.5px] ink-muted italic">The full institutional dossier could not be loaded. The canonical overview above is complete; reload to retry the wings &amp; ledgers.</p>
         </section>`
      : '';

  return `
    <div class="loc-modal-topbar" aria-hidden="true"></div>
    <div class="loc-sheet-handle" aria-hidden="true"></div>

    <header class="loc-modal-header">
      ${renderBackToPickerBtnHtml()}
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-start gap-3.5 min-w-0">
          <span class="loc-medallion loc-medallion-crest mt-0.5" aria-hidden="true">${getGlyphSvg(v.catKey)}</span>
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5 mb-1">
              <span class="loc-tier-pill loc-tier-pill-major">Major Institution</span>
              <span class="loc-cat-pill">${esc(v.category)}</span>
            </div>
            <h2 id="locModalTitle" class="atlas-title font-bold text-[24px] sm:text-[28px] ink-primary leading-[1.12]">${esc(v.name)}</h2>
            <p id="locModalSubtitle" class="atlas-title italic text-[13.5px] sm:text-[14.5px] ink-secondary mt-0.5">${esc(v.subtitle)}</p>
          </div>
        </div>
        <button type="button" class="loc-modal-close" onclick="closeLocationModal()" aria-label="Close institutional dossier">${LOC_GLYPHS.closeX}</button>
      </div>
      ${
        d && regMeta
          ? `
        <div class="loc-breadcrumb-row">
          <button type="button" class="loc-breadcrumb-btn" onclick="jumpFromLocationModalToDistrict(${jsArg(d.id)})">
            <span class="line-bullet w-4 h-4 text-[9px]" style="background:${esc(regMeta.color)}; color:${esc(regMeta.textCol)}">${esc(regMeta.code)}</span>
            <span>${esc(d.name)}</span>
          </button>
          <span aria-hidden="true">&middot;</span>
          <span>${esc(d.ward)}</span>
          <span aria-hidden="true">&middot;</span>
          <span class="atlas-mono text-[10px]">${esc(elevLabel)}</span>
          <span aria-hidden="true">&middot;</span>
          <span class="atlas-mono text-[10px] font-semibold" style="color:${esc(watchCol)}">Watch: ${esc(d.watch)}</span>
        </div>`
          : ''
      }
      <div class="loc-action-strip">
        ${
          d
            ? `<button type="button" class="atlas-btn-accent px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToDistrict(${jsArg(d.id)})">District &rarr;</button>
               <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToMap(${jsArg(d.id)})">Show on Map</button>`
            : ''
        }
        ${
          primaryWebFaction
            ? `<button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToWeb(${jsArg(primaryWebFaction.id)})">Power Web</button>`
            : ''
        }
        ${
          d
            ? `<button type="button" class="${inDistrictFolio ? 'atlas-btn-solid' : 'atlas-btn'} px-2.5 py-1 text-[11px]" onclick="toggleFolioFromLocationModal(${jsArg(d.id)})">${inDistrictFolio ? 'In District Folio' : '+ District Folio'}</button>`
            : ''
        }
        <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="copyLocationShareLink(${jsArg(v.key)}, this)">Copy Link</button>
      </div>
    </header>

    <div class="loc-modal-body">
      <div class="loc-major-grid">
        <div class="loc-major-main">
          <section class="loc-section">
            <h3 class="atlas-eyebrow ink-accent">Canonical Significance &amp; Overview</h3>
            <p class="text-[12.5px] ink-primary leading-relaxed">${esc(v.summary)}</p>
            ${
              v.architecture
                ? `<div class="loc-arch-note"><div class="atlas-eyebrow ink-accent mb-1">Architecture &amp; Physical Plan</div>${esc(v.architecture)}</div>`
                : ''
            }
          </section>
          ${loadingHtml}
          ${
            v.wings.length
              ? `
            <section class="loc-section">
              <div class="loc-section-head">
                <h3 class="atlas-eyebrow ink-accent">Wings, Halls &amp; Sub-Locations</h3>
                <span class="atlas-mono text-[10px] ink-muted">${v.wings.length} ${v.wings.length === 1 ? 'Architectural Plate' : 'Architectural Plates'}</span>
              </div>
              <div class="loc-wings-list">
                ${v.wings
                  .map(
                    (w) => `
                  <div class="loc-wing-card">
                    <div class="loc-wing-head">
                      <div class="flex items-center gap-2 flex-wrap">
                        <span class="loc-wing-name">${esc(w.name)}</span>
                        ${w.role ? `<span class="atlas-badge tone-accent text-[9px] uppercase">${esc(w.role)}</span>` : ''}
                      </div>
                      ${w.scotPage ? `<span class="loc-scot-pill">${esc(w.scotPage)}</span>` : ''}
                    </div>
                    <p class="loc-wing-detail">${esc(w.detail)}</p>
                  </div>`,
                  )
                  .join('')}
              </div>
            </section>`
              : ''
          }
          ${
            v.accessNote || v.ledgerRows.length
              ? `
            <section class="loc-section">
              <h3 class="atlas-eyebrow ink-accent">Services, Access &amp; Tariffs</h3>
              ${v.accessNote ? `<div class="loc-access-note"><strong>Access Policy:</strong> ${esc(v.accessNote)}</div>` : ''}
              ${v.ledgerRows.length ? renderLedgerRows(v.ledgerRows) : ''}
            </section>`
              : ''
          }
          ${
            v.hooks.length
              ? `<section class="loc-section"><h3 class="atlas-eyebrow ink-info">Hooks &amp; Street Talk</h3><div class="space-y-1.5">${renderHooks(v.hooks)}</div></section>`
              : ''
          }
        </div>

        <aside class="loc-major-rail" aria-label="Institutional facts and affiliates">
          ${
            d
              ? `
            <section class="loc-section">
              <h3 class="atlas-eyebrow ink-accent">Architectural Quick Facts</h3>
              <div class="loc-facts-grid">
                <div class="loc-fact-cell"><div class="atlas-eyebrow">Quarter</div><div class="loc-fact-val">${esc(d.region)}</div></div>
                <div class="loc-fact-cell"><div class="atlas-eyebrow">Social Standing</div><div class="loc-fact-val" style="color:${esc(socialCol)}">${esc(d.social)}</div></div>
                <div class="loc-fact-cell"><div class="atlas-eyebrow">Watch &amp; Security</div><div class="loc-fact-val" style="color:${esc(watchCol)}">${esc(d.watch)}</div></div>
                <div class="loc-fact-cell"><div class="atlas-eyebrow">Elevation Tier</div><div class="loc-fact-val">${esc(elevLabel)}</div></div>
              </div>
            </section>`
              : ''
          }
          ${
            v.npcs.length
              ? `<section class="loc-section"><h3 class="atlas-eyebrow ink-accent">Leadership &amp; Notable Figures</h3><div class="space-y-1.5">${renderNpcMiniList(v.npcs)}</div></section>`
              : ''
          }
          ${
            v.factions.length
              ? `<section class="loc-section"><h3 class="atlas-eyebrow ink-accent">Controlling Factions &amp; Stakes</h3><div class="flex flex-wrap gap-1.5">${renderFactionChips(v.factions, d ? d.id : null)}</div></section>`
              : ''
          }
          ${renderCanonCallout(v.canonNotes, v.scotRef)}
        </aside>
      </div>
    </div>

    <footer class="loc-modal-footer">
      <div class="loc-scot-ledger" data-scot-ref="${esc(`SCoT ${scotLedger}`)}" title="${esc(v.scotRef?.label || '')}">
        <span class="inline-flex shrink-0" style="width:14px;height:14px;">${LOC_GLYPHS.scotBook}</span>
        <span><span class="loc-scot-ledger-book">Sharn: City of Towers</span> &middot; ${esc(scotLedger)}${scotSection ? ` (${esc(scotSection)})` : ''}</span>
      </div>
      <div class="flex items-center gap-2">
        <span class="atlas-mono text-[9.5px] ink-muted hidden sm:inline">Eberron Campaign Setting (2004)</span>
        <button type="button" class="atlas-btn-solid px-3 py-1 text-[11px]" onclick="closeLocationModal()">Close</button>
      </div>
    </footer>`;
}

function renderPickerModalInnerHtml(districtId: string, rawLabel: string, keys: string[]): string {
  const d = DISTRICT_BY_ID[districtId] ?? null;
  const regColor = d ? REGION_META[d.region]?.color ?? DEFAULT_QUARTER_COLOR : DEFAULT_QUARTER_COLOR;
  const items = keys.map((k) => resolveLocation(k)).filter((l): l is LocationSummary => Boolean(l));
  const sorted = [...items.filter((p) => p.tier === 'major'), ...items.filter((p) => p.tier !== 'major')];

  return `
    <div class="loc-modal-topbar" aria-hidden="true"></div>
    <div class="loc-sheet-handle" aria-hidden="true"></div>

    <header class="loc-modal-header">
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-start gap-2.5 min-w-0">
          <span class="loc-medallion loc-medallion-lg mt-0.5" aria-hidden="true">${LOC_GLYPHS.mapPin}</span>
          <div class="min-w-0">
            <div class="atlas-eyebrow ink-accent">${sorted.length} Locations at This Pin</div>
            <h2 id="locModalTitle" class="atlas-title font-bold text-[19px] ink-primary leading-snug mt-0.5">${esc(rawLabel)}</h2>
            <p id="locModalSubtitle" class="text-[11px] ink-muted mt-0.5">${d ? `${esc(d.name)} &middot; ${esc(d.ward)} &middot; ` : ''}Choose a site to inspect</p>
          </div>
        </div>
        <button type="button" class="loc-modal-close" onclick="closeLocationModal()" aria-label="Close venue picker">${LOC_GLYPHS.closeX}</button>
      </div>
    </header>

    <div class="loc-modal-body">
      <div class="loc-picker-list" role="list">
        ${sorted
          .map((p) => {
            const isMajor = p.tier === 'major';
            const scotShort = p.scotRef?.shortLabel || 'SCoT';
            return `
            <button type="button" role="listitem" class="loc-picker-option${isMajor ? ' is-major' : ''}"
              data-loc-cat="${esc(p.catKey)}" data-loc-key="${esc(p.key)}"
              ${isMajor ? `style="--loc-quarter-color:${esc(regColor)}"` : ''}
              onclick="openLocationModal(${jsArg(p.key)}, { fromPicker: true })">
              <div class="flex items-start gap-2.5 min-w-0">
                <span class="loc-medallion mt-0.5" aria-hidden="true">${getGlyphSvg(p.catKey)}</span>
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="${isMajor ? 'atlas-title font-bold text-[14px]' : 'font-semibold text-[12.5px]'} ink-primary">${esc(p.name)}</span>
                    <span class="loc-tier-pill ${isMajor ? 'loc-tier-pill-major' : 'loc-tier-pill-minor'}">${isMajor ? 'Major' : 'Minor'}</span>
                  </div>
                  <div class="text-[11px] ink-secondary truncate mt-0.5">${esc(p.subtitle)}</div>
                  <div class="mt-1"><span class="loc-scot-pill">${LOC_GLYPHS.scotBook}<span>${esc(scotShort)}</span></span></div>
                </div>
              </div>
              <span class="loc-chevron" aria-hidden="true">${LOC_GLYPHS.chevronRight}</span>
            </button>`;
          })
          .join('')}
      </div>
    </div>

    <footer class="loc-modal-footer">
      ${
        d
          ? `<button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToDistrict(${jsArg(d.id)})">Open ${esc(d.name)} District &rarr;</button>`
          : `<span></span>`
      }
      <button type="button" class="atlas-btn-solid px-2.5 py-1 text-[11px]" onclick="closeLocationModal()">Close</button>
    </footer>`;
}

/* --------------------------------------------------------------------------
 * 5. Modal lifecycle, focus & deep links
 * ------------------------------------------------------------------------ */

function getModalDom(): { backdrop: HTMLElement | null; dialog: HTMLElement | null } {
  const backdrop = document.getElementById('locationModal');
  let dialog = document.getElementById('locationDialog');
  if (backdrop && !dialog) {
    dialog = document.createElement('div');
    dialog.id = 'locationDialog';
    dialog.className = 'loc-modal-dialog loc-modal-minor';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'locModalTitle');
    dialog.setAttribute('aria-describedby', 'locModalSubtitle');
    dialog.setAttribute('tabindex', '-1');
    backdrop.appendChild(dialog);
  }
  return { backdrop, dialog };
}

export function isLocationModalOpen(): boolean {
  const backdrop = document.getElementById('locationModal');
  return Boolean(modalRuntime.isOpen && backdrop && !backdrop.classList.contains('hidden'));
}

function captureTriggerFocus(): void {
  const backdrop = document.getElementById('locationModal');
  const active = document.activeElement as HTMLElement | null;
  if (!modalRuntime.isOpen && active && active !== document.body && (!backdrop || !backdrop.contains(active))) {
    modalRuntime.lastTriggerEl = active;
  }
}

function focusSafely(target: HTMLElement | null): void {
  if (!target) return;
  try {
    target.focus({ preventScroll: true });
  } catch {
    target.focus();
  }
}

function mountModalFrame(
  variant: ModalVariant,
  catKey: string,
  quarterColor: string | null,
  html: string,
  focusSelector: string,
  opts: { keepScroll?: boolean; keepFocus?: boolean } = {},
): boolean {
  const { backdrop, dialog } = getModalDom();
  if (!backdrop || !dialog) return false;

  hideTooltip();
  appHooks.hideSearchQuickJump();

  const bodyBefore = dialog.querySelector<HTMLElement>('.loc-modal-body');
  const prevScroll = opts.keepScroll && bodyBefore ? bodyBefore.scrollTop : 0;
  const hadFocusInside = dialog.contains(document.activeElement);

  dialog.className = `loc-modal-dialog loc-modal-${variant}`;
  dialog.setAttribute('data-variant', variant);
  dialog.setAttribute('data-loc-cat', catKey || 'landmark');
  if (quarterColor) dialog.style.setProperty('--loc-quarter-color', quarterColor);
  else dialog.style.removeProperty('--loc-quarter-color');
  dialog.innerHTML = html;

  backdrop.classList.remove('hidden');
  document.documentElement.classList.add('loc-modal-open');

  modalRuntime.isOpen = true;
  modalRuntime.variant = variant;

  const bodyEl = dialog.querySelector<HTMLElement>('.loc-modal-body');
  if (bodyEl) bodyEl.scrollTop = prevScroll;

  if (!opts.keepFocus || !hadFocusInside || !dialog.contains(document.activeElement)) {
    const targetFocus =
      dialog.querySelector<HTMLElement>(focusSelector) ?? dialog.querySelector<HTMLElement>('.loc-modal-close') ?? dialog;
    focusSafely(targetFocus);
  }
  return true;
}

/** Parse a synthesized deep-link key: `tower::<districtId>::<name>` / `building::<districtId>::<name>`. */
export function parseSynthesizedKey(str: unknown): SynthContext | null {
  if (typeof str !== 'string') return null;
  const m = str.match(/^(tower|building)::([a-z0-9-]+)::([\s\S]+)$/);
  if (!m) return null;
  return { kind: m[1] as CensusItemKind, districtId: m[2], name: m[3] };
}

function quarterColorFor(d: District | null): string {
  return (d && REGION_META[d.region]?.color) || DEFAULT_QUARTER_COLOR;
}

/** Paint the Major dossier frame; when the dossier is not yet loaded, fetch it lazily. */
function mountMajor(loc: LocationSummary, seq: number, repaint: boolean): boolean {
  const cached = modalRuntime.activeKey === loc.key ? modalRuntime.dossier : null;
  const view = buildLocationView(loc, cached ?? undefined);
  const ok = mountModalFrame('major', view.catKey, quarterColorFor(view.district), renderMajorModalInnerHtml(view), '.loc-modal-close', {
    keepScroll: repaint,
    keepFocus: repaint,
  });
  if (!ok || cached) return ok;

  void loadMajorDossier(loc.key)
    .catch((err: unknown) => {
      console.error(`Atlas of Sharn: failed to load Major dossier "${loc.key}"`, err);
      return null;
    })
    .then((dossier) => {
      // Stale guard: a newer open/close happened while the chunk was in flight.
      if (seq !== openSeq || !modalRuntime.isOpen || modalRuntime.activeKey !== loc.key) return;
      modalRuntime.dossier = dossier;
      const full = buildLocationView(loc, dossier);
      mountModalFrame('major', full.catKey, quarterColorFor(full.district), renderMajorModalInnerHtml(full), '.loc-modal-close', {
        keepScroll: true,
        keepFocus: true,
      });
    });
  return ok;
}

/**
 * Open a canonical location (Minor or Major) or a synthesized tower/building
 * key. Major Locations open instantly with their overview and fill in the
 * lazily loaded institutional dossier when the chunk arrives.
 */
export function openLocationModal(keyOrLoc: string | LocationSummary | null | undefined, opts: OpenLocationOpts = {}): boolean {
  if (!keyOrLoc) return false;

  if (typeof keyOrLoc === 'string') {
    const synth = parseSynthesizedKey(keyOrLoc);
    if (synth) return openSynthesizedLocationModal(synth.kind, synth.districtId, synth.name, opts);
  }

  const loc = typeof keyOrLoc === 'string' ? resolveLocation(keyOrLoc) : resolveLocation(keyOrLoc.key);
  if (!loc) return false;

  captureTriggerFocus();
  const seq = ++openSeq;
  const repaint = modalRuntime.isOpen && modalRuntime.activeKey === loc.key;

  const fromPicker = Boolean(opts.fromPicker);
  if (!fromPicker && !opts.preservePicker) modalRuntime.lastPicker = null;
  modalRuntime.fromPicker = fromPicker;
  if (modalRuntime.activeKey !== loc.key) modalRuntime.dossier = null;
  modalRuntime.activeKey = loc.key;
  modalRuntime.synthesized = null;
  state.activeLocationKey = loc.key;

  if (opts.selectDistrict && DISTRICT_BY_ID[loc.districtId]) {
    appHooks.selectDistrict(loc.districtId, Boolean(opts.jumpStratum));
  }

  if (loc.tier === 'major') return mountMajor(loc, seq, repaint);

  const view = buildLocationView(loc);
  return mountModalFrame('minor', view.catKey, null, renderMinorModalInnerHtml(view), '.loc-modal-close', {
    keepScroll: repaint,
    keepFocus: repaint,
  });
}

export function openLocationByVenue(districtId: string, venueName: string, opts: OpenLocationOpts = {}): boolean {
  if (!districtId || !venueName) return false;
  const rec = resolveVenue(districtId, venueName);
  return rec ? openLocationModal(rec.key, opts) : false;
}

export function openSynthesizedLocationModal(
  kind: CensusItemKind,
  districtId: string,
  name: string,
  opts: OpenLocationOpts = {},
): boolean {
  const normKind: CensusItemKind = kind === 'tower' ? 'tower' : 'building';
  const view = buildSynthesizedView(normKind, districtId, name);
  if (!view) return false;

  captureTriggerFocus();
  openSeq++;
  const repaint = modalRuntime.isOpen && modalRuntime.activeKey === view.key;
  modalRuntime.fromPicker = false;
  modalRuntime.lastPicker = null;
  modalRuntime.activeKey = view.key;
  modalRuntime.dossier = null;
  modalRuntime.synthesized = { kind: normKind, districtId, name: view.name };
  state.activeLocationKey = view.key;

  if (opts.selectDistrict && DISTRICT_BY_ID[districtId]) {
    appHooks.selectDistrict(districtId, Boolean(opts.jumpStratum));
  }
  return mountModalFrame('minor', view.catKey, null, renderMinorModalInnerHtml(view), '.loc-modal-close', {
    keepScroll: repaint,
    keepFocus: repaint,
  });
}

/** Tower pill / building chip click: bound canonical record when one exists, else a synthesized plate. */
export function openTowerOrBuildingModal(
  kind: CensusItemKind,
  districtId: string,
  name: string,
  opts: OpenLocationOpts = {},
): boolean {
  if (!districtId || !name) return false;
  const normKind: CensusItemKind = kind === 'tower' ? 'tower' : 'building';
  const cleanItem = String(name).trim();
  if (!isCensusMember(normKind, DISTRICT_BY_ID[districtId], cleanItem)) return false;
  const bound = resolveTowerOrBuilding(normKind, districtId, cleanItem);
  if (bound) return openLocationModal(bound.key, opts);
  return openSynthesizedLocationModal(normKind, districtId, cleanItem, opts);
}

/** Map pin click: one target opens its modal, two or more open the Pin Picker. */
export function openLocationByMapPin(districtId: string, rawLabel: string): boolean {
  const district = DISTRICT_BY_ID[districtId];
  if (!district) return false;

  // Sync background district context without forcing the mobile drawer over the modal.
  if (state.selectedId !== districtId) {
    state.selectedId = districtId;
    state.selectedRegion = district.region;
    state.rumorOffset = 0;
    appHooks.renderAll();
  }

  const keys = resolvePinTargets(districtId, rawLabel);
  if (keys.length === 0) {
    appHooks.selectDistrict(districtId, false);
    return false;
  }
  if (keys.length === 1) {
    modalRuntime.lastPicker = null;
    return openLocationModal(keys[0], { fromPicker: false });
  }

  captureTriggerFocus();
  openSeq++;
  const repaint = modalRuntime.isOpen && modalRuntime.variant === 'picker';
  modalRuntime.lastPicker = { districtId, rawLabel, keys };
  modalRuntime.fromPicker = false;
  modalRuntime.activeKey = null;
  modalRuntime.dossier = null;
  modalRuntime.synthesized = null;
  state.activeLocationKey = null;

  const first = resolveLocation(keys[0]);
  return mountModalFrame('picker', first?.catKey ?? 'landmark', null, renderPickerModalInnerHtml(districtId, rawLabel, keys), '.loc-picker-option', {
    keepFocus: repaint,
  });
}

export function reopenLastLocationPicker(): boolean {
  if (!modalRuntime.lastPicker) return false;
  const { districtId, rawLabel } = modalRuntime.lastPicker;
  // Opening the picker afresh should not steal the original opener.
  return openLocationByMapPin(districtId, rawLabel);
}

export function closeLocationModal(opts: { skipFocusRestore?: boolean } = {}): void {
  openSeq++;
  const { backdrop, dialog } = getModalDom();
  if (backdrop) backdrop.classList.add('hidden');
  if (dialog) dialog.innerHTML = '';
  document.documentElement.classList.remove('loc-modal-open');

  const triggerToRestore = modalRuntime.lastTriggerEl;
  modalRuntime.isOpen = false;
  modalRuntime.variant = null;
  modalRuntime.activeKey = null;
  modalRuntime.dossier = null;
  modalRuntime.synthesized = null;
  modalRuntime.fromPicker = false;
  modalRuntime.lastTriggerEl = null;
  state.activeLocationKey = null;

  try {
    if (window.history?.replaceState && /^https?:/.test(window.location.protocol || '')) {
      const url = new URL(window.location.href);
      if (url.searchParams.has('loc') || url.searchParams.has('location')) {
        url.searchParams.delete('loc');
        url.searchParams.delete('location');
        window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      }
    }
  } catch {
    /* sandboxed iframe: leave the address bar alone */
  }

  if (!opts.skipFocusRestore && triggerToRestore?.isConnected) focusSafely(triggerToRestore);
}

/** Re-render the open modal in place (e.g. after a folio toggle or theme change). */
export function renderCurrentLocationModal(): void {
  if (!modalRuntime.isOpen) return;
  if (modalRuntime.variant === 'picker' && modalRuntime.lastPicker) {
    openLocationByMapPin(modalRuntime.lastPicker.districtId, modalRuntime.lastPicker.rawLabel);
    return;
  }
  if (modalRuntime.synthesized) {
    const { kind, districtId, name } = modalRuntime.synthesized;
    if (!openSynthesizedLocationModal(kind, districtId, name)) closeLocationModal();
    return;
  }
  if (modalRuntime.activeKey) {
    const ok = openLocationModal(modalRuntime.activeKey, { fromPicker: modalRuntime.fromPicker, preservePicker: true });
    if (!ok) closeLocationModal();
  }
}

export function toggleFolioFromLocationModal(districtId: string): void {
  if (!districtId) return;
  appHooks.toggleFolioItem('districts', districtId);
  renderCurrentLocationModal();
}

/* --------------------------------------------------------------------------
 * 6. Cross-navigation & share links
 * ------------------------------------------------------------------------ */

export function jumpFromLocationModalToDistrict(districtId: string): void {
  closeLocationModal({ skipFocusRestore: true });
  if (districtId && DISTRICT_BY_ID[districtId]) appHooks.selectDistrict(districtId, true);
}

export function jumpFromLocationModalToMap(districtId: string): void {
  closeLocationModal({ skipFocusRestore: true });
  if (!districtId || !DISTRICT_BY_ID[districtId]) return;
  appHooks.selectDistrict(districtId, true);
  appHooks.focusOnPlateau(districtId);
  if (window.innerWidth < 1024 && state.drawerOpen) appHooks.toggleDrawer(false);
}

export function jumpFromLocationModalToFaction(factionId: string): void {
  closeLocationModal({ skipFocusRestore: true });
  if (factionId && FACTION_BY_ID[factionId]) appHooks.openFactionDossier(factionId, true);
}

export function jumpFromLocationModalToWeb(factionOrLocKey: string): void {
  closeLocationModal({ skipFocusRestore: true });
  let fid: string | null = null;
  if (factionOrLocKey && FACTION_BY_ID[factionOrLocKey]) {
    fid = factionOrLocKey;
  } else {
    const loc = resolveLocation(factionOrLocKey);
    fid = loc?.factionIds.find((id) => FACTION_BY_ID[id]) ?? null;
  }
  if (!fid) return;
  const preferBoard = !DRAGONMARKED_HOUSE_IDS.has(fid) || SHARN_CITY_HOUSE_IDS.has(fid) ? 'city' : 'houses';
  appHooks.openPowerWebForFaction(fid, preferBoard);
}

export function jumpFromLocationModalToNpc(npcId: string): void {
  closeLocationModal({ skipFocusRestore: true });
  const npc = npcId ? NPC_BY_ID[npcId] : undefined;
  if (!npc) return;
  revealNpcCard(npc.id, npc.districtId);
}

/** Select an NPC's district and expand their citizen card in the dossier. */
export function revealNpcCard(npcId: string, districtId: string): void {
  appHooks.hideSearchQuickJump();
  appHooks.selectDistrict(districtId, true);
  window.setTimeout(() => {
    const card = document.querySelector<HTMLDetailsElement>(`#panelDetail details[data-npc-id="${CSS.escape(npcId)}"]`);
    if (card) {
      card.open = true;
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, 30);
}

export function getShareableLocationUrl(locKey: string): string {
  const here = window.location;
  const base = /^https?:/.test(here.protocol || '') ? `${here.origin}${here.pathname}` : 'index.html';
  const params = new URLSearchParams();
  const synth = parseSynthesizedKey(locKey);
  const districtId = synth
    ? buildSynthesizedView(synth.kind, synth.districtId, synth.name)?.districtId
    : resolveLocation(locKey)?.districtId;
  const did = districtId || state.selectedId;
  if (did) params.set('district', did);
  if (locKey) params.set('loc', locKey);
  if (state.theme === 'dark') params.set('theme', 'dark');
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

/** Copy a share link with "Copied Link" / prompt fallback (sandboxed Google Sites iframes). */
export function copyTextWithFeedback(url: string, btnEl: HTMLElement | null | undefined, promptLabel: string): void {
  const showStatus = (label: string) => {
    if (!btnEl) return;
    const orig = btnEl.dataset.origLabel || btnEl.textContent || '';
    btnEl.dataset.origLabel = orig;
    btnEl.textContent = label;
    window.setTimeout(() => {
      btnEl.textContent = orig;
    }, 1600);
  };
  const handleFallback = () => {
    if (btnEl) btnEl.title = url;
    showStatus('Copy Failed');
    if (typeof window.prompt === 'function') window.prompt(promptLabel, url);
  };
  try {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).then(() => showStatus('Copied Link'), handleFallback);
      return;
    }
  } catch {
    /* fall through */
  }
  handleFallback();
}

export function copyLocationShareLink(locKey: string, btnEl?: HTMLElement | null): void {
  copyTextWithFeedback(getShareableLocationUrl(locKey), btnEl, 'Copy shareable location link:');
}

/** Resolve and open a startup `?loc=` / `?location=` deep link. */
export function handleInitialLocationDeepLink(params: URLSearchParams | null | undefined): boolean {
  if (!params) return false;
  const rawParam = params.get('loc') || params.get('location');
  if (!rawParam) return false;

  const synth = parseSynthesizedKey(rawParam);
  if (synth) {
    const view = buildSynthesizedView(synth.kind, synth.districtId, synth.name);
    if (!view) return false;
    appHooks.selectDistrict(view.districtId, true);
    return openSynthesizedLocationModal(synth.kind, synth.districtId, synth.name);
  }

  const loc = resolveLocation(rawParam);
  if (!loc) return false;
  if (DISTRICT_BY_ID[loc.districtId]) appHooks.selectDistrict(loc.districtId, true);
  return openLocationModal(loc.key);
}

/* --------------------------------------------------------------------------
 * 7. Focus trap, Escape priority, picker arrows & backdrop click
 * ------------------------------------------------------------------------ */

function getFocusableInside(container: HTMLElement): HTMLElement[] {
  const nodes = container.querySelectorAll<HTMLElement>(
    'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
  );
  return Array.from(nodes).filter((el) => el.offsetParent !== null || el === document.activeElement);
}

let listenersBound = false;

export function initLocationModalListeners(): void {
  if (listenersBound) return;
  listenersBound = true;

  // Capture phase: Escape closes #locationModal before the folio or search react.
  window.addEventListener(
    'keydown',
    (e: KeyboardEvent) => {
      if (!modalRuntime.isOpen) return;
      const { backdrop, dialog } = getModalDom();
      if (!backdrop || backdrop.classList.contains('hidden') || !dialog) {
        modalRuntime.isOpen = false;
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeLocationModal();
        return;
      }

      if (e.key === 'Tab') {
        const focusables = getFocusableInside(dialog);
        if (!focusables.length) {
          e.preventDefault();
          dialog.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (e.shiftKey) {
          if (active === first || !dialog.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialog.contains(active)) {
          e.preventDefault();
          first.focus();
        }
        return;
      }

      if (modalRuntime.variant === 'picker' && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
        const options = Array.from(dialog.querySelectorAll<HTMLElement>('.loc-picker-option'));
        if (!options.length) return;
        e.preventDefault();
        const curIdx = options.indexOf(document.activeElement as HTMLElement);
        const nextIdx =
          e.key === 'ArrowDown'
            ? curIdx < 0
              ? 0
              : (curIdx + 1) % options.length
            : curIdx <= 0
              ? options.length - 1
              : curIdx - 1;
        options[nextIdx].focus();
      }
    },
    true,
  );

  const { backdrop } = getModalDom();
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeLocationModal();
  });
}
