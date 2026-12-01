#!/usr/bin/env node
/* ==========================================================================
 * Atlas of Sharn — build-time schema & canon validator for src/data/*.ts
 * Run: `npm run validate` (or `npx tsx scripts/validate-data.mjs`). Exits 1 on any failure.
 * ========================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { REGION_META, CLASS_COLORS, WATCH_COLORS, WARD_STATS, REGION_LORE } from '../src/data/regions.ts';
import { DISTRICTS, DISTRICT_BY_ID } from '../src/data/districts.ts';
import {
  LOCATIONS, LOCATION_BY_KEY, LOCATIONS_BY_DISTRICT, LOCATION_CATEGORIES, ICON_TYPES, MAP_ICONS,
  MAP_ICONS_BY_DISTRICT, MAP_PIN_TARGETS, TOWER_MATCHES, VENUE_ALIASES, VISITOR_NEED_CITATIONS, BOOK_META,
  resolveLocation, resolvePinTargets, resolveTowerOrBuilding, resolveVenue, loadMajorDossier,
} from '../src/data/locations-index.ts';
import { MAJOR_DOSSIERS } from '../src/data/locations-major.ts';
import { FACTIONS, FACTION_BY_ID, DRAGONMARKED_HOUSE_IDS, SHARN_CITY_HOUSE_IDS, FOREIGN_POWERS } from '../src/data/factions.ts';
import { NPCS, NPC_BY_ID } from '../src/data/npcs.ts';
import { POWER_WEB_LINKS, getWebLinkKey } from '../src/data/power-web.ts';
import {
  CALENDAR_EVENTS, SIVIS_STATION_DISTRICTS, MARKET_PERMIT_INFO, MAGIC_LIMIT_INFO, ARRIVAL_GATEWAY_INFO,
  VISITOR_NEEDS, CULTURAL_COMMUNITIES, CANON_RUMORS, REGION_FALLBACK_RUMORS,
} from '../src/data/almanac.ts';
import { GAZETTEER_VOLUMES } from '../src/data/gazetteers.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const passed = [];
const nonEmpty = (v) => (typeof v === 'string' ? v.trim().length > 0 : Array.isArray(v) ? v.length > 0 : v != null);
function section(name, fn) {
  const before = errors.length;
  const detail = fn();
  const n = errors.length - before;
  if (n === 0) passed.push(`✔ ${name}${detail ? ` — ${detail}` : ''}`);
  else console.error(`✘ ${name} — ${n} problem(s)`);
}
const err = (msg) => errors.push(msg);
const expectCount = (label, actual, expected) => {
  if (actual !== expected) err(`${label}: expected ${expected}, found ${actual}`);
};
const isCitation = (c) =>
  c && ['chapter', 'section', 'pages', 'shortLabel', 'ledgerLabel', 'label'].every((k) => nonEmpty(c[k]));

const LOCATION_CAT_KEYS = new Set(['landmark', 'watch', 'transit', 'guild', 'temple', 'magic', 'market', 'tavern', 'underworld']);
const REGIONS = Object.keys(REGION_META);

section('Regions, palettes & ward stats', () => {
  expectCount('REGION_META', REGIONS.length, 9);
  expectCount('REGION_LORE', Object.keys(REGION_LORE).length, 9);
  expectCount('WARD_STATS', Object.keys(WARD_STATS).length, 20);
  for (const r of REGIONS) {
    if (!REGION_LORE[r]) err(`REGION_LORE missing ${r}`);
    if (!nonEmpty(REGION_FALLBACK_RUMORS[r])) err(`REGION_FALLBACK_RUMORS missing ${r}`);
  }
  for (const [w, s] of Object.entries(WARD_STATS)) {
    for (const k of ['population', 'social', 'character', 'businesses', 'personalities']) if (!nonEmpty(s[k])) err(`WARD_STATS[${w}].${k} empty`);
  }
  return `${REGIONS.length} regions, ${Object.keys(WARD_STATS).length} wards`;
});

section('Districts (97)', () => {
  expectCount('DISTRICTS', DISTRICTS.length, 97);
  expectCount('DISTRICT_BY_ID', Object.keys(DISTRICT_BY_ID).length, 97);
  const wards = new Set(Object.keys(WARD_STATS));
  for (const d of DISTRICTS) {
    const at = `district ${d.id}`;
    for (const k of ['id', 'name', 'ward', 'type', 'desc', 'blurb', 'page', 'firstImpression']) if (!nonEmpty(d[k])) err(`${at}: empty ${k}`);
    if (!REGION_META[d.region]) err(`${at}: unknown region ${d.region}`);
    if (!CLASS_COLORS[d.social]) err(`${at}: unknown social ${d.social}`);
    if (!WATCH_COLORS[d.watch]) err(`${at}: unknown watch ${d.watch}`);
    if (!Array.isArray(d.pts) || d.pts.length < 3 || d.pts.some((p) => p.length !== 2 || p.some((n) => typeof n !== 'number'))) err(`${at}: bad pts`);
    if (!d.metroCoords || typeof d.metroCoords.x !== 'number' || typeof d.metroCoords.y !== 'number') err(`${at}: bad metroCoords`);
    if (!isCitation(d.scotRef)) err(`${at}: bad scotRef`);
    if (!Array.isArray(d.namedTowers) || !Array.isArray(d.buildings) || typeof d.loreNotes !== 'string') err(`${at}: bad SCoT detail arrays`);
    if (!wards.has(d.ward)) err(`${at}: ward ${d.ward} has no WARD_STATS block`);
  }
  return '97 with blurb, scotRef, pts, metroCoords';
});

const locIds = { npc: (id) => !!NPC_BY_ID[id], faction: (id) => !!FACTION_BY_ID[id] };
section('Locations (210 = 36 major + 174 minor)', () => {
  expectCount('LOCATIONS', LOCATIONS.length, 210);
  expectCount('LOCATION_BY_KEY', Object.keys(LOCATION_BY_KEY).length, 210);
  expectCount('major', LOCATIONS.filter((l) => l.tier === 'major').length, 36);
  expectCount('minor', LOCATIONS.filter((l) => l.tier === 'minor').length, 174);
  const cats = new Set(LOCATION_CATEGORIES);
  for (const l of LOCATIONS) {
    const at = `location ${l.key}`;
    for (const k of ['key', 'name', 'subtitle', 'summary']) if (!nonEmpty(l[k])) err(`${at}: empty ${k}`);
    if (!isCitation(l.scotRef)) err(`${at}: bad scotRef`);
    if (!DISTRICT_BY_ID[l.districtId]) err(`${at}: bad districtId ${l.districtId}`);
    if (!cats.has(l.category)) err(`${at}: bad category ${l.category}`);
    if (!LOCATION_CAT_KEYS.has(l.catKey)) err(`${at}: bad catKey ${l.catKey}`);
    if (l.tier !== 'major' && l.tier !== 'minor') err(`${at}: bad tier`);
    for (const id of l.npcIds) if (!locIds.npc(id)) err(`${at}: unknown npc ${id}`);
    for (const id of l.factionIds) if (!locIds.faction(id)) err(`${at}: unknown faction ${id}`);
    if (new Set(l.npcIds).size !== l.npcIds.length || new Set(l.factionIds).size !== l.factionIds.length) err(`${at}: duplicate ids`);
    if (l.tier === 'minor') {
      if (!nonEmpty(l.atmosphere) || !nonEmpty(l.services) || !nonEmpty(l.hooks)) err(`${at}: minor atmosphere/services/hooks incomplete`);
      if ('canonNotes' in l && !nonEmpty(l.canonNotes)) err(`${at}: canonNotes present but empty`);
    }
  }
  const byDistrict = Object.values(LOCATIONS_BY_DISTRICT).reduce((a, list) => a + list.length, 0);
  expectCount('LOCATIONS_BY_DISTRICT total', byDistrict, 210);
  for (const [alias, key] of Object.entries(VENUE_ALIASES)) if (!LOCATION_BY_KEY[key]) err(`VENUE_ALIASES ${alias} -> missing ${key}`);
  for (const l of LOCATIONS) {
    if (resolveLocation(l.key) !== l) err(`resolveLocation(${l.key}) mismatch`);
    const [did, name] = l.key.includes('::') ? l.key.split('::') : [l.districtId, null];
    if (name && resolveVenue(did, name) !== l) err(`resolveVenue(${l.key}) mismatch`);
  }
  if (!BOOK_META?.chapters?.['2']) err('BOOK_META missing chapters');
  return '210 with name, summary, scotRef, valid district/category/catKey/npc/faction ids';
});

section('Major dossiers (36, 148 wings)', () => {
  const majors = LOCATIONS.filter((l) => l.tier === 'major');
  let wings = 0;
  for (const l of majors) {
    const d = MAJOR_DOSSIERS[l.key];
    if (!d) { err(`MAJOR_DOSSIERS missing ${l.key}`); continue; }
    if (!nonEmpty(d.wings)) err(`dossier ${l.key}: no wings`);
    for (const w of d.wings || []) {
      wings++;
      for (const k of ['name', 'role', 'detail', 'scotPage']) if (!nonEmpty(w[k])) err(`dossier ${l.key} wing ${w.name}: empty ${k}`);
    }
    for (const k of ['architecture', 'services', 'accessNote', 'hooks', 'canonNotes']) if (!nonEmpty(d[k])) err(`dossier ${l.key}: empty ${k}`);
  }
  expectCount('MAJOR_DOSSIERS', Object.keys(MAJOR_DOSSIERS).length, 36);
  expectCount('wings', wings, 148);
  const src = fs.readFileSync(path.join(ROOT, 'src/data/locations-major.ts'), 'utf8');
  if (/^\s*import\s+(?!type\b)/m.test(src)) err('locations-major.ts must only use `import type` (lazy chunk)');
  if (/from '\.\/locations-index'/.test(src)) err('locations-major.ts must not import locations-index');
  return `36 dossiers, ${wings} wings, type-only imports`;
});

section('Map icons & pin targets (76)', () => {
  expectCount('MAP_ICONS', MAP_ICONS.length, 76);
  expectCount('MAP_PIN_TARGETS', Object.keys(MAP_PIN_TARGETS).length, 76);
  const byD = Object.values(MAP_ICONS_BY_DISTRICT).reduce((a, l) => a + l.length, 0);
  expectCount('MAP_ICONS_BY_DISTRICT total', byD, 76);
  for (const ic of MAP_ICONS) {
    if (!DISTRICT_BY_ID[ic.districtId]) err(`map icon ${ic.label}: bad district`);
    if (!ICON_TYPES[ic.type]) err(`map icon ${ic.label}: bad type ${ic.type}`);
    const raw = MAP_PIN_TARGETS[`${ic.districtId}::${ic.label}`] || [];
    const ok = resolvePinTargets(ic.districtId, ic.label);
    if (ok.length < 1) err(`map icon ${ic.districtId}::${ic.label}: resolves to 0 locations`);
    if (ok.length !== raw.length) err(`map icon ${ic.districtId}::${ic.label}: ${raw.length - ok.length} dangling targets`);
  }
  for (const [k, v] of Object.entries(TOWER_MATCHES)) {
    if (!resolveLocation(v)) err(`TOWER_MATCHES ${k} -> missing ${v}`);
    const [did, name] = k.split('::');
    if (!resolveTowerOrBuilding('tower', did, name)) err(`resolveTowerOrBuilding(tower, ${k}) null`);
  }
  return `76 pins resolve, ${Object.keys(TOWER_MATCHES).length} tower matches resolve`;
});

section('Factions (34) & Power Web (79)', () => {
  expectCount('FACTIONS', FACTIONS.length, 34);
  expectCount('POWER_WEB_LINKS', Object.keys(POWER_WEB_LINKS).length, 79);
  const used = new Set();
  for (const f of FACTIONS) {
    const at = `faction ${f.id}`;
    for (const k of ['name', 'category', 'color', 'summary', 'operations', 'page']) if (!nonEmpty(f[k])) err(`${at}: empty ${k}`);
    if (!DISTRICT_BY_ID[f.hqDistrictId]) err(`${at}: bad hqDistrictId`);
    for (const t of f.territoryIds) if (!DISTRICT_BY_ID[t]) err(`${at}: bad territory ${t}`);
    for (const [list, rel] of [[f.allies, 'ally'], [f.rivals, 'rival']]) {
      for (const o of list) {
        const other = FACTION_BY_ID[o];
        if (!other) { err(`${at}: unknown ${rel} ${o}`); continue; }
        if (!(rel === 'ally' ? other.allies : other.rivals).includes(f.id)) err(`${at}: asymmetric ${rel} with ${o}`);
        const key = getWebLinkKey(f.id, o, rel);
        used.add(key);
        const link = POWER_WEB_LINKS[key];
        if (!link) err(`POWER_WEB_LINKS missing ${key}`);
        else for (const k of ['tag', 'ref', 'note']) if (!nonEmpty(link[k])) err(`POWER_WEB_LINKS ${key}: empty ${k}`);
      }
    }
  }
  for (const k of Object.keys(POWER_WEB_LINKS)) {
    if (!used.has(k)) err(`POWER_WEB_LINKS orphan ${k} (not in any allies/rivals)`);
    const m = /^(.+)--(.+):(ally|rival)$/.exec(k);
    if (!m || m[1] > m[2]) err(`POWER_WEB_LINKS key not alphabetical: ${k}`);
  }
  for (const id of [...DRAGONMARKED_HOUSE_IDS, ...SHARN_CITY_HOUSE_IDS]) if (!FACTION_BY_ID[id]) err(`house id ${id} unknown`);
  for (const id of SHARN_CITY_HOUSE_IDS) if (!DRAGONMARKED_HOUSE_IDS.has(id)) err(`SHARN_CITY_HOUSE_IDS ${id} not dragonmarked`);
  for (const p of FOREIGN_POWERS) {
    if (!DISTRICT_BY_ID[p.districtId] || (p.enclaveDistrictId && !DISTRICT_BY_ID[p.enclaveDistrictId])) err(`foreign power ${p.id}: bad district`);
    for (const e of p.envoyIds) if (!NPC_BY_ID[e]) err(`foreign power ${p.id}: unknown envoy ${e}`);
  }
  return `34 symmetric factions, ${used.size}/79 bonds with ref & note, ${FOREIGN_POWERS.length} foreign powers`;
});

section('NPCs (138)', () => {
  expectCount('NPCS', NPCS.length, 138);
  for (const n of NPCS) {
    if (!DISTRICT_BY_ID[n.districtId]) err(`npc ${n.id}: bad districtId ${n.districtId}`);
    for (const f of n.factionIds) if (!FACTION_BY_ID[f]) err(`npc ${n.id}: unknown faction ${f}`);
    for (const k of ['name', 'title', 'summary', 'page']) if (!nonEmpty(n[k])) err(`npc ${n.id}: empty ${k}`);
  }
  return `138 valid, ${NPCS.filter((n) => n.canonNote).length} with canonNote`;
});

section('Almanac', () => {
  expectCount('VISITOR_NEEDS', VISITOR_NEEDS.length, 11);
  for (const n of VISITOR_NEEDS) {
    if (!isCitation(n.scotRef) || !LOCATION_CAT_KEYS.has(n.scotRef.catKey)) err(`visitor need ${n.id}: bad scotRef`);
    if (VISITOR_NEED_CITATIONS[n.id] !== n.scotRef) err(`VISITOR_NEED_CITATIONS ${n.id} mismatch`);
    for (const d of n.districtIds) if (!DISTRICT_BY_ID[d]) err(`visitor need ${n.id}: bad district ${d}`);
    if (!nonEmpty(n.prices)) err(`visitor need ${n.id}: no prices`);
  }
  const districtLists = [
    ...CALENDAR_EVENTS.map((e) => [`calendar ${e.id}`, e.districtIds]),
    ...CULTURAL_COMMUNITIES.map((c) => [`community ${c.id}`, c.districtIds]),
    ...CANON_RUMORS.map((r, i) => [`rumor #${i}`, r.districtIds]),
    ['SIVIS_STATION_DISTRICTS', [...SIVIS_STATION_DISTRICTS]],
    ['MARKET_PERMIT_INFO', Object.keys(MARKET_PERMIT_INFO)],
    ['MAGIC_LIMIT_INFO', Object.keys(MAGIC_LIMIT_INFO)],
    ['ARRIVAL_GATEWAY_INFO', Object.keys(ARRIVAL_GATEWAY_INFO)],
  ];
  for (const [label, ids] of districtLists) for (const d of ids) if (!DISTRICT_BY_ID[d]) err(`${label}: bad district ${d}`);
  for (const r of CANON_RUMORS) if (!nonEmpty(r.text) || !nonEmpty(r.page)) err('rumor missing text/page');
  return `11 needs cited, ${CALENDAR_EVENTS.length} events, ${CULTURAL_COMMUNITIES.length} communities, ${CANON_RUMORS.length} rumors`;
});

section('Gazetteer volumes', () => {
  const keys = Object.keys(GAZETTEER_VOLUMES);
  expectCount('GAZETTEER_VOLUMES', keys.length, 5);
  for (const [k, v] of Object.entries(GAZETTEER_VOLUMES)) {
    if (!nonEmpty(v.title) || !nonEmpty(v.subtitle)) err(`volume ${k}: empty title/subtitle`);
    for (const d of v.districts) if (!DISTRICT_BY_ID[d]) err(`volume ${k}: bad district ${d}`);
    for (const f of v.factions) if (!FACTION_BY_ID[f]) err(`volume ${k}: bad faction ${f}`);
    for (const n of v.npcs) if (!NPC_BY_ID[n]) err(`volume ${k}: bad npc ${n}`);
    for (const r of v.regions || []) if (!REGION_META[r]) err(`volume ${k}: bad region ${r}`);
    if (k !== 'grand-tour' && !nonEmpty(v.sections)) err(`volume ${k}: no sections`);
  }
  return keys.join(', ');
});

section('No DM/Player split remnants in src/data/', () => {
  const dir = path.join(ROOT, 'src/data');
  const banned = /\bdmOnly\b|\bdmMode\b|DM_ONLY_|PUBLIC_[A-Z_]*(OVERRIDES|BLURBS|META|NOTES|LINKS|NEEDS|VOLUMES|REPLACEMENTS)|\bdmSecrets\b|\bdmSubtitle\b|\bpublicName\b|\bpublicScotRef\b|\bdmFactionIds\b|\bdmNpcIds\b|mapPinPublicTargets|SCOT_HIDDEN_BUILDINGS|\bDM\b/;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.ts'))) {
    fs.readFileSync(path.join(dir, f), 'utf8').split('\n').forEach((line, i) => {
      const m = banned.exec(line);
      if (m) err(`${f}:${i + 1}: banned token "${m[0]}"`);
    });
  }
  return 'clean';
});

// Lazy chunk loads through the public helper.
const sample = await loadMajorDossier(LOCATIONS.find((l) => l.tier === 'major').key);
if (!sample || !nonEmpty(sample.wings)) err('loadMajorDossier() failed to load a dossier');

for (const p of passed) console.log(p);
if (errors.length) {
  console.error(`\n${errors.length} validation error(s):`);
  for (const e of errors.slice(0, 200)) console.error('  - ' + e);
  process.exit(1);
}
console.log('\nAll Atlas of Sharn data validations passed.');
