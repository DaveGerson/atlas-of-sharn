/* ==========================================================================
 * Atlas of Sharn — derived selectors over the canonical data layer
 *
 * Pure lookups (plus a little `state` for search / holiday context). No
 * visibility filtering: every faction, citizen and location is public.
 * ========================================================================== */

import type {
  CodexPurse,
  District,
  Faction,
  LocationCatKey,
  LocationCategory,
  LocationSummary,
  LocationTier,
  Npc,
  RegionName,
  RegionRumor,
  SocialClass,
  Stratum,
} from '../types/atlas';
import { DISTRICTS, DISTRICT_BY_ID } from '../data/districts';
import { FACTIONS } from '../data/factions';
import { NPCS } from '../data/npcs';
import { WARD_STATS } from '../data/regions';
import { getLocationsByDistrict } from '../data/locations-index';
import {
  ARRIVAL_GATEWAY_INFO,
  CALENDAR_BY_ID,
  CANON_RUMORS,
  MAGIC_LIMIT_INFO,
  MARKET_PERMIT_INFO,
  REGION_FALLBACK_RUMORS,
  SIVIS_STATION_DISTRICTS,
} from '../data/almanac';
import { state } from '../state/store';

/* --------------------------------------------------------------------------
 * Location index (search rows, Codex venue lists)
 * ------------------------------------------------------------------------ */

/** Flattened row for one of the 210 locations, with district context attached. */
export interface LocationIndexEntry {
  /** Same as `key`. */
  id: string;
  key: string;
  tier: LocationTier;
  name: string;
  /** Subtitle / institutional role. */
  role: string;
  /** One-paragraph summary. */
  detail: string;
  districtId: string;
  districtName: string;
  region: RegionName;
  ward: string;
  /** Short SCoT citation, e.g. `"SCoT p. 86"`. */
  page: string;
  category: LocationCategory;
  catKey: LocationCatKey;
  /** The underlying canonical record. */
  loc: LocationSummary;
}

/** All 210 locations in district order (SCoT venue order within each district). */
export const LOCATION_INDEX: LocationIndexEntry[] = [];

/** (Re)build `LOCATION_INDEX`. Idempotent; returns the index. */
export function buildLocationIndex(): LocationIndexEntry[] {
  LOCATION_INDEX.length = 0;
  const seen = new Set<string>();
  DISTRICTS.forEach((d) => {
    getLocationsByDistrict(d.id).forEach((l) => {
      if (seen.has(l.key)) return;
      seen.add(l.key);
      LOCATION_INDEX.push({
        id: l.key,
        key: l.key,
        tier: l.tier,
        name: l.name,
        role: l.subtitle || l.category,
        detail: l.summary || '',
        districtId: d.id,
        districtName: d.name,
        region: d.region,
        ward: d.ward,
        page: l.scotRef?.shortLabel || d.page || '',
        category: l.category,
        catKey: l.catKey,
        loc: l,
      });
    });
  });
  return LOCATION_INDEX;
}

buildLocationIndex();

/* --------------------------------------------------------------------------
 * Faction / citizen lookups
 * ------------------------------------------------------------------------ */

export function getDistrictFactions(districtId: string): Faction[] {
  return FACTIONS.filter((f) => f.hqDistrictId === districtId || f.territoryIds.includes(districtId));
}

export function getDistrictNpcs(districtId: string): Npc[] {
  return NPCS.filter((n) => n.districtId === districtId);
}

export function getFactionNpcs(factionId: string): Npc[] {
  return NPCS.filter((n) => n.factionIds.includes(factionId));
}

/** Fuzzy-match a free-text label (e.g. a Region Lore faction line) to a faction. */
export function findFactionByText(label: string): Faction | null {
  const low = label.toLowerCase();
  return (
    FACTIONS.find((f) => {
      const fname = f.name.toLowerCase();
      const short = fname.replace(/^the\s+/, '').replace(/\s*\(.*?\)/g, '');
      return low.includes(short) || short.includes(low.replace(/^the\s+/, ''));
    }) || null
  );
}

/* --------------------------------------------------------------------------
 * Search
 * ------------------------------------------------------------------------ */

const SEARCH_HAYSTACK = new Map<string, string>();

function getDistrictHaystack(d: District): string {
  let hay = SEARCH_HAYSTACK.get(d.id);
  if (hay === undefined) {
    const venuesText = getLocationsByDistrict(d.id)
      .map((l) => `${l.name} ${l.subtitle} ${l.summary}`)
      .join(' ');
    const towersText = d.namedTowers.join(' ');
    const npcsText = getDistrictNpcs(d.id)
      .map((n) => `${n.name} ${n.title} ${n.statline} ${n.location} ${n.summary}`)
      .join(' ');
    const facsText = getDistrictFactions(d.id)
      .map((f) => `${f.name} ${f.category} ${f.summary}`)
      .join(' ');
    hay = `${d.name} ${d.region} ${d.ward} ${d.type} ${d.desc} ${d.blurb} ${d.landmarks.join(' ')} ${venuesText} ${towersText} ${npcsText} ${facsText}`.toLowerCase();
    SEARCH_HAYSTACK.set(d.id, hay);
  }
  return hay;
}

/** True when the district (or its venues, towers, citizens, powers) matches `state.searchQuery`. */
export function matchesSearch(d: District): boolean {
  if (!state.searchQuery) return true;
  return getDistrictHaystack(d).includes(state.searchQuery.toLowerCase());
}

/* --------------------------------------------------------------------------
 * District dossier helpers
 * ------------------------------------------------------------------------ */

export interface DistrictExtras {
  pop: string;
  subPop: string;
  advisory: string;
  weather: string;
}

const WEATHER_BY_STRATUM: Record<Stratum, string> = {
  skyway: 'Weather: Cool alpine breezes atop the clouds, crisp open skies, and frequent warm rains.',
  upper: 'Weather: Pleasant cool breezes sweeping sun-lit balconies; sheltered bridges still catch warm rain most days.',
  middle: 'Weather: Hot, humid air trapped between towers; artificially lit indoors by everbright lanterns.',
  lower: 'Weather: Muggy, shadowed stone shafts and thick lower arches (15-ft walls) lit by everbright torches.',
  cogs: 'Weather: Oppressive volcanic foundry heat, steam vents, and long dark stretches between sparse torches.',
};

/** Ward population, Watch/travel advisory and stratum weather for the dossier header. */
export function getDistrictExtras(d: District): DistrictExtras {
  const ws = WARD_STATS[d.ward];
  const wardPop = ws ? ws.population : 'City Ward Census';
  let advisory =
    'Galifar Code of Justice enforced; skycoaches hail for 1 silver sovereign per mile. Watch sergeants eye ragged road garb with suspicion while deferring readily to fine courtier attire.';
  if (d.ward === "Upper Tavick's Landing") {
    advisory =
      'Strict Ward Checkpoints: 596 Black Arch Watch & 500 House Deneith Blademarks require a 5-galifar weapon seal (strict vetting at Twelve Pillars), a 10-galifar casting permit, and noble dress (no armor). Guards refuse bribes here.';
  } else if (d.region === "Tavick's Landing") {
    advisory =
      "Incorruptible Watch: Commander Iyanna ir'Talan commands 596 Black Arch officers (179 day / 209 evening / 208 night) who famously refuse bribes and assist law-abiding travelers.";
  } else if (d.region === 'City of the Dead') {
    advisory =
      'Outside Syrania: Buoyant sky-magic stops at the cliff wall—skycoaches, soarsleds, and magical flight fail immediately past the bridges.';
  } else if (d.region === 'The Cogs') {
    advisory =
      "Beyond Watch Patrols: No Watch garrison keeps order here save near Sewer purification stones; House Cannith guards Ashblack forgeholds while Khyber's Gate shelters outcasts.";
  } else if (d.region === 'Cliffside') {
    advisory =
      'Wharf Customs & Shaky Piers: Shares 576 Daggerwatch officers with Dura; waterfront guards take bribes readily, yet Wharf Watch inspects returning ships for relics lacking a 500-galifar Letter of Marque.';
  } else if (d.ward === 'Middle Dura' || d.ward === 'Lower Dura') {
    advisory =
      'Thin / Bribable Watch: 576 Daggerwatch guards (173 day / 202 evening / 201 night) share all of Dura & Cliffside and mostly avoid Lower Dura. Pickpockets and lower-ward thieves face steep risks here.';
  } else if (d.region === 'Skyway') {
    advisory =
      'Cloud-Top Access & Attire: Floating over a mile aloft atop Syrania-bound force disks—accessible only by skycoach, soarsled, airship, or winged mount. Exclusive hospitality expects noble dress.';
  } else if (d.ward === 'Upper Central Plateau') {
    advisory =
      "Seat of Wealth & Citadel Watch: 504 Sword Point Watch (152 day / 176 evening / 176 night) patrol Central & Northedge, backed by 60 Kundarak Silver Guard at Korranath vaults and King's Citadel oversight.";
  } else if (d.ward === 'Lower Menthis Plateau') {
    advisory =
      'Dusk-to-Dawn Nightlife: Patrolled from the 450-strong Warden Towers garrison; packed theaters, eateries, and salons flanked by residential Center Bridge and Forgelight Towers.';
  }

  const weather =
    d.region === 'City of the Dead'
      ? 'Weather & Magic: Cool wind-swept clifftop tombs with zero Syrania buoyant magic.'
      : WEATHER_BY_STRATUM[d.stratum] || WEATHER_BY_STRATUM.middle;

  return { pop: `${wardPop} in ward`, subPop: 'Typically 1,400–4,000+ per district', advisory, weather };
}

export type CivicBadgeTone = 'sky' | 'emerald' | 'purple' | 'amber';

export interface CivicBadge {
  label: string;
  tone: CivicBadgeTone;
  /** Tooltip / citation text. */
  title: string;
}

/** Sivis stations, market permits, magic limits, arrival gateways & special notices. */
export function getDistrictCivicBadges(d: District): CivicBadge[] {
  const badges: CivicBadge[] = [];
  if (SIVIS_STATION_DISTRICTS.has(d.id)) {
    badges.push({ label: '✉ Sivis Speaking Stone (5 galifars/page)', tone: 'sky', title: 'House Sivis Courier Service' });
  }
  const permit = MARKET_PERMIT_INFO[d.id];
  if (permit) badges.push({ label: permit.label, tone: 'emerald', title: permit.page });
  const magic = MAGIC_LIMIT_INFO[d.id];
  if (magic) badges.push({ label: magic.label, tone: 'purple', title: magic.page });
  const gate = ARRIVAL_GATEWAY_INFO[d.id];
  if (gate) badges.push({ label: gate.label, tone: 'amber', title: gate.page });
  if (d.id === 'dragon-towers') {
    badges.push({ label: 'Sending Station (250 galifars) & Jorasco Great Hall', tone: 'sky', title: 'House Sivis & Jorasco Services' });
  }
  if (d.id === 'silvergate') {
    badges.push({ label: '+5% Luxury Goods Markup', tone: 'amber', title: "Upper Tavick's Luxury Premium" });
  }
  return badges;
}

/** Street-word rumors: active holiday buzz, district canon rumors, then quarter fallbacks. */
export function getDistrictStreetWord(d: District): RegionRumor[] {
  const list: RegionRumor[] = [];
  const activeHol = state.activeHolidayId ? CALENDAR_BY_ID[state.activeHolidayId] : null;
  if (activeHol && activeHol.districtIds.includes(d.id)) {
    list.push({
      source: `Calendar Buzz (${activeHol.date})`,
      text: `${activeHol.name}: ${activeHol.summary}`,
      page: activeHol.page,
    });
  }
  CANON_RUMORS.forEach((r) => {
    if (r.districtIds.includes(d.id)) list.push({ source: r.source, text: r.text, page: r.page });
  });
  (REGION_FALLBACK_RUMORS[d.region] || []).forEach((r) => {
    if (!list.some((x) => x.text === r.text)) list.push(r);
  });
  return list;
}

export interface VerticalNeighbors {
  above: District[];
  below: District[];
}

const STRATUM_TIERS: Stratum[] = ['cogs', 'lower', 'middle', 'upper', 'skyway'];

/** Districts one tier above/below (same quarter) plus canonical cross-quarter shafts & lifts. */
export function getVerticalNeighbors(d: District): VerticalNeighbors {
  const idx = STRATUM_TIERS.indexOf(d.stratum);
  const above: Array<District | undefined> = [];
  const below: Array<District | undefined> = [];

  DISTRICTS.forEach((o) => {
    if (o.id === d.id || o.region !== d.region) return;
    const oi = STRATUM_TIERS.indexOf(o.stratum);
    if (oi === idx + 1) above.push(o);
    if (oi === idx - 1) below.push(o);
  });
  if (d.stratum === 'skyway') {
    below.push(DISTRICT_BY_ID['highest-towers'], DISTRICT_BY_ID['university-district']);
  } else if ((d.region === 'Central Plateau' || d.region === 'Menthis Plateau') && d.stratum === 'upper') {
    above.push(DISTRICT_BY_ID['azure'], DISTRICT_BY_ID['brilliant']);
  }
  if (d.stratum === 'lower' && d.region !== 'Cliffside') {
    below.push(DISTRICT_BY_ID['ashblack'], DISTRICT_BY_ID['khybers-gate'], DISTRICT_BY_ID['the-sewers']);
  }
  if (d.region === 'Cliffside') {
    above.push(DISTRICT_BY_ID['precarious'], DISTRICT_BY_ID['callestan']);
  }
  if (d.stratum === 'cogs') {
    above.push(DISTRICT_BY_ID['cogsgate'], DISTRICT_BY_ID['precarious'], DISTRICT_BY_ID['downstairs']);
  }
  const isDistrict = (x: District | undefined): x is District => Boolean(x);
  return {
    above: above.filter(isDistrict).slice(0, 6),
    below: below.filter(isDistrict).slice(0, 6),
  };
}

/** Visitor's Guide purse band for a social standing. */
export function getDistrictPurseBand(social: SocialClass): Exclude<CodexPurse, 'all'> {
  if (social === 'Aristocratic' || social === 'Wealthy') return 'upscale';
  if (social === 'Upper-Middle' || social === 'Middle' || social === 'Working') return 'mid';
  return 'lower';
}
