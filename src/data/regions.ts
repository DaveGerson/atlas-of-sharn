/* ==========================================================================
 * Atlas of Sharn — Regions, Palettes, Ward Stat Blocks & Region Lore
 * Source: Sharn: City of Towers (Wizards of the Coast, 2004 — Keith Baker & James Wyatt).
 * Generated from the legacy single-file atlas datasets; every canonical detail is shown openly.
 * ========================================================================== */

import type { RegionLore, RegionMeta, RegionName, SocialClass, WardStat, WatchLevel } from '../types/atlas';

export const REGION_META: Record<RegionName, RegionMeta> = {
  Skyway: {
    code: "S",
    textCol: "#ffffff",
    color: "#0284c7",
    stroke: "#0369a1",
    desc: "Floating cloud-islands sustained by Syrania's manifest zone."
  },
  "Central Plateau": {
    code: "C",
    textCol: "#ffffff",
    color: "#c98a12",
    stroke: "#9a671f",
    desc: "Walled civic, financial, and diplomatic mountain at Sharn's heart."
  },
  Dura: {
    code: "D",
    textCol: "#ffffff",
    color: "#c81e3a",
    stroke: "#9f1239",
    desc: "Oldest, largest western quarter bridging port commerce and rugged slums."
  },
  "Menthis Plateau": {
    code: "M",
    textCol: "#ffffff",
    color: "#7c3aed",
    stroke: "#6d28d9",
    desc: "Cosmopolitan hub of entertainment, Morgrave University, and arcane craft."
  },
  Northedge: {
    code: "N",
    textCol: "#ffffff",
    color: "#0d9466",
    stroke: "#047857",
    desc: "Quiet, predominantly residential northern plateau from spires to apartments."
  },
  "Tavick's Landing": {
    code: "T",
    textCol: "#ffffff",
    color: "#0891b2",
    stroke: "#0e7490",
    desc: "Eastern land-trade gateway, lightning rail terminus, and walled estates."
  },
  Cliffside: {
    code: "F",
    textCol: "#ffffff",
    color: "#0f766e",
    stroke: "#115e59",
    desc: "Waterfront docks, cliff-face towers, and caves overlooking the Dagger River."
  },
  "City of the Dead": {
    code: "X",
    textCol: "#ffffff",
    color: "#57534e",
    stroke: "#44403c",
    desc: "Ancient necropolis beyond the northern cliffs, outside Syrania's magic."
  },
  "The Cogs": {
    code: "G",
    textCol: "#ffffff",
    color: "#c2410c",
    stroke: "#9a3412",
    desc: "Volcanic subterranean industrial foundries, sewers, and sealed ancient ruins."
  }
};

export const CLASS_COLORS: Record<SocialClass, string> = {
  Aristocratic: "#0284c7",
  Wealthy: "#b8820b",
  "Upper-Middle": "#65a30d",
  Middle: "#059669",
  Working: "#d97706",
  Poor: "#dc2626",
  Squalid: "#991b1b",
  Industrial: "#c2410c",
  Uninhabited: "#57534e"
};

export const WATCH_COLORS: Record<WatchLevel, string> = {
  Elite: "#0284c7",
  Heavy: "#059669",
  Moderate: "#b8820b",
  Corrupt: "#d97706",
  Light: "#dc2626",
  None: "#991b1b"
};

/** Canonical ward stat blocks (SCoT Ch. 2 — all 20 wards). */
export const WARD_STATS: Record<string, WardStat> = {
  "Upper Central Plateau": {
    population: "8,400",
    social: "Upper class",
    character: "Upscale downtown, bustling and frenetic. Home to Sharn's civic seat, Korranath & Korran-Thiven finance hubs, luxury shops, and wealthy penthouses. Watch Detail: Shared with Central & Northedge (504 guards across shifts).",
    businesses: "Exclusive, exotic, and exceptional",
    personalities: [
      "Lord Mayor Cathan ir'Demell — Chief executive appointed by the City Council in Highest Towers.",
      "Councilor Javan Tomollan — Shrewd Upper Central councilor residing in Mithral Tower; former House Lyrandar agent.",
      "Daphanë d'Kundarak — Warden of the Kundarak Bank of Sharn in Korranath.",
      "Kalphan Riak — High Priest of Kol Korran at the Korranath, banking magnate & Aurum Platinum Concordian.",
      "Hendra ir'Kavay — Influential Upper Central socialite and power broker."
    ]
  },
  "Middle Central Plateau": {
    population: "10,400",
    social: "Middle class (1 upper class district: Ambassador Towers)",
    character: "Bustling and fast-paced downtown housing foreign embassies, the Citadel, Twelve Dragonmarked enclaves, Sword Point Watch HQ, Sovereign cathedrals, and Tradefair.",
    businesses: "Solid, respectable, somewhat overpriced",
    personalities: [
      "Knight-Marshal of the Citadel Sir Banarak Tithon — Commander of the King's Citadel garrison in Sharn.",
      "High Priest of the Sovereign Host Phthaso Mogan — Leader of the Sovereign Host at the Pavilion of the Host.",
      "Archierophant Ythana Morr of the Silver Flame — Corrupt prelate of the Cathedral of the Cleansing Flame.",
      "Merrix d'Cannith — Baron of House Cannith South in Dragon Towers.",
      "Yevgen Torrn — House Tharashk enclave chief in Dragon Towers.",
      "Solia d'Lyrandar, Daphanë d'Kundarak, & Solirion Torralyn d'Sivis.",
      "Thora Tavin — Leader of House Tarkanan (headquartered in Dragon Towers).",
      "Councilor Sorik Senso / Sensos — Veteran Middle Central representative on the City Council."
    ]
  },
  "Lower Central Plateau": {
    population: "11,600",
    social: "Middle class",
    character: "Artistic and eccentric downtown—lower-tier Central neighborhoods filled with inns, eateries, bookstores, galleries, and orderly townhouses.",
    businesses: "Upscale food and lodging, boutiques and galleries",
    personalities: [
      "Councilor Sava Kharisa — Art patron, proprietor of Sava's Gallery in Granite Halls, and pro-independence Lower Central councilor.",
      "Kielsten Marquan — Corrupt former Citadel agent leading the secret Shrine of Zotharr in Boldrei's Hearth.",
      "Ellfate — Proprietor of Ellfate's Eatery at the base of Skysedge Tower in Olladra's Kitchen."
    ]
  },
  "Upper Menthis Plateau": {
    population: "7,800",
    social: "Upper middle class",
    character: "Wealthy and educated, strongly influenced by the presence of Morgrave University. Watch Detail: 450 guards of the Watch across Menthis Plateau (135 on day shift, 158 evening, 157 night).",
    businesses: "Upscale and specialized, including many literate trades",
    personalities: [
      "Councilor Thurik Davandi — Renowned Den'iyas tailor & one of the shrewdest schemers on the City Council.",
      "Master Larrian Morgrave — Chancellor of Morgrave University.",
      "Flamewind — Prophetic oracle dwelling atop Lareth Hall's central steeple.",
      "Dala Arand — Ruthless Upper Menthis figure connected to Morgrave intrigue.",
      "Sonnet — Noted warforged bard active in the University District."
    ]
  },
  "Middle Menthis Plateau": {
    population: "9,000",
    social: "Middle class (1 upper class district: Everbright; 1 lower class district: Little Plains)",
    character: "Racially, ethnically, and economically diverse downtown melting pot—housing Sharn's magic quarter, mainstream theaters, Talenta halfling yurts, and Warden Towers Watch HQ.",
    businesses: "Varied, from posh magic item dealers to run-down general stores",
    personalities: [
      "Councilor Caskar Halavik — Talenta-born Middle Menthis councilor allied with the Boromar Clan.",
      "Thuranne d'Velderan — House Tharashk inquisitive operating out of Warden Towers."
    ]
  },
  "Lower Menthis Plateau": {
    population: "8,400",
    social: "Lower class (2 middle class districts: Center Bridge & Forgelight Towers)",
    character: "Rowdy entertainment district—sleepless theater, casino, bordello, and tavern quarter flanked by two respectable residential districts.",
    businesses: "Seedy but not run-down; theaters, casinos, bordellos, restaurants, and inns",
    personalities: [
      "Councilor Savia Potellas — Lower Menthis councilor and well-guarded Firelight brothel mistress.",
      "Amman Todav — Restaurateur of the Starfire Dragon in Torchfire.",
      "Gailan Uthran — Owner of Torchfire's popular dinner-theater, Gailan's.",
      "Hoas Junter — Impresario of Firelight's illegal monster-fighting arena, The Burning Ring."
    ]
  },
  "Upper Northedge": {
    population: "4,200",
    social: "Upper class",
    character: "Wealthy, but not ostentatious. Calm and peaceful towertop manors and the majority of Sharn's elven population. Watch Detail: Shared with Central Plateau (504 guards).",
    businesses: "Upscale and exotic elven craftwork",
    personalities: [
      "Dantian d'Lyrandar — Wealthy half-elf noble resident of Upper Northedge.",
      "Haras Kant & Ilia Merith — Prominent Crystal Bridge nobles.",
      "Councilor Maza Thadian — Head chef at The Oaks for over 300 years; one of Sharn's oldest elves.",
      "Mayne Jhaelian — Undying Court High Priest tending The Gates of Passage in Shae Lias.",
      "Tanar Mendyrian — Master Aereni arcanist and crafter in Shae Lias."
    ]
  },
  "Middle Northedge": {
    population: "5,400",
    social: "Middle class",
    character: "Peaceful residential area, home to skilled Brelish dwarven crafters, earnest temples, and honest merchants.",
    businesses: "Dwarven and gnomish craftwork, respectable and reliable goods",
    personalities: [
      "Councilor Doran Cantar — Former advocate backed by High Hope's priests of Boldrei; unusually honest in Council politics.",
      "Daca — Pillar of the Community at High Hope's Daca's Watch.",
      "Flamebearer Mazin Tana — Caring Silver Flame cleric of High Hope's Coldflame Keep."
    ]
  },
  "Lower Northedge": {
    population: "6,200",
    social: "Lower middle class",
    character: "A quiet residential area containing a few workhouses and small schools, anchored by North Market and a sizable Eldeen shifter community.",
    businesses: "Solid, sensible goods; basic furniture, clothing, tools, and food",
    personalities: [
      "Councilor Shassa Tarr — Shrewd North Market merchant balancing shifter and Lower Northedge trade interests.",
      "Flamebearer Kaira Faine — Moderate Silver Flame priestess at North Market's Shrine of Fathen the Martyr.",
      "Gaidan d'Ghallanda — Warmhearted host of North Market's The Horse & Hearth inn."
    ]
  },
  "Upper Cogs": {
    population: "6,200",
    social: "Lower class",
    character: "Cramped and dirty industrial area deep beneath Sharn, powered by volcanic heat, geysers, and bound fire elementals. Watch Detail: No Watch garrison; small unit guards only sewer purification chambers.",
    businesses: "Bare essentials for Cog workers",
    personalities: [
      "Councilor Nolan Toranak — Anti-warforged Cogs councilor representing wealthy Upper City foundry owners.",
      "Blue — Co-owner (with Crucible) of Blackbones' Red Hammer Inn for warforged.",
      "Crucible & Smith — Forgemaster & Pool of Onatar's Tears caretaker.",
      "Cavallah — Droaamite Daask master operating from the ruined Temple of the Six in Khyber's Gate.",
      "Chyrassk — Daelkyr-serving mind flayer holding the Citadel of the Closed Circle."
    ]
  },
  "Down Below": {
    population: "Unlisted in official census rolls (sewer clans & sealed ruins)",
    social: "Lawless subterranean ruins & sewers",
    character: "Garbage-chute midden chambers and echoing sewers above the crushed, iron-and-magic-sealed ruins of ancient Ja'Shaarat and Old Sharn.",
    businesses: "None formal (impromptu Rat's Nests in Lower City; Dark Six/Dragon Below relics in UnderSharn)",
    personalities: [
      "Calderus (ancient psionic vampire) — Rules the hidden Servants of Calderus spy network from a deep Undercity crypt.",
      "Kandon — Scarred Grave Diggers clan chief beneath Central Plateau.",
      "Hassht — Dominant warrior of the violent Red Jackals sewer clan beneath Menthis.",
      "Sasca & Quiet Folk — Feral Rats raider (with dire rat Molarc) & peaceful Tavick's goblin scavengers."
    ]
  },
  Skyway: {
    population: "1,200",
    social: "Upper class",
    character: "Floating over a mile aloft on solidified force-clouds within Syrania's manifest zone, Skyway is a serene refuge for Sharn's impossibly wealthy.",
    businesses: "Very exclusive restaurants, hotels, and bespoke trades",
    personalities: [
      "Councilor Evix ir'Marasha — Owner of the Celestial Vista and eloquent Skyway councilor backing Sharn independence.",
      "Lady Celyria ir'Tain & Lord Hass ir'Tain — Matriarch of Sharn's Sixty Families and her Parliament heir in Brilliant.",
      "Ravvan Mollac — Maitre d'hotel and secret Aurum owner of Azure Gateway.",
      "Kathya Morn — Gracious Cloud Dragon proprietor hiding her true shapechanging nature."
    ]
  },
  Cliffside: {
    population: "8,800",
    social: "Lower class",
    character: "Seedy, rough-and-tumble waterfront ward built onto and into the steep limestone cliffs overlooking the Dagger River and the Hilt. Watch Detail: See Dura (576 guards).",
    businesses: "Waterfront taverns, bordellos, flophouses, shipfitters, and sailmakers",
    personalities: [
      "Sahuagin Straits Pilots — Sea-folk in Grayflood selling vital navigation through the Straits of Shargon.",
      "Bribable Wharf Watch Captains — Watch officers struggling—or declining—to police Sharn's Welcome & the docks.",
      "Ship's Towers Boat-Town Captains — Skippers and river merchants moored on rafts, houseboats, and piers."
    ]
  },
  "City of the Dead": {
    population: "800",
    social: "Lower class",
    character: "Clifftop tombs and shrines for the dead outside Syrania's manifest zone (flight magic and sky-feats fail here), tended by caretakers, ancestor-priests, and necromancers.",
    businesses: "Tombs and temples",
    personalities: [
      "Warden Gaia Sotharr — Young, idealistic Silver Flame hermit watching over Dragon Crypts from Warden Tower.",
      "Gath — Ancient Keeper lich haunting Halden's Tomb, locked in a long-standing struggle with Gaia."
    ]
  },
  "Upper Dura": {
    population: "17,400",
    social: "Middle class (2 lower class districts: Clifftop & Overlook)",
    character: "Crowded, bustling, and weathered—clean stonework with beggars and shadow dreamlily dens, where merchants welcome adventurers. Watch Detail: 576 guards across Dura (173 day, 202 evening, 201 night).",
    businesses: "Upscale if on the worn side, with more shops catering to adventurers than most wards",
    personalities: [
      "Councilor Borian Haldorak — Cheerful-seeming Highhold representative and Aurum Gold Concord schemer.",
      "Kestia — 334-year-old former Phiarlan heir running The Augury in Clifftop.",
      "Hascal d'Ghallanda — Xen'drik veteran running Clifftop's Drunken Dragon.",
      "Kurala d'Jorasco & Aerela Tal — Leading Clifftop & Hope's Peak healers.",
      "Commander Lian Halamar & The Enlightened Havakhad."
    ]
  },
  "Middle Dura": {
    population: "18,200",
    social: "Lower class (2 middle class districts: Broken Arch & Stormhold)",
    character: "Timeworn commercial and residential heart anchored by Sharn's largest chaotic marketplace, the Bazaar—patrolled by Watch squads vulnerable to Boromar bribes.",
    businesses: "Almost anything can be found at the Bazaar, including shady goods and contraband",
    personalities: [
      "Councilor Hruit — Mysterious owl-riding defender of Bazaar merchants against the Boromar Bloc.",
      "Vundry — Shrewd Bazaar curio merchant and premier fence.",
      "Keslo d'Ghallanda — Host of Ghallanda Hall in Underlook.",
      "Kalaash'arrna — Ruthless Tharashk master of Information Acquisition."
    ]
  },
  "Lower Dura": {
    population: "19,800",
    social: "Lower class",
    character: "Miserable, dangerous slums beneath crumbling ancient keeps and skydock warehouses—once Old Sharn's heart, now plagued by poverty and crime.",
    businesses: "Low-quality necessities, criminal enterprises, pawnshops, and rag-and-bone men",
    personalities: [
      "Councilor Ilyra Boromar — Ruthless City Council voice of the Boromar Clan (Dura & Cliffside).",
      "Faela — Lone Silver Flame healer tending Blackstone Church in Fallen.",
      "Gasslak, Margaash, Redtooth, Steel, & Swift.",
      "Zaz at Callestan's Cracked Mirror & Hamatash in Dar San."
    ]
  },
  "Upper Tavick's Landing": {
    population: "13,200",
    social: "Middle class (3 upper class districts: Dalan's Refuge, Ocean View & Silvergate)",
    character: "Isolationist kingdom for the wealthy—guarded by Watch patrols and House Deneith Blademarks enforcing strict bonded-weapon seals (5 galifars), arcane permits (10 galifars), and dress codes.",
    businesses: "Expensive and luxurious goods",
    personalities: [
      "Councilor Bestan ir'Tonn — 30-year Sixty Families councilor, Boromar ally, and secret Dreaming Dark mole.",
      "Lady Jesel Tarra'az — Reclusive Ocean View matriarch and secret Order of the Emerald Claw agent.",
      "Billan Tosh — Keen-eyed Twelve Pillars permit clerk and secret Aurum agent.",
      "Janesta Banton — Twelve Pillars records scribe reporting secretly to Zilargo."
    ]
  },
  "Middle Tavick's Landing": {
    population: "16,000",
    social: "Lower middle class",
    character: "An eclectic crossroads of businesses and residences for travelers, mercenaries, and Karrnathi expats. Watch Detail: 596 guards across Tavick's Landing (179 day, 209 evening, 208 night).",
    businesses: "Varied, from exotic adventuring gear in Deathsgate to livestock and produce in Tavick's Market",
    personalities: [
      "Councilor Dalaina Ironhand — Plain-spoken merchant champion opposing the Boromar Bloc.",
      "Lan Hazal — High priest of Graywall's hidden Blood of Vol temple.",
      "Karr'Aashta — Cogs-specialist Deathsgate inquisitive secretly serving the Dragon Below.",
      "'Redblade' Rraac, Myssian, Janus Besimir, & Fara Lin Nessian."
    ]
  },
  "Lower Tavick's Landing": {
    population: "17,600",
    social: "Lower class",
    character: "The overland gateway to Sharn—a constant flurry of Terminus rail traffic, Wroann's Gate caravans, Cogsgate freight shafts, walled Cyran refugees, and Dragoneyes intrigue.",
    businesses: "Inns, taverns, freight logistics, and entertainment catering to travelers and merchants",
    personalities: [
      "Councilor Kilk — Respectable councilor facade shared by the Tyrants (sometimes Ek himself) to influence the Citadel and Guardians of the Gate.",
      "Commander Iyanna ir'Talan — Uncorruptible Black Arch Watch commander purging graft across Tavick's.",
      "Chance & Velvet — Iconic Dragoneyes proprietors.",
      "Ek, Tyrant One, Captain Daja Brel, Guardian Tethyn Olar, Guardian Six, & Lt. Kestran Dal."
    ]
  }
};

export const REGION_LORE: Record<RegionName, RegionLore> = {
  Skyway: {
    lineName: "Skyway Express",
    tagline: "Floating Force-Cloud Estates of the Sixty Families & Sharn's Richest Elite",
    population: "1,200 across 1 Ward & 2 Districts",
    elevation: "Over 1 Mile Aloft — Floating Free on Solidified Force-Disks Above Central & Menthis",
    architecture: "Suspended by gigantic disk-of-force magic possible only inside Syrania's manifest zone, Skyway is an extension of the city built atop clouds given solid substance. Reachable only by skycoach, soarsled, airship, or winged mount (griffons, hippogriffs, giant eagles, giant owls, and at least one pegasus).",
    stratification: [
      {
        tier: "Azure (Pop: ~1,200 across Skyway)",
        detail: "Quiet cloud-avenues of ultra-wealthy estates, private skybridges, the enigmatic Azure Gateway Restaurant, and part of Cloudpool Park."
      },
      {
        tier: "Brilliant (Tain Manor & Celestial Vista)",
        detail: "Home to Lady Celyria ir'Tain's ancestral Tain Manor (built by ancestor Lady Shala for the Sixty Families' monthly Tain Gala), Evix ir'Marasha's Celestial Vista, and the Cloud Dragon Restaurant."
      }
    ],
    politics: "Represented by Councilor Evix ir'Marasha (owner of the Celestial Vista and advocate of abolishing the Brelish monarchy upon King Boranel's death alongside Hass ir'Tain). Socially ruled by Lady Celyria ir'Tain; the ir'Tains fiercely disdain the Aurum.",
    factions: ["The Sixty Families", "House ir'Tain (Tain Gala)", "The Aurum", "Silver Skyway Watch Patrols"],
    atmosphere: "High-altitude tranquility above Sharn's roar, manicured greenery atop glowing clouds, House Ghallanda purified cuisine, and rigid noble etiquette.",
    canonNotes: [
      "Only ward in Sharn with ample accommodations for large flying mounts; all three famous Skyway restaurants purify every meal via House Ghallanda.",
      "Lady Celyria ir'Tain hosts the Tain Gala on the first Far of every month at ancestral Tain Manor (built centuries ago by Lady Shala ir'Tain)."
    ]
  },
  "Central Plateau": {
    lineName: "Central Loop",
    tagline: "Walled Civic Mountain, Diplomatic Crossroads & Dragonmarked Heartland",
    population: "30,400 across 3 Wards & 18 Districts",
    elevation: "Lower, Middle & Upper Wards Behind Perimeter Walls & Towers",
    architecture: "A long fortified wall rings the Central Plateau at its lowest level, interrupted by towers along its length; inside, towers climb upward into an artificial mountain. Crowned by the skybridges of Highest Towers and Calsin/Gold/Sword spires. Watch Detail: 504 guards across shifts (shared with Northedge; 152 day / 176 evening / 176 night).",
    stratification: [
      {
        tier: "Upper Central (Pop: 8,400)",
        detail: "Highest Towers (City Council, Lyrandar Docking Tower, Cannith & Sivis enclaves), Korranath (Kundarak Bank & Temple of Kol Korran), Korran-Thiven (Wayfinder Foundation), Mithral Tower, Platinum Heights (Aurora Gallery & luxury boutiques), and Skysedge Park."
      },
      {
        tier: "Middle Central (Pop: 10,400)",
        detail: "Ambassador Towers (11 foreign embassies & The Citadel), Dava Gate, Dragon Towers (all 12 Dragonmarked enclaves & House Tarkanan HQ), Sovereign Towers, Sword Point (Watch HQ & Redcloak Battalion), and Tradefair."
      },
      {
        tier: "Lower Central (Pop: 11,600)",
        detail: "Boldrei's Hearth (inns & Shrine of Zotharr), Granite Halls (Sava's Gallery & shops), Myshan Gardens, North Towers (bookshops), Olladra's Kitchen (Ellfate's Eatery), and Vallia Towers."
      }
    ],
    politics: "Council seats held by Javan Tomollan (Upper), Sorik Sensos (Middle), and pro-independence Sava Kharisa (Lower). Executive authority flows from the 17-seat Council and Lord Mayor Cathan ir'Demell, while Baron Merrix d'Cannith, Twelve Enclave viceroys, and Dark Lantern Capt. Talleon Haliar Tonan shape secret policy.",
    factions: [
      "City Council & Lord Mayor",
      "The Twelve Dragonmarked Houses",
      "King's Citadel & Dark Lanterns",
      "Sharn Watch & Redcloak Battalion",
      "House Tarkanan",
      "Church of the Silver Flame & Sovereign Host"
    ],
    atmosphere: "Tolling Sovereign bells, crackling Sivis speaking stones, fortified Kundarak vaults, bustling Tradefair barkers, and booming Lyrandar airships.",
    canonNotes: [
      "Dragon Towers houses all 12 recognized Dragonmarked enclaves alongside Thora Tavin's hidden House Tarkanan mansion HQ.",
      "Commander Belew Yorgan's 504 Sword Point guards prioritize Upper and Middle Central, leaving Lower Central underprotected and Northedge practically ignored."
    ]
  },
  Dura: {
    lineName: "Dura Express & Local",
    tagline: "Oldest & Largest Quarter — Heroic Guilds, Endless Bazaars & Syndicate Turf",
    population: "55,400 across 3 Wards & 21 Districts",
    elevation: "Western Cliffs Overlooking the Dagger River to the Western Cog Crevasse",
    architecture: "Sharn's largest and oldest quarter, rising above the foundations of goblinoid Shaarat and Old Sharn. Weathered sandstone and red-marble towers stand beside cliffside cranes lifting freight into Precarious, the sprawling Bazaar, and the haunted rubble of Fallen (crushed when the Glass Tower fell on 9 Olarune 918 YK). Watch Detail: 576 guards across Dura & Cliffside.",
    stratification: [
      {
        tier: "Upper Dura (Pop: 17,400)",
        detail: "Clifftop (Clifftop Adventurers' Guild & Mystic Market), Daggerwatch (600-guard Watch garrison), Highhold (Mror dwarves), Highwater (wealthy residences & Pegasus Spire), Hope's Peak (Citadel of the Sun), Overlook (kalashtar enclave), and Redstone."
      },
      {
        tier: "Middle Dura (Pop: 18,200)",
        detail: "The Bazaar (Sharn's largest chaotic market), Broken Arch (shunned ir'Tyran quarter), Hareth's Folly (Race of Eight Winds start), Rattlestone, Stormhold, Tumbledown, and Underlook (Ghallanda Hall)."
      },
      {
        tier: "Lower Dura (Pop: 19,800)",
        detail: "Callestan (inns & Cracked Mirror), Fallen (Glass Tower ruins & Ravage Bears), Gate of Gold, Malleon's Gate (goblinoid slum), Oldkeep, Precarious (skydock warehouses & Riedran Dar San), and The Stores."
      }
    ],
    politics: "Divided among three contrasting Councilors: Aurum-backed Upper Dura dwarf Borian Haldorak, independent owl-riding Middle Dura druid Hruit (champion of the Bazaar), and ruthless Boromar scion Ilyra Boromar (Lower Dura & Cliffside)—while Droaam's Daask wages turf war from Malleon's Gate upward.",
    factions: [
      "The Boromar Clan",
      "Daask",
      "Clifftop Adventurers' Guild",
      "Kalashtar of Overlook",
      "Riedrans of Dar San",
      "Daggerwatch Watch Garrison"
    ],
    atmosphere: "Bazaar hucksters, Race of Eight Winds wagers (held every 23 Lharvion), creaking skydock cranes, dreamlily smoke, and tense tenement alleys.",
    canonNotes: [
      "Every 23 Lharvion, flyers launch from Hareth's Folly in the Race of Eight Winds along the cliffs (Middle Dura Councilor Hruit once raced on a giant owl).",
      "Most unaffiliated thieves in Dura face Boromar demands for a 10% cut, while Daask presses into Lower Dura and Tumbledown with dreamlily dens and monster enforcers."
    ]
  },
  "Menthis Plateau": {
    lineName: "Menthis Culture Line",
    tagline: "Grand Opera, Morgrave Scholarship, Magic Craft & Sleepless Nightlife",
    population: "25,200 across 3 Wards & 15 Districts",
    elevation: "Southern Plateau Facing the Hilt — No Perimeter Walls, Outer-Rim Spires & Lareth Dome",
    architecture: "Sharn's unwalled cosmopolitan hub of arts, learning, and nightlife—centered on Lareth Hall's great dome and five slender spires at Morgrave University, stepping down from Upper Menthis's opera houses through Everbright's enchanted ateliers to Lower Menthis's rowdy stages and thermal vents. Watch Detail: 450 guards across Menthis.",
    stratification: [
      {
        tier: "Upper Menthis (Pop: 7,800)",
        detail: "Morgrave University (Lareth Hall, Dezina Museum, Library, Opera House, Concert Hall), Den'iyas (gnome quarter & Khavish Theater), Ivy Towers, Platinate, and Seventh Tower (Postar's, Little Xen'drik)."
      },
      {
        tier: "Middle Menthis (Pop: 9,000)",
        detail: "Everbright (arcane craft & hidden Shadow shrine), Smoky Towers (The Atrium, Classic, Mizano Rupa's, Starfire Dragon, Thovanic Hall), Little Plains (Talenta halflings), Cassan Bridge, and Warden Towers (Watch HQ)."
      },
      {
        tier: "Lower Menthis (Pop: 8,400)",
        detail: "Firelight (Lucky Nines, Burning Ring, Savia's), Torchfire (Ten Torches & Gailan's), Downstairs (Diamond Theater), Center Bridge, and Forgelight Towers."
      }
    ],
    politics: "Upper Menthis is steered by shrewd Zil tailor Thurik Davandi; Middle Menthis by Boromar-allied Talenta halfling Caskar Halavik; Lower Menthis by Firelight madame Savia Potellas. The Shadow Schism pits House Phiarlan against House Thuranni across the plateau's theaters.",
    factions: [
      "Morgrave University",
      "House Phiarlan & House Thuranni",
      "Zilargo Trust Agents (Den'iyas)",
      "Everbright Magewrights",
      "Daask (Burning Ring)",
      "Warden Towers Watch"
    ],
    atmosphere: "Soaring soprano arias, Everbright's perpetual lanterns, Talenta bonfire meats, Lhazaar/Shadow March enclaves, and sleepless foot traffic.",
    canonNotes: [
      "Everbright is the city's premier arcade for custom wands, scrolls, and enchanted gear—yet hides Sharn's sole Shrine of the Shadow down a shadowy back alley.",
      "On 26 Dravago (Aureon's Crown), priests lecture at Morgrave's Great Hall of Aureon while students formally enroll."
    ]
  },
  Northedge: {
    lineName: "Northedge Residential",
    tagline: "Peaceful Towertop Manors, Aereni Densewood Spires & Honest Homes",
    population: "15,800 across 3 Wards & 9 Districts",
    elevation: "Lower, Middle & Upper Wards Along the Northern Rim",
    architecture: "Sharn's quietest, predominantly residential quarter—where Upper Northedge estates surpass crowded Central condos in spaciousness, polished densewood spires define Oak Towers and Shae Lias, dwarves anchor Holdfast, and North Market serves as the entire quarter's sole market. Watch Detail: Shared with Central Plateau (504 guards).",
    stratification: [
      {
        tier: "Upper Northedge (Pop: 4,200)",
        detail: "Crystal Bridge estates, Oak Towers densewood manors & Stormwind Keep, and Shae Lias (majority of Sharn's elves & Undying Court's Gates of Passage)."
      },
      {
        tier: "Middle Northedge (Pop: 5,400)",
        detail: "Holdfast (Brelish-born dwarves), High Hope (earnest temples, Coldflame Keep & Daca's Watch), and peaceful Oakbridge (Milana family's Bright Wind)."
      },
      {
        tier: "Lower Northedge (Pop: 6,200)",
        detail: "North Market (Northedge's sole market, Eldeen shifters, Bear's Rest & Fathen's Shrine), Stoneyard (hrazhak & Gatekeeper druid Teln), and Longstairs."
      }
    ],
    politics: "Quiet politics marked by low crime: elf elder Maza Thadian (Upper), earnest Boldrei advocate Doran Cantar (Middle), and shifter negotiator Shassa Tarr (Lower). Observers warn its unremarkable serenity makes Northedge an ideal cover for hidden villains, cults, or spies.",
    factions: [
      "Aereni Elves of Shae Lias",
      "Holdfast Brelish Dwarves",
      "Eldeen Shifters of North Market",
      "Temples of High Hope",
      "Central/Northedge Watch"
    ],
    atmosphere: "Polished densewood façades, dead-elf sculptures in Shae Lias, dwarven hammer-shops, shrine bells, and calm neighborhood streets.",
    canonNotes: [
      "North Market licenses stalls for 3 silver sovereigns a day (busiest on Far & Sar when rural Brelish cloth arrives), while Holdfast's Brelish-born dwarves happily extend a 10% courtesy discount to hometown kin.",
      "Because Sword Point's Watch rarely patrols Northedge's calm blocks, hidden cults, sleeper cells, and conspirators often use its respectable avenues for cover."
    ]
  },
  "Tavick's Landing": {
    lineName: "Tavick's Rail & Gate Line",
    tagline: "Overland Gateway, Lightning Rail Hub, Mercenaries & Walled Security",
    population: "46,800 across 3 Wards & 21 Districts",
    elevation: "Eastern Plateau Greeting the Old Road & House Orien's Lightning Rail",
    architecture: "Sharn's eastern landward gateway, linking Terminus rail platforms and Wroann's Gate caravans to Cogsgate's deep freight lifts, Black Arch's garrison, walled refugee slums in High Walls, Cornerstone's arena, and Upper Tavick's Deneith-policed enclave. Watch Detail: 596 guards under Commander Iyanna ir'Talan.",
    stratification: [
      {
        tier: "Upper Tavick's Landing (Pop: 13,200)",
        detail: "Strict bonded-weapon (5 galifars), arcane permit (10 galifars), and noble dress-code zone policed by Watch & Deneith Blademarks: Copper Arch, Dalan's Refuge, Ocean View, Pinnacle, Silvergate, Sunrise, and Twelve Pillars."
      },
      {
        tier: "Middle Tavick's Landing (Pop: 16,000)",
        detail: "Cornerstone (arena), Dancing Shadows, Deathsgate (guild rivals to Clifftop), Graywall (Little Karrnath & hidden Blood of Vol temple), Kenton, Little Barrington, and Tavick's Market."
      },
      {
        tier: "Lower Tavick's Landing (Pop: 17,600)",
        detail: "Black Arch, Cogsgate (shafts to Blackbones), Dragoneyes (Tyrants turf, Chance & Velvet's), Foundation, High Walls (Cyran refugees), Terminus, and Wroann's Gate."
      }
    ],
    politics: "Councilor Bestan ir'Tonn (Upper) is a 15-year Dreaming Dark mind-seed mole; dwarf Dalaina Ironhand (Middle) opposes the Boromar Bloc; Lower Tavick's 'Kilk' is a shared Tyrant changeling persona. Watch Commander Iyanna ir'Talan runs an unusually incorruptible garrison.",
    factions: [
      "Guardians of the Gate & Sharn Watch",
      "House Orien & House Deneith",
      "Deathsgate Adventurers' Guild",
      "The Tyrants (Dragoneyes)",
      "Blood of Vol / Emerald Claw (Graywall & Ocean View)",
      "The Dreaming Dark (Bestan ir'Tonn)"
    ],
    atmosphere: "Crackling conductor stones at Terminus, Queen Wroann's towering bronze gaze, Cornerstone cheers, quiet Karrn chants, and Twelve Pillars inspections.",
    canonNotes: [
      "Entering Upper Tavick's via Twelve Pillars requires persuading customs magistrates plus a 5-galifar weapon seal, 10+ galifar arcane license, and fine aristocratic attire.",
      "Behind Graywall's House of Hazal lies Sharn's sole Blood of Vol temple (under High Priest Lan Hazal), while Dragoneyes conceals the Tyrants' changeling syndicate."
    ]
  },
  Cliffside: {
    lineName: "Cliffside River Ferry",
    tagline: "Ocean Galleon Piers, Sahuagin Guides & Cliff-Cave Slums",
    population: "8,800 across 1 Ward & 4 Districts",
    elevation: "Water Level Along the Western Cliffs of the Dagger River & The Hilt",
    architecture: "Carved into and perched along the cliffs beneath Dura, Cliffside uses gigantic magic-powered cranes to haul ship cargo up from Grayflood and Ship's Towers to Precarious and White Tower, flanked south by the floating boat-town and cliff-cave shantytown of Mud Caves.",
    stratification: [
      {
        tier: "Ship's Towers & Grayflood (Waterfront Docks)",
        detail: "Piers, shipfitters, sailmakers, and flophouses where sahuagin sell passage through the Straits of Shargon; Ship's Towers' southern tip forms a floating boat-town of rafts and houseboats."
      },
      {
        tier: "Sharn's Welcome & Mud Caves (Red Light & Cliff Caves)",
        detail: "140 brothels/pawnshops catering to sailors (notorious for robbery and murder) bordering 400 destitute cliff-cave hovels."
      }
    ],
    politics: "Shared Watch detail and City Council representation with Dura (Ilyra Boromar); one of the most crime-ridden wards in Sharn, where Watch captains find it hard to keep order—or hard to care.",
    factions: [
      "Sahuagin Straits Pilots",
      "Boromar Dock Smugglers",
      "Stormreach & Lhazaar Ship Crews",
      "Dura/Cliffside Watch Precincts"
    ],
    atmosphere: "Briny river fog, groaning arcane cranes, raucous sailors roving in threes and fives, swaying rope bridges over water, and smoky cliffside fires.",
    canonNotes: [
      "Gigantic arcane cranes lift deepwater cargo up the sheer cliffside from Grayflood to Precarious and White Tower warehouses.",
      "Sahuagin pilots in Grayflood barter passage through the Straits of Shargon, while Sharn Watch captains largely abandon Sharn's Welcome and the Mud Caves."
    ]
  },
  "City of the Dead": {
    lineName: "Necropolis Shuttle",
    tagline: "Silent Clifftop Mausoleums Beyond Syrania's Sky-Magic",
    population: "800 across 1 Ward & 2 Districts",
    elevation: "Northern & Eastern Cliff Crags (OUTSIDE Syrania's Manifest Zone)",
    architecture: "Sprawling across the rocky cliffs above Dura, Northedge, and Tavick's Landing, hundreds of tombs, crypts, and ossuaries sit spaced hundreds of yards apart. Crucially, Syrania's manifest zone ends at the necropolis edge: flight magic, aerial abilities, and manifest-dependent items cease functioning.",
    stratification: [
      {
        tier: "Dragon Crypts (Northern Cliffs — 78 Tombs)",
        detail: "Wealthy mausoleums, Silver Flame and Kol Korran shrines, and the white obelisk of Warden Tower overlooking Clifftop."
      },
      {
        tier: "Halden's Tomb (Eastern Edge — 78 Crypts)",
        detail: "Ancient War of the Mark tomb of hero Gareth Halden plus the Mausoleum of Gath (hidden temple of the Keeper)."
      }
    ],
    politics: "Guarded by young Silver Flame hermit Warden Gaia Sotharr from Warden Tower, locked in a long, strangely codependent conflict with the ancient Keeper lich Gath.",
    factions: ["Warden Gaia Sotharr (Silver Flame)", "Gath the Lich & Keeper Cultists", "Ancestor-Priests & Caretakers"],
    atmosphere: "Uncanny clifftop quiet separated by hundreds of yards of stone crags, ancestor-prayers, and the sudden drop when Syrania's magic fails.",
    canonNotes: [
      "Syrania's Manifest Zone ends abruptly at the necropolis cliff edge: skycoaches, soarsleds, and airborne enchantments lose their lift the moment they cross over.",
      "Silver Flame hermit Warden Gaia Sotharr and ancient Keeper lich Gath maintain a years-long uneasy stalemate neither wishes ended."
    ]
  },
  "The Cogs": {
    lineName: "Cogs Deep-Lift Freight",
    tagline: "Volcanic Foundries, Warforged Enclaves & Ancient Buried Ruins",
    population: "6,200 listed in Upper Cogs (+ commuting workers; Sewers & Depths unlisted) across 2 Tiers & 5 Districts",
    elevation: "Subterranean Caverns, Sewers & Sealed UnderSharn Ruins Above a Lake of Magma",
    architecture: "Accessed chiefly via heavy freight shafts from Cogsgate and Lower Dura, Upper Cogs smelters burn beside lava channels opened by Halas Tarkanan during the War of the Mark. Directly below the Lower City lie the garbage-chute Sewers, which give way to the iron-and-magic-sealed dungeons of the Depths (old Ja'Shaarat & Shaarat) overlooking a primordial lake of magma.",
    stratification: [
      {
        tier: "Upper Cogs (Pop: 6,200)",
        detail: "Ashblack (industrial district — House Cannith lava forges), Blackbones (industrial district — warforged Red Hammer, The Lava Pit & Pool of Onatar's Tears), and Khyber's Gate (undercity — 420 poor residences, Shamukaar, Cask's Wounded Dragon, Daask's Temple of the Six, Closed Circle citadel, Tyrial Dashar's workshop)."
      },
      {
        tier: "Down Below (The Sewers & The Depths)",
        detail: "Unlit midden chambers worked by rival sewer clans (Quiet Folk, Red Jackals, Grave Diggers, The Rats) above the sealed vaults of Dhakaani Ja'Shaarat, War of the Mark crypts, and the Servants of Calderus."
      }
    ],
    politics: "Represented on the City Council by anti-warforged dwarf Nolan Toranak (backing wealthy Upper City foundry owners). Zero Sharn Watch garrison—special patrols guard only sewer purification chambers. Elsewhere, Cannith, Daask (Cavallah), the Closed Circle (Chyrassk), Rakshasas (Zathara & Nethatar), and Children of Winter (Cainan & Dusk) hold sway.",
    factions: [
      "House Cannith South",
      "Warforged of Blackbones",
      "Daask (Cavallah & Cask)",
      "Lords of Dust (Zathara & Nethatar)",
      "Children of Winter (Cainan & Dusk)",
      "Cults of the Dragon Below & Servants of Calderus"
    ],
    atmosphere: "Blistering heat, sulfur fumes, ash-coated walls, Shamukaar goblin-stew smells, unlit sewer echoes, and orange magma glow far below.",
    canonNotes: [
      "Ashblack and Blackbones operate under anti-warforged Councilor Nolan Toranak; Sharn Watch patrols guard only the automated stones of purity filtration chambers in the upper sewers.",
      "Khyber's Gate shelters the neutral monster tavern Shamukaar, Cavallah's Daask citadel in the Temple of the Six, and mind flayer Chyrassk's Closed Circle ruin."
    ]
  }
};
