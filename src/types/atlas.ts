/* ==========================================================================
 * Atlas of Sharn — Canonical Data Model & Runtime State Types
 *
 * One open, book-grounded reference for *Sharn: City of Towers* (SCoT,
 * Wizards of the Coast 2004). Every record is publicly readable: there is no
 * DM/Player split, no redaction layer, and no hidden fields. Material that
 * used to be "DM secrets" lives in openly rendered `canonNotes` / `canonNote`.
 *
 * Data modules in `src/data/*.ts` annotate their exports with these types;
 * renderers in `src/**` consume them. `src/data/locations-major.ts` imports
 * nothing but types from here so Vite can emit it as a lazy chunk.
 * ========================================================================== */

/* --------------------------------------------------------------------------
 * 1. Shared primitives & enumerations
 * ------------------------------------------------------------------------ */

/** The nine canonical quarters (plateaus & strata) of Sharn. */
export type RegionName =
  | 'Skyway'
  | 'Central Plateau'
  | 'Dura'
  | 'Menthis Plateau'
  | 'Northedge'
  | "Tavick's Landing"
  | 'Cliffside'
  | 'City of the Dead'
  | 'The Cogs';

/** Elevation tier used by the Plateau Map stratum selector. */
export type Stratum = 'skyway' | 'upper' | 'middle' | 'lower' | 'cogs';

/** Social standing (Lens: Social Standing). Keys of `CLASS_COLORS`. */
export type SocialClass =
  | 'Aristocratic'
  | 'Wealthy'
  | 'Upper-Middle'
  | 'Middle'
  | 'Working'
  | 'Poor'
  | 'Squalid'
  | 'Industrial'
  | 'Uninhabited';

/** Watch presence (Lens: Watch & Safety). Keys of `WATCH_COLORS`. */
export type WatchLevel = 'Elite' | 'Heavy' | 'Moderate' | 'Corrupt' | 'Light' | 'None';

/** A label/value ledger row, e.g. `['Daily Booth Permit', '3 copper crowns (SCoT p. 12)']`. */
export type PriceRow = [label: string, value: string];

/** SVG plateau-map vertex `[x, y]` in the 1120×780 map viewBox. */
export type MapVertex = [x: number, y: number];

/** Transit-map station position in the 1620×1060 metro viewBox. */
export interface MetroPoint {
  x: number;
  y: number;
}

/* --------------------------------------------------------------------------
 * 2. Sharn: City of Towers citations
 * ------------------------------------------------------------------------ */

/** A verified citation into the printed book. */
export interface ScotCitation {
  /** e.g. `"Ch. 2: Life in Sharn"` */
  chapter: string;
  /** e.g. `"Skyway — Azure"` */
  section: string;
  /** e.g. `"85–86"` */
  pages: string;
  /** e.g. `"SCoT pp. 85–86"` */
  shortLabel: string;
  /** e.g. `"Ch. 2, pp. 85–86"` */
  ledgerLabel: string;
  /** e.g. `"SCoT Ch. 2, pp. 85–86 (Skyway — Azure)"` */
  label: string;
}

/** Citation for a Visitor's Guide need, tagged with its ledger category glyph. */
export interface VisitorNeedCitation extends ScotCitation {
  catKey: LocationCatKey;
}

export interface ScotChapterMeta {
  num: number;
  title: string;
  pages: string;
  label: string;
}

/** `BOOK_META` — bibliographic data for the source book. */
export interface BookMeta {
  title: string;
  shortTitle: string;
  authors: string[];
  publisher: string;
  edition: string;
  pdfPageOffset: number;
  /** Keyed `"1"`…`"8"` and `"intro"`. */
  chapters: Record<string, ScotChapterMeta>;
}

/* --------------------------------------------------------------------------
 * 3. Regions, wards & districts
 * ------------------------------------------------------------------------ */

/** `REGION_META[region]` — palette & short description per quarter. */
export interface RegionMeta {
  code: string;
  textCol: string;
  color: string;
  stroke: string;
  desc: string;
}

/** `WARD_STATS[ward]` — SCoT ward stat block (20 wards). */
export interface WardStat {
  population: string;
  social: string;
  character: string;
  businesses: string;
  personalities: string[];
}

export interface RegionStratum {
  tier: string;
  detail: string;
}

/** `REGION_LORE[region]` — deep quarter dossier. */
export interface RegionLore {
  lineName: string;
  tagline: string;
  population: string;
  elevation: string;
  architecture: string;
  stratification: RegionStratum[];
  politics: string;
  factions: string[];
  atmosphere: string;
  canonNotes: string[];
}

/**
 * `DISTRICTS[i]` — one of Sharn's 97 neighborhoods, unified from the former
 * `DISTRICTS`, `DISTRICT_BLURBS`, `SCOT_DETAILS`, and `districtCitations`.
 */
export interface District {
  id: string;
  name: string;
  region: RegionName;
  ward: string;
  stratum: Stratum;
  /** Atlas district archetype, e.g. `"Marketplace"`, `"Tenement District"`. */
  type: string;
  social: SocialClass;
  watch: WatchLevel;
  desc: string;
  landmarks: string[];
  /** Plateau-map polygon. */
  pts: MapVertex[];
  /** Precomputed transit-map station position. */
  metroCoords: MetroPoint;

  /* — merged SCoT gazetteer fields — */
  blurb: string;
  /** Page reference string, e.g. `"SCoT p. 86"`. */
  page: string;
  /** SCoT district type where the book gives one (47 of 97). */
  districtType?: string;
  firstImpression: string;
  namedTowers: string[];
  buildings: string[];
  loreNotes: string;
  scotRef: ScotCitation;
}

/* --------------------------------------------------------------------------
 * 4. Locations (index + lazy major dossiers)
 * ------------------------------------------------------------------------ */

/** Category glyph / pigment key (`data-loc-cat`). */
export type LocationCatKey =
  | 'landmark'
  | 'watch'
  | 'transit'
  | 'guild'
  | 'temple'
  | 'magic'
  | 'market'
  | 'tavern'
  | 'underworld';

/** Human-readable category (`LOCATION_CATEGORIES`). */
export type LocationCategory =
  | 'Taverns & Inns'
  | 'Magic & Arcane'
  | 'Temples & Shrines'
  | 'Markets & Shops'
  | 'Guilds & Houses'
  | 'Civic & Watch'
  | 'Underworld'
  | 'Landmarks & Culture';

export type LocationTier = 'major' | 'minor';

/** A wing / hall / department inside a Major Location. */
export interface LocationWing {
  name: string;
  role: string;
  detail: string;
  /** e.g. `"SCoT pp. 32, 112"` */
  scotPage: string;
}

/**
 * `LOCATIONS[i]` (`src/data/locations-index.ts`) — eager, lightweight record
 * for all 210 locations (36 major + 174 minor). Enough to render item cards,
 * search rows, map pins, and the full Minor Venue modal.
 */
export interface LocationSummary {
  /** Major: slug (e.g. `"tain-manor"`). Minor: `"districtId::Venue Name"`. */
  key: string;
  tier: LocationTier;
  name: string;
  subtitle: string;
  districtId: string;
  category: LocationCategory;
  catKey: LocationCatKey;
  scotRef: ScotCitation;
  summary: string;
  npcIds: string[];
  factionIds: string[];
  /** Street-level sensory description (minor venues). */
  atmosphere?: string;
  /** Services & prices ledger. */
  services?: PriceRow[];
  /** Optional separate price ledger; omit when identical to `services`. */
  pricing?: PriceRow[];
  hooks?: string[];
  /** Openly visible "Canon Notes & Intrigue" (formerly hidden secrets). */
  canonNotes?: string;
  /** True when the location is not tied to a SCOT_DETAILS venue row. */
  standalone?: boolean;
}

/**
 * `MAJOR_DOSSIERS[key]` (`src/data/locations-major.ts`, lazy chunk) — the
 * institutional depth loaded only when a Major Location modal opens.
 */
export interface MajorLocationDossier {
  architecture: string;
  wings: LocationWing[];
  services: PriceRow[];
  accessNote: string;
  hooks: string[];
  canonNotes: string;
}

/** A Major Location with its dossier merged in (what the Major modal renders). */
export type MajorLocation = LocationSummary & MajorLocationDossier & { tier: 'major' };

/** Map pin glyph type (keys of `ICON_TYPES`). */
export type MapIconType = 'watch' | 'tavern' | 'magic' | 'temple' | 'market' | 'transit' | 'underworld';

/** `ICON_TYPES[type]` */
export interface IconTypeMeta {
  label: string;
  color: string;
}

/** `MAP_ICONS[i]` — a plateau-map pin offset from its district centroid. */
export interface MapIcon {
  districtId: string;
  type: MapIconType;
  label: string;
  dx: number;
  dy: number;
}

/** Composite key used by pin / tower / venue lookups: `"districtId::Label"`. */
export type DistrictScopedKey = `${string}::${string}`;

/** Shape of the canonical location bundle exported by `locations-index.ts`. */
export interface LocationsCanonBundle {
  bookMeta: BookMeta;
  districtCitations: Record<string, ScotCitation>;
  visitorNeedCitations: Record<string, VisitorNeedCitation>;
  locations: LocationSummary[];
  locationByKey: Record<string, LocationSummary>;
  /** Alternate venue/tower labels → canonical location key. */
  venueKeyIndex: Record<string, string>;
  /** `"districtId::pinLabel"` → one or more location keys (picker when > 1). */
  mapPinTargets: Record<string, string[]>;
  /** `"districtId::Tower Name"` → location key. */
  towerMatches: Record<string, string>;
}

/** Kind of census item a tower/building pill resolves from. */
export type CensusItemKind = 'tower' | 'building';

/* --------------------------------------------------------------------------
 * 5. Powers: factions, citizens, foreign powers, power web
 * ------------------------------------------------------------------------ */

export type FactionCategory =
  | 'Government & Law'
  | 'Dragonmarked Houses'
  | 'Academies & Guilds'
  | 'Organized Crime'
  | 'Shadow & Faith';

export interface Faction {
  id: string;
  name: string;
  category: FactionCategory;
  color: string;
  hqDistrictId: string;
  territoryIds: string[];
  /** Symmetric with the ally's own `allies`; every bond has a `POWER_WEB_LINKS` entry. */
  allies: string[];
  rivals: string[];
  summary: string;
  operations: string;
  page: string;
}

/** `NPCS[i]` — a named citizen of Sharn (138). */
export interface Npc {
  id: string;
  name: string;
  title: string;
  statline: string;
  districtId: string;
  location: string;
  factionIds: string[];
  role: string;
  summary: string;
  /** Openly visible canonical intrigue (formerly `secret`). */
  canonNote?: string;
  page: string;
}

export type ForeignPowerStatus =
  | 'Official Embassy'
  | 'Official Consulate'
  | 'No Official Embassy'
  | 'Unofficial Envoy'
  | 'Roving Diplomatic Mission';

export interface ForeignPower {
  id: string;
  name: string;
  status: ForeignPowerStatus;
  districtId: string;
  enclaveDistrictId: string;
  envoyIds: string[];
  color: string;
  mandate: string;
  reality: string;
  page: string;
}

export type PowerWebRelation = 'ally' | 'rival';

/** `POWER_WEB_LINKS` key: alphabetically sorted ids, `"a--b:ally"`. */
export type PowerWebLinkKey = `${string}--${string}:${PowerWebRelation}`;

export interface PowerWebLink {
  tag: string;
  ref: string;
  note: string;
}

/** Power Web board: `city` (Sharn City Powers) or `houses` (Dragonmarked Houses & Intrigue). */
export type WebBoard = 'city' | 'houses';

/* --------------------------------------------------------------------------
 * 6. Almanac: calendar, visitor's guide, communities, rumors
 * ------------------------------------------------------------------------ */

export type CalendarCategory = 'Holy Day' | 'Civic & War Remembrance' | 'Spectacle & Tradition';

export interface CalendarEvent {
  id: string;
  date: string;
  name: string;
  category: CalendarCategory;
  color: string;
  districtIds: string[];
  summary: string;
  page: string;
}

/** `VISITOR_NEEDS[i]` — Visitor's Guide goods/services ledger (11). */
export interface VisitorNeed {
  id: string;
  title: string;
  tag: string;
  page: string;
  summary: string;
  prices: PriceRow[];
  districtIds: string[];
  scotRef: VisitorNeedCitation;
}

/** `MARKET_PERMIT_INFO[districtId]` / `MAGIC_LIMIT_INFO[districtId]` */
export interface DistrictNotice {
  label: string;
  page: string;
}

/** `ARRIVAL_GATEWAY_INFO[districtId]` */
export interface ArrivalGatewayNotice extends DistrictNotice {
  badge: string;
}

export interface CulturalCommunity {
  id: string;
  name: string;
  pop: string;
  color: string;
  page: string;
  summary: string;
  districtIds: string[];
}

/** `CANON_RUMORS[i]` — every rumor is openly visible. */
export interface CanonRumor {
  districtIds: string[];
  source: string;
  text: string;
  page: string;
}

/** `REGION_FALLBACK_RUMORS[region][i]` */
export type RegionRumor = Omit<CanonRumor, 'districtIds'>;

/* --------------------------------------------------------------------------
 * 7. Gazetteer folio
 * ------------------------------------------------------------------------ */

export interface GazetteerSection {
  heading: string;
  bullets: string[];
}

export type GazetteerVolumeKey =
  | 'grand-tour'
  | 'governance-law'
  | 'visitors-life'
  | 'embassies-shadows'
  | 'history-goods-depths';

export interface GazetteerVolume {
  title: string;
  subtitle: string;
  regions?: RegionName[];
  districts: string[];
  factions: string[];
  npcs: string[];
  /** Empty for `grand-tour` (it is a curated list, not prose). */
  sections: GazetteerSection[];
}

/** Saved folio selections (persisted to `localStorage` key `sharn_canon_folio_v1`). */
export interface FolioState {
  regions: RegionName[];
  districts: string[];
  factions: string[];
  npcs: string[];
}

export type FolioItemType = keyof FolioState;

export type FolioVolumeKey = GazetteerVolumeKey | 'custom';

/* --------------------------------------------------------------------------
 * 8. Runtime UI state
 * ------------------------------------------------------------------------ */

export type ThemeName = 'light' | 'dark';
export type AtlasView = 'map' | 'elevation' | 'metro' | 'web';
export type MapLens = 'region' | 'class' | 'watch';
export type DrawerTab = 'detail' | 'region' | 'codex' | 'directory' | 'numbers';
export type CodexMode = 'factions' | 'npcs' | 'embassies' | 'locations';
export type CodexLocationSub = 'needs' | 'communities' | 'venues';
export type CodexPurse = 'all' | 'upscale' | 'mid' | 'lower';
export type ElevationOverlay = 'strata' | 'climate' | 'history' | 'watch';

export interface AtlasState {
  theme: ThemeName;
  view: AtlasView;
  stratum: Stratum;
  lens: MapLens;
  selectedId: string;
  selectedRegion: RegionName;
  metroFilterRegion: RegionName | 'all';
  showTransitOverlay: boolean;
  showMapIcons: boolean;
  searchQuery: string;
  drawerTab: DrawerTab;
  drawerOpen: boolean;

  /* Codex, Visitor's Guide & spotlights */
  codexMode: CodexMode;
  codexLocationSub: CodexLocationSub;
  codexPurse: CodexPurse;
  /** `'all'` or a faction category / location category filter. */
  codexFilter: string;
  selectedFactionId: string | null;
  activeFactionId: string | null;
  activeCommunityId: string | null;
  /** `''` = year-round. */
  activeHolidayId: string;
  rumorOffset: number;

  /* Power Web */
  webBoard: WebBoard;
  /** `'all'` or a faction category filter. */
  webFilter: string;
  webFocusId: string | null;
  webSelectedLink: PowerWebLinkKey | null;

  /* Skyline Cutaway */
  elevationOverlay: ElevationOverlay;

  /* Gazetteer folio */
  folio: FolioState;
  folioVolume: FolioVolumeKey;

  /* Location modal */
  activeLocationKey: string | null;

  /* Transit map pan & zoom */
  metroZoom: number;
  metroPanX: number;
  metroPanY: number;
  metroDragging: boolean;
  metroDragStartX: number;
  metroDragStartY: number;
  metroDragMoved: boolean;

  /* Plateau map pan & zoom */
  zoom: number;
  panX: number;
  panY: number;
  isDragging: boolean;
  dragStartX: number;
  dragStartY: number;
  mapDragMoved: boolean;
}

/* --------------------------------------------------------------------------
 * 9. Inline-handler contract for index.html
 * ------------------------------------------------------------------------ */

/**
 * Functions referenced by inline `on*` attributes in `index.html`. ES modules
 * do not leak to `window`, so `src/main.ts` must publish exactly these:
 *
 *   Object.assign(window, handlers satisfies AtlasWindowHandlers);
 */
export interface AtlasWindowHandlers {
  switchView(view: AtlasView): void;
  handleSearch(query: string): void;
  renderSearchQuickJump(query: string): void;
  clearSearch(): void;
  changeLens(lens: MapLens): void;
  setActiveHoliday(id: string, fromUser?: boolean): void;
  openFolioModal(): void;
  closeFolioModal(): void;
  toggleTheme(): void;
  openStandaloneTab(): void;
  toggleDrawer(force?: boolean): void;
  zoomMetro(factor: number): void;
  resetMetroTransform(): void;
  setStratum(stratum: Stratum): void;
  zoomMap(factor: number): void;
  resetMapTransform(): void;
  toggleTransitOverlay(): void;
  toggleMapIcons(): void;
  setWebBoard(board: WebBoard): void;
  switchDrawerTab(tab: DrawerTab): void;
  selectDistrict(id: string, focus?: boolean): void;
  openCodexView(mode: CodexMode): void;
  openFactionDossier(id: string): void;
  openGazetteerVolume(key: GazetteerVolumeKey): void;
  loadGazetteerPreset(key: GazetteerVolumeKey): void;
  downloadFolioMarkdown(): void;
  clearFolio(): void;
}
