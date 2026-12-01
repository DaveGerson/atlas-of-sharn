/* ==========================================================================
 * Atlas of Sharn — runtime state, storage, folio persistence & share links
 *
 * One open edition: there is no DM/Player mode. Every faction, citizen,
 * location and Power Web bond is always visible.
 * ========================================================================== */

import type { AtlasState, FolioItemType, FolioState, RegionName } from '../types/atlas';
import { DISTRICT_BY_ID } from '../data/districts';
import { FACTION_BY_ID } from '../data/factions';
import { NPC_BY_ID } from '../data/npcs';
import { REGION_LORE } from '../data/regions';
import { appHooks } from './hooks';

/* --------------------------------------------------------------------------
 * Runtime UI state (single mutable object shared by every module)
 * ------------------------------------------------------------------------ */

export const state: AtlasState = {
  theme: 'light',
  view: 'map',
  stratum: 'upper',
  lens: 'region',
  selectedId: 'university-district',
  selectedRegion: 'Menthis Plateau',
  metroFilterRegion: 'all',
  showTransitOverlay: true,
  showMapIcons: true,
  searchQuery: '',
  drawerTab: 'detail',
  drawerOpen: false,

  codexMode: 'factions',
  codexLocationSub: 'needs',
  codexPurse: 'all',
  codexFilter: 'all',
  selectedFactionId: null,
  activeFactionId: null,
  activeCommunityId: null,
  activeHolidayId: '',
  rumorOffset: 0,

  webBoard: 'city',
  webFilter: 'all',
  webFocusId: null,
  webSelectedLink: null,

  elevationOverlay: 'strata',

  folio: { regions: [], districts: [], factions: [], npcs: [] },
  folioVolume: 'custom',

  activeLocationKey: null,

  metroZoom: 1,
  metroPanX: 0,
  metroPanY: 0,
  metroDragging: false,
  metroDragStartX: 0,
  metroDragStartY: 0,
  metroDragMoved: false,

  zoom: 1,
  panX: 0,
  panY: 0,
  isDragging: false,
  dragStartX: 0,
  dragStartY: 0,
  mapDragMoved: false,
};

/* --------------------------------------------------------------------------
 * Storage keys & embed detection
 * ------------------------------------------------------------------------ */

export const THEME_STORAGE_KEY = 'sharn_atlas_theme';
export const FOLIO_STORAGE_KEY = 'sharn_canon_folio_v1';

/** True inside an iframe (e.g. Google Sites embed) or with `?embed=1`. */
export const IS_EMBEDDED: boolean = (() => {
  try {
    const p = new URLSearchParams(typeof window !== 'undefined' && window.location ? window.location.search : '');
    if (p.get('embed') === '1') return true;
    return typeof window !== 'undefined' && window.self !== window.top;
  } catch {
    return true;
  }
})();

/** In-memory fallback for sandboxed iframes where `localStorage` throws. */
const MEMORY_STORAGE_FALLBACK = new Map<string, string>();

export function safeStorageGet(key: string): string | null {
  try {
    if (typeof localStorage !== 'undefined' && localStorage) {
      const v = localStorage.getItem(key);
      if (v !== null) return v;
    }
  } catch {
    /* storage blocked: fall through to memory */
  }
  return MEMORY_STORAGE_FALLBACK.get(key) ?? null;
}

export function safeStorageSet(key: string, value: string): void {
  MEMORY_STORAGE_FALLBACK.set(key, String(value));
  try {
    if (typeof localStorage !== 'undefined' && localStorage) {
      localStorage.setItem(key, String(value));
    }
  } catch {
    /* storage blocked: memory copy still holds it */
  }
}

/* --------------------------------------------------------------------------
 * Gazetteer folio persistence
 * ------------------------------------------------------------------------ */

const FOLIO_VALIDATORS: Record<FolioItemType, (id: string) => boolean> = {
  regions: (id) => Boolean(REGION_LORE[id as RegionName]),
  districts: (id) => Boolean(DISTRICT_BY_ID[id]),
  factions: (id) => Boolean(FACTION_BY_ID[id]),
  npcs: (id) => Boolean(NPC_BY_ID[id]),
};

function cleanIds(raw: unknown, type: FolioItemType): string[] {
  if (!Array.isArray(raw)) return [];
  const valid = FOLIO_VALIDATORS[type];
  return raw.filter((id): id is string => typeof id === 'string' && valid(id));
}

/** Restore `state.folio` from storage (unknown ids are dropped), then refresh the badge. */
export function loadFolioState(): void {
  try {
    const raw = safeStorageGet(FOLIO_STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && Array.isArray((parsed as { districts?: unknown }).districts)) {
        const p = parsed as Record<string, unknown>;
        state.folio = {
          regions: cleanIds(p.regions, 'regions') as RegionName[],
          districts: cleanIds(p.districts, 'districts'),
          factions: cleanIds(p.factions, 'factions'),
          npcs: cleanIds(p.npcs, 'npcs'),
        };
      }
    }
  } catch {
    /* corrupt JSON: keep the empty folio */
  }
  appHooks.updateFolioBadge();
}

/** Persist `state.folio`, then refresh the badge. */
export function saveFolioState(): void {
  try {
    safeStorageSet(FOLIO_STORAGE_KEY, JSON.stringify(state.folio));
  } catch {
    /* ignore */
  }
  appHooks.updateFolioBadge();
}

export function isInFolio(type: FolioItemType, id: string): boolean {
  const list = state.folio[type] as string[] | undefined;
  return Array.isArray(list) && list.includes(id);
}

/** Number of saved folio entries that still resolve to canonical records. */
export function getFolioTotal(folio: FolioState = state.folio): number {
  return (Object.keys(FOLIO_VALIDATORS) as FolioItemType[]).reduce(
    (sum, type) => sum + (folio[type] as string[]).filter(FOLIO_VALIDATORS[type]).length,
    0,
  );
}

/* --------------------------------------------------------------------------
 * Share links & standalone tab
 * ------------------------------------------------------------------------ */

/** Deep link that restores view, Power Web board, district and theme. */
export function getShareableAtlasUrl(districtId?: string | null): string {
  const loc = typeof window !== 'undefined' && window.location ? window.location : null;
  const base = loc && /^https?:/.test(loc.protocol || '') ? `${loc.origin}${loc.pathname}` : 'index.html';
  const params = new URLSearchParams();
  if (state.view && state.view !== 'map') params.set('view', state.view);
  if (state.view === 'web' && state.webBoard === 'houses') params.set('board', 'houses');
  const did = districtId || state.selectedId;
  if (did) params.set('district', did);
  if (state.theme === 'dark') params.set('theme', 'dark');
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

export function openStandaloneTab(): void {
  const url = getShareableAtlasUrl();
  if (typeof window !== 'undefined' && window.open) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

/** Copy a district deep link; flashes the button label, falls back to `prompt()`. */
export function copyDistrictShareLink(districtId: string, btnEl?: HTMLElement | null): void {
  const url = getShareableAtlasUrl(districtId);
  const showStatus = (label: string): void => {
    if (!btnEl) return;
    const orig = btnEl.dataset.origLabel || btnEl.textContent || '';
    btnEl.dataset.origLabel = orig;
    btnEl.textContent = label;
    setTimeout(() => {
      btnEl.textContent = orig;
    }, 1600);
  };
  const handleFallback = (): void => {
    if (btnEl) btnEl.title = url;
    showStatus('Copy Failed');
    if (typeof window !== 'undefined' && typeof window.prompt === 'function') {
      window.prompt('Copy shareable link:', url);
    }
  };
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(url)
        .then(() => showStatus('Copied Link'))
        .catch(handleFallback);
      return;
    }
  } catch {
    /* clipboard API blocked */
  }
  handleFallback();
}
