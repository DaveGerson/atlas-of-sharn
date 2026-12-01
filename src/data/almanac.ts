/* ==========================================================================
 * Atlas of Sharn — Almanac — Calendar, Civic Info, Visitor Needs, Communities & Rumors
 * Source: Sharn: City of Towers (Wizards of the Coast, 2004 — Keith Baker & James Wyatt).
 * Generated from the legacy single-file atlas datasets; every canonical detail is shown openly.
 * ========================================================================== */

import type {
  ArrivalGatewayNotice, CalendarEvent, CanonRumor, CulturalCommunity, DistrictNotice, RegionName, RegionRumor,
  VisitorNeed,
} from '../types/atlas';

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: "suns-blessing",
    date: "15 Therendor",
    name: "Sun's Blessing",
    category: "Holy Day",
    color: "#facc15",
    districtIds: ["sovereign-towers", "hopes-peak", "pinnacle"],
    summary: "Festival of Dol Arrah honoring peace and truce across Sharn—anchored by grand ceremonies at Sovereign Towers' Pavilion of the Host and Hope's Peak, though Brelish veterans still curse Thrane's 916 YK Starilaskur assault on this day.",
    page: "SCoT p. 30"
  },
  {
    id: "aureons-crown",
    date: "26 Dravago",
    name: "Aureon's Crown",
    category: "Holy Day",
    color: "#38bdf8",
    districtIds: ["university-district", "north-towers", "sovereign-towers", "high-hope"],
    summary: "Celebration of wisdom and scholarship. Priests of Aureon deliver open lectures on philosophy and history at Morgrave's Great Hall of Aureon, while students across Sharn graduate or matriculate.",
    page: "SCoT p. 30"
  },
  {
    id: "galifars-throne",
    date: "5 Nymm",
    name: "Galifar's Throne",
    category: "Civic & War Remembrance",
    color: "#94a3b8",
    districtIds: ["ambassador-towers"],
    summary: "Former kingdom-wide holiday commemorating the birth of Galifar; after the Last War, only Q'barran communities around Ambassador Towers openly honor the ancient Crown.",
    page: "SCoT p. 31"
  },
  {
    id: "brightblade",
    date: "12 Nymm",
    name: "Brightblade",
    category: "Holy Day",
    color: "#fb7185",
    districtIds: ["cornerstone", "daggerwatch", "sovereign-towers", "pinnacle"],
    summary: "Holy day of Dol Dorn marked by martial prizefights, archery, wrestling, and jousting across temple quarters—culminating in a grand contest of champions at Cornerstone and occasional spectacles at Daggerwatch.",
    page: "SCoT p. 30"
  },
  {
    id: "race-of-eight-winds",
    date: "23 Lharvion",
    name: "The Race of Eight Winds",
    category: "Spectacle & Tradition",
    color: "#f59e0b",
    districtIds: ["hareths-folly", "highwater", "the-bazaar", "ships-towers", "grayflood", "underlook"],
    summary: "Sharn's most famous annual aerial spectacle launching from Hareth's Folly around Dura and Cliffside—spell-free exotic beasts (including Dura Councilor Hruit's giant owl) race for a 500-galifar purse and Brelish land grant.",
    page: "SCoT pp. 32–33, 52"
  },
  {
    id: "the-hunt",
    date: "4 Barrakas",
    name: "The Hunt",
    category: "Holy Day",
    color: "#22c55e",
    districtIds: ["the-depths", "sovereign-towers", "pinnacle"],
    summary: "Festival of Balinor, Lord of Horn and Hunt. Watch patrols cordon a Lower-City sector while priests release a captured beast into The Depths; licensed trackers (5-galifar entry) compete for a 500-galifar trophy.",
    page: "SCoT pp. 30–31"
  },
  {
    id: "fathens-fall",
    date: "25 Barrakas",
    name: "Fathen's Fall",
    category: "Holy Day",
    color: "#f97316",
    districtIds: ["north-market", "high-hope", "sovereign-towers"],
    summary: "Silver Flame pilgrims gather at North Market's Shrine of Fathen the Martyr (where wererats tore cleric Fathen apart during the Purge over 150 years ago), creating sharp tension in Sharn's primary shifter district.",
    page: "SCoT pp. 31, 84–85"
  },
  {
    id: "boldreis-feast",
    date: "9 Rhaan",
    name: "Boldrei's Feast",
    category: "Holy Day",
    color: "#eab308",
    districtIds: ["highest-towers", "sovereign-towers", "boldreis-hearth", "high-hope"],
    summary: "Community feast donated by House Ghallanda at the Pavilion of the Host and the official date of Sharn's civic governance cycles—3-year City Council terms, 2-year Parliament seats, and 4-year Lord Mayor reviews.",
    page: "SCoT pp. 31, 108"
  },
  {
    id: "the-ascension",
    date: "1 Sypheros",
    name: "The Ascension",
    category: "Holy Day",
    color: "#e2e8f0",
    districtIds: ["sovereign-towers", "high-hope", "dragon-crypts"],
    summary: "Church of the Silver Flame commemoration of Tira Miron's sacrifice—centered on grand liturgy at Sovereign Towers' Cathedral of the Cleansing Flame and quiet acts of civic charity at Coldflame Keep.",
    page: "SCoT p. 31"
  },
  {
    id: "wildnight",
    date: "18–19 Sypheros",
    name: "Wildnight",
    category: "Holy Day",
    color: "#f43f5e",
    districtIds: ["firelight", "dragoneyes", "downstairs", "torchfire", "sharns-welcome", "khybers-gate"],
    summary: "Height of The Fury's influence when dusk brings unbridled passion, raucous street revelry from the Cogs to Central Plateau, brawls, and superstitious citizens bolting their doors.",
    page: "SCoT p. 31"
  },
  {
    id: "long-shadows",
    date: "26–28 Vult",
    name: "Long Shadows",
    category: "Holy Day",
    color: "#a855f7",
    districtIds: ["everbright", "khybers-gate", "university-district", "deathsgate"],
    summary: "Three winter nights tied to myth of The Shadow stealing Aureon's shadow—honest folk huddle indoors while Droaam monsters and dark arcanists emerge across Everbright and Khyber's Gate.",
    page: "SCoT p. 31"
  },
  {
    id: "crystalfall",
    date: "9 Olarune",
    name: "Crystalfall",
    category: "Civic & War Remembrance",
    color: "#22d3ee",
    districtIds: ["ocean-view", "fallen"],
    summary: "Marks the tragic 9 Olarune 918 YK sabotage that felled the mile-high Glass Tower into Fallen. Sculptors gather in Ocean View's Sunset/Lavalla Park to carve miniature ice towers and hurl them into the Dagger River (150-galifar prize).",
    page: "SCoT p. 32"
  },
  {
    id: "day-of-mourning",
    date: "20 Olarune",
    name: "The Day of Mourning",
    category: "Civic & War Remembrance",
    color: "#64748b",
    districtIds: ["high-walls", "smoky-towers", "ambassador-towers"],
    summary: "Solemn remembrance of Cyre's destruction on 20 Olarune 994 YK. Displaced Cyrans in High Walls, Smoky Towers, and the Cyran Consulate gather to share traditional songs, dances, and memories of the lost homeland.",
    page: "SCoT p. 32"
  },
  {
    id: "thronehold",
    date: "11 Aryth",
    name: "Thronehold",
    category: "Civic & War Remembrance",
    color: "#10b981",
    districtIds: ["blackbones", "highest-towers", "sword-point", "black-arch", "terminus"],
    summary: "Citywide celebration of the 996 YK Treaty of Thronehold ending the Last War and recognizing warforged emancipation—drawing visitors across Khorvaire to Lord Mayor Cathan ir'Demell's grand pageantry.",
    page: "SCoT pp. 27, 32"
  },
  {
    id: "tain-gala",
    date: "1st Far (Monthly)",
    name: "The Tain Gala",
    category: "Spectacle & Tradition",
    color: "#38bdf8",
    districtIds: ["brilliant", "mithral-tower", "platinum-heights"],
    summary: "Hosted monthly at Tain Manor by Lady Celyria ir'Tain; attendance defines the inner circle of Sharn's Sixty Families alongside select celebrated poets, artists, and heroes.",
    page: "SCoT pp. 31–32, 86"
  }
];

export const CALENDAR_BY_ID: Record<string, CalendarEvent> = Object.fromEntries(
  CALENDAR_EVENTS.map((e) => [e.id, e]),
);

/** Districts hosting a House Sivis speaking-stone station. */
export const SIVIS_STATION_DISTRICTS: ReadonlySet<string> = new Set([
  "ambassador-towers",
  "boldreis-hearth",
  "dragon-towers",
  "korranath",
  "korran-thiven",
  "highest-towers",
  "sword-point",
  "clifftop",
  "daggerwatch",
  "precarious",
  "redstone",
  "highhold",
  "the-bazaar",
  "deniyas",
  "university-district",
  "warden-towers",
  "oak-towers",
  "holdfast",
  "north-market",
  "azure",
  "brilliant",
  "copper-arch",
  "deathsgate",
  "terminus",
  "twelve-pillars",
  "wroanns-gate"
]);

export const MARKET_PERMIT_INFO: Record<string, DistrictNotice> = {
  "the-bazaar": { label: "Market Booth Permit: 3 copper crowns/day (The Bazaar)", page: "City Markets" },
  "tavicks-market": { label: "Market Booth Permit: 1 silver sovereign/day (Tavick's Market)", page: "City Markets" },
  "north-market": { label: "Market Booth Permit: 3 silver sovereigns/day (North Market)", page: "City Markets" },
  tradefair: { label: "Market Booth Permit: 1 galifar/day (Tradefair)", page: "City Markets" }
};

export const MAGIC_LIMIT_INFO: Record<string, DistrictNotice> = {
  deathsgate: { label: "Arcane Market: Practical Adventuring & Mercenary Gear", page: "Arcane Trade" },
  clifftop: { label: "Arcane Market: Explorer Outfitting & Guild Enchantments", page: "Arcane Trade" },
  "seventh-tower": { label: "Arcane & Antiquities (\"Little Xen'drik\"): Rare Relics", page: "Arcane Trade" },
  "platinum-heights": { label: "Aurora Gallery & Luxury Magic Auctions", page: "Arcane Trade" },
  everbright: { label: "Everbright Salvage, Wands & Practical Arcana Row", page: "Arcane Trade" }
};

export const ARRIVAL_GATEWAY_INFO: Record<string, ArrivalGatewayNotice> = {
  "highest-towers": {
    label: "Arrival Point: Lyrandar Airship Docking Tower (Quiet, Scenic Arrival)",
    badge: "✈ AIRSHIP DOCK",
    page: "Ports of Entry"
  },
  terminus: {
    label: "Arrival Point: Orien Lightning Rail Station (Trade Road & Rail)",
    badge: "⚡ RAIL TERMINUS",
    page: "Ports of Entry"
  },
  "ships-towers": {
    label: "Arrival Point: Cliffside Waterfront & Floating Boat-Town",
    badge: "⚓ RIVER DOCKS",
    page: "Ports of Entry"
  },
  grayflood: {
    label: "Shipping & Xen'drik Wharf: Captains & Sahuagin Pilots",
    badge: "⚓ XEN'DRIK WHARF",
    page: "Ports of Entry"
  }
};

/** Goods, services & prices — each need carries its verified SCoT citation. */
export const VISITOR_NEEDS: VisitorNeed[] = [
  {
    id: "stay-live",
    title: "Places to Stay & Long-Term Lodging",
    tag: "Lodging & Housing",
    page: "City Hospitality",
    summary: "Over 600 inns cluster across Sharn's five main hospitality neighborhoods—Callestan (Lower Dura), High Walls, Dancing Shadows, Boldrei's Hearth, and Underlook—while upscale suites crown Platinum Heights, Highest Towers, Seventh Tower, and Skyway. House Ghallanda holds the city's exclusive license for magically conjured secure shelters.",
    prices: [
      ["House Ghallanda Secure Shelter (North Market / The Bazaar)", "280 galifars/night (~35 each for eight)"],
      ["Modest apartment / Poor rental", "1–4 galifars/mo | ~100–400 to buy"],
      ["Middle-class townhouse (rent / buy)", "10–40 galifars/mo | 1,500–6,000 to buy"],
      ["Towertop penthouse / Estate (rent / buy)", "20–160 galifars/mo | 5,000–40,000 to buy"],
      ["Poor almshouses (Lower Dura & Cogs)", "Free (notoriously unsafe)"]
    ],
    districtIds: [
      "callestan",
      "underlook",
      "boldreis-hearth",
      "high-walls",
      "dancing-shadows",
      "platinum-heights",
      "seventh-tower",
      "azure",
      "north-market",
      "the-bazaar",
      "oakbridge"
    ],
    scotRef: {
      chapter: "Ch. 1: A Visitor's Guide",
      section: "Places to Live & Places to Stay",
      pages: "22–23",
      shortLabel: "SCoT pp. 22–23",
      ledgerLabel: "Ch. 1, pp. 22–23",
      label: "SCoT Ch. 1, pp. 22–23 (Places to Live & Places to Stay)",
      catKey: "tavern"
    }
  },
  {
    id: "dining",
    title: "Dining, Street Carts & \"A Friend at the Bar\"",
    tag: "Food & Taverns",
    page: "Culinary Guide",
    summary: "Nearly a thousand restaurants plus street carts ensure even modest travelers eat well. Becoming a regular at one neighborhood tavern earns local trust and candid ward gossip. Monthly, House Ghallanda rotates a grand feast between Dragon Towers, Ghallanda Hall (Underlook), and Little Plains.",
    prices: [
      ["Street skewer & watered ale (vendors)", "12 copper crowns"],
      ["Everyday plate & ale (The Commons, Morgrave)", "19 copper crowns"],
      ["Hearty meal & table wine (Besimir's Folly)", "35 copper crowns"],
      ["Fine dining & vintage wine (Sannid's, Galdin's, The Oaks)", "40 silver sovereigns (4 galifars)"],
      [
        "Skyway purified banquet (Celestial Vista, Azure Gateway, Cloud Dragon)",
        "75 silver sovereigns (7.5 galifars)"
      ]
    ],
    districtIds: [
      "university-district",
      "azure",
      "brilliant",
      "platinum-heights",
      "seventh-tower",
      "shae-lias",
      "hopes-peak",
      "ashblack",
      "little-plains",
      "underlook",
      "dragon-towers"
    ],
    scotRef: {
      chapter: "Ch. 1: A Visitor's Guide",
      section: "Dining & A Friend at the Bar",
      pages: "15–16",
      shortLabel: "SCoT pp. 15–16",
      ledgerLabel: "Ch. 1, pp. 15–16",
      label: "SCoT Ch. 1, pp. 15–16 (Dining & A Friend at the Bar)",
      catKey: "tavern"
    }
  },
  {
    id: "banking",
    title: "Banking, Moneychangers & Kundarak Vaults",
    tag: "Wealth & Storage",
    page: "Finance & Vaults",
    summary: "House Kundarak operates the premier Kundarak Bank of Sharn atop Kundarak Tower in Korranath, whose deep lower-level Vaults safeguard compact valuables under unmatched warding. Nine additional banks and moneychangers line Korranath and Korran-Thiven, while Kundarak secures bulk freight in warehouse districts below.",
    prices: [
      ["House Kundarak Arcane Seal (portal + dual keys)", "150 galifars"],
      ["Vault Storage & Moneychanging", "Korranath & Korran-Thiven"],
      ["Kundarak-Secured Cargo Warehouses", "Cogsgate, Precarious & The Stores"]
    ],
    districtIds: ["korranath", "korran-thiven", "cogsgate", "precarious", "the-stores"],
    scotRef: {
      chapter: "Ch. 1 & Ch. 2",
      section: "Banking, Storage & Kundarak Vaults",
      pages: "12, 24, 40",
      shortLabel: "SCoT pp. 12, 24, 40",
      ledgerLabel: "Ch. 1, pp. 12, 24 & Ch. 2, p. 40",
      label: "SCoT Ch. 1, pp. 12, 24 & Ch. 2, p. 40 (Banking, Storage & Kundarak Vaults)",
      catKey: "guild"
    }
  },
  {
    id: "markets",
    title: "Markets, Booth Permits & King's Tariffs",
    tag: "Commerce & Customs",
    page: "Markets & Customs",
    summary: "Traders buy a daily booth permit at any of Sharn's four official open-air marketplaces. Bulk wholesalers stage freight in Cogsgate, Precarious, and The Stores, while Crown tariff offices collect Brelish customs duties and annual taxes.",
    prices: [
      ["The Bazaar daily booth permit (Middle Dura)", "3 copper crowns"],
      ["Tavick's Market daily booth permit (Middle Tavick's)", "1 silver sovereign"],
      ["North Market daily booth permit (Lower Northedge)", "3 silver sovereigns"],
      ["Tradefair daily booth permit (Middle Central)", "1 galifar"],
      [
        "Commercial storefronts (small / midsize / marble luxury)",
        "200–800 / 2,000–8,000 / 4,000–32,000 galifars"
      ]
    ],
    districtIds: [
      "the-bazaar",
      "tavicks-market",
      "north-market",
      "tradefair",
      "cogsgate",
      "grayflood",
      "precarious",
      "warden-towers"
    ],
    scotRef: {
      chapter: "Ch. 1: A Visitor's Guide",
      section: "Commerce, Marketplace Permits & Paying Taxes",
      pages: "12, 22, 24–25",
      shortLabel: "SCoT pp. 12, 22, 24–25",
      ledgerLabel: "Ch. 1, pp. 12, 22, 24–25",
      label: "SCoT Ch. 1, pp. 12, 22, 24–25 (Commerce, Marketplace Permits & Paying Taxes)",
      catKey: "market"
    }
  },
  {
    id: "magic-antiquities",
    title: "Antiquities, Arcana & Sky-Safety",
    tag: "Arcane & Relics",
    page: "Relics & Arcana",
    summary: "Browse Xen'drik relics at Morgrave's Dezina Museum or six rival dealers atop Thurias Tower (\"Little Xen'drik\") in Seventh Tower. Everbright craftsmen buy salvaged gear most readily, while Platinum Heights hosts Aurora Gallery auctions. Major miracles and resurrection magic cannot simply be bought over the counter.",
    prices: [
      ["Minor hedge-charms & practical blessings", "5–20 galifars"],
      ["Specialized warding & arcane services", "60–240 galifars"],
      ["Rare divinations & high craft commissions", "280–800 galifars"],
      ["Civic feather-fall rescue bounty (paid by Sharn)", "25 galifars"]
    ],
    districtIds: ["everbright", "platinum-heights", "seventh-tower", "university-district", "clifftop", "deathsgate"],
    scotRef: {
      chapter: "Ch. 1, Ch. 2 & Ch. 6",
      section: "Antiquities, Magic Items, Spellcasting & Sky-Safety",
      pages: "12, 22–24, 36, 161",
      shortLabel: "SCoT pp. 12, 22–24, 161",
      ledgerLabel: "Ch. 1, pp. 12, 22–24 & Ch. 6, p. 161",
      label: "SCoT Ch. 1, pp. 12, 22–24 & Ch. 6, p. 161 (Antiquities, Magic Items, Spellcasting & Sky-Safety)",
      catKey: "magic"
    }
  },
  {
    id: "healing-worship",
    title: "House Jorasco Clinics, Shrines & Pilgrimage",
    tag: "Healing & Faith",
    page: "Faith & Care",
    summary: "Jorasco clinics operate across middle-class neighborhoods, anchored by the Great Healing Hall in Dragon Towers. Devout clergy of the Sovereign Host, Silver Flame, Undying Court, and Path of Light view major miracles as sacred gifts requiring worthy spiritual service rather than coin alone.",
    prices: [
      ["Everyday healing & Jorasco clinics", "Middle-class wards & Dragon Towers"],
      ["Sovereign Host Pilgrimages", "Korranath, Great Hall of Aureon, Pool of Onatar's Tears"],
      ["Silver Flame / Undying Court / Path of Light", "Shrine of Fathen (North Market), Shae Lias, Overlook"]
    ],
    districtIds: [
      "dragon-towers",
      "sovereign-towers",
      "north-market",
      "overlook",
      "shae-lias",
      "blackbones",
      "khybers-gate",
      "university-district"
    ],
    scotRef: {
      chapter: "Ch. 1: A Visitor's Guide",
      section: "Healing, Pilgrimage Destinations & Worship",
      pages: "20–22, 24",
      shortLabel: "SCoT pp. 20–22, 24",
      ledgerLabel: "Ch. 1, pp. 20–22, 24",
      label: "SCoT Ch. 1, pp. 20–22, 24 (Healing, Pilgrimage Destinations & Worship)",
      catKey: "temple"
    }
  },
  {
    id: "comms-news",
    title: "Messages, Gargoyle Couriers & The Sharn Inquisitive",
    tag: "Post & Press",
    page: "Communications",
    summary: "Twenty-six House Sivis speaking-stone stations anchor citywide and continental dispatches, challenged locally by 80 House Orien couriers and House Vadalis's 18 gargoyle couriers out of The Bazaar. The weekly Sharn Inquisitive, edited by Haftak ir'Clarn, hits the streets every Sul.",
    prices: [
      ["House Orien overland mail / unmarked city runner", "1 crown/mile / 5 crowns"],
      ["House Orien marked courier / urgent teleport dispatch", "1–25 galifars / 300+ galifars"],
      [
        "House Sivis Speaking Stone / + Street hand delivery",
        "5 galifars/page (plus 15 sovereigns hand delivery)"
      ],
      ["House Sivis Whispering Wind (22 words) / Sending", "50 / 250 galifars (Dragon Towers only)"],
      ["House Vadalis gargoyle courier", "5 galifars (plus 1 galifar/mile outside city)"],
      ["Sharn Inquisitive annual subscription", "3 galifars/year (weekly on Sul)"]
    ],
    districtIds: ["dragon-towers", "the-bazaar", "university-district", "azure", "korranath", "terminus"],
    scotRef: {
      chapter: "Ch. 1: A Visitor's Guide",
      section: "Communication & Keeping Up with the News",
      pages: "12–13, 22",
      shortLabel: "SCoT pp. 12–13, 22",
      ledgerLabel: "Ch. 1, pp. 12–13, 22",
      label: "SCoT Ch. 1, pp. 12–13, 22 (Communication & Keeping Up with the News)",
      catKey: "guild"
    }
  },
  {
    id: "entertainment",
    title: "Theaters, Dining Clubs & Explorer Guilds",
    tag: "Nightlife & Stages",
    page: "Stages & Society",
    summary: "Menthis Plateau runs dusk to dawn from bawdy Torchfire up to Smoky Towers and the Sharn Opera House—with critics buzzing over playwright Luca Syara at Downstairs' Diamond Theater. Adventurers mingle at rival guilds in Clifftop and Deathsgate or private upper-ward dining clubs.",
    prices: [
      ["Ten Torches (Torchfire) / Diamond Theater (Downstairs)", "6 crowns / 9 crowns per seat"],
      ["Gailan's dinner & show / Smoky Towers dinner theater", "32 crowns / 45 crowns"],
      ["Classic Theater (Smoky Towers) / Kavarrah Concert Hall", "30 crowns / 24 sovereigns (Opera 22)"],
      ["Clifftop Guild / Deathsgate Guild annual dues", "13 / 12 galifars per year"],
      ["Private Dining Club annual dues", "8 (Dura) – 25 galifars/yr (Skyway)"]
    ],
    districtIds: [
      "torchfire",
      "downstairs",
      "smoky-towers",
      "university-district",
      "deniyas",
      "firelight",
      "clifftop",
      "deathsgate",
      "ambassador-towers"
    ],
    scotRef: {
      chapter: "Ch. 1: A Visitor's Guide",
      section: "Companionship, Entertainment & Stages",
      pages: "14, 17–18",
      shortLabel: "SCoT pp. 14, 17–18",
      ledgerLabel: "Ch. 1, pp. 14, 17–18",
      label: "SCoT Ch. 1, pp. 14, 17–18 (Companionship, Entertainment & Stages)",
      catKey: "landmark"
    }
  },
  {
    id: "travel-xendrik",
    title: "Skycoaches, City Guides & Passage to Xen'drik",
    tag: "Transit & Voyages",
    page: "Urban Transit",
    summary: "Hailed from public balconies, Terminus, Cliffside, or Lyrandar's Airship Tower, skycoaches fly across Sharn for 1 silver sovereign per mile (airships do not fly to Xen'drik). Cliffside captains with sahuagin contacts sail 1,500 miles to Stormreach, while Wharf Watch officers require Letters of Marque for relic cargo.",
    prices: [
      ["Skycoach standard city fare", "1 sovereign/mile (~2–6 sovereigns ward-to-ward)"],
      ["Ordinary city guide / Ambassador Towers escort-guide", "1 sovereign/day / 25 sovereigns/day"],
      ["House Tharashk Xen'drik guide (unmarked / marked)", "1 / 3 galifars per day"],
      [
        "Voyage to Stormreach (Sail / Lyrandar wind-galleon / Elemental Galleon)",
        "300 galifars (~1 mo) / 1,500 (11d) / 3,000 (3–4d)"
      ],
      ["Wharf Watch Letter of Marque (1 year, single region)", "500 galifars"]
    ],
    districtIds: [
      "ships-towers",
      "grayflood",
      "terminus",
      "highest-towers",
      "clifftop",
      "dragon-towers",
      "ambassador-towers",
      "little-plains"
    ],
    scotRef: {
      chapter: "Ch. 1 & Ch. 4",
      section: "Gateway to Xen'drik, Transportation & Letters of Marque",
      pages: "19–20, 24, 129",
      shortLabel: "SCoT pp. 19–20, 24, 129",
      ledgerLabel: "Ch. 1, pp. 19–20, 24 & Ch. 4, p. 129",
      label: "SCoT Ch. 1, pp. 19–20, 24 & Ch. 4, p. 129 (Gateway to Xen'drik, Transportation & Letters of Marque)",
      catKey: "transit"
    }
  },
  {
    id: "inquisitives-law",
    title: "Inquisitives, Barristers & Municipal Archives",
    tag: "Courts & Sleuths",
    page: "Legal & Records",
    summary: "Tharashk Finders' Guild agencies (Dragon Towers, Deathsgate, Underlook, Warden Towers) track missing persons alongside independent sleuths. Practical advocates serve Clifftop and Deathsgate, elite Sivis-linked barristers sit in Dava Gate, and vital deeds are filed in Highest Towers' City Archive.",
    prices: [
      ["Inquisitive daily retainer", "1–2 galifars/day (+ expenses)"],
      ["Advocate / Senior Dava Gate barrister", "1–5 galifars/day | 10–17+ galifars/day"],
      ["Divination case assistance (object / person scrying)", "60–280+ galifars"]
    ],
    districtIds: [
      "deathsgate",
      "underlook",
      "warden-towers",
      "dragon-towers",
      "clifftop",
      "dava-gate",
      "highest-towers",
      "university-district"
    ],
    scotRef: {
      chapter: "Ch. 1 & Ch. 4",
      section: "Find Someone, Legal Aid, Research & Courts",
      pages: "19, 22–23, 132",
      shortLabel: "SCoT pp. 19, 22–23, 132",
      ledgerLabel: "Ch. 1, pp. 19, 22–23 & Ch. 4, p. 132",
      label: "SCoT Ch. 1, pp. 19, 22–23 & Ch. 4, p. 132 (Find Someone, Legal Aid, Research & Courts)",
      catKey: "watch"
    }
  },
  {
    id: "shadow-trade",
    title: "Shadow Markets & Contraband Rumors",
    tag: "Underworld Rumor",
    page: "Black Market",
    summary: "Street rumor says anything banned under Brelish law—forged papers, discreet spellcraft, dreamlily, dragon's blood, absentia, or a new face at Dragoneyes' Shifting Hall—can be bought down below. Forged Letters of Marque draw a 1,000-galifar fine and permanent Wharf Watch blacklisting.",
    prices: [
      ["Fence stolen goods / Hire burglary", "15%–20% of value"],
      ["Forged Travel / ID / Letter of Marque (black market)", "5 / 10 / 25 galifars"],
      ["Rumored Tyrants new identity (Shifting Hall)", "500–5,000+ galifars"],
      ["Illicit substances: Dreamlily / Absentia / Dragon's Blood", "1 / 200 / 240–1,200 galifars"]
    ],
    districtIds: ["dragoneyes", "callestan", "khybers-gate", "fallen", "tumbledown", "sharns-welcome"],
    scotRef: {
      chapter: "Ch. 1 & Ch. 4",
      section: "Criminal Purposes, Hiding & Contraband Law",
      pages: "14–15, 21, 129",
      shortLabel: "SCoT pp. 14–15, 21, 129",
      ledgerLabel: "Ch. 1, pp. 14–15, 21 & Ch. 4, p. 129",
      label: "SCoT Ch. 1, pp. 14–15, 21 & Ch. 4, p. 129 (Criminal Purposes, Hiding & Contraband Law)",
      catKey: "underworld"
    }
  }
];

export const CULTURAL_COMMUNITIES: CulturalCommunity[] = [
  {
    id: "dwarf",
    name: "Dwarves & Mror Clans",
    pop: "35,000 (~17% — 2nd largest)",
    color: "#f97316",
    page: "SCoT pp. 26, 56, 82, 120",
    summary: "Only ~7% live in distinct dwarf districts (Highhold in Upper Dura and Holdfast in Middle Northedge). Most dwarves are integrated citywide—especially Kundarak bankers and financiers in Upper Central's Mithral Tower and Korranath, plus Brelish smiths and Mror expatriates.",
    districtIds: ["highhold", "holdfast", "mithral-tower", "korranath", "tavicks-market"]
  },
  {
    id: "halfling",
    name: "Halflings (Talenta & Brelish)",
    pop: "22,000 (~9%)",
    color: "#22c55e",
    page: "SCoT pp. 18, 26, 121",
    summary: "Roughly 8% dwell in Little Plains, built in stone reminiscent of Gatherhold where glidewing dinosaurs and Talenta customs like Rider's Rest thrive. Most halflings live across Sharn's inn and tavern wards—while rumors link prominent families in Little Plains and Lower Dura to the Boromar Clan.",
    districtIds: ["little-plains", "underlook", "callestan", "ambassador-towers"]
  },
  {
    id: "goblinoid",
    name: "Goblinoids & Darguul Kin",
    pop: "20,000 (~9%)",
    color: "#ef4444",
    page: "SCoT pp. 26, 61, 119",
    summary: "Many Sharn goblins descend from lineages living beneath the cliffs since ancient Dhakaani Ja'Shaarat over 1,000 years ago, joined recently by towering Darguun bugbear and hobgoblin immigrants concentrated around Malleon's Gate, Lower Dura, Ashblack, and Khyber's Gate.",
    districtIds: ["malleons-gate", "oldkeep", "gate-of-gold", "ashblack", "khybers-gate"]
  },
  {
    id: "gnome",
    name: "Gnomes & Zil Scholars",
    pop: "17,000 (~8%)",
    color: "#a855f7",
    page: "SCoT pp. 26, 67, 122",
    summary: "Around a tenth inhabit Den'iyas in Upper Menthis, a hub of jewelers, illusionists, and Zil scribes, while many more anchor Morgrave University, Menthis's theaters, and House Sivis's great message hall in Dragon Towers.",
    districtIds: ["deniyas", "university-district", "dragon-towers", "smoky-towers"]
  },
  {
    id: "elf",
    name: "Elves (Aereni & Valenar)",
    pop: "13,000 (~7%)",
    color: "#14b8a6",
    page: "SCoT pp. 26, 81, 115, 122",
    summary: "About 11% live in Shae Lias (Upper Northedge)—an elegant wood-scented enclave trading in Aereni densewood and bronzewood—alongside House Phiarlan artisans in Dragon Towers and diplomatic houses.",
    districtIds: ["shae-lias", "dragon-towers", "ambassador-towers", "oak-towers"]
  },
  {
    id: "shifter",
    name: "Shifters & Hrazhak Players",
    pop: "8,500 (~4%)",
    color: "#84cc16",
    page: "SCoT pp. 27, 84–85",
    summary: "Sharn's shifter folk gather around Lower Northedge's North Market, Longstairs, and High Hope, cheering 7-on-7 hrazhak contests, and tensions flare every 25 Barrakas when Silver Flame pilgrims march to the Shrine of Fathen.",
    districtIds: ["north-market", "longstairs", "high-hope", "the-bazaar"]
  },
  {
    id: "changeling",
    name: "Changelings & Travelers",
    pop: "6,500 (~3%)",
    color: "#94a3b8",
    page: "SCoT pp. 27, 94, 154",
    summary: "Most live quietly in Dragoneyes (Lower Tavick's) and Callestan, where changeling brokers run inns and trade in street secrets.",
    districtIds: ["dragoneyes", "callestan", "underlook"]
  },
  {
    id: "cyre",
    name: "Cyran Displaced & Refugees",
    pop: "Large post-Mourning diaspora",
    color: "#64748b",
    page: "SCoT pp. 27, 73, 95, 116",
    summary: "High Walls in Lower Tavick's confines thousands of Cyran war refugees behind locked gates and Watch patrols, while wealthier Cyran exiles populate Middle Menthis (Smoky Towers & Warden Towers) and keep a beleaguered consulate near Ambassador Towers.",
    districtIds: ["high-walls", "smoky-towers", "warden-towers", "ambassador-towers"]
  },
  {
    id: "karrnath",
    name: "Karrnathi Expatriates",
    pop: "Significant minority",
    color: "#dc2626",
    page: "SCoT pp. 18, 92, 119",
    summary: "Centered in Graywall (Middle Tavick's Landing), home to hearty Karrnathi taverns like The Bloody Mug and Slogar's and prominent Karrns across Ocean View and Middle Menthis.",
    districtIds: ["graywall", "ocean-view", "ambassador-towers", "little-barrington"]
  },
  {
    id: "kalashtar",
    name: "Kalashtar & Adarans",
    pop: "1,600 (~1%)",
    color: "#818cf8",
    page: "SCoT pp. 18, 22, 57, 120",
    summary: "Centered in Overlook (Upper Dura), home to Adaran humans, the Shrine of il-Yannah, The Gathering Light restaurant, and Enlightened Havakhad—whom Path of Light pilgrims travel across Khorvaire to consult.",
    districtIds: ["overlook", "seventh-tower"]
  },
  {
    id: "warforged",
    name: "Emancipated Warforged",
    pop: "1,500 (~1%)",
    color: "#06b6d4",
    page: "SCoT pp. 27, 100",
    summary: "Freed by the 996 YK Treaty of Thronehold, most work the grueling foundries of Ashblack and Blackbones—gathering at The Red Hammer tavern in Blackbones or unloading freight up in Cogsgate.",
    districtIds: ["blackbones", "ashblack", "cogsgate", "fallen"]
  },
  {
    id: "droaam",
    name: "Droaam Monstrous Immigrants",
    pop: "2,500+ monstrous kin",
    color: "#fb7185",
    page: "SCoT pp. 27, 63, 101, 119",
    summary: "Ogres, minotaurs, gnolls, and harpies live and do heavy labor in Khyber's Gate, Fallen, and the Lower Dura docks—gathering around inns like Shamukaar and the shattered ruins of Fallen.",
    districtIds: ["khybers-gate", "fallen", "tumbledown", "malleons-gate"]
  }
];

export const COMMUNITY_BY_ID: Record<string, CulturalCommunity> = Object.fromEntries(
  CULTURAL_COMMUNITIES.map((c) => [c.id, c]),
);

export const CANON_RUMORS: CanonRumor[] = [
  {
    districtIds: ["brilliant", "azure"],
    source: "High Society Whisper",
    text: "People at Tain Manor still murmur that Lord Dalian ir'Tain II never drowned off Xen'drik—some swear he sails as a pirate, sits in a sahuagin cage, or rules a jungle realm.",
    page: "SCoT p. 86"
  },
  {
    districtIds: ["brilliant"],
    source: "Street Rumor",
    text: "Diners say Cloud Dragon proprietor Kathya Morn is the warmest host on Skyway—though sharp-eyed guests wonder how she knows half the city's back-alley rumors.",
    page: "SCoT p. 86"
  },
  {
    districtIds: ["azure"],
    source: "Dinner-Club Talk",
    text: "Everyone praises Azure Gateway's cloud-top tables and Ghallanda-purified fare, though nobody agrees who actually owns the place behind closed doors.",
    page: "SCoT p. 85"
  },
  {
    districtIds: ["highest-towers", "korranath", "ambassador-towers"],
    source: "Sharn Inquisitive",
    text: "Word around Sun Tower is that Lord Mayor Cathan ir'Demell dismisses unannounced callers on sight unless you arrive with a Citadel officer, a councilor's letter, or a rich gift.",
    page: "SCoT p. 38"
  },
  {
    districtIds: ["highest-towers", "platinum-heights"],
    source: "Guild Gossip",
    text: "Gossip in the Wayfinder halls claims Boromar agents quietly steer votes on the City Council while the old Sixty Families refuse to treat with secret cabals.",
    page: "SCoT pp. 42, 86"
  },
  {
    districtIds: ["korranath", "platinum-heights"],
    source: "Merchant Talk",
    text: "Collector chatter holds that the Aurora Gallery fetches double the coin for rare relics—if you don't ask where its bidders come from.",
    page: "SCoT pp. 22, 42"
  },
  {
    districtIds: ["dragon-towers", "the-bazaar"],
    source: "Street Rumor",
    text: "House Orien couriers grumble that House Vadalis's eighteen new gargoyle flyers out of The Bazaar are stealing rush dispatches right off the skybridges.",
    page: "SCoT p. 13"
  },
  {
    districtIds: ["dragon-towers"],
    source: "Tavern Talk",
    text: "Porters in Dragon Towers whisper that Baron Merrix d'Cannith still runs secret test-forges deep below the city regardless of Thronehold treaties.",
    page: "SCoT p. 45"
  },
  {
    districtIds: ["boldreis-hearth", "olladras-kitchen"],
    source: "Tavern Talk",
    text: "Regulars at Ellfate's whisper that if someone goes missing in Lower Central, ask Kielsten Marquan—the ex-Citadel agent supposedly trades odd favors out of his parlor.",
    page: "SCoT pp. 48–49"
  },
  {
    districtIds: ["university-district", "deniyas", "seventh-tower"],
    source: "Sharn Inquisitive",
    text: "Students on the Commons swap tales that Morgrave Dean Larrian ir'Morgrave cares far more about beating rivals to Xen'drik loot than delivering lectures.",
    page: "SCoT pp. 17, 68"
  },
  {
    districtIds: ["university-district", "seventh-tower"],
    source: "Student Gossip",
    text: "Street talk around the Great Hall of Aureon says Flamewind the sphinx answers only bold questions with riddles, while Thurias Tower's six \"Little Xen'drik\" dealers try to outbid one another daily.",
    page: "SCoT pp. 12, 68–69"
  },
  {
    districtIds: ["downstairs", "smoky-towers", "torchfire"],
    source: "Theater Buzz",
    text: "All Menthis is betting which Upper Menthis playhouse will poach young playwright Luca Syara once her contract at the Diamond Theater expires—while Smoky Towers' Classic Theater refuses to stage anything written since the Last War.",
    page: "SCoT pp. 17–18"
  },
  {
    districtIds: ["torchfire"],
    source: "Tavern Talk",
    text: "Patrons at Gailan's swear the owner has been promising new cooks and a grand wine cellar for years—just stay for the performers before they jump to Smoky Towers.",
    page: "SCoT p. 17"
  },
  {
    districtIds: ["everbright"],
    source: "Shopkeeper Talk",
    text: "Word among wand-peddlers is that Everbright dealers buy used salvage no questions asked—unlike the snobs up in Platinum Heights or Seventh Tower.",
    page: "SCoT p. 22"
  },
  {
    districtIds: ["little-plains"],
    source: "Street Rumor",
    text: "Every month or so, House Ghallanda hosts a heroes' feast right in Little Plains' open plaza, just steps from Councilor Caskar Halavik—who locals swear knows half the clan bosses in Menthis.",
    page: "SCoT pp. 16, 72"
  },
  {
    districtIds: ["clifftop", "deathsgate"],
    source: "Tavern Talk",
    text: "Drinks at the Drunken Dragon inevitably turn into bragging against the Deathsgate Guild—Clifftop prides itself on turning down bloody jobs Deathsgate gladly signs.",
    page: "SCoT pp. 14, 52"
  },
  {
    districtIds: ["overlook"],
    source: "Pilgrim Whisper",
    text: "Pilgrims arriving at Overlook say Enlightened Havakhad can look straight through a traveler's doubts—and Adaran exiles watch closely for strangers bearing Riedran silver.",
    page: "SCoT pp. 22, 57"
  },
  {
    districtIds: ["the-bazaar", "callestan", "tumbledown", "precarious"],
    source: "Street Rumor",
    text: "Pickpockets in Dura gripe that any independent who forgets the Boromar Clan's 10% tribute wakes up dangling over a chasm—yet lately Daask thugs have been raiding their corners.",
    page: "SCoT pp. 14, 62"
  },
  {
    districtIds: ["callestan"],
    source: "Tavern Talk",
    text: "Waiters at the Broken Anvil and Cracked Mirror whisper that the Watch looks away whenever Silvermist sends halflings down the alley, so long as silver hits the sergeant's palm.",
    page: "SCoT pp. 62, 128"
  },
  {
    districtIds: ["hareths-folly"],
    source: "Crowd Chants",
    text: "Wagers fly all year at Hareth's Folly over whether Councilor Hruit's giant owl or an exotic skyblade flyer will sweep the next Race of Eight Winds.",
    page: "SCoT p. 33"
  },
  {
    districtIds: ["fallen"],
    source: "Superstitious Whisper",
    text: "Old hands warn travelers not to wander Fallen after dusk—ever since the Glass Tower fell on 9 Olarune 918 YK, mad Ravers haunt the shattered stones where the Watch won't tread.",
    page: "SCoT pp. 32, 62"
  },
  {
    districtIds: ["malleons-gate"],
    source: "Dockside Rumor",
    text: "Word near Malleon's Gate says Darguun bugbear boss Margaash handles rough mercenary contracts—while few Watch captains dare ask what altars sit down those tunnels.",
    page: "SCoT pp. 63, 119"
  },
  {
    districtIds: ["north-market", "longstairs", "high-hope"],
    source: "Street Rumor",
    text: "Shifters around North Market tense up before 25 Barrakas—pilgrims crowding Fathen's Shrine still revive old lycanthrope accusations, while rumors persist of wererats hiding at The Rat's Nest.",
    page: "SCoT pp. 22, 84–85"
  },
  {
    districtIds: ["shae-lias", "oak-towers"],
    source: "Artisan Talk",
    text: "Woodworkers at The Oaks boast their Aereni bronzewood carvings rival Aerenal itself—though outsiders notice visitors rarely catch a glimpse behind Mayne Jhaelian's solemn doors.",
    page: "SCoT pp. 26, 81"
  },
  {
    districtIds: ["twelve-pillars", "copper-arch", "ocean-view", "silvergate", "pinnacle", "sunrise", "dalans-refuge"],
    source: "Traveler Warning",
    text: "Visitors warn that Upper Tavick's guards are the only Watch in Sharn who truly refuse bribes—bring 5 galifars for a weapon seal, 10 galifars for spell permits, and crisp attire before reaching Twelve Pillars.",
    page: "SCoT p. 87"
  },
  {
    districtIds: ["silvergate"],
    source: "Shopper Talk",
    text: "Clerks joke that everything in Silvergate costs 5% extra just for the privilege of shopping under the Deneith Blademarks' gaze.",
    page: "SCoT p. 89"
  },
  {
    districtIds: ["ocean-view"],
    source: "Neighborhood Gossip",
    text: "Neighbors near The Gray House say its eccentric Karrnathi mistress never steps into noon sunlight—some even spin wild tales calling her a vampire.",
    page: "SCoT p. 88"
  },
  {
    districtIds: ["graywall"],
    source: "Tavern Talk",
    text: "Karrnathi veterans drinking at The Bloody Mug insist Slogar's stew has gotten strangely good—while lowering their voices whenever anyone mentions the House of Hazal.",
    page: "SCoT pp. 92, 119"
  },
  {
    districtIds: ["high-walls"],
    source: "Refugee Talk",
    text: "Displaced Cyrans in High Walls swap fading rumors of survivors inside the Mournland—and complain that Deneith sentries lock the gates faster than any thief.",
    page: "SCoT pp. 95, 116"
  },
  {
    districtIds: ["dragoneyes"],
    source: "Tavern Talk",
    text: "Word in Dragoneyes' taverns is that if you pay the right broker enough gold down the Street of Eyes, a changeling can craft you a brand-new face and fresh Sivis papers—then burn the ledger.",
    page: "SCoT pp. 21, 131"
  },
  {
    districtIds: ["terminus", "wroanns-gate"],
    source: "Gatekeeper Chatter",
    text: "Newly arrived rail passengers get swarmed by 1-sovereign city guides before the Watch finishes checking papers—while Commander Iyanna ir'Talan's crackdown keeps Tavick's guards strictly by the book.",
    page: "SCoT p. 96"
  },
  {
    districtIds: ["ships-towers", "grayflood", "sharns-welcome", "mud-caves"],
    source: "Dockside Rumor",
    text: "Wharf hands at Grayflood mutter that half the Stormreach-bound ships slip past the Wharf Watch's 500-galifar Letter of Marque inspection by dropping contraband overboard near Mud Caves.",
    page: "SCoT p. 129"
  },
  {
    districtIds: ["dragon-crypts", "haldens-tomb"],
    source: "Cryptkeeper Warning",
    text: "Grave-wardens warn every visitor crossing the cliff bridges: the instant you pass the ridge, Syrania's magic dies—your feather fall tokens are your own responsibility and skycoaches won't fly.",
    page: "SCoT p. 103"
  },
  {
    districtIds: ["ashblack", "blackbones", "khybers-gate"],
    source: "Foundry Talk",
    text: "Warforged in Blackbones trade rumors over mugs of oil at The Red Hammer about preachers from the Mournland's Lord of Blades—while nearby forge crews brag The Lava Pit serves the best Marches barbecue below Middle City.",
    page: "SCoT pp. 15, 100"
  },
  {
    districtIds: ["khybers-gate", "the-sewers", "the-depths"],
    source: "Cogs Whisper",
    text: "Down below the Watch's beat, goblin traders at Shamukaar warn strangers not to wander unescorted toward the Sealed Ruins or ask what Daask's monsters haul up in their crates.",
    page: "SCoT pp. 14, 101"
  }
];

export const REGION_FALLBACK_RUMORS: Record<RegionName, RegionRumor[]> = {
  Skyway: [
    {
      source: "City Chitchat",
      text: "Commoners down below joke that Skyway's cloud-parks hold so much illusion-sculpted mist and purified food that residents forget it ever rains in the Lower City.",
      page: "SCoT pp. 15, 85"
    },
    {
      source: "Skycoach Talk",
      text: "Coach drivers complain only large winged mounts get stabled up top, so most tourists pay steep fares just to peer down through the frozen pool at Cloudpool Park.",
      page: "SCoT pp. 24, 86"
    }
  ],
  "Central Plateau": [
    {
      source: "Coffeehouse Talk",
      text: "Residents repeat the local maxim that \"the Dragonmarked Houses in Dragon Towers really run Sharn,\" while council aides hurry between Sun Tower and Korranath.",
      page: "SCoT pp. 38, 45"
    },
    {
      source: "Street Talk",
      text: "Pedestrians along Central's walled bridges keep clear of Citadel agents—rumor says the Citadel can pull any treason or espionage case straight out of Watch hands.",
      page: "SCoT p. 130"
    }
  ],
  Dura: [
    {
      source: "Bridge Gossip",
      text: "Merchants heading down to Dura double-check their coin purses; locals say a thief cuts a purse every minute—while Boromar collectors demand their 10% tribute.",
      page: "SCoT pp. 14, 128"
    },
    {
      source: "Tavern Talk",
      text: "Old-timers boast Dura is Sharn's true first quarter, built straight over the goblin ruins of Ja'Shaarat long before Upper Central raised its marble spires.",
      page: "SCoT pp. 28, 51"
    }
  ],
  "Menthis Plateau": [
    {
      source: "Street Talk",
      text: "In Menthis, everyone from Morgrave students to Talenta halflings swaps reviews of tonight's plays—and gossips over Haftak ir'Clarn's latest editorial in the Sharn Inquisitive.",
      page: "SCoT pp. 17, 22, 66"
    },
    {
      source: "Traveler Lore",
      text: "Locals brag you can eat halfling, gnome, elf, Karrnathi, or even Riedran food within two skybridges of the University Commons.",
      page: "SCoT p. 15"
    }
  ],
  Northedge: [
    {
      source: "Neighbor Talk",
      text: "Compared to bustling central plateaus, Northedge folk pride themselves on calm bridges, tight-knit townhouses, and low street crime—except when Silver Flame fever hits North Market.",
      page: "SCoT pp. 10, 78"
    },
    {
      source: "Street Talk",
      text: "Many Brelish families here prefer keeping shutters barred against outsiders after dark, leaving most lively trade to North Market below.",
      page: "SCoT pp. 78, 84"
    }
  ],
  "Tavick's Landing": [
    {
      source: "Station Talk",
      text: "Since Commander Iyanna ir'Talan purged corrupt sergeants, travelers say Tavick's Landing guards are the one garrison you shouldn't try to bribe—especially near Upper Tavick's checkpoints.",
      page: "SCoT pp. 87, 128"
    },
    {
      source: "Caravan Gossip",
      text: "Newcomers stepping off the lightning rail at Terminus joke it takes an hour to get anywhere in Sharn until you learn the lift shafts or wave down a 1-sovereign skycoach.",
      page: "SCoT p. 24"
    }
  ],
  Cliffside: [
    {
      source: "Dockside Talk",
      text: "Captains in Cliffside warn newcomers that a few galifars still buy a Daggerwatch sergeant's silence on the piers—unless the Wharf Watch catches you hauling Xen'drik relics without a 500-galifar Letter of Marque.",
      page: "SCoT p. 129"
    },
    {
      source: "Sailor Gossip",
      text: "River rats say only captains with sahuagin contacts survive Shargon's Teeth cleanly on the month-long sail south to Stormreach.",
      page: "SCoT p. 19"
    }
  ],
  "City of the Dead": [
    {
      source: "Gate Talk",
      text: "Bridge-guards remind mourners and sightseers alike that Syrania's buoyant lift ends past the cliff wall—skycoaches will not cross over the dragon-carved tombs.",
      page: "SCoT p. 103"
    }
  ],
  "The Cogs": [
    {
      source: "Forge Whisper",
      text: "Foundry workers say only the Watch stations near the sewer purification stones ever show a badge down here—below that, House Cannith guards Ashblack and anything goes in Khyber's Gate.",
      page: "SCoT pp. 99–101"
    }
  ]
};
