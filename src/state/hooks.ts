/* ==========================================================================
 * Atlas of Sharn — cross-module hook registry
 *
 * Views and drawer panels call each other a lot (a metro station opens the
 * district dossier, a dossier chip focuses the Power Web, and so on). Direct
 * imports between those modules would form cycles, so they call through
 * `appHooks` instead.
 *
 * Every hook starts as a safe no-op. View modules register their own
 * renderers when they load (see the bottom of each `src/views/*.ts`), and
 * `src/main.ts` registers the drawer, modal and folio hooks:
 *
 *   registerHooks({ selectDistrict, renderDistrictDetail, ... });
 * ========================================================================== */

import type {
  AtlasView,
  CensusItemKind,
  CodexLocationSub,
  CodexMode,
  DrawerTab,
  FolioItemType,
  RegionName,
  WebBoard,
} from '../types/atlas';

/** Options accepted by the location-modal openers. */
export interface LocationModalOpenOptions {
  /** Also select the venue's district in the drawer. */
  selectDistrict?: boolean;
  /** When selecting the district, jump the Plateau Map to its stratum. */
  jumpStratum?: boolean;
}

export interface AppHooks {
  /* — navigation & selection — */
  selectDistrict(id: string, jumpStratum?: boolean): void;
  focusOnPlateau(id: string): void;
  openRegionDossier(region: RegionName): void;
  openFactionDossier(id: string, toggleSpotlight?: boolean): void;
  openCodexView(mode: CodexMode, sub?: CodexLocationSub | null): void;
  switchView(view: AtlasView): void;
  switchDrawerTab(tab: DrawerTab): void;
  toggleDrawer(force?: boolean): void;
  openPowerWebForFaction(factionId: string, preferredBoard?: WebBoard | null): void;
  spotlightRegion(region: RegionName): void;

  /* — spotlights, calendar, search — */
  setFactionSpotlight(factionId: string, jumpToHq?: boolean): void;
  setCommunitySpotlight(communityId: string): void;
  clearFactionSpotlight(): void;
  setActiveHoliday(id: string, fromUser?: boolean): void;
  hideSearchQuickJump(): void;
  clearSearch(): void;

  /* — location modals — */
  openLocationModal(key: string, opts?: LocationModalOpenOptions): void;
  openLocationByVenue(districtId: string, venueName: string, opts?: LocationModalOpenOptions): void;
  openLocationByMapPin(districtId: string, label: string): void;
  openTowerOrBuildingModal(
    kind: CensusItemKind,
    districtId: string,
    name: string,
    opts?: LocationModalOpenOptions,
  ): void;
  closeLocationModal(): void;

  /* — folio — */
  toggleFolioItem(type: FolioItemType, id: string): void;
  openFolioModal(): void;
  closeFolioModal(): void;
  renderFolioContent(): void;
  updateFolioBadge(): void;

  /* — drawer renderers — */
  renderDistrictDetail(): void;
  renderRegionLore(): void;
  renderDirectory(): void;
  renderCodex(): void;
  renderFactionSpotlightBanner(): void;
  renderHolidayBanner(): void;

  /* — visualization renderers (self-registered by src/views/*) — */
  renderMetroMap(): void;
  renderMetroLineBar(): void;
  renderPlateauMap(): void;
  resetMapTransform(): void;
  renderElevationView(): void;
  renderPowerWeb(): void;

  /** Re-render every view and panel (theme switch, initial boot). */
  renderAll(): void;
}

const noop = (): void => {};

/** The shared registry. Safe to call any hook at any time. */
export const appHooks: AppHooks = {
  selectDistrict: noop,
  focusOnPlateau: noop,
  openRegionDossier: noop,
  openFactionDossier: noop,
  openCodexView: noop,
  switchView: noop,
  switchDrawerTab: noop,
  toggleDrawer: noop,
  openPowerWebForFaction: noop,
  spotlightRegion: noop,

  setFactionSpotlight: noop,
  setCommunitySpotlight: noop,
  clearFactionSpotlight: noop,
  setActiveHoliday: noop,
  hideSearchQuickJump: noop,
  clearSearch: noop,

  openLocationModal: noop,
  openLocationByVenue: noop,
  openLocationByMapPin: noop,
  openTowerOrBuildingModal: noop,
  closeLocationModal: noop,

  toggleFolioItem: noop,
  openFolioModal: noop,
  closeFolioModal: noop,
  renderFolioContent: noop,
  updateFolioBadge: noop,

  renderDistrictDetail: noop,
  renderRegionLore: noop,
  renderDirectory: noop,
  renderCodex: noop,
  renderFactionSpotlightBanner: noop,
  renderHolidayBanner: noop,

  renderMetroMap: noop,
  renderMetroLineBar: noop,
  renderPlateauMap: noop,
  resetMapTransform: noop,
  renderElevationView: noop,
  renderPowerWeb: noop,

  renderAll: noop,
};

/** Install real implementations. Later calls override earlier ones. */
export function registerHooks(impl: Partial<AppHooks>): void {
  Object.assign(appHooks, impl);
}
