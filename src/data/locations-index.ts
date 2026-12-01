/* ==========================================================================
 * Atlas of Sharn — Canonical Location Index (210 = 36 Major + 174 Minor)
 * Source: Sharn: City of Towers (Wizards of the Coast, 2004 — Keith Baker & James Wyatt).
 * Generated from the legacy single-file atlas datasets; every canonical detail is shown openly.
 * Eager, compact index. Heavy Major Location dossiers (architecture, wings, services, access,
 * hooks, canon notes) live in ./locations-major.ts — a lazy chunk fetched via loadMajorDossier().
 * ========================================================================== */

import type {
  BookMeta, CensusItemKind, IconTypeMeta, LocationCategory, LocationSummary, MajorLocationDossier, MapIcon,
  MapIconType, VisitorNeedCitation,
} from '../types/atlas';
import { VISITOR_NEEDS } from './almanac';

export const BOOK_META: BookMeta = {
  title: "Sharn: City of Towers",
  shortTitle: "SCoT",
  authors: ["Keith Baker", "James Wyatt"],
  publisher: "Wizards of the Coast",
  edition: "Eberron Campaign Setting (2004)",
  pdfPageOffset: 1,
  chapters: {
    "1": { num: 1, title: "A Visitor's Guide", pages: "9–34", label: "Ch. 1: A Visitor's Guide, pp. 9–34" },
    "2": { num: 2, title: "Life in Sharn", pages: "35–106", label: "Ch. 2: Life in Sharn, pp. 35–106" },
    "3": { num: 3, title: "Power and Politics", pages: "107–124", label: "Ch. 3: Power and Politics, pp. 107–124" },
    "4": { num: 4, title: "Law and Order", pages: "125–144", label: "Ch. 4: Law and Order, pp. 125–144" },
    "5": {
      num: 5,
      title: "Guilds and Organizations",
      pages: "145–156",
      label: "Ch. 5: Guilds and Organizations, pp. 145–156"
    },
    "6": { num: 6, title: "Heroes and Magic", pages: "157–172", label: "Ch. 6: Heroes and Magic, pp. 157–172" },
    "7": {
      num: 7,
      title: "Monsters and Encounters",
      pages: "173–186",
      label: "Ch. 7: Monsters and Encounters, pp. 173–186"
    },
    "8": { num: 8, title: "A Sharn Campaign", pages: "187–192", label: "Ch. 8: A Sharn Campaign, pp. 187–192" },
    intro: { num: 0, title: "Introduction", pages: "7–8", label: "Introduction, pp. 7–8" }
  }
};

export const LOCATION_CATEGORIES: LocationCategory[] = [
  "Taverns & Inns",
  "Magic & Arcane",
  "Temples & Shrines",
  "Markets & Shops",
  "Guilds & Houses",
  "Civic & Watch",
  "Underworld",
  "Landmarks & Culture"
];

export const ICON_TYPES: Record<MapIconType, IconTypeMeta> = {
  watch: { label: "Watch / Citadel / Garrison", color: "#0284c7" },
  tavern: { label: "Taverns, Inns & Dining", color: "#d97706" },
  magic: { label: "Morgrave & Arcane", color: "#7c3aed" },
  temple: { label: "Temples & Shrines", color: "#b8820b" },
  market: { label: "Markets, Banks & Shops", color: "#059669" },
  transit: { label: "Rail, Airships & Docks", color: "#0891b2" },
  underworld: { label: "Underworld & Arenas", color: "#c81e3a" }
};

/** All 210 canonical locations, ordered by district and by SCoT venue order within each district. */
export const LOCATIONS: LocationSummary[] = [
  {
    key: "azure::Azure Gateway Restaurant",
    tier: "minor",
    name: "Azure Gateway Restaurant",
    subtitle: "Cloud-top fine dining famed for exotic Five Nations cuisine and a mysterious proprietor",
    districtId: "azure",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Dining & Azure",
      pages: "15–16, 85",
      shortLabel: "SCoT pp. 15, 85",
      ledgerLabel: "Ch. 1, pp. 15–16 & Ch. 2, p. 85",
      label: "SCoT Ch. 1, pp. 15–16 & Ch. 2, p. 85 (Dining & Azure)"
    },
    summary: "Less crowded with sightseers than the Celestial Vista, the Azure Gateway is a favorite of in-the-know Skyway locals celebrating special occasions. Suave half-elf maitre d'hotel Ravvan Mollac oversees a kitchen plating Thrane steaks, Karrnathi breaded veal and sausages, and Aundairian noodles in oil-and-tomato sauces—all purified by House Ghallanda.",
    factionIds: ["sixty-families", "house-ghallanda"],
    npcIds: ["ravvan-mollac-kathya"],
    atmosphere: "Diners gaze across sunlit banks of sculpted cloudstuff while whispering over Aundairian pasta and Thrane steaks about which anonymous patron in the room secretly owns the house.",
    services: [
      ["Skyway Outstanding Banquet & Fine Wine", "75 silver sovereigns (7.5 gp) per person (SCoT p. 16)"],
      ["House Ghallanda Food Purification", "Included on every dish & vintage (SCoT p. 15)"],
      ["Private Skyway Dining Club Dues", "25 galifars/year average in Skyway (SCoT p. 14)"]
    ],
    hooks: [
      "Half the tables spend dinner trying to guess which masked aristocrat is the anonymous owner—never suspecting a polite smile from the maitre d'hotel."
    ],
    canonNotes: "Rumors claim the unseen owner is a doppelganger or shapechanger; in truth, aristocratic maitre d'hotel Ravvan Mollac (LN half-elf wizard 6) owns the Azure Gateway himself and takes endless amusement in seating gossips who scan every table except his podium (SCoT p. 85)."
  },
  {
    key: "azure::Cloudpool Park",
    tier: "minor",
    name: "Cloudpool Park",
    subtitle: "Sculpted cloudscape park centered on a crystal-clear ice window above Sharn",
    districtId: "azure",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Skyway — Azure",
      pages: "86",
      shortLabel: "SCoT p. 86",
      ledgerLabel: "Ch. 2, p. 86",
      label: "SCoT Ch. 2, p. 86 (Skyway — Azure)"
    },
    summary: "Straddling the border where Azure and Brilliant meet, Cloudpool Park showcases the full wonder of Sharn's Syrania manifest zone. Rolling hills and rustling trees sculpted from solidified cloud surround a central pool of crystal-clear ice where daring visitors stand and peer straight down onto Central and Menthis Plateaus.",
    factionIds: ["sixty-families"],
    npcIds: ["evix-ir-marasha"],
    atmosphere: "Leaves of shaped cloudstuff rustle in the high altitude breeze around a sheet of transparent ice opening straight onto a mile-deep drop to the towers below.",
    services: [
      ["Cloud-Lawn Promenade & Ice Pool Outlook", "Public Skyway park (reached via skycoach or winged mount)"],
      ["Skycoach Ascent to Cloudpool", "1 silver sovereign/mile (SCoT p. 24)"]
    ],
    hooks: [
      "Peer closely through the central ice pool on a clear afternoon and you can spot aerial couriers—or clandestine skycoach rendezvous—hundreds of feet below."
    ]
  },
  {
    key: "azure::Griffon & Hippogriff Perches",
    tier: "minor",
    name: "Griffon & Hippogriff Perches",
    subtitle: "Aristocratic cloud-terraces stabling Skyway's noble aerial mounts",
    districtId: "azure",
    category: "Guilds & Houses",
    catKey: "transit",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Skyway",
      pages: "85",
      shortLabel: "SCoT p. 85",
      ledgerLabel: "Ch. 2, p. 85",
      label: "SCoT Ch. 2, p. 85 (Skyway)"
    },
    summary: "Many Skyway aristocrats disdain descending to street level or hailing public skycoaches, preferring to parade between cloud estates atop personal winged mounts—griffons, hippogriffs, giant eagles, giant owls, and at least one prized pegasus.",
    factionIds: ["sixty-families", "house-vadalis"],
    npcIds: [],
    atmosphere: "Liveried grooms calm proud griffons, hippogriffs, giant owls, and giant eagles along cloud-rimmed balustrades high above common skycoach lanes.",
    services: [
      ["Private Aerial Mount Handling", "Reserved for Skyway estate holders & visiting Sixty guests"],
      ["Public Skycoach Alternative", "1 silver sovereign/mile from public Skyway landings (SCoT p. 24)"]
    ],
    hooks: ["A noble's prized giant eagle bolted from its Azure perch wearing a signet message-tube meant for Wroat."]
  },
  {
    key: "tain-manor",
    tier: "major",
    name: "Tain Manor",
    subtitle: "Cloud-borne seat of House ir'Tain and arbiter of the Sixty Families",
    districtId: "brilliant",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 3",
      section: "Tain Gala, Brilliant & The Sixty Families",
      pages: "32, 86, 112",
      shortLabel: "SCoT pp. 32, 86, 112",
      ledgerLabel: "Ch. 1, p. 32; Ch. 2, p. 86 & Ch. 3, p. 112",
      label: "SCoT Ch. 1, p. 32; Ch. 2, p. 86 & Ch. 3, p. 112 (Tain Gala, Brilliant & The Sixty Families)"
    },
    summary: "Floating atop the sculpted cloudstuff of Brilliant, Tain Manor is the latest palatial estate of Sharn's wealthiest and oldest dynasty, whose gold raised the city's earliest post-Galifar towers and still owns tenements across the lower wards. Matriarch Lady Celyria ir'Tain rules high society from its halls through the monthly Tain Gala, whose standing guest list defines the Sixty Families of Sharn.",
    factionIds: ["sixty-families"],
    npcIds: ["celyria-hass-ir-tain", "evix-ir-marasha", "flamewind"]
  },
  {
    key: "brilliant::Celestial Vista Restaurant",
    tier: "minor",
    name: "Celestial Vista Restaurant",
    subtitle: "Skyway's most famous panoramic dining room, owned by Councilor Evix ir'Marasha",
    districtId: "brilliant",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Dining & Brilliant",
      pages: "15–16, 86, 111",
      shortLabel: "SCoT pp. 15–16, 86",
      ledgerLabel: "Ch. 1, pp. 15–16; Ch. 2, p. 86 & Ch. 3, p. 111",
      label: "SCoT Ch. 1, pp. 15–16; Ch. 2, p. 86 & Ch. 3, p. 111 (Dining & Brilliant)"
    },
    summary: "Owned by eloquent Skyway City Councilor Evix ir'Marasha, the Celestial Vista is the best-known and busiest luxury restaurant in Sharn. Walk-ins without reservations are cheerfully turned away, and its Ghallanda-purified menu pairs Five Nations delicacies with milder Brelish classics suited to wealthy sightseers.",
    factionIds: ["city-council", "sixty-families", "house-ghallanda"],
    npcIds: ["evix-ir-marasha"],
    atmosphere: "Even guests holding reservations wait an hour in the cloud-glass foyer while wealthy tourists drink in horizon-to-horizon views over Central Plateau.",
    services: [
      ["Outstanding Dinner & Fine Wine", "75 silver sovereigns (7.5 gp) per person (SCoT p. 16)"],
      ["Seating Wait (With Reservation)", "~1 hour+ on busy evenings (walk-ins turned away, SCoT p. 86)"]
    ],
    hooks: [
      "Councilor Evix ir'Marasha hosts parliamentary sympathizers at her corner table, openly championing Sharn's recognition as an independent Brelish province."
    ],
    canonNotes: "Evix ir'Marasha is a close confidante of Hass ir'Tain and belongs to the aristocratic cabal seeking to abolish the Brelish monarchy after King Boranel's death—though on municipal votes she reliably sides with upper-class councilors Javan Tomollan, Maza Thadian, and Bestan ir'Tonn (SCoT p. 111)."
  },
  {
    key: "brilliant::Cloud Dragon Restaurant",
    tier: "minor",
    name: "Cloud Dragon Restaurant",
    subtitle: "Warmly hosted Brelish haute-cuisine landmark atop northern Skyway",
    districtId: "brilliant",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Dining & Brilliant",
      pages: "15, 86",
      shortLabel: "SCoT pp. 15, 86",
      ledgerLabel: "Ch. 1, p. 15 & Ch. 2, p. 86",
      label: "SCoT Ch. 1, p. 15 & Ch. 2, p. 86 (Dining & Brilliant)"
    },
    summary: "Offering views every bit as breathtaking as the Celestial Vista without the tourist crowds, the Cloud Dragon celebrates classic Brelish cuisine at its finest—spicy ginger soup, sautéed garlic beef, and curried chicken—under the attentive personal eye of owner Kathya Morn.",
    factionIds: ["sixty-families", "house-ghallanda"],
    npcIds: ["ravvan-mollac-kathya"],
    atmosphere: "Fragrant steam from spicy ginger soup and garlic beef drifts past cloud-balconies as gracious proprietor Kathya Morn personally greets every table.",
    services: [
      ["Skyway Brelish Banquet (Purified)", "75 silver sovereigns (7.5 gp) per person (SCoT pp. 15–16)"],
      ["Reservations & Table Wait", "Far shorter waits than Celestial Vista; locals' favorite"]
    ],
    hooks: [
      "Skyway regulars praise Kathya Morn for greeting every diner personally—a stark contrast to the Azure Gateway's elusive owner across the clouds."
    ],
    canonNotes: "In delicious irony alongside Azure Gateway's false doppelganger rumors, warm hostess Kathya Morn actually IS a shapechanger—a lawful evil aranea wearing human guise. She harbors no grand plot to conquer Sharn and mostly wants to run her beloved restaurant in peace, though she maintains quiet business ties with one of Sharn's criminal syndicates (SCoT p. 86)."
  },
  {
    key: "council-hall-sun-tower",
    tier: "major",
    name: "Council Hall (Sun Tower)",
    subtitle: "Colonnaded crown of Sun Tower and seat of Sharn's 17-member City Council",
    districtId: "highest-towers",
    category: "Civic & Watch",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2 & Ch. 3",
      section: "Highest Towers & The Government of Sharn",
      pages: "38–39, 107–112",
      shortLabel: "SCoT pp. 38–39, 107–112",
      ledgerLabel: "Ch. 2, pp. 38–39 & Ch. 3, pp. 107–112",
      label: "SCoT Ch. 2, pp. 38–39 & Ch. 3, pp. 107–112 (Highest Towers & The Government of Sharn)"
    },
    summary: "Crowning the summit of Sun Tower in Highest Towers, Council Hall is the legislative heart of the City of Towers. Here Sharn's seventeen ward councilors convene weekly to set municipal ordinances, allocate taxes, direct the Sharn Watch, and oversee Lord Mayor Cathan ir'Demell's administration.",
    factionIds: ["city-council", "sixty-families"],
    npcIds: ["cathan-ir-demell", "javan-tomollan", "sorik-sensos", "sava-kharisa", "bestan-ir-tonn"]
  },
  {
    key: "city-archive-vasha-tower",
    tier: "major",
    name: "City Archive (Vasha Tower)",
    subtitle: "Windowless civic vault of Sharn's deeds, lineages, and Letters of Marque",
    districtId: "highest-towers",
    category: "Civic & Watch",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Research & Highest Towers",
      pages: "23, 39",
      shortLabel: "SCoT pp. 23, 39",
      ledgerLabel: "Ch. 1, p. 23 & Ch. 2, p. 39",
      label: "SCoT Ch. 1, p. 23 & Ch. 2, p. 39 (Research & Highest Towers)"
    },
    summary: "Rising near the crown of Vasha Tower in Highest Towers, the City Archive safeguards centuries of Sharn's legal, genealogical, and property documentation. Every legitimate identification paper, tower deed, birth or death roll, and Wharf Watch Letter of Marque issued in the city has its master copy filed within its sealed stacks.",
    factionIds: ["city-council", "kings-citadel", "house-sivis"],
    npcIds: ["cathan-ir-demell", "talleon-haliar-tonan"]
  },
  {
    key: "lyrandar-airship-tower",
    tier: "major",
    name: "Airship Docking Tower (Lyrandar Tower)",
    subtitle: "Elemental sky-port crowning Highest Towers and safest gateway into Sharn",
    districtId: "highest-towers",
    category: "Guilds & Houses",
    catKey: "transit",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 3",
      section: "Gateway to Xen'drik, Highest Towers & Dragon Towers",
      pages: "20, 24, 39, 45",
      shortLabel: "SCoT pp. 20, 39, 45",
      ledgerLabel: "Ch. 1, pp. 20, 24 & Ch. 2, pp. 39, 45",
      label: "SCoT Ch. 1, pp. 20, 24 & Ch. 2, pp. 39, 45 (Gateway to Xen'drik, Highest Towers & Dragon Towers)"
    },
    summary: "Crowning Lyrandar Tower in Highest Towers, the Airship Docking Tower is Sharn's premier aerial port of entry where fire- and air-ringed elemental airships from across Khorvaire moor above the clouds. Of Sharn's three arrival gateways—alongside Terminus Station and the Cliffside river docks—Lyrandar Tower is the least crowded, most prestigious, and by far the safest.",
    factionIds: ["house-lyrandar"],
    npcIds: ["solia-d-lyrandar", "dantian-d-lyrandar"]
  },
  {
    key: "highest-towers::Cannith Tower (Upper Levels)",
    tier: "minor",
    name: "Cannith Tower (Upper Levels)",
    subtitle: "Upper Central Fabricators' Guild galleries crowning House Cannith's tri-ward spire",
    districtId: "highest-towers",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Highest Towers & Dragon Towers",
      pages: "39, 44–45",
      shortLabel: "SCoT pp. 39, 44–45",
      ledgerLabel: "Ch. 2, pp. 39, 44–45",
      label: "SCoT Ch. 2, pp. 39, 44–45 (Highest Towers & Dragon Towers)"
    },
    summary: "Where Cannith Tower pierces Highest Towers in Upper Central, members of House Cannith's Fabricators' Guild operate elite artisan storefronts and commission studios, backed by Upper Central's 100,000-galifar purchase ceiling.",
    factionIds: ["house-cannith"],
    npcIds: ["merrix-d-cannith"],
    atmosphere: "Master artificers in silk-trimmed aprons display bespoke clockwork, mithral inlays, and sealed potions to councilors strolling over from Sun Tower.",
    services: [
      [
        "Upscale Fabricators' Guild Commissions",
        "Up to 100,000 gp Upper Central ward limit (SCoT pp. 38, 44–45)"
      ],
      ["Main Diplomatic Enclave", "Located directly below in Dragon Towers (see Cannith Tower dossier)"]
    ],
    hooks: [
      "A councilor's commissioned construct timepiece vanished between the Upper Central showroom and Dragon Towers' workshops."
    ]
  },
  {
    key: "the-korranath",
    tier: "major",
    name: "The Korranath",
    subtitle: "Ostentatious gold-and-gemstone grand temple of Kol Korran, Sovereign of Trade",
    districtId: "korranath",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Pilgrimage Destinations & Korranath",
      pages: "22, 39–40",
      shortLabel: "SCoT pp. 22, 39–40",
      ledgerLabel: "Ch. 1, p. 22 & Ch. 2, pp. 39–40",
      label: "SCoT Ch. 1, p. 22 & Ch. 2, pp. 39–40 (Pilgrimage Destinations & Korranath)"
    },
    summary: "Giving its name to Sharn's wealthiest financial district, the Korranath is the city's most opulent monument to Kol Korran, Sovereign of World and Wealth. Merchants, bankers, and wide-eyed pilgrims from across Khorvaire throng beneath its glittering dome to pray for prosperous voyages and seal major commercial ventures.",
    factionIds: ["sovereign-host", "sixty-families"],
    npcIds: ["kalphan-riak"]
  },
  {
    key: "kundarak-bank-and-vaults",
    tier: "major",
    name: "Kundarak Bank of Sharn & The Vaults",
    subtitle: "Dwarven financial citadel crowning Kundarak Tower above Sharn's deepest-warded treasury",
    districtId: "korranath",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 3",
      section: "Banking, Storage, Korranath & House Kundarak",
      pages: "12, 24, 39–40, 114–115",
      shortLabel: "SCoT pp. 12, 24, 40, 114",
      ledgerLabel: "Ch. 1, pp. 12, 24; Ch. 2, p. 40 & Ch. 3, pp. 114–115",
      label: "SCoT Ch. 1, pp. 12, 24; Ch. 2, p. 40 & Ch. 3, pp. 114–115 (Banking, Storage, Korranath & House Kundarak)"
    },
    summary: "Perched atop Kundarak Tower in Korranath, the Kundarak Bank of Sharn is the largest and most influential financial institution in the metropolis, holding more construction and commercial loans than the city's other nine banks combined. Beneath its marble banking floors lie The Vaults—an almost separate high-security treasury complex safeguarding priceless heirlooms and relics under the House of Warding's finest abjurations.",
    factionIds: ["house-kundarak", "sixty-families", "house-sivis"],
    npcIds: ["daphane-d-kundarak"]
  },
  {
    key: "korranath::Riak Mansion",
    tier: "minor",
    name: "Riak Mansion",
    subtitle: "Towertop estate of Aurum Platinum Concord lord Kalphan Riak",
    districtId: "korranath",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Central — Korranath",
      pages: "40",
      shortLabel: "SCoT p. 40",
      ledgerLabel: "Ch. 2, p. 40",
      label: "SCoT Ch. 2, p. 40 (Upper Central — Korranath)"
    },
    summary: "Self-made wartime arms financier Kalphan Riak—who serves simultaneously as mayoral High Priest of the Korranath and majority shareholder across six of Sharn's ten banks—maintains this sprawling penthouse manor with open pavilions and a rare towertop garden.",
    factionIds: ["sovereign-host", "sixty-families"],
    npcIds: ["kalphan-riak"],
    atmosphere: "Open marble pavilions and a manicured rooftop garden crown the upper rim of Andith Tower where Korranath meets Mithral Tower.",
    services: [
      ["Private Investment & Banking Audiences", "By appointment with Kalphan Riak's factors"],
      ["Private Dining Club Circle (Upper Central)", "20 galifars/year average ward dues (SCoT p. 14)"]
    ],
    hooks: [
      "Bards note that under the Galifar Code, composing a stinging satire about Kalphan Riak's wartime profiteering isn't illegal—though braving his private guards afterward is another matter (SCoT p. 128)."
    ],
    canonNotes: "Kalphan Riak (NE human expert 5/sorcerer 5) sits on the Aurum's supreme Platinum Concord, using Riak Mansion's garden pavilions to coordinate ruthless commercial conspiracies across Sharn and Breland—and unsuccessfully pressuring neighbor Councilor Javan Tomollan to join (SCoT p. 40)."
  },
  {
    key: "korran-thiven::Private Finance Houses & Moneychangers",
    tier: "minor",
    name: "Private Finance Houses & Moneychangers",
    subtitle: "Heavily guarded brokerages and currency exchanges of 'Korran's Blade'",
    districtId: "korran-thiven",
    category: "Markets & Shops",
    catKey: "market",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Banking & Korran-Thiven",
      pages: "12, 40",
      shortLabel: "SCoT pp. 12, 40",
      ledgerLabel: "Ch. 1, p. 12 & Ch. 2, p. 40",
      label: "SCoT Ch. 1, p. 12 & Ch. 2, p. 40 (Banking & Korran-Thiven)"
    },
    summary: "Named 'Korran's Blade' in Dwarven, Korran-Thiven pairs five major private banks with thirty moneychangers and brokerages far more obsessed with defending wealth than flaunting it. Hired House Deneith Blademarks and private guards stand watch on every terrace.",
    factionIds: ["house-kundarak", "house-deneith"],
    npcIds: ["daphane-d-kundarak"],
    atmosphere: "Private mercenaries in crisp livery flank nearly every doorway and balcony as coin-scales clink behind iron grilles.",
    services: [
      [
        "Coinage, Gem & Letter-of-Credit Exchange",
        "5 banks & 30 moneychangers (100,000 gp ward limit, SCoT p. 40)"
      ],
      ["Contracted Guard Escorts", "Heavily patrolled by private security & Deneith retainers"]
    ],
    hooks: [
      "Travelers carrying heavy chests of Xen'drik gold convert coin into light Kundarak letters of credit here before descending into greedier wards."
    ],
    canonNotes: "Kalphan Riak and fellow Aurum Concordat financiers hold controlling stakes in six of the ten non-Kundarak banks split across Korranath and Korran-Thiven (SCoT p. 40)."
  },
  {
    key: "korran-thiven::Hendra ir'Kavay's Salon",
    tier: "minor",
    name: "Hendra ir'Kavay's Salon",
    subtitle: "Upper Central townhouse salon of Wayfinder liaison Hendra ir'Kavay",
    districtId: "korran-thiven",
    category: "Landmarks & Culture",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Central — Korran-Thiven",
      pages: "38, 40",
      shortLabel: "SCoT pp. 38, 40",
      ledgerLabel: "Ch. 2, pp. 38, 40",
      label: "SCoT Ch. 2, pp. 38, 40 (Upper Central — Korran-Thiven)"
    },
    summary: "Wealthy aristocrat and savvy treasure-broker Hendra ir'Kavay hosts lively Upper Central gatherings connecting well-heeled financiers with returning explorers, Morgrave scholars, and Wayfinder members.",
    factionIds: ["sixty-families"],
    npcIds: ["hendra-ir-kavay", "boroman-ir-dayne"],
    atmosphere: "Maps of Xen'drik and auction ledgers share parlor tables where wealthy investors size up mud-stained expedition leaders.",
    services: [
      ["Expedition Backing & Relic Brokerage", "Connects solvent Upper Central patrons with proven delvers"],
      ["Wayfinder Foundation Introductions", "Handled directly by Hendra ir'Kavay as Sharn liaison"]
    ],
    hooks: [
      "Hendra's passion for ancient history is frankly mercenary—bring her verifiable coordinates to an unlooted vault and she will line up backers by nightfall."
    ]
  },
  {
    key: "korran-thiven::Wayfinder Foundation",
    tier: "minor",
    name: "Wayfinder Foundation",
    subtitle: "Sharn chapterhouse of Lord Boroman ir'Dayne's elite explorers' society",
    districtId: "korran-thiven",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Employment, Gateway to Xen'drik & Korran-Thiven",
      pages: "17, 19–20, 40",
      shortLabel: "SCoT pp. 17, 40",
      ledgerLabel: "Ch. 1, pp. 17, 19–20 & Ch. 2, p. 40",
      label: "SCoT Ch. 1, pp. 17, 19–20 & Ch. 2, p. 40 (Employment, Gateway to Xen'drik & Korran-Thiven)"
    },
    summary: "Though modest in size compared to its Fairhaven or Korranberg halls, the Wayfinder Foundation's Korran-Thiven office—overseen locally by liaison Hendra ir'Kavay—is a vital staging post for high-tier expeditions into Xen'drik and Sharn's own sealed Depths.",
    factionIds: ["sixty-families"],
    npcIds: ["hendra-ir-kavay", "boroman-ir-dayne"],
    atmosphere: "Compact, wood-paneled briefing rooms hung with Thunder Sea charts and portraits of celebrated Khorvairian pathfinders.",
    services: [
      ["Wayfinder Expedition Grants", "Awarded to accomplished explorers tackling Xen'drik or The Depths"],
      ["Cartographic & Charter Referrals", "Coordinates Stormreach passages & Letters of Marque"]
    ],
    hooks: [
      "A Wayfinder survey team overdue from UnderSharn left sealed contingency instructions with Hendra ir'Kavay to be opened after fourteen days."
    ]
  },
  {
    key: "mithral-tower::Tomollan Estate",
    tier: "minor",
    name: "Tomollan Estate",
    subtitle: "Filigree-trimmed Upper Central residence of City Councilor Javan Tomollan",
    districtId: "mithral-tower",
    category: "Civic & Watch",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2 & Ch. 3",
      section: "Mithral Tower & City Council",
      pages: "40, 108",
      shortLabel: "SCoT pp. 40, 108",
      ledgerLabel: "Ch. 2, p. 40 & Ch. 3, p. 108",
      label: "SCoT Ch. 2, p. 40 & Ch. 3, p. 108 (Mithral Tower & City Council)"
    },
    summary: "Home of Upper Central Councilor Javan Tomollan, a tough-minded former House Lyrandar trade negotiator and close ally of Lord Mayor Cathan ir'Demell who fiercely champions Upper Central's propertied elite.",
    factionIds: ["city-council", "sixty-families"],
    npcIds: ["javan-tomollan"],
    atmosphere: "Gleaming mithral-chased gates and disciplined private sentries guard the townhouse of Upper Central's sharpest political bargainer.",
    services: [["Upper Central Council Petitions", "Heard by appointment; rewards proven competence & hard work"]],
    hooks: [
      "Middle Central rival Councilor Sorik Sensos is obsessed with humiliating Tomollan before Tomollan displaces Sensos on the Sixty Families' gala roster (SCoT pp. 108, 112)."
    ],
    canonNotes: "The Aurum's Platinum Concord has repeatedly tried to recruit Javan Tomollan for his immense personal fortune and sway over the Lord Mayor, but Tomollan has rebuffed every overture so far (SCoT p. 40)."
  },
  {
    key: "mithral-tower::Mithral-Filigree Manors",
    tier: "minor",
    name: "Mithral-Filigree Manors",
    subtitle: "Sharn's premier downtown aristocratic residences",
    districtId: "mithral-tower",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Places to Live & Mithral Tower",
      pages: "22–23, 40",
      shortLabel: "SCoT pp. 23, 40",
      ledgerLabel: "Ch. 1, p. 23 & Ch. 2, p. 40",
      label: "SCoT Ch. 1, p. 23 & Ch. 2, p. 40 (Places to Live & Mithral Tower)"
    },
    summary: "With 250 upscale estates adorned in signature mithral scrollwork, Mithral Tower is the most coveted downtown residential address in Sharn—matched in prestige only by suburban Oak Towers and Crystal Bridge.",
    factionIds: ["sixty-families"],
    npcIds: ["javan-tomollan"],
    atmosphere: "Spacious stone-and-mithral penthouses look down over Sun Tower's colonnades in serene, heavily patrolled luxury.",
    services: [
      ["Upscale Residence Rent (Sharn Rate)", "20–160 galifars/month (average 80 gp, SCoT p. 23)"],
      ["Upscale Residence Purchase", "5,000–40,000 galifars (average 20,000 gp, SCoT p. 23)"]
    ],
    hooks: ["Sword Point Watch details respond within moments to any disturbance along Mithral Tower's skywalks."]
  },
  {
    key: "aurora-gallery",
    tier: "major",
    name: "Aurora Gallery",
    subtitle: "Sharn's premier high-society magic item auction house in Platinum Heights",
    districtId: "platinum-heights",
    category: "Magic & Arcane",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Antiquities, Magic Items & Platinum Heights",
      pages: "12, 22, 41",
      shortLabel: "SCoT pp. 12, 22, 41",
      ledgerLabel: "Ch. 1, pp. 12, 22 & Ch. 2, p. 41",
      label: "SCoT Ch. 1, pp. 12, 22 & Ch. 2, p. 41 (Antiquities, Magic Items & Platinum Heights)"
    },
    summary: "Standing among the lavish storefronts of Platinum Heights, Aurora Gallery is a unique Sharn institution: an exclusive magic item and fine-antiquities auction house catering to aristocrats, merchant princes, and triumphant expeditions. Nowhere else in Breland do relics worth up to 130,000 galifars regularly cross the block.",
    factionIds: ["sixty-families", "house-kundarak"],
    npcIds: ["jaetha-sannid", "haras-kant"]
  },
  {
    key: "platinum-heights::Gray Dragon Inn",
    tier: "minor",
    name: "Gray Dragon Inn",
    subtitle: "Sumptuous luxury suites near the pinnacle of the Tower of Gold",
    districtId: "platinum-heights",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Places to Stay & Platinum Heights",
      pages: "23, 41",
      shortLabel: "SCoT pp. 23, 41",
      ledgerLabel: "Ch. 1, p. 23 & Ch. 2, p. 41",
      label: "SCoT Ch. 1, p. 23 & Ch. 2, p. 41 (Places to Stay & Platinum Heights)"
    },
    summary: "Perched near the crown of the Tower of Gold in Platinum Heights, the Gray Dragon Inn provides Sharn's most refined non-Skyway hotel accommodations for visiting nobles, Aurora Gallery bidders, and wealthy envoys.",
    factionIds: ["sixty-families"],
    npcIds: [],
    atmosphere: "Liveried attendants usher foreign dignitaries and merchant princes into hushed, velvet-hung suites high atop the Tower of Gold.",
    services: [
      ["Tower of Gold Luxury Suites", "Upscale hotel rates (2–4+ galifars/night, SCoT pp. 23, 41)"],
      ["Concierge & Skycoach Valet", "Direct skybridge access to Sannid's & Aurora Gallery"]
    ],
    hooks: [
      "A visiting Korranberg gem-broker booked the top suite of the Gray Dragon ahead of tomorrow's Aurora Gallery auction and wants discreet overnight warders."
    ]
  },
  {
    key: "platinum-heights::Sannid's Restaurant",
    tier: "minor",
    name: "Sannid's Restaurant",
    subtitle: "Third-generation Brelish culinary institution famed for Khorvaire's deepest wine cellar",
    districtId: "platinum-heights",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Dining & Platinum Heights",
      pages: "15–16, 41",
      shortLabel: "SCoT pp. 15–16, 41",
      ledgerLabel: "Ch. 1, pp. 15–16 & Ch. 2, p. 41",
      label: "SCoT Ch. 1, pp. 15–16 & Ch. 2, p. 41 (Dining & Platinum Heights)"
    },
    summary: "Run by charming third-generation chef Jaetha Sannid, Sannid's is celebrated across Khorvaire for pairing spicy Brelish specialties, Karrnathi sausage, Aundairian veal in tomato gravy, and Mrorian stroganoff with an unmatched international cellar including rare Aerenal spirits.",
    factionIds: [],
    npcIds: ["jaetha-sannid"],
    atmosphere: "Silver-haired chef Jaetha Sannid glides between candlelit tables recommending rare Aereni spirits alongside spicy Brelish entrées.",
    services: [
      ["Excellent Dinner & Vintage Wine", "40 silver sovereigns (4 galifars) per person (SCoT p. 16)"],
      ["Rare Aerenal Spirits Reserve", "Offered selectively to discerning connoisseurs (SCoT p. 41)"]
    ],
    hooks: [
      "A crate of irreplaceable Aerenal spirits bound for Jaetha Sannid's cellar was hijacked between Grayflood's cranes and Precarious."
    ]
  },
  {
    key: "skysedge-park::Skysedge Park & Tower",
    tier: "minor",
    name: "Skysedge Park & Tower",
    subtitle: "Sound-dampened towertop meadows watched over by the 100-foot Iron Guardian",
    districtId: "skysedge-park",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Central — Skysedge Park",
      pages: "41–42",
      shortLabel: "SCoT pp. 41–42",
      ledgerLabel: "Ch. 2, pp. 41–42",
      label: "SCoT Ch. 2, pp. 41–42 (Upper Central — Skysedge Park)"
    },
    summary: "Largest of the district's three rooftop parks atop Skysedge Tower, Skysedge Park nurtures deep earth, orchards, and ponds for Upper Central strollers and ~400 Eldeen Reaches immigrants. At its gate towers the Iron Guardian—a 100-foot House Cannith statue rumored in legend to be a dormant War of the Mark colossus.",
    factionIds: ["house-cannith"],
    npcIds: ["kellas-ir-moran"],
    atmosphere: "City clamor fades beneath magical sound-wards as fruit trees, grass, and three shimmering ponds unfold under the shadow of a hundred-foot iron colossus.",
    services: [
      ["Public Rooftop Arboretum & Ponds", "Free daylight entry; city noise magically dampened"],
      [
        "Skysedge Tower Lower Tiers",
        "Upscale shops below the crown; Ellfate's Eatery sits at its Lower Central base"
      ]
    ],
    hooks: [
      "Artificers debate whether the 100-foot Iron Guardian at the park gate is merely an ancient monument or an unawakened War of the Mark construct awaiting a command word."
    ]
  },
  {
    key: "skysedge-park::Carosten Park & The Gatehouse",
    tier: "minor",
    name: "Carosten Park & The Gatehouse",
    subtitle: "Unassuming park caretaker cottage concealing Sharn's Gatekeeper druid sanctuary",
    districtId: "skysedge-park",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Skysedge Park & Stoneyard",
      pages: "41–42, 85",
      shortLabel: "SCoT pp. 42, 85",
      ledgerLabel: "Ch. 2, pp. 41–42, 85",
      label: "SCoT Ch. 2, pp. 41–42, 85 (Skysedge Park & Stoneyard)"
    },
    summary: "Tucked near the cliff-edge of Carosten Park stands The Gatehouse—mistaken by casual passersby for a groundskeeper's shed, yet sacred to the Gatekeeper druids who monitor Sharn's Syrania manifest zone, high-tier spellcasting, and planar seals.",
    factionIds: [],
    npcIds: ["teln-druid"],
    atmosphere: "Strollers pass a modest stone gardener's cottage near the plateau rim without suspecting ancient druidic wards hum beneath its flagstones.",
    services: [
      ["Planar Breach & Manifest Zone Vigil", "Monitored quietly by Gatekeeper druids (+Stoneyard scout Teln)"],
      ["Druidic Counsel", "Extended to allies defending Sharn's natural & planar balance"]
    ],
    hooks: [
      "The Gatekeepers care little about routine wizard summonings, but troubling tremors from sealed ruins in The Depths have them quietly seeking trustworthy delvers (SCoT p. 42)."
    ]
  },
  {
    key: "skysedge-park::Lord Kellas ir'Moran's Estate",
    tier: "minor",
    name: "Lord Kellas ir'Moran's Estate",
    subtitle: "Ancestral Sixty Families manor of aged Brelish general Lord Kellas ir'Moran",
    districtId: "skysedge-park",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Central — Skysedge Park",
      pages: "41",
      shortLabel: "SCoT p. 41",
      ledgerLabel: "Ch. 2, p. 41",
      label: "SCoT Ch. 2, p. 41 (Upper Central — Skysedge Park)"
    },
    summary: "Seat of Lord Kellas ir'Moran ('the General'), a member of the Sixty Families who commanded Breland's Army of the East for the first forty years of the Last War before retreating into decades of seclusion after the Day of Ashes (3 Dravago 943 YK).",
    factionIds: ["sixty-families"],
    npcIds: ["kellas-ir-moran"],
    atmosphere: "A weathered second-century dwarf nobleman in crisp Army of the East dress uniform swaps campaign tales beneath ancestral battle standards.",
    services: [
      [
        "Audience with 'The General'",
        "+5 Diplomacy for Brelish veterans; -5 for foreign soldiers, elves, Cyrans, or mentioning the Day of Ashes"
      ]
    ],
    hooks: [
      "As 3 Dravago (the Day of Ashes) approaches, bitter old Lord Kellas may use his military contacts and Sixty wealth to stir up trouble against Valenar or Cyran figures in Sharn."
    ]
  },
  {
    key: "ambassador-towers-embassies",
    tier: "major",
    name: "Foreign Embassies & Consulates",
    subtitle: "Eleven sovereign diplomatic compounds flying Khorvaire, Aereni, and Riedran banners",
    districtId: "ambassador-towers",
    category: "Civic & Watch",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2 & Ch. 3",
      section: "Ambassador Towers & Foreign Powers",
      pages: "42, 115–123",
      shortLabel: "SCoT pp. 42, 115–123",
      ledgerLabel: "Ch. 2, p. 42 & Ch. 3, pp. 115–123",
      label: "SCoT Ch. 2, p. 42 & Ch. 3, pp. 115–123 (Ambassador Towers & Foreign Powers)"
    },
    summary: "Clustered around the monumental skybridges of Ambassador Towers right beside the King's Citadel, eleven foreign nations maintain official embassies and consulates in Sharn: Aundair, Cyre, Karrnath, the Lhazaar Principalities, the Mror Holds, the Talenta Plains, Thrane, Valenar, Zilargo, Aerenal, and Riedra. Though the Treaty of Thronehold ended open warfare two years ago, every compound operates on the assumption that the peace may only be an intermission.",
    factionIds: ["kings-citadel", "house-sivis", "house-medani"],
    npcIds: [
      "alais-ir-lantar",
      "helais-ir-lantar",
      "jairan-ir-dain-tyrala",
      "holt-cyre",
      "syra-malen-torr",
      "kanarr-talan",
      "jorasesh",
      "helkashtai",
      "minharkhad",
      "tasho-mol-doras",
      "doran-del-doras",
      "lady-taelira",
      "anador-ir-laisha",
      "daera-sorandal",
      "lain-soldorak"
    ]
  },
  {
    key: "ambassador-towers::The Brelish Museum of Fine Art (Farhaven Tower)",
    tier: "minor",
    name: "The Brelish Museum of Fine Art (Farhaven Tower)",
    subtitle: "Breland's national art gallery and royal Xen'drik collection near the Bazaar Bridge",
    districtId: "ambassador-towers",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Antiquities & Ambassador Towers",
      pages: "12, 42",
      shortLabel: "SCoT pp. 12, 42",
      ledgerLabel: "Ch. 1, p. 12 & Ch. 2, p. 42",
      label: "SCoT Ch. 1, p. 12 & Ch. 2, p. 42 (Antiquities & Ambassador Towers)"
    },
    summary: "Occupying Farhaven Tower in Ambassador Towers, Breland's national museum boasts an unequaled collection of Galifar-era and Brelish master paintings alongside a proud Crown-curated Xen'drik antiquities wing.",
    factionIds: ["kings-citadel"],
    npcIds: [],
    atmosphere: "Antebellum Galifar masterworks hang beside gleaming Xen'drik bronzes in stately halls steps from the Bazaar Bridge.",
    services: [
      ["National Painting & Sculpture Galleries", "World-famous antebellum Galifar & Brelish masterworks"],
      [
        "Crown Xen'drik Antiquities Wing",
        "Smaller than Morgrave's Dezina Museum, backed by royal colonial pride"
      ]
    ],
    hooks: [
      "Its proximity to the Bazaar Bridge into Middle Dura makes Farhaven Tower a tempting target for audacious art thieves—and a favorite diplomatic rendezvous."
    ]
  },
  {
    key: "kings-citadel",
    tier: "major",
    name: "The Citadel (Andith Tower)",
    subtitle: "Fortified Sharn bastion of the King's Citadel, Dark Lanterns, and High-Security Prison",
    districtId: "ambassador-towers",
    category: "Civic & Watch",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2, Ch. 3 & Ch. 4",
      section: "Ambassador Towers, Prisons of Sharn & The King's Citadel",
      pages: "42, 112, 133, 135, 138–140",
      shortLabel: "SCoT pp. 42, 133, 138–140",
      ledgerLabel: "Ch. 2, p. 42 & Ch. 4, pp. 133, 138–140",
      label: "SCoT Ch. 2, p. 42 & Ch. 4, pp. 133, 138–140 (Ambassador Towers, Prisons of Sharn & The King's Citadel)"
    },
    summary: "Occupying the heavily fortified middle and upper tiers of Andith Tower in Ambassador Towers, The Citadel is the supreme seat of royal Brelish authority in Sharn. Commanded by Knight-Marshal Sir Banarak Tithon, it houses the King's Citadel—including the intelligence-gathering Dark Lanterns, King's Swords, and King's Wands—as well as the central administration of the Sharn Watch and the city's inescapable maximum-security prison.",
    factionIds: ["kings-citadel", "sharn-watch"],
    npcIds: ["banarak-tithon", "talleon-haliar-tonan", "zaira-dane", "iyan-ir-talan"]
  },
  {
    key: "ambassador-towers::Athania's Companions",
    tier: "minor",
    name: "Athania's Companions",
    subtitle: "Diplomatic escort salon and covert House Phiarlan espionage ring",
    districtId: "ambassador-towers",
    category: "Landmarks & Culture",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Companionship & Ambassador Towers",
      pages: "14, 42, 44",
      shortLabel: "SCoT pp. 14, 42, 44",
      ledgerLabel: "Ch. 1, p. 14 & Ch. 2, pp. 42, 44",
      label: "SCoT Ch. 1, p. 14 & Ch. 2, pp. 42, 44 (Companionship & Ambassador Towers)"
    },
    summary: "Led by refined elven proprietor Athania, this exclusive Ambassador Towers agency provides witty, cultured evening companions for visiting diplomats, noble heirs, and upper-ward patrons.",
    factionIds: ["house-phiarlan"],
    npcIds: ["athania"],
    atmosphere: "Poised, multilingual companions in courtier silks accompany foreign envoys to Upper Menthis operas and Skyway banquets.",
    services: [["High-Society Escort Companion (One Evening)", "2 galifars standard rate (SCoT p. 14)"]],
    hooks: [
      "An envoy who dined with one of Athania's escorts fears he let slip details of a sensitive trade treaty after too much Aerenal wine."
    ],
    canonNotes: "Athania (N female elf rogue 8) is secretly a dragonmarked heir of House Phiarlan—a fact hidden even from most of her staff. Every escort files a detailed post-evening intelligence report for Athania, who sells choice diplomatic secrets to interested buyers while hoarding the deadliest leverage for the day her cover breaks (SCoT p. 44)."
  },
  {
    key: "dava-gate::Calsin Tower Professional Floors",
    tier: "minor",
    name: "Calsin Tower Professional Floors",
    subtitle: "Themed professional business parks including an entire floor devoted to beasts",
    districtId: "dava-gate",
    category: "Markets & Shops",
    catKey: "market",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Central — Dava Gate",
      pages: "44",
      shortLabel: "SCoT p. 44",
      ledgerLabel: "Ch. 2, p. 44",
      label: "SCoT Ch. 2, p. 44 (Middle Central — Dava Gate)"
    },
    summary: "Dava Gate groups skilled specialists into residential-looking business parks inside towers like Calsin Tower—whose famous animal-care tier brings together an animal trainer, kennel, falconry mews, stable, and veterinarian on a single sky-level.",
    factionIds: [],
    npcIds: ["sorik-sensos"],
    atmosphere: "Quiet townhouse-style suites cluster cartographers and sages on one tier, while hawks mew and hounds bark across Calsin Tower's dedicated animal floor.",
    services: [
      [
        "Animal Trainer, Kennel, Mews & Veterinarian",
        "Clustered on Calsin Tower's animal-services floor (SCoT p. 44)"
      ],
      [
        "Cartographers, Architects, Sages & Fortunetellers",
        "40 upscale & 80 average service offices (40,000 gp ward limit)"
      ]
    ],
    hooks: [
      "An exotic creature smuggled out of Xen'drik was left overnight with Calsin Tower's veterinarian—and its owner never returned."
    ]
  },
  {
    key: "dava-gate::Middle Central Legal & Accountancy Chambers",
    tier: "minor",
    name: "Middle Central Legal & Accountancy Chambers",
    subtitle: "Senior barristers, contract scribes, and mercantile auditors serving Central Plateau",
    districtId: "dava-gate",
    category: "Civic & Watch",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Legal Aid & Dava Gate",
      pages: "22, 44, 132",
      shortLabel: "SCoT pp. 22, 44",
      ledgerLabel: "Ch. 1, p. 22; Ch. 2, p. 44 & Ch. 4, p. 132",
      label: "SCoT Ch. 1, p. 22; Ch. 2, p. 44 & Ch. 4, p. 132 (Legal Aid & Dava Gate)"
    },
    summary: "Serving Dragon Towers enclaves and Tradefair merchants next door, Dava Gate's legal suites house Sharn's sharpest trial barristers, contract mediators, and bookkeepers.",
    factionIds: ["house-sivis"],
    npcIds: ["sorik-sensos"],
    atmosphere: "Sivis-notarized resilient parchments stack high in hushed chambers where senior barristers rehearse three-round jury arguments.",
    services: [
      [
        "Standard Advocate / Senior Dava Gate Barrister",
        "1–5 gp/day | 10–17+ gp/day for court representation (SCoT pp. 22, 132)"
      ],
      ["Notarized Resilient Contract Drafting", "Handled alongside House Sivis Speakers' Guild"]
    ],
    hooks: [
      "In Brelish trial-by-jury, the stronger barrister wins two of three Profession (barrister) rounds—making a top Dava Gate advocate worth their weight in platinum (SCoT p. 132)."
    ]
  },
  {
    key: "cannith-tower",
    tier: "major",
    name: "Cannith Tower & Enclave",
    subtitle: "Tri-ward spire of Baron Merrix d'Cannith and diplomatic seat of Cannith South",
    districtId: "dragon-towers",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 2 & Ch. 3",
      section: "Dragon Towers & House Cannith",
      pages: "39, 44–45, 48, 112–113",
      shortLabel: "SCoT pp. 44–45, 112–113",
      ledgerLabel: "Ch. 2, pp. 44–45 & Ch. 3, pp. 112–113",
      label: "SCoT Ch. 2, pp. 44–45 & Ch. 3, pp. 112–113 (Dragon Towers & House Cannith)"
    },
    summary: "Inhabiting the entirety of Cannith Tower across Upper, Middle, and Lower Central Plateau, Cannith Enclave is the public and diplomatic headquarters of House Cannith South under Baron Merrix d'Cannith. From here the House of Making coordinates the engineers who maintain Sharn's soaring towers and skybridges, the alchemists who brew most of the city's 1st-level potions, and the elite artisans of the Fabricators' Guild.",
    factionIds: ["house-cannith", "sixty-families"],
    npcIds: ["merrix-d-cannith", "tarya-d-cannith", "menya-d-cannith"]
  },
  {
    key: "dragon-towers::Tharashk Enclave & Globe Information Agency",
    tier: "minor",
    name: "Tharashk Enclave & Globe Information Agency",
    subtitle: "Three-tower Finders' Guild stronghold of Yevgen Torrn and Kava Velderan's master sleuths",
    districtId: "dragon-towers",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Find Someone & Dragon Towers",
      pages: "19, 44",
      shortLabel: "SCoT pp. 19, 44",
      ledgerLabel: "Ch. 1, p. 19 & Ch. 2, p. 44",
      label: "SCoT Ch. 1, p. 19 & Ch. 2, p. 44 (Find Someone & Dragon Towers)"
    },
    summary: "Spanning multiple levels of three towers near Sword Point, Tharashk Enclave houses much of Sharn's half-orc community under master inquisitive Yevgen Torrn, alongside Kava Velderan's renowned Globe Information Agency—whose motto is that she can find anyone, anywhere.",
    factionIds: ["house-tharashk"],
    npcIds: ["yevgen-torrn", "kava-velderan"],
    atmosphere: "Half-orc prospectors and sharp-eyed Finders' Guild inquisitives cross bridges linking three towers near Sword Point.",
    services: [
      ["Standard Inquisitive Retainer", "1–2 galifars/day + expenses (higher for Yevgen Torrn or Kava Velderan)"],
      [
        "Locate Object / Locate Creature / Scrying",
        "60 gp | 120–240 gp | 280+ gp divination support (SCoT p. 19)"
      ],
      ["House Tharashk Xen'drik Guides", "1 gp/day unmarked | 3 gp/day Least Mark (SCoT p. 20)"]
    ],
    hooks: [
      "Cases at the Globe Information Agency only reach Kava Velderan's desk when every junior operative has declared them impossible."
    ]
  },
  {
    key: "dragon-towers::Sivis Enclave & Kundarak Enclave (Sivis Tower)",
    tier: "minor",
    name: "Sivis Enclave & Kundarak Enclave (Sivis Tower)",
    subtitle: "Calligraphic Speakers' Guild hub sharing marble corridors with House Kundarak's diplomatic hall",
    districtId: "dragon-towers",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 3",
      section: "Communication, Dragon Towers & House Sivis",
      pages: "13, 45, 115",
      shortLabel: "SCoT pp. 13, 45, 115",
      ledgerLabel: "Ch. 1, p. 13; Ch. 2, p. 45 & Ch. 3, p. 115",
      label: "SCoT Ch. 1, p. 13; Ch. 2, p. 45 & Ch. 3, p. 115 (Communication, Dragon Towers & House Sivis)"
    },
    summary: "Inside Sivis Tower, Solirion Torralyn d'Sivis directs Sharn's Speakers' Guild and its largest message station—the sole post in Sharn offering whispering wind and sending dispatches—sharing the spire with House Kundarak's heavily guarded Middle Central diplomatic enclave.",
    factionIds: ["house-sivis", "house-kundarak"],
    npcIds: ["solirion-d-sivis", "daphane-d-kundarak"],
    atmosphere: "Dazzling dwarven gemstone mosaics meet intricate gnomish script-carvings inside one of Sharn's most tightly warded towers.",
    services: [
      ["Speaking Stone Dispatch", "5 galifars/page (+15 silver sovereigns street courier, SCoT p. 13)"],
      [
        "Whispering Wind (22 words) / Sending",
        "50 galifars | 250 galifars (Dragon Towers station only, SCoT p. 13)"
      ],
      [
        "Notarized Records of Legal Acquisition",
        "Certifies up to 6 Xen'drik relics per resilient page (SCoT p. 129)"
      ]
    ],
    hooks: [
      "House Sivis maintains strict neutrality across every faction in Sharn—even keeping the Zilargo Embassy at polite arm's length."
    ]
  },
  {
    key: "twelve-dragonmarked-enclaves",
    tier: "major",
    name: "Dragon Towers House Enclaves",
    subtitle: "Commercial nerve center of Khorvaire housing all twelve recognized Dragonmarked Houses",
    districtId: "dragon-towers",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 3",
      section: "Communication, Healing, Dragon Towers & The Dragonmarked Houses",
      pages: "13, 20, 44–45, 112–115",
      shortLabel: "SCoT pp. 44–45, 112–115",
      ledgerLabel: "Ch. 2, pp. 44–45 & Ch. 3, pp. 112–115",
      label: "SCoT Ch. 2, pp. 44–45 & Ch. 3, pp. 112–115 (Communication, Healing, Dragon Towers & The Dragonmarked Houses)"
    },
    summary: "Because the Dragonmarked Houses view themselves as sovereign extranational powers reluctant to bow to royal capitals, they conduct more high-level commerce in Sharn's Dragon Towers than anywhere else on Khorvaire. All twelve recognized lineages (thirteen counting both Phiarlan and Thuranni) maintain grand heraldic enclaves linked by twenty skybridges across Middle Central Plateau.",
    factionIds: [
      "house-lyrandar",
      "house-sivis",
      "house-tharashk",
      "house-kundarak",
      "house-cannith",
      "house-deneith",
      "house-jorasco",
      "house-orien",
      "house-ghallanda",
      "house-vadalis",
      "house-medani",
      "house-phiarlan",
      "house-thuranni"
    ],
    npcIds: [
      "solia-d-lyrandar",
      "solirion-d-sivis",
      "yevgen-torrn",
      "kava-velderan",
      "daphane-d-kundarak",
      "merrix-d-cannith",
      "lalia-tasra-deneith"
    ]
  },
  {
    key: "dragon-towers::House Tarkanan Mansion",
    tier: "minor",
    name: "House Tarkanan Mansion",
    subtitle: "Thora Tavin's hidden aberrant-mark guild headquarters nestled among the Twelve Houses",
    districtId: "dragon-towers",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2 & Ch. 5",
      section: "Dragon Towers & House Tarkanan",
      pages: "45, 153–155",
      shortLabel: "SCoT pp. 45, 153–155",
      ledgerLabel: "Ch. 2, p. 45 & Ch. 5, pp. 153–155",
      label: "SCoT Ch. 2, p. 45 & Ch. 5, pp. 153–155 (Dragon Towers & House Tarkanan)"
    },
    summary: "Passing as the private residence of seemingly unmarked noblewoman Thora Tavin, this spacious mansion hidden right amid Dragon Towers' gleaming enclaves serves as the secret nerve center of House Tarkanan—coordinating high-stakes burglaries, assassinations, forgeries, and loan-sharking across Sharn.",
    factionIds: ["house-tarkanan"],
    npcIds: ["thora-tavin"],
    atmosphere: "Behind the quiet shutters of an upscale Dragon Towers townhome, aberrant-marked thieves and assassins mock the Dragonmarked Houses from a stone's throw away.",
    services: [
      ["Contract Assassination", "300 gp × target level (up to 5× for high-profile targets, SCoT p. 15)"],
      ["Commissioned Burglary", "20% of stolen goods' value (SCoT p. 15)"]
    ],
    hooks: [
      "Not even Thora Tavin's closest lieutenants know she bears an aberrant dragonmark of her own—or that she has quietly courted Redcloak Lt. Molin Kaine."
    ],
    canonNotes: "Wholly hidden from public knowledge: Thora Tavin (LE human expert 3/rogue 6) conceals her aberrant mark from everyone while steering Tarkanan assassins like Zaeurl and Rorsa against Dragonmarked heirs, aided by covert tips from Warden Towers Watch Commander Silaena Cazal and cynical truces with Dark Lanterns chief Capt. Talleon (SCoT pp. 45, 136, 139, 154–155)."
  },
  {
    key: "pavilion-of-the-host",
    tier: "major",
    name: "Pavilion of the Host",
    subtitle: "Grand open-air temple ring honoring all nine deities of the Sovereign Host",
    districtId: "sovereign-towers",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 4",
      section: "Festivals, Sovereign Towers & Mystical Punishment",
      pages: "22, 24, 30–31, 45–46, 134",
      shortLabel: "SCoT pp. 30–31, 45–46",
      ledgerLabel: "Ch. 1, pp. 30–31 & Ch. 2, pp. 45–46",
      label: "SCoT Ch. 1, pp. 30–31 & Ch. 2, pp. 45–46 (Festivals, Sovereign Towers & Mystical Punishment)"
    },
    summary: "Dominating the sacred skyline of Sovereign Towers, the Pavilion of the Host is Sharn's largest and most revered Sovereign Host cathedral complex. Built as a vast open-air tower ringed by nine individual temples—one for each Sovereign deity—it serves as the ceremonial heart of citywide holy days under High Priest Phthaso Mogan.",
    factionIds: ["sovereign-host"],
    npcIds: ["phthaso-mogan"]
  },
  {
    key: "cathedral-of-the-cleansing-flame",
    tier: "major",
    name: "Cathedral of the Cleansing Flame",
    subtitle: "Sharn's grandest Silver Flame cathedral and seat of Archierophant Ythana Morr",
    districtId: "sovereign-towers",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 2 & Ch. 4",
      section: "Sovereign Towers & Church Jurisdiction",
      pages: "24, 46, 82, 130",
      shortLabel: "SCoT pp. 46, 130",
      ledgerLabel: "Ch. 2, p. 46 & Ch. 4, p. 130",
      label: "SCoT Ch. 2, p. 46 & Ch. 4, p. 130 (Sovereign Towers & Church Jurisdiction)"
    },
    summary: "Named in honor of the Church of the Silver Flame's historic crusades to purge Khorvaire of supernatural evil, the Cathedral of the Cleansing Flame is the supreme seat of Flame authority in Sharn. From its gleaming marble sanctuary in Sovereign Towers, regional Archierophant Ythana Morr presides over formal Thrane diplomatic services, templar commissions, and ecclesiastical decrees.",
    factionIds: ["silver-flame"],
    npcIds: ["ythana-morr", "anador-ir-laisha"]
  },
  {
    key: "sword-point-garrison",
    tier: "major",
    name: "Sword Point Garrison",
    subtitle: "Five-tower sky-fortress commanding 504 Sharn Watch guards over Central Plateau & Northedge",
    districtId: "sword-point",
    category: "Civic & Watch",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2 & Ch. 4",
      section: "Central Plateau Watch Detail, Sword Point & Forces of the Law",
      pages: "38, 46–47, 132–136",
      shortLabel: "SCoT pp. 38, 46–47, 136",
      ledgerLabel: "Ch. 2, pp. 38, 46–47 & Ch. 4, pp. 132–136",
      label: "SCoT Ch. 2, pp. 38, 46–47 & Ch. 4, pp. 132–136 (Central Plateau Watch Detail, Sword Point & Forces of the Law)"
    },
    summary: "Linking five adjacent spires with thick crenellated curtain walls half a mile above the ground, Sword Point Garrison is the central Sharn Watch stronghold responsible for policing all eighteen districts of Central Plateau and Northedge. Under harsh dwarf Commander Belew Yorgan, its 504 guards keep Upper and Middle Central among the safest streets in Khorvaire—at the cost of leaving Lower Central thin and Northedge largely to itself.",
    factionIds: ["sharn-watch"],
    npcIds: ["belew-yorgan", "iyan-ir-talan"]
  },
  {
    key: "sword-point::Temple of Dol Arrah",
    tier: "minor",
    name: "Temple of Dol Arrah",
    subtitle: "Disciplined garrison sanctuary of Sun and Honor beside Sword Point Keep",
    districtId: "sword-point",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Central — Sword Point",
      pages: "46",
      shortLabel: "SCoT p. 46",
      ledgerLabel: "Ch. 2, p. 46",
      label: "SCoT Ch. 2, p. 46 (Middle Central — Sword Point)"
    },
    summary: "Standing alongside Sword Point Garrison, this martial temple of Dol Arrah ministers to honest Watch officers, court magistrates, and soldiers seeking honorable counsel before dangerous duty.",
    factionIds: ["sovereign-host", "sharn-watch"],
    npcIds: ["belew-yorgan", "iyan-ir-talan"],
    atmosphere: "Off-duty Watch sergeants and scarred Brelish officers kneel beneath polished halberds and sunlit stained glass.",
    services: [["Martial Blessings & Oath Witnessing", "Standard Sovereign Host temple donations"]],
    hooks: [
      "Idealistic Watch sergeants troubled by superior officers' graft meet quietly in the Dol Arrah chapel pews."
    ]
  },
  {
    key: "tradefair::Tradefair Market",
    tier: "minor",
    name: "Tradefair Market",
    subtitle: "Central Plateau's orderly, high-quality daylight marketplace with 1-galifar booth permits",
    districtId: "tradefair",
    category: "Markets & Shops",
    catKey: "market",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Marketplace Permits & Tradefair",
      pages: "12, 47",
      shortLabel: "SCoT pp. 12, 47",
      ledgerLabel: "Ch. 1, p. 12 & Ch. 2, p. 47",
      label: "SCoT Ch. 1, p. 12 & Ch. 2, p. 47 (Marketplace Permits & Tradefair)"
    },
    summary: "Unlike the chaotic crush of Dura's Bazaar, Tradefair enforces strict stall-spacing ordinances during daylight hours and charges 1 full galifar for a daily vendor permit—keeping aisles passable, quality high, and House Cannith mundane-and-magical repair tinkers plentiful.",
    factionIds: ["house-cannith"],
    npcIds: ["sorik-sensos"],
    atmosphere: "Bright awnings line strictly measured, wide pedestrian aisles scented with fine perfumes, roasted meats, and Cannith tinkering oil.",
    services: [
      ["Daily Vendor Booth Permit", "1 galifar/day (highest of Sharn's 4 markets, SCoT pp. 12, 47)"],
      ["House Cannith Tinker Repairs", "Mundane & magical item mending along the market aisles"],
      ["Ward Gold Piece Limit", "40,000 gp Middle Central ceiling (SCoT p. 42)"]
    ],
    hooks: [
      "When adventurers need trustworthy trail gear or quick armor repairs without wading through Bazaar pickpockets, Tradefair is Sharn's cleanest market."
    ]
  },
  {
    key: "tradefair::Temple of Kol Korran",
    tier: "minor",
    name: "Temple of Kol Korran",
    subtitle: "Practical merchants' sanctuary overseeing fair weights, measures, and trade oaths",
    districtId: "tradefair",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Central — Tradefair",
      pages: "47",
      shortLabel: "SCoT p. 47",
      ledgerLabel: "Ch. 2, p. 47",
      label: "SCoT Ch. 2, p. 47 (Middle Central — Tradefair)"
    },
    summary: "Less gaudy than Upper Central's great Korranath, Tradefair's neighborhood Temple of Kol Korran blesses everyday caravan partnerships and arbitrates stallholder disputes.",
    factionIds: ["sovereign-host"],
    npcIds: [],
    atmosphere: "Clerks stamp trade contracts on brass scales beneath a smiling stone relief of the Sovereign of Commerce.",
    services: [["Merchant Oath & Scale Witnessing", "Customary silver offering"]],
    hooks: [
      "A spice merchant accuses a rival of selling illusion-scented sawdust and demands an impartial test at the temple scales."
    ]
  },
  {
    key: "boldreis-hearth::Marquan's Rooms for Let",
    tier: "minor",
    name: "Marquan's Rooms for Let",
    subtitle: "Run-down artist boardinghouse concealing Zotharr's Radiant Idol murder cult",
    districtId: "boldreis-hearth",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Central — Boldrei's Hearth",
      pages: "47–48",
      shortLabel: "SCoT pp. 47–48",
      ledgerLabel: "Ch. 2, pp. 47–48",
      label: "SCoT Ch. 2, pp. 47–48 (Lower Central — Boldrei's Hearth)"
    },
    summary: "A respectable if increasingly frayed long-stay rooming house in Boldrei's Hearth offering private bedrooms and a shared dining room adorned with local Lower Central artwork, managed single-handedly by short, broad-shouldered dwarf proprietor Kielsten Marquan.",
    factionIds: [],
    npcIds: ["kielsten-marquan"],
    atmosphere: "Paintings, sculptures, and glazed pots crafted by past and present bohemian tenants crowd the slightly dusty parlor and common dining room.",
    services: [
      ["Long-Stay Private Room & Common Board", "Modest Lower Central monthly/weekly boarding rates"],
      ["Local Artist Showcase", "Displays works by Myshan Gardens & Boldrei's Hearth tenants"]
    ],
    hooks: [
      "Longtime tenants whisper that Kielsten Marquan has let housekeeping slide over the past month and reacts angrily if anyone lingers near the locked rear parlor at night."
    ],
    canonNotes: "In a large private back room of Marquan's, Kielsten Marquan (NE dwarf expert 3/rogue 3, armed with a masterwork dire flail) leads a deadly cult worshipping Zotharr, Idol of Death—a fallen-angel Radiant Idol demanding ever-richer tribute that has escalated from robbery and kidnapping to human sacrifice after Zotharr slew the previous cult leader last month (SCoT pp. 47–48)."
  },
  {
    key: "boldreis-hearth::Boldrei's Hospitality Hostels",
    tier: "minor",
    name: "Boldrei's Hospitality Hostels",
    subtitle: "Central Plateau's densest cluster of comfortable middle-class inns and hotels",
    districtId: "boldreis-hearth",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Places to Stay & Boldrei's Hearth",
      pages: "23, 47",
      shortLabel: "SCoT pp. 23, 47",
      ledgerLabel: "Ch. 1, p. 23 & Ch. 2, p. 47",
      label: "SCoT Ch. 1, p. 23 & Ch. 2, p. 47 (Places to Stay & Boldrei's Hearth)"
    },
    summary: "With 135 inns and hostels ringing Temples of Boldrei and the Silver Flame, Boldrei's Hearth is the safest and most comfortable middle-purse lodging district on Central Plateau, complete with its own House Sivis message station.",
    factionIds: ["sovereign-host", "house-sivis"],
    npcIds: [],
    atmosphere: "Warm lantern light spills from sixty average and seventy-five budget inns welcoming travelers priced out of Ambassador Towers.",
    services: [
      ["Average Inn Room / Budget Hostel Bunk", "5 sp/night | 2 sp/night standard rates (SCoT p. 23)"],
      ["House Sivis Message Station", "Local speaking-stone dispatch post on site (SCoT p. 13)"]
    ],
    hooks: [
      "Visiting merchants from Wroat favor Boldrei's Hearth for quiet rooms just one lift ride below Tradefair and Dragon Towers."
    ]
  },
  {
    key: "granite-halls::Sava's Gallery",
    tier: "minor",
    name: "Sava's Gallery",
    subtitle: "Trendy Lower Central art gallery of reformist City Councilor Sava Kharisa",
    districtId: "granite-halls",
    category: "Markets & Shops",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2 & Ch. 3",
      section: "Granite Halls & City Council",
      pages: "48, 108",
      shortLabel: "SCoT pp. 48, 108",
      ledgerLabel: "Ch. 2, p. 48 & Ch. 3, p. 108",
      label: "SCoT Ch. 2, p. 48 & Ch. 3, p. 108 (Granite Halls & City Council)"
    },
    summary: "Owned by human wizard-expert Sava Kharisa—the rare councilor elected purely on personal integrity rather than syndicate or oligarch gold—Sava's Gallery showcases cutting-edge Sharn visual art while serving as an informal salon for civic reformers.",
    factionIds: ["city-council"],
    npcIds: ["sava-kharisa"],
    atmosphere: "Daring avant-garde sculptures share floor space with spirited civic salons hosted by Lower Central's most beloved councilor.",
    services: [
      ["Contemporary Brelish Fine Art", "Curated exhibitions & patron commissions (40,000 gp ward limit)"],
      ["Civic Reform Patronage", "Sava Kharisa frequently hires principled adventurers for public-good missions"]
    ],
    hooks: [
      "Sava Kharisa's fearless opposition to Council graft has made her dangerous enemies among upper-ward power brokers—she may soon need alert bodyguards."
    ],
    canonNotes: "If Sava Kharisa pushes her anti-corruption inquiries too close to the Boromar Block on the City Council, Ilyra Boromar may arrange to have the outspoken gallery owner permanently silenced (SCoT p. 108)."
  },
  {
    key: "granite-halls::Cannith Fabricators' Shops (Base Tier)",
    tier: "minor",
    name: "Cannith Fabricators' Shops (Base Tier)",
    subtitle: "Lower Central artisan storefronts anchoring the base of Cannith Tower",
    districtId: "granite-halls",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Dragon Towers & Granite Halls",
      pages: "44–45, 48",
      shortLabel: "SCoT pp. 44–45, 48",
      ledgerLabel: "Ch. 2, pp. 44–45, 48",
      label: "SCoT Ch. 2, pp. 44–45, 48 (Dragon Towers & Granite Halls)"
    },
    summary: "Occupying the Lower Central base of Cannith Tower in Granite Halls, these upscale Fabricators' Guild workshops sell masterwork tools, metalwork, and minor enchanted curios to downtown artisans and visitors.",
    factionIds: ["house-cannith"],
    npcIds: ["merrix-d-cannith"],
    atmosphere: "Arcane lathes hum beside quirky Lower Central galleries at the foot of House Cannith's great spire.",
    services: [["Upscale Artisan & Tinker Goods", "Up to 40,000 gp Lower Central ward limit (SCoT pp. 44–45, 47)"]],
    hooks: [
      "Apprentice Cannith crafters test quirky new domestic glamers in Granite Halls before pitching them to Highest Towers."
    ]
  },
  {
    key: "myshan-gardens::Artists' & Radicals' Townhouses",
    tier: "minor",
    name: "Artists' & Radicals' Townhouses",
    subtitle: "Quiet bohemian residential rings favored by young painters and political thinkers",
    districtId: "myshan-gardens",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Central — Myshan Gardens",
      pages: "48",
      shortLabel: "SCoT p. 48",
      ledgerLabel: "Ch. 2, p. 48",
      label: "SCoT Ch. 2, p. 48 (Lower Central — Myshan Gardens)"
    },
    summary: "An orderly middle-class residential district of 280 average and 40 upscale townhomes whose downtown location attracts young sculptors, nonconformists, and idealistic political pamphleteers.",
    factionIds: [],
    npcIds: ["sava-kharisa"],
    atmosphere: "Couples stroll past orderly townhouse rings where open windows spill paint-turpentine scents and late-night manifestos.",
    services: [["Average Townhouse Rent / Purchase", "10–40 gp/mo (avg 20 gp) | 1,500–6,000 gp to buy (SCoT p. 23)"]],
    hooks: [
      "A pamphleteer in Myshan Gardens vanished after printing an anonymous broadsheet accusing a prominent bank of wartime treason."
    ]
  },
  {
    key: "north-towers::Bookstore Row & Temple of Aureon",
    tier: "minor",
    name: "Bookstore Row & Temple of Aureon",
    subtitle: "Sharn's second-densest cluster of independent booksellers, map-shops, and lore shrines",
    districtId: "north-towers",
    category: "Magic & Arcane",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Central — North Towers",
      pages: "48",
      shortLabel: "SCoT p. 48",
      ledgerLabel: "Ch. 2, p. 48",
      label: "SCoT Ch. 2, p. 48 (Lower Central — North Towers)"
    },
    summary: "Outnumbered in bookshops only by Morgrave's University District, North Towers packs quirky independent booksellers, map-dealers, and curio boutiques around a scholarly Temple of Aureon and Shrine of Kol Korran.",
    factionIds: ["sovereign-host"],
    npcIds: [],
    atmosphere: "Stacks of weathered folios, sea-charts, and eccentric curios spill onto covered walkways beside a serene neighborhood Temple of Aureon.",
    services: [
      ["Rare Folios, Maps & Used Tomes", "Up to 40,000 gp Lower Central ward limit (SCoT pp. 47–48)"],
      ["Temple of Aureon Divination & Sage Referrals", "Standard clerical & scholarly rates"]
    ],
    hooks: [
      "A North Towers used-book dealer unknowingly bought a dead explorer's ciphered journal with margin notes pointing into sealed UnderSharn."
    ]
  },
  {
    key: "olladras-kitchen::Ellfate's Eatery",
    tier: "minor",
    name: "Ellfate's Eatery",
    subtitle: "Beloved omelet café and armchair-philosopher hangout at the base of Skysedge Tower",
    districtId: "olladras-kitchen",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Central — Olladra's Kitchen",
      pages: "50",
      shortLabel: "SCoT p. 50",
      ledgerLabel: "Ch. 2, p. 50",
      label: "SCoT Ch. 2, p. 50 (Lower Central — Olladra's Kitchen)"
    },
    summary: "Tucked into the Lower Central base of Skysedge Tower, Ellfate's Eatery is famous across downtown Sharn for inventive omelets—the spicy Blood of Vol (Karrnathi sausage and red pepper sauce), the dessert Skyway Special (whipped cream), and the vegetable-packed Eldeen Banquet—served to vocal artists and 'zealous mercantilist' debaters.",
    factionIds: [],
    npcIds: ["ellfate"],
    atmosphere: "Sizzling butter and red pepper sauce perfume a cozy room at Skysedge Tower's foot while loud mercantilist firebrands debate abolishing crowns over fluffy omelets.",
    services: [
      [
        "Signature Omelets (Blood of Vol / Skyway Special / Eldeen Banquet)",
        "~19–35 copper crowns with ale or cider (SCoT pp. 16, 50)"
      ],
      ["Late-Night Debate & Rumor Tables", "Favorite haunt of Lower Central artists & anti-monarchist talkers"]
    ],
    hooks: [
      "The 'zealous mercantilists' arguing for a council of merchant-princes at Ellfate's corner table are all bluster and zero action—unless a manipulative agent provocateur decides to frame them for real treason."
    ],
    canonNotes: "Though Ellfate's 'zealous mercantilists' preach overthrowing the Brelish king in favor of merchant-princes—an ideology eerily similar to the Aurum's—SCoT explicitly notes they are harmless blowhards with zero connection to the Aurum (though Dark Lanterns agents still occasionally eavesdrop on them) (SCoT p. 50)."
  },
  {
    key: "olladras-kitchen::Temple of Olladra & Ideologues' Taverns",
    tier: "minor",
    name: "Temple of Olladra & Ideologues' Taverns",
    subtitle: "Subdued specialty dining halls and shrine to the Sovereign Lady of Feast and Fortune",
    districtId: "olladras-kitchen",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Central — Olladra's Kitchen",
      pages: "48, 50",
      shortLabel: "SCoT pp. 48, 50",
      ledgerLabel: "Ch. 2, pp. 48, 50",
      label: "SCoT Ch. 2, pp. 48, 50 (Lower Central — Olladra's Kitchen)"
    },
    summary: "Avoiding both Lower Dura's brawl-pits and Skyway's exorbitant prices, Olladra's Kitchen clusters 45 average and 80 modest specialty eateries around a welcoming Temple of Olladra.",
    factionIds: ["sovereign-host"],
    npcIds: ["ellfate"],
    atmosphere: "Warm aromas and animated philosophical debate drift from four dozen specialty bistros surrounding Olladra's neighborhood temple.",
    services: [
      ["Specialty Bistro Meal & Table Wine", "19–35 copper crowns typical (SCoT pp. 16, 50)"],
      ["Olladra's Feast (24 Barrakas)", "District-wide culinary charity & street blessings (SCoT p. 31)"]
    ],
    hooks: [
      "Becoming a regular at one Olladra's Kitchen pub grants +2 on Gather Information checks across all of Lower Central (SCoT p. 16)."
    ]
  },
  {
    key: "vallia-towers::Half-Elf & Nonconformist Townhomes",
    tier: "minor",
    name: "Half-Elf & Nonconformist Townhomes",
    subtitle: "Khorvairian Khoravar community and bohemian residential enclave in Lower Central",
    districtId: "vallia-towers",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Central — Vallia Towers",
      pages: "50",
      shortLabel: "SCoT p. 50",
      ledgerLabel: "Ch. 2, p. 50",
      label: "SCoT Ch. 2, p. 50 (Lower Central — Vallia Towers)"
    },
    summary: "Nearly identical in layout to Myshan Gardens, Vallia Towers stands out for housing one of Sharn's densest Khoravar (half-elf) communities alongside Lower Central artists and freethinkers.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Half-elf families, painters, and free-spirited scholars share peaceful skywalks mirrored after neighboring Myshan Gardens.",
    services: [["Average Residence Rent / Purchase", "10–40 gp/mo | 1,500–6,000 gp (SCoT p. 23)"]],
    hooks: [
      "Half-elf community elders in Vallia Towers organize mutual-aid watches whenever Sword Point neglects Lower Central patrols."
    ]
  },
  {
    key: "clifftop-adventurers-guild",
    tier: "major",
    name: "Clifftop Adventurers' Guild",
    subtitle: "150-year-old fellowship of principled Xen'drik explorers and soldiers of fortune",
    districtId: "clifftop",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 5",
      section: "Companionship, Employment, Clifftop & Adventurers Guilds",
      pages: "14, 17, 19–20, 52–53, 145",
      shortLabel: "SCoT pp. 14, 52–53, 145",
      ledgerLabel: "Ch. 1, p. 14; Ch. 2, pp. 52–53 & Ch. 5, p. 145",
      label: "SCoT Ch. 1, p. 14; Ch. 2, pp. 52–53 & Ch. 5, p. 145 (Companionship, Employment, Clifftop & Adventurers Guilds)"
    },
    summary: "Founded 150 years ago by legendary dwarf pathfinder Shekkal Korranor, the Clifftop Adventurers' Guild is Sharn's premier fellowship for honorable explorers, monster hunters, and Xen'drik expeditioneers. Though Shekkal fell during the Last War, the guild remains a vibrant crossroads where patrons post frontier commissions, veteran delvers trade route maps, and members stand together against their cutthroat rivals in the Deathsgate Guild.",
    factionIds: ["clifftop-guild", "house-tharashk", "house-ghallanda", "house-jorasco", "wizards-circles"],
    npcIds: ["hascal-kurala-clifftop", "stone-esoteric", "kestia-the-augury", "daera-sorandal"]
  },
  {
    key: "clifftop::The Drunken Dragon",
    tier: "minor",
    name: "The Drunken Dragon",
    subtitle: "Trophy-packed explorers' pub of Hascal d'Ghallanda pouring Khorvaire's strangest spirits",
    districtId: "clifftop",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Dura — Clifftop",
      pages: "53",
      shortLabel: "SCoT p. 53",
      ledgerLabel: "Ch. 2, p. 53",
      label: "SCoT Ch. 2, p. 53 (Upper Dura — Clifftop)"
    },
    summary: "One of the oldest and best-loved pubs in Upper Dura, the Drunken Dragon is Sharn's premier hiring hall for independent explorers. Service is slow and the food poor, yet its exotic liquor shelf is unrivalled, two private back rooms shelter sensitive contract talks, and flamboyant one-eyed veteran Hascal d'Ghallanda knows half the expedition tales in Breland.",
    factionIds: ["clifftop-guild", "house-ghallanda"],
    npcIds: ["hascal-kurala-clifftop"],
    atmosphere: "Trophies from a hundred Xen'drik and Demon Wastes expeditions crowd every inch of wall while peg-legged halfling host Hascal d'Ghallanda pours Shadow Marches hrak and Eldeen fermented honey-milk.",
    services: [
      [
        "Exotic Khorvairian Spirits (Mror Ale, Lhazaar Mead, Orcish Hrak)",
        "2–10 sp per tankard or flask (food poor, drinks peerless)"
      ],
      ["Two Private Hiring Booths", "Available to patrons negotiating expedition contracts"],
      ["Clifftop Guild Member Bonus", "+1 Gather Information & Knowledge (local) inside (SCoT p. 53)"],
      ["Emergency Refuge Spell (Hascal's Least Mark)", "Rarely sold—requires substantial gold & Hascal's trust"]
    ],
    hooks: [
      "Hascal lost his lower left leg and right eye on a disastrous Xen'drik delve—admire his matching carved peg-legs and colorful eyepatches and he will gladly point out which patrons are hiring.",
      "A veiled patron in Booth Two is offering 500 galifars up front for a crew willing to sail south before the next full moon."
    ]
  },
  {
    key: "esoteric-order-of-aureon",
    tier: "major",
    name: "Tower of the Esoteric Order of Aureon & Mystic Market",
    subtitle: "Glamered white-marble spire of Breland's oldest wizard circle and surrounding arcane bazaar",
    districtId: "clifftop",
    category: "Magic & Arcane",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 2 & Ch. 5",
      section: "Clifftop & Wizards Circles",
      pages: "52–54, 146–147",
      shortLabel: "SCoT pp. 53–54, 146–147",
      ledgerLabel: "Ch. 2, pp. 53–54 & Ch. 5, pp. 146–147",
      label: "SCoT Ch. 2, pp. 53–54 & Ch. 5, pp. 146–147 (Clifftop & Wizards Circles)"
    },
    summary: "Rising from the heart of Clifftop like a pillar of sculpted radiance, the white marble spire of the Esoteric Order of Aureon is the Sharn headquarters of Breland's oldest and most respected wizards' circle. Thirty to forty wizards, sorcerers, and artificers—including the warforged artificer Stone—uphold Aureon's ancient vow to wield magic strictly within the law, surrounded at street level by the bustling magewright shops of the Mystic Market.",
    factionIds: ["wizards-circles", "clifftop-guild"],
    npcIds: ["stone-esoteric", "kestia-the-augury"]
  },
  {
    key: "clifftop::The Augury",
    tier: "minor",
    name: "The Augury",
    subtitle: "Independent divination parlor led by 334-year-old master magewright Kestia",
    districtId: "clifftop",
    category: "Magic & Arcane",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Find Someone, Spellcasting & Clifftop",
      pages: "19, 23–24, 52",
      shortLabel: "SCoT pp. 19, 52",
      ledgerLabel: "Ch. 1, pp. 19, 23–24 & Ch. 2, p. 52",
      label: "SCoT Ch. 1, pp. 19, 23–24 & Ch. 2, p. 52 (Find Someone, Spellcasting & Clifftop)"
    },
    summary: "Located in Clifftop's Mystic Market, The Augury gathers a circle of diviner-magewrights under 334-year-old elf prodigy Kestia (18th-level magewright), whose personal mastery—contact other plane, scrying, sending, permanency, and imbue with spell ability—surpasses even the wizards of the Esoteric Order.",
    factionIds: [],
    npcIds: ["kestia-the-augury"],
    atmosphere: "Incense curls around scrying mirrors in the Mystic Market where ancient elven seer Kestia studies visitors with permanent arcane sight.",
    services: [
      ["Identify / Augury / Divination", "Standard spellcasting rates + material components (SCoT pp. 24, 52)"],
      ["Locate Object / Locate Creature / Scrying", "60 gp | 120–240 gp | 280+ gp (SCoT pp. 19, 52)"],
      [
        "Sending / Permanent Alarm / Imbue with Spell Ability",
        "Undercuts Sivis, Tharashk & Kundarak monopolies (SCoT p. 52)"
      ]
    ],
    hooks: [
      "Kestia possesses permanent arcane sight and tongues—trying to smuggle a disguised magical item past her counter never goes unnoticed."
    ],
    canonNotes: "Born to House Phiarlan, Kestia was expelled centuries ago after manifesting an aberrant dragonmark. Because selling sending, locate, and permanent alarm spells directly undercuts Sivis, Tharashk, and Kundarak, street whispers claim she protects herself from House retaliation through secret blackmail files—or quiet profit-sharing payoffs (SCoT p. 52)."
  },
  {
    key: "clifftop::Kurala's House of Healing, Kavv's & House Enclaves",
    tier: "minor",
    name: "Kurala's House of Healing, Kavv's & House Enclaves",
    subtitle: "Clifftop's explorer clinic, hidden Stormreach spice kitchen, and Sivis/Tharashk expedition posts",
    districtId: "clifftop",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Dura — Clifftop",
      pages: "53–54",
      shortLabel: "SCoT pp. 53–54",
      ledgerLabel: "Ch. 2, pp. 53–54",
      label: "SCoT Ch. 2, pp. 53–54 (Upper Dura — Clifftop)"
    },
    summary: "Rounding out Clifftop's expedition ecosystem: Kurala d'Jorasco (adept 9) cures curses and jungle plagues beside husband Janasar's animal clinic; Stormreach immigrants Saza and Taji Kavv serve extraordinary Xen'drik-spiced meals at Kavv's (Knowledge [local] DC 20 to find); House Tharashk hires frontier guides; and Sivis barrister Josilian Kan d'Tarlian defends adventurers in court.",
    factionIds: ["house-jorasco", "house-sivis", "house-tharashk"],
    npcIds: ["hascal-kurala-clifftop"],
    atmosphere: "Bandaged delvers step from Kurala's herbal clinic straight into the fragrant Xen'drik spice-steam of Saza and Taji Kavv's tucked-away kitchen.",
    services: [
      [
        "Kurala's House of Healing (Curses, Disease & Restoration)",
        "Standard Jorasco rates + Janasar's veterinary care (SCoT p. 54)"
      ],
      [
        "Kavv's Stormreach-Spiced Dinner",
        "30 copper crowns average (Knowledge [local] DC 20 to locate, SCoT p. 53)"
      ],
      [
        "Barrister Josilian Kan d'Tarlian (House Sivis)",
        "25 galifars/day base legal defense fee + Xen'drik translation (SCoT p. 53)"
      ],
      ["House Tharashk Frontier Guides", "1 gp/day unmarked | 3 gp/day Least Mark (SCoT pp. 20, 53)"]
    ],
    hooks: [
      "Befriending Saza and Taji Kavv over a 30-copper bowl of spiced Xen'drik stew earns invaluable family introductions in Stormreach before a southern voyage."
    ]
  },
  {
    key: "daggerwatch-garrison",
    tier: "major",
    name: "Daggerwatch & Talain Garrisons",
    subtitle: "Largest Sharn Watch fortress complex, Goldwing hippogriff aerie, and Redcloak Battalion citadel",
    districtId: "daggerwatch",
    category: "Civic & Watch",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2 & Ch. 4",
      section: "Dura Watch Detail, Daggerwatch, Sharn Watch, Redcloaks & Royal Guard",
      pages: "51, 54, 132–136, 140–143",
      shortLabel: "SCoT pp. 51, 54, 135, 140",
      ledgerLabel: "Ch. 2, pp. 51, 54 & Ch. 4, pp. 135, 140–143",
      label: "SCoT Ch. 2, pp. 51, 54 & Ch. 4, pp. 135, 140–143 (Dura Watch Detail, Daggerwatch, Sharn Watch, Redcloaks & Royal Guard)"
    },
    summary: "Reinforced like a border keep against Dura's turbulent riots and Race of Eight Winds chaos, the twin fortresses of Daggerwatch house the heaviest concentration of armed force in Sharn. Daggerwatch Garrison quarters over 600 Watch officers and the 25-hippogriff Goldwing aerial cavalry under Commander Lian Halamar, while neighboring siege-proof Talain Garrison houses Captain Khandan Dol's elite Redcloak Battalion and the ceremonial Royal Guard.",
    factionIds: ["sharn-watch"],
    npcIds: ["lian-halamar", "khandan-dol"]
  },
  {
    key: "daggerwatch::Talain Garrison",
    tier: "minor",
    name: "Talain Garrison",
    subtitle: "Siege-grade Upper Dura citadel quartering the elite Redcloak Battalion",
    districtId: "daggerwatch",
    category: "Civic & Watch",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2 & Ch. 4",
      section: "Daggerwatch & The Redcloak Battalion",
      pages: "54, 140–142",
      shortLabel: "SCoT pp. 54, 140–142",
      ledgerLabel: "Ch. 2, p. 54 & Ch. 4, pp. 140–142",
      label: "SCoT Ch. 2, p. 54 & Ch. 4, pp. 140–142 (Daggerwatch & The Redcloak Battalion)"
    },
    summary: "Slightly smaller than neighboring Daggerwatch Garrison yet built to survive a full military siege, Talain Garrison quarters both Sharn Watch detachments and Captain Khandan Dol's formidable Redcloak Battalion.",
    factionIds: ["sharn-watch"],
    npcIds: ["khandan-dol", "lian-halamar"],
    atmosphere: "Veterans in crimson cloaks bearing the snarling displacer-beast badge ('First in Battle, Last to Fall') drill behind walls thick enough to shrug off catapult fire.",
    services: [
      ["Redcloak Crisis Mobilization", "Dispatched only for extreme urban threats by Watch or Citadel"],
      ["Garrison Fortifications", "Engineered to withstand prolonged siege & riot (SCoT p. 54)"]
    ],
    hooks: [
      "Many scarred Redcloaks resent peacetime street duty and harbor fierce wartime grudges against Thranes and foreign envoys."
    ],
    canonNotes: "Redcloak Lt. Molin Kaine enjoys city vices far too much and has caught the eye of House Tarkanan's Thora Tavin, who is steadily luring the officer into Tarkanan's web (SCoT p. 141)."
  },
  {
    key: "daggerwatch::The Gold & White",
    tier: "minor",
    name: "The Gold & White",
    subtitle: "Patriotic off-duty Watch and Royal Army tavern in Daggerwatch",
    districtId: "daggerwatch",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Dura — Daggerwatch",
      pages: "54",
      shortLabel: "SCoT p. 54",
      ledgerLabel: "Ch. 2, p. 54",
      label: "SCoT Ch. 2, p. 54 (Upper Dura — Daggerwatch)"
    },
    summary: "Daggerwatch's largest tavern is packed nightly with Sharn Watch guards and royal veterans. Confirmed Brelish war veterans are welcomed like old comrades, whereas anyone wearing or recognized from a rival nation's military faces immediate hostility.",
    factionIds: ["sharn-watch"],
    npcIds: ["khandan-dol", "lian-halamar"],
    atmosphere: "Off-duty Watch patrols and Brelish army veterans raise tankards beneath Crown banners—turning icy stares on any foreign regimental badge.",
    services: [
      ["Tavern Ale & Garrison Fare", "19–35 copper crowns"],
      [
        "Brelish War Veteran Camaraderie",
        "+2 Gather Information & Knowledge (local) (stacks with regular bonus, SCoT p. 54)"
      ],
      ["Foreign Military Veteran Reaction", "Automatic Unfriendly attitude from patrons"]
    ],
    hooks: [
      "Buy a round for a Brelish sergeant at The Gold & White and you will hear which Dura blocks the Watch has been quietly ordered to avoid tonight."
    ]
  },
  {
    key: "highhold::Moraggan's",
    tier: "minor",
    name: "Moraggan's",
    subtitle: "Heavily guarded luxury Mror spirits lounge with soundproofed negotiation booths",
    districtId: "highhold",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Dura — Highhold",
      pages: "55",
      shortLabel: "SCoT p. 55",
      ledgerLabel: "Ch. 2, p. 55",
      label: "SCoT Ch. 2, p. 55 (Upper Dura — Highhold)"
    },
    summary: "Pouring what may be the strongest Mror spirits and stonebreaker mead in Sharn, Moraggan's is no rowdy saloon—it is a plush, heavily guarded dwarven lounge tailored for House Kundarak agents and Mror merchants sealing confidential contracts.",
    factionIds: ["house-kundarak"],
    npcIds: ["borian-haldorak", "lain-soldorak"],
    atmosphere: "Dwarven bankers and merchant princes clink goblets of throat-searing stonebreaker mead inside velvet-padded, soundproofed deal rooms.",
    services: [
      ["Aged Mror Spirits & Stonebreaker Mead", "Upscale lounge pours (1–4+ gp)"],
      ["Soundproofed Private Deal Rooms", "Guarded negotiation suites for bankers & guildmasters (SCoT p. 55)"]
    ],
    hooks: [
      "Mror trade consul Lain Soldorak and Upper Dura Councilor Borian Haldorak both favor Moraggan's soundproofed rooms when brokering high-stakes mining ventures."
    ],
    canonNotes: "Both Borian Haldorak and Consul Lain Soldorak are members of the Aurum, making Moraggan's soundproofed booths a frequent meeting spot for Gold Concord deals with Ilyra Boromar (SCoT pp. 55, 109, 120)."
  },
  {
    key: "highhold::Clebdecher's Loom",
    tier: "minor",
    name: "Clebdecher's Loom",
    subtitle: "Booked-solid Mror and Zil glamerweave couture atelier of Hellien Clamas Clebdecher",
    districtId: "highhold",
    category: "Markets & Shops",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 2 & Ch. 6",
      section: "Highhold & Equipment (Glamerweave)",
      pages: "52, 55, 158–159",
      shortLabel: "SCoT pp. 55, 158",
      ledgerLabel: "Ch. 2, p. 55 & Ch. 6, pp. 158–159",
      label: "SCoT Ch. 2, p. 55 & Ch. 6, pp. 158–159 (Highhold & Equipment (Glamerweave))"
    },
    summary: "Gnome magewright Hellien Clamas Clebdecher is one of Sharn's supreme masters of glamerweave, tailoring opulent Mrorian and Zilargo court attire so coveted that even Upper Central lords wait weeks for a fitting.",
    factionIds: [],
    npcIds: ["clebdecher-highhold"],
    atmosphere: "bolts of shimmering illusion-threaded silk hang scaled for proud Mror merchant princes and impatient human nobles alike.",
    services: [
      [
        "Custom Glamerweave Gown or Courtier Suit",
        "+100 gp over noble/courtier outfit (+2 Diplomacy, SCoT pp. 55, 159)"
      ],
      ["Commission Waitlist", "Must book weeks ahead of major galas like the Tain Gala"]
    ],
    hooks: [
      "A panicked noble debutante offers triple coin if someone can persuade Hellien Clebdecher—or another client—to surrender a finished gown before Friday's gala."
    ]
  },
  {
    key: "highhold::Kundarak Bank & Sivis Station",
    tier: "minor",
    name: "Kundarak Bank & Sivis Station",
    subtitle: "Dwarven-proportioned banking branch and gnome speaking-stone post in Highhold",
    districtId: "highhold",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Communication & Highhold",
      pages: "13, 55",
      shortLabel: "SCoT pp. 13, 55",
      ledgerLabel: "Ch. 1, p. 13 & Ch. 2, p. 55",
      label: "SCoT Ch. 1, p. 13 & Ch. 2, p. 55 (Communication & Highhold)"
    },
    summary: "Serving Upper Dura's Mror dwarves, master masons, and well-paid Cogs foundry engineers, Highhold pairs a fortified branch of the Kundarak Bank with a busy House Sivis message station.",
    factionIds: ["house-kundarak", "house-sivis"],
    npcIds: ["borian-haldorak"],
    atmosphere: "Sturdy dwarf-scaled stone counters reflect centuries of commercial partnership between Kundarak bankers and Highhold's sizeable gnome minority.",
    services: [
      ["Kundarak Letters of Credit & Deposits", "Standard House banking services (40,000 gp ward limit)"],
      ["House Sivis Speaking Stone", "5 galifars/page (+15 sp local courier, SCoT p. 13)"]
    ],
    hooks: ["Cogs foundry payrolls move down-shaft from Highhold's Kundarak branch every week under heavy guard."]
  },
  {
    key: "highwater::Pegasus Spire",
    tier: "minor",
    name: "Pegasus Spire",
    subtitle: "Ancestral Sharn manor of House Vadalis and training aerie of the Highwater Wind Guard",
    districtId: "highwater",
    category: "Guilds & Houses",
    catKey: "transit",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Race of Eight Winds & Highwater",
      pages: "32, 52, 55",
      shortLabel: "SCoT pp. 32, 55",
      ledgerLabel: "Ch. 1, p. 32 & Ch. 2, p. 55",
      label: "SCoT Ch. 1, p. 32 & Ch. 2, p. 55 (Race of Eight Winds & Highwater)"
    },
    summary: "While House Vadalis transacts everyday business in Dragon Towers, the head of the Sharn household (Asa d'Vadalis) has always resided in Pegasus Spire—which doubles as the breeding and flight-training sanctuary for the pegasi ridden by Upper Dura's Highwater Wind Guard in the Race of Eight Winds.",
    factionIds: ["house-vadalis"],
    npcIds: [],
    atmosphere: "Snow-white pegasi wheel around high stone training rings above Dura's cleanest residential streets.",
    services: [
      [
        "Pegasus Breeding & Wind Guard Training",
        "Exclusive to House Vadalis & Highwater's Race of Eight Winds team"
      ],
      ["Exotic Beast & Mount Inquiries", "Commercial sales referred to Dragon Towers or Terminus"]
    ],
    hooks: [
      "Highwater's prized lead pegasus fell mysteriously ill days before the Race of Eight Winds, and Asa d'Vadalis suspects rival ward foul play."
    ]
  },
  {
    key: "highwater::Boromar & Mercantile Townhomes",
    tier: "minor",
    name: "Boromar & Mercantile Townhomes",
    subtitle: "Dura's safest, best-kept residential streets favored by prosperous merchants and halfling gentry",
    districtId: "highwater",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2 & Ch. 5",
      section: "Highwater & The Boromar Clan",
      pages: "55, 150",
      shortLabel: "SCoT pp. 55, 150",
      ledgerLabel: "Ch. 2, p. 55 & Ch. 5, p. 150",
      label: "SCoT Ch. 2, p. 55 & Ch. 5, p. 150 (Highwater & The Boromar Clan)"
    },
    summary: "Smaller and plainer than Northedge estates yet blessed with sturdy stonework and exceptional views, Highwater's 280 average and 40 upscale townhomes house Dura's most successful merchants alongside prominent Boromar family households.",
    factionIds: ["boromar-clan", "sixty-families"],
    npcIds: ["saidan-boromar", "ilyra-boromar"],
    atmosphere: "Solid, unpretentious stone townhouses enjoy sweeping river views and conspicuously attentive Dura Watch patrols.",
    services: [["Average / Upscale Dura Townhome", "10–40 gp/mo | 20–160 gp/mo rent (SCoT pp. 23, 55)"]],
    hooks: [
      "Petty burglars steer wide of Highwater—not out of fear of the Dura Watch, but because crossing a Boromar household carries a far swifter sentence."
    ]
  },
  {
    key: "citadel-of-the-sun",
    tier: "major",
    name: "The Citadel of the Sun",
    subtitle: "Radiant golden spire of Dol Arrah crowned by three prophetic half-celestial griffons",
    districtId: "hopes-peak",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Festivals & Hope's Peak",
      pages: "24, 30, 55",
      shortLabel: "SCoT pp. 30, 55",
      ledgerLabel: "Ch. 1, p. 30 & Ch. 2, p. 55",
      label: "SCoT Ch. 1, p. 30 & Ch. 2, p. 55 (Festivals & Hope's Peak)"
    },
    summary: "Soaring high above every other roof in Upper Dura's gold-flecked Hope's Peak district, the Citadel of the Sun is Sharn's grandest temple to Dol Arrah, Sovereign Lady of Sun, Honor, and Sacrifice. Maintained by decorated Last War veteran priestess Aerela Tal, the gleaming spire serves as a beacon of genuine chivalry above Dura's shadowed wards—and shelters three legendary golden griffons foretold to defend Sharn in its darkest hour.",
    factionIds: ["sovereign-host"],
    npcIds: ["aerela-tal"]
  },
  {
    key: "hopes-peak::Olladra's Arms",
    tier: "minor",
    name: "Olladra's Arms",
    subtitle: "Celebrated Upper Dura banquet hall where Master Chef Halean Doss sets a single nightly feast",
    districtId: "hopes-peak",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Dining & Hope's Peak",
      pages: "16, 56",
      shortLabel: "SCoT pp. 16, 56",
      ledgerLabel: "Ch. 1, p. 16 & Ch. 2, p. 56",
      label: "SCoT Ch. 1, p. 16 & Ch. 2, p. 56 (Dining & Hope's Peak)"
    },
    summary: "Acknowledged alongside Sannid's, Galdin's Garden, and The Oaks as one of the four finest non-Skyway restaurants in Sharn, Olladra's Arms pairs private rooms with a vast central banquet hall. Master chef Halean Doss prepares one traditional Brelish menu each night in generous, unforgettable portions.",
    factionIds: ["sovereign-host"],
    npcIds: [],
    atmosphere: "platters of roast Brelish game and spiced pies parade across a cavernous feast hall where nobody orders from a menu—and nobody leaves hungry.",
    services: [
      [
        "Chef Halean Doss's Nightly Brelish Feast",
        "~40 silver sovereigns (4 gp) excellent-tier meal & wine (SCoT pp. 16, 56)"
      ],
      ["Grand Banquet Hall & Private Rooms", "Available for expedition victory feasts & guild celebrations"]
    ],
    hooks: [
      "Celebrating a successful Xen'drik return at Olladra's Arms signals to every patron in Upper Dura that your company has arrived."
    ]
  },
  {
    key: "hopes-peak::Pragmatic Dura Shrines",
    tier: "minor",
    name: "Pragmatic Dura Shrines",
    subtitle: "Relocated Sovereign Host and Silver Flame chapels where coin buys practical miracles",
    districtId: "hopes-peak",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Spellcasting & Hope's Peak",
      pages: "23–24, 55",
      shortLabel: "SCoT pp. 24, 55",
      ledgerLabel: "Ch. 1, p. 24 & Ch. 2, p. 55",
      label: "SCoT Ch. 1, p. 24 & Ch. 2, p. 55 (Spellcasting & Hope's Peak)"
    },
    summary: "Unlike incorruptible Priestess Aerela Tal at the Citadel of the Sun, several priests among Hope's Peak's relocated lower-ward shrines take a thoroughly pragmatic Dura view—quietly selling divine spellcasting up to 4th level to callers who know whom to ask.",
    factionIds: ["sovereign-host", "silver-flame"],
    npcIds: [],
    atmosphere: "Gold-flecked white stone chapels bustle with Dura petitioners who know exactly which vestry door accepts discreet coin.",
    services: [
      [
        "Purchased Divine Spellcasting (Up to 4th Level)",
        "Standard caster-level × spell-level × 10 gp (Knowledge [local] DC 15 to locate willing priest, SCoT pp. 24, 55)"
      ]
    ],
    hooks: [
      "When a cursed delver lacks time to perform a quest for high cathedral prelates, a DC 15 street inquiry in Hope's Peak finds a pragmatic cleric before sundown."
    ]
  },
  {
    key: "overlook::The Gathering Light",
    tier: "minor",
    name: "The Gathering Light",
    subtitle: "Communal school, meditation dojo, and cultural heart of Sharn's kalashtar and Adarans",
    districtId: "overlook",
    category: "Landmarks & Culture",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Dura — Overlook",
      pages: "56",
      shortLabel: "SCoT p. 56",
      ledgerLabel: "Ch. 2, p. 56",
      label: "SCoT Ch. 2, p. 56 (Upper Dura — Overlook)"
    },
    summary: "Rented collectively by Overlook's Adaran and kalashtar community (one-third of the district), the Gathering Light serves as daytime monastic school under Selkatari and evening cultural forum under seer-scholar Hanamelk—both of whom defend their neighbors when diplomacy fails.",
    factionIds: [],
    npcIds: ["havakhad-selkatari"],
    atmosphere: "By day, barefoot students practice flowing Adaran kata under monk Selkatari; by night, song, dance, and metaphysical debate fill the hall.",
    services: [
      ["Kalashtar Martial Arts & Meditation Instruction", "Taught daily by Selkatari (LN kalashtar monk 7)"],
      [
        "Adaran Lore & Metaphysics Counsel",
        "Led by resident sage Hanamelk (Knowledge [local] DC 20 without Adaran referral)"
      ],
      [
        "Community Hospitality",
        "Visiting kalashtar/Adarans sheltered by local families in exchange for news or wisdom"
      ]
    ],
    hooks: [
      "Selkatari and Hanamelk need outside allies who can enter Precarious's hostile Dar San wharf—where no Adaran can set foot without triggering street violence."
    ],
    canonNotes: "Overlook's kalashtar community wages a silent shadow war against Tirashana's Dreaming Dark cell and Hamatash's anti-Adaran Riedran militia down in Precarious (SCoT pp. 56, 64–65, 175)."
  },
  {
    key: "overlook::The Shrine of il-Yannah",
    tier: "minor",
    name: "The Shrine of il-Yannah",
    subtitle: "Incense-scented towertop parapet of the Path of Light tended by The Enlightened Havakhad",
    districtId: "overlook",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Pilgrimage Destinations & Overlook",
      pages: "22, 56",
      shortLabel: "SCoT pp. 22, 56",
      ledgerLabel: "Ch. 1, p. 22 & Ch. 2, p. 56",
      label: "SCoT Ch. 1, p. 22 & Ch. 2, p. 56 (Pilgrimage Destinations & Overlook)"
    },
    summary: "Perched atop a tall gray granite spire in Overlook, Khorvaire's most revered Path of Light pilgrimage shrine is tended by frail, luminous seer The Enlightened Havakhad (LG kalashtar seer 12), who grants spiritual guidance and occasional precognitive aid to true champions of the Light.",
    factionIds: [],
    npcIds: ["havakhad-selkatari"],
    atmosphere: "Labyrinthine Sarlonan tapestries and rare incense wrap a quiet high parapet in otherworldly calm above the Dagger River.",
    services: [
      ["Meditation & Spiritual Counsel", "Open to all peaceful seekers of il-Yannah"],
      ["Precognition Blessing", "Bestowed selectively by Havakhad upon worthy champions (SCoT p. 56)"]
    ],
    hooks: [
      "Frail Havakhad rarely leaves his parapet, yet a troubling vision of shadow gathering beneath Sharn prompts him to send for outsiders."
    ]
  },
  {
    key: "overlook::Hilatashka",
    tier: "minor",
    name: "Hilatashka",
    subtitle: "Tucked-away Adaran vegetarian kitchen plating subtly spiced soups for six coppers",
    districtId: "overlook",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Dura — Overlook",
      pages: "56",
      shortLabel: "SCoT p. 56",
      ledgerLabel: "Ch. 2, p. 56",
      label: "SCoT Ch. 2, p. 56 (Upper Dura — Overlook)"
    },
    summary: "Almost impossible to stumble upon without an Adaran guide or a DC 20 Knowledge (local) check, Hilatashka serves exceptional vegetarian Adaran cuisine—cold spiced dishes and nuanced herbal soups—for an astonishingly modest 6 copper crowns.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Hidden in the gray tower shadows, quiet tables savor chilled herb dishes and delicate Sarlonan broths crafted for heightened kalashtar palates.",
    services: [
      [
        "Exceptional Adaran Vegetarian Meal",
        "~6 copper crowns per person (Knowledge [local] DC 20 to find, SCoT p. 56)"
      ]
    ],
    hooks: [
      "Sharing a quiet meal at Hilatashka is the surest way for non-kalashtar to earn a warm introduction to Overlook's insular elders."
    ]
  },
  {
    key: "redstone::Red Marble Commercial Arcades",
    tier: "minor",
    name: "Red Marble Commercial Arcades",
    subtitle: "Sunset-glowing Cyran rose-marble shopping district nearly twice the size of Granite Halls",
    districtId: "redstone",
    category: "Markets & Shops",
    catKey: "market",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Dura — Redstone",
      pages: "56–57",
      shortLabel: "SCoT pp. 56–57",
      ledgerLabel: "Ch. 2, pp. 56–57",
      label: "SCoT Ch. 2, pp. 56–57 (Upper Dura — Redstone)"
    },
    summary: "Built less than two centuries ago from now-lost Cyran Rose Quarry marble and red granite, Redstone drew hundreds of honest crafters up out of Middle Dura's chaotic Bazaar—packing 364 trade shops, glassworks, and textile mills from bakers to wigmakers.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Brick hanging-streets bustle between towers of Cyran Rose Quarry marble that glow like embers at sundown.",
    services: [
      [
        "Honest Trades, Glassworks & Textiles",
        "364 shops up to Upper Dura's 40,000 gp limit (SCoT pp. 52, 56–57)"
      ]
    ],
    hooks: [
      "With Cyre's Rose Quarry lost inside Darguun, salvaged blocks of matching red marble command princely sums from Redstone landlords."
    ]
  },
  {
    key: "redstone::Kundarak Enclave & Lorrean Bank",
    tier: "minor",
    name: "Kundarak Enclave & Lorrean Bank",
    subtitle: "Upper Dura's twin commercial banks financing Redstone's mills and merchants",
    districtId: "redstone",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Dura — Redstone",
      pages: "57",
      shortLabel: "SCoT p. 57",
      ledgerLabel: "Ch. 2, p. 57",
      label: "SCoT Ch. 2, p. 57 (Upper Dura — Redstone)"
    },
    summary: "Two respected banks anchor Redstone's honest commerce: a branch enclave of House Kundarak and the family-owned Lorrean Bank, operated by one of Sharn's Sixty Families to underwrite Upper Dura factories and shops.",
    factionIds: ["house-kundarak", "sixty-families"],
    npcIds: [],
    atmosphere: "Merchant factors queue between House Kundarak's iron-warded branch and the patrician countinghouse of the Sixty Families' Lorrean line.",
    services: [["Commercial Loans & Merchant Deposits", "Backed by House Kundarak & the Lorrean family (SCoT p. 57)"]],
    hooks: [
      "The Lorrean family wants discreet guards after Daask extortionists threatened a Redstone glassworks financed by their bank."
    ]
  },
  {
    key: "the-bazaar::Vundry's Curio & Pawnshop",
    tier: "minor",
    name: "Vundry's Curio & Pawnshop",
    subtitle: "Curio shop façade of Sharn's best-connected fence Vundry",
    districtId: "the-bazaar",
    category: "Markets & Shops",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Dura — The Bazaar",
      pages: "58",
      shortLabel: "SCoT p. 58",
      ledgerLabel: "Ch. 2, p. 58",
      label: "SCoT Ch. 2, p. 58 (Middle Dura — The Bazaar)"
    },
    summary: "On the surface an eclectic Bazaar pawnshop and curio parlor, Vundry's buys legitimate salvage at 45% value (up to 10,000 gp)—and for trusted friends, raises its ceiling to 30,000 gp, pays 55% on purchases, and can track down nearly any rare item in Sharn within a week.",
    factionIds: ["boromar-clan"],
    npcIds: ["vundry-bazaar"],
    atmosphere: "Xen'drik pottery shards, Riedran spice racks, and masterwork broadswords crowd dusty shelves watched by a sharp-eyed gnome matron.",
    services: [
      ["Standard Legal Item Buyout", "45% of value (up to 10,000 gp limit, SCoT p. 58)"],
      [
        "Trusted Friend Terms (Diplomacy DC 25; gnomes +3)",
        "55% buyout & 30,000 gp limit; sources rarities in 1 week"
      ],
      ["Discreet Brokerage / Fence Fee", "20% of value (-1% per repeat deal, minimum 10%, SCoT p. 58)"]
    ],
    hooks: [
      "Need an obscure planar tuning fork or a stolen signet ring recovered without bloodshed? Establish trust with Vundry and wait seven days."
    ],
    canonNotes: "Vundry (NE female gnome expert 6) is one of the most reliable black-market fences in Sharn, closely aligned with the Boromar Clan (allies of the Boromars gain a +5 bonus on the DC 25 Diplomacy check to earn her 'friend' tier) (SCoT p. 58)."
  },
  {
    key: "the-bazaar::The Hidden Shrine of the Keeper",
    tier: "minor",
    name: "The Hidden Shrine of the Keeper",
    subtitle: "Secret back-room greed shrine tended by dwarf pawnbroker Gellis Candar",
    districtId: "the-bazaar",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Dura — The Bazaar",
      pages: "58",
      shortLabel: "SCoT p. 58",
      ledgerLabel: "Ch. 2, p. 58",
      label: "SCoT Ch. 2, p. 58 (Middle Dura — The Bazaar)"
    },
    summary: "Hidden behind a large Bazaar pawnshop run by dwarf adept Gellis Candar, this clandestine shrine honors the Keeper in his primal aspect as god of insatiable greed—drawing a cabal of cutthroat merchants praying to hoard gold and ruin competitors.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Behind racks of pawned silverware, avaricious Bazaar merchants whisper prayers to the Dark Six's Lord of Greed.",
    services: [["Clandestine Rites of the Keeper", "Attended secretly by vetted Bazaar profiteers (SCoT p. 58)"]],
    hooks: ["A pawned locket sold by mistake ended up on Gellis Candar's back-room altar."],
    canonNotes: "Gellis Candar (NE male dwarf expert 3/adept 3) leads secret services to the Keeper for greedy Bazaar merchants—and occasionally trades word with other Keeper shrines in Callestan and Halden's Tomb (SCoT p. 58)."
  },
  {
    key: "the-bazaar::Caerlyn's Blades Camp",
    tier: "minor",
    name: "Caerlyn's Blades Camp",
    subtitle: "Middle Dura staging compound of Caerlyn Tyrell's Valenar elf mercenaries",
    districtId: "the-bazaar",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 2 & Ch. 3",
      section: "The Bazaar & Valenar",
      pages: "58, 122",
      shortLabel: "SCoT pp. 58, 122",
      ledgerLabel: "Ch. 2, p. 58 & Ch. 3, p. 122",
      label: "SCoT Ch. 2, p. 58 & Ch. 3, p. 122 (The Bazaar & Valenar)"
    },
    summary: "Headquarters of Caerlyn's Blades, an elite company of Valenar elf mercenaries led by Caerlyn Tyrell who stage out of Middle Dura's Bazaar between high-risk contracts—always eager for worthy foes rather than dull guard duty.",
    factionIds: ["house-deneith"],
    npcIds: ["caerlyn-tyrell", "daera-sorandal"],
    atmosphere: "Double-scimitar-armed Valenar riders sharpen steel and swap battle-chants amid the roar of the Bazaar.",
    services: [
      [
        "Valenar Mercenary Retainers",
        "Contracted directly or brokered via House Deneith (10%–30% fee, SCoT p. 148)"
      ]
    ],
    hooks: [
      "Hiring Caerlyn's Blades brings lethal elven steel—and instant fury from Brelish veterans and Cyrans wherever they march."
    ]
  },
  {
    key: "the-bazaar-market",
    tier: "major",
    name: "The Bazaar of Middle Dura",
    subtitle: "Sharn's largest, most chaotic commercial labyrinth sprawling across a dozen towers",
    districtId: "the-bazaar",
    category: "Markets & Shops",
    catKey: "market",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Marketplace Permits, Communication, Places to Stay & The Bazaar",
      pages: "12–13, 23, 57–58",
      shortLabel: "SCoT pp. 12–13, 57–58",
      ledgerLabel: "Ch. 1, pp. 12–13, 23 & Ch. 2, pp. 57–58",
      label: "SCoT Ch. 1, pp. 12–13, 23 & Ch. 2, pp. 57–58 (Marketplace Permits, Communication, Places to Stay & The Bazaar)"
    },
    summary: "Sprawling across twelve interconnected towers in Middle Dura, The Bazaar is the largest and loudest commercial district in Sharn. Ringed by over five hundred permanent storefronts, pawnshops, and workhouses, its central open-air street labyrinth charges a mere 3 copper crowns for a daily stall permit—drawing honest peddlers, alchemists, secondhand relic hawkers, Valenar mercenaries, and nimble cutpurses alike.",
    factionIds: ["boromar-clan", "house-vadalis", "house-ghallanda"],
    npcIds: ["hruit-councilor", "vundry-bazaar", "caerlyn-tyrell"],
    standalone: true
  },
  {
    key: "broken-arch::Barchan's Arch (Cursed Legacy)",
    tier: "minor",
    name: "Barchan's Arch (Cursed Legacy)",
    subtitle: "Weather-worn monument to the banished ir'Tyran dynasty's ancient treason",
    districtId: "broken-arch",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Dura — Broken Arch",
      pages: "58",
      shortLabel: "SCoT p. 58",
      ledgerLabel: "Ch. 2, p. 58",
      label: "SCoT Ch. 2, p. 58 (Middle Dura — Broken Arch)"
    },
    summary: "Raised in early Sharn by nobleman Barchan ir'Tyran alongside Hestian ir'Tain, Barchan's Arch was shunned and renamed 'Broken Arch' after the ir'Tyrans attempted to usurp King Galifar the Dark—leaving the district neglected by the Council and stalked by Daask bullies.",
    factionIds: ["daask"],
    npcIds: [],
    atmosphere: "Cracked heraldic masonry arches over eerily quiet streets where wary residents bolt their doors before dusk.",
    services: [["Discounted Middle-Ward Property", "Shunned by the Sixty Families; sparse Watch patrols (SCoT p. 58)"]],
    hooks: [
      "A last surviving descendant of the exiled ir'Tyran line hires explorers to recover a family heirloom bricked inside a cracked Broken Arch cellar."
    ]
  },
  {
    key: "broken-arch::Faded Manor Houses",
    tier: "minor",
    name: "Faded Manor Houses",
    subtitle: "Worn stone manors occupied by ambitious lesser merchants braving Lower Dura raiders",
    districtId: "broken-arch",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Dura — Broken Arch",
      pages: "58",
      shortLabel: "SCoT p. 58",
      ledgerLabel: "Ch. 2, p. 58",
      label: "SCoT Ch. 2, p. 58 (Middle Dura — Broken Arch)"
    },
    summary: "Forty faded upscale manors and 280 townhomes give minor merchant families a Middle-City manor address at bargain prices—provided they can fend off Daask extortionists creeping up from Lower Dura.",
    factionIds: ["daask"],
    npcIds: [],
    atmosphere: "Chipping gargoyles look down on social-climbing merchant households pooling silver for private night watchmen.",
    services: [["Bargain Manor Leases", "Lower end of Sharn's 20–160 gp/mo upscale band (SCoT pp. 23, 58)"]],
    hooks: [
      "Three Broken Arch merchant households want to hire a band of adventurers for a week to teach a lesson to Daask thugs shaking down their street."
    ]
  },
  {
    key: "hollow-tower-arena",
    tier: "major",
    name: "The Hollow Tower",
    subtitle: "Sharn's original lantern-lit indoor aerial arena and Race of Eight Winds hub",
    districtId: "hareths-folly",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Sporting Events & Hareth's Folly",
      pages: "32–33, 58–59",
      shortLabel: "SCoT pp. 32–33, 58–59",
      ledgerLabel: "Ch. 1, pp. 32–33 & Ch. 2, pp. 58–59",
      label: "SCoT Ch. 1, pp. 32–33 & Ch. 2, pp. 58–59 (Sporting Events & Hareth's Folly)"
    },
    summary: "Engineered by visionary (or mad) architect Hareth ir'Talan inside the surreal architectural patchwork of Hareth's Folly, the Hollow Tower is Sharn's first great enclosed aerial sporting arena. Though society jousts have migrated to Middle Tavick's Cornerstone, the Hollow Tower remains the beating heart of Dura's skyblade leagues, windchaser training, and the city-stopping Race of Eight Winds.",
    factionIds: ["house-vadalis", "boromar-clan"],
    npcIds: ["lat-horasca-korrla", "hruit-councilor"]
  },
  {
    key: "hareths-folly::The King of Fire",
    tier: "minor",
    name: "The King of Fire",
    subtitle: "Fernia-inspired black-stone and brass gambling tavern ablaze with continual flame",
    districtId: "hareths-folly",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Dura — Hareth's Folly",
      pages: "59",
      shortLabel: "SCoT p. 59",
      ledgerLabel: "Ch. 2, p. 59",
      label: "SCoT Ch. 2, p. 59 (Middle Dura — Hareth's Folly)"
    },
    summary: "Built from black stone and brass after architect Hareth ir'Talan's visions of Fernia, Hareth's Folly's largest tavern was won in a legendary card hand by ex-glidewing jockey Lat Horasca, is run day-to-day by his House Ghallanda wife Kela, and stays orderly thanks to off-duty Burning Ring ogre fighter Korrla.",
    factionIds: ["house-ghallanda"],
    npcIds: ["lat-horasca-korrla"],
    atmosphere: "Tables, chairs, and brass sconces wreathed in harmless continual flame cast dancing light over six back-room card tables and ogre bouncer Korrla.",
    services: [
      [
        "Back-Room Card Tables & Skyblade Betting",
        "Six active elemental-suit card games & Race of Eight Winds books"
      ],
      ["Ghallanda-Managed Ale & Fare", "Everyday tavern prices (19–35 cp, managed by Kela)"]
    ],
    hooks: [
      "Lat Horasca can never resist a high-stakes hand of elemental cards—and bouncer Korrla can get fighters a back-door bout down at Firelight's Burning Ring."
    ]
  },
  {
    key: "rattlestone::Bazaar-Workers' Tenements",
    tier: "minor",
    name: "Bazaar-Workers' Tenements",
    subtitle: "Cracked-cobblestone apartment towers housing the Bazaar's cheerful working poor",
    districtId: "rattlestone",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Dura — Rattlestone",
      pages: "59",
      shortLabel: "SCoT p. 59",
      ledgerLabel: "Ch. 2, p. 59",
      label: "SCoT Ch. 2, p. 59 (Middle Dura — Rattlestone)"
    },
    summary: "Packing 220 poor and 40 average apartments beside The Bazaar, Rattlestone shelters porters, tent-pitchers, and stall clerks who make up in neighborhood solidarity what they lack in silver.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Neighbors laugh across worn stone balconies despite missing cobblestones and centuries of graffiti.",
    services: [["Poor Apartment Rental / Purchase", "1–4 galifars/mo | ~100–400 gp to buy (SCoT pp. 23, 59)"]],
    hooks: [
      "Treat a Rattlestone porter fairly in the Bazaar and the whole tenement block will tip you off before an ambush."
    ]
  },
  {
    key: "rattlestone::Native Watch Patrols",
    tier: "minor",
    name: "Native Watch Patrols",
    subtitle: "Clannish homegrown Dura Watch beats fiercely loyal to locals—and perilous to outsiders",
    districtId: "rattlestone",
    category: "Civic & Watch",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Dura — Rattlestone",
      pages: "59",
      shortLabel: "SCoT p. 59",
      ledgerLabel: "Ch. 2, p. 59",
      label: "SCoT Ch. 2, p. 59 (Middle Dura — Rattlestone)"
    },
    summary: "Uniquely in Dura, Rattlestone's Watch patrols are staffed mostly by native Rattlestoners who gladly risk life and limb for their neighbors—yet cheerfully look away (or actively assist) when local pickpockets and charlatans fleece wealthy outsiders.",
    factionIds: ["sharn-watch"],
    npcIds: ["lian-halamar"],
    atmosphere: "Two halberd-carrying Watchmen born on the block chat warmly with a local cutpurse while eyeing visiting adventurers.",
    services: [
      ["Neighborhood Protection", "Fiercely loyal to Rattlestone natives; biased against outsiders (SCoT p. 59)"]
    ],
    hooks: [
      "Chasing a Rattlestone cutpurse onto his home skybridge may run you straight into his cousin wearing a Sharn Watch badge."
    ]
  },
  {
    key: "stormhold::Old Founding Manors",
    tier: "minor",
    name: "Old Founding Manors",
    subtitle: "Fortress-stout ancestral townhomes of early Sharn families and Clifftop solicitors",
    districtId: "stormhold",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Dura — Stormhold",
      pages: "59",
      shortLabel: "SCoT p. 59",
      ledgerLabel: "Ch. 2, p. 59",
      label: "SCoT Ch. 2, p. 59 (Middle Dura — Stormhold)"
    },
    summary: "Raised in Sharn's earliest centuries before most aristocrats migrated to Central Plateau and Skyway, Stormhold's cramped, thick-walled manors still shelter a few Sixty Families holdouts alongside prosperous Redstone workhouse overseers and Clifftop advocates.",
    factionIds: ["sixty-families"],
    npcIds: [],
    atmosphere: "Thick stone walls, iron-studded doors, and suspicious eyes make every townhouse feel like a miniature keep.",
    services: [["Fortified Middle-Dura Townhouses", "40 upscale & 280 average residences (SCoT p. 59)"]],
    hooks: [
      "An elderly Sixty Families dowager in Stormhold refuses to move to Skyway—and needs guards after tunnelers began chipping beneath her ancient cellar."
    ]
  },
  {
    key: "stormhold::House Deneith Security Patrols",
    tier: "minor",
    name: "House Deneith Security Patrols",
    subtitle: "Contracted Blademark sentries supplementing Dura Watch beats across Stormhold",
    districtId: "stormhold",
    category: "Guilds & Houses",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2 & Ch. 5",
      section: "Stormhold & The Blademark",
      pages: "59, 148",
      shortLabel: "SCoT pp. 59, 148",
      ledgerLabel: "Ch. 2, p. 59 & Ch. 5, p. 148",
      label: "SCoT Ch. 2, p. 59 & Ch. 5, p. 148 (Stormhold & The Blademark)"
    },
    summary: "Distrusting Dura's stretched Watch, Stormhold's wealthier households pool funds to keep House Deneith Blademark mercenaries on regular street patrol against Lower Dura burglars.",
    factionIds: ["house-deneith"],
    npcIds: ["sadran-d-deneith"],
    atmosphere: "Disciplined Gray and White Blades bearing the Watchful Eye patrol mansion gates after dark.",
    services: [
      [
        "Deneith Blademark Patrol Rates",
        "4 sp/day Gray Blade | 6 sp/day White Blade | 1 gp/day Gold Blade (SCoT p. 148)"
      ]
    ],
    hooks: [
      "Stormhold's Deneith sergeant spotted a masked climber scaling down toward Tumbledown carrying a stolen family ledger."
    ]
  },
  {
    key: "tumbledown::Caasht's Daask Dreamlily Den",
    tier: "minor",
    name: "Caasht's Daask Dreamlily Den",
    subtitle: "Gnoll-guarded tenement contraband den challenging Dura's old underworld order",
    districtId: "tumbledown",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2 & Ch. 6",
      section: "Tumbledown & Drugs",
      pages: "59, 161",
      shortLabel: "SCoT pp. 59, 161",
      ledgerLabel: "Ch. 2, p. 59 & Ch. 6, p. 161",
      label: "SCoT Ch. 2, p. 59 & Ch. 6, p. 161 (Tumbledown & Drugs)"
    },
    summary: "Inside one of Tumbledown's crumbling tenements, gnoll rogue Caasht and a pack of armed gnolls operate a brazen Daask dreamlily den—directly defying the Boromar Clan's traditional monopoly over Sharn's dreamlily trade.",
    factionIds: ["daask", "boromar-clan"],
    npcIds: ["daask-lieutenants"],
    atmosphere: "Hunched gnoll sentries snarl from a mildewed tenement doorway reeking of sweet Sarlonan opiate smoke.",
    services: [["Illicit Dreamlily Vial", "~1 galifar street dose (contraband under Brelish law, SCoT pp. 129, 161)"]],
    hooks: [
      "Everyone in Middle Dura is holding their breath waiting to see when—and how—the Boromar Clan retaliates against Caasht's gnoll pack."
    ]
  },
  {
    key: "tumbledown::Honeycomb Tenement Blocks",
    tier: "minor",
    name: "Honeycomb Tenement Blocks",
    subtitle: "Mildewed, overcrowded Middle Dura slums clinging to occasional Watch patrols",
    districtId: "tumbledown",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Dura — Tumbledown",
      pages: "59",
      shortLabel: "SCoT p. 59",
      ledgerLabel: "Ch. 2, p. 59",
      label: "SCoT Ch. 2, p. 59 (Middle Dura — Tumbledown)"
    },
    summary: "Housing Middle Dura's poorest laborers across 240 dilapidated tenement blocks, Tumbledown offers scant comfort beyond occasional Dura Watch sweeps that keep it marginally safer than Callestan below.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Tiny damp chambers honeycomb cracked tower walls just one bridge above lawless Lower Dura.",
    services: [["Tenement Cubicle / Almshouse", "1 gp/mo or less (SCoT pp. 23, 59)"]],
    hooks: ["A runaway witness from Precarious is hiding somewhere in Tumbledown's maze of honeycombed rooms."]
  },
  {
    key: "ghallanda-hall",
    tier: "major",
    name: "Ghallanda Hall",
    subtitle: "House Ghallanda's historic first Sharn outpost uniting three hospitality tiers under one roof",
    districtId: "underlook",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Dining, Places to Stay & Underlook",
      pages: "16, 23, 60, 130",
      shortLabel: "SCoT pp. 16, 60",
      ledgerLabel: "Ch. 1, p. 16 & Ch. 2, p. 60",
      label: "SCoT Ch. 1, p. 16 & Ch. 2, p. 60 (Dining, Places to Stay & Underlook)"
    },
    summary: "Standing proud amid the faded neon of Underlook, Ghallanda Hall was the very first enclave House Ghallanda raised in Sharn and remains Middle Dura's undisputed crown of hospitality. Presided over by poet, diplomat, and master chef Keslo d'Ghallanda, the sprawling complex ingeniously combines upscale, average, and poor inns around a shared central tavern-stage—welcoming princes, sailors, and penniless delvers alike.",
    factionIds: ["house-ghallanda"],
    npcIds: ["keslo-d-ghallanda", "kalaash-arrna"]
  },
  {
    key: "underlook::Information Acquisition (Lhash'ta'raak)",
    tier: "minor",
    name: "Information Acquisition (Lhash'ta'raak)",
    subtitle: "Ruthless House Tharashk investigative agency of Kalaash'arrna in Underlook",
    districtId: "underlook",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Find Someone & Underlook",
      pages: "19, 60",
      shortLabel: "SCoT pp. 19, 60",
      ledgerLabel: "Ch. 1, p. 19 & Ch. 2, p. 60",
      label: "SCoT Ch. 1, p. 19 & Ch. 2, p. 60 (Find Someone & Underlook)"
    },
    summary: "Operated for House Tharashk by cunning Lesser-Marked inquisitive Kalaash'arrna and four unmarked operatives, 'InAc' handles unsavory surveillance, dirt-digging, and missing-person hunts—never betraying a client, yet ruthless in fulfilling every contract.",
    factionIds: ["house-tharashk"],
    npcIds: ["kalaash-arrna"],
    atmosphere: "Unmarked half-orc and human shadowers file surveillance reports beneath the Orcish sign reading Lhash'ta'raak.",
    services: [
      ["Surveillance & Dirt-Digging Retainer", "1–2+ galifars/day + expenses (SCoT pp. 19, 60)"],
      ["Lesser Mark of Finding (Kalaash'arrna)", "Locate object & locate creature tracking (SCoT p. 60)"]
    ],
    hooks: [
      "Born to a poor Tharashk branch, Kalaash'arrna is determined to prove his worth—and hires capable outsiders when a target vanishes into Lower Dura."
    ]
  },
  {
    key: "callestan::The Cracked Mirror",
    tier: "minor",
    name: "The Cracked Mirror",
    subtitle: "Tyrants front inn staffed by rotating doppelgangers above Zaz's Keeper shrine",
    districtId: "callestan",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2 & Ch. 5",
      section: "Lower Dura — Callestan",
      pages: "62, 155–156",
      shortLabel: "SCoT pp. 62, 155",
      ledgerLabel: "Ch. 2, p. 62 & Ch. 5, pp. 155–156",
      label: "SCoT Ch. 2, p. 62 & Ch. 5, pp. 155–156 (Lower Dura — Callestan)"
    },
    summary: "A dim, unassuming inn in Lower Dura's Callestan crossroads where travelers avoiding Watch scrutiny rent cheap rooms, swap guarded street rumors, and notice an unusually welcoming atmosphere toward changelings and shifters.",
    factionIds: ["the-tyrants"],
    npcIds: ["zaz-cracked-mirror", "ek-tyrant-one"],
    atmosphere: "Quiet changeling and shifter regulars drink in natural form while the innkeeper mysteriously seems to be a jolly dwarf one week and a surly half-orc the next.",
    services: [
      ["Discreet Lower-Ward Lodging & Ale", "Poor-to-average inn rates (2–5 sp/night, zero Watch presence)"],
      ["Changeling Street Rapport", "+1 Gather Information & Knowledge (local) for changelings (SCoT p. 62)"]
    ],
    hooks: [
      "Regulars joke that the Cracked Mirror changes owners every Sul—last week Mrogab the cheerful dwarf poured the ale; tonight surly half-orc Traaka runs the bar."
    ],
    canonNotes: "The Cracked Mirror is a primary Lower Dura front for the Tyrants: its 'changing' staff is actually two doppelgangers and six changelings taking weekly turns in elaborate character roles. Deeper still, its cellar hides a secret shrine to the Keeper tended by doppelganger cleric Zaz—whose true loyalty belongs to the shadowy Cabinet of Faces cult of the Traveler (SCoT p. 62)."
  },
  {
    key: "callestan::The Broken Anvil Inn",
    tier: "minor",
    name: "The Broken Anvil Inn",
    subtitle: "Cozy House Ghallanda sanctuary carved into a bend of Mason's Tower",
    districtId: "callestan",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Dura — Callestan",
      pages: "62",
      shortLabel: "SCoT p. 62",
      ledgerLabel: "Ch. 2, p. 62",
      label: "SCoT Ch. 2, p. 62 (Lower Dura — Callestan)"
    },
    summary: "Carved directly into a bend in the wall of Mason's Tower, this small tavern and inn operated by House Ghallanda host Eranna offers one of the few genuinely clean, trustworthy beds in all of crime-ridden Callestan.",
    factionIds: ["house-ghallanda"],
    npcIds: ["ilyra-boromar"],
    atmosphere: "Behind stout Ghallanda-sigiled doors set into Mason's Tower's curved stone wall, matronly halfling host Eranna keeps a clean hearth amid Callestan's grime.",
    services: [
      [
        "Reliable Ghallanda Rooms & Hot Stew",
        "Average inn rates (5 sp/night) under House hospitality charter (SCoT pp. 23, 62)"
      ]
    ],
    hooks: [
      "When adventurers must work in Lower Dura without getting poisoned or robbed in their sleep, Eranna's rooms at the Broken Anvil are Callestan's safest haven."
    ]
  },
  {
    key: "callestan::Silvermist",
    tier: "minor",
    name: "Silvermist",
    subtitle: "Boromar-owned illusion parlor and Watch-free dreamlily den",
    districtId: "callestan",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Dura — Callestan",
      pages: "62",
      shortLabel: "SCoT p. 62",
      ledgerLabel: "Ch. 2, p. 62",
      label: "SCoT Ch. 2, p. 62 (Lower Dura — Callestan)"
    },
    summary: "Officially a lower-ward 'dream parlor' staging surreal illusions, Silvermist draws late-night crowds with changeling Jix's shapeshifting solo ballets and gnome illusionist Salleon's mesmerizing light-shows—far from Sharn Watch patrols.",
    factionIds: ["wizards-circles", "boromar-clan"],
    npcIds: ["ilyra-boromar"],
    atmosphere: "Weaving glamers and hypnotic patterns drift across velvet couches while changeling performer Jix shifts seamlessly through one-woman operas.",
    services: [
      ["Illusion Cabaret & Dream Parlor Seating", "Silver-coin admission & private curtained alcoves"],
      [
        "Back-Parlor Contraband (Rumored)",
        "Sweet Sarlonan dreamlily (~1 gp/vial) away from Watch eyes (SCoT pp. 62, 161)"
      ]
    ],
    hooks: [
      "Gnome illusionist Salleon noticed a Daask scout casing Silvermist's stage doors two nights running and fears a turf raid is imminent."
    ],
    canonNotes: "Silvermist is secretly owned by the Boromar Clan as a flagship Callestan dreamlily den, making it a prime target in Daask's violent two-year campaign against Boromar holdings across Lower Dura (SCoT pp. 61–62)."
  },
  {
    key: "fallen::The Glass Tower Wreckage & The Ravers",
    tier: "minor",
    name: "The Glass Tower Wreckage & The Ravers",
    subtitle: "Shattered 918 YK Crystalfall ruins stalked by feral ravers and restless dead",
    districtId: "fallen",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 7",
      section: "Crystalfall, Fallen & Feral Spirit",
      pages: "31, 62–63, 178–179",
      shortLabel: "SCoT pp. 31, 62–63, 178",
      ledgerLabel: "Ch. 1, p. 31; Ch. 2, pp. 62–63 & Ch. 7, pp. 178–179",
      label: "SCoT Ch. 1, p. 31; Ch. 2, pp. 62–63 & Ch. 7, pp. 178–179 (Crystalfall, Fallen & Feral Spirit)"
    },
    summary: "On 9 Olarune 918 YK (Crystalfall), Sharn's earliest floating citadel—the Glass Tower—shattered and plunged through old Godsgate, killing hundreds. Abandoned by the City Council (which still dumps violent madfolk here), the glass-choked ruins shelter bloodthirsty feral 'ravers,' haunted remnants, and unrecovered treasures.",
    factionIds: [],
    npcIds: ["faela-fallen"],
    atmosphere: "Jagged crystalline spires of the fallen Glass Tower jut from crushed temples of old Godsgate while eerie howls echo from boarded-up vaults.",
    services: [
      [
        "Scavenged Barter Stalls (Intact Perimeter)",
        "Locals prefer practical barter over coin (10,000 gp ward limit, SCoT p. 62)"
      ],
      ["Fugitive Hiding Ground", "Sharn Watch never patrols Fallen's interior ruins (SCoT pp. 62, 131)"]
    ],
    hooks: [
      "Every 9 Olarune during Crystalfall, Upper Tavick's sculpts memorial ice in Sunset Park—while treasures of the real Glass Tower still glint unclaimed amid Fallen's raver-haunted shards."
    ],
    canonNotes: "Feral spirits (CR 5 incorporeal undead born from Crystalfall's mass slaughter, SCoT p. 178) haunt the deepest Glass Tower wreckage alongside barbarian raver packs—including warforged Steel, human Redtooth, and half-elf Swift (SCoT pp. 60, 62–63)."
  },
  {
    key: "fallen::Blackstone Church",
    tier: "minor",
    name: "Blackstone Church",
    subtitle: "Sharn's first Silver Flame temple, tended alone amid the ruins by compassionate healer Faela",
    districtId: "fallen",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Dura — Fallen",
      pages: "63",
      shortLabel: "SCoT p. 63",
      ledgerLabel: "Ch. 2, p. 63",
      label: "SCoT Ch. 2, p. 63 (Lower Dura — Fallen)"
    },
    summary: "The sole functioning sanctuary left in old Godsgate, historic Blackstone Church is tended outside the official church hierarchy by half-elf healer Faela, who binds wounds, mediates street feuds, and helps destitute families climb out of Fallen.",
    factionIds: ["silver-flame"],
    npcIds: ["faela-fallen"],
    atmosphere: "A single pure flame flickers inside a dusty basalt sanctuary surrounded by headless Sovereign statues—kept alive by the one priestess who refused to abandon Fallen.",
    services: [
      [
        "Nonmagical Healing, Mediation & Sanctuary",
        "Offered freely by Faela to Fallen's poor & sincere visitors (SCoT p. 63)"
      ]
    ],
    hooks: [
      "Even Fallen's roughest scavengers protect Faela—if one of her rescued charges vanishes near the Glass Tower shards, she turns to brave outsiders for help."
    ]
  },
  {
    key: "gate-of-gold::Founders' Mansions Turned Slum",
    tier: "minor",
    name: "Founders' Mansions Turned Slum",
    subtitle: "Stripped gilt gatehouse and subdivided patrician towers of Lower Dura",
    districtId: "gate-of-gold",
    category: "Landmarks & Culture",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Dura — Gate of Gold",
      pages: "63",
      shortLabel: "SCoT p. 63",
      ledgerLabel: "Ch. 2, p. 63",
      label: "SCoT Ch. 2, p. 63 (Lower Dura — Gate of Gold)"
    },
    summary: "Once home to Sharn's earliest founding lords, Gate of Gold is now an overcrowded, perilously violent tenement slum of 240 subdivided mansions where a drawn blade and steady nerve (Intimidate DC 15) are essential.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Lean, hungry eyes watch strangers beneath a towering stone arch stripped of its gold leaf centuries ago.",
    services: [
      [
        "Tenement Shelter",
        "1–4 gp/mo; keep weapons visible (Intimidate DC 15 deters street rabble, SCoT pp. 60, 63)"
      ]
    ],
    hooks: [
      "Behind false tenement partitions in Gate of Gold lie forgotten founder family vaults predating Upper Central."
    ]
  },
  {
    key: "malleons-gate::Gasslak's Sanctum & Shrine of the Mockery",
    tier: "minor",
    name: "Gasslak's Sanctum & Shrine of the Mockery",
    subtitle: "Medusa Daask enforcer Gasslak's lair and hidden Shrine of the Mockery",
    districtId: "malleons-gate",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Dura — Malleon's Gate",
      pages: "63–64",
      shortLabel: "SCoT pp. 63–64",
      ledgerLabel: "Ch. 2, pp. 63–64",
      label: "SCoT Ch. 2, pp. 63–64 (Lower Dura — Malleon's Gate)"
    },
    summary: "With the Sharn Watch steering clear of Malleon's Gate, Droaamite medusa Gasslak enforces rough stability between native Brelish 'city goblins' and newly arrived Ghaal'dar bugbears—ignoring minor scuffles, but petrifying outsiders who slaughter locals.",
    factionIds: ["daask"],
    npcIds: ["gasslak-margaash", "dhurmhaac"],
    atmosphere: "Lifelike stone statues of foolish brawlers stand scattered around the street outside the compound where Droaamite medusa Gasslak keeps harsh order.",
    services: [["District Truce Parley", "Respect local goblins or answer to Gasslak's petrifying gaze (SCoT p. 63)"]],
    hooks: [
      "One of the 'statues' in Gasslak's street is a courier carrying a sealed signet ring—and a wealthy patron will pay richly for stone-to-flesh recovery via diplomacy rather than bloodshed."
    ],
    canonNotes: "Inside his sanctum, Gasslak (NE male medusa adept 1) maintains an active shrine to the Mockery revered by Darguuls and Droaamites—and calls in full Daask strike teams from Khyber's Gate if powerful adventurers challenge his rule (SCoT pp. 63–64)."
  },
  {
    key: "malleons-gate::Bloodstone Inn",
    tier: "minor",
    name: "Bloodstone Inn",
    subtitle: "Malleon's Gate tavern headquarters of the Ja'khor ('Blackbloods') Darguun mercenaries",
    districtId: "malleons-gate",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2 & Ch. 3",
      section: "Malleon's Gate & Darguun",
      pages: "64, 119",
      shortLabel: "SCoT pp. 64, 119",
      ledgerLabel: "Ch. 2, p. 64 & Ch. 3, p. 119",
      label: "SCoT Ch. 2, p. 64 & Ch. 3, p. 119 (Malleon's Gate & Darguun)"
    },
    summary: "Rough goblinoid tavern serving as the Sharn base of operations for the Ja'khor ('Blackbloods'), an organized Darguun mercenary company led by hobgoblin officer Margaash.",
    factionIds: [],
    npcIds: ["gasslak-margaash", "dhurmhaac"],
    atmosphere: "Disciplined hobgoblin blades of the Ja'khor clear a path through squabbling street goblins whenever they step through the tavern doors.",
    services: [
      ["Ja'khor Mercenary Contracts", "Hardened Darguul hobgoblin & bugbear blades for hire (SCoT p. 64)"],
      ["Goblinoid Tavern Fare & Lodging", "Poor-tier rates (12 cp–2 sp)"]
    ],
    hooks: [
      "Friction simmers between old Sharn city-goblins like Elder Dhurmhaac and proud Ghaal'dar warriors drinking at the Bloodstone Inn."
    ]
  },
  {
    key: "malleons-gate::Temple of the Goblinoid Sovereigns",
    tier: "minor",
    name: "Temple of the Goblinoid Sovereigns",
    subtitle: "Centuries-old Sovereign Host sanctuary depicting all nine deities as goblinoid heroes",
    districtId: "malleons-gate",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Dura — Malleon's Gate",
      pages: "64",
      shortLabel: "SCoT p. 64",
      ledgerLabel: "Ch. 2, p. 64",
      label: "SCoT Ch. 2, p. 64 (Lower Dura — Malleon's Gate)"
    },
    summary: "Dating back to the centuries when freed Galifar city-goblins built their own trades in Malleon's Gate, this unusual Sovereign Host temple depicts all nine Sovereigns as idealized goblinoids.",
    factionIds: ["sovereign-host"],
    npcIds: ["dhurmhaac"],
    atmosphere: "Soot-darkened stone altars honor Boldrei, Onatar, and Dol Dorn carved with proud goblin and hobgoblin features.",
    services: [["Community Sanctuary & Blessings", "Serves Sharn's native citizen-goblin artisans (SCoT pp. 63–64)"]],
    hooks: [
      "Morgrave historians rarely venture down into Malleon's Gate, yet the temple's foundation stones preserve carvings from ancient Shaarat."
    ]
  },
  {
    key: "oldkeep::Converted Fortress Tenements",
    tier: "minor",
    name: "Converted Fortress Tenements",
    subtitle: "Sharn's ancient Watch Keep subdivided into dockworker flats and Deneith-patrolled turf",
    districtId: "oldkeep",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Dura — Oldkeep",
      pages: "64",
      shortLabel: "SCoT p. 64",
      ledgerLabel: "Ch. 2, p. 64",
      label: "SCoT Ch. 2, p. 64 (Lower Dura — Oldkeep)"
    },
    summary: "Centuries ago the central keep of Sharn's Watch before Daggerwatch rose above, Oldkeep now houses Precarious dockworkers across 260 flats where every trade is illicit and Boromar-hired Deneith guards battle hit-and-run Droaamite raiders.",
    factionIds: ["boromar-clan", "daask", "house-deneith"],
    npcIds: ["ilyra-boromar"],
    atmosphere: "Hired Deneith mercenaries patrol arrow-slit tenement corridors watching for sudden monster raids erupting out of the Cogs.",
    services: [
      [
        "Underworld Contacts (Fences, Burglars & Contraband)",
        "All 10 local trades are illicit (10,000 gp ward limit, SCoT p. 64)"
      ]
    ],
    hooks: [
      "Deneith patrols hired by Boromar landlords can handle gnolls, but they want seasoned monster-hunters after a medusa-led raid vanished back into a Cogs shaft."
    ]
  },
  {
    key: "precarious::The Skydocks & Tariff Office",
    tier: "minor",
    name: "The Skydocks & Tariff Office",
    subtitle: "Colossal Syrania-powered cargo cranes and customs house perched above the Dagger River",
    districtId: "precarious",
    category: "Markets & Shops",
    catKey: "transit",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Paying Taxes, Grayflood & Precarious",
      pages: "22, 50, 64–65",
      shortLabel: "SCoT pp. 50, 64–65",
      ledgerLabel: "Ch. 1, p. 22 & Ch. 2, pp. 50, 64–65",
      label: "SCoT Ch. 1, p. 22 & Ch. 2, pp. 50, 64–65 (Paying Taxes, Grayflood & Precarious)"
    },
    summary: "Powered by Sharn's Syrania manifest zone, the mystical cranes and cargo lifts of Precarious hoist river freight from Grayflood up to seventy warehouses and the district's Watch-guarded Crown Tariff Office—where guards care strictly about customs revenue (and bribes) rather than street muggings.",
    factionIds: ["sharn-watch", "boromar-clan", "house-lyrandar"],
    npcIds: ["lian-halamar"],
    atmosphere: "Jutting out over the dizzying river gulf, towering levitation cranes haul ship-loads straight up from Cliffside into seventy cavernous storage towers.",
    services: [
      ["Mystical Freight Crane & Cargo Hoist", "Links Cliffside docks to Precarious's 70 storage towers"],
      ["Crown Tariff & Customs Office", "Assesses import duties & Wharf Watch manifests (SCoT pp. 22, 64)"],
      [
        "Recommended Visitor Precaution",
        "Hire a House Deneith escort at Grayflood before ascending (SCoT p. 64)"
      ]
    ],
    hooks: [
      "A sealed crate hoisted onto the Skydocks at midnight bypassed the Tariff Office after a Watch sergeant looked the other way."
    ]
  },
  {
    key: "precarious::Dar San ('Far Port' — Riedran Quarter)",
    tier: "minor",
    name: "Dar San ('Far Port' — Riedran Quarter)",
    subtitle: "Austere Riedran enclave secretly answering to Inspired operative Hamatash",
    districtId: "precarious",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Dura — Precarious",
      pages: "64–65",
      shortLabel: "SCoT pp. 64–65",
      ledgerLabel: "Ch. 2, pp. 64–65",
      label: "SCoT Ch. 2, pp. 64–65 (Lower Dura — Precarious)"
    },
    summary: "Grown over a century around Riedran-owned Barren Sea trade warehouses, 'Far Port' is a poor yet fiercely proud Sarlonan enclave shunning all alcohol and narcotics, served by merchant leader Lanharath, tailor Hasalakesh, healer Kantarashtai, a Riedran grocery, and Kasharath restaurant.",
    factionIds: [],
    npcIds: ["hamatash", "jorasesh"],
    atmosphere: "Clean-swept warehouse alleys free of ale or dreamlily surround Kasharath restaurant as proud Sarlonan dockhands eye outsiders with cool disdain.",
    services: [
      [
        "Kasharath Restaurant & Sarlonan Grocery",
        "Authentic Riedran cuisine & Barren Sea imports (zero alcohol)"
      ],
      [
        "Hasalakesh's Tailoring & Kantarashtai's Clinic",
        "Traditional Sarlonan attire & neighborhood healing (SCoT p. 65)"
      ]
    ],
    hooks: [
      "Any kalashtar or Adaran who sets foot inside Dar San gets exactly one warning to leave peacefully before the neighborhood street militia attacks."
    ],
    canonNotes: "Dar San contains a hidden shrine to the Inspired, and while merchant Lanharath is its public voice, true command belongs to Inspired soulknife Hamatash (LE male Inspired rogue 3/soulknife 3)—a disposable street weapon of the Dreaming Dark used whenever Tirashana needs violence without exposing her high-level sleeper moles (SCoT pp. 64–65)."
  },
  {
    key: "precarious::House Kundarak High-Security Warehouses",
    tier: "minor",
    name: "House Kundarak High-Security Warehouses",
    subtitle: "Five glyph-and-trap-warded riverfront cargo vaults of the House of Warding",
    districtId: "precarious",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Storage & Precarious",
      pages: "24, 65",
      shortLabel: "SCoT pp. 24, 65",
      ledgerLabel: "Ch. 1, p. 24 & Ch. 2, p. 65",
      label: "SCoT Ch. 1, p. 24 & Ch. 2, p. 65 (Storage & Precarious)"
    },
    summary: "House Kundarak operates five heavily fortified warehouses in Precarious protected by alarm, seal of the magi, glyph of warding, and mechanical traps—charging double standard warehouse rates for near-absolute cargo security.",
    factionIds: ["house-kundarak"],
    npcIds: ["daphane-d-kundarak"],
    atmosphere: "Dwarven ward-sigils hum across iron warehouse doors standing untouched amid Lower Dura's rough docklands.",
    services: [["Warded Bulk Warehouse Storage", "2× standard Precarious warehouse rate (SCoT p. 65)"]],
    hooks: [
      "An expedition's bulk Xen'drik stone tablets are too large for Korranath's Vaults—making Kundarak's Precarious warehouses the safest berth in Dura."
    ]
  },
  {
    key: "the-stores::Boromar Contraband Depots",
    tier: "minor",
    name: "Boromar Contraband Depots",
    subtitle: "Unpoliced interior storage towers favored by halfling smugglers and freight crews",
    districtId: "the-stores",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Dura — The Stores",
      pages: "65",
      shortLabel: "SCoT p. 65",
      ledgerLabel: "Ch. 2, p. 65",
      label: "SCoT Ch. 2, p. 65 (Lower Dura — The Stores)"
    },
    summary: "Set back from the cliff edge with fifty massive warehouses and zero dedicated Watch garrison, The Stores is slightly rougher than Precarious—and the preferred depot district for smugglers and Boromar-affiliated halfling shipping crews.",
    factionIds: ["boromar-clan"],
    npcIds: ["ilyra-boromar"],
    atmosphere: "Heavy freight wagons rumble away from Precarious into shadowy storage towers where Watch badges vanish and halfling factors tally unmarked crates.",
    services: [
      [
        "Uninspected Bulk Storage & Freight",
        "50 warehouses; strong Boromar Clan & halfling presence (SCoT p. 65)"
      ]
    ],
    hooks: [
      "Untaxed cargo offloaded in Mud Caves at low tide almost always surfaces inside a locked tower in The Stores by morning."
    ]
  },
  {
    key: "deniyas::Davandi Fine Tailoring",
    tier: "minor",
    name: "Davandi Fine Tailoring",
    subtitle: "Councilor Thurik Davandi's glamerweave shop and secret Boromar darkweave supplier",
    districtId: "deniyas",
    category: "Markets & Shops",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 2, Ch. 3 & Ch. 6",
      section: "Den'iyas, City Council & Equipment",
      pages: "66, 108, 158–159",
      shortLabel: "SCoT pp. 66, 108, 159",
      ledgerLabel: "Ch. 2, p. 66; Ch. 3, p. 108 & Ch. 6, pp. 158–159",
      label: "SCoT Ch. 2, p. 66; Ch. 3, p. 108 & Ch. 6, pp. 158–159 (Den'iyas, City Council & Equipment)"
    },
    summary: "Owned and operated by Upper Menthis City Councilor Thurik Davandi (LN gnome expert 4/magewright 4), Davandi Fine Tailoring crafts exquisite glamerweave and shiftweave attire for Menthis theater patrons, merchants, and diplomats.",
    factionIds: ["city-council"],
    npcIds: ["thurik-davandi"],
    atmosphere: "Shimmering bolts of illusion-threaded cloth drape neat gnome-proportioned counters where Upper Menthis's sharpest politician measures noble patrons.",
    services: [
      ["Glamerweave Garment", "+100 gp over outfit price (+2 circumstance on Diplomacy, SCoT p. 159)"],
      ["Shiftweave Outfit (5 Imprinted Outfits)", "500 galifars (swift mental command switch, SCoT p. 170)"]
    ],
    hooks: [
      "Anyone seeking Councilor Davandi's vote in Sun Tower books a private fitting at his Den'iyas shop—though savvy locals guard their tongues around Little Zilargo's inquisitive gnomes."
    ],
    canonNotes: "Thurik Davandi gained his Council seat through flattery and blackmail, maintains close ties with the Boromar Clan and Zilargo Embassy, and secretly supplies shadow-threaded darkweave clothing (+100 gp, +1 Hide in shadows) to Boromar Clan thieves—helping keep them ahead of the Sharn Watch (SCoT pp. 66, 108, 158)."
  },
  {
    key: "deniyas::Khavish Theater",
    tier: "minor",
    name: "Khavish Theater",
    subtitle: "Dual-scale Upper Menthis playhouse hosting biting political comedy and famed bard Kessler",
    districtId: "deniyas",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Entertainment & Den'iyas",
      pages: "18, 66, 68",
      shortLabel: "SCoT pp. 18, 66, 68",
      ledgerLabel: "Ch. 1, p. 18 & Ch. 2, pp. 66, 68",
      label: "SCoT Ch. 1, p. 18 & Ch. 2, pp. 66, 68 (Entertainment & Den'iyas)"
    },
    summary: "One of Upper Menthis's four upscale theaters, the Khavish caters comfortably to both gnomes and humans via two resident troupes: the mostly human Khavish Players (lively musical comedy) and the all-gnome Zilargo Repertoire Group—recently electrified by fearless celebrity satirist Kessler, author of The Battle of the Five Ducks.",
    factionIds: [],
    npcIds: ["kessler"],
    atmosphere: "Tiered rows fitted for both Small and Medium theatergoers roar with laughter as red-and-black-glamerweave bard Kessler skewers Five Nations monarchs.",
    services: [["Upper Menthis Theater Seat (Balcony / Good / Box)", "5 sp | 15 sp | 40 sp (SCoT p. 18)"]],
    hooks: [
      "Cross fearless gnome bard Kessler or botch a heist publicly, and your party may find itself the laughingstock of Breland in his next Khavish satire (SCoT p. 68)."
    ],
    canonNotes: "Though repeatedly courted by Zilargo's secret Trust spy-assassins, consummate hedonist Kessler refuses every master—yet his recent addiction to dreamlily has given underworld suppliers dangerous leverage over his sharp tongue (SCoT p. 68)."
  },
  {
    key: "ivy-towers::Student & Faculty Residences",
    tier: "minor",
    name: "Student & Faculty Residences",
    subtitle: "Peaceful Upper Menthis townhouse rings favored by Morgrave University professors",
    districtId: "ivy-towers",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Menthis — Ivy Towers",
      pages: "66",
      shortLabel: "SCoT p. 66",
      ledgerLabel: "Ch. 2, p. 66",
      label: "SCoT Ch. 2, p. 66 (Upper Menthis — Ivy Towers)"
    },
    summary: "An unpretentious middle-class oasis in Upper Menthis whose 280 average and 40 upscale townhomes house a large share of Morgrave University's tenured faculty and visiting scholars.",
    factionIds: ["morgrave-university"],
    npcIds: ["larrian-ir-morgrave"],
    atmosphere: "Scroll-toting lecturers and quiet families stroll orderly skywalks just a bridge away from Dalannan Tower.",
    services: [["Average / Upscale Townhouse Rent", "10–40 gp/mo | 20–160 gp/mo (SCoT pp. 23, 66)"]],
    hooks: [
      "A retired Morgrave cartographer's Ivy Towers study was ransacked for rubbings from a forty-year-old Xen'drik expedition."
    ]
  },
  {
    key: "morgrave-university",
    tier: "major",
    name: "Morgrave University",
    subtitle: "Sharn's iconic dome-and-five-spires seat of Xen'drik expeditions, history, and profitable lore",
    districtId: "university-district",
    category: "Guilds & Houses",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 4",
      section: "Antiquities, Education, University District & Letters of Marque",
      pages: "12, 17, 23, 68–72, 129",
      shortLabel: "SCoT pp. 68–72",
      ledgerLabel: "Ch. 1, pp. 12, 17, 23; Ch. 2, pp. 68–72 & Ch. 4, p. 129",
      label: "SCoT Ch. 1, pp. 12, 17, 23; Ch. 2, pp. 68–72 & Ch. 4, p. 129 (Antiquities, Education, University District & Letters of Marque)"
    },
    summary: "Crowning Dalannan Tower and five surrounding student spires in Upper Menthis, Morgrave University is the largest academic institution in Sharn and Khorvaire's foremost sponsor of expeditions into Xen'drik and the sealed Depths. Though purists in Wynarn or Korranberg sniff at its mercantile streak—where love of learning feeds happily off love of gold—Morgrave's standing Letters of Marque, matchless Sharn archives, and prophetic sphinx oracle Flamewind make it the premier patron of scholar-adventurers.",
    factionIds: ["morgrave-university", "sixty-families"],
    npcIds: ["larrian-ir-morgrave", "flamewind", "dala-arand", "karg-ogre-sage", "haftak-ir-clarn"]
  },
  {
    key: "dezina-museum",
    tier: "major",
    name: "Dezina Museum of Antiquities",
    subtitle: "Khorvaire's richest repository of giant, drow, and pre-Galifar relics from Xen'drik",
    districtId: "university-district",
    category: "Magic & Arcane",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Antiquities & University District",
      pages: "12, 23, 71–73",
      shortLabel: "SCoT pp. 12, 71–73",
      ledgerLabel: "Ch. 1, pp. 12, 23 & Ch. 2, pp. 71–73",
      label: "SCoT Ch. 1, pp. 12, 23 & Ch. 2, pp. 71–73 (Antiquities & University District)"
    },
    summary: "Occupying multiple mid-levels of Dalannan Tower at the heart of Morgrave University, the Dezina Museum of Antiquities houses the finest collection of Xen'drik relics anywhere on Khorvaire. While tourists marvel at giantish tablets and obsidian idols in the sunlit upper galleries, seasoned explorers know the museum's true wonders—and perils—slumber in the sprawling subterranean-style vaults beneath the public floors.",
    factionIds: ["morgrave-university"],
    npcIds: ["dala-arand", "flamewind", "larrian-ir-morgrave", "karg-ogre-sage"]
  },
  {
    key: "great-hall-of-aureon",
    tier: "major",
    name: "Great Hall of Aureon & Morgrave Library",
    subtitle: "Sacred marble temple of inspiration paired with Breland's most extensive research library",
    districtId: "university-district",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Pilgrimage, Research, Festivals & University District",
      pages: "22–23, 30, 68–72",
      shortLabel: "SCoT pp. 22–23, 71–72",
      ledgerLabel: "Ch. 1, pp. 22–23, 30 & Ch. 2, pp. 71–72",
      label: "SCoT Ch. 1, pp. 22–23, 30 & Ch. 2, pp. 71–72 (Pilgrimage, Research, Festivals & University District)"
    },
    summary: "Together, the Great Hall of Aureon and the Morgrave University Library form the spiritual and intellectual twin pillars of Upper Menthis. Pilgrims, artificers, and philosophers sleep upon the Great Hall's cool marble floor hoping for midnight breakthroughs—just as the elder Merrix d'Cannith once did before conceiving the first living constructs—while just below Lareth Hall, Zilargo-trained archivists tend the largest collection of books in all Breland.",
    factionIds: ["morgrave-university", "sovereign-host"],
    npcIds: ["karg-ogre-sage", "flamewind", "haftak-ir-clarn"]
  },
  {
    key: "sharn-opera-and-kavarrah",
    tier: "major",
    name: "Sharn Opera House & Kavarrah Concert Hall",
    subtitle: "Crown stages of Upper Menthis hosting 3,000-seat grand opera, symphony, drama, and the Circle of Song",
    districtId: "university-district",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 5",
      section: "Entertainment, University District & The Circle of Song",
      pages: "18, 69–70, 145–146",
      shortLabel: "SCoT pp. 18, 69–70, 146",
      ledgerLabel: "Ch. 1, p. 18; Ch. 2, pp. 69–70 & Ch. 5, pp. 145–146",
      label: "SCoT Ch. 1, p. 18; Ch. 2, pp. 69–70 & Ch. 5, pp. 145–146 (Entertainment, University District & The Circle of Song)"
    },
    summary: "Beyond Morgrave's lecture spires, the University District crowns Sharn's performing-arts pyramid with five celebrated cultural landmarks: the 3,000-seat Sharn Opera House, the glittering Kavarrah Concert Hall, the classicist Grand Stage, the weather-charmed open-air Stargazer Theater, and Cassa Faer's avant-garde Art Temple—all anchored socially by Haftak's Books and Binding and The Golden Horn inn.",
    factionIds: ["house-phiarlan", "house-thuranni", "house-lyrandar", "morgrave-university"],
    npcIds: ["haftak-ir-clarn", "kessler"]
  },
  {
    key: "platinate::Guarded Patron Estates",
    tier: "minor",
    name: "Guarded Patron Estates",
    subtitle: "Prestigious Upper Menthis manors of theater patrons and wealthy retired Xen'drik delvers",
    districtId: "platinate",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Menthis — Platinate",
      pages: "67",
      shortLabel: "SCoT p. 67",
      ledgerLabel: "Ch. 2, p. 67",
      label: "SCoT Ch. 2, p. 67 (Upper Menthis — Platinate)"
    },
    summary: "Comparable in luxury to Oak Towers and Crystal Bridge, Platinate's 250 upscale townhomes gain a quirky edge from retired explorers who struck gold selling Xen'drik relics and settled beside Morgrave and Kavarrah Concert Hall.",
    factionIds: ["sixty-families", "morgrave-university"],
    npcIds: [],
    atmosphere: "Private guards stand beside manor doors behind which eccentric ex-explorers display giantish trophies.",
    services: [
      [
        "Upscale Estate Purchase",
        "5,000–40,000 galifars (70,000 gp Upper Menthis ward limit, SCoT pp. 23, 66–67)"
      ]
    ],
    hooks: [
      "An eccentric Platinate collector offers a lavish bounty to recover the matching half of an ancient Sul'at relic displayed in his foyer."
    ]
  },
  {
    key: "seventh-tower::Little Xen'drik (Thurias Tower Top Level)",
    tier: "minor",
    name: "Little Xen'drik (Thurias Tower Top Level)",
    subtitle: "Summit arcade of six fiercely competing Xen'drik antiquities dealers and expedition sponsors",
    districtId: "seventh-tower",
    category: "Markets & Shops",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Antiquities & Seventh Tower",
      pages: "12, 67–68",
      shortLabel: "SCoT pp. 12, 67–68",
      ledgerLabel: "Ch. 1, p. 12 & Ch. 2, pp. 67–68",
      label: "SCoT Ch. 1, p. 12 & Ch. 2, pp. 67–68 (Antiquities & Seventh Tower)"
    },
    summary: "Nicknamed 'Little Xen'drik,' the top floor of Thurias Tower gathers six fiercely competitive antiquities dealers who sponsor southern expeditions and pay top Brelish coin: gloomy elf Jaster Mekdall (Mekdall Gallery), hard-nosed Haga Wissel (Echoes of the Past), scholarly gnome Kidro Osanak (Window on Yesterday), drow/giant jewelry specialist Biballin Postar (Postar's Jewelry Art Gallery), aesthetic sorcerer Reina Doiran (Cloud Antiquities), and her pragmatic twin sister Fista Doiran (Doiran Gallery).",
    factionIds: [],
    npcIds: ["biballin-postar"],
    atmosphere: "Six rival gallery doors crown Thurias Tower, where collectors outbid one another for giantish gold, drow jewelry, and newly landed Stormreach crates.",
    services: [
      [
        "Xen'drik Relic & Jewelry Purchase",
        "Top market rates (up to 70,000 gp Upper Menthis limit; Letter of Marque required)"
      ],
      [
        "Expedition Sponsorship (Kidro Osanak & Rivals)",
        "Advances funds & marque coverage for promising Xen'drik delves (SCoT pp. 67–68)"
      ]
    ],
    hooks: [
      "Wizened gnome Kidro Osanak at Window on Yesterday cares more for historical truth than profit—and suspects rival Haga Wissel at Echoes of the Past had his prize tablet burgled."
    ],
    canonNotes: "Cheerful, ruthless Haga Wissel (NE human expert 2/rogue 4) at Echoes of the Past is widely suspected by Kidro Osanak of maintaining covert ties to House Tarkanan burglars to steal coveted artifacts directly from rival collectors (SCoT p. 68)."
  },
  {
    key: "seventh-tower::Galdin's Garden",
    tier: "minor",
    name: "Galdin's Garden",
    subtitle: "Rose-and-orchid-wreathed summit restaurant with clear-day glimpses of the southern sea",
    districtId: "seventh-tower",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Dining & Seventh Tower",
      pages: "15–16, 67",
      shortLabel: "SCoT pp. 15, 67",
      ledgerLabel: "Ch. 1, pp. 15–16 & Ch. 2, p. 67",
      label: "SCoT Ch. 1, pp. 15–16 & Ch. 2, p. 67 (Dining & Seventh Tower)"
    },
    summary: "Crowning the top of Seventh Tower, Galdin's Garden ranks among Sharn's four finest non-Skyway restaurants, pairing spicy Brelish cuisine with premier Eldeen Reaches and Aundairian vintages amid lush indoor and outdoor flower gardens.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Fragrant roses and exotic orchids frame outdoor summit tables peering southward toward the distant shimmer of the Hilt on clear afternoons.",
    services: [
      [
        "Excellent Summit Dinner & Eldeen/Aundair Wine",
        "40 silver sovereigns (4 gp) per person (SCoT pp. 16, 67)"
      ],
      ["Upper Menthis Dining Club Dues", "15 galifars/year average in ward (SCoT p. 14)"]
    ],
    hooks: [
      "Antiquities dealers from Little Xen'drik seal their biggest expedition charters over Aundairian vintages on Galdin's south terrace."
    ]
  },
  {
    key: "cassan-bridge::Shadow Marches & Immigrant Stalls",
    tier: "minor",
    name: "Shadow Marches & Immigrant Stalls",
    subtitle: "Marcher spice groceries, stilt-styled storefronts, and a quiet Gatekeeper shrine",
    districtId: "cassan-bridge",
    category: "Markets & Shops",
    catKey: "market",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Menthis — Cassan Bridge",
      pages: "73",
      shortLabel: "SCoT p. 73",
      ledgerLabel: "Ch. 2, p. 73",
      label: "SCoT Ch. 2, p. 73 (Middle Menthis — Cassan Bridge)"
    },
    summary: "Distinguished by Sharn's largest community of human immigrants from the Shadow Marches, Cassan Bridge features Marcher craft importers, specialty spice grocers, a Temple of Onatar, and a neighborhood Gatekeeper shrine.",
    factionIds: ["house-tharashk"],
    npcIds: [],
    atmosphere: "Marcher woodwork motifs, pungent swamp-herb groceries, and cosmopolitan shoppers crowd Middle Menthis's busiest bridge market.",
    services: [
      [
        "Shadow Marches Herbs, Crafts & Everyday Trades",
        "245 shops up to Middle Menthis's 40,000 gp limit (SCoT pp. 72–73)"
      ]
    ],
    hooks: [
      "Marcher herbalists in Cassan Bridge recognize rare swamp-toxins and planar corruption signs that baffle downtown apothecaries."
    ]
  },
  {
    key: "everbright::Eight Arcane Outfitters & Twenty Spellcasters",
    tier: "minor",
    name: "Eight Arcane Outfitters & Twenty Spellcasters",
    subtitle: "Sharn's premier adventurer magic arcade—trading partially charged wands and high-tier spells",
    districtId: "everbright",
    category: "Magic & Arcane",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Magic Items, Spellcasting & Everbright",
      pages: "22–24, 72–74",
      shortLabel: "SCoT pp. 22–24, 73–74",
      ledgerLabel: "Ch. 1, pp. 22–24 & Ch. 2, pp. 72–74",
      label: "SCoT Ch. 1, pp. 22–24 & Ch. 2, pp. 72–74 (Magic Items, Spellcasting & Everbright)"
    },
    summary: "Sharn's sole dedicated magic district boasts the city's densest cluster of practical adventurer arcana: eight magic item emporiums (with a special 100,000 gp magic-item ward ceiling) that gladly buy and sell partially used wands and staves, plus twenty commercial spellcasters—making Everbright the best place in Sharn to hire rare casters of 10th level or higher.",
    factionIds: ["wizards-circles"],
    npcIds: [],
    atmosphere: "Construct porters trail robed buyers beneath hundreds of everbright lanterns while soarsleds glide between wand-shops and scroll-scribes.",
    services: [
      ["Magic Item Ceiling (Everbright Exception)", "100,000 gp for magic items (40,000 gp mundane, SCoT p. 72)"],
      ["Partially Charged Wands & Staves", "Readily bought & sold at prorated market value (SCoT pp. 22, 74)"],
      [
        "High-Level Lawful Spellcasting (10th+ Level)",
        "Caster level × spell level × 10 gp (lawful jobs only, SCoT pp. 24, 74)"
      ]
    ],
    hooks: [
      "Everbright arcanists are law-abiding citizens—ask for an illegal curse or mind-tampering spell here and they will politely refuse (or alert the Blackened Book)."
    ]
  },
  {
    key: "everbright::Shrine of the Shadow",
    tier: "minor",
    name: "Shrine of the Shadow",
    subtitle: "Clandestine Dark Six alley sanctum led by necromancer-cleric Thalanna",
    districtId: "everbright",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Menthis — Everbright",
      pages: "74",
      shortLabel: "SCoT p. 74",
      ledgerLabel: "Ch. 2, p. 74",
      label: "SCoT Ch. 2, p. 74 (Middle Menthis — Everbright)"
    },
    summary: "Hidden behind Everbright's respectable magic shops, human cleric-necromancer Thalanna leads a secretive congregation of necromancers and ambitious wizards worshipping the Shadow—hiding not to plot world conquest, but to practice forbidden dark magic away from Watch eyes.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Down a lightless side-alley behind Everbright's gleaming lantern arcades, hooded arcanists whisper prayers to the dark twin of Aureon.",
    services: [
      [
        "Forbidden Arcane Lore & Dark Six Rites",
        "Restricted to vetted initiates of Thalanna's circle (SCoT p. 74)"
      ]
    ],
    hooks: [
      "A missing Morgrave apprentice was last seen slipping into a dark alley behind Everbright clutch-holding a Shadow-marked grimoire."
    ],
    canonNotes: "Led by Thalanna (CE female human cleric 3/necromancer 3), this hidden Shrine of the Shadow has no world-ending plot, yet serves as a discreet contact point for rogue necromancers in Sharn (SCoT p. 74)."
  },
  {
    key: "little-plains::Talenta Council Hall & Dino Ledges",
    tier: "minor",
    name: "Talenta Council Hall & Dino Ledges",
    subtitle: "Inside-out Gatherhold-style halfling towers ringed by clawfoot ledges and glidewing skies",
    districtId: "little-plains",
    category: "Landmarks & Culture",
    catKey: "transit",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 5",
      section: "Dining, Little Plains & The Boromar Clan",
      pages: "16, 74, 108, 121, 150",
      shortLabel: "SCoT pp. 74, 108, 121",
      ledgerLabel: "Ch. 2, p. 74; Ch. 3, pp. 108, 121 & Ch. 5, p. 150",
      label: "SCoT Ch. 2, p. 74; Ch. 3, pp. 108, 121 & Ch. 5, p. 150 (Dining, Little Plains & The Boromar Clan)"
    },
    summary: "The largest Talenta Plains halfling enclave west of the Mournland, Little Plains turns Sharn architecture inside-out—wrapping streets around outer tower rims leading into cozy low-ceilinged interiors. Home to champion clawfoot racer Councilor Caskar Halavik and Talenta envoy R'tannan, its open market also hosts House Ghallanda's rotating monthly heroes' feast.",
    factionIds: ["city-council", "house-ghallanda", "boromar-clan"],
    npcIds: ["caskar-halavik", "rtannan", "saidan-boromar", "halak-castar-boromar"],
    atmosphere: "Halfling riders spur clawfoots along exterior tower ledges and launch winged glidewings from cavelike Gatherhold doorways.",
    services: [
      ["Talenta Cuisine, Mount Tack & Lodging", "Halfling-scaled inns & open-air market (40,000 gp ward limit)"],
      [
        "Rotating Monthly Heroes' Feast",
        "Hosted in Little Plains' open-air market by House Ghallanda (SCoT p. 16)"
      ]
    ],
    hooks: [
      "Talenta Ambassador R'tannan spends far more time betting on clawfoot sprints here and at Cornerstone than sitting in Ambassador Towers."
    ],
    canonNotes: "Behind its cheerful Talenta traditions, Little Plains is the ancestral seat and operational headquarters of Patriarch Saidan Boromar (an Aurum Gold Concord member) and the Boromar Clan, guarded by elite clawfoot riders under Halak Boromar (SCoT pp. 108, 150–151)."
  },
  {
    key: "smoky-towers::The Atrium (Kashik Tower)",
    tier: "minor",
    name: "The Atrium (Kashik Tower)",
    subtitle: "Acoustically resonant 300-seat recital hall launching Middle Menthis's rising musical stars",
    districtId: "smoky-towers",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Entertainment & Smoky Towers",
      pages: "18, 74",
      shortLabel: "SCoT pp. 18, 74",
      ledgerLabel: "Ch. 1, p. 18 & Ch. 2, p. 74",
      label: "SCoT Ch. 1, p. 18 & Ch. 2, p. 74 (Entertainment & Smoky Towers)"
    },
    summary: "Occupying a finely tuned chamber in Kashik Tower, The Atrium is Middle Menthis's premier 300-seat recital hall—where gifted bards and instrumentalists graduate from dinner theaters on their climb toward Upper Menthis's Kavarrah Concert Hall.",
    factionIds: ["house-phiarlan", "house-thuranni"],
    npcIds: ["doras-smoky"],
    atmosphere: "Pure, unamplified strings and voices soar through Kashik Tower's resonant open acoustic chamber before three hundred attentive listeners.",
    services: [
      ["Middle Menthis Recital Hall Ticket", "2 silver sovereigns per seat (SCoT p. 18)"],
      [
        "Bardic Performance Earnings (DC 25 / DC 30)",
        "3d6 gp/day | 3d10 gp/day at major Sharn halls (SCoT p. 18)"
      ]
    ],
    hooks: [
      "Talent scouts from Kavarrah Concert Hall sit in the back row of The Atrium every weekend hunting Sharn's next virtuoso."
    ]
  },
  {
    key: "smoky-towers::Classic Theater",
    tier: "minor",
    name: "Classic Theater",
    subtitle: "Sold-out 1,000-seat playhouse staging strictly pre-Last War Galifar dramas",
    districtId: "smoky-towers",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Entertainment & Smoky Towers",
      pages: "18, 74",
      shortLabel: "SCoT pp. 18, 74",
      ledgerLabel: "Ch. 1, p. 18 & Ch. 2, p. 74",
      label: "SCoT Ch. 1, p. 18 & Ch. 2, p. 74 (Entertainment & Smoky Towers)"
    },
    summary: "Middle Menthis's sole grand playhouse enforces an ironclad artistic rule: it refuses even to read plays written after the Last War began. Despite archaic diction and vanished Galifar customs, all 1,000 seats sell out nightly to war-weary citizens craving a gentler age.",
    factionIds: ["house-phiarlan"],
    npcIds: [],
    atmosphere: "A thousand nostalgic theatergoers lose themselves nightly in archaic courtly speech and the vanished idealism of united Galifar.",
    services: [["Classic Theater Admission", "30 copper crowns (3 sp) per ticket (SCoT p. 18)"]],
    hooks: [
      "Cyran expatriates living across Smoky Towers pack the Classic's balconies—and King's Citadel informants watch their post-show gatherings closely for talk of restoring Cyre (SCoT p. 74)."
    ]
  },
  {
    key: "smoky-towers::Mizano Rupa's, Thovanic Hall & Starfire Dragon",
    tier: "minor",
    name: "Mizano Rupa's, Thovanic Hall & Starfire Dragon",
    subtitle: "Middle Menthis's popular dinner-theaters and multicultural recital stage",
    districtId: "smoky-towers",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Entertainment & Smoky Towers",
      pages: "18, 74–75",
      shortLabel: "SCoT pp. 18, 74–75",
      ledgerLabel: "Ch. 1, p. 18 & Ch. 2, pp. 74–75",
      label: "SCoT Ch. 1, p. 18 & Ch. 2, pp. 74–75 (Entertainment & Smoky Towers)"
    },
    summary: "Three lively venues round out Smoky Towers' middlebrow circuit: dwarf showman Mizano Rupa's packed dinner-theater (modeled after Gailan's; reservations advised), war-deafened veteran Amman Todav's Starfire Dragon (exquisite cuisine paired with gorgeous, wildly uneven singers), and newly renovated Thovanic Hall showcasing nonhuman and non-Brelish musicians.",
    factionIds: [],
    npcIds: ["amman-todav", "doras-smoky"],
    atmosphere: "Waiters weave through packed supper tables at dwarf impresario Mizano Rupa's while gourmet aromas outshine the singers across the street at Starfire Dragon.",
    services: [
      [
        "Middle Menthis Dinner & Show (Rupa's / Starfire Dragon)",
        "45 copper crowns (4.5 sp) per guest (SCoT p. 18)"
      ],
      ["Thovanic Hall Diverse Music Recital", "2 silver sovereigns per ticket (SCoT pp. 18, 75)"]
    ],
    hooks: [
      "Because Starfire Dragon owner Amman Todav lost much of his hearing in the Last War, a tone-deaf spy with a dazzling smile just landed the headline singing slot."
    ]
  },
  {
    key: "warden-towers-garrison",
    tier: "major",
    name: "Warden Towers Garrison & Blackened Book HQ",
    subtitle: "450-guard Menthis Watch fortress and citywide headquarters of Sharn's arcane countermages",
    districtId: "warden-towers",
    category: "Civic & Watch",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2 & Ch. 4",
      section: "Menthis Watch Detail, Warden Towers, Sharn Watch & The Blackened Book",
      pages: "66, 75, 130, 133, 136–137",
      shortLabel: "SCoT pp. 66, 75, 136–137",
      ledgerLabel: "Ch. 2, pp. 66, 75 & Ch. 4, pp. 136–137",
      label: "SCoT Ch. 2, pp. 66, 75 & Ch. 4, pp. 136–137 (Menthis Watch Detail, Warden Towers, Sharn Watch & The Blackened Book)"
    },
    summary: "Anchoring the bustling crossroads of Middle Menthis, Warden Towers Garrison commands all 450 Sharn Watch officers policing Menthis Plateau—bolstered heavily by recruits from the district's Lhazaar immigrant community. Within the same fortified complex sits the citywide headquarters of the Blackened Book, the Watch's elite division of abjurers, diviners, and countermages charged with neutralizing rogue spellcasters.",
    factionIds: ["sharn-watch", "house-tharashk"],
    npcIds: ["silaena-cazal", "maira-ir-talan", "thuranne-d-velderan"]
  },
  {
    key: "warden-towers::Thuranne d'Velderan's Investigative Services",
    tier: "minor",
    name: "Thuranne d'Velderan's Investigative Services",
    subtitle: "Independent Tharashk criminal inquisitive agency wired directly into the Menthis Watch",
    districtId: "warden-towers",
    category: "Guilds & Houses",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Find Someone & Warden Towers",
      pages: "19, 75",
      shortLabel: "SCoT pp. 19, 75",
      ledgerLabel: "Ch. 1, p. 19 & Ch. 2, p. 75",
      label: "SCoT Ch. 1, p. 19 & Ch. 2, p. 75 (Find Someone & Warden Towers)"
    },
    summary: "Operated by independent House Tharashk heir Thuranne d'Velderan (NG half-orc rogue 5/dragonmark heir 1), this agency leverages deep personal friendships inside Warden Towers Garrison to crack Menthis criminal cases other private eyes can't touch.",
    factionIds: ["house-tharashk", "sharn-watch"],
    npcIds: ["thuranne-d-velderan", "silaena-cazal"],
    atmosphere: "Case files and Watch precinct passes stack neatly on the desk of a no-nonsense half-orc sleuth steps from Warden Towers Garrison.",
    services: [
      [
        "Criminal Case & Missing-Person Retainer",
        "1–2+ galifars/day + Watch-record access favors (SCoT pp. 19, 75)"
      ]
    ],
    hooks: [
      "House Tharashk elders frown on Thuranne running her own shop instead of House assignments—so she relies on trustworthy adventurers when a case turns lethal."
    ]
  },
  {
    key: "center-bridge::Calm Residential Townhomes",
    tier: "minor",
    name: "Calm Residential Townhomes",
    subtitle: "Budget student shares and townhouse rings wedged between Torchfire and Downstairs",
    districtId: "center-bridge",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Menthis — Center Bridge",
      pages: "75",
      shortLabel: "SCoT p. 75",
      ledgerLabel: "Ch. 2, p. 75",
      label: "SCoT Ch. 2, p. 75 (Lower Menthis — Center Bridge)"
    },
    summary: "Sitting directly beneath the University District between Torchfire and Downstairs, Center Bridge's 280 average and 80 poor residences attract budget-minded Morgrave students sharing flats perilously close to Lower Menthis's nightlife.",
    factionIds: ["morgrave-university"],
    npcIds: [],
    atmosphere: "Respectable townhomes strive for quiet even as rowdy Morgrave roommates stumble back from Torchfire past midnight.",
    services: [["Shared Student Flat / Average Townhouse", "1–4 gp/mo poor | 10–40 gp/mo average (SCoT pp. 23, 75)"]],
    hooks: [
      "Four Morgrave undergraduates renting a Center Bridge townhouse accidentally summoned something in their basement that won't let them back upstairs."
    ]
  },
  {
    key: "downstairs::The Diamond Theater",
    tier: "minor",
    name: "The Diamond Theater",
    subtitle: "Sophisticated 1,000-seat Lower Menthis playhouse of acclaimed dramatist Luca Syara",
    districtId: "downstairs",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Entertainment & Downstairs",
      pages: "18, 76",
      shortLabel: "SCoT pp. 18, 76",
      ledgerLabel: "Ch. 1, p. 18 & Ch. 2, p. 76",
      label: "SCoT Ch. 1, p. 18 & Ch. 2, p. 76 (Entertainment & Downstairs)"
    },
    summary: "Bringing unexpected literary prestige to rowdy Lower Menthis, the 1,000-seat Diamond Theater is home to Sharn's hottest contemporary dramatist, Luca Syara—whose searing plays confront Last War grief, nationalism, and disillusionment as upper-ward theaters scheme to poach her when her contract expires next year.",
    factionIds: [],
    npcIds: ["luca-syara"],
    atmosphere: "Hushed crowds of scholars, slumming nobles, and veterans hang on every tragic line penned by pale, sorrow-eyed playwright Luca Syara.",
    services: [["Diamond Theater Admission", "9 copper crowns per ticket (SCoT p. 18)"]],
    hooks: [
      "Rival Upper Menthis impresarios—including Cassa Faer at the Art Temple—will pay handsomely for an audience with reclusive Luca Syara before her Diamond contract ends."
    ],
    canonNotes: "Playwright Luca Syara is secretly a disguised CN ghaele eladrin who defied Thelanis to fight for Cyre during the Last War before shattering into existential despair. One of her gloves of storing holds play notes; the other holds a +4 holy greatsword. Using 5th-level+ cleric magic like raise dead would expose her to Thelanis's overlords—and though she no longer seeks battle, the Lords of Dust recognize her celestial nature and may plot to destroy her (SCoT p. 76)."
  },
  {
    key: "downstairs::The Four Sails",
    tier: "minor",
    name: "The Four Sails",
    subtitle: "Sharn's finest hidden seafood restaurant, run by retired Lhazaar pirate Ulfen Marcrot",
    districtId: "downstairs",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Menthis — Downstairs",
      pages: "76",
      shortLabel: "SCoT p. 76",
      ledgerLabel: "Ch. 2, p. 76",
      label: "SCoT Ch. 2, p. 76 (Lower Menthis — Downstairs)"
    },
    summary: "Breaking Downstairs' rule of cheap drink before food, Four Sails at the foot of Seventh Tower serves what regulars swear is the best seafood in Sharn. Owner Ulfen Marcrot keeps polite distance from slumming nobles, yet happily swaps Lhazaar piracy and Argonnessen coastal tales with true adventurers.",
    factionIds: [],
    npcIds: ["ulfen-marcrot"],
    atmosphere: "At the base of Seventh Tower, grilled Thunder Sea catch and spiced shellfish draw slumming aristocrats into an ex-buccaneer's nautical dining room.",
    services: [["Fresh Thunder Sea Seafood Dinner", "~35 cp–4 sp depending on catch & vintage (SCoT pp. 16, 76)"]],
    hooks: [
      "Win Ulfen Marcrot's respect over grilled sea-bass and the grizzled ex-pirate can sketch safe coves along the Lhazaar Principalities—or even the forbidden shoals of Argonnessen."
    ]
  },
  {
    key: "firelight::Savia's",
    tier: "minor",
    name: "Savia's",
    subtitle: "Firelight's most elegant salon-bordello, owned by Lower Menthis Councilor Savia Potellas",
    districtId: "firelight",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 3",
      section: "Companionship, Firelight & City Council",
      pages: "14, 78, 108",
      shortLabel: "SCoT pp. 14, 78, 108",
      ledgerLabel: "Ch. 1, p. 14; Ch. 2, p. 78 & Ch. 3, p. 108",
      label: "SCoT Ch. 1, p. 14; Ch. 2, p. 78 & Ch. 3, p. 108 (Companionship, Firelight & City Council)"
    },
    summary: "The most upscale house of pleasure in socially tolerated Firelight, Savia's is famous across Sharn because its sharp-minded proprietor, Savia Potellas, represents Lower Menthis on the City Council—much to the outrage of stuffier councilors and the delight of local merchants.",
    factionIds: ["city-council"],
    npcIds: ["savia-potellas"],
    atmosphere: "Plush curtains and discreet skycoach doors welcome wealthy callers from Upper Central and Skyway into a councilor's flagship establishment.",
    services: [
      [
        "Firelight Evening Companionship",
        "4 silver sovereigns average in district (upscale suites higher, SCoT p. 14)"
      ]
    ],
    hooks: [
      "Councilor Savia Potellas quietly resents paying protection tribute to underworld syndicates and may back bold outsiders who weaken their grip on Lower Menthis."
    ],
    canonNotes: "Caught between paying tribute to both the Boromar Clan and the Tyrants—and knowing Caskar Halavik's Boromar backers could dump her in the Dagger River if she resists openly—Savia Potellas covertly hires deniable adventurers to disrupt Boromar operations (SCoT pp. 107–108)."
  },
  {
    key: "firelight::Lucky Nines Casino",
    tier: "minor",
    name: "Lucky Nines Casino",
    subtitle: "Wizard-owned gaming palace patrolled by unseen servants and telepathic bouncers",
    districtId: "firelight",
    category: "Underworld",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Menthis — Firelight",
      pages: "77–78",
      shortLabel: "SCoT pp. 77–78",
      ledgerLabel: "Ch. 2, pp. 77–78",
      label: "SCoT Ch. 2, pp. 77–78 (Lower Menthis — Firelight)"
    },
    summary: "Owned by human wizard Fasha Yask (wizard 8), Lucky Nines employs a full staff of wizards, sorcerers, bards, artificers, and magewrights—using unseen servants for drink service, detect magic and detect thoughts bouncers to catch card-cheats, and lethal fire traps and guards and wards after hours.",
    factionIds: [],
    npcIds: ["fasha-yask"],
    atmosphere: "Glittering illusions and continual flames light busy dice tables tended by unseen servants while sharp-eyed bouncers sweep the floor with detect magic.",
    services: [
      [
        "Arcane-Monitored Dice, Cards & Wheel Tables",
        "Silver-to-platinum stakes; zero tolerance for magical cheating (SCoT p. 77)"
      ]
    ],
    hooks: [
      "A thief boasted at Torchfire that he could crack Lucky Nines' after-hours vaults—he hasn't been seen since the guards and wards activated at 3 a.m."
    ]
  },
  {
    key: "firelight::The Burning Ring",
    tier: "minor",
    name: "The Burning Ring",
    subtitle: "Shifting illegal bare-armor blood-sport arena run by shifter pit-boss Hoas Junter",
    districtId: "firelight",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Menthis — Firelight",
      pages: "59, 77",
      shortLabel: "SCoT p. 77",
      ledgerLabel: "Ch. 2, pp. 59, 77",
      label: "SCoT Ch. 2, pp. 59, 77 (Lower Menthis — Firelight)"
    },
    summary: "Constantly shifting locations across Firelight to stay one jump ahead of the Warden Towers Watch (Gather Information DC 20 in Firelight or Torchfire to locate tonight's pit), the Burning Ring stages real, unarmored weapon bouts overseen by shifter fighter Hoas Junter—with an on-site healer who doesn't always reach the fallen in time.",
    factionIds: ["daask"],
    npcIds: ["hoas-junter", "lat-horasca-korrla"],
    atmosphere: "Roaring crowds pack a different warehouse basement each night as unarmored gladiators clash with cold steel—and occasional monsters.",
    services: [
      ["Locating Tonight's Pit", "Gather Information DC 20 in Firelight or Torchfire (SCoT p. 77)"],
      ["Gladiatorial Purse & Side Bets", "Unarmored weapon bouts; occasional Daask monster matches"]
    ],
    hooks: [
      "King of Fire ogre bouncer Korrla fights here on her nights off—and ringmaster Hoas Junter's Daask contacts have just wheeled a covered iron cage into tonight's pit."
    ]
  },
  {
    key: "forgelight-towers::Old-Timer Townhouses",
    tier: "minor",
    name: "Old-Timer Townhouses",
    subtitle: "Stubbornly respectable residential enclave of long-time Menthis homeowners and Lhazaar kin",
    districtId: "forgelight-towers",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Menthis — Forgelight Towers",
      pages: "75, 78",
      shortLabel: "SCoT pp. 75, 78",
      ledgerLabel: "Ch. 2, pp. 75, 78",
      label: "SCoT Ch. 2, pp. 75, 78 (Lower Menthis — Forgelight Towers)"
    },
    summary: "Succeeding far better than Center Bridge at keeping Lower Menthis's rowdiness outside its gates, Forgelight Towers houses long-established Brelish and Lhazaar families across 280 average and 40 upscale residences.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Elderly homeowners sweep spotless stoops and grumble about Torchfire's racket just one bridge away.",
    services: [["Quiet Lower-Menthis Townhouses", "10–40 gp/mo average rent (SCoT pp. 23, 78)"]],
    hooks: [
      "Retired theater stagehands in Forgelight Towers remember decades of Menthis secrets—if you listen patiently to complaints about modern plays."
    ]
  },
  {
    key: "torchfire::The Ten Torches Theater",
    tier: "minor",
    name: "The Ten Torches Theater",
    subtitle: "Smoke-filled, roaring flagship of racy musical burlesque at Torchfire's three-way crossroads",
    districtId: "torchfire",
    category: "Landmarks & Culture",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Entertainment & Torchfire",
      pages: "18, 78",
      shortLabel: "SCoT pp. 18, 78",
      ledgerLabel: "Ch. 1, p. 18 & Ch. 2, p. 78",
      label: "SCoT Ch. 1, p. 18 & Ch. 2, p. 78 (Entertainment & Torchfire)"
    },
    summary: "Giving Torchfire its name, this packed, smoke-hazed playhouse is sneered at by Upper Menthis critics as the bottom of Sharn's theatrical barrel—yet its dirt-cheap 6-crown tickets and infectious musical comedies pack the benches to bursting every single night.",
    factionIds: ["house-thuranni"],
    npcIds: ["gailan-uthran"],
    atmosphere: "Bawdy brass bands and stamping, ale-cheering crowds drown out half the dialogue where Torchfire, Firelight, and Center Bridge meet.",
    services: [["Ten Torches Admission", "6 copper crowns per ticket (cheapest stage in Sharn, SCoT p. 18)"]],
    hooks: [
      "An aspiring Ten Torches playwright swears someone stole his script and staged it uptown—and offers his life savings to prove it."
    ]
  },
  {
    key: "torchfire::Gailan's",
    tier: "minor",
    name: "Gailan's",
    subtitle: "Half-orc impresario Gailan Uthran's pioneering original dinner-theater",
    districtId: "torchfire",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Entertainment & Torchfire",
      pages: "18, 78",
      shortLabel: "SCoT pp. 18, 78",
      ledgerLabel: "Ch. 1, p. 18 & Ch. 2, p. 78",
      label: "SCoT Ch. 1, p. 18 & Ch. 2, p. 78 (Entertainment & Torchfire)"
    },
    summary: "Invented by clever half-orc restaurateur Gailan Uthran on the theory that audiences with full mouths heckle less, Gailan's launched Sharn's entire dinner-theater craze (copied across Smoky Towers above) and remains the dream debut stage for every Ten Torches chorus singer.",
    factionIds: [],
    npcIds: ["gailan-uthran"],
    atmosphere: "Steaming platters keep Torchfire audiences happily occupied so rising singers can actually be heard from the spotlight.",
    services: [["Gailan's Dinner & Musical Show", "32 copper crowns (3.2 sp) per person (SCoT p. 18)"]],
    hooks: [
      "Gailan Uthran treats talented newcomers fairly—making his backstage greenroom a favorite neutral ground for Menthis performers."
    ]
  },
  {
    key: "crystal-bridge::Haras Kant's Estate",
    tier: "minor",
    name: "Haras Kant's Estate",
    subtitle: "Palatial manor of ruthless Aurum gem collector Haras Kant",
    districtId: "crystal-bridge",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Northedge — Crystal Bridge",
      pages: "80",
      shortLabel: "SCoT p. 80",
      ledgerLabel: "Ch. 2, p. 80",
      label: "SCoT Ch. 2, p. 80 (Upper Northedge — Crystal Bridge)"
    },
    summary: "Situated amid Crystal Bridge's prism-lit mansions, the estate of wealthy Brelish patrician Haras Kant houses one of Sharn's most coveted private collections of exotic and magical gemstones.",
    factionIds: ["sixty-families"],
    npcIds: ["haras-kant"],
    atmosphere: "Sunlight refracts through thick crysteel bridge-panels onto private guards patrolling a nobleman's gem-vaulted estate.",
    services: [
      [
        "Private Gemstone Acquisitions",
        "Purchases rare & enchanted gems up to 100,000 gp ward limit (SCoT pp. 78, 80)"
      ]
    ],
    hooks: [
      "Explorers returning from Xen'drik or Khyber with unusual dragonshards or enchanted jewels quickly draw polite—and persistent—invitations from Haras Kant's steward."
    ],
    canonNotes: "Haras Kant (NE male human aristocrat 6) is an ambitious member of the Aurum who stops at nothing to expand his wealth and gemstone hoard—if adventurers refuse to sell a rare magical gem he covets, Kant readily hires thieves or assassins to take it (SCoT p. 80)."
  },
  {
    key: "crystal-bridge::Ilia Merith's Manor",
    tier: "minor",
    name: "Ilia Merith's Manor",
    subtitle: "Welcoming Crystal Bridge salon of noble arts patroness Ilia Merith",
    districtId: "crystal-bridge",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Northedge — Crystal Bridge",
      pages: "80",
      shortLabel: "SCoT p. 80",
      ledgerLabel: "Ch. 2, p. 80",
      label: "SCoT Ch. 2, p. 80 (Upper Northedge — Crystal Bridge)"
    },
    summary: "Home of philanthropic aristocrat Ilia Merith (LG human aristocrat 3/expert 3), one of Sharn's warmest patrons of song, lyric poetry, and rare literary manuscripts.",
    factionIds: ["sixty-families"],
    npcIds: ["ilia-merith"],
    atmosphere: "Harp melodies drift from sunlit glass-walled parlors where poets and bards gather under generous noble patronage.",
    services: [
      [
        "Artistic Patronage & Manuscript Commissions",
        "Sponsors talented bards & rare-book recoveries (SCoT p. 80)"
      ]
    ],
    hooks: [
      "Ilia Merith seeks trustworthy adventurers to recover an irreplaceable pre-war volume of poetry stolen en route from Korranberg."
    ]
  },
  {
    key: "stormwind-keep",
    tier: "major",
    name: "Stormwind Keep",
    subtitle: "Polished densewood spire-estate of Dantian d'Lyrandar and ceremonial gala seat of House Lyrandar",
    districtId: "oak-towers",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 2",
      section: "Oak Towers & Stormwind Keep",
      pages: "80–81",
      shortLabel: "SCoT pp. 80–81",
      ledgerLabel: "Ch. 2, pp. 80–81",
      label: "SCoT Ch. 2, pp. 80–81 (Oak Towers & Stormwind Keep)"
    },
    summary: "Rising in graceful elven lines amid the tranquil avenues of Oak Towers, Stormwind Keep is the luxurious private densewood tower of House Lyrandar trade minister Dantian d'Lyrandar—nephew and second-in-influence to Sharn enclave head Solia d'Lyrandar. Whenever the House of Storm hosts grand diplomatic galas, shipping summits, or aristocratic receptions away from Dragon Towers' bustle, Stormwind Keep opens its sky-gardens.",
    factionIds: ["house-lyrandar", "sixty-families"],
    npcIds: ["dantian-d-lyrandar", "solia-d-lyrandar"]
  },
  {
    key: "gates-of-passage",
    tier: "major",
    name: "The Gates of Passage & House of Repose",
    subtitle: "Densewood Undying Court temple-embassy and ancestral funerary guild of Shae Lias",
    districtId: "shae-lias",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 3",
      section: "Healing, Pilgrimage, Shae Lias & Aerenal",
      pages: "20–22, 24, 79, 115–116",
      shortLabel: "SCoT pp. 21–22, 79, 115",
      ledgerLabel: "Ch. 1, pp. 20–22; Ch. 2, p. 79 & Ch. 3, pp. 115–116",
      label: "SCoT Ch. 1, pp. 20–22; Ch. 2, p. 79 & Ch. 3, pp. 115–116 (Healing, Pilgrimage, Shae Lias & Aerenal)"
    },
    summary: "At the serene, ancestor-statued heart of Shae Lias stands the Gates of Passage—simultaneously sacred temple, embalming crypt, and spiritual embassy of Aerenal's Undying Court—paired closely with the master tomb-architects of the House of Repose. Led by death-visaged living High Priest Mayne Jhaelian, its clergy preserve fallen Aereni elves for voyage home across the Thunder Sea and stand implacable watch against necromantic desecration in Sharn.",
    factionIds: ["city-council"],
    npcIds: ["mayne-jhaelian", "lady-taelira", "maza-thadian", "tanar-mendyrian"]
  },
  {
    key: "shae-lias::The Oaks Restaurant",
    tier: "minor",
    name: "The Oaks Restaurant",
    subtitle: "Two-story live-oak pavilion restaurant of 300-year head chef Councilor Maza Thadian",
    districtId: "shae-lias",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Dining & Shae Lias",
      pages: "15–16, 79–80, 108",
      shortLabel: "SCoT pp. 16, 79–80",
      ledgerLabel: "Ch. 1, p. 16 & Ch. 2, pp. 79–80",
      label: "SCoT Ch. 1, p. 16 & Ch. 2, pp. 79–80 (Dining & Shae Lias)"
    },
    summary: "Ranked among Sharn's four finest non-Skyway restaurants, The Oaks on Nowen Tower serves refined Aereni delicacies alongside classic Brelish pepper cider and spiced daggertrout. Founded and led for over 300 years by Upper Northedge Councilor Maza Thadian, daily service is now overseen by her sons Meryn and Malys—though Maza still cooks for honored guests.",
    factionIds: ["city-council"],
    npcIds: ["maza-thadian"],
    atmosphere: "Diners feast inside a graceful two-story open-air pavilion cradled by living oak trees high on Nowen Tower's vast balcony.",
    services: [
      [
        "Excellent Aereni & Brelish Banquet",
        "40 silver sovereigns (4 gp) per person with vintage wine (SCoT pp. 16, 79)"
      ]
    ],
    hooks: [
      "Persuading venerable Councilor Maza Thadian to step back into The Oaks' kitchen for an evening is the ultimate mark of respect in Upper Northedge."
    ]
  },
  {
    key: "shae-lias::Nightshade, Silver Bough, Winding Root & Veil of Flesh",
    tier: "minor",
    name: "Nightshade, Silver Bough, Winding Root & Veil of Flesh",
    subtitle: "Shae Lias's quartet of exotic Aereni woodshapers, couture galleries, tattooists, and poison-tasters",
    districtId: "shae-lias",
    category: "Magic & Arcane",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Northedge — Shae Lias",
      pages: "80",
      shortLabel: "SCoT p. 80",
      ledgerLabel: "Ch. 2, p. 80",
      label: "SCoT Ch. 2, p. 80 (Upper Northedge — Shae Lias)"
    },
    summary: "Four extraordinary Aereni ateliers distinguish Shae Lias: Tanar Mendyrian's Silver Bough (masterwork and up to +4 darkwood bows, bronzewood, darkleaf, and leafweave armor); Jhaia Thesaelia's Winding Root gallery (decades-honed elven sculpture and royal court attire); Veil of Flesh (permanent or temporary tattoos and death-visage cosmetics); and Nightshade (an apothecary-tavern serving funerary dishes and reviving antitoxin-monitored micro-poison drinks).",
    factionIds: [],
    npcIds: ["tanar-mendyrian"],
    atmosphere: "Master woodshaper Tanar Mendyrian shapes livewood and bronzewood down the orchard walk from Nightshade's thrill-seeking micro-poison goblets.",
    services: [
      [
        "Silver Bough (+1 to +4 Exotic Wood Arms/Armor)",
        "Requires Diplomacy DC 25 to commission magic work (elves +5, SCoT p. 80)"
      ],
      [
        "Winding Root Consignment (Elven Craft DC 30+ Only)",
        "20% gallery cut (15% Friendly / 10% Helpful, SCoT p. 80)"
      ],
      [
        "Nightshade 'Edge-of-Death' Micro-Poison Draughts",
        "Servers keep antitoxin ready—though rare accidents happen"
      ],
      ["Veil of Flesh Body Art & Death-Mask Cosmetics", "Temporary or permanent Aereni & Tairnadal artistry"]
    ],
    hooks: [
      "A jaded noble scion collapsed at Nightshade despite the servers' antitoxin—someone swapped a weak thrill-draught for lethal assassin's venom."
    ]
  },
  {
    key: "high-hope::Daca's Watch",
    tier: "minor",
    name: "Daca's Watch",
    subtitle: "12-foot densewood Boldrei pillar where saintly gnome elder Daca has kept vigil for 120 years",
    districtId: "high-hope",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Northedge — High Hope",
      pages: "82–83",
      shortLabel: "SCoT pp. 82–83",
      ledgerLabel: "Ch. 2, pp. 82–83",
      label: "SCoT Ch. 2, pp. 82–83 (Middle Northedge — High Hope)"
    },
    summary: "Built over a century ago for a statue whose funds ran dry, this 12-foot densewood pillar became High Hope's spiritual anchor when gnome ascetic Daca climbed atop it 120 years ago and never came down. Revered as a living saint of Boldrei, Daca mediates neighborhood disputes and advises Councilor Doran Cantar.",
    factionIds: ["sovereign-host"],
    npcIds: ["daca-saint", "doran-cantar"],
    atmosphere: "A supernatural 20-foot aura of tranquil peace surrounds a plain densewood pillar where a smiling, barefoot gnome elder counsels passersby.",
    services: [
      [
        "Community Mediation & Wise Counsel",
        "Freely given to peaceful visitors (20-ft calm emotions Vow of Peace aura, DC 22)"
      ],
      [
        "Boldrei Cleric Communion Blessing",
        "30-min talk with Helpful Daca restores one Community spell up to 4th lvl (SCoT p. 83)"
      ]
    ],
    hooks: [
      "Any manufactured weapon that strikes saintly Daca shatters unless it makes a DC 20 Fortitude save—and all of High Hope rallies instantly to her word."
    ]
  },
  {
    key: "high-hope::Coldflame Keep",
    tier: "minor",
    name: "Coldflame Keep",
    subtitle: "Purge-era Silver Flame fortress-temple led by incorruptible Flamebearer Mazin Tana",
    districtId: "high-hope",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Northedge — High Hope",
      pages: "82",
      shortLabel: "SCoT p. 82",
      ledgerLabel: "Ch. 2, p. 82",
      label: "SCoT Ch. 2, p. 82 (Middle Northedge — High Hope)"
    },
    summary: "Starved of funds by Sovereign Towers' hierarchy, this fortress-like Silver Flame church houses just eight low-ranking templars, three devoted aides, and aging Flamebearer Mazin Tana (LG human cleric 6)—one of the few genuinely righteous Silver Flame priests in Sharn.",
    factionIds: ["silver-flame"],
    npcIds: ["mazin-tana"],
    atmosphere: "Built to garrison a hundred Purge templars, echoingly sparse stone halls now shelter an aging, true-hearted priest and eight watch-soldiers.",
    services: [
      [
        "Sincere Silver Flame Healing & Exorcism Aid",
        "Provided faithfully by Flamebearer Mazin Tana (SCoT p. 82)"
      ]
    ],
    hooks: [
      "When heroes need a Silver Flame cleric they can trust with their lives—without cathedral politics—locals send them straight to Mazin Tana at Coldflame Keep."
    ],
    canonNotes: "Mazin Tana suspects—rightly—that the eight young templars stationed at Coldflame Keep were handpicked by corrupt Archierophant Ythana Morr not to fight fiends, but to spy on Mazin and make sure he never exposes Sovereign Towers' rot (SCoT p. 82)."
  },
  {
    key: "holdfast::Watch Armory Smithies & Mason Guilds",
    tier: "minor",
    name: "Watch Armory Smithies & Mason Guilds",
    subtitle: "Anvil-ringing Brelish-dwarf craft district forging the Sharn Watch's arms and armor",
    districtId: "holdfast",
    category: "Markets & Shops",
    catKey: "market",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Northedge — Holdfast",
      pages: "81",
      shortLabel: "SCoT p. 81",
      ledgerLabel: "Ch. 2, p. 81",
      label: "SCoT Ch. 2, p. 81 (Middle Northedge — Holdfast)"
    },
    summary: "Unlike Highhold's Mror newcomers, Holdfast's close-knit dwarves trace their Sharn roots back a millennium to King Galifar I's reconstruction—forging most of the Sharn Watch's weapons and armor alongside masterwork plate and masonry.",
    factionIds: ["sharn-watch"],
    npcIds: [],
    atmosphere: "Hammer-song rings down clean stone streets populated almost 90% by industrious dwarves descended from King Galifar I's original builders.",
    services: [
      ["Masterwork Weapons & Armor", "Standard prices up to 40,000 gp ward limit (SCoT p. 81)"],
      ["Brelish-Born Dwarf Kinship Discount", "10% off weapons & armor on a DC 10 Charisma check (SCoT p. 81)"]
    ],
    hooks: [
      "A Holdfast smith's cousin got in over his head with lower-ward dice sharks, and the whole guild block will reward adventurers who clear the debt cleanly."
    ]
  },
  {
    key: "oakbridge::Bright Wind (The Milana Townhouse)",
    tier: "minor",
    name: "Bright Wind (The Milana Townhouse)",
    subtitle: "Polished-densewood family home of baker Jolan and seamstress Sarina Milana",
    districtId: "oakbridge",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Northedge — Oakbridge",
      pages: "82",
      shortLabel: "SCoT p. 82",
      ledgerLabel: "Ch. 2, p. 82",
      label: "SCoT Ch. 2, p. 82 (Middle Northedge — Oakbridge)"
    },
    summary: "Epitomizing Oakbridge's warm, tight-knit middle-class spirit, baker Jolan Milana, seamstress Sarina, and children Jalina (12), Mesin (8), and Jeral (5) make a point of welcoming every new household that moves into the district.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Fresh bread from Jolan Milana's basket greets newcomers settling into Sharn's friendliest densewood neighborhood.",
    services: [
      [
        "Top-Quality Average Townhouse (Oakbridge)",
        "10–40 gp/mo rent | 1,500–6,000 gp purchase (SCoT pp. 23, 82)"
      ]
    ],
    hooks: [
      "Twelve-year-old Jalina Milana overheard a whispered plot on the High Hope skybridge and hasn't come home from delivering her father's bread."
    ],
    canonNotes: "SCoT notes the wholesome Milana family as an ideal campaign anchor—or shocking twist if baker Jolan is implanted with a Riedran mind seed or harbors a secret tie to a Radiant Cult or Dragon Below cell (SCoT p. 82)."
  },
  {
    key: "longstairs::Stair-Wrapped Commons Apartments",
    tier: "minor",
    name: "Stair-Wrapped Commons Apartments",
    subtitle: "Exterior-staircase working apartments fiercely self-policed against rowdy outsiders",
    districtId: "longstairs",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Northedge — Longstairs",
      pages: "85",
      shortLabel: "SCoT p. 85",
      ledgerLabel: "Ch. 2, p. 85",
      label: "SCoT Ch. 2, p. 85 (Lower Northedge — Longstairs)"
    },
    summary: "Home to hardworking commoners, experts, and magewrights across 220 affordable and 40 average flats, Longstairs stays clean and safe because the entire neighborhood bands together instantly to run off rowdy troublemakers.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Spiral stone stairs wrap the outsides of tidy towers where determined human and dwarf neighbors watch every stranger.",
    services: [["Well-Kept Working Apartment", "1–4 gp/mo poor | 10–40 gp/mo average (behaved tenants only, SCoT p. 85)"]],
    hooks: [
      "Adventurers renting a cheap flat in Longstairs enjoy Lower Northedge safety—so long as they never bring roaring tavern brawls home."
    ]
  },
  {
    key: "north-market::The Shrine of Fathen the Martyr",
    tier: "minor",
    name: "The Shrine of Fathen the Martyr",
    subtitle: "Consecrated Silver Flame pilgrimage site exposing lycanthropes and blessing silvered arms",
    districtId: "north-market",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Pilgrimage, Fathen's Fall & North Market",
      pages: "22, 31, 84",
      shortLabel: "SCoT pp. 22, 31, 84",
      ledgerLabel: "Ch. 1, pp. 22, 31 & Ch. 2, p. 84",
      label: "SCoT Ch. 1, pp. 22, 31 & Ch. 2, p. 84 (Pilgrimage, Fathen's Fall & North Market)"
    },
    summary: "Raised where Silver Flame priest Fathen uncovered and perished destroying a wererat pack during the Lycanthropic Purge, this hallowed shrine is tended by retired templar Kaira Faine (LG half-elf cleric 5). Its consecration forces entering lycanthropes toward animal form, and Kaira blesses devout Flame followers' weapons to strike as alchemical silver.",
    factionIds: ["silver-flame"],
    npcIds: ["kaira-faine"],
    atmosphere: "Silver votive candles burn over the exact flagstones where crusader Fathen fell to wererats—while local shifters give the courtyard a bitter, wide berth.",
    services: [
      [
        "Martyr's Silver Weapon Blessing (1/week)",
        "Commensurate tithe (free for Flame paladins): 1 weapon or 20 bolts bypass DR as silver for 24h (SCoT p. 84)"
      ],
      [
        "Hallowed Lycanthrope Ward",
        "Entering lycanthropes must pass DC 30 Control Shape or revert to animal form"
      ],
      [
        "Fathen's Fall Memorial (25 Barrakas)",
        "High pilgrimage day—heightens local Flame/shifter tensions (SCoT p. 31)"
      ]
    ],
    hooks: [
      "Suspect a dignified merchant is secretly a natural wererat? Invite him to cross North Market past Fathen's Shrine—if he refuses or fails a DC 30 check, you have your answer."
    ]
  },
  {
    key: "north-market::The Horse & Hearth",
    tier: "minor",
    name: "The Horse & Hearth",
    subtitle: "Dependable House Ghallanda inn and tavern run by Gaidan d'Ghallanda and his daughters",
    districtId: "north-market",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Northedge — North Market",
      pages: "84",
      shortLabel: "SCoT p. 84",
      ledgerLabel: "Ch. 2, p. 84",
      label: "SCoT Ch. 2, p. 84 (Lower Northedge — North Market)"
    },
    summary: "Operated by Lesser-Marked host Gaidan d'Ghallanda and his two Least-Marked daughters, the Horse & Hearth offers thoroughly reliable average-priced meals, clean rooms, and conjured secure shelters.",
    factionIds: ["house-ghallanda"],
    npcIds: ["gaidan-d-ghallanda"],
    atmosphere: "Warm roast aromas and the cheerful Blink-Dog crest of House Ghallanda welcome rural weavers and cautious travelers alike.",
    services: [
      ["Reliable Average Lodging & Purified Fare", "5 sp/night room; 19–35 cp meals (SCoT pp. 16, 23, 84)"],
      [
        "Leomund's Secure Shelter (Gaidan's Lesser Mark)",
        "Available under House Ghallanda charter (SCoT pp. 23, 84)"
      ]
    ],
    hooks: [
      "Country traders arriving for Far and Sar market days treat Gaidan's hearth as their trusted Northedge message board."
    ]
  },
  {
    key: "north-market::The Bear's Rest",
    tier: "minor",
    name: "The Bear's Rest",
    subtitle: "Bearskin-draped Lower Northedge inn of shifter matron Leara (20% shifter discount)",
    districtId: "north-market",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Northedge — North Market",
      pages: "84",
      shortLabel: "SCoT p. 84",
      ledgerLabel: "Ch. 2, p. 84",
      label: "SCoT Ch. 2, p. 84 (Lower Northedge — North Market)"
    },
    summary: "Run by imposing shifter proprietor Leara, the Bear's Rest provides comfortable average-grade rooms and hearty meals—extending a proud 20% kinship discount to all shifter guests.",
    factionIds: [],
    npcIds: ["shassa-tarr"],
    atmosphere: "Enormous bearskin rugs, wall hangings, and blankets warm a hearty inn presided over by towering shifter host Leara.",
    services: [
      [
        "Standard Inn Room / Shifter Kin Rate",
        "5 sp/night standard | 4 sp/night (-20%) for shifters (SCoT p. 84)"
      ]
    ],
    hooks: [
      "Visiting Eldeen Reaches rangers always drop their packs at Leara's counter before heading into greater Sharn."
    ]
  },
  {
    key: "north-market::The Rat's Nest",
    tier: "minor",
    name: "The Rat's Nest",
    subtitle: "Gossip-rich Eldeen-style shifter tavern living in the shadow of Fathen's Shrine",
    districtId: "north-market",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Northedge — North Market",
      pages: "84",
      shortLabel: "SCoT p. 84",
      ledgerLabel: "Ch. 2, p. 84",
      label: "SCoT Ch. 2, p. 84 (Lower Northedge — North Market)"
    },
    summary: "Serving Eldeen Reaches food and drink to Lower Northedge's honest, hardworking shifters, The Rat's Nest favors lively gossip over brawling—though bitter memories of nearby Fathen's Shrine guarantee an Unfriendly welcome for Silver Flame followers.",
    factionIds: [],
    npcIds: ["shassa-tarr"],
    atmosphere: "Spiced Eldeen honey-ales flow amid animated neighborhood gossip—falling silent if anyone walks in wearing a Silver Flame arrowhead.",
    services: [
      ["Eldeen Ale & Tavern Platter", "19–35 copper crowns"],
      [
        "Shifter Kinship Gossip Bonus",
        "+1 Gather Information & Knowledge (local) for shifters; Unfriendly to Silver Flame (SCoT p. 84)"
      ]
    ],
    hooks: [
      "As 25 Barrakas (Fathen's Fall) nears, hotheads near the Shrine threaten to march on The Rat's Nest unless cooler heads intervene."
    ]
  },
  {
    key: "north-market::North Market Open-Air Square",
    tier: "minor",
    name: "North Market Open-Air Square",
    subtitle: "One of Sharn's oldest polite marketplaces—famed for Far & Sar textiles and shifter apothecaries",
    districtId: "north-market",
    category: "Markets & Shops",
    catKey: "market",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Marketplace Permits, Places to Stay & North Market",
      pages: "12–13, 23, 84",
      shortLabel: "SCoT pp. 12, 84",
      ledgerLabel: "Ch. 1, pp. 12–13, 23 & Ch. 2, p. 84",
      label: "SCoT Ch. 1, pp. 12–13, 23 & Ch. 2, p. 84 (Marketplace Permits, Places to Stay & North Market)"
    },
    summary: "Anchoring Lower Northedge, North Market's ancient open-air square draws rural Brelish weavers every Far and Sar alongside local blacksmiths, brewers, textile workhouses, a Kol Korran/Onatar temple, a Sivis station, and specialty shifter apothecaries.",
    factionIds: ["city-council", "house-ghallanda", "house-sivis", "sovereign-host"],
    npcIds: ["shassa-tarr", "gaidan-d-ghallanda"],
    atmosphere: "Smooth-worn cobblestones bustle with patient, polite crowds browsing rural Brelish woolens, sturdy ironwork, and shifter fang-and-claw tonics.",
    services: [
      ["Daily Open-Air Booth Permit", "3 silver sovereigns/day (busiest on Far & Sar, SCoT pp. 12, 84)"],
      ["House Ghallanda Secure Shelter", "280 galifars/night for up to 8 guests (SCoT p. 23)"],
      ["Shifter Fang & Claw Apothecary", "Specialty grooming & herbal salves (25,000 gp ward limit)"]
    ],
    hooks: [
      "Lower Northedge Councilor Shassa Tarr arbitrates disputes between North Market's textile guildmasters and its proud shifter artisans."
    ],
    standalone: true
  },
  {
    key: "stoneyard::Balcony Orchards & Hrazhak Parks",
    tier: "minor",
    name: "Balcony Orchards & Hrazhak Parks",
    subtitle: "Tree-lined shifter residential parks tended by Gatekeeper druid Teln",
    districtId: "stoneyard",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Northedge — Stoneyard",
      pages: "85",
      shortLabel: "SCoT p. 85",
      ledgerLabel: "Ch. 2, p. 85",
      label: "SCoT Ch. 2, p. 85 (Lower Northedge — Stoneyard)"
    },
    summary: "Scattered with pocket parks and exterior balcony orchards across 260 apartments, peaceful Stoneyard relies on shifter Gatekeeper druid Teln to tend its greenery, heal hrazhak bruises, and report planar or subterranean anomalies to The Gatehouse in Skysedge Park.",
    factionIds: [],
    npcIds: ["teln-druid"],
    atmosphere: "Agile shifter youths leap between balcony fruit trees in pickup hrazhak games while Gatekeeper druid Teln binds scraped knees.",
    services: [
      [
        "Herbal & Druidic Care (Teln)",
        "Supported by neighborhood barter; reports planar threats to Skysedge Park (SCoT p. 85)"
      ]
    ],
    hooks: [
      "Teln spotted unnatural blight creeping up a deep Northedge air-shaft and needs delvers to trace its source before alerting The Gatehouse."
    ]
  },
  {
    key: "deneith-blademark-garrison",
    tier: "major",
    name: "House Deneith Enclave & Blademark Garrison",
    subtitle: "Fortified Sentinel House bastion co-policing Upper Tavick's Landing with 100 Blademark soldiers",
    districtId: "copper-arch",
    category: "Guilds & Houses",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2, Ch. 3 & Ch. 5",
      section: "Upper Tavick's Laws, Copper Arch, House Deneith & Mercenary Services",
      pages: "87–88, 114, 148–149",
      shortLabel: "SCoT pp. 87–88, 114, 148–149",
      ledgerLabel: "Ch. 2, pp. 87–88; Ch. 3, p. 114 & Ch. 5, pp. 148–149",
      label: "SCoT Ch. 2, pp. 87–88; Ch. 3, p. 114 & Ch. 5, pp. 148–149 (Upper Tavick's Laws, Copper Arch, House Deneith & Mercenary Services)"
    },
    summary: "Standing beneath the great metallic span of Copper Arch, this fortified House Deneith bastion quarters the 100 tax-funded Blademark soldiers who hold full statutory Watch authority across Upper Tavick's Landing. Alongside Dragon Towers, it anchors Patriarch Sadran d'Deneith's 500-soldier Sharn Blademark, the bloodline bodyguards of the Defender's Guild, and nine elite Sentinel Marshals.",
    factionIds: ["house-deneith", "sixty-families"],
    npcIds: ["sadran-d-deneith", "lalia-tasra-deneith"]
  },
  {
    key: "copper-arch::Magical Pigments, Transmutation & Wyredd's Spirits",
    tier: "minor",
    name: "Magical Pigments, Transmutation & Wyredd's Spirits",
    subtitle: "Copper Arch's trio of acclaimed local art, magical beauty cosmetics, and rare wine imports",
    districtId: "copper-arch",
    category: "Markets & Shops",
    catKey: "market",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Tavick's — Copper Arch",
      pages: "88",
      shortLabel: "SCoT p. 88",
      ledgerLabel: "Ch. 2, p. 88",
      label: "SCoT Ch. 2, p. 88 (Upper Tavick's — Copper Arch)"
    },
    summary: "Three signature luxury establishments headline Copper Arch's professional arcades: Magical Pigments (showcasing paintings by Sharn artists), Transmutation (the city's foremost magical beauty and styling salon), and Wyredd's Spirits (importer of rare international wines).",
    factionIds: [],
    npcIds: [],
    atmosphere: "Well-dressed patricians step from Sharn's premier glamer-cosmetics salon to sample imported vintages beneath the district's giant copper arch.",
    services: [
      [
        "Transmutation Salon, Fine Art & Exotic Wines",
        "Upscale pricing up to Upper Tavick's 80,000 gp ward limit (SCoT pp. 87–88)"
      ]
    ],
    hooks: [
      "Need to pass Upper Tavick's strict 5-galifar 'solemn dignity' dress code before meeting a noble? Transmutation can make mud-splattered explorers look court-ready in an hour."
    ]
  },
  {
    key: "dalans-refuge::Mansions of the Rising Elite",
    tier: "minor",
    name: "Mansions of the Rising Elite",
    subtitle: "Statue-lined Upper Tavick's manors gated by a 25-resident purchase petition",
    districtId: "dalans-refuge",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Tavick's — Dalan's Refuge",
      pages: "88",
      shortLabel: "SCoT p. 88",
      ledgerLabel: "Ch. 2, p. 88",
      label: "SCoT Ch. 2, p. 88 (Upper Tavick's — Dalan's Refuge)"
    },
    summary: "Nearly as opulent as Ocean View, Dalan's Refuge packs 250 mansions and 30 townhouses where gold alone isn't enough to move in: prospective buyers must gather 25 signatures from current residents.",
    factionIds: ["sixty-families"],
    npcIds: ["bestan-ir-tonn"],
    atmosphere: "Rainbow illusion-fountains sparkle beside pretentious marble statues fronting mansions of ambitious barristers and merchant lords.",
    services: [
      [
        "Property Purchase Requirement",
        "5,000–40,000 gp + 25 current residents' petition signatures (SCoT p. 88)"
      ]
    ],
    hooks: [
      "A wealthy newcomer needs just one more signature to close on a Dalan's Refuge mansion—and the twenty-fifth neighbor demands an unusual favor."
    ]
  },
  {
    key: "ocean-view::The Gray House",
    tier: "minor",
    name: "The Gray House",
    subtitle: "Windowless Karrnathi vampire manor and Order of the Emerald Claw quartermaster safe-house",
    districtId: "ocean-view",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Tavick's — Ocean View",
      pages: "88, 90",
      shortLabel: "SCoT pp. 88, 90",
      ledgerLabel: "Ch. 2, pp. 88, 90",
      label: "SCoT Ch. 2, pp. 88, 90 (Upper Tavick's — Ocean View)"
    },
    summary: "One of Ocean View's oldest estates, built without a single real window as an eccentric architectural statement and passed down through charismatic Karrnathi nobles for three centuries. Current mistress Lady Jesel Tarra'az tends quietly to family investments by day and attends select after-dark salons.",
    factionIds: [],
    npcIds: ["jesel-tarra-az", "lan-hazal"],
    atmosphere: "Blind stone walls carved only with faux window outlines stand silent by day before black-and-purple-clad Lady Jesel emerges gracefully for midnight galas.",
    services: [["Private Evening Salons", "Strictly by nocturnal invitation of Lady Jesel Tarra'az"]],
    hooks: [
      "Neighbors find Lady Jesel's low, musical voice utterly captivating—though night watchmen note sealed casks arriving discreetly from Graywall every week."
    ],
    canonNotes: "The Gray House has served for centuries as an undead safe-house for the Order of the Emerald Claw. Crimson Monastery-trained vampire monk Lady Jesel Tarra'az (LE human vampire monk 6, CR 8) avoids the Karrnathi Embassy completely, receives donated blood and enchanted weapons from Graywall's Lan Hazal, and outfits visiting Emerald Claw cells without ever risking her own cover (SCoT pp. 88, 90)."
  },
  {
    key: "ocean-view::Lavalla Park",
    tier: "minor",
    name: "Lavalla Park",
    subtitle: "Ocean View's manicured cliff-top garden commanding Sharn's finest sea vista",
    districtId: "ocean-view",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Crystalfall & Ocean View",
      pages: "31, 88",
      shortLabel: "SCoT pp. 31, 88",
      ledgerLabel: "Ch. 1, p. 31 & Ch. 2, p. 88",
      label: "SCoT Ch. 1, p. 31 & Ch. 2, p. 88 (Crystalfall & Ocean View)"
    },
    summary: "Perched atop some of eastern Sharn's tallest spires—where buying an estate requires 30 residents' petition signatures—Lavalla Park offers the finest ocean panorama in the city, complemented nearby by Sunset Park, site of Sharn's annual 9 Olarune Crystalfall ice-carving competition.",
    factionIds: ["sixty-families", "house-deneith"],
    npcIds: [],
    atmosphere: "Salt breezes sweep up from the Hilt across manicured cliff-top lawns watched closely by Deneith Blademarks and private manor guards.",
    services: [
      [
        "Lavalla & Sunset Park Promenades",
        "Subject to Upper Tavick's 5-gp dress code & weapon/spell licensing (SCoT pp. 87–88)"
      ],
      ["Ocean View Property Petition", "Requires 30 resident signatures + upscale purchase price (SCoT p. 88)"]
    ],
    hooks: [
      "During 9 Olarune's Crystalfall festival, magewrights conjure towering blocks of ice in nearby Sunset Park before hurling the winning sculptures into the Hilt at sundown (SCoT p. 31)."
    ]
  },
  {
    key: "pinnacle::High-Society Chapels",
    tier: "minor",
    name: "High-Society Chapels",
    subtitle: "Jewel-encrusted upper-ward sanctuaries staffed by status-conscious lay functionaries",
    districtId: "pinnacle",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Tavick's — Pinnacle",
      pages: "88–89",
      shortLabel: "SCoT pp. 88–89",
      ledgerLabel: "Ch. 2, pp. 88–89",
      label: "SCoT Ch. 2, pp. 88–89 (Upper Tavick's — Pinnacle)"
    },
    summary: "Dripping with gold and gems, Pinnacle's Sovereign Host and Silver Flame temples serve status rather than spirit: most 'priests' here are mundane experts without divine spellcasting who auction front-row pews and perform fashionable party benedictions.",
    factionIds: ["sovereign-host", "silver-flame"],
    npcIds: [],
    atmosphere: "Gilded pews are assigned strictly by donation size while jeweled lay-priests rehearse decorative gala blessings.",
    services: [
      [
        "Prominent Pew Seating & Gala Blessings",
        "Awarded to the highest aristocratic donors (no true divine miracles, SCoT p. 89)"
      ]
    ],
    hooks: [
      "Adventurers rushing to Pinnacle for an urgent remove curse discover to their dismay that the 'high prelate' is an expert 4 bookkeeper."
    ]
  },
  {
    key: "pinnacle::The Temple of Balinor",
    tier: "minor",
    name: "The Temple of Balinor",
    subtitle: "Pinnacle's lone genuinely devout sanctuary, drawing faithful of the Sovereign of Beast and Hunt",
    districtId: "pinnacle",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "The Hunt & Pinnacle",
      pages: "31, 89",
      shortLabel: "SCoT pp. 31, 89",
      ledgerLabel: "Ch. 1, p. 31 & Ch. 2, p. 89",
      label: "SCoT Ch. 1, p. 31 & Ch. 2, p. 89 (The Hunt & Pinnacle)"
    },
    summary: "The single exception to Pinnacle's hollow opulence, the Temple of Balinor is tended by genuinely devoted clergy whose services draw sincere rangers, shifters, beast-handlers, and worshippers from across Sharn.",
    factionIds: ["sovereign-host"],
    npcIds: [],
    atmosphere: "Unadorned horn-and-stone altars stand in earnest contrast to Pinnacle's gilt society chapels around it.",
    services: [
      [
        "Devout Blessings of Horn & Hunt",
        "Sincere clerical ministry; helps sponsor 4 Barrakas Hunt trials in the Depths (SCoT pp. 31, 89)"
      ]
    ],
    hooks: [
      "Every 4 Barrakas during the Hunt, Balinor's priesthood releases a dangerous beast into Old Sharn's ruins and awards a blessing and purse to the hunters who bring it down."
    ]
  },
  {
    key: "silvergate::The Crystals of Denion",
    tier: "minor",
    name: "The Crystals of Denion",
    subtitle: "Silver-paved luxury magic emporium specializing in Charisma items, charms, and arcane sculpture",
    districtId: "silvergate",
    category: "Magic & Arcane",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Tavick's — Silvergate",
      pages: "89",
      shortLabel: "SCoT p. 89",
      ledgerLabel: "Ch. 2, p. 89",
      label: "SCoT Ch. 2, p. 89 (Upper Tavick's — Silvergate)"
    },
    summary: "Silvergate's premier magic emporium buys and sells high-value items—especially cloaks of Charisma, charm-enhancing regalia, and dazzling (if purely decorative) magical art—at Silvergate's customary 5% luxury markup.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Along streets paved with gleaming silver-stone, mesmerizing magical sculptures pulse behind crystal vitrines.",
    services: [
      ["Charisma & Charm Magic Items", "Up to 80,000 gp ward ceiling (+5% Silvergate markup, SCoT pp. 87, 89)"],
      ["Mesmerizing Magical Sculptures", "High-society collector pieces (no combat utility)"]
    ],
    hooks: [
      "Denion paid a fortune for a 'harmless' hypnotic crystal sculpture from Xen'drik whose owner has started sleepwalking toward Ocean View."
    ]
  },
  {
    key: "silvergate::The Four Dining Clubs",
    tier: "minor",
    name: "The Four Dining Clubs",
    subtitle: "Four ultra-exclusive aristocratic supper clubs restricted to noble and Dragonmarked lineages",
    districtId: "silvergate",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Companionship & Silvergate",
      pages: "14, 89",
      shortLabel: "SCoT pp. 14, 89",
      ledgerLabel: "Ch. 1, p. 14 & Ch. 2, p. 89",
      label: "SCoT Ch. 1, p. 14 & Ch. 2, p. 89 (Companionship & Silvergate)"
    },
    summary: "Four competing private dining clubs in Silvergate admit members solely from wealthy noble families or the Dragonmarked Houses, serving as Upper Tavick's premier networking salons.",
    factionIds: ["sixty-families"],
    npcIds: ["bestan-ir-tonn"],
    atmosphere: "String quartets drift from silver-lanterned balconies barred to anyone lacking a noble ir' or Dragonmarked d' pedigree.",
    services: [
      [
        "Upper Tavick's Dining Club Annual Dues",
        "18 galifars/year average (noble or Dragonmarked bloodline required, SCoT pp. 14, 89)"
      ]
    ],
    hooks: [
      "Accompanying a Dragonmarked patron as an invited evening guest is the only legal way for common-born investigators to hear Silvergate club talk."
    ]
  },
  {
    key: "sunrise::East-Facing Servant & Merchant Quarters",
    tier: "minor",
    name: "East-Facing Servant & Merchant Quarters",
    subtitle: "Spotless, cliff-bright housing for Upper Tavick's shopkeepers and household retainers",
    districtId: "sunrise",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Tavick's — Sunrise",
      pages: "89–90",
      shortLabel: "SCoT pp. 89–90",
      ledgerLabel: "Ch. 2, pp. 89–90",
      label: "SCoT Ch. 2, pp. 89–90 (Upper Tavick's — Sunrise)"
    },
    summary: "While a few eastern rim mansions enjoy glorious dawn views, Sunrise mostly houses the respectable shopkeepers, hirelings, and servants who keep Upper Tavick's running—all still bound by Upper Tavick's strict weapon, spell, and dress laws.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Dawn light over the eastern cliffs gilds immaculate streets where valets, stewards, and tailors hurry to upper-ward manors.",
    services: [
      [
        "Clean Upper-Ward Townhouses",
        "40 upscale, 280 average & 40 poor residences (Tavick's Laws enforced, SCoT pp. 89–90)"
      ]
    ],
    hooks: [
      "Valets and chambermaids living in Sunrise know every scandal behind Ocean View and Dalan's Refuge's locked manor doors."
    ]
  },
  {
    key: "twelve-pillars-courthouse",
    tier: "major",
    name: "Twelve Pillars Courthouse",
    subtitle: "Ringed hall of twelve Lord Mayors governing Upper Tavick's weapon seals, spell licenses, and courts",
    districtId: "twelve-pillars",
    category: "Civic & Watch",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2 & Ch. 4",
      section: "Upper Tavick's Laws, Twelve Pillars & Facing the Music",
      pages: "87–88, 90–91, 132",
      shortLabel: "SCoT pp. 87, 90–91, 132",
      ledgerLabel: "Ch. 2, pp. 87–88, 90–91 & Ch. 4, p. 132",
      label: "SCoT Ch. 2, pp. 87–88, 90–91 & Ch. 4, p. 132 (Upper Tavick's Laws, Twelve Pillars & Facing the Music)"
    },
    summary: "Giving its name to Upper Tavick's bustling professional district, Twelve Pillars Courthouse stands ringed by twelve colossal columns—each hewn from a different stone and crowned by a past Lord Mayor of Sharn. Every traveler wishing to bear arms or cast arcane or divine spells legally inside Upper Tavick's Landing must pass the intense scrutiny of chief permit clerk Billan Tosh within its halls.",
    factionIds: ["city-council", "sharn-watch", "house-deneith"],
    npcIds: ["billan-tosh-janesta", "bestan-ir-tonn"]
  },
  {
    key: "twelve-pillars::Exotic Professional Guilds",
    tier: "minor",
    name: "Exotic Professional Guilds",
    subtitle: "Serious-minded calligraphers, legal Riedran sculpture importers, and fine cheesemongers",
    districtId: "twelve-pillars",
    category: "Markets & Shops",
    catKey: "market",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Tavick's — Twelve Pillars",
      pages: "90–91",
      shortLabel: "SCoT pp. 90–91",
      ledgerLabel: "Ch. 2, pp. 90–91",
      label: "SCoT Ch. 2, pp. 90–91 (Upper Tavick's — Twelve Pillars)"
    },
    summary: "Surrounding Twelve Pillars Courthouse, 120 service chambers and 66 trade shops embody the district's 'all work and no play' ethos—highlighted by a master calligrapher, a gourmet exotic-cheese dealer, and a licensed importer of legal Riedran sculptures.",
    factionIds: [],
    npcIds: ["billan-tosh-janesta"],
    atmosphere: "No-nonsense barristers and translators share neat courtyards with an importer of austere Riedran statuary and a pungent luxury cheese vault.",
    services: [
      [
        "Barristers, Scribes, Riedran Art & Fine Cheeses",
        "Up to 80,000 gp Upper Tavick's ward limit (SCoT pp. 87, 90–91)"
      ]
    ],
    hooks: [
      "Hollowed plinths inside a shipment of 'completely legal' Riedran stone sculptures drew curious glances from Twelve Pillars customs clerks."
    ]
  },
  {
    key: "cornerstone-arena",
    tier: "major",
    name: "The Cornerstone (Grand Arena)",
    subtitle: "Sharn's premier sporting amphitheater for noble jousts, skyblade tournaments, and hrazhak",
    districtId: "cornerstone",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Sporting Events & Cornerstone",
      pages: "18, 32–33, 91–92",
      shortLabel: "SCoT pp. 32–33, 91–92",
      ledgerLabel: "Ch. 1, pp. 32–33 & Ch. 2, pp. 91–92",
      label: "SCoT Ch. 1, pp. 32–33 & Ch. 2, pp. 91–92 (Sporting Events & Cornerstone)"
    },
    summary: "Dominating the boisterous tavern district that shares its name in Middle Tavick's Landing, The Cornerstone is Sharn's largest, most prestigious sporting amphitheater. Far more respectable than Middle Dura's Hollow Tower, its roaring tiers host celebrity skyblade tournaments, heavy-horse jousts, championship footraces, and traveling Khorvairian circuses—flanked nearby by Stone Trees, the city's sole formal hrazhak arena.",
    factionIds: ["boromar-clan", "house-vadalis"],
    npcIds: ["rtannan"]
  },
  {
    key: "cornerstone::Stone Trees",
    tier: "minor",
    name: "Stone Trees",
    subtitle: "Sharn's sole official hrazhak arena, built with modular metal-and-stone forest obstacles",
    districtId: "cornerstone",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Sporting Events & Cornerstone",
      pages: "33, 91",
      shortLabel: "SCoT pp. 33, 91",
      ledgerLabel: "Ch. 1, p. 33 & Ch. 2, p. 91",
      label: "SCoT Ch. 1, p. 33 & Ch. 2, p. 91 (Sporting Events & Cornerstone)"
    },
    summary: "Funded over centuries by Cornerstone's proud shifter artisans, Stone Trees is the only formal hrazhak stadium in Sharn—reconfiguring its sculpted metal-and-stone tree obstacles before every full-contact match.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Seven-shifter packsbound across rearranged iron-and-granite 'branches' roaring to seize the opponent's wooden idol.",
    services: [
      [
        "Hrazhak Match Tickets & League Bouts",
        "Full-contact 7-on-7 shifter sport (no magic/weapons; shifting encouraged, SCoT pp. 33, 91)"
      ]
    ],
    hooks: [
      "Cornerstone's favored hrazhak pack lost two starters to suspicious alley muggings the night before the championship match."
    ]
  },
  {
    key: "cornerstone::Tooth and Nail",
    tier: "minor",
    name: "Tooth and Nail",
    subtitle: "Welcoming shifter sports tavern of Boz—the best bench in Sharn for hrazhak odds",
    districtId: "cornerstone",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Tavick's — Cornerstone",
      pages: "91–92",
      shortLabel: "SCoT pp. 91–92",
      ledgerLabel: "Ch. 2, pp. 91–92",
      label: "SCoT Ch. 2, pp. 91–92 (Middle Tavick's — Cornerstone)"
    },
    summary: "Run by genial shifter commoner Boz, Tooth and Nail is the beating social heart of Tavick's Landing's shifter community—welcoming any outsider eager to talk hrazhak and place a friendly silver wager.",
    factionIds: ["boromar-clan"],
    npcIds: [],
    atmosphere: "Shifter host Boz pours foaming mugs to patrons of every race arguing passionately over tomorrow's Stone Trees obstacle layout.",
    services: [
      ["Ale, Tavern Fare & Hrazhak Betting", "12–35 copper crowns"],
      [
        "Shifter Lore & Kinship Bonus",
        "+1 Knowledge (local) about shifters for any patron playing along; +1 Gather Info/Knowledge (local) for shifters (SCoT pp. 91–92)"
      ]
    ],
    hooks: [
      "Want to know what Sharn's shifters really think of a sudden wave of claw-marked killings? Buy a round at Tooth and Nail and talk hrazhak with Boz."
    ]
  },
  {
    key: "dancing-shadows::Endless Caravan Hostels",
    tier: "minor",
    name: "Endless Caravan Hostels",
    subtitle: "Two hundred thirty unpretentious inns welcoming rail and caravan travelers above Terminus",
    districtId: "dancing-shadows",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Dining, Places to Stay & Dancing Shadows",
      pages: "16, 23, 91–92",
      shortLabel: "SCoT pp. 16, 23, 92",
      ledgerLabel: "Ch. 1, pp. 16, 23 & Ch. 2, p. 92",
      label: "SCoT Ch. 1, pp. 16, 23 & Ch. 2, p. 92 (Dining, Places to Stay & Dancing Shadows)"
    },
    summary: "With 50 average and 180 budget inns plus 175 eateries, Dancing Shadows sacrifices glamour for sheer dependable capacity—giving everyday merchants arriving via Terminus or Wroann's Gate an affordable bed without Deathsgate's blades or Dragoneyes' scams.",
    factionIds: ["sovereign-host"],
    npcIds: [],
    atmosphere: "Signboards creak as far as the eye can see—including reliable neighborhood favorites like Besimir's Folly—packed with dusty teamsters and rail merchants.",
    services: [
      ["Poor / Average Caravan Inn Room", "2 sp/night | 5 sp/night (never sold out, SCoT pp. 23, 92)"],
      ["Good Tavern Dinner & Wine (e.g., Besimir's Folly)", "35 copper crowns (SCoT pp. 16, 91)"]
    ],
    hooks: [
      "Hiding a witness among 230 look-alike inns in Dancing Shadows is easy—finding which register they signed before assassins do is the trick."
    ]
  },
  {
    key: "deathsgate-adventurers-guild",
    tier: "major",
    name: "Deathsgate Adventurers' Guild & Redblade's",
    subtitle: "200-year-old mercenary guildhall and sell-sword quarter rivaling Upper Dura's Clifftop",
    districtId: "deathsgate",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 5",
      section: "Companionship, Deathsgate & Adventurers Guilds",
      pages: "14, 17, 92–93, 145",
      shortLabel: "SCoT pp. 14, 92–93, 145",
      ledgerLabel: "Ch. 1, p. 14; Ch. 2, pp. 92–93 & Ch. 5, p. 145",
      label: "SCoT Ch. 1, p. 14; Ch. 2, pp. 92–93 & Ch. 5, p. 145 (Companionship, Deathsgate & Adventurers Guilds)"
    },
    summary: "Named for the great bridge spanning out toward the necropolis of Halden's Tomb, Deathsgate has for two centuries housed Sharn's toughest, most unsentimental sell-swords, war wizards, and bounty hunters. Centered on the 200-year-old Deathsgate Guild and retired pit-champion 'Redblade' Rraac's tavern, the complex outfits mercenaries who care far more for gold and glory than Clifftop's lofty scruples.",
    factionIds: ["deathsgate-guild", "wizards-circles", "house-deneith", "house-jorasco", "house-sivis", "house-vadalis"],
    npcIds: ["redblade-rraac", "karr-aashta"]
  },
  {
    key: "deathsgate::The Guild of Starlight and Shadow",
    tier: "minor",
    name: "The Guild of Starlight and Shadow",
    subtitle: "Star-illusioned night-stone spire of Sharn's boundary-pushing second wizard circle",
    districtId: "deathsgate",
    category: "Magic & Arcane",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 5",
      section: "Criminal Purposes, Deathsgate & Wizards Circles",
      pages: "15, 92–93, 146–148",
      shortLabel: "SCoT pp. 92–93, 147–148",
      ledgerLabel: "Ch. 1, p. 15; Ch. 2, pp. 92–93 & Ch. 5, pp. 146–148",
      label: "SCoT Ch. 1, p. 15; Ch. 2, pp. 92–93 & Ch. 5, pp. 146–148 (Criminal Purposes, Deathsgate & Wizards Circles)"
    },
    summary: "Founded in rebellion against the Esoteric Order's stuffy regulations, Sharn's smaller wizard circle (25–35 local sorcerers, artificers, and wizards specializing in conjuration, enchantment, illusion, and transmutation) sells spells up to 3rd/4th level—and asks zero moral questions for a +25% fee.",
    factionIds: ["wizards-circles"],
    npcIds: [],
    atmosphere: "A slender tower seemingly hewn from pure midnight sky glimmers with illusionary constellations above Deathsgate's mercenary lanes.",
    services: [
      ["Standard Arcane Spellcasting (Up to 3rd/4th Lvl)", "Standard rates (24h delay if unready, SCoT p. 93)"],
      ["'No Questions Asked' Spellcasting", "125% of normal cost (+25% surcharge, SCoT pp. 15, 93, 147)"],
      [
        "Circle Membership & Sanctum Perks",
        "1,000 gp entry + 250 gp/level/yr; -10% crafting & component costs (SCoT p. 146)"
      ]
    ],
    hooks: [
      "Mystical duels frequently flare between proud Starlight sorcerers and Esoteric Order 'stuffed robes'—though Watch officers eye Starlight badges with deep suspicion."
    ]
  },
  {
    key: "deathsgate::Karr'Aashta's Investigations & Adventurer Bazaars",
    tier: "minor",
    name: "Karr'Aashta's Investigations & Adventurer Bazaars",
    subtitle: "Gritty Cogs inquisitive agency flanked by Ancient Blades, Dark Words, Bottled Silver, Maynar's & The Labyrinth",
    districtId: "deathsgate",
    category: "Magic & Arcane",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Tavick's — Deathsgate",
      pages: "92–93",
      shortLabel: "SCoT pp. 92–93",
      ledgerLabel: "Ch. 2, pp. 92–93",
      label: "SCoT Ch. 2, pp. 92–93 (Middle Tavick's — Deathsgate)"
    },
    summary: "Five specialist outfitters pack Deathsgate beside Karr'Aashta's subterranean detective office: Ancient Blades (magic arms and armor up to 35,000 gp), Dark Words (scrolls), Bottled Silver (potions), House Vadalis's Maynar's Menagerie (exotic pets and animal companions), and the ramshackle wondrous-item shop The Labyrinth.",
    factionIds: ["house-vadalis", "deathsgate-guild"],
    npcIds: ["karr-aashta"],
    atmosphere: "Between Vadalis beast cages at Maynar's Menagerie and glowing runes at Ancient Blades, tight-lipped inquisitive Karr'Aashta takes cases bound for the Cogs.",
    services: [
      [
        "Ancient Blades / Dark Words / Bottled Silver / The Labyrinth",
        "Magic gear, scrolls, potions & charged items (35,000 gp ward limit, SCoT pp. 91–93)"
      ],
      ["Maynar's Menagerie (House Vadalis)", "Exotic pets & trained animal companions"],
      ["Karr'Aashta's Cogs Investigations", "1–2+ gp/day; takes Cogs jobs House Tharashk refuses (SCoT p. 92)"]
    ],
    hooks: [
      "The Labyrinth looks ready to collapse, yet its dusty back shelves frequently hide odd wondrous items other merchants mislabeled."
    ],
    canonNotes: "Master inquisitive Karr'Aashta (NE human rogue 5/master inquisitive 2) is secretly a worshipper of the Dragon Below—using his Cogs investigations either to shield allied cult cells, lure meddling heroes into ambushes, or tip adventurers off to wipe out rival Dragon Below sects (SCoT p. 92)."
  },
  {
    key: "graywall::The House of Hazal",
    tier: "minor",
    name: "The House of Hazal",
    subtitle: "Mansion of adept Lan Hazal concealing Sharn's sole Blood of Vol temple via secret tunnels",
    districtId: "graywall",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Healing & Graywall",
      pages: "21, 93–95",
      shortLabel: "SCoT pp. 21, 93–95",
      ledgerLabel: "Ch. 1, p. 21 & Ch. 2, pp. 93–95",
      label: "SCoT Ch. 1, p. 21 & Ch. 2, pp. 93–95 (Healing & Graywall)"
    },
    summary: "Largest manor in close-knit Karrnathi Graywall, the House of Hazal belongs to charismatic smelting heir and widowed antiquarian Lan Hazal—a pillar of the expatriate community famed for financing Xen'drik scroll expeditions.",
    factionIds: [],
    npcIds: ["lan-hazal"],
    atmosphere: "Iron-gray-haired Karrnathi industrialist Lan Hazal receives compatriots in austere black-and-purple splendor while ore wagons rumble from northern mines.",
    services: [
      [
        "Xen'drik Tome & Scroll Patronage",
        "Pays richly for ancient historical & necromantic manuscripts (SCoT p. 94)"
      ],
      [
        "Community Counsel & Financial Aid",
        "Extended selectively to Karrnathi neighbors (-4 attitude to Watch allies)"
      ]
    ],
    hooks: [
      "Recently widowed, wealthy Lan Hazal is the subject of intense matchmaking gossip across Graywall—and he is hiring explorers to track down a pre-giant Xen'drik scroll."
    ],
    canonNotes: "Linked to Graywall homes by secret tunnels, the sub-levels of the House of Hazal conceal Sharn's ONLY temple to the Blood of Vol, where peaceful Karrnathi Seekers gather every Zol (and en masse during Tanarath lunar eclipses) to donate blood. Lan Hazal is secretly an 18th-level adept (CR 17, capable of raise dead) who stores parishioner blood and crafts magic arms for Ocean View vampire Lady Jesel Tarra'az while researching the origin of the first vampires in Xen'drik (SCoT pp. 21, 93–95)."
  },
  {
    key: "graywall::The Bloody Mug & Slogar's",
    tier: "minor",
    name: "The Bloody Mug & Slogar's",
    subtitle: "Graywall's Nightwood-ale expatriate inn and centuries-old Karrnathi peasant kitchen",
    districtId: "graywall",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Tavick's — Graywall",
      pages: "93",
      shortLabel: "SCoT p. 93",
      ledgerLabel: "Ch. 2, p. 93",
      label: "SCoT Ch. 2, p. 93 (Middle Tavick's — Graywall)"
    },
    summary: "Two beloved Karrnathi institutions anchor Graywall's social life: The Bloody Mug inn, where travelers from Korth swap homeland news over Nightwood ale and traditional folk dances, and centuries-old Slogar's restaurant, plating authentic, inexpensive Karrn peasant fare.",
    factionIds: [],
    npcIds: ["lan-hazal"],
    atmosphere: "Beneath the sign of a tilted red-dripping clay mug, Karrns chant homeland songs over dark Nightwood ale steps from Slogar's gloomy stew-hall.",
    services: [
      [
        "Nightwood Ale, Lodging & Slogar's Karrn Stews",
        "Reasonable average-to-modest prices (19–35 cp meals; 5 sp rooms)"
      ],
      [
        "Karrnathi Homeland Rapport (Bloody Mug)",
        "+1 Gather Information & Knowledge (local) for Karrn characters (SCoT p. 93)"
      ]
    ],
    hooks: [
      "Outsiders meet frosty silence in Graywall (-10 Diplomacy if tied to the Watch or Guardians), but Karrns are greeted like long-lost kin at The Bloody Mug."
    ]
  },
  {
    key: "graywall::Graywall Neighborhood Militia",
    tier: "minor",
    name: "Graywall Neighborhood Militia",
    subtitle: "Stoic Karrnathi citizen patrols keeping peace where the Sharn Watch dares not tread",
    districtId: "graywall",
    category: "Civic & Watch",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Tavick's — Graywall",
      pages: "93, 95",
      shortLabel: "SCoT pp. 93, 95",
      ledgerLabel: "Ch. 2, pp. 93, 95",
      label: "SCoT Ch. 2, pp. 93, 95 (Middle Tavick's — Graywall)"
    },
    summary: "Because wartime bitterness earns Sharn Watch and Guardians of the Gate officers a -10 Diplomacy penalty across Graywall, city patrols stay out and a disciplined local Karrnathi militia keeps the streets peaceful.",
    factionIds: [],
    npcIds: ["lan-hazal"],
    atmosphere: "Disciplined Karrnathi veterans in plain wool cloaks settle street disputes quietly before Black Arch patrols ever hear a word.",
    services: [
      [
        "Internal Community Arbitration",
        "Watch & Guardians shunned (-10 Diplomacy for Crown/Watch agents, SCoT p. 93)"
      ]
    ],
    hooks: [
      "A fugitive sought by the Guardians of the Gate fled into Graywall—meaning investigators must negotiate with the neighborhood militia rather than flashing badges."
    ],
    canonNotes: "While Graywall's citizens and militia are hardworking commoners rather than fanatics, their shared secret Blood of Vol faith leads them to passively shelter sentient undead and visiting Order of the Emerald Claw operatives from Brelish authorities (SCoT pp. 93, 95)."
  },
  {
    key: "kenton::Caine Spire & Helas Keep",
    tier: "minor",
    name: "Caine Spire & Helas Keep",
    subtitle: "Two affordable working-class residential towers populated almost entirely by urban shifters",
    districtId: "kenton",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Tavick's — Kenton",
      pages: "94–95",
      shortLabel: "SCoT pp. 94–95",
      ledgerLabel: "Ch. 2, pp. 94–95",
      label: "SCoT Ch. 2, pp. 94–95 (Middle Tavick's — Kenton)"
    },
    summary: "Plain, functional, and reasonably priced, Kenton's 220 poor and 40 average apartments house working-class citizens—highlighted by Caine Spire and Helas Keep, two residential towers inhabited almost exclusively by Tavick's Landing shifters.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Laborers hurry along plain stone galleries wrapping twin shifter-majority apartment towers near Cornerstone.",
    services: [["Working-Class Apartment Rent", "1–4 gp/mo poor | 10–40 gp/mo average (SCoT pp. 23, 94–95)"]],
    hooks: [
      "Many Stone Trees hrazhak athletes live in Caine Spire and Helas Keep, looking out fiercely for their tower neighbors."
    ]
  },
  {
    key: "little-barrington::Blackbones Overseers' Enclave",
    tier: "minor",
    name: "Blackbones Overseers' Enclave",
    subtitle: "Cheerful, heavily patrolled suburban townhomes of Cogs foremen and junior clerks",
    districtId: "little-barrington",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Middle Tavick's — Little Barrington",
      pages: "95",
      shortLabel: "SCoT p. 95",
      ledgerLabel: "Ch. 2, p. 95",
      label: "SCoT Ch. 2, p. 95 (Middle Tavick's — Little Barrington)"
    },
    summary: "For Tavick's Landing citizens too prosperous for Kenton yet priced out of Upper Tavick's, Little Barrington offers 280 comfortable average townhomes and 40 upscale residences kept peaceful by honest Black Arch Watch patrols.",
    factionIds: ["sharn-watch"],
    npcIds: ["dalaina-ironhand"],
    atmosphere: "Clean, comfortable stoops and frequent Tavick's Watch beats welcome junior barristers and Blackbones foundry foremen home.",
    services: [["Comfortable Middle-Class Townhouse", "10–40 gp/mo rent | 1,500–6,000 gp purchase (SCoT pp. 23, 95)"]],
    hooks: [
      "A Blackbones foundry overseer living in Little Barrington received a threatening iron token on his doorstep after refusing to mistreat emancipated warforged smiths."
    ]
  },
  {
    key: "tavicks-market::Far & Sar Farmers' Market",
    tier: "minor",
    name: "Far & Sar Farmers' Market",
    subtitle: "Orderly 1-sovereign open-air market pairing Brelish farm produce with lightning-rail imports",
    districtId: "tavicks-market",
    category: "Markets & Shops",
    catKey: "market",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Marketplace Permits & Tavick's Market",
      pages: "12, 95–96, 109",
      shortLabel: "SCoT pp. 12, 95–96",
      ledgerLabel: "Ch. 1, p. 12 & Ch. 2, pp. 95–96",
      label: "SCoT Ch. 1, p. 12 & Ch. 2, pp. 95–96 (Marketplace Permits & Tavick's Market)"
    },
    summary: "Positioned directly above Terminus Station, Tavick's Market blends goods from across the Five Nations with fresh Brelish produce and livestock—safer than Dura's Bazaar and cheaper than North Market at just 1 silver sovereign per daily stall permit.",
    factionIds: ["city-council", "sharn-watch", "house-orien"],
    npcIds: ["dalaina-ironhand"],
    atmosphere: "Every Far and Sar, rural Brelish farm wagons meet crates hoisted straight up from Terminus's lightning rail under honest Watch eyes.",
    services: [
      ["Daily Open-Air Market Permit", "1 silver sovereign/day (strictly checked by Watch, SCoT pp. 12, 96)"],
      ["Peak Farm & Livestock Days", "Every Far & Sar + daily Terminus rail imports (35,000 gp ward limit)"]
    ],
    hooks: [
      "Plain-spoken Middle Tavick's Councilor Dalaina Ironhand backs Tavick's Market stallholders against every underhanded squeeze by rival Council blocs."
    ]
  },
  {
    key: "black-arch-garrison",
    tier: "major",
    name: "Black Arch Fortress",
    subtitle: "Sharn's siege-proof eastern gatehouse, incorruptible Watch precinct, and Guardians of the Gate HQ",
    districtId: "black-arch",
    category: "Civic & Watch",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2 & Ch. 4",
      section: "Tavick's Watch Detail, Black Arch, Sharn Watch & Guardians of the Gate",
      pages: "87, 96, 128, 133, 136–138",
      shortLabel: "SCoT pp. 87, 96, 136–138",
      ledgerLabel: "Ch. 2, pp. 87, 96 & Ch. 4, pp. 136–138",
      label: "SCoT Ch. 2, pp. 87, 96 & Ch. 4, pp. 136–138 (Tavick's Watch Detail, Black Arch, Sharn Watch & Guardians of the Gate)"
    },
    summary: "Built to halt an invading army in its tracks, Black Arch Fortress dominates the sole non-flying land corridor connecting Terminus and Wroann's Gate to the upper city. Commanded by reform-minded Watch Commander Iyanna ir'Talan—daughter of the Lord Commander—its 596 Tavick's Landing guards are famously the only Watch force in Sharn that refuses bribes, while the fortress also houses Captain Daja Brel's vigilant Guardians of the Gate.",
    factionIds: ["sharn-watch", "guardians-of-the-gate"],
    npcIds: ["iyanna-ir-talan", "daja-brel-guardians"]
  },
  {
    key: "black-arch::Armorers' Row & House Posts",
    tier: "minor",
    name: "Armorers' Row & House Posts",
    subtitle: "Masterwork weapon-and-armor smithies plus Jorasco, Sivis, and Orien garrison posts",
    districtId: "black-arch",
    category: "Markets & Shops",
    catKey: "market",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Tavick's — Black Arch",
      pages: "96",
      shortLabel: "SCoT p. 96",
      ledgerLabel: "Ch. 2, p. 96",
      label: "SCoT Ch. 2, p. 96 (Lower Tavick's — Black Arch)"
    },
    summary: "Supporting Sharn's most incorruptible Watch garrison, Black Arch clusters skilled smithies producing masterwork weapons and armor alongside a House Jorasco healing clinic, Sivis speaking-stone post, and Orien courier station.",
    factionIds: ["house-jorasco", "house-sivis", "house-orien", "sharn-watch"],
    npcIds: ["iyanna-ir-talan"],
    atmosphere: "Bright forge-sparks and courier bells ring around the foot of Black Arch's basalt siege keep.",
    services: [
      ["Masterwork Weapons & Armor", "Standard PHB prices (10,000 gp Lower Tavick's ward limit, SCoT p. 96)"],
      ["Jorasco Healing, Sivis Stone & Orien Post", "Full garrison-adjacent House support"]
    ],
    hooks: [
      "Travelers heading down into Cogsgate or out Wroann's Gate stock up on masterwork steel and healing draughts here under honest Watch eyes."
    ]
  },
  {
    key: "cogsgate::Tariff Offices & Blackbone Shafts",
    tier: "minor",
    name: "Tariff Offices & Blackbone Shafts",
    subtitle: "Three Crown customs houses and sulfurous ore-haulage tunnels descending into Blackbones",
    districtId: "cogsgate",
    category: "Civic & Watch",
    catKey: "transit",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Paying Taxes & Cogsgate",
      pages: "22, 96–97",
      shortLabel: "SCoT pp. 22, 96–97",
      ledgerLabel: "Ch. 1, p. 22 & Ch. 2, pp. 96–97",
      label: "SCoT Ch. 1, p. 22 & Ch. 2, pp. 96–97 (Paying Taxes & Cogsgate)"
    },
    summary: "Handling heavy overland freight from Terminus and Wroann's Gate across fifty sturdy warehouses, Cogsgate houses three Crown Tariff Offices—where merchants pay customs duties and landowners settle royal taxes—above the primary cargo shafts plunging into the Blackbones Cogs.",
    factionIds: ["guardians-of-the-gate", "sharn-watch", "boromar-clan", "daask"],
    npcIds: ["daja-brel-guardians"],
    atmosphere: "Sulfurous heat wafts up deep freight shafts as Guardians of the Gate and Wharf Watch inspectors stamp Karrnathi and Zilargo ore manifests.",
    services: [
      [
        "Three Crown Tariff & Land-Tax Offices",
        "Official Brelish customs & royal tax collection (SCoT pp. 22, 96)"
      ],
      ["Blackbones Cogs Freight Shafts", "Primary eastern haulage route into the Upper Cogs (SCoT p. 97)"]
    ],
    hooks: [
      "With Boromar capital tied up in Cogsgate warehouses and Blackbones tunnels right below, warehouse masters fear a Daask commando strike at any hour."
    ]
  },
  {
    key: "cogsgate::House Kundarak & Deneith Outposts",
    tier: "minor",
    name: "House Kundarak & Deneith Outposts",
    subtitle: "Five arcane-trapped Kundarak cargo vaults paired with a House Deneith escort post",
    districtId: "cogsgate",
    category: "Guilds & Houses",
    catKey: "guild",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Storage & Cogsgate",
      pages: "24, 97",
      shortLabel: "SCoT pp. 24, 97",
      ledgerLabel: "Ch. 1, p. 24 & Ch. 2, p. 97",
      label: "SCoT Ch. 1, p. 24 & Ch. 2, p. 97 (Storage & Cogsgate)"
    },
    summary: "Mirroring Precarious on the western cliffs, House Kundarak maintains five high-security warehouses in Cogsgate at double standard rates, while a neighboring House Deneith post hires out warehouse sentries and upper-ward escorts.",
    factionIds: ["house-kundarak", "house-deneith"],
    npcIds: ["daphane-d-kundarak", "sadran-d-deneith"],
    atmosphere: "Deneith bodyguards muster outside five iron-doored warehouses warded with glyphs of warding and arcane seals.",
    services: [
      [
        "Kundarak Trapped & Warded Warehouses",
        "2× standard Cogsgate warehouse rate (arcane seal, alarm & glyphs, SCoT p. 97)"
      ],
      ["House Deneith Escorts & Warehouse Guards", "25 cp–1 gp/day Blademark rates (SCoT pp. 97, 148)"]
    ],
    hooks: [
      "A Zilargo merchant's shipment of refined dragonshards arrived late at Terminus and needs armed escort across Cogsgate into Kundarak's trapped vaults."
    ]
  },
  {
    key: "dragoneyes::Chance",
    tier: "minor",
    name: "Chance",
    subtitle: "High-stakes casino of neutral doppelganger Traveler-priest Chance",
    districtId: "dragoneyes",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Tavick's — Dragoneyes",
      pages: "97",
      shortLabel: "SCoT p. 97",
      ledgerLabel: "Ch. 2, p. 97",
      label: "SCoT Ch. 2, p. 97 (Lower Tavick's — Dragoneyes)"
    },
    summary: "Standing on Dragoneyes' refined western edge, Chance rises far above rowdy teamster dice-halls—running sleek gaming tables alongside bespoke odds on practically any dare or challenge in Sharn, presided over by an enigmatic proprietor recognizable only by a signature amulet.",
    factionIds: [],
    npcIds: ["chance-velvet"],
    atmosphere: "Every night a different-looking host wearing the same unmistakable amulet sets odds on everything from skyblade heats to outrageous dares.",
    services: [
      ["Standard Casino Games & Citywide Sport Books", "Refined west-Dragoneyes stakes"],
      [
        "Bespoke Challenge Wagers",
        "Sets odds, escrows stakes & arranges conditions on almost any bet (SCoT p. 97)"
      ]
    ],
    hooks: [
      "A reckless noble scion just wagered half his inheritance at Chance that he can spend twenty-four hours in Fallen and walk out holding a Glass Tower shard."
    ],
    canonNotes: "The proprietor is Chance (CN doppelganger adept 12/rogue 2), a potent priest of the Traveler who wears a new face every evening save its amulet. Independent of the Tyrants—though cordial and willing to lend magical aid—Chance will even arrange deadly wagers like surviving 48 hours with House Tarkanan hunting you (SCoT p. 97)."
  },
  {
    key: "dragoneyes::Velvet's",
    tier: "minor",
    name: "Velvet's",
    subtitle: "Doppelganger illusionist Velvet's mind-tailored fantasy inn",
    districtId: "dragoneyes",
    category: "Taverns & Inns",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Companionship & Dragoneyes",
      pages: "14, 97",
      shortLabel: "SCoT pp. 14, 97",
      ledgerLabel: "Ch. 1, p. 14 & Ch. 2, p. 97",
      label: "SCoT Ch. 1, p. 14 & Ch. 2, p. 97 (Companionship & Dragoneyes)"
    },
    summary: "Listed as Dragoneyes' sole upscale inn, Velvet's specializes in custom-tailored scenarios far beyond ordinary companionship: lonely travelers dine with lifelike facsimiles of distant family, nervous suitors rehearse marriage proposals, and barristers relive famous courtroom triumphs.",
    factionIds: ["the-tyrants"],
    npcIds: ["chance-velvet"],
    atmosphere: "Behind hushed velvet doors—the lone upscale lodging in all of Dragoneyes—suites transform into courtrooms, country hearths, or moonlit balconies to order.",
    services: [
      [
        "Standard Dragoneyes Companionship (District Avg)",
        "8 copper crowns/evening in common halls (SCoT p. 14)"
      ],
      [
        "Velvet's Custom Illusion & Persona Scenario",
        "Premium upscale rates (portrait or consultation preferred, SCoT p. 97)"
      ]
    ],
    hooks: [
      "A homesick diplomat visits Velvet's every week simply to share tea in an exact illusory replica of a lost pre-Mourning garden in Metrol."
    ],
    canonNotes: "Proprietor Velvet (CN female doppelganger illusionist 5) plucks exact appearances, voices, and mannerisms directly from a willing client's mind while employing doppelganger and changeling actors to stage every detail—giving her uncanny insight into upper-ward hearts, although she guards client discretion fiercely (SCoT p. 97)."
  },
  {
    key: "dragoneyes::The Shifting Hall",
    tier: "minor",
    name: "The Shifting Hall",
    subtitle: "Unmarked Street of Eyes intake house for The Tyrants' identity brokers and forgers",
    districtId: "dragoneyes",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2, Ch. 4 & Ch. 5",
      section: "Dragoneyes, Living on the Lam & The Tyrants",
      pages: "97, 131, 155–156",
      shortLabel: "SCoT pp. 97, 131, 155",
      ledgerLabel: "Ch. 2, p. 97; Ch. 4, p. 131 & Ch. 5, pp. 155–156",
      label: "SCoT Ch. 2, p. 97; Ch. 4, p. 131 & Ch. 5, pp. 155–156 (Dragoneyes, Living on the Lam & The Tyrants)"
    },
    summary: "Requiring directions or a DC 25 Knowledge (local) check to locate along Dragoneyes' Street of Eyes, the Shifting Hall is the unmarked client intake parlor of the changeling-and-doppelganger Tyrants—brokering forged Sivis papers, citywide secrets, and complete new identities while Ek ('Tyrant One') rotates safely among hidden dens.",
    factionIds: ["the-tyrants"],
    npcIds: ["ek-tyrant-one", "kilk-councilor"],
    atmosphere: "An utterly plain, signless stone doorway on the Street of Eyes—invisible unless you already know what to knock for.",
    services: [
      ["Forged Travel / ID / Letter of Marque Papers", "5 gp | 10 gp | 25 gp (SCoT p. 15)"],
      ["Purchased Street / Noble Secret", "1 gp × Gather Information DC (SCoT p. 15)"],
      [
        "Complete New Identity + Changeling Supporting Cast",
        "Custom fee + 15 gp/day actor (50 gp/day if hazardous; zero written records kept, SCoT p. 131)"
      ]
    ],
    hooks: [
      "Fugitives hunted by the Watch or Citadel come to the Shifting Hall to shed their old face and history forever."
    ],
    canonNotes: "Wholly hidden from public view: Tyrant leaders like Ek never linger here, using the Shifting Hall strictly to vet clients while steering Lower Tavick's politics through their shared City Councilor persona 'Kilk' (SCoT pp. 97, 109, 131, 155–156)."
  },
  {
    key: "foundation::Bedrock Workers' Flats",
    tier: "minor",
    name: "Bedrock Workers' Flats",
    subtitle: "Plain gray-stone apartment blocks housing Blackbones foundry hands and Terminus teamsters",
    districtId: "foundation",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Tavick's — Foundation",
      pages: "98",
      shortLabel: "SCoT p. 98",
      ledgerLabel: "Ch. 2, p. 98",
      label: "SCoT Ch. 2, p. 98 (Lower Tavick's — Foundation)"
    },
    summary: "Solid, plain, and unremarkable, Foundation's 220 poor and 40 average apartments provide no-frills shelter for the laborers who keep eastern Sharn's rail yards, caravans, and Cogs furnaces moving.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Bare gray pilings anchor unadorned tenements where exhausted shift-workers trudge home from Terminus and the Cogs.",
    services: [["Low-Income Stone Flat", "1–4 gp/mo rent (SCoT pp. 23, 98)"]],
    hooks: [
      "Teamsters in Foundation notice immediately when unscheduled night-trains or unmarked wagons slip past Cogsgate."
    ]
  },
  {
    key: "high-walls::The Walled Cyran Refugee Quarter",
    tier: "minor",
    name: "The Walled Cyran Refugee Quarter",
    subtitle: "Former wartime internment quarter where embittered Cyrans shelter under Guardians' eyes",
    districtId: "high-walls",
    category: "Landmarks & Culture",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2 & Ch. 4",
      section: "High Walls & Guardians of the Gate",
      pages: "98, 118–119, 138",
      shortLabel: "SCoT pp. 98, 118, 138",
      ledgerLabel: "Ch. 2, p. 98; Ch. 3, p. 118 & Ch. 4, p. 138",
      label: "SCoT Ch. 2, p. 98; Ch. 3, p. 118 & Ch. 4, p. 138 (High Walls & Guardians of the Gate)"
    },
    summary: "Sealed off after Crystalfall as a wartime internment camp for foreign nationals, High Walls now houses thousands of displaced Cyran refugees under Guardians of the Gate jurisdiction. Though its gates stand open today and refugee artisans run 80 self-sufficient trades and services, bitter war scars make former Brelish soldiers deeply unwelcome.",
    factionIds: ["guardians-of-the-gate"],
    npcIds: ["cala-narain", "daja-brel-guardians", "jairan-ir-dain-tyrala"],
    atmosphere: "Haggard survivors barter Cyran crafts behind massive spellbound bridge-gates where Guardians of the Gate sentries still keep wary watch.",
    services: [
      [
        "Refugee Crafts, Taverns & Tenement Rooms",
        "80 refugee-run shops & services (10,000 gp ward limit, SCoT p. 98)"
      ],
      [
        "Cyran Mutual Aid (Capt. Cala Narain)",
        "Veteran Cyran community leaders advocating alongside the Cyran Embassy"
      ]
    ],
    hooks: [
      "Wearing old Brelish regimental colors inside High Walls invites angry crowds—yet Cyran veterans like Capt. Cala Narain fiercely protect fellow Mournland survivors."
    ],
    canonNotes: "Bitter over the Day of Mourning and feeling abandoned by the Sovereign Host, a growing number of desperate Cyrans inside High Walls have turned toward nihilistic Cults of the Dragon Below—including mind flayer Chyrassk's new sect down in Khyber's Gate—or fallen under the sway of Radiant Idols (SCoT pp. 98, 102)."
  },
  {
    key: "terminus-station",
    tier: "major",
    name: "Terminus Station",
    subtitle: "House Orien's monumental lightning rail endpoint and continental gateway to Sharn",
    districtId: "terminus",
    category: "Guilds & Houses",
    catKey: "transit",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Communication, Transportation & Terminus",
      pages: "13, 24, 96, 98",
      shortLabel: "SCoT pp. 13, 24, 98",
      ledgerLabel: "Ch. 1, pp. 13, 24 & Ch. 2, pp. 96, 98",
      label: "SCoT Ch. 1, pp. 13, 24 & Ch. 2, pp. 96, 98 (Communication, Transportation & Terminus)"
    },
    summary: "Defining the entire district of Terminus at the foot of Tavick's Landing, Terminus Station is the colossal House Orien enclave where elemental-drawn lightning rail coaches arrive and depart twice daily across Khorvaire. Hundreds of foreign travelers, merchants, and diplomats disembark onto its conductor-stone platforms every day—passing Guardians of the Gate inspection before ascending via skycoach or magical lift into the City of Towers.",
    factionIds: ["house-orien", "house-lyrandar", "house-vadalis", "house-deneith", "house-sivis", "guardians-of-the-gate"],
    npcIds: ["daja-brel-guardians", "iyanna-ir-talan"]
  },
  {
    key: "wroanns-gate::The Gate of Queen Wroann",
    tier: "minor",
    name: "The Gate of Queen Wroann",
    subtitle: "Colossal Old Road caravan arch crowned by a titanic statue of Breland's first queen",
    districtId: "wroanns-gate",
    category: "Landmarks & Culture",
    catKey: "transit",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Lower Tavick's — Wroann's Gate",
      pages: "98–99",
      shortLabel: "SCoT pp. 98–99",
      ledgerLabel: "Ch. 2, pp. 98–99",
      label: "SCoT Ch. 2, pp. 98–99 (Lower Tavick's — Wroann's Gate)"
    },
    summary: "Renamed from the Gate of Galifar at the outbreak of the Last War to honor Breland's freedom-loving first queen, Wroann's Gate funnels Old Road overland traffic into Sharn—backed by the same House Sivis, Deneith, and Vadalis traveler services found at Terminus.",
    factionIds: ["guardians-of-the-gate", "house-sivis", "house-deneith", "house-vadalis"],
    npcIds: ["daja-brel-guardians"],
    atmosphere: "Farm wagons, Wroat riders, and hovering skycoaches stream beneath a towering arch topped by Queen Wroann raising sword and scepter.",
    services: [
      [
        "Vadalis Caravan Stables, Sivis Stone & Deneith Escorts",
        "Mirrors Terminus traveler rates (SCoT pp. 98–99)"
      ],
      ["Skycoach Ascent from the Gate", "1 silver sovereign/mile (SCoT p. 24)"]
    ],
    hooks: [
      "While foreigners arrive mostly by rail at Terminus, Brelish nobles riding in from Wroat and country drovers stream daily beneath Queen Wroann's sword."
    ]
  },
  {
    key: "ships-towers::The Floating Boat-Town",
    tier: "minor",
    name: "The Floating Boat-Town",
    subtitle: "Bobbing labyrinth of lashed rafts, houseboats, and rope bridges at Cliffside's southern tip",
    districtId: "ships-towers",
    category: "Landmarks & Culture",
    catKey: "transit",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Gateway to Xen'drik & Ship's Towers",
      pages: "20, 51",
      shortLabel: "SCoT pp. 20, 51",
      ledgerLabel: "Ch. 1, p. 20 & Ch. 2, p. 51",
      label: "SCoT Ch. 1, p. 20 & Ch. 2, p. 51 (Gateway to Xen'drik & Ship's Towers)"
    },
    summary: "Distinguishing the southern tip of Ship's Towers from Grayflood, an entire floating neighborhood of rafts, barges, and houseboats bobs upon the Dagger River alongside House Lyrandar shipping offices and independent Xen'drik sea captains.",
    factionIds: ["house-lyrandar", "sharn-watch"],
    npcIds: ["solia-d-lyrandar"],
    atmosphere: "Lanterns sway over creaking gangplanks and rope bridges linking hundreds of houseboats and Stormreach-bound hulls on the Dagger River.",
    services: [
      ["Voyage to Stormreach (1,500 mi — Sailing Ship)", "300 galifars (~1 month passage, SCoT p. 20)"],
      [
        "Voyage to Stormreach (Lyrandar Wind / Elemental Galleon)",
        "1,500 gp (11 days) | 3,000 gp (3–4 days, SCoT p. 20)"
      ],
      [
        "Wharf Watch Letter of Marque (1 Year, 1 Region)",
        "500 galifars (required to import Xen'drik relics legally, SCoT p. 129)"
      ]
    ],
    hooks: [
      "Returning Stormreach vessels have their holds searched by the Wharf Watch here unless the captain slips anchor toward Mud Caves before dawn."
    ]
  },
  {
    key: "ships-towers::Shrines of the Seafarers",
    tier: "minor",
    name: "Shrines of the Seafarers",
    subtitle: "Waterfront sanctuaries to Kol Korran, Arawai, Boldrei—and an openly kept temple of the Traveler",
    districtId: "ships-towers",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Cliffside — Ship's Towers",
      pages: "51",
      shortLabel: "SCoT p. 51",
      ledgerLabel: "Ch. 2, p. 51",
      label: "SCoT Ch. 2, p. 51 (Cliffside — Ship's Towers)"
    },
    summary: "Before braving the Thunder Sea or Straits of Shargon, Cliffside crews leave offerings at Ship's Towers' four waterfront temples honoring Kol Korran, Arawai, Boldrei, and—remarkably open on the docks—the Traveler.",
    factionIds: ["sovereign-host"],
    npcIds: [],
    atmosphere: "Salt-stained offerings of carved whalebone and copper crowns pile before four riverfront altars—including one few upper-ward citizens dare name aloud.",
    services: [
      [
        "Voyage & Weather Blessings",
        "Sailors' tithes to Arawai, Kol Korran, Boldrei & the Traveler (SCoT p. 51)"
      ]
    ],
    hooks: [
      "Changeling sailors and Lhazaar privateers treat Ship's Towers' open Temple of the Traveler as a rare waterfront message drop."
    ]
  },
  {
    key: "grayflood::The Northern Docks & Arcane Cranes",
    tier: "minor",
    name: "The Northern Docks & Arcane Cranes",
    subtitle: "Deepwater Dagger River wharves where gigantic magic cranes hoist cargo up to Precarious",
    districtId: "grayflood",
    category: "Markets & Shops",
    catKey: "transit",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Cliffside — Grayflood",
      pages: "50, 64",
      shortLabel: "SCoT pp. 50, 64",
      ledgerLabel: "Ch. 2, pp. 50, 64",
      label: "SCoT Ch. 2, pp. 50, 64 (Cliffside — Grayflood)"
    },
    summary: "Spanning the northern half of Sharn's river port, Grayflood berths deepwater merchantmen whose cargo is hauled skyward to Precarious by colossal Syrania-empowered cranes while shipfitters, sailmakers, and seedy bars line the narrow cliff road.",
    factionIds: ["house-lyrandar", "house-deneith", "boromar-clan"],
    npcIds: [],
    atmosphere: "Towering rune-carved cranes groan along the cliff base, lifting sea-chests hundreds of feet into Lower Dura's clouds while sailors crowd unmarked waterfront bars.",
    services: [
      [
        "Shipfitters, Sailmakers & Waterfront Supplies",
        "240 poor trades/services (10,000 gp Cliffside limit, SCoT p. 50)"
      ],
      [
        "House Deneith Escort Up-Cliff",
        "Recommended for wealthy arrivals ascending through Precarious (SCoT p. 64)"
      ]
    ],
    hooks: [
      "Cliffside Watch guards are notoriously easy to bribe—making Grayflood's night wharves a leaky sieve for wanted fugitives boarding riverboats (SCoT p. 131)."
    ]
  },
  {
    key: "grayflood::Sahuagin Pilot Piers",
    tier: "minor",
    name: "Sahuagin Pilot Piers",
    subtitle: "Brackish wharf-side piers where fierce sahuagin hire out as Straits of Shargon guides",
    districtId: "grayflood",
    category: "Guilds & Houses",
    catKey: "transit",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Gateway to Xen'drik & Cliffside",
      pages: "20, 50",
      shortLabel: "SCoT pp. 20, 50",
      ledgerLabel: "Ch. 1, p. 20 & Ch. 2, p. 50",
      label: "SCoT Ch. 1, p. 20 & Ch. 2, p. 50 (Gateway to Xen'drik & Cliffside)"
    },
    summary: "No ship crosses the reef-and-monster-infested Straits of Shargon toward Stormreach safely without an aquatic truce-guide—drawing sahuagin pilots to Grayflood's piers despite locals blaming them for half of Cliffside's waterfront violence.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Scaled sahuagin navigators linger near the dark water's edge, bargaining in rasping Common with captains bound for Xen'drik.",
    services: [
      [
        "Straits of Shargon Safe-Passage Pilotage",
        "Negotiated per hull with sahuagin guides (essential for Xen'drik voyages, SCoT pp. 20, 50)"
      ]
    ],
    hooks: [
      "A sahuagin pilot at Grayflood wears a corroded ir'Tain signet bracelet salvaged from a wreck in the Straits—igniting fresh rumors of lost Lord Dalian ir'Tain II."
    ]
  },
  {
    key: "sharns-welcome::Bordellos & Pawnshops of the Welcome",
    tier: "minor",
    name: "Bordellos & Pawnshops of the Welcome",
    subtitle: "Cliffside's notorious sailors' red-light strip where lone revelers lose purses—or lives",
    districtId: "sharns-welcome",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Companionship & Sharn's Welcome",
      pages: "14, 50–51",
      shortLabel: "SCoT pp. 14, 50–51",
      ledgerLabel: "Ch. 1, p. 14 & Ch. 2, pp. 50–51",
      label: "SCoT Ch. 1, p. 14 & Ch. 2, pp. 50–51 (Companionship & Sharn's Welcome)"
    },
    summary: "Far rougher and deadlier than Menthis's Firelight, Sharn's Welcome packs 140 brothels, pawnshops, and dives catering to shore-leave crews, where careless patrons are routinely robbed, beaten, or worse.",
    factionIds: ["boromar-clan", "the-tyrants"],
    npcIds: [],
    atmosphere: "Sailors stagger in groups of threes and fives between raucous brothels and pawnshops—knowing anyone walking alone risks waking in an alley or the river.",
    services: [
      [
        "Sharn's Welcome Bordello Rate",
        "3 copper crowns average—cheapest & most dangerous in Sharn (SCoT pp. 14, 51)"
      ],
      ["Waterfront Fences", "15% of stolen item value; disposes of un-marqued relics (SCoT pp. 15, 129)"]
    ],
    hooks: [
      "A Stormreach first mate vanished with his ship's charter chest somewhere along the Welcome's lantern row."
    ]
  },
  {
    key: "sharns-welcome::Dice Parlors & Flophouses",
    tier: "minor",
    name: "Dice Parlors & Flophouses",
    subtitle: "Eighty cheap sailor flophouses and crooked dice dens ignored by apathetic Watch patrols",
    districtId: "sharns-welcome",
    category: "Taverns & Inns",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Cliffside — Sharn's Welcome",
      pages: "50–51",
      shortLabel: "SCoT pp. 50–51",
      ledgerLabel: "Ch. 2, pp. 50–51",
      label: "SCoT Ch. 2, pp. 50–51 (Cliffside — Sharn's Welcome)"
    },
    summary: "Eighty squalid flophouses and crooked casinos fleece shore-leave sailors nightly while undermanned Dura Watch captains find it hard to care.",
    factionIds: ["boromar-clan"],
    npcIds: [],
    atmosphere: "Loaded bones rattle in smoky back rooms while bought-off Watchmen stroll right past street brawls.",
    services: [["Waterfront Flophouse Bunk", "7 cp–2 sp/night (bolt your door & sleep on your boots, SCoT pp. 23, 50)"]],
    hooks: [
      "Press-gang crimps working the Welcome's flophouses slipped sleeping draughts to the wrong mercenary's squire."
    ]
  },
  {
    key: "mud-caves::The Southern Cliff Caves",
    tier: "minor",
    name: "The Southern Cliff Caves",
    subtitle: "Four hundred cliff-face hovels sheltering Sharn's most destitute outcasts of every species",
    districtId: "mud-caves",
    category: "Landmarks & Culture",
    catKey: "landmark",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Cliffside — Mud Caves",
      pages: "50",
      shortLabel: "SCoT p. 50",
      ledgerLabel: "Ch. 2, p. 50",
      label: "SCoT Ch. 2, p. 50 (Cliffside — Mud Caves)"
    },
    summary: "South of the wharves where the Hilt joins the Dagger River, 400 makeshift hovels crowd natural cliff caves—sheltering destitute humans, dwarves, gnomes, halflings, shifters, changelings, goblins, hobgoblins, bugbears, orcs, ogres, and even an occasional troll.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Driftwood lean-tos and smoky cookfires cling to tiny caves where the Hilt meets the Dagger River.",
    services: [["Makeshift Cave Shelter", "Free / squatter barter among Sharn's poorest outcasts (SCoT p. 50)"]],
    hooks: [
      "An outcast troll living peacefully at the southern tip of Mud Caves fished a sealed Cannith cylinder out of the Hilt tide."
    ]
  },
  {
    key: "mud-caves::Smugglers' River Coves",
    tier: "minor",
    name: "Smugglers' River Coves",
    subtitle: "Low-tide cliff caverns bypassing Grayflood's cranes and Wharf Watch customs",
    districtId: "mud-caves",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2 & Ch. 4",
      section: "Mud Caves & Smuggling",
      pages: "50, 129",
      shortLabel: "SCoT pp. 50, 129",
      ledgerLabel: "Ch. 2, p. 50 & Ch. 4, p. 129",
      label: "SCoT Ch. 2, p. 50 & Ch. 4, p. 129 (Mud Caves & Smuggling)"
    },
    summary: "Away from Grayflood's inspected piers, shallow river caves along Mud Caves allow smugglers and unlicensed treasure hunters to land contraband cargo without a 500-galifar Letter of Marque.",
    factionIds: ["boromar-clan", "daask"],
    npcIds: [],
    atmosphere: "Muffled oars scrape dark rock beneath the cliff overhang out of sight of Precarious's tariff cranes.",
    services: [
      [
        "Untaxed Landing & Smuggler Guides",
        "Avoids Wharf Watch inspection (2× contraband value fine if caught, SCoT p. 129)"
      ]
    ],
    hooks: [
      "Both Boromar river skiffs and Daask smugglers covet the deepest low-tide cavern—turning midnight landings into silent knife-fights."
    ]
  },
  {
    key: "dragon-crypts::Warden Tower",
    tier: "minor",
    name: "Warden Tower",
    subtitle: "White obelisk Silver Flame hermitage of Warden Gaia Sotharr overlooking Clifftop",
    districtId: "dragon-crypts",
    category: "Temples & Shrines",
    catKey: "watch",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "City of the Dead — Dragon Crypts",
      pages: "104–105",
      shortLabel: "SCoT pp. 104–105",
      ledgerLabel: "Ch. 2, pp. 104–105",
      label: "SCoT Ch. 2, pp. 104–105 (City of the Dead — Dragon Crypts)"
    },
    summary: "Not to be confused with Middle Menthis's Warden Towers, this white obelisk perched above Clifftop has for centuries housed a lone Silver Flame hermit-cleric titled the Warden, charged with keeping necromancers and undead inside the City of the Dead from troubling Sharn. Current Warden Gaia Sotharr (LG human cleric 7) is young, proud, and fiercely independent.",
    factionIds: ["silver-flame"],
    npcIds: ["gaia-sotharr"],
    atmosphere: "A solitary white stone obelisk stands sentinel on the windswept northern cliff rim where Syrania's flight magic dies.",
    services: [
      [
        "Necropolis Vigil & Undead Warnings",
        "Maintained solo by Warden Gaia Sotharr (flight spells/items fail across the necropolis, SCoT pp. 104–105)"
      ]
    ],
    hooks: [
      "Remember before leaping from Clifftop: the City of the Dead lies outside Syrania's manifest zone, so skycoaches and manifest-zone flight items fail beyond the cliff edge!"
    ],
    canonNotes: "Idealistic Warden Gaia Sotharr is locked in a years-long stalemate with the ancient lich Gath of Halden's Tomb—refusing to call Sovereign Towers for aid out of pride and an unhealthy obsession: as long as Gath endures, her solitary vigil has purpose, and Gath reciprocates by sparing her while she slays his lesser necromancer apprentices (SCoT p. 105)."
  },
  {
    key: "dragon-crypts::Sixty Families' Northern Mausoleums",
    tier: "minor",
    name: "Sixty Families' Northern Mausoleums",
    subtitle: "Seventy-eight windswept marble crypts and ancestor shrines overlooking Dura and Northedge",
    districtId: "dragon-crypts",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Shae Lias & Dragon Crypts",
      pages: "79, 104",
      shortLabel: "SCoT pp. 79, 104",
      ledgerLabel: "Ch. 2, pp. 79, 104",
      label: "SCoT Ch. 2, pp. 79, 104 (Shae Lias & Dragon Crypts)"
    },
    summary: "While most modern Sharn citizens are cremated, wealthy dynasties still entomb their dead across Dragon Crypts' 78 mausoleums, ossuaries, and Temples of Kol Korran and the Silver Flame—tended by solitary caretakers and ancestor-priests.",
    factionIds: ["sixty-families"],
    npcIds: ["gaia-sotharr"],
    atmosphere: "Marble mausoleums crafted by Shae Lias's House of Repose stand hundreds of yards apart across silent, craggy bluffs.",
    services: [["Ancestral Crypt Caretaking", "Outside Syrania's manifest zone; 10,000 gp ward limit (SCoT p. 104)"]],
    hooks: [
      "A Sixty Families matriarch hires discreet guards after fresh grave-dirt appeared beside her grandfather's House of Repose vault."
    ]
  },
  {
    key: "haldens-tomb::Tomb of Gareth Halden",
    tier: "minor",
    name: "Tomb of Gareth Halden",
    subtitle: "Ancient War of the Mark hero's mausoleum overlooking eastern Tavick's Landing",
    districtId: "haldens-tomb",
    category: "Landmarks & Culture",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Deathsgate & Halden's Tomb",
      pages: "92, 105",
      shortLabel: "SCoT pp. 92, 105",
      ledgerLabel: "Ch. 2, pp. 92, 105",
      label: "SCoT Ch. 2, pp. 92, 105 (Deathsgate & Halden's Tomb)"
    },
    summary: "Giving its name to the eastern necropolis overlooking Tavick's Landing, the ancient mausoleum of War of the Mark hero Gareth Halden predates nearly every tower in modern Sharn—long since picked clean of treasure, yet revered as a solemn monument to Sharn's earliest human defenders.",
    factionIds: ["sovereign-host"],
    npcIds: [],
    atmosphere: "Weathered pre-Galifar stone reliefs stand stripped of gold yet unbroken on the silent crags across Deathsgate's bridge.",
    services: [
      [
        "Historical Monument &Dol Arrah Funerary Rites",
        "Linked by massive bridge to Deathsgate's chapels (SCoT pp. 92, 105)"
      ]
    ],
    hooks: [
      "Tomb robbers emptied Halden's outer sarcophagus centuries ago—yet a Morgrave historian believes a false floor still conceals Halden's War of the Mark journal."
    ]
  },
  {
    key: "haldens-tomb::The Mausoleum of Gath",
    tier: "minor",
    name: "The Mausoleum of Gath",
    subtitle: "Ancient Keeper temple built by the CR 16 lich Gath—where parleyers find him waiting",
    districtId: "haldens-tomb",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "City of the Dead — Halden's Tomb",
      pages: "104–105",
      shortLabel: "SCoT pp. 104–105",
      ledgerLabel: "Ch. 2, pp. 104–105",
      label: "SCoT Ch. 2, pp. 104–105 (City of the Dead — Halden's Tomb)"
    },
    summary: "No tomb at all, this ancient sanctuary dedicated to the Keeper was raised centuries ago by the powerful human lich cleric Gath (NE lich cleric 14, CR 16). Though Gath roams hidden crypts across the necropolis mentoring would-be necromancers, those who come genuinely to talk rather than fight invariably find him waiting here.",
    factionIds: [],
    npcIds: ["gath-lich", "gaia-sotharr"],
    atmosphere: "Pinpoints of blood-red light gleam inside a spiked skull-helm within a mausoleum that has never held a mortal corpse.",
    services: [
      [
        "Parley with the Lich of Halden's Tomb",
        "Hostile to fighters; +2 attitude if worshipping the Keeper (SCoT pp. 104–105)"
      ]
    ],
    hooks: [
      "Only Gath remembers the exact funerary wards laid over a pre-Galifar crypt—if the party dares bargain with a 14th-level lich without drawing steel."
    ],
    canonNotes: "Hidden site: Gath (CR 16 lich cleric 14 with death touch, paralyzing touch DC 20, and destruction) mentors secret Keeper cults across Sharn while maintaining a perverse mutual obsession with Silver Flame Warden Gaia Sotharr across the cliffs (SCoT pp. 104–105)."
  },
  {
    key: "cannith-forgehold",
    tier: "major",
    name: "The Cannith Forgehold",
    subtitle: "Subterranean volcanic foundry-fortress of House Cannith South guarded by the Darkwood Watch",
    districtId: "ashblack",
    category: "Magic & Arcane",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 2, Ch. 3 & Ch. 6",
      section: "Ashblack, House Cannith & Cannith Wand Adept",
      pages: "99–100, 112–114, 162–163",
      shortLabel: "SCoT pp. 99–100, 113",
      ledgerLabel: "Ch. 2, pp. 99–100 & Ch. 3, pp. 112–114",
      label: "SCoT Ch. 2, pp. 99–100 & Ch. 3, pp. 112–114 (Ashblack, House Cannith & Cannith Wand Adept)"
    },
    summary: "While Dragon Towers hosts House Cannith's polite diplomacy, the subterranean Cannith Forgehold in Ashblack is the true industrial and arcane heart of Cannith South. Harnessing supernaturally hot magma channels opened beneath Sharn during the War of the Mark, this trap-warded underground citadel houses vast adamantine smelters, alchemical vats, and prototype workshops where Baron Merrix d'Cannith spends most of his waking hours.",
    factionIds: ["house-cannith"],
    npcIds: ["merrix-d-cannith", "menya-d-cannith", "tarya-d-cannith", "nolan-toranak"]
  },
  {
    key: "ashblack::Keldoran Forge",
    tier: "minor",
    name: "Keldoran Forge",
    subtitle: "Master dwarf smith Antos Keldoran's volcanic-heat armory in Ashblack",
    districtId: "ashblack",
    category: "Markets & Shops",
    catKey: "market",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Cogs — Ashblack",
      pages: "100",
      shortLabel: "SCoT p. 100",
      ledgerLabel: "Ch. 2, p. 100",
      label: "SCoT Ch. 2, p. 100 (Upper Cogs — Ashblack)"
    },
    summary: "Amid Ashblack's mammoth ore-smelters, master dwarf smith Antos Keldoran operates a respected independent smithy turning out superior metal weapons and armor—and extending a 10% discount to customers who earn his genuine affection.",
    factionIds: [],
    npcIds: ["antos-keldoran"],
    atmosphere: "Ash-coated walls tremble with foundry thunder as dwarf master Antos Keldoran hammers glowing steel over Khyber-fed coals.",
    services: [
      ["Masterwork Metal Weapons & Armor", "Standard prices (10,000 gp Cogs limit, SCoT pp. 99–100)"],
      [
        "Antos's Affection Discount (Diplomacy DC 25; dwarves +5)",
        "10% off all masterwork metal arms & armor (SCoT p. 100)"
      ]
    ],
    hooks: [
      "Win crusty Antos Keldoran's friendship and you have one of the finest adamantine-capable smiths in the Upper Cogs on your side."
    ]
  },
  {
    key: "blackbones::The Lava Pit",
    tier: "minor",
    name: "The Lava Pit",
    subtitle: "Up-and-coming Cogs destination restaurant overlooking a molten magma forge",
    districtId: "blackbones",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Dining & Blackbones",
      pages: "15, 100",
      shortLabel: "SCoT pp. 15, 100",
      ledgerLabel: "Ch. 1, p. 15 & Ch. 2, p. 100",
      label: "SCoT Ch. 1, p. 15 & Ch. 2, p. 100 (Dining & Blackbones)"
    },
    summary: "What began as a humble Cogs hole-in-the-wall with an unforgettable view has blossomed into the most upscale establishment anywhere beneath Sharn: perched right above a roaring lava-powered forge in Tavick's Cogs, The Lava Pit draws daring upper-ward diners down-shaft for its famous spicy Shadow Marches barbecued meats.",
    factionIds: [],
    npcIds: [],
    atmosphere: "Lurid crimson glow from a gigantic molten-rock forge washes over upscale tables feasting on smoky Shadow Marches barbecue.",
    services: [
      [
        "Spicy Shadow Marches Lava-Pit Barbecue",
        "Good-to-upscale dining (~35 cp–4 sp, finest table in the Cogs, SCoT p. 15)"
      ]
    ],
    hooks: [
      "Upper-ward thrill-seekers hire bodyguards just to escort them down Cogsgate's sulfurous shafts for dinner at The Lava Pit and back."
    ]
  },
  {
    key: "blackbones::Pool of Onatar's Tears",
    tier: "minor",
    name: "Pool of Onatar's Tears",
    subtitle: "Miraculous cool spring ringed by blazing lava—tended by warforged priest Smith",
    districtId: "blackbones",
    category: "Temples & Shrines",
    catKey: "temple",
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Pilgrimage Destinations & Blackbones",
      pages: "22, 100",
      shortLabel: "SCoT pp. 22, 100",
      ledgerLabel: "Ch. 1, p. 22 & Ch. 2, p. 100",
      label: "SCoT Ch. 1, p. 22 & Ch. 2, p. 100 (Pilgrimage Destinations & Blackbones)"
    },
    summary: "Discovered when engineers first delved Blackbones, this inexplicable spring of cool, self-replenishing water surrounded by molten lava is revered across Khorvaire as a sacred miracle of Onatar. Caretaker Smith—one of Khorvaire's rare warforged priests—preaches peaceful coexistence between warforged and flesh-born artisans while rejecting the Lord of Blades.",
    factionIds: ["sovereign-host", "house-cannith"],
    npcIds: ["smith-blackbones"],
    atmosphere: "Crystal-clear, cool water shimmers unboiled at the heart of a roaring lava pool while warforged adept Smith blesses kneeling metalworkers.",
    services: [
      ["Pilgrim Hand-Dipping Blessing", "Open to smiths & crafters honoring Sovereign Onatar (SCoT p. 100)"],
      ["Tempering Metal in Pool Water (Rarely Granted)", "+2 bonus on associated Craft check (SCoT p. 100)"],
      [
        "Artifice Domain Locus (Within 10 Feet)",
        "+2 effective caster level on all Artifice domain spells (SCoT p. 100)"
      ]
    ],
    hooks: [
      "Agents of the Lord of Blades despise Smith's peaceful ministry at Onatar's Tears, while Cogs Councilor Nolan Toranak fumes that a warforged tends Khorvaire's holiest forge-shrine."
    ],
    standalone: true
  },
  {
    key: "blackbones::The Red Hammer",
    tier: "minor",
    name: "The Red Hammer",
    subtitle: "Blackbones' warforged fellowship inn and repair workshop owned by Blue and Crucible",
    districtId: "blackbones",
    category: "Taverns & Inns",
    catKey: "tavern",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Upper Cogs — Blackbones",
      pages: "99–100",
      shortLabel: "SCoT pp. 99–100",
      ledgerLabel: "Ch. 2, pp. 99–100",
      label: "SCoT Ch. 2, pp. 99–100 (Upper Cogs — Blackbones)"
    },
    summary: "Though warforged need neither sleep nor ale, they hunger for fellowship—making The Red Hammer, co-owned by warforged fighter Blue and warforged artificer Crucible, the social sanctuary of Blackbones' construct community as well as a skilled repair and cosmetic-refinishing hall.",
    factionIds: ["house-cannith"],
    npcIds: ["smith-blackbones", "merrix-d-cannith"],
    atmosphere: "Emancipated warforged foundry hands gather without food or drink simply to swap Last War stories, forge friendships, and mend scarred plating.",
    services: [
      [
        "Warforged Structural Repair & Cosmetic Work",
        "Priced equivalent to House Jorasco healing clinics (SCoT p. 100)"
      ],
      [
        "Warforged Camaraderie Bonus",
        "+1 Gather Information & Knowledge (local) for warforged inside (SCoT p. 100)"
      ]
    ],
    hooks: [
      "Indentured Cogs warforged whisper at The Red Hammer of comrades vanishing down sealed tunnels between shifts."
    ],
    canonNotes: "Officially, Blue bought The Red Hammer with a wartime gold cache; in truth, Baron Merrix d'Cannith secretly funded the inn to foster warforged social development, and co-owner Crucible (N female-personality warforged artificer 5) is one of Merrix's own experimental warforged secretly birthed in Sharn's Ashblack creation forge (SCoT pp. 99–100).",
    standalone: true
  },
  {
    key: "shamukaar",
    tier: "major",
    name: "Shamukaar",
    subtitle: "Strictly neutral Droaamite tavern, butcher-house, and truce sanctuary of Khyber's Gate",
    districtId: "khybers-gate",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2 & Ch. 5",
      section: "Khyber's Gate & Daask",
      pages: "101, 152–153",
      shortLabel: "SCoT pp. 101, 152",
      ledgerLabel: "Ch. 2, p. 101 & Ch. 5, pp. 152–153",
      label: "SCoT Ch. 2, p. 101 & Ch. 5, pp. 152–153 (Khyber's Gate & Daask)"
    },
    summary: "Carved into the wide smoky caverns of Khyber's Gate between Ashblack and Blackbones, Shamukaar is simultaneously a subterranean slaughterhouse, butcher shop, restaurant, and the largest, most successful tavern in Sharn's undercity. Catering to ogres, gnolls, harpies, minotaurs, medusas, and goblins from Droaam, it stands as the one inviolable neutral ground in lawless Khyber's Gate—and the safest place in Sharn to parley with Daask.",
    factionIds: ["daask"],
    npcIds: ["cavallah", "daask-lieutenants", "cask-alchemist"]
  },
  {
    key: "khybers-gate::The Wounded Dragon",
    tier: "minor",
    name: "The Wounded Dragon",
    subtitle: "Seal-locked tunnel alchemy shop of changeling artificer Cask behind Shamukaar",
    districtId: "khybers-gate",
    category: "Underworld",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 2 & Ch. 6",
      section: "Khyber's Gate & Drugs (Dragon's Blood)",
      pages: "101–102, 158, 161",
      shortLabel: "SCoT pp. 101–102, 161",
      ledgerLabel: "Ch. 2, pp. 101–102 & Ch. 6, pp. 158, 161",
      label: "SCoT Ch. 2, pp. 101–102 & Ch. 6, pp. 158, 161 (Khyber's Gate & Drugs (Dragon's Blood))"
    },
    summary: "Abode and workshop of Daask-allied changeling artificer Cask (NE changeling artificer 5), who brews noxious smokesticks, alchemical weapons, and the vital activating salve that restores inert smuggled dragon's blood blocks into potent elixir.",
    factionIds: ["daask"],
    npcIds: ["cask-alchemist", "cavallah"],
    atmosphere: "Down a narrow side-passage behind Shamukaar, a windowless door warded with seal of the magi bears a painted dragon dripping blood from one foreleg.",
    services: [
      ["Noxious Smokesticks & Alchemical Weapons", "80 gp smokestick (Fort DC 15 vs. nausea, SCoT pp. 101, 158)"],
      [
        "Dragon's Blood Elixir (Contraband)",
        "240–1,200 gp depending on potency (activated by Cask's salve, SCoT pp. 102, 161)"
      ]
    ],
    hooks: [
      "House Cannith's Tarya d'Cannith and Boromar saboteurs alike would pay a king's ransom to learn how Cask's activating salve works."
    ],
    canonNotes: "Even Cask cannot synthesize raw dragon's blood from scratch—Droaam smugglers bring it in as unrecognizable inert solid bricks, and only Cask's proprietary salve makes it active for Daask distribution (SCoT p. 102)."
  },
  {
    key: "khybers-gate::The Temple of the Six",
    tier: "minor",
    name: "The Temple of the Six",
    subtitle: "Daask stronghold of Droaamite ogre mage Cavallah, guarded by basilisks and displacer beasts",
    districtId: "khybers-gate",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2 & Ch. 5",
      section: "Khyber's Gate & Daask",
      pages: "102, 152–153",
      shortLabel: "SCoT pp. 102, 152–153",
      ledgerLabel: "Ch. 2, p. 102 & Ch. 5, pp. 152–153",
      label: "SCoT Ch. 2, p. 102 & Ch. 5, pp. 152–153 (Khyber's Gate & Daask)"
    },
    summary: "Purged in 484 YK by Silver Flame crusader Flamekeeper Jalus Baine yet never wholly demolished, this vast subterranean shrine ruin now serves as the fortified Sharn headquarters of Daask commander Cavallah—protected by gricks, displacer beasts, and basilisks.",
    factionIds: ["daask"],
    npcIds: ["cavallah", "daask-lieutenants"],
    atmosphere: "Shattered 484 YK crusade stonework bristles with Droaamite monster sentries guarding Daask's subterranean war-chest.",
    services: [
      [
        "Daask High Command",
        "Closed fortress; outsiders seeking parley are directed to neutral Shamukaar instead (SCoT pp. 101–102)"
      ]
    ],
    hooks: [
      "Every copper of tribute Daask has seized across Lower Dura sits inside the Temple of the Six's monster-guarded vaults."
    ],
    canonNotes: "Reclusive Daask chief Cavallah is secretly a lawful evil female ogre mage (rogue 3) answering directly to the Daughters of Sora Kell in Droaam. She has restored the temple's altars to the Mockery and the Shadow while commanding medusa second-in-command Harash, harpy Bloodwing, minotaur Torarg Blackhorn, and gnoll pack-leader Keshta (SCoT pp. 102, 126, 152–153)."
  },
  {
    key: "khybers-gate::The Citadel of the Closed Circle",
    tier: "minor",
    name: "The Citadel of the Closed Circle",
    subtitle: "Unsealed 641 YK wizard-war fortress reclaimed by Khyber mind flayer Chyrassk",
    districtId: "khybers-gate",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2 & Ch. 5",
      section: "Khyber's Gate & Wizards Circles",
      pages: "102, 146, 176",
      shortLabel: "SCoT pp. 102, 146",
      ledgerLabel: "Ch. 2, p. 102 & Ch. 5, p. 146",
      label: "SCoT Ch. 2, p. 102 & Ch. 5, p. 146 (Khyber's Gate & Wizards Circles)"
    },
    summary: "Entombed in 641 YK when the Silver Flame, Esoteric Order, and Starlight wizards crushed Sharn's daelkyr-studying third wizard circle, this subterranean fortress has had its ancient seals broken from below by mind flayer cleric Chyrassk, 3 dolgaunts, 20 dolgrims, an umber hulk, and desperate Cyran recruits.",
    factionIds: ["dragon-below"],
    npcIds: ["chyrassk"],
    atmosphere: "Shattered arcane seals yawn open onto aberrant geometry where dolgrims and Cyran cultists kneel before an illithid priest.",
    services: [
      [
        "Aberrant Dungeon Stronghold",
        "10+ room dungeon packed with disturbing Closed Circle relics (SCoT p. 102)"
      ]
    ],
    hooks: ["Gatekeeper druids in Skysedge Park sense ancient seals failing deep beneath Khyber's Gate."],
    canonNotes: "Hidden threat: Mind flayer cleric Chyrassk (NE illithid cleric 3) has unearthed potent daelkyr-tainted relics inside the Closed Circle's vaults while recruiting embittered Cyran refugees from High Walls into his Cult of the Dragon Below (SCoT pp. 98, 102)."
  },
  {
    key: "khybers-gate::The Workshop of Tyrial Dashar",
    tier: "minor",
    name: "The Workshop of Tyrial Dashar",
    subtitle: "Slain conjurer's subterranean dungeon keep now held by Lords of Dust rakshasas Zathara and Nethatar",
    districtId: "khybers-gate",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2 & Ch. 7",
      section: "Khyber's Gate & Schemers in the Shadows",
      pages: "46, 101–102, 176",
      shortLabel: "SCoT pp. 102, 176",
      ledgerLabel: "Ch. 2, pp. 46, 102 & Ch. 7, p. 176",
      label: "SCoT Ch. 2, pp. 46, 102 & Ch. 7, p. 176 (Khyber's Gate & Schemers in the Shadows)"
    },
    summary: "Built ages ago by a mighty conjurer who was slain when a bound rakshasa slipped his wards, this hidden Khyber's Gate dungeon keep serves as the Sharn stronghold of the Lords of Dust operatives Zathara and zakya-rakshasa warrior Nethatar.",
    factionIds: ["lords-of-dust"],
    npcIds: ["zathara-nethatar"],
    atmosphere: "Broken summoning circles inside an ancient wizard's vault mask the opulent silk lair of two immortal fiends.",
    services: [
      [
        "Lords of Dust Hidden Sanctum",
        "Manipulates Archierophant Ythana Morr & Aundair's envoys from the shadows"
      ]
    ],
    hooks: [
      "Flamewind's cryptic prophecies at Morgrave University point toward an ancient conjurer's keep buried off Khyber's Gate."
    ],
    canonNotes: "Hidden lair: From Tyrial Dashar's keep, Zathara actively corrupts Silver Flame Archierophant Ythana Morr and pulls strings inside the Aundairian Embassy while watching for Draconic Prophecy signs—including disguised eladrin playwright Luca Syara (SCoT pp. 46, 76, 102, 116, 176)."
  },
  {
    key: "the-sewers::The Quiet Folk Territory (Beneath Tavick's)",
    tier: "minor",
    name: "The Quiet Folk Territory (Beneath Tavick's)",
    subtitle: "Stealthy, nonviolent goblin midden-scavengers and Sharn's best guides into The Depths",
    districtId: "the-sewers",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Down Below — The Sewers",
      pages: "102",
      shortLabel: "SCoT p. 102",
      ledgerLabel: "Ch. 2, p. 102",
      label: "SCoT Ch. 2, p. 102 (Down Below — The Sewers)"
    },
    summary: "Most peaceful of the sewer cellar-dweller clans, the Quiet Folk goblins beneath Tavick's Landing rely on stealth rather than bloodshed, peddling salvaged trinkets at Lower-City 'rat's markets' and hiring out as unmatched guides through the sewers into sealed UnderSharn.",
    factionIds: [],
    npcIds: ["sewer-chiefs"],
    atmosphere: "In unlit tunnels beneath Tavick's Landing, nimble goblins sort lost surface brass for twilight 'rat's markets' near Watch-guarded stone-of-purity sluices.",
    services: [
      [
        "Sewer & UnderSharn Guide Hire",
        "Best subterranean pathfinders in Sharn (Hide/Search/Spot specialists, SCoT p. 102)"
      ],
      ["Lower-City 'Rat's Markets'", "Impromptu salvage stalls trading lost coins & midden curios"]
    ],
    hooks: [
      "A noblewoman accidentally dropped a priceless signet ring down an Upper Tavick's refuse chute—only the Quiet Folk know which midden chamber caught it."
    ]
  },
  {
    key: "the-sewers::The Red Jackals (Beneath Menthis)",
    tier: "minor",
    name: "The Red Jackals (Beneath Menthis)",
    subtitle: "Predatory shifter and half-orc sewer warband led by barbarian warlord Hassht",
    districtId: "the-sewers",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Down Below — The Sewers",
      pages: "102",
      shortLabel: "SCoT p. 102",
      ledgerLabel: "Ch. 2, p. 102",
      label: "SCoT Ch. 2, p. 102 (Down Below — The Sewers)"
    },
    summary: "Based beneath Menthis Plateau under fierce female shifter barbarian Hassht (CE shifter barbarian 6), the violent Red Jackals spend more time raiding rival sewer clans across the entire tunnel network than sifting their own middens.",
    factionIds: [],
    npcIds: ["sewer-chiefs"],
    atmosphere: "Feral howls echo down unlit drainage vaults as shifter raiders stalk rival scavenging clans.",
    services: [
      [
        "Hostile Sewer Territory",
        "Unlit raiding tunnels; Watch patrols only guard stones-of-purity waterworks (SCoT p. 102)"
      ]
    ],
    hooks: [
      "Cog Guards protecting a municipal water-purification chamber offer a bounty after Red Jackal raiders ambushed a magewright maintenance crew."
    ]
  },
  {
    key: "the-sewers::The Grave Diggers (Beneath Central Plateau)",
    tier: "minor",
    name: "The Grave Diggers (Beneath Central Plateau)",
    subtitle: "Dour, acid-scarred dwarf clan fiercely defending Sharn's richest midden chambers",
    districtId: "the-sewers",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Down Below — The Sewers",
      pages: "102–103",
      shortLabel: "SCoT pp. 102–103",
      ledgerLabel: "Ch. 2, pp. 102–103",
      label: "SCoT Ch. 2, pp. 102–103 (Down Below — The Sewers)"
    },
    summary: "Though small in number, the dour dwarves of the Grave Diggers hold the richest midden chambers in Sharn—directly beneath Central Plateau's banks and estates—under cunning, acid-burned commander Kandon.",
    factionIds: [],
    npcIds: ["sewer-chiefs"],
    atmosphere: "Taciturn dwarves led by ochre-jelly-scarred tactician Kandon guard the lucrative chutes below Upper Central's mansions.",
    services: [
      [
        "Central Midden Salvage & Passage Parley",
        "Hard-bargaining, taciturn dwarf cellar-dwellers (SCoT pp. 102–103)"
      ]
    ],
    hooks: [
      "Anything flushed or tossed down a chute in Highest Towers or Korranath lands in Kandon's territory—and the Grave Diggers never give treasure back cheaply."
    ]
  },
  {
    key: "the-sewers::The Rats",
    tier: "minor",
    name: "The Rats",
    subtitle: "Ferocious feral halfling and gnome ranger-ambushers led by Sasca and dire rat Molarc",
    districtId: "the-sewers",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Down Below — The Sewers",
      pages: "103",
      shortLabel: "SCoT p. 103",
      ledgerLabel: "Ch. 2, p. 103",
      label: "SCoT Ch. 2, p. 103 (Down Below — The Sewers)"
    },
    summary: "A small but vicious clan of feral halfling and gnome 1st-level rangers led by Sasca (CE halfling ranger 4) and her dire rat companion Molarc, preferring hit-and-run ambushes and theft over open battle.",
    factionIds: [],
    npcIds: ["sewer-chiefs"],
    atmosphere: "Chittering in the pitch dark heralds small, silent rangers striking from narrow pipe-ledges.",
    services: [
      [
        "Unlit Pipe-Labyrinth Hazard",
        "Darkvision essential; ambushes travelers carrying unguarded loot (SCoT p. 103)"
      ]
    ],
    hooks: [
      "Sasca's clan snatched a waterproof Zil dispatch case from a slain courier in the sewers and retreated into Small-sized drainage pipes."
    ]
  },
  {
    key: "the-depths::Sealed Ruins of Ja'Shaarat & Old Sharn",
    tier: "minor",
    name: "Sealed Ruins of Ja'Shaarat & Old Sharn",
    subtitle: "Iron-and-magic-bound subterranean ruins of Dhakaani Ja'Shaarat, Duur'shaarat, and pre-Mark Sharn",
    districtId: "the-depths",
    category: "Magic & Arcane",
    catKey: "magic",
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 4",
      section: "History of the City, The Depths & Treasure Hunting",
      pages: "28–30, 103, 129",
      shortLabel: "SCoT pp. 28–30, 103",
      ledgerLabel: "Ch. 1, pp. 28–30; Ch. 2, p. 103 & Ch. 4, p. 129",
      label: "SCoT Ch. 1, pp. 28–30; Ch. 2, p. 103 & Ch. 4, p. 129 (History of the City, The Depths & Treasure Hunting)"
    },
    summary: "Between the Sewers and the Cogs slumber the buried strata of ten millennia—Dhakaani Ja'Shaarat, Daelkyr-war Duur'shaarat, Malleon's Shaarat, and Old Sharn shattered in the War of the Mark. Sealed with iron and magic by King Galifar I and off-limits without a Crown Letter of Marque, its forgotten Dragonmarked enclaves still draw bold delvers.",
    factionIds: ["house-cannith", "morgrave-university"],
    npcIds: ["teln-druid"],
    atmosphere: "Colossal iron-bound portals stamped with King Galifar I's arcane seals bar the way into silent pre-human halls.",
    services: [
      [
        "Legal Relic Recovery Requirement",
        "Requires 500-gp Breland Letter of Marque or House/Morgrave charter (SCoT pp. 103, 129)"
      ],
      ["Lost Pre-War House Enclaves", "Dragonmarked lords pay richly for pre-War-of-the-Mark family heirlooms"]
    ],
    hooks: [
      "A Dragonmarked patriarch offers quiet patronage to breach a newly discovered seal leading into an enclave lost during Lord Tarkanan's cataclysm 1,500 years ago."
    ],
    canonNotes: "King Galifar I sealed the Depths to contain the lingering curse of Lady Halas Tarkanan ('the Lady of the Plague'); today Children of Winter druids Cainan and Dusk search the sealed ruins for plague-remnants while cultists and forgewraiths prowl the dark (SCoT pp. 29–30, 103, 176)."
  },
  {
    key: "the-depths::Sanctum of Calderus",
    tier: "minor",
    name: "Sanctum of Calderus",
    subtitle: "Deep UnderSharn crypt of ancient psionic vampire Calderus and her citywide spy web",
    districtId: "the-depths",
    category: "Underworld",
    catKey: "underworld",
    scotRef: {
      chapter: "Ch. 2: Life in Sharn",
      section: "Down Below — The Depths",
      pages: "103",
      shortLabel: "SCoT p. 103",
      ledgerLabel: "Ch. 2, p. 103",
      label: "SCoT Ch. 2, p. 103 (Down Below — The Depths)"
    },
    summary: "Hidden deep within the sealed ruins of UnderSharn lies the ancient crypt of psionic vampire lord Calderus, who rarely steps into the upper spires yet commands the Servants of Calderus—an eerie network of lesser vampires and mentally dominated surface pawns.",
    factionIds: [],
    npcIds: ["calderus"],
    atmosphere: "In the forgotten stone heart of UnderSharn, an ancient mind-dominating vampire listens through a hundred surface eyes.",
    services: [
      [
        "Servants of Calderus Intelligence Web",
        "Ancient hoard of Sharn secrets & dominated surface Thralls (SCoT p. 103)"
      ]
    ],
    hooks: [
      "Three seemingly unconnected citizens across Sharn began delivering identical ciphered drops down a sealed Depths grate in their sleep."
    ],
    canonNotes: "Hidden mastermind lair: Ancient psionic vampire Calderus rules her Servants from deep UnderSharn, hoarding centuries of city secrets and manipulating surface politics without either theWatch or rival undead suspecting her hand (SCoT p. 103)."
  }
];

export const LOCATION_BY_KEY: Record<string, LocationSummary> = Object.fromEntries(
  LOCATIONS.map((l) => [l.key, l]),
);

export const LOCATIONS_BY_DISTRICT: Record<string, LocationSummary[]> = LOCATIONS.reduce(
  (acc, l) => {
    (acc[l.districtId] ||= []).push(l);
    return acc;
  },
  {} as Record<string, LocationSummary[]>,
);

export const MAJOR_LOCATION_KEYS: string[] = LOCATIONS.filter((l) => l.tier === 'major').map((l) => l.key);

/** Legacy / SCoT venue spellings (`districtId::Venue Name`) mapped to canonical location keys. */
export const VENUE_ALIASES: Record<string, string> = {
  "brilliant::Tain Manor & The Monthly Tain Gala": "tain-manor",
  "brilliant::Tain Manor": "tain-manor",
  "highest-towers::Council Hall (Sun Tower)": "council-hall-sun-tower",
  "highest-towers::City Archive (Vasha Tower)": "city-archive-vasha-tower",
  "highest-towers::Airship Docking Tower (Lyrandar Tower)": "lyrandar-airship-tower",
  "dragon-towers::Cannith Enclave (Cannith Tower)": "cannith-tower",
  "dragon-towers::Cannith Tower & Enclave": "cannith-tower",
  "korranath::The Korranath": "the-korranath",
  "korranath::Kundarak Bank of Sharn & The Vaults": "kundarak-bank-and-vaults",
  "platinum-heights::Aurora Gallery": "aurora-gallery",
  "ambassador-towers::The Citadel (Andith Tower)": "kings-citadel",
  "ambassador-towers::Eleven Foreign Embassies & Consulates": "ambassador-towers-embassies",
  "ambassador-towers::Foreign Embassies & Consulates": "ambassador-towers-embassies",
  "dragon-towers::Lyrandar Enclave & Eight More House Enclaves": "twelve-dragonmarked-enclaves",
  "dragon-towers::Dragon Towers House Enclaves": "twelve-dragonmarked-enclaves",
  "sovereign-towers::Pavilion of the Host": "pavilion-of-the-host",
  "sovereign-towers::Cathedral of the Cleansing Flame": "cathedral-of-the-cleansing-flame",
  "sword-point::Sword Point Garrison": "sword-point-garrison",
  "clifftop::Clifftop Adventurers' Guild": "clifftop-adventurers-guild",
  "clifftop::The Esoteric Order of Aureon & Mystic Market": "esoteric-order-of-aureon",
  "clifftop::Tower of the Esoteric Order of Aureon & Mystic Market": "esoteric-order-of-aureon",
  "daggerwatch::Daggerwatch Garrison": "daggerwatch-garrison",
  "daggerwatch::Daggerwatch & Talain Garrisons": "daggerwatch-garrison",
  "hopes-peak::The Citadel of the Sun": "citadel-of-the-sun",
  "the-bazaar::The Bazaar of Middle Dura": "the-bazaar-market",
  "hareths-folly::The Hollow Tower": "hollow-tower-arena",
  "underlook::Ghallanda Hall": "ghallanda-hall",
  "university-district::Lareth Hall & Flamewind's Steeple": "morgrave-university",
  "university-district::Morgrave University": "morgrave-university",
  "university-district::Dezina Museum of Antiquities": "dezina-museum",
  "university-district::Morgrave Library, Commons, Bridge & Great Hall of Aureon": "great-hall-of-aureon",
  "university-district::Great Hall of Aureon & Morgrave Library": "great-hall-of-aureon",
  "university-district::The Four Cultural Venues & Golden Horn": "sharn-opera-and-kavarrah",
  "university-district::Sharn Opera House & Kavarrah Concert Hall": "sharn-opera-and-kavarrah",
  "warden-towers::Warden Towers Watch Garrison": "warden-towers-garrison",
  "warden-towers::Warden Towers Garrison & Blackened Book HQ": "warden-towers-garrison",
  "oak-towers::Stormwind Keep": "stormwind-keep",
  "shae-lias::The Gates of Passage & The House of Repose": "gates-of-passage",
  "shae-lias::The Gates of Passage & House of Repose": "gates-of-passage",
  "copper-arch::House Deneith Enclave & Blademark Garrison": "deneith-blademark-garrison",
  "twelve-pillars::Twelve Pillars Courthouse": "twelve-pillars-courthouse",
  "cornerstone::The Cornerstone (Grand Arena)": "cornerstone-arena",
  "deathsgate::Deathsgate Adventurers' Guild & Redblade's": "deathsgate-adventurers-guild",
  "black-arch::Black Arch Fortress": "black-arch-garrison",
  "terminus::Terminus Station & Dragonmarked Outposts": "terminus-station",
  "terminus::Terminus Station": "terminus-station",
  "ashblack::The Cannith Forgehold": "cannith-forgehold",
  "khybers-gate::Shamukaar": "shamukaar"
};

export const MAP_ICONS: MapIcon[] = [
  { districtId: "azure", type: "tavern", label: "Azure Gateway Restaurant", dx: -14, dy: -12 },
  { districtId: "brilliant", type: "transit", label: "Tain Manor & Cloudpool Spires", dx: 0, dy: -12 },
  {
    districtId: "highest-towers",
    type: "watch",
    label: "Council Hall (Sun Tower) & Archive",
    dx: -12,
    dy: -13
  },
  { districtId: "highest-towers", type: "transit", label: "Lyrandar Airship Docking Tower", dx: 12, dy: -13 },
  { districtId: "korranath", type: "market", label: "Kundarak Bank of Sharn", dx: -11, dy: -12 },
  { districtId: "korranath", type: "temple", label: "The Korranath (Kol Korran)", dx: 11, dy: -12 },
  { districtId: "korran-thiven", type: "market", label: "Finance Exchanges & Wayfinder", dx: 0, dy: -12 },
  {
    districtId: "platinum-heights",
    type: "magic",
    label: "Aurora Gallery (Luxury Auctions)",
    dx: -11,
    dy: -12
  },
  { districtId: "platinum-heights", type: "tavern", label: "Gray Dragon Inn & Sannid's", dx: 11, dy: -12 },
  { districtId: "skysedge-park", type: "temple", label: "Skysedge Park & Gatehouse", dx: 0, dy: -12 },
  { districtId: "ambassador-towers", type: "watch", label: "The Citadel & Foreign Embassies", dx: 0, dy: -12 },
  { districtId: "dragon-towers", type: "market", label: "Twelve Dragonmarked Enclaves", dx: -12, dy: -12 },
  {
    districtId: "dragon-towers",
    type: "underworld",
    label: "House Tarkanan Mansion (Thora Tavin)",
    dx: 12,
    dy: -12
  },
  {
    districtId: "sovereign-towers",
    type: "temple",
    label: "Pavilion of the Host & Cleansing Flame",
    dx: 0,
    dy: -12
  },
  { districtId: "sword-point", type: "watch", label: "Sword Point Watch HQ (504 Guards)", dx: 0, dy: -12 },
  {
    districtId: "tradefair",
    type: "market",
    label: "Tradefair Open-Air Market (1 galifar/day)",
    dx: 0,
    dy: -12
  },
  { districtId: "boldreis-hearth", type: "tavern", label: "Boldrei's Hearth Inns & Marquan's", dx: 0, dy: -12 },
  { districtId: "granite-halls", type: "market", label: "Sava's Gallery & Artisan Shops", dx: 0, dy: -12 },
  { districtId: "north-towers", type: "magic", label: "Bookstore Row & Temple of Aureon", dx: 0, dy: -12 },
  { districtId: "olladras-kitchen", type: "tavern", label: "Ellfate's Eatery & Taverns", dx: 0, dy: -12 },
  { districtId: "clifftop", type: "tavern", label: "Drunken Dragon & Clifftop Guild", dx: -12, dy: -12 },
  { districtId: "clifftop", type: "magic", label: "Mystic Market & Esoteric Order", dx: 12, dy: -12 },
  {
    districtId: "daggerwatch",
    type: "watch",
    label: "Daggerwatch & Talain Garrisons (576 Guards)",
    dx: 0,
    dy: -12
  },
  { districtId: "highhold", type: "tavern", label: "Moraggan's & Mror Halls", dx: 0, dy: -12 },
  { districtId: "highwater", type: "transit", label: "Pegasus Spire (Vadalis Mounts)", dx: 0, dy: -12 },
  { districtId: "hopes-peak", type: "temple", label: "Citadel of the Sun (Dol Arrah)", dx: 0, dy: -12 },
  { districtId: "overlook", type: "temple", label: "Shrine of il-Yannah & Gathering Light", dx: 0, dy: -12 },
  {
    districtId: "the-bazaar",
    type: "market",
    label: "The Bazaar & Vundry's Curios (3 crowns)",
    dx: 0,
    dy: -12
  },
  { districtId: "hareths-folly", type: "underworld", label: "Hollow Tower & Race of 8 Winds", dx: 0, dy: -12 },
  { districtId: "tumbledown", type: "underworld", label: "Caasht's Daask Dreamlily Den", dx: 0, dy: -12 },
  {
    districtId: "underlook",
    type: "tavern",
    label: "Ghallanda Hall & Information Acquisition",
    dx: 0,
    dy: -12
  },
  { districtId: "callestan", type: "underworld", label: "Cracked Mirror & Broken Anvil", dx: 0, dy: -12 },
  { districtId: "fallen", type: "temple", label: "Blackstone Church & Glass Tower Ruins", dx: 0, dy: -12 },
  { districtId: "malleons-gate", type: "underworld", label: "Gasslak & Shrine of the Mockery", dx: 0, dy: -12 },
  { districtId: "precarious", type: "transit", label: "Precarious Skydocks & Dar San", dx: 0, dy: -12 },
  { districtId: "deniyas", type: "tavern", label: "Davandi Tailoring & Khavish Theater", dx: 0, dy: -12 },
  {
    districtId: "university-district",
    type: "magic",
    label: "Morgrave University & Dezina Museum",
    dx: -12,
    dy: -13
  },
  {
    districtId: "university-district",
    type: "temple",
    label: "Great Hall of Aureon & Sharn Opera",
    dx: 12,
    dy: -13
  },
  { districtId: "seventh-tower", type: "market", label: "Little Xen'drik & Galdin's Garden", dx: 0, dy: -12 },
  { districtId: "everbright", type: "magic", label: "Everbright Magic & Lantern Arcade", dx: 0, dy: -12 },
  { districtId: "little-plains", type: "transit", label: "Talenta Dinosaur Ledges", dx: 0, dy: -12 },
  { districtId: "smoky-towers", type: "tavern", label: "Classic Theater, Atrium & Rupa's", dx: 0, dy: -12 },
  { districtId: "warden-towers", type: "watch", label: "Warden Towers Watch HQ (450 Guards)", dx: 0, dy: -12 },
  { districtId: "downstairs", type: "tavern", label: "Diamond Theater & Four Sails", dx: 0, dy: -12 },
  { districtId: "firelight", type: "underworld", label: "Burning Ring, Lucky Nines & Savia's", dx: 0, dy: -12 },
  { districtId: "torchfire", type: "tavern", label: "Ten Torches & Gailan's Dinner-Theater", dx: 0, dy: -12 },
  { districtId: "oak-towers", type: "transit", label: "Stormwind Keep (Dantian d'Lyrandar)", dx: 0, dy: -12 },
  { districtId: "shae-lias", type: "temple", label: "The Gates of Passage & The Oaks", dx: 0, dy: -12 },
  { districtId: "high-hope", type: "temple", label: "Daca's Watch & Coldflame Keep", dx: 0, dy: -12 },
  { districtId: "holdfast", type: "market", label: "Brelish Dwarf Armory Smithies", dx: 0, dy: -12 },
  {
    districtId: "north-market",
    type: "market",
    label: "North Market & The Horse & Hearth (3 sovereigns)",
    dx: -11,
    dy: -12
  },
  { districtId: "north-market", type: "temple", label: "Shrine of Fathen & Rat's Nest", dx: 11, dy: -12 },
  { districtId: "copper-arch", type: "watch", label: "Deneith Blademark Garrison", dx: 0, dy: -12 },
  { districtId: "ocean-view", type: "underworld", label: "The Gray House (Emerald Claw)", dx: 0, dy: -12 },
  { districtId: "pinnacle", type: "temple", label: "Temple of Balinor & Sanctums", dx: 0, dy: -12 },
  { districtId: "silvergate", type: "magic", label: "The Crystals of Denion (5% Markup)", dx: 0, dy: -12 },
  { districtId: "twelve-pillars", type: "watch", label: "Twelve Pillars Permit Courthouse", dx: 0, dy: -12 },
  {
    districtId: "cornerstone",
    type: "underworld",
    label: "The Cornerstone Arena & Tooth/Nail",
    dx: 0,
    dy: -12
  },
  {
    districtId: "deathsgate",
    type: "underworld",
    label: "Deathsgate Guild & Starlight/Shadow",
    dx: 0,
    dy: -12
  },
  { districtId: "graywall", type: "temple", label: "House of Hazal (Blood of Vol) & Slogar's", dx: 0, dy: -12 },
  {
    districtId: "tavicks-market",
    type: "market",
    label: "Tavick's Open-Air Market (1 sovereign)",
    dx: 0,
    dy: -12
  },
  { districtId: "black-arch", type: "watch", label: "Black Arch Garrison (596 Guards)", dx: 0, dy: -12 },
  { districtId: "cogsgate", type: "transit", label: "Cogs Freight Shafts & Tariffs", dx: 0, dy: -12 },
  {
    districtId: "dragoneyes",
    type: "underworld",
    label: "The Shifting Hall, Chance & Velvet's",
    dx: 0,
    dy: -12
  },
  { districtId: "terminus", type: "transit", label: "Terminus Lightning Rail Station", dx: 0, dy: -12 },
  { districtId: "wroanns-gate", type: "transit", label: "Queen Wroann Caravan Gate", dx: 0, dy: -12 },
  { districtId: "ships-towers", type: "transit", label: "Floating Boat-Town & Lyrandar Docks", dx: 0, dy: -12 },
  { districtId: "grayflood", type: "transit", label: "Northern Docks & Sahuagin Pilots", dx: 0, dy: -12 },
  { districtId: "sharns-welcome", type: "tavern", label: "Waterfront Taverns & Bordellos", dx: 0, dy: -12 },
  { districtId: "dragon-crypts", type: "watch", label: "Warden Tower & 78 Dragon Crypts", dx: 0, dy: -12 },
  { districtId: "haldens-tomb", type: "temple", label: "Mausoleum of Gath & Halden's Tomb", dx: 0, dy: -12 },
  { districtId: "ashblack", type: "magic", label: "Cannith Forgehold & Keldoran Forge", dx: 0, dy: -12 },
  { districtId: "blackbones", type: "tavern", label: "The Lava Pit Inn", dx: -11, dy: -12 },
  { districtId: "blackbones", type: "temple", label: "Pool of Onatar's Tears & Red Hammer", dx: 11, dy: -12 },
  { districtId: "khybers-gate", type: "underworld", label: "Shamukaar, Daask & Closed Circle", dx: 0, dy: -12 },
  { districtId: "the-depths", type: "magic", label: "Sealed Ja'Shaarat & Magma Lake", dx: 0, dy: -12 }
];

export const MAP_ICONS_BY_DISTRICT: Record<string, MapIcon[]> = MAP_ICONS.reduce(
  (acc, ic) => {
    (acc[ic.districtId] ||= []).push(ic);
    return acc;
  },
  {} as Record<string, MapIcon[]>,
);

/** `districtId::pin label` -> canonical location keys (1 = direct modal, 2+ = picker). */
export const MAP_PIN_TARGETS: Record<string, string[]> = {
  "azure::Azure Gateway Restaurant": ["azure::Azure Gateway Restaurant"],
  "brilliant::Tain Manor & Cloudpool Spires": ["tain-manor", "brilliant::Celestial Vista Restaurant", "brilliant::Cloud Dragon Restaurant"],
  "highest-towers::Council Hall (Sun Tower) & Archive": ["council-hall-sun-tower", "city-archive-vasha-tower"],
  "highest-towers::Lyrandar Airship Docking Tower": ["lyrandar-airship-tower"],
  "korranath::Kundarak Bank of Sharn": ["kundarak-bank-and-vaults"],
  "korranath::The Korranath (Kol Korran)": ["the-korranath"],
  "korran-thiven::Finance Exchanges & Wayfinder": ["korran-thiven::Private Finance Houses & Moneychangers", "korran-thiven::Wayfinder Foundation"],
  "platinum-heights::Aurora Gallery (Luxury Auctions)": ["aurora-gallery"],
  "platinum-heights::Gray Dragon Inn & Sannid's": ["platinum-heights::Gray Dragon Inn", "platinum-heights::Sannid's Restaurant"],
  "skysedge-park::Skysedge Park & Gatehouse": ["skysedge-park::Skysedge Park & Tower", "skysedge-park::Carosten Park & The Gatehouse"],
  "ambassador-towers::The Citadel & Foreign Embassies": ["kings-citadel", "ambassador-towers-embassies"],
  "dragon-towers::Twelve Dragonmarked Enclaves": [
    "twelve-dragonmarked-enclaves",
    "cannith-tower",
    "dragon-towers::Tharashk Enclave & Globe Information Agency",
    "dragon-towers::Sivis Enclave & Kundarak Enclave (Sivis Tower)"
  ],
  "dragon-towers::House Tarkanan Mansion (Thora Tavin)": ["dragon-towers::House Tarkanan Mansion"],
  "sovereign-towers::Pavilion of the Host & Cleansing Flame": ["pavilion-of-the-host", "cathedral-of-the-cleansing-flame"],
  "sword-point::Sword Point Watch HQ (504 Guards)": ["sword-point-garrison"],
  "tradefair::Tradefair Open-Air Market (1 galifar/day)": ["tradefair::Tradefair Market"],
  "boldreis-hearth::Boldrei's Hearth Inns & Marquan's": ["boldreis-hearth::Boldrei's Hospitality Hostels", "boldreis-hearth::Marquan's Rooms for Let"],
  "granite-halls::Sava's Gallery & Artisan Shops": ["granite-halls::Sava's Gallery", "granite-halls::Cannith Fabricators' Shops (Base Tier)"],
  "north-towers::Bookstore Row & Temple of Aureon": ["north-towers::Bookstore Row & Temple of Aureon"],
  "olladras-kitchen::Ellfate's Eatery & Taverns": ["olladras-kitchen::Ellfate's Eatery", "olladras-kitchen::Temple of Olladra & Ideologues' Taverns"],
  "clifftop::Drunken Dragon & Clifftop Guild": ["clifftop-adventurers-guild", "clifftop::The Drunken Dragon"],
  "clifftop::Mystic Market & Esoteric Order": ["esoteric-order-of-aureon"],
  "daggerwatch::Daggerwatch & Talain Garrisons (576 Guards)": ["daggerwatch-garrison", "daggerwatch::Talain Garrison"],
  "highhold::Moraggan's & Mror Halls": ["highhold::Moraggan's", "highhold::Clebdecher's Loom", "highhold::Kundarak Bank & Sivis Station"],
  "highwater::Pegasus Spire (Vadalis Mounts)": ["highwater::Pegasus Spire"],
  "hopes-peak::Citadel of the Sun (Dol Arrah)": ["citadel-of-the-sun"],
  "overlook::Shrine of il-Yannah & Gathering Light": ["overlook::The Shrine of il-Yannah", "overlook::The Gathering Light"],
  "the-bazaar::The Bazaar & Vundry's Curios (3 crowns)": ["the-bazaar-market", "the-bazaar::Vundry's Curio & Pawnshop"],
  "hareths-folly::Hollow Tower & Race of 8 Winds": ["hollow-tower-arena"],
  "tumbledown::Caasht's Daask Dreamlily Den": ["tumbledown::Caasht's Daask Dreamlily Den"],
  "underlook::Ghallanda Hall & Information Acquisition": ["ghallanda-hall", "underlook::Information Acquisition (Lhash'ta'raak)"],
  "callestan::Cracked Mirror & Broken Anvil": ["callestan::The Cracked Mirror", "callestan::The Broken Anvil Inn"],
  "fallen::Blackstone Church & Glass Tower Ruins": ["fallen::Blackstone Church", "fallen::The Glass Tower Wreckage & The Ravers"],
  "malleons-gate::Gasslak & Shrine of the Mockery": ["malleons-gate::Gasslak's Sanctum & Shrine of the Mockery", "malleons-gate::Bloodstone Inn"],
  "precarious::Precarious Skydocks & Dar San": ["precarious::The Skydocks & Tariff Office", "precarious::Dar San ('Far Port' — Riedran Quarter)"],
  "deniyas::Davandi Tailoring & Khavish Theater": ["deniyas::Davandi Fine Tailoring", "deniyas::Khavish Theater"],
  "university-district::Morgrave University & Dezina Museum": ["morgrave-university", "dezina-museum"],
  "university-district::Great Hall of Aureon & Sharn Opera": ["great-hall-of-aureon", "sharn-opera-and-kavarrah"],
  "seventh-tower::Little Xen'drik & Galdin's Garden": ["seventh-tower::Little Xen'drik (Thurias Tower Top Level)", "seventh-tower::Galdin's Garden"],
  "everbright::Everbright Magic & Lantern Arcade": ["everbright::Eight Arcane Outfitters & Twenty Spellcasters", "everbright::Shrine of the Shadow"],
  "little-plains::Talenta Dinosaur Ledges": ["little-plains::Talenta Council Hall & Dino Ledges"],
  "smoky-towers::Classic Theater, Atrium & Rupa's": [
    "smoky-towers::Classic Theater",
    "smoky-towers::The Atrium (Kashik Tower)",
    "smoky-towers::Mizano Rupa's, Thovanic Hall & Starfire Dragon"
  ],
  "warden-towers::Warden Towers Watch HQ (450 Guards)": ["warden-towers-garrison"],
  "downstairs::Diamond Theater & Four Sails": ["downstairs::The Diamond Theater", "downstairs::The Four Sails"],
  "firelight::Burning Ring, Lucky Nines & Savia's": ["firelight::The Burning Ring", "firelight::Lucky Nines Casino", "firelight::Savia's"],
  "torchfire::Ten Torches & Gailan's Dinner-Theater": ["torchfire::The Ten Torches Theater", "torchfire::Gailan's"],
  "oak-towers::Stormwind Keep (Dantian d'Lyrandar)": ["stormwind-keep"],
  "shae-lias::The Gates of Passage & The Oaks": ["gates-of-passage", "shae-lias::The Oaks Restaurant"],
  "high-hope::Daca's Watch & Coldflame Keep": ["high-hope::Daca's Watch", "high-hope::Coldflame Keep"],
  "holdfast::Brelish Dwarf Armory Smithies": ["holdfast::Watch Armory Smithies & Mason Guilds"],
  "north-market::North Market & The Horse & Hearth (3 sovereigns)": ["north-market::North Market Open-Air Square", "north-market::The Horse & Hearth"],
  "north-market::Shrine of Fathen & Rat's Nest": ["north-market::The Shrine of Fathen the Martyr", "north-market::The Rat's Nest"],
  "copper-arch::Deneith Blademark Garrison": ["deneith-blademark-garrison"],
  "ocean-view::The Gray House (Emerald Claw)": ["ocean-view::The Gray House", "ocean-view::Lavalla Park"],
  "pinnacle::Temple of Balinor & Sanctums": ["pinnacle::The Temple of Balinor", "pinnacle::High-Society Chapels"],
  "silvergate::The Crystals of Denion (5% Markup)": ["silvergate::The Crystals of Denion"],
  "twelve-pillars::Twelve Pillars Permit Courthouse": ["twelve-pillars-courthouse"],
  "cornerstone::The Cornerstone Arena & Tooth/Nail": ["cornerstone-arena", "cornerstone::Tooth and Nail", "cornerstone::Stone Trees"],
  "deathsgate::Deathsgate Guild & Starlight/Shadow": ["deathsgate-adventurers-guild", "deathsgate::The Guild of Starlight and Shadow"],
  "graywall::House of Hazal (Blood of Vol) & Slogar's": ["graywall::The House of Hazal", "graywall::The Bloody Mug & Slogar's"],
  "tavicks-market::Tavick's Open-Air Market (1 sovereign)": ["tavicks-market::Far & Sar Farmers' Market"],
  "black-arch::Black Arch Garrison (596 Guards)": ["black-arch-garrison"],
  "cogsgate::Cogs Freight Shafts & Tariffs": ["cogsgate::Tariff Offices & Blackbone Shafts", "cogsgate::House Kundarak & Deneith Outposts"],
  "dragoneyes::The Shifting Hall, Chance & Velvet's": ["dragoneyes::The Shifting Hall", "dragoneyes::Chance", "dragoneyes::Velvet's"],
  "terminus::Terminus Lightning Rail Station": ["terminus-station"],
  "wroanns-gate::Queen Wroann Caravan Gate": ["wroanns-gate::The Gate of Queen Wroann"],
  "ships-towers::Floating Boat-Town & Lyrandar Docks": ["ships-towers::The Floating Boat-Town", "ships-towers::Shrines of the Seafarers"],
  "grayflood::Northern Docks & Sahuagin Pilots": ["grayflood::The Northern Docks & Arcane Cranes", "grayflood::Sahuagin Pilot Piers"],
  "sharns-welcome::Waterfront Taverns & Bordellos": ["sharns-welcome::Bordellos & Pawnshops of the Welcome", "sharns-welcome::Dice Parlors & Flophouses"],
  "dragon-crypts::Warden Tower & 78 Dragon Crypts": ["dragon-crypts::Warden Tower", "dragon-crypts::Sixty Families' Northern Mausoleums"],
  "haldens-tomb::Mausoleum of Gath & Halden's Tomb": ["haldens-tomb::The Mausoleum of Gath", "haldens-tomb::Tomb of Gareth Halden"],
  "ashblack::Cannith Forgehold & Keldoran Forge": ["cannith-forgehold", "ashblack::Keldoran Forge"],
  "blackbones::The Lava Pit Inn": ["blackbones::The Lava Pit"],
  "blackbones::Pool of Onatar's Tears & Red Hammer": ["blackbones::Pool of Onatar's Tears", "blackbones::The Red Hammer"],
  "khybers-gate::Shamukaar, Daask & Closed Circle": [
    "shamukaar",
    "khybers-gate::The Temple of the Six",
    "khybers-gate::The Wounded Dragon",
    "khybers-gate::The Citadel of the Closed Circle",
    "khybers-gate::The Workshop of Tyrial Dashar"
  ],
  "the-depths::Sealed Ja'Shaarat & Magma Lake": ["the-depths::Sealed Ruins of Ja'Shaarat & Old Sharn", "the-depths::Sanctum of Calderus"]
};

/** `districtId::Named Tower` -> canonical location key. */
export const TOWER_MATCHES: Record<string, string> = {
  "highest-towers::Sun Tower (Council Hall)": "council-hall-sun-tower",
  "highest-towers::Vasha Tower (City Archive)": "city-archive-vasha-tower",
  "highest-towers::Lyrandar Tower (Airship Docking Tower)": "lyrandar-airship-tower",
  "highest-towers::Cannith Tower": "highest-towers::Cannith Tower (Upper Levels)",
  "korranath::Kundarak Bank of Sharn": "kundarak-bank-and-vaults",
  "korranath::The Korranath (Temple Tower)": "the-korranath",
  "korran-thiven::Wayfinder Foundation Spire": "korran-thiven::Wayfinder Foundation",
  "mithral-tower::Tomollan Estate": "mithral-tower::Tomollan Estate",
  "skysedge-park::Skysedge Tower (Upper Levels)": "skysedge-park::Skysedge Park & Tower",
  "ambassador-towers::Farhaven Tower": "ambassador-towers::The Brelish Museum of Fine Art (Farhaven Tower)",
  "ambassador-towers::Andith Tower": "kings-citadel",
  "dragon-towers::Cannith Tower": "cannith-tower",
  "dragon-towers::Sivis Tower": "dragon-towers::Sivis Enclave & Kundarak Enclave (Sivis Tower)",
  "sovereign-towers::Pavilion of the Host": "pavilion-of-the-host",
  "sword-point::Sword Point Garrison Towers (5 Linked Towers)": "sword-point-garrison",
  "granite-halls::Cannith Tower (Lower Levels — spans Highest Towers & Dragon Towers)": "granite-halls::Cannith Fabricators' Shops (Base Tier)",
  "olladras-kitchen::Skysedge Tower (Base Levels)": "olladras-kitchen::Ellfate's Eatery",
  "university-district::Lareth Hall (Gilded Dome & Five Spires)": "morgrave-university",
  "seventh-tower::Thurias Tower (Top Level — descends to Cassan Bridge & Downstairs)": "seventh-tower::Little Xen'drik (Thurias Tower Top Level)",
  "smoky-towers::Kashik Tower (Middle Levels — spans Den'iyas & Torchfire)": "smoky-towers::The Atrium (Kashik Tower)",
  "warden-towers::Warden Towers Garrison": "warden-towers-garrison",
  "oak-towers::Stormwind Keep": "stormwind-keep",
  "shae-lias::The Gates of Passage": "gates-of-passage",
  "north-market::North Market Cobblestone Plaza": "north-market::North Market Open-Air Square",
  "the-depths::Buried Foundations of Ja'Shaarat & Old Sharn": "the-depths::Sealed Ruins of Ja'Shaarat & Old Sharn",
  "brilliant::Tain Manor": "tain-manor",
  "ships-towers::The Floating Boat-Town": "ships-towers::The Floating Boat-Town",
  "grayflood::Arcane Cargo Cranes (to Precarious & White Tower)": "grayflood::The Northern Docks & Arcane Cranes",
  "dragon-crypts::Warden Tower (White Obelisk)": "dragon-crypts::Warden Tower",
  "haldens-tomb::Mausoleum of Gareth Halden": "haldens-tomb::Tomb of Gareth Halden",
  "haldens-tomb::The Mausoleum of Gath": "haldens-tomb::The Mausoleum of Gath",
  "clifftop::White Marble Tower of the Esoteric Order": "esoteric-order-of-aureon",
  "clifftop::Mystic Market Plaza": "esoteric-order-of-aureon",
  "daggerwatch::Daggerwatch Garrison": "daggerwatch-garrison",
  "daggerwatch::Talain Garrison": "daggerwatch::Talain Garrison",
  "highhold::Kundarak Bank Branch": "highhold::Kundarak Bank & Sivis Station",
  "highwater::Pegasus Spire (Upper Crown — descends to Broken Arch & Oldkeep)": "highwater::Pegasus Spire",
  "hopes-peak::The Citadel of the Sun (Dol Arrah)": "citadel-of-the-sun",
  "overlook::Il-Yannah Tower Parapet": "overlook::The Shrine of il-Yannah",
  "redstone::Lorrean Bank & Kundarak Enclave": "redstone::Kundarak Enclave & Lorrean Bank",
  "the-bazaar::Central Bazaar Plaza": "the-bazaar-market",
  "broken-arch::Barchan's Arch": "broken-arch::Barchan's Arch (Cursed Legacy)",
  "hareths-folly::The Hollow Tower (Aerial Arena)": "hollow-tower-arena",
  "underlook::Ghallanda Hall": "ghallanda-hall",
  "fallen::Shattered Spires of the Glass Tower": "fallen::The Glass Tower Wreckage & The Ravers",
  "fallen::Blackstone Church": "fallen::Blackstone Church",
  "gate-of-gold::Stripped Gate of Gold Arch": "gate-of-gold::Founders' Mansions Turned Slum",
  "malleons-gate::Goblinoid Sovereign Temple": "malleons-gate::Temple of the Goblinoid Sovereigns",
  "oldkeep::The Old Watch Keep": "oldkeep::Converted Fortress Tenements",
  "precarious::Skydocks & Levitating Freight Cranes": "precarious::The Skydocks & Tariff Office",
  "precarious::Dar San Enclave": "precarious::Dar San ('Far Port' — Riedran Quarter)",
  "copper-arch::The Copper Arch": "copper-arch::Magical Pigments, Transmutation & Wyredd's Spirits",
  "copper-arch::House Deneith Enclave & Garrison": "deneith-blademark-garrison",
  "ocean-view::The Gray House": "ocean-view::The Gray House",
  "pinnacle::Temple of Balinor": "pinnacle::The Temple of Balinor",
  "twelve-pillars::Twelve Pillars Courthouse (12 Lord Mayor Statues)": "twelve-pillars-courthouse",
  "cornerstone::The Cornerstone Arena": "cornerstone-arena",
  "cornerstone::Stone Trees Hrazhak Forum": "cornerstone::Stone Trees",
  "deathsgate::Guild of Starlight and Shadow (Night-Sky Tower)": "deathsgate::The Guild of Starlight and Shadow",
  "graywall::The House of Hazal": "graywall::The House of Hazal",
  "graywall::Bloody Mug Square": "graywall::The Bloody Mug & Slogar's",
  "tavicks-market::Open-Air Market Plaza": "tavicks-market::Far & Sar Farmers' Market",
  "black-arch::Black Arch Garrison (Black Stone Tower)": "black-arch-garrison",
  "cogsgate::Tariff & Crown Tax Offices": "cogsgate::Tariff Offices & Blackbone Shafts",
  "dragoneyes::The Shifting Hall": "dragoneyes::The Shifting Hall",
  "terminus::Terminus Station (House Orien Enclave)": "terminus-station",
  "wroanns-gate::Wroann's Gate Tower (Titanic Queen Statue)": "wroanns-gate::The Gate of Queen Wroann"
};

/** SCoT citation for each visitor need (also attached directly as `VISITOR_NEEDS[i].scotRef`). */
export const VISITOR_NEED_CITATIONS: Record<string, VisitorNeedCitation> = Object.fromEntries(
  VISITOR_NEEDS.map((n) => [n.id, n.scotRef]),
);

/** Look up a location by canonical key (`slug` or `districtId::Name`) or by venue alias. */
export function resolveLocation(key: string | null | undefined): LocationSummary | null {
  if (!key) return null;
  const direct = LOCATION_BY_KEY[key];
  if (direct) return direct;
  const aliased = VENUE_ALIASES[key];
  return aliased ? LOCATION_BY_KEY[aliased] ?? null : null;
}

/** Resolve a SCoT venue name within a district to its canonical location. */
export function resolveVenue(districtId: string, venueName: string): LocationSummary | null {
  if (!districtId || !venueName) return null;
  return resolveLocation(`${districtId}::${venueName}`);
}

/** Resolve a map pin to its canonical location keys. */
export function resolvePinTargets(districtId: string, label: string): string[] {
  return (MAP_PIN_TARGETS[`${districtId}::${label}`] ?? []).filter((k) => !!resolveLocation(k));
}

/**
 * Resolve a Named Tower or Building Census chip to a canonical location when one corresponds;
 * returns null so callers can render a district-cited tower/census plate instead.
 */
export function resolveTowerOrBuilding(
  kind: CensusItemKind,
  districtId: string,
  name: string,
): LocationSummary | null {
  if (!districtId || !name) return null;
  const raw = String(name).trim();
  const composite = `${districtId}::${raw}`;
  if (kind === 'tower' && TOWER_MATCHES[composite]) return resolveLocation(TOWER_MATCHES[composite]);
  const direct = resolveLocation(composite);
  if (direct) return direct;
  const clean = raw.replace(/\s*\(\d+[^)]*\)\s*$/, '').trim();
  return resolveLocation(`${districtId}::${clean}`);
}

export function getLocationsByDistrict(districtId: string): LocationSummary[] {
  return LOCATIONS_BY_DISTRICT[districtId] ?? [];
}

/** Heuristic category for synthesized tower / building plates (mirrors the legacy classifier). */
export function classifyLocationCategory(
  v: { name: string; role?: string; detail?: string },
  d: { type?: string },
): LocationCategory {
  const hay = `${v.name} ${v.role ?? ''} ${v.detail ?? ''} ${d.type ?? ''}`.toLowerCase();
  if (/smuggl|boromar|daask|tyrant|tarkanan|fence|dreamlily|bordello|brothel|murder|assassin|cult|dragon below|rakshasa|vampire|crime|thief|illegal|blackmail|undercity|shamukaar|cracked mirror|silvermist/.test(hay)) return 'Underworld';
  if (/tavern|inn|eatery|restaurant|alehouse|pub|feast|omelet|kitchen|dining|coffeehouse|hostel|red hammer|drunken dragon|king of fire|broken anvil|horse and hearth|tooth and nail/.test(hay)) return 'Taverns & Inns';
  if (/temple|shrine|cathedral|church|pavilion|sovereign|silver flame|repose|keeper|boldrei|onatar|dol arrah|aurea|il-yannah|blood of vol|mausoleum|tomb/.test(hay)) return 'Temples & Shrines';
  if (/magic|wizard|magewright|esoteric|starlight|augury|arcane|alchemy|potion|scroll|oracle|flamewind|everbright|forgehold|creation forge/.test(hay)) return 'Magic & Arcane';
  if (/watch|garrison|citadel|courthouse|council|embassy|guardians of the gate|redcloak|blackened book|tariff|permit|warden tower/.test(hay)) return 'Civic & Watch';
  if (/guild|house |enclave|bank|wayfinder|morgrave|university|inquisitive|deneith|kundarak|lyrandar|cannith|sivis|tharashk|jorasco|orien|ghallanda|vadalis/.test(hay)) return 'Guilds & Houses';
  if (/market|bazaar|shop|gallery|tailor|loom|atelier|auction|emporium|warehouse|skydock|store|crane|foundry|smelt/.test(hay)) return 'Markets & Shops';
  return 'Landmarks & Culture';
}

/** Lazily load the heavy Major Location dossier (separate Vite chunk). */
export async function loadMajorDossier(key: string): Promise<MajorLocationDossier | null> {
  const { MAJOR_DOSSIERS } = await import('./locations-major');
  return MAJOR_DOSSIERS[key] ?? null;
}
