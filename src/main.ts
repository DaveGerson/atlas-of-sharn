/* ==========================================================================
 * Atlas of Sharn — application entry point
 *
 *  1. Loads the editorial stylesheet (Tailwind + tokens + location modals).
 *  2. Imports the four SVG views (they self-register their renderers).
 *  3. Registers the drawer, modal, folio, navigation & spotlight hooks.
 *  4. Publishes every handler referenced by inline `on*` attributes (in
 *     index.html and in template HTML strings) onto `window`.
 *  5. Exposes `window.__ATLAS__` for scripts/chrome_audit.mjs.
 *  6. Boots from URL params: ?view= ?board= ?district= ?faction= ?link=
 *     ?loc= / ?location= ?theme= ?embed= ?folio=. A legacy ?dm=1 from an old
 *     bookmark is ignored: everything is already open canon.
 * ========================================================================== */

import './styles/main.css';

import type { AtlasView, AtlasWindowHandlers, PowerWebLinkKey } from './types/atlas';
import { DISTRICTS, DISTRICT_BY_ID } from './data/districts';
import { DRAGONMARKED_HOUSE_IDS, FACTIONS, FACTION_BY_ID, SHARN_CITY_HOUSE_IDS } from './data/factions';
import { NPCS } from './data/npcs';
import { POWER_WEB_LINKS } from './data/power-web';
import { LOCATIONS, loadMajorDossier } from './data/locations-index';
import {
  IS_EMBEDDED,
  THEME_STORAGE_KEY,
  copyDistrictShareLink,
  loadFolioState,
  openStandaloneTab,
  safeStorageGet,
  state,
} from './state/store';
import { registerHooks } from './state/hooks';
import { applyTheme, hideTooltip, initTooltipGuards, toggleTheme } from './utils/dom';
import { buildLocationIndex } from './utils/selectors';

import {
  initMetroInteractions,
  filterMetroLine,
  resetMetroTransform,
  spotlightRegion,
  zoomMetro,
} from './views/metro-map';
import {
  initMapInteractions,
  resetMapTransform,
  setStratum,
  toggleMapIcons,
  toggleTransitOverlay,
  zoomMap,
} from './views/plateau-map';
import { setElevationOverlay } from './views/cutaway';
import {
  focusWebFaction,
  getWebStateCache,
  openPowerWebForFaction,
  selectWebLink,
  setWebBoard,
  setWebFilter,
} from './views/power-web';
import {
  changeLens,
  clearFactionSpotlight,
  clearSearch,
  closeFactionDossier,
  cycleDistrictRumors,
  focusOnPlateau,
  handleSearch,
  hideSearchQuickJump,
  jumpSearchItem,
  openCodexView,
  openFactionDossier,
  openRegionDossier,
  populateHolidayDropdown,
  renderAll,
  renderCodex,
  renderDirectory,
  renderDistrictDetail,
  renderFactionSpotlightBanner,
  renderHolidayBanner,
  renderRegionLore,
  renderSearchQuickJump,
  selectDistrict,
  setActiveHoliday,
  setCodexFilter,
  setCodexLocationSub,
  setCodexMode,
  setCodexPurse,
  setCommunitySpotlight,
  setFactionSpotlight,
  switchDrawerTab,
  switchView,
  toggleDrawer,
} from './views/drawer';
import {
  closeLocationModal,
  copyLocationShareLink,
  handleInitialLocationDeepLink,
  initLocationModalListeners,
  isLocationModalOpen,
  jumpFromLocationModalToDistrict,
  jumpFromLocationModalToFaction,
  jumpFromLocationModalToMap,
  jumpFromLocationModalToNpc,
  jumpFromLocationModalToWeb,
  openLocationByMapPin,
  openLocationByVenue,
  openLocationModal,
  openTowerOrBuildingModal,
  reopenLastLocationPicker,
  toggleFolioFromLocationModal,
} from './views/location-modals';
import {
  clearFolio,
  closeFolioModal,
  downloadFolioMarkdown,
  loadGazetteerPreset,
  openFolioModal,
  openGazetteerVolume,
  renderFolioContent,
  toggleFolioItem,
  updateFolioBadge,
} from './views/folio';

/* --------------------------------------------------------------------------
 * 1. Hook registry (views already self-registered their renderers on import)
 * ------------------------------------------------------------------------ */

registerHooks({
  selectDistrict,
  focusOnPlateau,
  openRegionDossier,
  openFactionDossier,
  openCodexView,
  switchView,
  switchDrawerTab,
  toggleDrawer,

  setFactionSpotlight,
  setCommunitySpotlight,
  clearFactionSpotlight,
  setActiveHoliday,
  hideSearchQuickJump,
  clearSearch,

  openLocationModal: (key, opts) => void openLocationModal(key, opts),
  openLocationByVenue: (did, name, opts) => void openLocationByVenue(did, name, opts),
  openLocationByMapPin: (did, label) => void openLocationByMapPin(did, label),
  openTowerOrBuildingModal: (kind, did, name, opts) => void openTowerOrBuildingModal(kind, did, name, opts),
  closeLocationModal: () => closeLocationModal(),

  toggleFolioItem,
  openFolioModal,
  closeFolioModal,
  renderFolioContent,
  updateFolioBadge,

  renderDistrictDetail,
  renderRegionLore,
  renderDirectory,
  renderCodex,
  renderFactionSpotlightBanner,
  renderHolidayBanner,
  renderAll,
});

/* --------------------------------------------------------------------------
 * 2. Inline-handler bridge (ES modules do not leak to window)
 * ------------------------------------------------------------------------ */

/** Handlers referenced by static `on*` attributes in index.html. */
const shellHandlers = {
  switchView,
  handleSearch,
  renderSearchQuickJump,
  clearSearch,
  changeLens,
  setActiveHoliday,
  openFolioModal,
  closeFolioModal,
  toggleTheme,
  openStandaloneTab,
  toggleDrawer,
  zoomMetro,
  resetMetroTransform,
  setStratum,
  zoomMap,
  resetMapTransform,
  toggleTransitOverlay,
  toggleMapIcons,
  setWebBoard,
  switchDrawerTab,
  selectDistrict,
  openCodexView,
  openFactionDossier,
  openGazetteerVolume,
  loadGazetteerPreset,
  downloadFolioMarkdown,
  clearFolio,
} satisfies AtlasWindowHandlers;

/** Handlers referenced by dynamic template HTML (drawer, codex, modals, folio). */
const templateHandlers = {
  focusOnPlateau,
  openRegionDossier,
  openPowerWebForFaction,
  setFactionSpotlight,
  setCommunitySpotlight,
  clearFactionSpotlight,
  closeFactionDossier,
  setCodexMode,
  setCodexLocationSub,
  setCodexPurse,
  setCodexFilter,
  cycleDistrictRumors,
  toggleFolioItem,
  copyDistrictShareLink,
  jumpSearchItem,
  hideSearchQuickJump,
  filterMetroLine,
  spotlightRegion,
  setElevationOverlay,
  setWebFilter,
  focusWebFaction,
  selectWebLink,
  openLocationModal,
  openLocationByVenue,
  openLocationByMapPin,
  openTowerOrBuildingModal,
  reopenLastLocationPicker,
  closeLocationModal,
  copyLocationShareLink,
  toggleFolioFromLocationModal,
  jumpFromLocationModalToDistrict,
  jumpFromLocationModalToMap,
  jumpFromLocationModalToFaction,
  jumpFromLocationModalToWeb,
  jumpFromLocationModalToNpc,
};

Object.assign(window, shellHandlers, templateHandlers);

/** Runtime inspection handle for scripts/chrome_audit.mjs and the console. */
const atlasInspectionHandle = {
  state,
  DISTRICTS,
  FACTIONS,
  NPCS,
  LOCATIONS,
  POWER_WEB_LINKS,
  getWebStateCache,
  loadMajorDossier,
};

declare global {
  interface Window {
    __ATLAS__: typeof atlasInspectionHandle;
  }
}

window.__ATLAS__ = atlasInspectionHandle;

/* --------------------------------------------------------------------------
 * 3. Keyboard shortcuts
 * ------------------------------------------------------------------------ */

function isModalOpen(id: string): boolean {
  const node = document.getElementById(id);
  return Boolean(node && !node.classList.contains('hidden'));
}

let shortcutsBound = false;

export function initKeyboardShortcuts(): void {
  if (shortcutsBound) return;
  shortcutsBound = true;

  window.addEventListener('keydown', (e: KeyboardEvent) => {
    const target = e.target as HTMLElement | null;
    const tag = target?.tagName ? target.tagName.toLowerCase() : '';
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || Boolean(target?.isContentEditable);

    if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) {
      // Never steal focus out of an open dialog.
      if (isModalOpen('locationModal') || isModalOpen('folioModal')) return;
      e.preventDefault();
      (document.getElementById('searchInput') as HTMLInputElement | null)?.focus();
      return;
    }

    if (e.key === 'Escape') {
      hideSearchQuickJump();
      // #locationModal handles Escape first in its own capture-phase listener.
      if (isLocationModalOpen()) {
        closeLocationModal();
      } else if (isModalOpen('folioModal')) {
        closeFolioModal();
      } else if (state.searchQuery) {
        clearSearch();
      }
    }
  });

  document.addEventListener('click', (e) => {
    const pop = document.getElementById('searchResultsPop');
    const inp = document.getElementById('searchInput');
    if (!pop || pop.classList.contains('hidden')) return;
    const t = e.target as Node | null;
    if (t !== inp && !(t && pop.contains(t))) hideSearchQuickJump();
  });
}

/* --------------------------------------------------------------------------
 * 4. URL bootstrap
 * ------------------------------------------------------------------------ */

const ATLAS_VIEWS: readonly AtlasView[] = ['metro', 'map', 'elevation', 'web'];

const isCityBoardFaction = (fid: string): boolean => !DRAGONMARKED_HOUSE_IDS.has(fid) || SHARN_CITY_HOUSE_IDS.has(fid);

function applyUrlState(params: URLSearchParams): void {
  const dParam = params.get('district');
  if (dParam && DISTRICT_BY_ID[dParam]) {
    state.selectedId = dParam;
    state.selectedRegion = DISTRICT_BY_ID[dParam].region;
    state.stratum = DISTRICT_BY_ID[dParam].stratum;
  }

  const fParam = params.get('faction') || params.get('webFocus');
  if (fParam && FACTION_BY_ID[fParam]) state.webFocusId = fParam;

  const bParam = params.get('board');
  if (bParam === 'houses' || bParam === 'city') {
    state.webBoard = bParam;
  } else if (state.webFocusId && DRAGONMARKED_HOUSE_IDS.has(state.webFocusId)) {
    state.webBoard = 'houses';
  }

  const lParam = params.get('link');
  if (lParam && POWER_WEB_LINKS[lParam]) {
    const pair = lParam.split(':')[0].split('--');
    if (pair.length === 2 && FACTION_BY_ID[pair[0]] && FACTION_BY_ID[pair[1]]) {
      state.webSelectedLink = lParam as PowerWebLinkKey;
      if (!bParam && DRAGONMARKED_HOUSE_IDS.has(pair[0]) && DRAGONMARKED_HOUSE_IDS.has(pair[1])) {
        state.webBoard = 'houses';
      }
      if (state.webFocusId && !pair.includes(state.webFocusId)) state.webFocusId = null;
    }
  }

  if (state.webFocusId) {
    const onResolvedBoard =
      state.webBoard === 'houses' ? DRAGONMARKED_HOUSE_IDS.has(state.webFocusId) : isCityBoardFaction(state.webFocusId);
    if (!onResolvedBoard) state.webFocusId = null;
  }
}

function boot(): void {
  try {
    const params = new URLSearchParams(window.location.search);
    // Note: a legacy `?dm=1` is deliberately ignored; there is no DM mode.

    if (IS_EMBEDDED) {
      document.documentElement.classList.add('atlas-embedded');
      const fsBtn = document.getElementById('btnOpenFullscreen');
      if (fsBtn && /^https?:/.test(window.location.protocol || '')) fsBtn.classList.remove('hidden');
    }

    const savedTheme = safeStorageGet(THEME_STORAGE_KEY);
    const tParam = params.get('theme');
    const initTheme =
      tParam === 'dark' || tParam === 'light' ? tParam : savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light';
    applyTheme(initTheme, false);

    initKeyboardShortcuts();
    initTooltipGuards();
    initLocationModalListeners();
    window.addEventListener('blur', hideTooltip);

    applyUrlState(params);

    buildLocationIndex();
    loadFolioState();
    initMetroInteractions();
    initMapInteractions();
    populateHolidayDropdown();
    renderAll();

    const vParam = params.get('view') as AtlasView | null;
    switchView(vParam && ATLAS_VIEWS.includes(vParam) ? vParam : state.view || 'map');

    if (params.get('folio') === '1') {
      const customTotal =
        state.folio.regions.length + state.folio.districts.length + state.folio.factions.length + state.folio.npcs.length;
      if (customTotal === 0 && state.folioVolume === 'custom') openGazetteerVolume('governance-law');
      else openFolioModal();
    }

    handleInitialLocationDeepLink(params);
  } catch (err) {
    console.error('Atlas of Sharn startup error:', err);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
