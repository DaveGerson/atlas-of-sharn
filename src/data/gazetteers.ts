/* ==========================================================================
 * Atlas of Sharn — Gazetteer Folio Volumes (Grand Tour + 4 Compendia)
 * Source: Sharn: City of Towers (Wizards of the Coast, 2004 — Keith Baker & James Wyatt).
 * Generated from the legacy single-file atlas datasets; every canonical detail is shown openly.
 * ========================================================================== */

import type { GazetteerVolume, GazetteerVolumeKey } from '../types/atlas';

export const GAZETTEER_VOLUMES: Record<GazetteerVolumeKey, GazetteerVolume> = {
  "grand-tour": {
    title: "SHARN GRAND TOUR — A CANONICAL CROSS-SECTION",
    subtitle: "Skyway to the Cogs: Signature Districts, Ruling Powers, Underworld Syndicates & Notable Citizens",
    regions: ["Skyway", "Central Plateau", "Dura", "Menthis Plateau", "The Cogs"],
    districts: [
      "brilliant",
      "highest-towers",
      "dragon-towers",
      "university-district",
      "everbright",
      "the-bazaar",
      "callestan",
      "shae-lias",
      "twelve-pillars",
      "graywall",
      "khybers-gate",
      "dragon-crypts"
    ],
    factions: ["city-council", "boromar-clan", "daask", "the-tyrants", "house-tarkanan", "lords-of-dust"],
    npcs: [
      "cathan-ir-demell",
      "celyria-hass-ir-tain",
      "sava-kharisa",
      "hruit-councilor",
      "flamewind",
      "daca-saint",
      "cavallah",
      "gath-lich"
    ],
    sections: []
  },
  "governance-law": {
    title: "SHARN GOVERNANCE, LAW & COURTS COMPENDIUM",
    subtitle: "Municipal Government, 17-Seat Council, Four Pillar Houses, Galifar Code, Eye of Aureon Juries, Prisons & Five Law Forces",
    districts: [
      "highest-towers",
      "ambassador-towers",
      "sword-point",
      "daggerwatch",
      "warden-towers",
      "black-arch",
      "twelve-pillars",
      "high-walls",
      "dava-gate"
    ],
    factions: ["city-council", "kings-citadel", "sharn-watch", "guardians-of-the-gate", "sixty-families"],
    npcs: [
      "cathan-ir-demell",
      "banarak-tithon",
      "talleon-haliar-tonan",
      "iyan-ir-talan",
      "iyanna-ir-talan",
      "maira-ir-talan",
      "khandan-dol",
      "daja-brel-guardians",
      "phthaso-mogan"
    ],
    sections: [
      {
        heading: "I. Municipal Government, Boldrei's Feast & Parliament",
        bullets: [
          "True Civic Power: The 17-seat City Council passes ward-level laws (within the Galifar Code of Justice), allocates civic taxes, commands the Sharn Watch, administers local parliamentary elections, and appoints the Lord Mayor.",
          "Ward Distribution: One seat per ward, except that Cliffside shares a seat with Lower Dura and a single Cogs councilor represents both Ashblack and Blackbones.",
          "The Boldrei's Feast Cycle (9 Rhaan): Breland Parliament seats turn every 2 years (3 popularly elected city representatives, including Lord Hass ir'Tain), City Councilors every 3 years, and the Lord Mayor undergoes review every 4 years—with zero term limits.",
          "Lord Mayor Cathan ir'Demell: Twenty years in office representing Sharn to King Boranel and the King's Citadel, overseeing daily administration, pardons, trade pacts, and arrests while consulting chiefly with Javan Tomollan and Bestan ir'Tonn.",
          "The Sixty Families & Tain Gala: Anchored at Tain Manor on Skyway, standing invitations under Lady Celyria ir'Tain define Sharn's aristocratic elite, quietly courted from within by The Aurum."
        ]
      },
      {
        heading: "II. Council Blocs & The Four Pillar Dragonmarked Houses",
        bullets: [
          "Council Fractures: Ilyra Boromar leads the Boromar Bloc (Thurik Davandi, Caskar Halavik, Bestan ir'Tonn) against reformers Sava Kharisa, Dalaina Ironhand, Hruit, and Tyrants-backed persona Kilk; Upper Tavick's Bestan ir'Tonn secretly carries an Inspired mind seed.",
          "House Cannith South: Baron Merrix d'Cannith (Ashblack Forgehold & Cannith Tower), Tarya d'Cannith (probing smuggled dragon's blood), and Menya d'Cannith's Darkwood Watch keep Sharn's spires standing while masking Merrix's forbidden warforged research.",
          "House Deneith: Maintains 500 Blademarks policing Upper Tavick's alongside the Watch and 9 Sentinel Marshals—yet Sadran d'Deneith's enclave hides a century of Dreaming Dark infiltration and secret psionic training in Copper Arch.",
          "House Kundarak & House Sivis: Kundarak guards Korranath's Vaults and waterfront warehouses; Sivis runs 26 speaking-stone stations, court mediators, and translators while navigating fierce internal gnome rivalries."
        ]
      },
      {
        heading: "III. Legal Standing, Identification Papers & Street Reality",
        bullets: [
          "Who the Code Protects: Citizens of the 12 Thronehold nations (including emancipated warforged) and Dragonmarked House heirs. Uncontracted Droaamites and Shadow Marchers hold no legal protection (protected only when employed by House Tharashk), and the undead have zero legal status.",
          "Papers & Stamps: Residents carry notarized identification, labor, or travel papers; sergeants stamp minor offenses directly onto papers, while lacking papers multiplies fines fivefold.",
          "Class Bias & Bribery: Across lower and middle wards, noble dress and coin heavily sway patrols (who ignore Boromar theft and fear Daask monsters). Only Tavick's Landing strictly refuses bribes."
        ]
      },
      {
        heading: "IV. Crimes, Wharf Letters of Marque & Magic Laws",
        bullets: [
          "Aggression & Dueling: Unarmed brawls are ignored in poor districts; armed brawls incur 10-galifar stamped fines and weapon confiscation; the Galifar Code outlaws all formal dueling.",
          "Deception & Slander: Forgery rings and changeling identity fraud draw fines, branding, or exile—yet slander is not a crime under the Code.",
          "Property & Relic Marque: Theft demands twice to ten times restitution; plundering Xen'drik or Depths ruins without a 500-galifar Wharf Watch Letter of Marque (or Records of Legal Acquisition) risks confiscation—forged letters bring 1,000-galifar fines and blacklisting.",
          "Misuse of Magic & Contraband: Harm spells count as armed assault, charm spells as fraud, and fire magic brings severe sentences. Outlawed goods include absentia, dragon's blood, dreamlily, potent poisons, and blank Sivis parchment; war magic wands and bane weapons require military/Watch commission.",
          "Treason: Tried directly by the King's Citadel without jury."
        ]
      },
      {
        heading: "V. Ward Courthouses, Juries, Prisons & Punishments",
        bullets: [
          "Trials Without Bail: Detainees wait 1–5 days in garrison cells before standing on a truth-warded Eye of Aureon dais. Nine ward citizens serve weekly juries (majority verdict) monitored by a court preceptor watching for arcane interference.",
          "Five Prisons: Four 10-cell ward holding prisons (Daggerwatch, Warden Towers, Sword Point, Black Arch) plus the 4-level Citadel Tower Prison above a 500-ft drop guarded by snipers, Blackened Book abjurers, telepathic scrying columns, Vadalis wolves, and adamantine doors.",
          "The Wages of Sin: Scaled fines & gear confiscation, chain-gang hard labor in The Bazaar or Ashblack, Sivis Living Parchment branding (forehead or right hand), Aureon curses/blindness/Mark of Justice, Exile, Five-Nations Outlawry (stripping all protection), and rare hanging or beheading."
        ]
      },
      {
        heading: "VI. The Five Forces of the Law",
        bullets: [
          "Sharn Watch (Lord Cmdr Iyan ir'Talan): Street patrols, Wharf Watch, sewer Cog Guards, and Goldwing hippogriff riders across Daggerwatch (Lian Halamar), Sword Point (Belew Yorgan), Warden Towers (Silaena Cazal, aiding House Tarkanan), and Black Arch (honest reformer Iyanna ir'Talan).",
          "Blackened Book (Warden Towers): Watch countermages and spellcrime sleuths commanded by Mind-Seeded Lady Warden Maira ir'Talan alongside Balan Cord & Hasal Dalian.",
          "Guardians of the Gate (Black Arch & High Walls): Monitor foreign nationals & Cyran refugees under Capt. Daja Brel, Lt. Kestran Dal, corrupt Tethyn Olar, and changeling operative Guardian Six.",
          "The King's Citadel (Andith Tower): Crown security led by Knight-Marshal Sir Banarak Tithon, ruthless Dark Lanterns spymaster Capt. Talleon Haliar Tonan, Eld ir'Zarna (King's Swords), and Zaira Dane (King's Wands).",
          "Redcloak Battalion & Royal Guard (Daggerwatch): Crimson-cloaked shock veterans ('First in Battle, Last to Fall') under Capt. Khandan Dol, Lt. Meira, and Molin Kaine; Royal Guard Capt. Toras Cant covertly supplies Boromar muscle."
        ]
      }
    ]
  },
  "visitors-life": {
    title: "SHARN VISITOR'S & DAILY LIFE HANDBOOK",
    subtitle: "Ports of Entry, Climate, Skycoaches, Lodging, Dining & Bar Culture, Markets, Press, Mail, Stages, Sports & All 15 Calendar Dates",
    districts: [
      "highest-towers",
      "terminus",
      "ships-towers",
      "grayflood",
      "university-district",
      "the-bazaar",
      "platinum-heights",
      "smoky-towers",
      "torchfire",
      "shae-lias",
      "overlook",
      "brilliant"
    ],
    factions: ["house-sivis", "house-orien", "house-kundarak", "house-lyrandar", "morgrave-university"],
    npcs: [
      "celyria-hass-ir-tain",
      "haftak-ir-clarn",
      "jaetha-sannid",
      "luca-syara",
      "havakhad-selkatari",
      "keslo-d-ghallanda"
    ],
    sections: [
      {
        heading: "I. Arriving in Sharn & Navigating the Tiers",
        bullets: [
          "Three Main Gateways: Highest Towers' tranquil Airship Docking Tower, lively Terminus Rail & Road Gate, and Cliffside Waterfront—including Grayflood's 1,500-mile ships to Stormreach guided through Shargon's Teeth by sahuagin pilots (one month by sail ~300 galifars; Lyrandar wind-galleon 11 days ~1,500; elemental galleon 3–4 days ~3,000; airships do not fly to Xen'drik).",
          "Skycoaches & Vertical Transit: Hail skycoaches from public balconies at 1 silver sovereign per mile (~2–6 sovereigns between wards; ~1 galifar cross-city). Soarsleds, Talenta glidewings, enchanted Cogs lifts, wagons, and miles of skybridges link the five plateaus—ending sharply at City of the Dead's cliff edge where Syrania's flight ceases.",
          "Climate by Elevation: Steam and frequent tropical rain settle into the Lower and Middle spires, while steady sea breezes keep Upper City and Skyway sunlit and cool."
        ]
      },
      {
        heading: "II. Lodging, Housing & House Ghallanda",
        bullets: [
          "Five Inn Districts: Over 600 inns pack Callestan, Underlook, Boldrei's Hearth, High Walls, and Dancing Shadows, while elite suites crown Platinum Heights, Highest Towers, Seventh Tower, and Skyway.",
          "Secure Shelter Monopoly: House Ghallanda holds Sharn's lone legal license to pitch secure shelters on demand in North Market and The Bazaar (280 galifars/night).",
          "Neighborhood Living: Peaceful Northedge leads in leafy densewood townhomes; Mithral Tower and Platinate offer multi-story penthouses; Ocean View guards east-cliff privacy; fewer than 10% of nonhumans live in single-ancestry enclaves."
        ]
      },
      {
        heading: "III. Dining, Culinary Landmarks & 'A Friend at the Bar'",
        bullets: [
          "Skyway Heights & Fine Tables: Celestial Vista, Azure Gateway, and Cloud Dragon serve Ghallanda-purified fare above the clouds (~75 silver sovereigns); Sannid's (wines), Galdin's Garden (orchid terrace), The Oaks (elven canopy), and Olladra's Arms dish feasts around ~40 sovereigns.",
          "Everyday Flavor & The Lava Pit: Blackbones' Lava Pit serves fiery Shadow Marches barbecue beside molten forges; Morgrave's Commons carts serve halfling, gnome, Karrnathi, and Riedran street food (~19 copper crowns). House Ghallanda rotates a monthly heroes' feast across Dragon Towers, Ghallanda Hall, and Little Plains.",
          "Becoming a Regular: Claiming one favorite tavern builds trusted neighborhood word-of-mouth—and signals your social circle across Sharn."
        ]
      },
      {
        heading: "IV. Open Markets, Kundarak Vaults, Mail & The Press",
        bullets: [
          "Four Markets & Customs Taxes: The Bazaar (3 crowns/day), Tavick's Market (1 sovereign), North Market (3 sovereigns), and Tradefair (1 galifar); wholesale warehouses and Crown tariff posts operate in Cogsgate, Precarious, Grayflood, The Stores, and Warden Towers.",
          "Post & Chronicles: 26 Sivis speaking-stone halls (plus Dragon Towers' rare sending station), 80 Orien couriers, and 18 Bazaar gargoyle couriers out of House Vadalis move Sharn's dispatches. Haftak ir'Clarn publishes The Sharn Inquisitive weekly every Sul (3 galifars/yr), complemented by the Korranberg Chronicle.",
          "Schools, Libraries & Crafts: Primary schooling covers ages 6–10 before guild apprenticeships (11–15) via Dragon Towers halls; Morgrave Library holds public lore while Vasha Tower's City Archive holds restricted civil deeds."
        ]
      },
      {
        heading: "V. Menthis Stages, Spectator Sports & The Sharn Calendar",
        bullets: [
          "Theater Ladder: Climb from Ten Torches (6 crowns) and Gailan's in Torchfire, through Diamond Theater (staging modern tragedian Luca Syara) and Smoky Towers' dinner-theaters and pre-war Classic Theater, up to Kavarrah Concert Hall, Sharn Opera House, Grand Stage, and Stargazer in Upper Menthis.",
          "Four Signature Sports: Annual Race of Eight Winds (23 Lharvion out of Hareth's Folly for 500 galifars & land), Cornerstone Hrazhak, aerial Skyblade jousts, and illegal Daask Six Stones cockatrice pits beneath Dura.",
          "Living Calendar Highlights: Sun's Blessing (15 Therendor), Aureon's Crown (26 Dravago), Galifar's Throne (5 Nymm), Brightblade (12 Nymm), Race of Eight Winds (23 Lharvion), The Hunt (4 Barrakas), Fathen's Fall (25 Barrakas), Boldrei's Feast Civic Cycle (9 Rhaan), The Ascension (1 Sypheros), Wildnight (18–19 Sypheros), Long Shadows (26–28 Vult), Crystalfall Ice Carving (9 Olarune), Day of Mourning (20 Olarune), Thronehold Peace Day (11 Aryth), and the monthly Tain Gala (1st Far)."
        ]
      }
    ]
  },
  "embassies-shadows": {
    title: "SHARN EMBASSIES, HOUSES & SHADOW CONSPIRACIES",
    subtitle: "11 Official Ambassador Towers Missions, 3 Unofficial National Presences, House Guards & 7 Clandestine Cabals",
    districts: [
      "ambassador-towers",
      "dragon-towers",
      "korranath",
      "copper-arch",
      "high-walls",
      "graywall",
      "ocean-view",
      "highhold",
      "shae-lias",
      "clifftop",
      "khybers-gate",
      "boldreis-hearth"
    ],
    factions: [
      "the-aurum",
      "dreaming-dark",
      "lords-of-dust",
      "emerald-claw",
      "children-of-winter",
      "dragon-below",
      "house-deneith",
      "house-kundarak"
    ],
    npcs: [
      "alais-ir-lantar",
      "helais-ir-lantar",
      "jairan-ir-dain-tyrala",
      "jorasesh",
      "helkashtai",
      "doran-del-doras",
      "madra-sil-sarin",
      "syra-malen-torr",
      "daera-sorandal",
      "kalphan-riak",
      "zathara-nethatar",
      "cainan-dusk"
    ],
    sections: [
      {
        heading: "I. Diplomatic Row: 11 Official Embassies & 3 Unofficial Powers",
        bullets: [
          "Ambassador Towers (Middle Central): Eleven foreign embassies and consulates fly national banners beside The Citadel: Aerenal (Lady Taelira), Aundair (Alais & Helais ir'Lantar), Cyre (Jairan ir'Dain & Tyrala), Karrnath (Syra ir'Tarrn, Malen Torr, and Capt. Kanarr Talan's 20 elite guards), the volatile Lhazaar Princes, Mror clan consuls (Lain Soldorak), Riedra (Jorasesh, Maleshari, Helkashtai, Minharkhad), Talenta Plains (R'tannan), Thrane (Anador ir'Laisha), Valenar roving bard Daera Sorandal, and Zilargo's spy labyrinth (Tasho Mol Doras, Trust chief Doran Del Doras, invisible assassin Madra Sil Sarin, and diviner Cassia Lyrriman Dal).",
          "Unaccredited Enclaves: Neither Darguun (Margaash & Dhurmhaac in Malleon's Gate) nor Droaam (Cavallah's Daask network) holds a formal embassy, while Q'barra's pioneer settlers rely on private dragonshard mine baron Joseth ir'Kalain."
        ]
      },
      {
        heading: "II. Dragonmarked Muscle & Guild Rivalries",
        bullets: [
          "House Deneith (500 Blademarks): Co-polices Upper Tavick's alongside the Sharn Watch and fields 9 Sentinel Marshals—unaware that enclave patriarch Sadran d'Deneith, heir Sadral, and twin trackers Lalia & Tasra secretly carry quori spirits bound to the Dreaming Dark.",
          "House Kundarak (60 Silver Guard): Elite fighters guarding Korranath Vaults and waterfront warehouses under Daphanë d'Kundarak, who is pressing Brelish Parliament allies (Hass ir'Tain, Ruken ir'Clarn) over unpaid royal war loans.",
          "The Shadow Schism & Explorer Split: Houses Phiarlan and Thuranni wage cold theatrical intrigue across Menthis, while honorable Clifftop Adventurers' Guild explorers feud constantly with mercenary Deathsgate Guild rivals."
        ]
      },
      {
        heading: "III. Seven Shadow Cabals & Syrania's Radiant Cults",
        bullets: [
          "The Aurum & Dreaming Dark: Gold/Platinum Concord schemers (Kalphan Riak, Borian Haldorak, Lain Soldorak, Haras Kant) scheme for plutocratic sway while Inspired dominator Tirashana steers mind-seeded Councilor Bestan ir'Tonn and Blackened Book chief Maira ir'Talan.",
          "Subterranean & Fiendish Plots: Rakshasas Zathara and Nethatar plot inside Khyber's Gate alongside the Aundairian ir'Lantar impostors; Children of Winter (Cainan & Dusk) hunt War of the Mark plagues below the Cogs while Chyrassk's Closed Circle and Lady Jesel Tarra'az of Ocean View tend secret sanctuaries.",
          "Radiant Cults (Unique to Sharn): Wingless fallen angels cast down from Syrania pose as living gods inside Sharn's manifest zone—most visibly the idol Zotharr inside Boldrei's Hearth with corrupt ex-Citadel agent Kielsten Marquan."
        ]
      }
    ]
  },
  "history-goods-depths": {
    title: "SHARN DEEP HISTORY, PRESS & SHADOW MARKETS",
    subtitle: "Ten Millennia Across Stone Strata, Syrania Physics, Civic Newspapers & Outlawed Contraband",
    districts: [
      "the-depths",
      "khybers-gate",
      "ashblack",
      "fallen",
      "malleons-gate",
      "skysedge-park",
      "the-bazaar",
      "firelight",
      "tumbledown",
      "dragon-crypts",
      "north-towers",
      "everbright"
    ],
    factions: ["the-tyrants", "boromar-clan", "daask", "house-cannith", "house-sivis", "dragon-below"],
    npcs: ["haftak-ir-clarn", "kielsten-marquan", "calderus", "gath-lich", "gaia-sotharr", "cavallah"],
    sections: [
      {
        heading: "I. Vertical History — Descent Through Time",
        bullets: [
          "Ancient Goblinoid Capitals: Dhakaani hobgoblins hewed Ja'Shaarat ('Bright Blade') into Sharn's subterranean stone before Daelkyr invasion turned it into ruined Duur'shaarat.",
          "Shaarat to Breggor's Sharn: Human raider Malleon the Reaver conquered the bluffs 25 years after Lhazaar's landing (Malleon's Gate); six centuries later King Breggor rebuilt and renamed the city Sharn.",
          "War of the Mark & Rebuilding: Aberrant champions Halas Tarkanan and the Lady of the Plague shattered Old Sharn ~1,500 years ago, unleashing volcanic magma fissures and plague vaults sealed centuries later by King Galifar I, House Cannith, Mror masons, and the ir'Tain family."
        ]
      },
      {
        heading: "II. Syrania Physics, Newspapers & Craft Specialties",
        bullets: [
          "Buoyant Towers & No-Flight Cliffs: Tapered spires (15-ft base to 5-ft crown walls) hold aloft under Syrania's pull—stopping cold at City of the Dead's necropolis cliff wall (25-galifar feather-fall rescue bounty on city walkways).",
          "Local Chronicles: The Sharn Inquisitive (Haftak ir'Clarn, weekly on Sul for 3 galifars/year) captures city gossip and debate, complemented by The Korranberg Chronicle and Crown broadsheets.",
          "Sharn Specialties: Fire- and waterproof Zil resilient documents, illusion-woven glamerweave, leather-steel potion bracers, and tightly outlawed blank Sivis parchment."
        ]
      },
      {
        heading: "III. Shadow-Market Tonics & Contraband",
        bullets: [
          "Dreamlily & Dragon's Blood: Sarlonan opiate dreamlily drives turf wars across Lower Dura and Tumbledown, while Droaam's dragon's blood (Black, Blue, Red varieties) trades in Cogs alleys through Daask.",
          "Salon & Alchemical Risks: Skyway and Upper Central circles sample expensive illusion drug absentia; Firelight houses serve sensation-warping heartflow, while City of the Dead medium circles sip bitter darkeye."
        ]
      }
    ]
  }
};

export const GAZETTEER_VOLUME_KEYS = Object.keys(GAZETTEER_VOLUMES) as GazetteerVolumeKey[];
