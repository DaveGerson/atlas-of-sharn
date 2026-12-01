/* ==========================================================================
 * Atlas of Sharn — Major Location Dossiers (36)
 * Source: Sharn: City of Towers (Wizards of the Coast, 2004 — Keith Baker & James Wyatt).
 * Generated from the legacy single-file atlas datasets; every canonical detail is shown openly.
 * LAZY CHUNK — import only via dynamic import() (see loadMajorDossier in ./locations-index.ts).
 * Keep this module free of runtime imports so Vite emits it as a standalone chunk.
 * ========================================================================== */

import type { MajorLocationDossier } from '../types/atlas';

export const MAJOR_DOSSIERS: Record<string, MajorLocationDossier> = {
  "tain-manor": {
    architecture: "An expansive Skyway cloud-palace surrounded by permanently sculpted cloud-lawns, private griffon and pegasus landings, and terraced reception courts. When Lady Shala ir'Tain commissioned the manor, she ordered the central banquet hall built large enough to seat sixty noble and mercantile households, their personal attendants, and visiting performers beneath crystal-clear Syrania skylights.",
    wings: [
      {
        name: "Hall of the Sixty",
        role: "Grand Gala Banquet Hall",
        detail: "Designed to Lady Shala ir'Tain's specifications to seat all sixty premier families of Sharn alongside retinues and musicians during the monthly Tain Gala on the first Far of each month.",
        scotPage: "SCoT pp. 32, 112"
      },
      {
        name: "Lady Celyria's Audience Salon",
        role: "Matriarchal Reception Suite",
        detail: "Private cloud-view drawing rooms where Lady Celyria ir'Tain vets prospective gala curiosities—celebrated bards, returning Xen'drik explorers, and Morgrave's sphinx Flamewind.",
        scotPage: "SCoT p. 86"
      },
      {
        name: "Parliamentary Wing",
        role: "Heir's Residence & Study",
        detail: "Sharn chambers reserved for eldest son Lord Hass ir'Tain during recesses from the Breland Parliament in Wroat, flanked by suites for siblings Cyra, Cariana, and Daral.",
        scotPage: "SCoT p. 86"
      },
      {
        name: "Cloud-Terrace Mews",
        role: "Private Aerial Landings",
        detail: "Guarded skycoach docks and winged-mount perches receiving liveried guests arriving above Central Plateau without touching the lower streets.",
        scotPage: "SCoT pp. 85–86"
      }
    ],
    services: [
      ["Standing Invitation ('The Sixty')", "Reserved for 25 Brelish noble lines, 12 Houses & top gentry"],
      ["Single-Evening Gala Invitation", "Awarded by Lady Celyria to notable artists & explorers"],
      ["Real Estate & Tenement Leases", "Administered citywide by ir'Tain family factors"],
      ["Tain Gala Schedule", "First Far of every month (20+ galifar court attire expected)"]
    ],
    accessNote: "Strictly gated by private house guards and House Deneith retainers; entry requires a standing Sixty crest or a sealed personal invitation from Lady Celyria ir'Tain.",
    hooks: [
      "Winning Lady Celyria's favor at a Tain Gala opens doors across Upper Central and earns immediate social deference from ambitious councilors.",
      "Tavern whispers still debate the fate of lost scion Lord Dalian ir'Tain II, whose vessel vanished in sahuagin waters near the end of the Last War—some claim he rules as a pirate prince or languishes in Xen'drik.",
      "Councilor Sorik Sensos fears his family's standing invitation may be revoked in favor of Upper Central rival Javan Tomollan."
    ],
    canonNotes: "While House ir'Tain proudly spurns the Aurum as beneath its dignity, heir apparent Lord Hass ir'Tain actively backs Lord Duken ir'Clarn's parliamentary faction seeking to abolish the Brelish monarchy upon King Boranel's death. Less patient than Duken, Hass quietly contemplates schemes—and deniable adventurer hires—to embarrass the royal line or hasten Boranel's demise without staining Duken's hands (SCoT p. 86)."
  },
  "council-hall-sun-tower": {
    architecture: "A monumental civic crown encircled by a sweeping marble colonnade and topped by a public observation deck offering panoramic vistas across Central Plateau and the Dagger River. Beneath the rotunda, bureaucratic registries, tax ministries, and beadles' chambers fill multiple upper floors of Sun Tower.",
    wings: [
      {
        name: "Chamber of the Seventeen",
        role: "Weekly Council Rotunda",
        detail: "Amphitheater where representatives from Sharn's seventeen electoral wards debate trade tariffs, Watch budgets, and municipal appointments under the guard of a privately contracted soldier company.",
        scotPage: "SCoT pp. 39, 107"
      },
      {
        name: "Chancery of the Lord Mayor",
        role: "Executive Suite",
        detail: "Sumptuous offices of Lord Mayor Cathan ir'Demell, who wields the golden scepter of office, signs foreign trade compacts, and holds power of municipal pardon and execution.",
        scotPage: "SCoT pp. 38, 112"
      },
      {
        name: "Sun Tower Observation Deck & Colonnade",
        role: "Public Panorama Gallery",
        detail: "Open to sightseers and petitioners when the Council is not in session, offering one of the highest non-Skyway views in Sharn.",
        scotPage: "SCoT p. 39"
      },
      {
        name: "Lower Ministerial Halls",
        role: "Civic Bureaucracy & Election Rolls",
        detail: "Unceasing warren of clerks, bailiffs, and agricultural tariff collectors administering Boldrei's Feast (9 Rhaan) parliamentary and council elections.",
        scotPage: "SCoT pp. 39, 107–108"
      }
    ],
    services: [
      ["Observation Deck & Gallery Tour", "Free when Council is in recess"],
      ["Audience with Lord Mayor ir'Demell", "Requires Citadel escort or councilor's letter (+2 Diplomacy)"],
      ["Boldrei's Feast Civic Cycle (9 Rhaan)", "Parliament 2 yrs · Council 3 yrs · Mayor review 4 yrs"],
      ["Regional Crown Tax & Tariff Filing", "Handled through lower Sun Tower ministries"]
    ],
    accessNote: "Public colonnade and lower clerk halls open by day; Council sessions are sealed by an elite troop of privately hired Council guards independent of the Sharn Watch.",
    hooks: [
      "Lower Central Councilor Sava Kharisa seeks independent investigators to expose municipal graft before her rivals silence her reform bills.",
      "Middle Central's Sorik Sensos is desperate for any scandal that will humble his Upper Central rival Javan Tomollan ahead of the next Boldrei's Feast review."
    ],
    canonNotes: "Hidden allegiances fracture the seventeen seats: Ilyra Boromar, Bestan ir'Tonn, Caskar Halavik, and Thurik Davandi form the 'Boromar Block'; Bestan ir'Tonn is simultaneously an Inspired mind-seed mole for Tirashana and the Dreaming Dark; Borian Haldorak sits on the Aurum's Gold Concord; and Lower Tavick's Councilor 'Kilk' is a shared changeling persona rotated by the Tyrants (sometimes played by Ek himself) (SCoT pp. 108–111)."
  },
  "city-archive-vasha-tower": {
    architecture: "An imposing, completely windowless stone block engineered near Vasha Tower's pinnacle to protect fragile parchment and Sivis resilient documents from fire, dampness, and aerial intrusion. Narrow warded portals and clerk checkpoints divide the public inquiry desk from miles of shelved folios.",
    wings: [
      {
        name: "Hall of Vital Rolls",
        role: "Birth, Marriage & Death Registries",
        detail: "Chronological ledgers recording citizens' lineages, inheritances, and estate successions across Sharn's wards.",
        scotPage: "SCoT p. 39"
      },
      {
        name: "Chamber of Deeds & Tower Charters",
        role: "Real Property Vault",
        detail: "Holds foundational tower deeds, skybridge easements, and commercial titles dating back to King Galifar I's reconstruction.",
        scotPage: "SCoT p. 39"
      },
      {
        name: "Marque & Identity Ledger Room",
        role: "Customs & Citizenship Verification",
        detail: "Stores master duplicates of notarized identification papers and 500-galifar Letters of Marque used by magistrates to expose forgeries.",
        scotPage: "SCoT pp. 39, 129"
      },
      {
        name: "Citadel Reading Room",
        role: "Restricted Inquiry Annex",
        detail: "Private inspection alcoves reserved for Crown investigators and senior House scribes auditing sensitive civic records.",
        scotPage: "SCoT p. 39"
      }
    ],
    services: [
      ["King's Citadel Agents", "Unrestricted statutory access to all stacks"],
      ["Single-Record Favor Inspection", "Requires high City Council or Dragonmarked House contact"],
      ["Deed & Title Verification", "Processed through Vasha Tower chief registrars"],
      ["Historical & Legal Research", "Primary civic archive alongside Morgrave Library (SCoT p. 23)"]
    ],
    accessNote: "Closed to the general public; only King's Citadel agents enjoy unrestricted entry, though callers with Dragonmarked House or Council sponsorship can pull a single record file by calling in a favor.",
    hooks: [
      "An ancient Stormhold or Broken Arch tower deed buried in Vasha Tower's stacks proves rightful ownership of a sealed lower-level vault.",
      "An inquisitive hired to clear an accused merchant needs a contact inside Highest Towers to compare a suspect Letter of Marque against Vasha Tower's master copy."
    ],
    canonNotes: "Forgers working for the Tyrants and corrupt House Sivis heirs occasionally attempt to plant or alter master identity entries inside Vasha Tower so high-paying clients with new Shifting Hall identities can survive even a Citadel background audit (SCoT pp. 39, 127, 131)."
  },
  "lyrandar-airship-tower": {
    architecture: "A soaring stone-and-glassteel spire topped with cantilevered mooring masts, elemental docking cradles, and wind-buffered embarkation promenades. Directly beneath the mooring crown sit House Lyrandar's air-transport dispatch halls and a bustling skycoach concourse.",
    wings: [
      {
        name: "Mooring Crown & Elemental Cradles",
        role: "Continental Airship Berths",
        detail: "High-altitude docking arms engineered for House Lyrandar elemental airships arriving from Fairhaven, Flamekeep, Korth, Wroat, and Korranberg.",
        scotPage: "SCoT p. 39"
      },
      {
        name: "Windwrights' Air-Transport Office",
        role: "Flight Charter & Cargo Registry",
        detail: "Large Upper Central office managing passenger bookings, air-freight manifests, and weather-shaping schedules under Solia d'Lyrandar's oversight.",
        scotPage: "SCoT p. 45"
      },
      {
        name: "Skycoach Concourse & Guide Promenade",
        role: "City Transit Transfer Deck",
        detail: "Hovering skycoaches and licensed city guides linger along the outer balconies, competing to ferry disembarking dignitaries across the wards.",
        scotPage: "SCoT pp. 20, 24, 39"
      },
      {
        name: "Diplomatic Customs Salon",
        role: "VIP Arrival Lounge",
        detail: "Discreet Upper Central reception parlor sparing noble passengers and envoys the chaotic inspections of Terminus below.",
        scotPage: "SCoT p. 39"
      }
    ],
    services: [
      ["Continental Airship Passage", "Standard Lyrandar rates (50% off for Favored in House DC 15)"],
      ["Off-Route Airship Charter", "Requires Favored in House DC 25 + full charter fare (no Xen'drik flights)"],
      ["Skycoach Fare from Docking Tower", "1 silver sovereign per mile (~2–6 sp across wards)"],
      ["Licensed City Guide / Escort Guide", "1 sp/day ordinary | 25 sp/day upscale escort (SCoT p. 20)"]
    ],
    accessNote: "Concourse open to ticketed passengers, skycoach pilots, and vetted guides; Upper Central Watch patrols keep pickpockets and dockside thugs out of Lyrandar Tower.",
    hooks: [
      "Note to expedition planners: House Lyrandar airships do not fly regular routes across the Thunder Sea to Xen'drik—explorers must book a wind galleon or elemental galleon at Cliffside instead.",
      "An airship arriving late from Korth carries a sealed diplomatic pouch that three rival envoys from Ambassador Towers have sent agents to intercept on the skycoach deck."
    ],
    canonNotes: "Former Lyrandar trade negotiator Councilor Javan Tomollan parted ways acrimoniously with House Lyrandar despite owing his fortune to them, creating quiet friction between Sun Tower and Lyrandar Tower over upper-airspace tariffs (SCoT pp. 40, 108)."
  },
  "cannith-tower": {
    architecture: "A marvel of arcane engineering piercing three vertical strata—Granite Halls at its base, Dragon Towers at its heart, and Highest Towers at its crown—buttressed by the enchanted flying buttresses Cannith artificers pioneered for Sharn's skyline.",
    wings: [
      {
        name: "Dragon Towers Diplomatic Enclave",
        role: "Chancery of Cannith South",
        detail: "Middle Central treaty halls, contract chambers, and Baron Merrix d'Cannith's formal audience suites serving Dragonmarked peers and Crown ministers.",
        scotPage: "SCoT pp. 44–45, 113"
      },
      {
        name: "Highest Towers Fabricators' Galleries",
        role: "Upper-Tier Masterwork Studios",
        detail: "Exclusive Upper Central storefronts where master artificers and Fabricators' Guild jewelers take bespoke commissions up to Upper Central's 100,000 gp limit.",
        scotPage: "SCoT pp. 39, 44–45"
      },
      {
        name: "Granite Halls Artisan Arcades",
        role: "Lower Central Craft Workshops",
        detail: "Accessible street-level workshops and Tinkers' Guild counters offering masterwork tools, repairs, and Cannith-sealed potions.",
        scotPage: "SCoT pp. 44–45, 48"
      },
      {
        name: "Tarya d'Cannith's Alchemy Laboratories",
        role: "Potion & Infusion Research Wing",
        detail: "High-output alchemical chambers overseen by Tarya d'Cannith (protected by her iron defender homunculus), streamlining healing potions and alchemist's fire.",
        scotPage: "SCoT p. 113"
      }
    ],
    services: [
      ["Cannith-Sealed 1st-Level Potions", "Standard market rates (50 gp); guaranteed purity"],
      ["Tinkers' & Fabricators' Guild Repairs", "Mundane & make whole arcane restoration"],
      ["Civic Structural & Skybridge Engineering", "Contracted directly with Sharn's City Council"],
      ["Favored in House Support", "Least/Lesser/Greater Mark aid (Diplomacy DC 15/20/25, SCoT p. 44)"]
    ],
    accessNote: "Fabricators' Guild arcades in Highest Towers and Granite Halls welcome paying patrons; inner Dragon Towers enclave floors require House business or an appointment with Cannith factors.",
    hooks: [
      "Tarya d'Cannith is quietly recruiting capable investigators to trace the mysterious Droaamite stimulant dragon's blood back to its source and uncover its hidden side effects.",
      "Baron Merrix d'Cannith pays handsomely for pre-Galifar construct schematics from Xen'drik or lost Cannith prototypes recovered from the Mournland."
    ],
    canonNotes: "While Dragon Towers handles diplomacy, Merrix conducts his true work deep in Ashblack's Forgehold, where he hides an illegal operational creation forge. Furthermore, several Sharn Cannith tinkers secretly revere the Traveler as god of artifice—creating a covert bond between parts of House Cannith and the changeling Tyrants (SCoT pp. 100, 112–113)."
  },
  "the-korranath": {
    architecture: "Ringed by a stately white-stone colonnade, the sanctuary rises into a breathtaking 100-foot-wide interior dome sheeted in gold leaf and encrusted with precious gems. Underfoot, mosaic floors of cut semiprecious stone surround solid-gold altars and liturgical vessels guarded round the clock by heavily armed temple soldiers.",
    wings: [
      {
        name: "The Hundred-Foot Golden Dome",
        role: "Central Sanctuary & Mosaic Nave",
        detail: "Gem-studded rotunda where pilgrims make coin offerings at solid-gold altars beneath the vigilant eyes of private temple guards.",
        scotPage: "SCoT p. 40"
      },
      {
        name: "Grand Merchant Colonnade",
        role: "Outer Processional & Oath Walk",
        detail: "Marble portico overlooking Korranath's banks and moneychangers, favored by financiers formalizing partnerships on the first Far of Therendor.",
        scotPage: "SCoT pp. 31, 40"
      },
      {
        name: "Chancery of the High Priest",
        role: "Ceremonial Prelate's Suite",
        detail: "Offices of High Priest Kalphan Riak; uniquely in Sharn, the Lord Mayor appoints the Korranath's high priest annually, and the officeholder is rarely an ordained cleric.",
        scotPage: "SCoT p. 40"
      },
      {
        name: "Temple Treasury & Guardroom",
        role: "Vaulted Sacristy",
        detail: "Fortified lower chambers housing the temple's solid-gold sacral regalia and the barracks of its private guard company.",
        scotPage: "SCoT p. 40"
      }
    ],
    services: [
      ["Public Worship & Sightseeing", "Open daily under heavy temple-soldier scrutiny"],
      ["Trade & Caravan Blessing Offerings", "Customary tithe scaled to venture size"],
      [
        "Feast of Kol Korran (First Far of Therendor)",
        "Grand commercial holy day & investor reception (SCoT p. 31)"
      ],
      ["Divine Spellcasting Note", "High Priest is a lay appointee; seek Sovereign Towers for high miracles"]
    ],
    accessNote: "Sanctuary floor open to pilgrims and sightseers during daylight hours; armed temple soldiers watch every visitor's hands near the gemstone mosaics.",
    hooks: [
      "A merchant consortium insists on signing an expedition charter beneath the Korranath's golden dome—only for a rival bidder to contest the blessing before High Priest Kalphan Riak.",
      "Devout worshippers from High Hope grumble that the Korranath honors greed far more than honest trade, noting its mayoral appointee cannot channel a single divine prayer."
    ],
    canonNotes: "High Priest Kalphan Riak (NE human expert 5/sorcerer 5), who holds controlling stakes in six of Sharn's ten banks from his mansion atop Andith Tower, sits on the Aurum's ruling Platinum Concord—turning the Korranath's back rooms into a discreet nexus for Aurum market manipulation across Breland (SCoT p. 40)."
  },
  "kundarak-bank-and-vaults": {
    architecture: "An impregnable dwarven-engineered fortress-spire of reinforced granite, mithral grilles, and interlocking arcane seals crowning Kundarak Tower. Upper banking halls gleam with polished stone counters, while deep interior shafts descend into glyph-warded vault tiers patrolled by the 60-strong Kundarak Silver Guard.",
    wings: [
      {
        name: "Grand Counting Hall",
        role: "Letters of Credit & Currency Exchange",
        detail: "Main Upper Central banking floor issuing House Kundarak letters of credit, exchanging foreign coinage, and underwriting tower construction loans.",
        scotPage: "SCoT pp. 12, 40"
      },
      {
        name: "Presidential Chambers of Daphanë d'Kundarak",
        role: "Executive Suite",
        detail: "High-tower offices of bank president and Sharn enclave leader Daphanë d'Kundarak, who wields quiet leverage over nearly every major building project in Sharn.",
        scotPage: "SCoT p. 40"
      },
      {
        name: "The Vaults",
        role: "Insured Long-Term Relic Treasury",
        detail: "Lowest levels of the bank operating as an ultra-secure long-term depository for small- to medium-sized treasures (distinct from magically linked short-term safe-deposit boxes).",
        scotPage: "SCoT pp. 24, 40"
      },
      {
        name: "Silver Guard Redoubt",
        role: "Abjuration & Security Garrison",
        detail: "Watch-posts of House Kundarak's elite dwarven warders, iron defenders, and abjurers maintaining arcane locks, glyphs of warding, and dimensional anchors.",
        scotPage: "SCoT pp. 40, 114–115"
      }
    ],
    services: [
      [
        "The Vaults High-Security Storage",
        "15 galifars/month (includes full theft insurance; physical retrieval only)"
      ],
      [
        "Kundarak Arcane Seal Installation",
        "150 galifars (dimensional portal + two keyed access rings, SCoT p. 169)"
      ],
      ["Letters of Credit & Moneychanging", "Standard House Kundarak commission across Khorvaire"],
      [
        "Bonded Cargo Warehouses (Precarious / Cogsgate)",
        "2× standard warehouse rate (warded with glyphs & seal of the magi)"
      ]
    ],
    accessNote: "Counting halls open to depositors during business hours; access to The Vaults requires multi-factor arcane key verification and Silver Guard escort.",
    hooks: [
      "An explorer holding a centuries-old Kundarak vault key recovered in Xen'drik petitions Daphanë d'Kundarak to honor the ancient deposit contract.",
      "Rumors swirl that an audacious thief crew is studying the architectural history of Kundarak Tower—a suicide run that has the Silver Guard doubling night watches."
    ],
    canonNotes: "Breland owes colossal Last War debts to House Kundarak, giving Daphanë d'Kundarak quiet political leverage over both Crown ministries and the Sixty Families. House Tarkanan views The Vaults as the ultimate prize to humiliate the Dragonmarked Houses, while the Aurum's Kalphan Riak controls six of the nine rival banks in Korranath and Korran-Thiven (SCoT pp. 40, 114–115)."
  },
  "aurora-gallery": {
    architecture: "An elegant gallery-spire of pale marble, velvet-draped viewing salons, and warded display cases illuminated by tailored glamers. Private bidding boxes overlook the main auction podium so anonymous nobles and Dragonmarked factors can compete without exposing their identities on the floor.",
    wings: [
      {
        name: "The Grand Auction Rotunda",
        role: "Bidding Floor & Private Boxes",
        detail: "Tiered amphitheater where rare weapons, wondrous relics, and Xen'drik masterpieces go under the gavel at 80% to 140% (2d4+6 × 10%) of standard market value.",
        scotPage: "SCoT p. 41"
      },
      {
        name: "Appraisal & Consignment Chambers",
        role: "Acquisition Desk",
        detail: "Discreet divination-screened rooms where gallery appraisers purchase uncharged magic items outright at 50% of market value up to 130,000 gp.",
        scotPage: "SCoT p. 41"
      },
      {
        name: "Illuminated Preview Salon",
        role: "Catalog Exhibition Hall",
        detail: "Heavily warded display gallery allowing vetted buyers to inspect upcoming auction lots prior to bidding.",
        scotPage: "SCoT p. 41"
      },
      {
        name: "Bonded Vault & Settlement Desk",
        role: "Kundarak-Backed Escrow",
        detail: "Handles letters of credit, notarized Records of Legal Acquisition, and secure delivery of high-value lots.",
        scotPage: "SCoT pp. 41, 129"
      }
    ],
    services: [
      ["High-Value Magic Item Availability", "Up to 130,000 gp market price (20% chance for specific rare item)"],
      ["Auction Purchase Price Range", "80%–140% of market price (2d4+6 × 10%)"],
      [
        "Direct Sale to Aurora Gallery",
        "50% of market price (up to 130,000 gp; rarely buys charged wands/staves)"
      ],
      [
        "Legal Requirement for Relics",
        "Sellers of Xen'drik relics must present a valid Letter of Marque (SCoT p. 129)"
      ]
    ],
    accessNote: "Preview salons require noble attire and proof of credit or legitimate seller credentials; partially charged wands and staves are rarely accepted (try Everbright instead).",
    hooks: [
      "An upcoming Aurora Gallery lot includes an heirloom blade lost during the Last War—drawing rival bidders from Aundair, Karrnath, and the Sixty Families.",
      "Returning explorers with a 60,000-galifar Xen'drik artifact find Aurora Gallery the only buyer in Sharn liquid enough to pay full half-value in Kundarak script."
    ],
    canonNotes: "Crystal Bridge aristocrat and Aurum collector Haras Kant closely monitors Aurora Gallery's gemstone lots—and if outbid on a magical gem he covets, he readily dispatches hired thieves to seize it after the auction (SCoT pp. 41, 80)."
  },
  "kings-citadel": {
    architecture: "A grim stone fortress-within-a-spire fronted by a broad, knight-guarded sky-balcony in Middle Central, while its four-level maximum-security prison crowns the upper shaft—isolated across a sheer 500-foot vertical drop bridged solely by an open-sided arcane lift moving 10 feet per round under four archer sniper nests.",
    wings: [
      {
        name: "Hall of the Knight-Marshal & King's Swords",
        role: "Crown Command & Martial Bastion",
        detail: "Headquarters of Knight-Marshal Sir Banarak Tithon and Lt. Eld ir'Zarna's nine-soldier squad of the King's Swords, empowered to supersede Watch jurisdiction on any matter of national security.",
        scotPage: "SCoT pp. 138–140"
      },
      {
        name: "Chambers of the King's Dark Lanterns",
        role: "Counterespionage & Intelligence Desk",
        detail: "Directed by gnome spymaster Capt. Talleon Haliar Tonan with 23 field operatives tracking foreign spies, saboteurs, and treason across Ambassador Towers and the lower wards.",
        scotPage: "SCoT pp. 139–140"
      },
      {
        name: "Sanctum of the King's Wands & Watch HQ",
        role: "Arcane Support & Municipal Command",
        detail: "Houses Lt. Zaira Dane's seven-mage King's Wands detachment alongside Lord Commander Iyan ir'Talan's central administrative offices for the Sharn Watch.",
        scotPage: "SCoT pp. 135, 140"
      },
      {
        name: "Citadel Observation Deck & 500-Foot Lift",
        role: "Prison Entry Checkpoint",
        detail: "Guarded by a Watch post, four sniper posts 150 feet overhead, and a Blackened Book countermage tending a floor-fused crystal ball with telepathy that monitors every cell.",
        scotPage: "SCoT p. 133"
      },
      {
        name: "The Four-Level High-Security Prison",
        role: "Crown Detention & Impound Vaults",
        detail: "Level 1 holds four Watch posts, a cleric of Aureon, and four Vadalis horrid wolves; Level 2 holds mess and baths; Level 3 has 25 arcane-sealed steel cells; Level 4 has 25 adamantine-doored cells (DC 48) lined with blindness glyphs of warding and wizard's manacles.",
        scotPage: "SCoT p. 133"
      }
    ],
    services: [
      ["Crown Jurisdiction", "Supersedes Sharn Watch on treason, espionage & existential threats"],
      [
        "Mandatory Citizen Requisition",
        "Refusing a direct Citadel summons constitutes treason (no pay required)"
      ],
      ["Treason Trials", "Tried directly by the Citadel without a jury (exile, prison, or execution)"],
      ["Impounded Gear Vaults", "Holds confiscated magic weapons, armor & wands from convicted felons"]
    ],
    accessNote: "Outer balcony accessible for official Crown reporting, though unexpected visitors receive a frosty reception; upper prison tiers are sealed behind a 500-foot drop and lethal sniper overwatch.",
    hooks: [
      "Devout King's Wands commander Lt. Zaira Dane quietly recruits honorable outsiders to stop a supernatural injustice in the lower wards that Dark Lanterns chief Talleon refuses to touch.",
      "A foreign noble or prized magic weapon is being held inside Level 4's adamantine cells awaiting royal diplomatic negotiations with Aundair."
    ],
    canonNotes: "Grief-stricken over his family's death in an Aundairian war strike, Sir Banarak Tithon leaves daily operations to ruthless Dark Lanterns chief Capt. Talleon Haliar Tonan—who schemes to replace Banarak, coerces adventurers via leverage rather than gold, and maintains covert 'friendly deals' with the Tyrants (via Councilor Kilk), the Boromar Clan, and even House Tarkanan so long as they report foreign spies (SCoT p. 139)."
  },
  "ambassador-towers-embassies": {
    architecture: "Nine grand stone embassy blocks and sixty diplomatic residences draped in national heraldry—ranging from Karrnath's brooding martial fortress and Riedra's austere, stone-faced compound to Cyre's poignant pre-war chancery where warforged sentinel Holt still stands eternal vigil on the steps.",
    wings: [
      {
        name: "Five Nations Chanceries (Aundair, Cyre, Karrnath & Thrane)",
        role: "Treaty Powers Row",
        detail: "Includes Aundair's cultured salons (Alais & Helais ir'Lantar), Cyre's refugee-advocacy mission (Lord Jairan ir'Dain, Tyrala & warforged guard Holt), Karrnath's garrisoned fortress (Syra ir'Tarrn, Malen Torr & Capt. Kanarr Talan), and Thrane's ecclesiastical legation (Lady Anador ir'Laisha).",
        scotPage: "SCoT pp. 42, 116–122"
      },
      {
        name: "Zilargo & Mror Holds Consulates",
        role: "Gnomish & Dwarven Trade Missions",
        detail: "Ambassador Tasho Mol Doras and archivist Doran Del Doras coordinate Korranberg diplomacy for Zilargo, while Mror Consul Lain of Clan Soldorak brokers iron, silver, and banking ventures.",
        scotPage: "SCoT pp. 120, 122"
      },
      {
        name: "Riedran & Aereni Overseas Legations",
        role: "Trans-Oceanic Embassies",
        detail: "Eloquent Riedran Ambassador Jorasesh, hostess Helkashtai, and Cmdr. Minharkhad represent Sarlona's Unity of Riedra, while Lady Taelira represents Aerenal's Sibling Kings alongside Shae Lias.",
        scotPage: "SCoT pp. 115–116, 120–121"
      },
      {
        name: "Talenta, Valenar & Lhazaar Missions",
        role: "Younger Realms Consulates",
        detail: "Talenta's R'tannan prefers Little Plains dino-betting stalls, Valenar bard-envoy Daera Sorandal courts gallant duels, and Lhazaar trade factors negotiate maritime charters.",
        scotPage: "SCoT pp. 120–122"
      }
    ],
    services: [
      [
        "Diplomatic Letters, Visas & Trade Writs",
        "Issued to citizens of the 11 represented Thronehold & overseas powers"
      ],
      ["New Cyre Refugee Advocacy", "Handled by Lord Jairan ir'Dain at the surviving Cyran Embassy"],
      ["Unrepresented Realms Note", "Droaam & Darguun lack embassies; Q'barra settlers consult Joseth ir'Kalain"],
      ["Upscale Escort-Guides (Ambassador Towers)", "25 silver sovereigns/day (SCoT p. 20)"]
    ],
    accessNote: "Public reception desks review travel papers during daylight hours; inner chanceries enjoy diplomatic immunity and are heavily warded by national guards.",
    hooks: [
      "Warforged bodyguard Holt has stood motionless on the Cyran Embassy steps since the Day of Mourning, waiting for a lost courier whose dispatch box just surfaced in Lower Dura.",
      "Valenar envoy Daera Sorandal is openly provoking veteran Brelish officers—and Lord Kellas ir'Moran in Skysedge Park—ahead of the Day of Ashes."
    ],
    canonNotes: "Ambassador Towers is a nest of shadow warfare: Aundair's twin envoys Alais and Helais ir'Lantar are secret pawns of the Lords of Dust rakshasa Zathara; Zilargo's Doran Del Doras commands Trust assassin Madra Sil Sarin (an invisible gnome rogue haunting the spires); Mror Consul Lain Soldorak belongs to the Aurum; Riedra's Ambassador Jorasesh has ironically been kept ignorant of Tirashana's local Dreaming Dark cell; and Athania's Companions is a covert House Phiarlan spy ring harvesting diplomatic pillow-talk (SCoT pp. 42–44, 116–123)."
  },
  "twelve-dragonmarked-enclaves": {
    architecture: "A glittering constellation of House-sigiled spires—led by Sivis Tower's calligraphic marble halls, Tharashk's three-tower complex near Sword Point, Jorasco's Great Healing Hall, and Cannith Tower—patrolled by liveried House retainers, Warning Guild bodyguards, and Deneith sentinels.",
    wings: [
      {
        name: "Sivis Tower (Speakers' Guild & Kundarak Enclave)",
        role: "Central Communications & Warding Spire",
        detail: "Shared by Solirion Torralyn d'Sivis—operating Sharn's largest message station (only site offering sending and whispering wind)—and Daphanë d'Kundarak's mosaic-vaulted diplomatic enclave.",
        scotPage: "SCoT pp. 13, 45, 115"
      },
      {
        name: "Tharashk Three-Tower Complex & Globe Agency",
        role: "Finders' Guild Headquarters",
        detail: "Sprawling multi-level compound near Sword Point housing much of Sharn's half-orc community under master inquisitive Yevgen Torrn, alongside Kava Velderan's elite Globe Information Agency.",
        scotPage: "SCoT p. 44"
      },
      {
        name: "Jorasco Great Healing Hall",
        role: "Premier Medical & Restoration Sanctuary",
        detail: "Central hospital of the Healers' Guild capable of treating curses, diseases, and grievous wounds—and one of the rare places in Sharn where raise dead can be commissioned for gold.",
        scotPage: "SCoT pp. 20–21, 44"
      },
      {
        name: "Lyrandar, Deneith, Orien & Vadalis Chanceries",
        role: "Transport, Sentinel & Beastcraft Halls",
        detail: "Solia d'Lyrandar coordinates air and river offices from here alongside House Orien's caravan registry, House Deneith's Defender's Guild, and House Vadalis's handlers.",
        scotPage: "SCoT pp. 44–45, 114"
      },
      {
        name: "Ghallanda, Medani, Phiarlan & Thuranni Halls",
        role: "Hospitality, Warning & Shadow Arts Enclaves",
        detail: "Hosts House Ghallanda's rotating monthly heroes' feast salon, House Medani's Warning Guild, and rival elven artistic enclaves of Phiarlan and Thuranni.",
        scotPage: "SCoT pp. 16, 27, 44"
      }
    ],
    services: [
      [
        "House Sivis Speaking Stone / Whispering Wind / Sending",
        "5 gp/page (+15 sp delivery) | 50 gp | 250 gp (SCoT p. 13)"
      ],
      ["House Jorasco Healing & Raise Dead", "Standard Healers' Guild rates (free 1-mo care at Favored DC 15)"],
      ["House Ghallanda Monthly Heroes' Feast", "Rotates between Dragon Towers, Ghallanda Hall & Little Plains"],
      ["Favored in House Requisitions", "Least/Lesser/Greater Mark (DC 15/20/25); 1-day marked hireling (DC 25)"]
    ],
    accessNote: "Public guild counters, Sivis message desks, and Jorasco clinics welcome all solvent clients; residential and executive House floors require lineage credentials or formal appointments.",
    hooks: [
      "Kava Velderan at the Globe Information Agency only takes cases her junior inquisitives deem 'impossible'—and she has just posted a discreet retainer for a vanished Zilargo courier.",
      "House Phiarlan and House Thuranni enclaves sit barely two skybridges apart, turning every cultural reception in Dragon Towers into a polite duel of intrigue."
    ],
    canonNotes: "Hidden right in the shadow of the twelve enclaves stands a spacious private manor secretly serving as Thora Tavin's House Tarkanan headquarters—mocking the Dragonmarked Houses from within their own district while plotting thefts and assassinations against them. Meanwhile, Sadran d'Deneith and twin marshals Lalia and Tasra d'Deneith are secretly possessed by Dreaming Dark quori spirits (SCoT pp. 45, 114)."
  },
  "pavilion-of-the-host": {
    architecture: "A monumental open-centered stone spire encircled by nine distinct marble fane-chapels linked by statuary colonnades and sacred mosaic terraces, with multiple residential levels below housing hundreds of ordained priests,choristers, and acolytes.",
    wings: [
      {
        name: "The Central Sacrificial Pavilion",
        role: "Pan-Pantheon Open Rotunda",
        detail: "Open-air ceremonial court where High Priest Phthaso Mogan leads major citywide offerings and holy-day rites honoring the entire Sovereign Host.",
        scotPage: "SCoT p. 46"
      },
      {
        name: "The Ring of Nine Sovereign Temples",
        role: "Dedicated Deity Sanctuaries",
        detail: "Nine perimeter temples dedicated individually to Arawai, Aureon, Balinor, Boldrei, Dol Arrah, Dol Dorn, Kol Korran, Olladra, and Onatar, holding ancient relics brought up from old Godsgate.",
        scotPage: "SCoT pp. 46, 62"
      },
      {
        name: "Clerical Cloisters & Reliquary Tiers",
        role: "Lower Residential & Archive Levels",
        detail: "Tower levels directly beneath the Pavilion housing Sovereign clergy, liturgical vestments, and sacred judicial seals.",
        scotPage: "SCoT p. 46"
      },
      {
        name: "Shrine Walk of the Saints",
        role: "Votive Alcoves",
        detail: "Surrounding devotional niches including smaller shrines to Aureon, Dol Arrah, Onatar, and quietly tolerated offerings to the Traveler.",
        scotPage: "SCoT p. 45"
      }
    ],
    services: [
      [
        "Pan-Pantheon Holy Days",
        "Sun's Blessing (15 Therendor), Aureon's Crown, Boldrei's Feast (SCoT pp. 30–31)"
      ],
      [
        "Clerical Spellcasting & Divinations",
        "Standard temple donations; major miracles require worthy service (SCoT pp. 20, 24)"
      ],
      [
        "Judicial Mark of Justice",
        "Administered by High Priest Phthaso Mogan for high-profile court sentences (SCoT p. 134)"
      ],
      ["Relic & Undead Counsel", "Sincere guidance from High Priest Phthaso Mogan (NG dwarf cleric 10)"]
    ],
    accessNote: "Central Pavilion and all nine perimeter temples stand open to worshippers and pilgrims daily; lower reliquary vaults are restricted to senior Host prelates.",
    hooks: [
      "Unlike many complacent prelates in Sovereign Towers, High Priest Phthaso Mogan remains genuinely devout and occasionally seeks honorable champions to recover stolen Godsgate relics from Fallen.",
      "A wealthy defendant offered a judicial mark of justice in lieu of Citadel imprisonment begs the party to prove who framed him before someone tricks him into triggering the curse."
    ],
    canonNotes: "While Phthaso Mogan himself is a sincere NG 10th-level cleric, much of Sovereign Towers' lesser temple bureaucracy has grown cold, ritualistic, and venal since abandoning Lower Dura's old Godsgate centuries ago—creating sharp contrast with earnest parish shrines in High Hope (SCoT pp. 46, 81–82)."
  },
  "cathedral-of-the-cleansing-flame": {
    architecture: "A soaring gothic-spired cathedral of pale marble, silver-inlaid lancet windows, and blazing continual-flame braziers rising across from the Pavilion of the Host. Within its consecrated walls, Church Ministry canon law legally supersedes municipal Watch authority.",
    wings: [
      {
        name: "Nave of the Silver Brazier",
        role: "High Sanctuary",
        detail: "Towering vaulted hall where silver-armored choristers and prelates conduct formal rites attended by Thrane envoy Lady Anador ir'Laisha and upper-ward nobles.",
        scotPage: "SCoT pp. 46, 122"
      },
      {
        name: "Throne Room of the Archierophant",
        role: "Ecclesiastical Chancery",
        detail: "Audience chamber where Archierophant Ythana Morr receives petitioners in ceremonial full plate, manages parish funding, and oversees Sharn's Flame hierarchy.",
        scotPage: "SCoT p. 46"
      },
      {
        name: "Ministry Tribunal & Exorcism Vaults",
        role: "Canon Law Sanctum",
        detail: "Warded lower chapels where Church Ministry authority supersedes local Brelish law in matters of demonic or undead possession.",
        scotPage: "SCoT p. 130"
      },
      {
        name: "Cathedral Templar Cloister",
        role: "Ceremonial Honor Guard",
        detail: "Barracks of silver-liveried cathedral templars—well-funded at the expense of outlying parishes like Coldflame Keep in High Hope.",
        scotPage: "SCoT pp. 46, 82"
      }
    ],
    services: [
      ["High Services & Silver Flame Blessings", "Attended by upper-ward gentry and Thrane dignitaries"],
      [
        "Ecclesiastical Sanctuary & Canon Rulings",
        "Church Ministry holds sole jurisdiction inside Flame temples (SCoT p. 130)"
      ],
      ["Holy Days Observed", "Tira's Sacrifice, Baker's Night (14 Barrakas) & Fathen's Fall (SCoT p. 31)"],
      [
        "Sincere Parish Alternative",
        "Humble pilgrims often quietly referred to Coldflame Keep (High Hope) or Fathen's Shrine"
      ]
    ],
    accessNote: "Main nave open for worship; audiences with Archierophant Ythana Morr are tightly screened by cathedral chamberlains who swiftly dismiss unwelcome accusers.",
    hooks: [
      "Flamebearer Mazin Tana at Coldflame Keep laments that the Cathedral has drained templar funding from middle- and lower-ward parishes where supernatural threats actually prowl.",
      "Thrane's devout envoy Lady Anador ir'Laisha attends services here regularly and seeks honorable champions to investigate rumored necromancy near the City of the Dead."
    ],
    canonNotes: "Ironically, Sharn's grandest monument to purity is its most corrupt holy institution: Archierophant Ythana Morr (LE human cleric 11) covets wealth and political privilege, posts loyalist templars to spy on honest priests like Mazin Tana, and actively cooperates with the Lords of Dust rakshasa Zathara in Khyber's Gate (SCoT pp. 46, 82)."
  },
  "sword-point-garrison": {
    architecture: "An awe-inspiring aerial citadel uniting five massive towers around a suspended open-air drill platform a half-mile high, complete with battlemented ramparts, a 10-cell ward holding prison, an Eye of Aureon magistrate's court, and a neighboring martial Temple of Dol Arrah.",
    wings: [
      {
        name: "The Half-Mile Sky-Yard",
        role: "Suspended Five-Tower Drill Platform",
        detail: "Vast open-air parade deck linking all five garrison spires where 504 Watch officers muster across day (152), evening (176), and night (176) shifts.",
        scotPage: "SCoT pp. 38, 47"
      },
      {
        name: "Command Keep of Belew Yorgan",
        role: "Precinct Headquarters",
        detail: "Offices of Commander Belew Yorgan (LE dwarf warrior 3/fighter 5), who concentrates patrols around banks, embassies, and Dragonmarked enclaves.",
        scotPage: "SCoT pp. 47, 136"
      },
      {
        name: "Sword Point Ward Courthouse",
        role: "Magistrate & Eye of Aureon Court",
        detail: "Tries Central Plateau detainees within 1d6–1 days using an Eye of Aureon truth-dais, a magewright perceptor with a pendant of mystic warning, and a nine-citizen jury.",
        scotPage: "SCoT p. 132"
      },
      {
        name: "Ten-Cell Garrison Holding Prison",
        role: "Pre-Trial Lockup",
        detail: "Ten stone cells (holding up to 8 prisoners each) secured by iron doors (Open Lock DC 40) and masterwork manacles for spellcasters awaiting evaluation.",
        scotPage: "SCoT pp. 133, 2597"
      }
    ],
    services: [
      ["Central & Northedge Watch Strength", "504 guards (152 day / 176 evening / 176 night)"],
      [
        "Criminal Reporting & Bounty Posting",
        "Immediate response in Upper/Middle Central; slow in Lower Central"
      ],
      ["Ward Jury Duty Stipend", "1 silver sovereign/day for 9-citizen weekly juries (SCoT p. 132)"],
      [
        "Minor Assault Fine (With ID Papers)",
        "5 sp per mark on papers (5× fine if lacking ID papers, SCoT p. 127)"
      ]
    ],
    accessNote: "Public desk and magistrate galleries open daily; battlement walls, armories, and holding cells restricted to Watch officers and accredited barristers.",
    hooks: [
      "Because Commander Yorgan refuses to spare patrols for Northedge or Lower Central's bohemian alleys, neighborhood merchants hire independent troubleshooters instead.",
      "A wrongly accused scribe held in Sword Point's 10-cell lockup has three days before standing on the Eye of Aureon dais and needs an advocate to uncover the real culprit."
    ],
    canonNotes: "Commander Belew Yorgan is a greedy sycophant scrambling to curry favor simultaneously with the Citadel, City Council, Dragonmarked Houses, and Sovereign Towers prelates—and like many Watch officers outside Tavick's Landing, his sergeants readily weigh noble clothing (+4/+6) and gold bribes when taking sides in street disputes (SCoT pp. 47, 128, 136)."
  },
  "clifftop-adventurers-guild": {
    architecture: "A stout, trophy-hung gray granite guildhall overlooking the Dagger River bluffs in Clifftop, connected by busy skybridges to The Drunken Dragon tavern, Kurala's House of Healing, and the shimmering marble spire of the Esoteric Order of Aureon.",
    wings: [
      {
        name: "Korranor Hall & Charter Board",
        role: "Main Hiring & Patron Exchange",
        detail: "Central hall lined with expedition ledgers where Morgrave scholars, Tharashk prospectors, and noble patrons post retainers for Xen'drik, Q'barra, and Khyber delves.",
        scotPage: "SCoT pp. 17, 52–53, 145"
      },
      {
        name: "Cartography & Xen'drik Briefing Rooms",
        role: "Route Intelligence Archive",
        detail: "Map rooms where returning 2nd- to 5th-level guild explorers log Stormreach sea-lanes, jungle hazards, and ruin coordinates.",
        scotPage: "SCoT pp. 19–20, 53"
      },
      {
        name: "Members' Armory & Training Yard",
        role: "Sparring & Gear Lockers",
        detail: "Practice courts and secure kit lockers supporting members between voyages; guild badge holders also receive a 5% discount at The Dragon's Hoard nearby.",
        scotPage: "SCoT p. 53"
      },
      {
        name: "Sivis & Tharashk Liaison Desks",
        role: "Legal & Guide Dispatch",
        detail: "Direct referral notices connecting guild parties to House Tharashk frontier guides and gnome barrister Josilian Kan d'Tarlian next door.",
        scotPage: "SCoT p. 53"
      }
    ],
    services: [
      ["Annual Guild Membership Dues", "13 galifars/year (SCoT p. 14)"],
      ["Member Discount at The Dragon's Hoard", "5% off wondrous items & feather fall talismans (SCoT p. 53)"],
      [
        "Drunken Dragon Guild Bonus",
        "+1 circumstance bonus on Knowledge (local) & Gather Information (SCoT p. 53)"
      ],
      ["Pawnshop Liquidation (Clifftop)", "45% of value for non-stolen expedition salvage (SCoT p. 52)"]
    ],
    accessNote: "Public hiring board open to prospective patrons; full guild membership (13 gp/year) requires upholding the guild's honorable reputation and avoiding overt criminal rackets.",
    hooks: [
      "Joining Clifftop earns instant camaraderie across Upper Dura—and automatic hostility from Deathsgate Guild mercenaries who love ambushing Clifftop rivals in tavern alleys or Xen'drik ruins.",
      "House Tharashk's Clifftop office is recruiting an independent Clifftop party to guard a Q'barra dragonshard survey rather than paying rival House Deneith Blademarks."
    ],
    canonNotes: "Watch commanders and corrupt councilors alike maintain discreet contacts at Clifftop when they need capable outsiders to hunt fugitives or handle threats too embarrassing for the Redcloaks—occasionally framing stubborn parties first to coerce a 'special service' (SCoT pp. 130, 134)."
  },
  "esoteric-order-of-aureon": {
    architecture: "A slender spire of pure white marble woven with permanent glamers that make the stone shimmer as though forged from solid light. Ringing its base, the Mystic Market clusters half a dozen specialized magic smithies, wand-carvers, potion brewers, and divination parlors.",
    wings: [
      {
        name: "The Shimmering Sanctum & Spell Library",
        role: "Esoteric Order Headquarters",
        detail: "Houses luxury member quarters, high-security workshops (-10% item crafting cost), and grimoires specializing in abjuration, divination, evocation, transmutation, and universal magic.",
        scotPage: "SCoT pp. 53, 146–147"
      },
      {
        name: "Commission & Ethical Vetting Hall",
        role: "Public Arcane Spellcasting Desk",
        detail: "Offers up to 3rd- and 4th-level arcane spells at standard rates (24-hour preparation wait if needed), provided clients state their exact lawful purpose—never 'no questions asked.'",
        scotPage: "SCoT pp. 53, 147"
      },
      {
        name: "The Mithral Blade, Wise Wood & Moonlit Loom",
        role: "Mystic Market Arms, Wands & Attire",
        detail: "Magewright storefronts crafting steel and mithral arms up to +2 (Mithral Blade), trading wands and staves (Wise Wood), and tailoring enchanted garments (Moonlit Loom).",
        scotPage: "SCoT p. 54"
      },
      {
        name: "The Dragon's Hoard, Boldrei's Tears & Good Spirits",
        role: "Wondrous Gear & Potion Boutiques",
        detail: "The Dragon's Hoard stocks minor wondrous gear and feather fall talismans (20,000 gp cap; 5% Clifftop Guild discount), flanked by rival potion brewers Boldrei's Tears and Good Spirits.",
        scotPage: "SCoT pp. 53–54"
      }
    ],
    services: [
      [
        "Commercial Arcane Spellcasting (Up to 3rd/4th Lvl)",
        "Standard rates (must disclose lawful purpose; 24h prep if unready)"
      ],
      ["Order Initiation & Annual Dues", "1,000 gp initiation + 250 gp/caster level/yr + 10% commercial tithe"],
      [
        "Member Crafting & Component Perks",
        "Free sanctum board, -10% component & item creation cost, 50% scroll copy fee"
      ],
      ["Mystic Market Gold Piece Limit", "40,000 gp ward ceiling (20,000 gp at The Dragon's Hoard)"]
    ],
    accessNote: "Mystic Market shops and the Order's public commission hall welcome adventurers; inner sanctum libraries and workshops are restricted to sworn members of the Esoteric Order.",
    hooks: [
      "Warforged artificer Stone, one of the Order's newest initiates, seeks an explorer crew to test an experimental abjuration matrix in the ruins below Dura.",
      "Angering a single Esoteric Order wizard is dangerous business: the circle backs its brethren and can double commercial spellcasting fees across Sharn overnight."
    ],
    canonNotes: "Though revered by the King's Citadel and Church of the Silver Flame since jointly crushing the daelkyr-worshipping Closed Circle in 641 YK, many modern Esoteric Order wizards are coldly lawful neutral or lawful evil profiteers. Meanwhile, next door at The Augury, exiled Phiarlan elf magewright Kestia (18th-level magewright with an aberrant mark) outclasses the Order's diviners and protects her business from angry Dragonmarked Houses through rumoured secret leverage or profit-sharing (SCoT pp. 52, 147)."
  },
  "daggerwatch-garrison": {
    architecture: "Twin bastion-spires of siege-thickened granite linked by armored sky-ramps, central martial training grounds, rooftop hippogriff mews, a 10-cell garrison lockup, and a martial Temple of Dol Dorn.",
    wings: [
      {
        name: "Daggerwatch Watch Keep",
        role: "600-Officer Dura Watch Headquarters",
        detail: "Commands Dura and Cliffside's 576 active street guards (173 day, 202 evening, 201 night shifts) plus reserve staff, magistrate court, and 10-cell holding prison under Cmdr. Lian Halamar.",
        scotPage: "SCoT pp. 51, 54, 135"
      },
      {
        name: "Aerie of the Goldwings",
        role: "Hippogriff Sky-Cavalry Stables",
        detail: "Tower-crown mews and flight decks housing 25 House Vadalis-trained hippogriffs ridden by elite aerial Watch scouts responding to skybridge and mid-air emergencies.",
        scotPage: "SCoT pp. 54, 135"
      },
      {
        name: "Talain Garrison (Redcloak Battalion HQ)",
        role: "Siege-Proof Military Citadel",
        detail: "Heavily fortified sister fortress housing Capt. Khandan 'the Hammer' Dol, Lts. Meira and Molin Kaine, war-hardened Redcloak Strike Forces, countermages, and adepts.",
        scotPage: "SCoT pp. 54, 140–142"
      },
      {
        name: "Royal Guard Barracks & The Gold & White",
        role: "Ceremonial Guard & Veterans' Tavern",
        detail: "Quarters Capt. Toras Cant's scale-mailed Royal Guard detachment beside The Gold & White tavern, where Brelish war veterans gain +2 on local Gather Information checks.",
        scotPage: "SCoT pp. 54, 143"
      }
    ],
    services: [
      ["Dura & Cliffside Active Watch", "576 patrol/stationed guards + Goldwing hippogriff cavalry"],
      ["Redcloak Battalion Deployment", "Crisis strike force of last resort (summoned by Watch or Citadel)"],
      ["Daggerwatch Magistrate Court", "Eye of Aureon evaluations & 9-citizen Dura jury trials"],
      ["Gold & White Veteran Camaraderie", "+2 Gather Information / Knowledge (local) for Brelish war veterans"]
    ],
    accessNote: "Cleanest and most heavily patrolled streets in Dura—starting a brawl here invites an immediate Watch squad; Talain Garrison's inner Redcloak armories are strictly military-only.",
    hooks: [
      "Judges and tax collectors live clustered around Daggerwatch for safety, making The Gold & White the best place in Dura for Brelish veterans to hear Watch gossip.",
      "With the Race of Eight Winds approaching, Daggerwatch is hiring auxiliary scouts to spot sabotage along Upper and Middle Dura's sky-courses."
    ],
    canonNotes: "Corruption runs deep behind Daggerwatch's stone walls: Watch Commander Lian Halamar owes his rank to the Boromar Clan and squeezes them for steady tribute while refusing to march into Lower Dura against Daask; Royal Guard Capt. Toras Cant rents out his lawful-evil guardsmen as off-duty Boromar muscle in exchange for gold and dreamlily; and Redcloak Lt. Molin Kaine is being seduced into House Tarkanan's orbit by Thora Tavin (SCoT pp. 135–136, 141, 143)."
  },
  "citadel-of-the-sun": {
    architecture: "A majestic, slender spire whose stone blocks are permanently enchanted to gleam like burnished solid gold in the sunlight (much to the chagrin of beggars who try to scrape shavings from its base), crowned by an open sky-garden aerie.",
    wings: [
      {
        name: "The Sunlit Sanctuary",
        role: "Hall of Sun & Sword",
        detail: "Luminous main temple where knights, honorable soldiers, and Dura citizens gather for dawn prayers and Sun's Blessing (15 Therendor) peace vigils.",
        scotPage: "SCoT pp. 30, 55"
      },
      {
        name: "Aerie Garden of the Golden Griffons",
        role: "Sacred Summit Sanctuary",
        detail: "Lush rooftop garden home to three half-celestial golden griffons (7, 8, and 9 HD) touched by Dol Arrah; an oracle foretold they will rise to fight at the hour of Sharn's greatest peril.",
        scotPage: "SCoT p. 55"
      },
      {
        name: "Vestry of Priestess Aerela Tal",
        role: "Temple Preceptory",
        detail: "Modest chambers of veteran half-elf priestess Aerela Tal (LG adept 12), who refuses to sell divine miracles for coin alone but aids champions who bring light to Sharn's shadows.",
        scotPage: "SCoT p. 55"
      },
      {
        name: "Hope's Peak Pilgrim Terrace",
        role: "Neighboring Host & Flame Shrines",
        detail: "Connects to relocated lower-ward shrines across Hope's Peak where more pragmatic Dura clerics quietly sell up to 4th-level divine spellcasting (Knowledge [local] DC 15).",
        scotPage: "SCoT p. 55"
      }
    ],
    services: [
      [
        "Aid from Priestess Aerela Tal",
        "Granted in exchange for honorable quests against evil (never sold for gold)"
      ],
      [
        "Pragmatic Hope's Peak Shrines Nearby",
        "Up to 4th-level divine spells for coin (Knowledge [local] DC 15, SCoT p. 55)"
      ],
      [
        "Sun's Blessing (15 Therendor)",
        "Major festival of peace & illuminated vigils across Hope's Peak (SCoT p. 30)"
      ],
      [
        "Sacred Protection Warning",
        "Harming a golden griffon is a heinous sacrilege outraging all Dol Arrah faithful"
      ]
    ],
    accessNote: "Sanctuary open to all respectful worshippers from dawn to dusk; the rooftop griffon garden is strictly off-limits to trophy hunters and uninvited climbers.",
    hooks: [
      "Aerela Tal seeks trustworthy heroes to investigate disappearances in Lower Dura without alerting compromised Dura Watch captains—rewarding success with potent divine aid.",
      "One of the three golden griffons was spotted circling restlessly above Fallen at dawn, sparking anxious street prophecies that Sharn's 'greatest peril' is stirring."
    ],
    canonNotes: "While surrounding Hope's Peak priests quietly take coin under the table for 4th-level spells, Aerela Tal is incorruptible—making her a natural ally against Ythana Morr's compromised Silver Flame hierarchy or Zotharr's Radiant Idol cult in Boldrei's Hearth (SCoT pp. 46–47, 55)."
  },
  "the-bazaar-market": {
    architecture: "Twelve time-worn stone towers encircling a dense central web of canvas tents, rickety wooden booths, and hanging street stalls. High overhead, eighteen House Vadalis gargoyle couriers roost along the parapets while Sharn Watch squads stand ready tocontain riots.",
    wings: [
      {
        name: "The Open-Air Tent Labyrinth",
        role: "3-Crown Daily Permit Market",
        detail: "Crowded central thoroughfare where anyone paying 3 copper crowns can pitch a stall (shirkers caught without permits face steep Watch shakedowns).",
        scotPage: "SCoT pp. 12, 57"
      },
      {
        name: "Outer Ring of Five Hundred Shops",
        role: "Secondhand Gear, Alchemy & Pawn",
        detail: "Perimeter tower tiers packing 30 exotic, 60 upscale, 300 average, and 110 poor trades up to a 25,000 gp ceiling; mundane and secondhand salvage sells at 45% base value (+1% per point above DC 10 Charisma).",
        scotPage: "SCoT pp. 57–58"
      },
      {
        name: "House Vadalis Gargoyle Roost",
        role: "Aerial Courier Dispatch",
        detail: "Base for eighteen trained gargoyle couriers delivering uninterceptable sky-messages anywhere in Sharn for 5 galifars (+1 gp/mile outside the city).",
        scotPage: "SCoT p. 13"
      },
      {
        name: "Ghallanda Secure Shelter & Workhouses",
        role: "Conjured Lodging & Municipal Chain-Work",
        detail: "House Ghallanda conjures nightly Leomund's secure shelters here for 280 galifars (up to 8 guests), while municipal chain-gang workhouses operate in the lower tiers.",
        scotPage: "SCoT pp. 23, 133"
      }
    ],
    services: [
      ["Daily Open-Air Booth Permit", "3 copper crowns (cheapest of Sharn's 4 markets, SCoT p. 12)"],
      ["Selling Salvage & Secondhand Gear", "45% of value (+1% per point over DC 10 Cha; 25,000 gp limit)"],
      ["House Vadalis Gargoyle Courier", "5 galifars citywide (+1 galifar/mile beyond Sharn, SCoT p. 13)"],
      ["House Ghallanda Secure Shelter", "280 galifars/night for up to 8 guests (~35 gp each, SCoT p. 23)"]
    ],
    accessNote: "Open dawn to late night; conceal flashy glamerweave or heavy purses to avoid swarms of beggars, con artists, and pickpockets.",
    hooks: [
      "Middle Dura Councilor Hruit—an owl-riding shifter druid and Sharn skymage—fiercely defends independent Bazaar stallholders against outside syndicate squeeze.",
      "Every masterwork or enchanted blade bought in the Bazaar is secondhand, and its previous owner—or their heirs—may recognize it on your hip."
    ],
    canonNotes: "The Bazaar has the highest crime rate of Sharn's four markets: illegal goods and services are safer to buy here than in Lower Dura, though marked up by +25%. The Boromar Clan controls most rackets, fences (like Vundry), and Watch bribes, while Daask bullies push up from below—and pawnshop owner Gellis Candar tends a secret Shrine of the Keeper in his back room (SCoT pp. 57–58)."
  },
  "hollow-tower-arena": {
    architecture: "Multiple interior stories of a massive Middle Dura spire gutted and vaulted into a single cavernous domed flight-bowl, lined top to bottom with hundreds of everbright lanterns so aerial bouts can rage day or night.",
    wings: [
      {
        name: "The Everbright Flight Bowl",
        role: "Domed Vertical Skyblade Arena",
        detail: "Multi-story hollowed tower core where hover-mounted skyblade jousters duel with blunted lances across three dimensions before roaring tiered galleries.",
        scotPage: "SCoT pp. 33, 59"
      },
      {
        name: "Neutral Arch of the Eight Winds",
        role: "Annual Race Start & Finish Gate",
        detail: "Because Hareth's Folly fields no beast of its own, its outer sky-bridges form the neutral starting and finishing line for the annual Race of Eight Winds on 23 Barrakas.",
        scotPage: "SCoT pp. 32–33, 58"
      },
      {
        name: "Windchaser & Glidewing Training Rings",
        role: "Ward Flight Paddocks",
        detail: "Practice perches and harness lofts rented year-round by rival ward flight teams preparing griffons, hippogriffs, giant owls, and glidewings.",
        scotPage: "SCoT p. 59"
      },
      {
        name: "Bookmakers' & Spectators' Concourse",
        role: "Wager Arcades",
        detail: "Rowdy lower promenades spilling directly toward The King of Fire tavern next door, where oddsmakers post stakes on every heat.",
        scotPage: "SCoT pp. 58–59"
      }
    ],
    services: [
      ["Skyblade & Aerial Sport Admission", "Modest silver-and-copper gallery seating day and night"],
      ["Flight Team Arena Rental", "Used as neutral training ground by teams across Sharn"],
      [
        "Race of Eight Winds (23 Barrakas)",
        "Official start/finish line across all 8 competing districts (SCoT p. 32)"
      ],
      ["Wagers & Race Odds", "Handled openly at neighboring King of Fire card rooms"]
    ],
    accessNote: "Spectator tiers open to all paying fans; arena airspace and mount paddocks restricted to registered skyblade competitors and Race of Eight Winds handlers.",
    hooks: [
      "Weeks before 23 Barrakas, rival Dura supporters turn Hareth's Folly into a powder keg—and a team captain suspects someone has tampered with their mount's Hollow Tower stall.",
      "Former glidewing jockey Lat Horasca at The King of Fire offers favorable odds if a flyer party enters an exhibition skyblade match inside the lantern bowl."
    ],
    canonNotes: "During the Race of Eight Winds, rules forbid fatal attacks outside the course, yet covert sabotage, drugged feed, and mid-air ambushes arranged by Boromar bookmakers and rival ward patrons are rampant—triggering massive Dura Watch deployments from Daggerwatch (SCoT pp. 32–33, 54, 58–59)."
  },
  "ghallanda-hall": {
    architecture: "An imposing multi-wing stone hostelry divided into three distinct residential quarters—luxury suites, comfortable traveler rooms, and budget dormitories—proportioned internally for both Medium and Small guests and anchored by a grand central stage hall.",
    wings: [
      {
        name: "The Grand Common Hall & Stage",
        role: "All-Class Tavern & Nightly Cabaret",
        detail: "Open to guests from all three wings, showcasing rotating nightly musical and theatrical acts considered the finest entertainment in Middle Dura.",
        scotPage: "SCoT p. 60"
      },
      {
        name: "The Heroes' Feast Salon & Upscale Wing",
        role: "Enchanted Banquet & Luxury Suites",
        detail: "Refined wing housing a private dining room where House Ghallanda hosts one of Sharn's rotating monthly heroes' feasts alongside bespoke entertainment.",
        scotPage: "SCoT pp. 16, 60"
      },
      {
        name: "Middle & Wayfarer Wings (Small-Folk Suites)",
        role: "Average & Poor Lodging Tiers",
        detail: "Includes clean mid-priced rooms, cheap sailor bunks, and dedicated halfling- and gnome-scaled suites with their own cozy common hearths.",
        scotPage: "SCoT p. 60"
      },
      {
        name: "Clawfoot Kennel & Guardhouse",
        role: "Talenta Security Post",
        detail: "Quarters eight elite 2nd-level halfling barbarian guards and two trained clawfoot dinosaurs unleashed whenever serious brawls threaten House guests.",
        scotPage: "SCoT p. 60"
      }
    ],
    services: [
      ["Tri-Tier Lodging (Poor / Average / Upscale)", "Standard House Ghallanda rates across all 3 wings"],
      ["Small-Scale Suites (Halflings & Gnomes)", "Custom-proportioned furniture, doors & hearths"],
      [
        "Rotating Monthly Heroes' Feast",
        "Hosted under House Ghallanda's sole citywide charter (SCoT pp. 16, 130)"
      ],
      [
        "Purified Cuisine & Nightly Stage Shows",
        "Overseen personally by Lord Keslo d'Ghallanda (Mark of Hospitality)"
      ]
    ],
    accessNote: "Open 24 hours to peaceful travelers of every social class; starting lethal trouble brings eight halfling barbarians and two clawfoot dinosaurs down on offenders within rounds.",
    hooks: [
      "Honest ship captains arriving at Cliffside bypass Sharn's Welcome entirely to stay at Ghallanda Hall, making its Grand Common Hall rich with fresh Stormreach sea-rumors.",
      "Lord Keslo d'Ghallanda is seeking a rare Xen'drik spice before next month's heroes' feast—and across the street, ruthless Tharashk inquisitive Kalaash'arrna recruits muscle for a discreet tailing job."
    ],
    canonNotes: "By municipal treaty, House Ghallanda holds the exclusive legal monopoly on casting heroes' feast and Leomund's secure shelter anywhere inside Sharn's city limits (SCoT p. 130)—and Keslo's staff quietly reports unlicensed commercial spellcasters infringing that charter."
  },
  "morgrave-university": {
    architecture: "The campus fills massive Dalannan Tower, capped by the gleaming gilded dome of Lareth Hall and ringed by five slender dormitory spires named for the Five Nations. High overhead, a long covered arcade—The Bridge—spans the gulf from Dalannan Tower to the open-air plaza of The Commons atop Breland Spire.",
    wings: [
      {
        name: "Lareth Hall & Flamewind's Dome Chamber",
        role: "Administration & Oracle Aerie",
        detail: "Domed summit of Dalannan Tower housing President Larrian ir'Morgrave, the bursar and registrar, and—in a lofty chamber at the crown of the dome—the black-and-orange gynosphinx Flamewind.",
        scotPage: "SCoT pp. 70–72"
      },
      {
        name: "Dalannan Tower Lecture Halls & Vaults",
        role: "Core Academic Spire",
        detail: "Contains fifteen instruction and faculty floors, arcane and historical workshops, Morgrave Library just below Lareth Hall, and the Dezina Museum across its mid-levels.",
        scotPage: "SCoT pp. 68–71"
      },
      {
        name: "The Five Nations Spires & The Commons",
        role: "Student Dormitories & Breland Spire Plaza",
        detail: "Five slender residential spires housing students from across Khorvaire; Breland Spire's summit hosts The Commons, where morning carts serve a dozen ethnic cuisines (~19 cp with ale).",
        scotPage: "SCoT pp. 15–16, 70"
      },
      {
        name: "The Bridge",
        role: "Covered Skybridge Arcade & Job Board",
        detail: "Arcing enclosed bridge linking Breland Spire to Dalannan Tower; bookbinders, papermakers, and outfitters line one wall while expedition notices, rooms-for-let, and odd jobs plaster the other.",
        scotPage: "SCoT p. 70"
      },
      {
        name: "Shava House",
        role: "Xen'drik Scholars' Commune",
        detail: "Intentional faculty community sharing debate-filled meals and organizing field digs into Xen'drik's giant ruins alongside field antiquarian Dala Arand.",
        scotPage: "SCoT p. 72"
      }
    ],
    services: [
      [
        "Morgrave Expedition Sponsorship",
        "Provides standing Wharf Watch Letters of Marque (saves 500 gp/yr, SCoT p. 129)"
      ],
      [
        "External Library Research Pass",
        "1 galifar/day (+6 Knowledge [history] on Sharn/Xen'drik; free for affiliates)"
      ],
      [
        "The Commons Open-Air Meal & Ale",
        "19 copper crowns average across a dozen Khorvairian carts (SCoT p. 16)"
      ],
      [
        "Aureon's Crown Matriculation",
        "26 Dravago — public Great Hall lectures & student enrollment (SCoT p. 30)"
      ]
    ],
    accessNote: "The Commons, The Bridge, and public museum floors welcome all visitors; restricted vaults and expedition funding require faculty sponsorship or President Larrian ir'Morgrave's sign-off.",
    hooks: [
      "Brought back from Xen'drik by the Carradan Party of 996 YK, Flamewind occasionally summons adventurers to Lareth Hall's dome by name to deliver cryptic Draconic Prophecy quests.",
      "A crumpled notice pinned to The Bridge seeks nimble delvers willing to accompany a Shava House fellow into a newly unsealed pre-Galifar shaft—under Morgrave's legal Letter of Marque."
    ],
    canonNotes: "Morgrave routinely sells off priceless artifacts behind closed doors to fund operations and experiences chronic 'inside-job' thefts. Worse, friendly Shava House archaeologist Dala Arand (LE human expert 4/rogue 2) is an undercover spy for the Order of the Emerald Claw who calls in Claw assassins if her cover is threatened, while Flamewind's visions frequently foreshadow Lords of Dust plots (SCoT pp. 71–73)."
  },
  "dezina-museum": {
    architecture: "Grand colonnaded exhibition halls occupying the mid-shaft of Dalannan Tower, resting directly above labyrinthine lower storage vaults crammed with uncataloged shipping crates, dusty overflow racks, and warded secret strongrooms.",
    wings: [
      {
        name: "Galleries of the Age of Giants",
        role: "Public Xen'drik Exhibition Floors",
        detail: "Showcases Cyclopean stonework, Sul'at league relics, drow obsidian craft, and Dhakaani curiosities—eclipsing even Farhaven Tower's Brelish Museum of Fine Art.",
        scotPage: "SCoT pp. 42, 71"
      },
      {
        name: "Curatorial Appraisal & Acquisition Offices",
        role: "Expedition Relic Intake",
        detail: "Where Morgrave scholars authenticate newly landed Stormreach cargo, broker sales of duplicate treasures, and outfit upcoming digs.",
        scotPage: "SCoT pp. 12, 71"
      },
      {
        name: "The Uncataloged Crate Vaults",
        role: "Restricted Sub-Gallery Storage",
        detail: "Vast lower chambers below the public rooms piled high with unopened Xen'drik crates awaiting translation and shelves of artifacts deemed 'uninteresting' by distracted curators.",
        scotPage: "SCoT p. 71"
      },
      {
        name: "The Sealed Relic Strongrooms",
        role: "High-Hazard Vaults",
        detail: "Hidden inner chambers locking away cursed, planar, or politically explosive artifacts too dangerous for public display.",
        scotPage: "SCoT p. 71"
      }
    ],
    services: [
      ["Public Exhibition Galleries", "Open daily to scholars, students & visiting sightseers"],
      ["Xen'drik Artifact Appraisal & Sale", "Purchases legal relics (or quietly liquidates surplus finds)"],
      ["Hands-On Relic Research", "Requires curator permission & Morgrave affiliation (SCoT p. 23)"],
      ["Expedition Field Berths", "Coordinated with Shava House scholars like Dala Arand"]
    ],
    accessNote: "Public display floors open during University hours; lower crate vaults and sealed rooms require curatorial keys, ward-tokens, and faculty escort.",
    hooks: [
      "A steady trickle of uncataloged relics keeps vanishing from the Dezina vaults without tripping outer locks—prompting quiet inquiries for outside investigators.",
      "Flamewind spends long hours studying an unopened Xen'drik stone coffer in the lower gallery and hints it must never be sold at auction."
    ],
    canonNotes: "Curators sell off many of the museum's best acquisitions for University coin, and Emerald Claw double-agent Dala Arand uses her impeccable trapfinding and Disable Device (+11) skills to funnel dark Xen'drik necromantic relics out of the Dezina vaults to Karrnathi operatives (SCoT pp. 71–73)."
  },
  "great-hall-of-aureon": {
    architecture: "The Great Hall rises in classical mathematical symmetry with vast marble floors designed for overnight contemplation and grand lecture-pulpits, while Morgrave Library occupies multi-tiered circular stacks directly beneath Lareth Hall's dome in Dalannan Tower.",
    wings: [
      {
        name: "Nave of Midnight Inspiration",
        role: "Sacred Marble Vigil Floor",
        detail: "Pilgrims, scientists, and artificers spend the night sleeping on the Great Hall's marble tiles seeking flashes of insight—famed as where Grandfather Merrix d'Cannith conceived the warforged.",
        scotPage: "SCoT p. 71"
      },
      {
        name: "Synod of Ordained Savants",
        role: "Multidisciplinary Sage Chambers",
        detail: "Uniquely, the Great Hall's ordained hierarchy ranks experts, wizards, loremasters, bards, and clerics purely by scholarship rather than divine spellcasting class.",
        scotPage: "SCoT p. 71"
      },
      {
        name: "Morgrave University Library (Dalannan Upper Tiers)",
        role: "Breland's Largest Book Repository",
        detail: "Maintained with help from Den'iyas Zilargo gnomes; grants +6 on Knowledge (history) for Sharn or Xen'drik, +4 on other history/arcana/dungeoneering/geography, and +2 on all other Knowledge checks.",
        scotPage: "SCoT pp. 71–72"
      },
      {
        name: "Aureon's Crown Lecture Rotunda",
        role: "Festival & Convocation Amphitheater",
        detail: "Focal point of 26 Dravago (Aureon's Crown), when temple savants deliver public lectures to graduating youths and newly enrolling Morgrave scholars.",
        scotPage: "SCoT p. 30"
      }
    ],
    services: [
      [
        "Morgrave Library Daily Research Fee",
        "1 galifar/day for outsiders (free for students, alumni & faculty)"
      ],
      ["Sharn & Xen'drik History Bonus", "+6 circumstance bonus on Knowledge (history) checks (SCoT p. 72)"],
      [
        "Arcana / Dungeoneering / Geography Bonus",
        "+4 circumstance bonus (+2 on all other Knowledge skills, SCoT p. 72)"
      ],
      ["Overnight Vigil in the Great Hall", "Open to respectful seekers of lore & pilgrims of Aureon"]
    ],
    accessNote: "Great Hall open day and night to peaceful supplicants and scholars; Morgrave Library requires a 1-galifar day pass or University credentials.",
    hooks: [
      "Gentle ogre scholar Karg—a fixture of the Morgrave stacks originally from Droaam—offers unmatched insight into pre-human ruins if treated with courtesy.",
      "An artificer who slept on the Great Hall's marble floor woke sketching a mechanism from sealed UnderSharn and needs bodyguards to verify whether the vision is real."
    ],
    canonNotes: "Droaam's Daughters of Sora Kell quietly keep tabs on expatriates like the ogre sage Karg, while unscrupulous Den'iyas archivists occasionally tip off Zilargo's embassy when outsiders research sensitive pre-Galifar planar seals in the Library stacks (SCoT pp. 66, 71–72, 120)."
  },
  "sharn-opera-and-kavarrah": {
    architecture: "Anchored by Dalannan Tower's cavernous 3,000-seat Opera auditorium and Kelsa Spire's open-air lawn amphitheater—where House Lyrandar weather-shaping maintains eternal spring—linked by lantern-lit skycoach promenades.",
    wings: [
      {
        name: "Sharn Opera House (Dalannan Tower)",
        role: "3,000-Seat Grand Opera Auditorium",
        detail: "Stages classic Brelish and Khorvairian operas before glamerweave-clad box patrons (22 sp) alongside affordable standing-room galleries; appearances by 500-year-old diva Tyasha d'Phiarlan command 10× ticket prices.",
        scotPage: "SCoT pp. 18, 69–70"
      },
      {
        name: "Kavarrah Concert Hall",
        role: "Premier Symphony & Virtuoso Hall",
        detail: "Hosts Sharn's finest orchestral and choral recitals (24 sp/ticket), drawing skycoaches straight down from Skyway's dining rooms.",
        scotPage: "SCoT pp. 18, 69"
      },
      {
        name: "Grand Stage, Stargazer Theater & Art Temple",
        role: "Upper Menthis Dramatic Triad",
        detail: "Grand Stage revives Galifar classics like Duthic Olan's The Changeling's Prophecy; Kelsa Spire's open-air Stargazer Theater offers year-round Lyrandar-warmed lawn picnics; Cassa Faer's Art Temple stages daring experimental drama.",
        scotPage: "SCoT pp. 69–70"
      },
      {
        name: "The Golden Horn Inn",
        role: "Circle of Song Bardic Sanctuary",
        detail: "Upscale inn run by retired half-elf wanderer Mandyran, concealing Sharn's Circle of Song library, concert room, and truce hall (+2 Bardic Knowledge / Gather Information for Circle bards).",
        scotPage: "SCoT pp. 69, 145–146"
      },
      {
        name: "Haftak's Books and Binding",
        role: "Press of the Sharn Inquisitive",
        detail: "Bookshop and bindery where noble scion Haftak ir'Clarn prints the weekly Sharn Inquisitive broadsheet every Sul (3 galifars/year subscription).",
        scotPage: "SCoT pp. 22, 69"
      }
    ],
    services: [
      [
        "Kavarrah Concert Hall / Sharn Opera Ticket",
        "24 silver sovereigns | 22 silver sovereigns (10× when Tyasha sings)"
      ],
      ["Upper Menthis Theater Seat (Balcony / Good / Box)", "5 sp | 15 sp | 40 sp (SCoT p. 18)"],
      [
        "Circle of Song Outpost (Golden Horn)",
        "Bardic Knowledge DC 15 to locate; free shelter/gruel & +2 lore checks"
      ],
      ["Sharn Inquisitive Subscription (Haftak's)", "3 galifars/year (published weekly on Sul, SCoT p. 22)"]
    ],
    accessNote: "Box tiers require formal attire and advance tickets, though Sharn Opera House keeps standing-room galleries and Stargazer offers open lawn seating; Circle of Song rooms require song-encoded passwords.",
    hooks: [
      "Connoisseurs from Fairhaven and Korranberg have packed Dalannan Tower for a rare performance by legendary elven soprano Tyasha d'Phiarlan—and House Medani bodyguards are everywhere.",
      "Haftak ir'Clarn at the Sharn Inquisitive will pay briskly for verifiable proof behind a scandal brewing in Ambassador Towers before Sul's press run."
    ],
    canonNotes: "Reclusive 500-year-old diva Tyasha d'Phiarlan travels between her crypt-equipped private mansion and the Opera House via shadow walk powered by a dragonshard reservoir; though aged out of field acrobatics, she remains a master Phiarlan spymaster whose tours give House Phiarlan espionage teams free entry into any city in Khorvaire (SCoT p. 70)."
  },
  "warden-towers-garrison": {
    architecture: "A fortified Watch spire flanked by parade decks, a 10-cell ward holding lockup, an Eye of Aureon magistrate court, a martial Temple of Dol Dorn, and the warded abjuration vaults of the Blackened Book.",
    wings: [
      {
        name: "Menthis Watch Command & Barracks",
        role: "450-Officer Plateau Precinct",
        detail: "Directs 135 day, 158 evening, and 157 night guards across Upper, Middle, and Lower Menthis under century-veteran elven Commander Silaena Cazal.",
        scotPage: "SCoT pp. 66, 75, 136"
      },
      {
        name: "Sanctum of the Blackened Book",
        role: "Arcane Countermage Headquarters",
        detail: "Led by Lady Warden Maira ir'Talan alongside Chief Countermage Balan Cord (magewright 12) and Lead Investigator Hasal Dalian (gnome diviner 6), tracking high-level arcanists and investigating magical crimes.",
        scotPage: "SCoT p. 137"
      },
      {
        name: "Warden Towers Courthouse & Holding Cells",
        role: "Menthis Judicial Wing",
        detail: "Contains Menthis Plateau's Eye of Aureon evaluation dais and 10 eight-prisoner cells equipped with masterwork manacles and gags for unruly mages.",
        scotPage: "SCoT pp. 132–133"
      },
      {
        name: "Inquisitive Liaison & Tariff Annex",
        role: "Watch Investigation & Customs Desk",
        detail: "Works closely with independent Tharashk inquisitive Thuranne d'Velderan right across the street on sensitive Menthis criminal cases.",
        scotPage: "SCoT p. 75"
      }
    ],
    services: [
      ["Menthis Plateau Watch Force", "450 officers (135 day / 158 evening / 157 night)"],
      [
        "Blackened Book Arcane Investigations",
        "Dispel containment, detect thoughts & high-damage spell forensics"
      ],
      [
        "Wizard Deputization Bounties",
        "Deputizes high-level arcane PCs for cases exceeding 4th-level Book mages"
      ],
      [
        "Thuranne d'Velderan Case Referrals",
        "Criminal-investigation specialist with deep garrison access (SCoT p. 75)"
      ]
    ],
    accessNote: "Front desk and magistrate court open to citizens; Blackened Book registries and spellcaster holding cells are sealed behind countermagic wards.",
    hooks: [
      "Chief Countermage Balan Cord and gnome diviner Hasal Dalian need an independent wizard's help reconstructing a baffling conjuration mishap near Everbright.",
      "An old friend of Lady Warden Maira ir'Talan has arrived in Middle Menthis troubled that she failed to recognize him in the street."
    ],
    canonNotes: "Both top commanders at Warden Towers harbor explosive secrets: Watch Commander Silaena Cazal—whose aberrant-marked mother was cast out of House Phiarlan and driven to suicide—runs an extortion web across Menthis while secretly aiding House Tarkanan against the Dragonmarked Houses; meanwhile, Blackened Book chief Lady Warden Maira ir'Talan was implanted with a mind seed five years ago by Tirashana and serves as a mole for the Dreaming Dark (SCoT pp. 136–137)."
  },
  "stormwind-keep": {
    architecture: "An entire residential spire sculpted from polished Aereni densewood in classic half-elven and elven architectural harmony, encircled by walled hanging gardens, breeze-charmed terraces, and private skycoach landings.",
    wings: [
      {
        name: "The Tempest Ballroom & Gala Pavilion",
        role: "House Lyrandar Reception Hall",
        detail: "Soaring densewood banquet hall used by House Lyrandar to entertain Sixty Families peers, ship-charter magnates, and foreign ambassadors.",
        scotPage: "SCoT p. 81"
      },
      {
        name: "Trade Minister Dantian's Chancery",
        role: "Private Study & Charter Suite",
        detail: "Personal chambers where Dantian d'Lyrandar negotiates high-level shipping monopolies and wind-galleon trade pacts.",
        scotPage: "SCoT p. 81"
      },
      {
        name: "Walled Sky-Orchard Balconies",
        role: "Elevated Elven Gardens",
        detail: "Tranquil outdoor terraces echoing neighboring Shae Lias, warded against rain squalls and city noise.",
        scotPage: "SCoT pp. 80–81"
      },
      {
        name: "Abjured Gatehouse & Retainer Quarters",
        role: "Estate Security",
        detail: "Combines private House guards, magical wards, and Upper Northedge Watch patrols to keep uninvited commoners at bay.",
        scotPage: "SCoT p. 80"
      }
    ],
    services: [
      ["House Lyrandar Diplomatic Galas", "By formal House or Sixty Families invitation only"],
      ["High-Volume Trade & Fleet Compacts", "Negotiated through Trade Minister Dantian d'Lyrandar"],
      ["Everyday Airship & Shipping Bookings", "Directed to Dragon Towers or Lyrandar Airship Tower instead"],
      ["Ward Gold Piece Limit (Upper Northedge)", "100,000 gp (SCoT p. 78)"]
    ],
    accessNote: "Private aristocratic estate protected by layered magical wards and liveried guards; Dantian d'Lyrandar disdains uninvited adventurers unless they bear Dragonmarked or noble introductions.",
    hooks: [
      "House Lyrandar is hosting a high-stakes Thunder Sea trade gala at Stormwind Keep, and a rival shipping factor needs discreet bodyguards dressed for Upper Northedge society.",
      "A prized wind-chart stolen from Cliffside is rumored to be changing hands on Stormwind Keep's garden balcony during tonight's reception."
    ],
    canonNotes: "While Aunt Solia manages daily operations in Dragon Towers, ambitious Dantian d'Lyrandar uses Stormwind Keep's exclusive galas to court Sixty Families councilors and undercut House Orien's overland freight share—making his warded study a prime target for Zilargo or House Thuranni espionage (SCoT pp. 45, 81)."
  },
  "gates-of-passage": {
    architecture: "Sculpted entirely from dark, polished Aereni densewood and flanked by lifelike wooden warrior effigies and quiet orchard balconies, its incense-cooled sanctums evoke Shae Mordai's necropolis halls high above Breland.",
    wings: [
      {
        name: "Sanctuary of the Undying Court",
        role: "Temple & Pilgrimage Altar",
        detail: "Golden-masked priests led by Mayne Jhaelian (LN elf cleric 9) offer prayers to Aerenal's deathless councilors and counsel elves across Khorvaire.",
        scotPage: "SCoT p. 79"
      },
      {
        name: "Crypts of Preservation",
        role: "Aereni Repatriation Vaults",
        detail: "Sacred chambers where Aereni citizens who die in Sharn are ritually embalmed and preserved until an elven vessel can carry them home to Aerenal.",
        scotPage: "SCoT p. 79"
      },
      {
        name: "Chancery of the Deathguard Liaison",
        role: "Diplomatic & Anti-Undead Desk",
        detail: "Functions alongside Ambassador Towers' Lady Taelira as an Aereni legation; Jhaelian coordinates with Aerenal's Deathguard to hunt down blasphemous undead.",
        scotPage: "SCoT pp. 79, 115–116"
      },
      {
        name: "The House of Repose",
        role: "Master Embalmers & Mausoleum Builders",
        detail: "Guild of renowned elven funerary artisans who designed and carved many of the grandest Sixty Families mausoleums in the City of the Dead.",
        scotPage: "SCoT p. 79"
      }
    ],
    services: [
      ["Aereni Embalming & Ancestral Preservation", "Performed for Aerenal citizens & wealthy noble patrons"],
      [
        "Mausoleum & Crypt Architecture (House of Repose)",
        "Premier funerary stonework for City of the Dead vaults"
      ],
      [
        "Raise Dead (High Priest Mayne Jhaelian)",
        "Granted ONLY to Helpful allies (especially Aereni) in exchange for sacred service (SCoT pp. 21, 79)"
      ],
      [
        "Undead-Slaying Commissions",
        "Patronage & minor blessings for parties renowned for destroying undead (+2 attitude)"
      ]
    ],
    accessNote: "Non-elves receive a cool, formal reception (-2 attitude) unless renowned for battling undead; followers of the Keeper or necromancers are driven out by force or Watch summons.",
    hooks: [
      "Despite his mottled, corpse-like skin and rasping breath—produced by generations of Jhaelian alchemical devotion—Mayne Jhaelian is fully alive and seeks heroes to root out a suspected undead cabal in eastern Sharn.",
      "Artisans at the House of Repose possess original blueprints to centuries-old mausoleums in Dragon Crypts and Halden's Tomb."
    ],
    canonNotes: "Mayne Jhaelian suspects that Karrnathi Blood of Vol adherents and vampire agents of the Order of the Emerald Claw are operating somewhere in Tavick's Landing (Lan Hazal in Graywall and Lady Jesel Tarra'az in Ocean View), and will commit significant Undying Court resources—even raise dead—to champions who expose and destroy them (SCoT pp. 79, 90, 93–95)."
  },
  "deneith-blademark-garrison": {
    architecture: "A martial compound of dressed stone, warded gate-checkpoints, drill barracks, and armories controlling Upper Tavick's skybridges, backed by a secluded inner manor courtyard reserved exclusively for senior Sharn-born Deneith kin.",
    wings: [
      {
        name: "Upper Tavick's Blademark Barracks",
        role: "100-Guard Ward Policing Garrison",
        detail: "Houses the hundred Blademark warriors who staff Upper Tavick's bridge checkpoints, inspect weapon and spell licenses, and enforce the ward's 5-galifar dress code alongside the Watch.",
        scotPage: "SCoT pp. 87–88"
      },
      {
        name: "Mercenary & Escort Contracting Hall",
        role: "Blademark & Defender's Guild Desk",
        detail: "Contracts vetted guards from Black Blades (25 cp/day) to Gold Blades (1 gp/day) and dragonmarked Defenders carrying writs of the Watchful Eye.",
        scotPage: "SCoT p. 148"
      },
      {
        name: "Chambers of the Sentinel Marshals",
        role: "Five-Nations Warrant Office",
        detail: "Base for Sharn's nine Sentinel Marshals—including twin trackers Lalia and Tasra d'Deneith—empowered since King Galifar III to pursue fugitives across national borders.",
        scotPage: "SCoT pp. 114, 148–149"
      },
      {
        name: "The Restricted Sharn Bloodline Manor",
        role: "Private Patriarchal Residence",
        detail: "Walled inner mansion behind the garrison accessible solely to members of the Sharn Deneith household; even visiting Deneith heirs from other cities are politely redirected to Dragon Towers.",
        scotPage: "SCoT p. 88"
      }
    ],
    services: [
      ["Blademark Mercenary (Black / Gray / White / Gold)", "25 cp | 4 sp | 6 sp | 1 gp per day (SCoT p. 148)"],
      ["Defender's Guild Bodyguard (Unmarked / Least / Lesser)", "1 gp | 3 gp | 120 gp per day (SCoT p. 148)"],
      ["Foreign Mercenary Brokering (Valenar / Ghaal'dar)", "10%–30% House Deneith commission (SCoT p. 148)"],
      ["Upper Tavick's Checkpoint Authority", "Confiscates unlicensed weapons & expels poorly dressed visitors"]
    ],
    accessNote: "Front garrison desk open for guard contracts and license checks; the rear manor compound is strictly off-limits even to out-of-town House Deneith heirs.",
    hooks: [
      "Visiting House Deneith cousins from Karrlakton are baffled after being turned away from the rear Copper Arch manor and quietly wonder what Patriarch Sadran's branch is keeping so private.",
      "Twin Sentinel Marshals Lalia and Tasra d'Deneith are assembling an auxiliary posse to corner a fugitive hiding near the Hilt."
    ],
    canonNotes: "Nearly a century ago, the Inspired dominator Tirashana used mind seed on the Sharn Deneith patriarch, suborning the entire household for the Dreaming Dark. Inside the restricted Copper Arch manor, Sharn Deneith heirs secretly train in psionics and psionic combat, believing quori possession ('ascension') unlocks their evolved destiny; fifteen heirs—including heir apparent Sadral and twins Lalia and Tasra—host tsucora quori spirits, while Patriarch Sadran d'Deneith hosts an even greater quori fiend, memorizing every upper-class client's secrets for the Dark (SCoT pp. 88, 114)."
  },
  "twelve-pillars-courthouse": {
    architecture: "A severe classical rotunda encircled by twelve monumental stone pillars of distinct quarries—granite, marble, basalt, porphyry, alabaster, and soapstone—each topped with a heroic Lord Mayor statue (all twelve plinths are now full, sparking lively civic debate over where future mayors will stand).",
    wings: [
      {
        name: "Colonnade of the Twelve Lord Mayors",
        role: "Monumental Civic Peristyle",
        detail: "Ring of twelve mismatched stone pillars honoring historical Lord Mayors, surrounded by barristers, calligraphers, and petition scribes.",
        scotPage: "SCoT p. 91"
      },
      {
        name: "Ward Licensing Bureau (Desk of Billan Tosh)",
        role: "Weapon & Spellcasting Permit Office",
        detail: "Issues Upper Tavick's mandatory 5-galifar weapon permits and 10-galifar spell licenses; veteran dwarf clerk Billan Tosh pierces forgeries (+13) and triggers guard alarms if magic is attempted at his desk.",
        scotPage: "SCoT pp. 87, 91"
      },
      {
        name: "Hall of Property Petitions & Records",
        role: "Registry of Janesta Banton",
        detail: "Archives detailed personal dossiers submitted by permit applicants alongside the 25- and 30-resident signature petitions required to buy manors in Dalan's Refuge and Ocean View.",
        scotPage: "SCoT pp. 88, 91"
      },
      {
        name: "Upper Tavick's Magistrate Chamber",
        role: "Civil & Ward Ordinance Court",
        detail: "Adjudicates contract disputes, unlicensed spellcasting fines (50 gp × spell level), and unruly-conduct expulsions.",
        scotPage: "SCoT pp. 87–88, 132"
      }
    ],
    services: [
      ["Upper Tavick's Weapon Carry License", "5 galifars (Brelish/House citizen + Diplomacy DC 25, SCoT p. 87)"],
      [
        "Upper Tavick's Spellcasting License",
        "10 galifars (must itemize spells; 50 gp × spell level fine if caught unlicensed)"
      ],
      [
        "Ward Dress & Conduct Standard",
        "5+ galifar attire required; armor barred for non-officials (up to 5 gp fine)"
      ],
      ["Manor Purchase Petition Filing", "25 resident signatures (Dalan's Refuge) | 30 signatures (Ocean View)"]
    ],
    accessNote: "Public licensing queues open on weekdays; attempting charm magic in the permit bureau triggers an immediate arcane-sight alarm summoning Blademark and Watch guards.",
    hooks: [
      "An urgent investigation in Ocean View requires legal weapon and spell permits by sundown—meaning convincing sharp-eyed Billan Tosh without resorting to enchantments.",
      "Civic sculptors in Twelve Pillars are vying fiercely for a Council commission to erect a thirteenth pillar—or displace a disgraced historical mayor."
    ],
    canonNotes: "Chief clerk Billan Tosh wears enchanted spectacles of continuous arcane sight and is a low-ranking member of the Aurum—making him immune to petty bribes while happy to trade licenses for favors to the Aurum. Meanwhile, gnome records clerk Janesta Banton is an undercover agent for the Zilargo Embassy spymaster, quietly copying every weapon list, spell repertoire, and personal background filed by Upper Tavick's applicants (SCoT p. 91)."
  },
  "cornerstone-arena": {
    architecture: "A colossal open-crowned stone amphitheater occupying the central hub of Cornerstone's towers, engineered with convertible sand lists, aerial skyblade pylons, noble box pavilions, and subterranean beast-pens.",
    wings: [
      {
        name: "The Grand Lists & Skyblade Bowl",
        role: "Main Championship Amphitheater",
        detail: "Stages equine jousts, foot races, skyblade matches, and visiting circuses featuring noble scions and renowned sporting celebrities.",
        scotPage: "SCoT p. 91"
      },
      {
        name: "Patricians' Box Tier",
        role: "Aristocratic & House Pavilions",
        detail: "Shaded upper boxes where Sixty Families patrons, Dragonmarked heirs, and Talenta Ambassador R'tannan wager on favored champions.",
        scotPage: "SCoT pp. 91, 121"
      },
      {
        name: "Stone Trees Hrazhak Forum (District Annex)",
        role: "Sharn's Sole Official Hrazhak Arena",
        detail: "Funded by Cornerstone's shifter artisans, featuring reconfigurable metal-and-stone 'tree' sculptures for full-contact 7-on-7 shifter capture-the-idol matches.",
        scotPage: "SCoT pp. 33, 91"
      },
      {
        name: "Competitors' Paddocks & Bookmakers' Walk",
        role: "Stables & Tavern Concourse",
        detail: "Links the arena gates to Tooth and Nail tavern (run by shifter host Boz) and dozens of lively sports pubs.",
        scotPage: "SCoT pp. 91–92"
      }
    ],
    services: [
      ["Grand Arena Spectator Admission", "General benches to noble boxes for jousts, races & circuses"],
      ["Competitor Entry Policy", "Invitational / credentialed nobles & celebrities (no street walk-ons)"],
      ["Stone Trees Hrazhak Matches", "7-shifter capture-the-idol bouts (climbing, tumbling & shifting allowed)"],
      [
        "Tooth and Nail Shifter Intelligence",
        "+1 Knowledge (local) on shifters (+1 Gather Info for shifters, SCoT p. 92)"
      ]
    ],
    accessNote: "Spectator gates open on event days; entering a race or joust on The Cornerstone's main sands requires noble sponsorship, celebrity renown, or House backing.",
    hooks: [
      "A traveling Karnnathi-and-Thrane circus has booked The Cornerstone for a week, and its ringmaster needs guards after an exotic beast vanished from the paddocks.",
      "Winning a crowd-pleasing exhibition at Stone Trees or securing a noble sponsor for a Cornerstone skyblade bout turns unknown adventurers into overnight Sharn celebrities."
    ],
    canonNotes: "While large casinos sit down in Dragoneyes, Boromar Clan bookmakers work nearly every tavern bench around The Cornerstone and Stone Trees—occasionally bribing grooms or hiring Deathsgate thugs to 'slow down' a favored contender before a championship match (SCoT p. 91)."
  },
  "deathsgate-adventurers-guild": {
    architecture: "A scarred, iron-banded stone guildhall and adjoining tavern courtyard flanked by the star-illusioned dark spire of the Guild of Starlight and Shadow, Jorasco and Deneith recruiting posts, and a row of gritty expedition outfitters.",
    wings: [
      {
        name: "Deathsgate Guildhall & Bounty Board",
        role: "200-Year-Old Mercenary Exchange",
        detail: "Gathering hall and sparring pit for 2nd- to 5th-level Last War veterans, treasure hunters, and bounty crews taking high-risk Cogs, Depths, and frontier contracts.",
        scotPage: "SCoT pp. 92, 145"
      },
      {
        name: "Redblade's Tavern & Myssian's Workshop",
        role: "Guild Watering Hole & Alchemist",
        detail: "Run by aging half-orc arena legend 'Redblade' Rraac alongside his skilled alchemist wife Myssian, who brews battle tonics in the rear workshop.",
        scotPage: "SCoT p. 93"
      },
      {
        name: "Tower of the Guild of Starlight and Shadow",
        role: "Discreet Wizard Circle Neighbor",
        detail: "Illusion-cloaked night-sky spire next door where sorcerers and wizards cast up to 3rd/4th-level spells—with zero questions asked for a +25% surcharge.",
        scotPage: "SCoT pp. 92–93, 147–148"
      },
      {
        name: "Deathsgate Outfitters' Row",
        role: "Arms, Scrolls, Potions & Beasts",
        detail: "Clusters Ancient Blades (magic arms up to 35,000 gp), Dark Words (scrolls), Bottled Silver (potions), Maynar's Menagerie (Vadalis exotic beasts), The Labyrinth (wondrous items), and Karr'Aashta's Investigations.",
        scotPage: "SCoT pp. 92–93"
      }
    ],
    services: [
      ["Deathsgate Guild Annual Dues", "12 galifars/year (1 gp cheaper than Clifftop, SCoT p. 14)"],
      ["Partially Charged Wands & Salvage", "Readily bought/sold; pawnshops pay 45% (35,000 gp ward limit)"],
      ["Starlight & Shadow Spellcasting", "Standard rates (+25% surcharge for 'no questions asked', SCoT p. 93)"],
      ["House Outposts on Site", "Jorasco clinic, Deneith Blademark recruiters & Sivis adventurer-barristers"]
    ],
    accessNote: "Open to any sell-sword with coin or steel; wearing Clifftop Guild colors inside Deathsgate practically guarantees an alley challenge or tavern brawl.",
    hooks: [
      "A formal first-blood duel (to 10% hp) has been called between a Deathsgate war-wizard and a Clifftop explorer—and locals are Quietly scouting a Watch-free roof to stage it.",
      "Cogs-specialist inquisitive Karr'Aashta is hiring tough Deathsgate blades to escort a client's recovery team down past Khyber's Gate."
    ],
    canonNotes: "Deep inside the Deathsgate Guild enclave sits a carefully vetted hidden shrine to the Mockery led by 'Redblade' Rraac himself, while his wife Myssian sells combat drugs (wrath, silverhaste) and illicit poisons to trusted regulars. Nearby, inquisitive Karr'Aashta secretly belongs to a Cult of the Dragon Below—using delvers either to sabotage rival sects or walk into cult ambushes (SCoT pp. 92–93)."
  },
  "black-arch-garrison": {
    architecture: "A brooding citadel of unusually thick black basalt pierced with murder holes and arrow slits, controlling every bridge from the outer gates with heavy iron portcullises enchanted with arcane lock.",
    wings: [
      {
        name: "The Black Basalt Keep",
        role: "596-Guard Tavick's Watch HQ",
        detail: "Commands Tavick's Landing's 179 day, 209 evening, and 208 night guards under incorruptible Cmdr. Iyanna ir'Talan, alongside a 10-cell holding lockup and Eye of Aureon court.",
        scotPage: "SCoT pp. 87, 96, 136"
      },
      {
        name: "Arcane-Locked Siege Portcullises",
        role: "Primary Land Choke-Point",
        detail: "Fortified bridge-gates sealing all terrestrial traffic between the Lower Tavick's caravan gates and higher wards at a moment's notice.",
        scotPage: "SCoT p. 96"
      },
      {
        name: "Headquarters of the Guardians of the Gate",
        role: "Border, Refugee & Foreigner Oversight",
        detail: "Military and customs agency under Capt. Daja Brel and Lt. Kestran Dal monitoring Terminus arrivals, High Walls' Cyran quarter, and crimes involving foreign nationals.",
        scotPage: "SCoT pp. 96, 137–138"
      },
      {
        name: "Armorers' Row & Garrison House Posts",
        role: "Masterwork Smithies & Rapid Dispatch",
        detail: "Surrounding support ring featuring masterwork weapon/armor smithies, a House Jorasco healing house, a Sivis speaking-stone station, and an Orien courier post.",
        scotPage: "SCoT p. 96"
      }
    ],
    services: [
      [
        "Tavick's Landing Watch Standard",
        "Zero tolerance for bribes; most ethical & helpful Watch in Sharn (SCoT pp. 87, 128)"
      ],
      ["Guardians of the Gate Customs & Visas", "Oversees Terminus, Wroann's Gate & High Walls jurisdiction"],
      ["Masterwork Weapons & Armor", "Readily commissioned along Black Arch's garrison smithies"],
      ["Jorasco, Sivis & Orien Posts", "Immediate healing & inter-garrison dispatch adjacent to the keep"]
    ],
    accessNote: "Public thoroughfares pass directly beneath the murder holes and raised portcullises; offering a bribe to a Black Arch sergeant invites immediate arrest rather than leniency.",
    hooks: [
      "Commander Iyanna ir'Talan's two-year anti-corruption crusade has earned her dangerous enemies among crooked Watch captains and Dragoneyes crime bosses—making trustworthy outside heroes invaluable to her.",
      "Strict Guardians subcommander Lt. Kestran Dal suspects foreign saboteurs slipped past Terminus and needs neutral investigators who won't spark a riot in Graywall or High Walls."
    ],
    canonNotes: "While Iyanna ir'Talan, Daja Brel, and Kestran Dal are incorruptible, elderly civilian Guardians administrator Guardian Tethyn Olar quietly pockets bribes to speed up immigration paperwork, and the unit's top undercover operative—changeling rogue Guardian Six—maintains half a dozen Lower Tavick's personas despite her fellow Guardians' distrust of her race (SCoT pp. 136, 138)."
  },
  "terminus-station": {
    architecture: "A cavernous vaulted rail concourse spanning sparkling lines of conductor stones, flanked by heavy cargo-hoist platforms rising straight toward Tavick's Market and Cogsgate, skycoach taxi ranks, and four supporting Dragonmarked House outposts.",
    wings: [
      {
        name: "The Conductor-Stone Rail Concourse",
        role: "Twice-Daily Lightning Rail Platforms",
        detail: "Receives and dispatches House Orien lightning rail trains linking Sharn to Wroat, Flamekeep, Korranberg, and the Five Nations.",
        scotPage: "SCoT p. 98"
      },
      {
        name: "Guardians of the Gate Inspection Barrier",
        role: "Immigration & Customs Checkpoint",
        detail: "Mandatory entry checkpoint verifying travel papers and screening foreign arrivals—though nimble pickpockets still work the crowded queues.",
        scotPage: "SCoT p. 98"
      },
      {
        name: "Orien & Lyrandar Intermodal Freight Hall",
        role: "Rail-to-Sea & Air Cargo Exchange",
        detail: "Large House Lyrandar enclave inside Terminus where merchants transfer incoming rail freight onto sea galleons or sky-transports alongside Orien caravan masters.",
        scotPage: "SCoT pp. 45, 98"
      },
      {
        name: "Vadalis Stables, Deneith Post & Sivis Desk",
        role: "Traveler Support Ring",
        detail: "Large House Vadalis hostelry stabling travelers' mounts outside the vertical towers, paired with a Sivis message station and Deneith escort post.",
        scotPage: "SCoT p. 98"
      }
    ],
    services: [
      [
        "Lightning Rail Departures & Arrivals",
        "Twice daily (50% off at Favored DC 15; free to neighbor nation DC 20)"
      ],
      ["Skycoach Lift to Upper Wards", "1 silver sovereign/mile directly from station balconies (SCoT p. 24)"],
      [
        "House Orien Overland Mail / City Runner",
        "1 crown/mile overland | 5 crowns unmarked city courier (SCoT p. 13)"
      ],
      ["Vadalis Mount Stabling & Deneith Escorts", "Full mount boarding & hired bodyguards into greater Sharn"]
    ],
    accessNote: "Concourse open to all travelers; passing from the rail platforms into Sharn proper requires presenting travel or identification papers to the Guardians of the Gate.",
    hooks: [
      "The evening lightning rail from Wroat pulls into Terminus with a locked Orien courier car sealed from the inside and three passengers missing.",
      "Watch your coin-pouch on the platform: despite Black Arch patrols and Guardians checkpoints, Terminus pickpockets treat newly arrived tourists as easy sport."
    ],
    canonNotes: "Fugitives attempting to flee Sharn by lightning rail face wanted-poster spotters from the Guardians of the Gate on every Terminus platform—making forged Sivis travel papers (5 gp) or Tyrants disguises essential when the Citadel closes the net (SCoT pp. 98, 131)."
  },
  "cannith-forgehold": {
    architecture: "An impregnable subterranean fortress delved beside Ashblack's roaring lava conduits, engineered by the House of Making to withstand both physical siege and high-level magical intrusion behind lethal mechanical traps, arcane seals, warforged sentries, and dual-wand-wielding Darkwood Watch adepts.",
    wings: [
      {
        name: "The Magma Smelters & Adamantine Foundries",
        role: "Superheated Heavy Forges",
        detail: "Channels unnatural volcanic fire ideal for working adamantine, mithral, and heavy construct plating; emancipated warforged artisans here are treated as full equals.",
        scotPage: "SCoT pp. 99–100"
      },
      {
        name: "Artificers' Crucible & Prototype Labs",
        role: "Baron Merrix's Research Sanctum",
        detail: "Dream workshops of Baron Merrix d'Cannith dedicated to high-tier item creation, alchemical synthesis, and construct engineering.",
        scotPage: "SCoT pp. 100, 113"
      },
      {
        name: "Bastion of the Darkwood Watch",
        role: "Elite Wand-Adept Perimeter",
        detail: "Commanded by Menya d'Cannith (artificer 9/Cannith wand adept 3) with Sharn's five elite Darkwood Watch wand adepts and disciplined warforged soldiers.",
        scotPage: "SCoT pp. 100, 113–114"
      },
      {
        name: "Contracting & Ore Receiving Gate",
        role: "Armored Cogs Sally Port",
        detail: "Receives guarded Zilargo and Mror ore caravans descending the deep freight shafts while turning away uninvited sightseers.",
        scotPage: "SCoT pp. 99–100"
      }
    ],
    services: [
      ["Public Trade & Diplomatic Inquiries", "Redirected up-shaft to Cannith Tower in Dragon Towers"],
      ["Bulk Alchemical & Construct Engineering", "Contracted strictly to Crown, civic & House partners"],
      ["Warforged Artisan Employment", "Fair wages & equal standing under Baron Merrix's policy (SCoT p. 99)"],
      [
        "Expedition Patronage (Merrix d'Cannith)",
        "Sponsors Mournland & Xen'drik construct-lore recoveries (SCoT p. 113)"
      ]
    ],
    accessNote: "Maximum-security private fortress; uninvited intruders face Menya d'Cannith's Darkwood Watch wand adepts, warforged guards, and lethal anti-scrying/anti-intrusion traps.",
    hooks: [
      "Anti-warforged Cogs Councilor Nolan Toranak fumes over Baron Merrix's preferential treatment of warforged smiths at the Forgehold and seeks dirt to embarrass Cannith South.",
      "An ore caravan bound for the Forgehold was hit in the dim torchlit tunnels by Daask raiders, and Menya d'Cannith wants outside trackers who know Khyber's Gate."
    ],
    canonNotes: "Behind layers of illusions and arcane seals in the Forgehold's deepest ancient chamber, Baron Merrix d'Cannith preserves a working, Treaty-banned creation forge—operated largely by loyal warforged (including his experimental artificer Crucible, co-owner of Blackbones' Red Hammer) to test new warforged designs. A second lesser secret within the Forgehold is an old Cannith tinkers' shrine dedicated to the Traveler (SCoT pp. 100, 112–113)."
  },
  shamukaar: {
    architecture: "A sprawling rock-hewn cavern complex combining hanging meat-hooks and smoky goblin-tended roasting pits with heavy timber drinking tables scaled from goblin to minotaur size, backed by shadowed side-tunnels.",
    wings: [
      {
        name: "The Truce Taproom",
        role: "Neutral Monster Common Hall",
        detail: "Ogres, medusas, gnolls, harpies, and human fugitives drink side by side under an ironclad unwritten law: if anyone starts a brawl, every patron in the hall unites to flatten the aggressor.",
        scotPage: "SCoT p. 101"
      },
      {
        name: "The Goblin Kitchens & Butcher Hooks",
        role: "Slaughterhouse & Infamous Cuisine",
        detail: "Goblin chefs prepare pungent Droaamite offal and stews revolting to human palates (nongoblins risk DC 15 Fort save vs. 1 Con damage & 1h nausea—yet surviving 7 straight days grants +2 vs. ingested poison!).",
        scotPage: "SCoT p. 101"
      },
      {
        name: "Daask Parley Booths",
        role: "Undercity Negotiation Alcoves",
        detail: "Dimly lit rear booths where outsiders safely broker truces, ransoms, or contraband business with Daask lieutenants without getting ambushed on sight.",
        scotPage: "SCoT pp. 101, 152"
      },
      {
        name: "Rear Passage to The Wounded Dragon",
        role: "Side-Tunnel Alchemical Access",
        detail: "Narrow tunnel behind Shamukaar leading to changeling artificer Cask's windowless, seal-of-the-magi-locked shop bearing the sign of a bleeding dragon.",
        scotPage: "SCoT pp. 101–102"
      }
    ],
    services: [
      ["Inviolable House Truce", "All patrons unite to subdue anyone initiating violence inside"],
      [
        "Goblin 'Iron-Stomach' Meal",
        "Nongoblins: DC 15 Fort or 1 Con dmg; 7 daily successes = +2 vs. ingested poison"
      ],
      ["Safe Daask Parley & Contacts", "Primary neutral meeting ground for Droaamite operatives"],
      ["Undercity Guides & Rumors", "Fugitives, goblins & mercenaries trading word from The Depths"]
    ],
    accessNote: "Open to every species and fugitive brave enough to descend into Khyber's Gate; check your prejudices and keep blades sheathed or face an entire tavern of ogres, minotaurs, and medusas.",
    hooks: [
      "A kidnapped upper-ward heir is being held for ransom by a Daask pack, and the exchange has been set for a back booth inside Shamukaar.",
      "Daredevil Clifftop explorers wager 50 galifars over whether a human challenger can stomach seven consecutive dinners from Shamukaar's goblin chefs."
    ],
    canonNotes: "Just down the rear side-tunnel behind Shamukaar sits The Wounded Dragon, where changeling artificer Cask brews the secret activating salve that turns inert smuggled solid blocks into potent dragon's blood elixir for Daask boss Cavallah (an ogre mage ruling from the fortified Temple of the Six nearby). Deeper in Khyber's Gate lurk mind flayer Chyrassk at the Citadel of the Closed Circle and Lords of Dust rakshasas Zathara and Nethatar (SCoT pp. 101–102, 152–153)."
  }
};
