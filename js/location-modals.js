/* ==========================================================================
 * Atlas of Sharn — Modular Location Item Renderers & Modal Dossier Engine
 * Companion to:
 *   - data/locations-canon.js  (window.SHARN_LOCATIONS_CANON)
 *   - styles/location-modals.css
 *   - docs/location-ui-design-spec.md
 *
 * Player-Safe Invariant:
 *   When !state.dmMode:
 *     1. `dmOnly` locations (and DM_ONLY_VENUE_NAMES / DM_ONLY_NAMED_TOWERS /
 *        SCOT_HIDDEN_BUILDINGS) NEVER render or open—even via ?loc= deep-links.
 *     2. `.loc-dm-callout` and `dmSecrets` are OMITTED from the DOM completely.
 *     3. `publicName` is used when present, and `dmSubtitle` is NEVER exposed.
 *     4. `npcIds` and `factionIds` are filtered via `isNpcVisible` + `getPublicNpc`
 *        and `isFactionVisible` + `getPublicFaction`.
 *     5. `copyLocationShareLink()` always strips `dm` from copied URLs.
 * ========================================================================== */
(function (root) {
    "use strict";

    /* ----------------------------------------------------------------------
       1. 11 CANONICAL 16x16 INLINE SVG GLYPHS + UTILITY ICONS
       Crisp vector linework inheriting `currentColor`, zero emojis.
       ---------------------------------------------------------------------- */
    const LOC_GLYPHS = {
        tavern: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5h7v7.5a1.5 1.5 0 0 1-1.5 1.5h-4A1.5 1.5 0 0 1 3 12V4.5Z"/><path d="M10 6h2a1.5 1.5 0 0 1 0 3h-2"/><path d="M2.5 4.5h8"/></svg>`,
        magic: `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 1.5 9.8 6.2 14.5 8 9.8 9.8 8 14.5 6.2 9.8 1.5 8 6.2 6.2Z"/></svg>`,
        temple: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2c2.4 2.8 4 4.8 4 7a4 4 0 0 1-8 0c0-2.2 1.6-4.2 4-7Z"/><path d="M8 8.5v3"/></svg>`,
        market: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2" fill="currentColor" stroke="none"/></svg>`,
        guild: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2 13 5v6l-5 3-5-3V5l5-3Z"/><circle cx="8" cy="8" r="1.5" fill="currentColor" stroke="none"/></svg>`,
        watch: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M8 2 13 3.8v4.1c0 3-2.1 5-5 6.1-2.9-1.1-5-3.1-5-6.1V3.8L8 2Z"/></svg>`,
        transit: `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M9.3 1.5 3.6 8.5h4l-.9 6 5.7-7h-4l.9-6Z"/></svg>`,
        underworld: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 5.5 8 7.2l5.5-1.7-1 5.2L9.4 9.3 8 11l-1.4-1.7-3.1 1.4-1-5.2Z"/></svg>`,
        landmark: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5 8 2l5.5 2.5"/><path d="M3 5.5h10M4.5 5.5v6.5M8 5.5v6.5M11.5 5.5v6.5M2.5 13h11"/></svg>`,
        tower: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 1.5 5.5 5h5L8 1.5Z"/><path d="M6 5v8.5h4V5"/><path d="M4 13.5h8"/><path d="M8 7.5v2"/></svg>`,
        building: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.5 8 2.5l5.5 4"/><path d="M4 6v7.5h8V6"/><path d="M6.8 13.5v-3h2.4v3"/></svg>`,
        scotBook: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h4a2 2 0 0 1 2 2v8a1.5 1.5 0 0 0-1.5-1.5H3V3Z"/><path d="M13 3H9a2 2 0 0 0-2 2v8a1.5 1.5 0 0 1 1.5-1.5H13V3Z"/></svg>`,
        chevronRight: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5"/></svg>`,
        closeX: `<svg viewBox="0 0 16 16" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>`,
        mapPin: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 14.2s4.5-3.9 4.5-7.4a4.5 4.5 0 1 0-9 0c0 3.5 4.5 7.4 4.5 7.4Z"/><circle cx="8" cy="6.8" r="1.6" fill="currentColor" stroke="none"/></svg>`
    };

    const CATEGORY_TO_CATKEY = {
        "Taverns & Inns": "tavern",
        "Magic & Arcane": "magic",
        "Temples & Shrines": "temple",
        "Markets & Shops": "market",
        "Guilds & Houses": "guild",
        "Civic & Watch": "watch",
        "Transit & Voyages": "transit",
        "Underworld": "underworld",
        "Landmarks & Culture": "landmark"
    };

    const STRATUM_MODAL_LABELS = {
        skyway: "Skyway",
        upper: "Upper City",
        middle: "Middle City",
        lower: "Lower City",
        cogs: "The Cogs"
    };

    /* Modal internal controller state */
    const modalRuntime = {
        isOpen: false,
        variant: null,              // 'minor' | 'major' | 'picker'
        activeKey: null,            // canonical key or synthesized 'tower::...' / 'building::...'
        synthesized: null,          // { kind, districtId, name } when synthesized
        fromPicker: false,
        lastPicker: null,           // { districtId, rawLabel, keys }
        lastTriggerEl: null
    };

    function getCanon() {
        return root.SHARN_LOCATIONS_CANON || null;
    }

    function esc(val) {
        if (typeof escapeHtml === "function") return escapeHtml(val);
        return String(val == null ? "" : val)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    /**
     * Safely serialize any JS string/primitive for embedding inside a double-quoted
     * HTML event handler attribute such as `onclick="openLocationModal(${jsAttrArg(key)})"`.
     */
    function jsAttrArg(val) {
        return esc(JSON.stringify(val == null ? "" : String(val)));
    }

    function getGlyphSvg(catKeyOrName) {
        return LOC_GLYPHS[catKeyOrName] || LOC_GLYPHS.landmark;
    }

    function mapCategoryToKey(category, fallbackKey) {
        if (fallbackKey && LOC_GLYPHS[fallbackKey]) return fallbackKey;
        return CATEGORY_TO_CATKEY[category] || "landmark";
    }

    function inferBuildingCatAndLabel(name, d) {
        const text = String(name || "");
        const fakeVenue = { name: text, role: "", detail: "" };
        const cat = typeof classifyLocationCategory === "function"
            ? classifyLocationCategory(fakeVenue, d || { type: "" })
            : "Landmarks & Culture";
        return {
            category: cat,
            catKey: mapCategoryToKey(cat, "landmark")
        };
    }

    /* ----------------------------------------------------------------------
       2. PLAYER-SAFE PROJECTION & VISIBILITY ENFORCEMENT
       ---------------------------------------------------------------------- */
    function isRawVenueNameHidden(name) {
        if (!name || state.dmMode) return false;
        return typeof DM_ONLY_VENUE_NAMES !== "undefined" && DM_ONLY_VENUE_NAMES.has(name);
    }

    function isCanonRecordVisible(loc) {
        if (!loc) return false;
        const dm = Boolean(state.dmMode);
        if (loc.dmOnly && !dm) return false;
        if (!dm) {
            if (isRawVenueNameHidden(loc.name)) return false;
            if (loc.venueMatch && isRawVenueNameHidden(loc.venueMatch.venueName)) return false;
        }
        return true;
    }

    /**
     * Project a canonical Major/Minor record into a strictly Player-Safe view object
     * (or return `null` if the record is gated in the current mode).
     */
    function getProjectedLocation(locOrKey) {
        const CANON = getCanon();
        if (!CANON || !locOrKey) return null;
        const raw = typeof locOrKey === "string" ? CANON.resolveLocation(locOrKey) : locOrKey;
        if (!raw || !isCanonRecordVisible(raw)) return null;

        const dm = Boolean(state.dmMode);
        const rawDistrict = DISTRICT_BY_ID[raw.districtId];
        const district = rawDistrict ? getPublicDistrictMeta(rawDistrict) : null;
        const pubVenueOv = (!dm && typeof PUBLIC_VENUE_OVERRIDES !== "undefined")
            ? (PUBLIC_VENUE_OVERRIDES[raw.name] || (raw.venueMatch && PUBLIC_VENUE_OVERRIDES[raw.venueMatch.venueName]) || null)
            : null;

        const displayName = !dm
            ? (raw.publicName || (pubVenueOv && pubVenueOv.name) || raw.name)
            : raw.name;

        const displaySubtitle = dm
            ? (raw.dmSubtitle || raw.subtitle || "")
            : (raw.subtitle || (pubVenueOv && pubVenueOv.role) || "");

        const rawNpcList = [
            ...(Array.isArray(raw.npcIds) ? raw.npcIds : []),
            ...(dm && Array.isArray(raw.dmNpcIds) ? raw.dmNpcIds : [])
        ];
        const seenNpcs = new Set();
        const visibleNpcs = rawNpcList
            .filter(id => {
                if (!id || seenNpcs.has(id) || !NPC_BY_ID[id] || !isNpcVisible(id)) return false;
                seenNpcs.add(id);
                return true;
            })
            .map(id => getPublicNpc(NPC_BY_ID[id]));

        const rawFactionList = [
            ...(Array.isArray(raw.factionIds) ? raw.factionIds : []),
            ...(dm && Array.isArray(raw.dmFactionIds) ? raw.dmFactionIds : [])
        ];
        const seenFactions = new Set();
        const visibleFactions = rawFactionList
            .filter(id => {
                if (!id || seenFactions.has(id) || !FACTION_BY_ID[id] || !isFactionVisible(id)) return false;
                seenFactions.add(id);
                return true;
            })
            .map(id => getPublicFaction(FACTION_BY_ID[id]));

        const ledgerRows = (Array.isArray(raw.pricing) && raw.pricing.length)
            ? raw.pricing
            : (Array.isArray(raw.services) ? raw.services : []);

        const scotRef = (!dm && raw.publicScotRef)
            ? raw.publicScotRef
            : (raw.scotRef || (CANON.districtCitations && CANON.districtCitations[raw.districtId]) || {
                chapter: "Ch. 2: Life in Sharn",
                section: district ? district.name : "Sharn",
                pages: "",
                shortLabel: "SCoT",
                ledgerLabel: "Ch. 2",
                label: "Sharn: City of Towers"
            });

        const catKey = mapCategoryToKey(raw.category, raw.catKey);

        return {
            key: raw.key || raw.slug,
            tier: raw.tier === "major" ? "major" : "minor",
            name: displayName,
            subtitle: displaySubtitle,
            category: raw.category || "Landmarks & Culture",
            catKey,
            districtId: raw.districtId,
            district,
            scotRef,
            atmosphere: raw.atmosphere || "",
            summary: (!dm && pubVenueOv && pubVenueOv.detail && !raw.summary) ? pubVenueOv.detail : (raw.summary || ""),
            architecture: raw.architecture || "",
            wings: Array.isArray(raw.wings) ? raw.wings : [],
            ledgerRows,
            accessNote: raw.accessNote || "",
            hooks: Array.isArray(raw.hooks) ? raw.hooks : [],
            visibleNpcs,
            visibleFactions,
            dmSecrets: dm ? (raw.dmSecrets || "") : "",
            synthesizedKind: null
        };
    }

    /**
     * Build a Player-Safe synthesized Minor Location projection for a Named Tower
     * or Notable Building Census item that has no dedicated standalone dossier.
     */
    function buildSynthesizedProjection(kind, districtId, itemName) {
        const CANON = getCanon();
        const rawDistrict = DISTRICT_BY_ID[districtId];
        if (!rawDistrict || !itemName) return null;

        const cleanItem = String(itemName).trim();
        const isTower = kind === "tower";
        const scot = SCOT_DETAILS[districtId] || null;

        if (!state.dmMode) {
            if (typeof DM_ONLY_NAMED_TOWERS !== "undefined" && DM_ONLY_NAMED_TOWERS.has(cleanItem)) {
                return null;
            }
            if (typeof SCOT_HIDDEN_BUILDINGS !== "undefined" && SCOT_HIDDEN_BUILDINGS.has(cleanItem)) {
                return null;
            }
            if (isRawVenueNameHidden(cleanItem)) {
                return null;
            }
        }

        // Enforce strict membership in the district's visible namedTowers / buildings census
        // (blocks cross-kind guard bypasses AND arbitrary ?loc= text spoofing in all modes)
        const allowedList = isTower ? getVisibleNamedTowers(scot) : getVisibleBuildings(scot);
        if (!Array.isArray(allowedList) || !allowedList.includes(cleanItem)) {
            return null;
        }

        const district = getPublicDistrictMeta(rawDistrict);
        const wardStat = getVisibleWardStats(district.ward, WARD_STATS[district.ward]);
        const scotRef = (CANON && CANON.districtCitations && CANON.districtCitations[districtId]) || {
            chapter: "Ch. 2: Life in Sharn",
            section: `${district.ward} — ${district.name}`,
            pages: "",
            shortLabel: "SCoT Ch. 2",
            ledgerLabel: "Ch. 2",
            label: `SCoT Ch. 2 (${district.name})`
        };

        const inferred = isTower
            ? { category: "Landmarks & Culture", catKey: "landmark" }
            : inferBuildingCatAndLabel(cleanItem, district);

        const districtType = (scot && scot.districtType) || district.type;
        const subtitle = isTower
            ? `Named spire & vertical shaft in ${district.name} (${district.ward})`
            : `Notable ${districtType.toLowerCase()} census entry in ${district.name}`;

        const atmosphere = scot && scot.firstImpression ? scot.firstImpression : "";
        const blurb = getPublicDistrictBlurb(district);
        const wardBiz = wardStat && wardStat.businesses
            ? ` Across ${district.ward}, establishments are typically ${wardStat.businesses.charAt(0).toLowerCase() + wardStat.businesses.slice(1)}.`
            : "";
        const summary = isTower
            ? `${cleanItem} rises as one of the principal named towers and vertical transit shafts anchoring ${district.name} in ${district.ward}. ${blurb}`
            : `Recorded in the canonical Sharn building census for ${district.name} (${districtType}): ${cleanItem}.${wardBiz} ${blurb}`;

        const ledgerRows = [];
        if (wardStat && wardStat.businesses) {
            ledgerRows.push(["Ward Trade Character", wardStat.businesses]);
        }
        ledgerRows.push(["Social Standing & Watch", `${district.social} · Watch: ${district.watch}`]);
        if (typeof MARKET_PERMIT_INFO !== "undefined" && MARKET_PERMIT_INFO[districtId]) {
            ledgerRows.push(["Market Permit", MARKET_PERMIT_INFO[districtId].label]);
        }

        const visibleFactions = typeof getDistrictFactions === "function"
            ? getDistrictFactions(districtId).slice(0, 4)
            : [];
        const visibleNpcs = typeof getDistrictNpcs === "function"
            ? getDistrictNpcs(districtId).slice(0, 3)
            : [];
        const rumors = typeof getDistrictStreetWord === "function"
            ? getDistrictStreetWord(district).slice(0, 2).map(r => r.text)
            : [];

        return {
            key: `${isTower ? "tower" : "building"}::${districtId}::${cleanItem}`,
            tier: "minor",
            tierBadgeOverride: isTower ? "Tower & Shaft" : "District Census",
            medallionGlyphOverride: isTower ? "tower" : "building",
            name: cleanItem,
            subtitle,
            category: inferred.category,
            catKey: inferred.catKey,
            districtId,
            district,
            scotRef,
            atmosphere,
            summary,
            architecture: "",
            wings: [],
            ledgerRows,
            accessNote: "",
            hooks: rumors,
            visibleNpcs,
            visibleFactions,
            dmSecrets: "",
            synthesizedKind: isTower ? "tower" : "building"
        };
    }

    /**
     * Return all visible canonical Major & Minor locations belonging to `districtId`,
     * preserving `SCOT_DETAILS[districtId].venues` relative order while surfacing
     * Major Landmarks first (per Neon's spec) and appending any district `standalone`
     * canonical locations not already listed in `SCOT_DETAILS.venues`.
     */
    function getDistrictCanonicalLocations(districtId) {
        const CANON = getCanon();
        const scot = SCOT_DETAILS[districtId];
        const visVenues = getVisibleVenues(districtId, scot);
        if (!CANON) return [];

        const seenKeys = new Set();
        const resolved = [];

        visVenues.forEach(v => {
            const rec = CANON.resolveVenue(districtId, v.name);
            const proj = rec ? getProjectedLocation(rec) : null;
            if (proj && !seenKeys.has(proj.key)) {
                seenKeys.add(proj.key);
                resolved.push({
                    proj,
                    venueRole: v.role || proj.subtitle,
                    venueDetail: v.detail || proj.summary
                });
            }
        });

        // Include standalone canonical entries for this district (e.g., The Bazaar, North Market Square, Pool of Onatar's Tears, The Red Hammer)
        const allCanon = [
            ...Object.values(CANON.majorLocations || {}),
            ...Object.values(CANON.minorLocations || {})
        ];
        allCanon.forEach(rec => {
            if (rec.districtId !== districtId || !rec.standalone) return;
            const proj = getProjectedLocation(rec);
            if (proj && !seenKeys.has(proj.key)) {
                seenKeys.add(proj.key);
                resolved.push({
                    proj,
                    venueRole: proj.subtitle,
                    venueDetail: proj.summary
                });
            }
        });

        // Sort Major Landmarks first while preserving relative order within each tier
        const majors = resolved.filter(x => x.proj.tier === "major");
        const minors = resolved.filter(x => x.proj.tier !== "major");
        return [...majors, ...minors];
    }

    /* ----------------------------------------------------------------------
       3. UNIFIED ITEM CARD & PILL RENDERERS (EXPOSED GLOBALLY FOR index.html)
       ---------------------------------------------------------------------- */
    function resolveInputForCard(locInput, opts) {
        const CANON = getCanon();
        if (!locInput || !CANON) return null;

        // Already a { proj, venueRole, venueDetail } wrapper
        if (locInput.proj && locInput.proj.key) {
            return locInput;
        }
        // Key string
        if (typeof locInput === "string") {
            const proj = getProjectedLocation(locInput);
            return proj ? { proj, venueRole: proj.subtitle, venueDetail: proj.summary } : null;
        }
        // Canonical record or LOCATION_INDEX item with .key
        if (locInput.key) {
            const proj = getProjectedLocation(locInput.key);
            if (!proj) return null;
            return {
                proj,
                venueRole: locInput.role || proj.subtitle,
                venueDetail: locInput.detail || proj.summary
            };
        }
        // Raw SCOT_DETAILS venue { name, role, detail } + opts.districtId
        const districtId = locInput.districtId || (opts && opts.districtId);
        if (districtId && locInput.name) {
            const rec = CANON.resolveVenue(districtId, locInput.name);
            const proj = rec ? getProjectedLocation(rec) : null;
            if (!proj) return null;
            return {
                proj,
                venueRole: locInput.role || proj.subtitle,
                venueDetail: locInput.detail || proj.summary
            };
        }
        return null;
    }

    function renderLocationItemCard(locInput, opts = {}) {
        const resolved = resolveInputForCard(locInput, opts);
        if (!resolved) return "";

        const { proj, venueRole, venueDetail } = resolved;
        const d = proj.district;
        const regMeta = d ? REGION_META[d.region] : null;
        const quarterColor = regMeta ? regMeta.color : "#9a671f";
        const scotShort = (proj.scotRef && proj.scotRef.shortLabel) || "SCoT";
        const scotTitle = (proj.scotRef && proj.scotRef.label) || "Sharn: City of Towers";
        const showDistrict = Boolean(opts.showDistrict && d);
        const roleText = venueRole || proj.subtitle || proj.category;
        const descText = (opts.preferCanonSummary ? proj.summary : (venueDetail || proj.summary)) || "";

        if (proj.tier === "major") {
            return `
                <article
                    class="loc-item-card loc-item-major"
                    data-loc-tier="major"
                    data-loc-cat="${esc(proj.catKey)}"
                    data-loc-key="${esc(proj.key)}"
                    data-scot-ref="${esc(scotShort)}"
                    style="--loc-quarter-color: ${esc(quarterColor)};"
                >
                    <div class="flex items-start gap-2.5">
                        <span class="loc-medallion loc-medallion-lg" aria-hidden="true">
                            ${getGlyphSvg(proj.catKey === "landmark" ? "landmark" : proj.catKey)}
                        </span>
                        <div class="min-w-0 flex-1">
                            <div class="flex flex-wrap items-center gap-1.5 mb-1">
                                <span class="loc-tier-pill loc-tier-pill-major">Major Landmark</span>
                                <span class="loc-cat-pill">${esc(proj.category)}</span>
                            </div>
                            <button
                                type="button"
                                class="loc-item-trigger loc-item-name block"
                                onclick="openLocationModal(${jsAttrArg(proj.key)})"
                                aria-haspopup="dialog"
                            >${esc(proj.name)}</button>
                            <div class="flex flex-wrap items-center gap-1.5 text-[10.5px] mt-0.5">
                                ${showDistrict ? `
                                    <button
                                        type="button"
                                        onclick="selectDistrict(${jsAttrArg(d.id)}, true)"
                                        class="loc-item-nested-action inline-flex items-center gap-1 ink-accent hover:underline font-semibold"
                                    >
                                        <span class="w-2 h-2 rounded-full" style="background:${esc(quarterColor)}"></span>
                                        <span>${esc(d.name)}</span>
                                    </button>
                                    <span class="ink-muted">&middot; ${esc(d.social)}</span>
                                    ${roleText ? `<span class="ink-muted truncate">&middot; ${esc(roleText)}</span>` : ""}
                                ` : `
                                    <span class="ink-secondary font-medium truncate">${esc(proj.subtitle || roleText)}</span>
                                `}
                            </div>
                        </div>
                    </div>
                    <p class="text-[11px] ink-secondary leading-relaxed mt-2 line-clamp-2">${esc(descText)}</p>
                    <div class="loc-item-footer">
                        <span class="loc-scot-pill" title="${esc(scotTitle)}">
                            ${LOC_GLYPHS.scotBook}
                            <span>${esc(scotShort)}</span>
                        </span>
                        <span class="loc-dossier-cue" aria-hidden="true">
                            <span>Open Dossier</span>
                            <span>&rarr;</span>
                        </span>
                    </div>
                </article>
            `;
        }

        return `
            <article
                class="loc-item-card loc-item-minor"
                data-loc-tier="minor"
                data-loc-cat="${esc(proj.catKey)}"
                data-loc-key="${esc(proj.key)}"
                data-scot-ref="${esc(scotShort)}"
            >
                <div class="flex items-start gap-2.5">
                    <span class="loc-medallion" aria-hidden="true">
                        ${getGlyphSvg(proj.catKey)}
                    </span>
                    <div class="min-w-0 flex-1">
                        <div class="flex items-start justify-between gap-2">
                            <button
                                type="button"
                                class="loc-item-trigger loc-item-name"
                                onclick="openLocationModal(${jsAttrArg(proj.key)})"
                                aria-haspopup="dialog"
                            >${esc(proj.name)}</button>
                            <span class="loc-chevron mt-0.5" aria-hidden="true">${LOC_GLYPHS.chevronRight}</span>
                        </div>
                        <div class="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10.5px]">
                            ${showDistrict ? `
                                <button
                                    type="button"
                                    onclick="selectDistrict(${jsAttrArg(d.id)}, true)"
                                    class="loc-item-nested-action inline-flex items-center gap-1 ink-accent hover:underline font-semibold"
                                >
                                    <span class="w-2 h-2 rounded-full" style="background:${esc(quarterColor)}"></span>
                                    <span>${esc(d.name)}</span>
                                </button>
                                <span class="ink-muted">&middot; ${esc(d.social)}</span>
                            ` : ""}
                            <span class="loc-cat-pill">${esc(proj.category)}</span>
                            ${roleText ? `<span class="ink-muted truncate">${esc(roleText)}</span>` : ""}
                        </div>
                        <p class="text-[11px] ink-secondary leading-relaxed mt-1.5 line-clamp-2">${esc(descText)}</p>
                        <div class="flex items-center justify-between gap-2 mt-2">
                            <span class="loc-scot-pill" title="${esc(scotTitle)}">
                                ${LOC_GLYPHS.scotBook}
                                <span>${esc(scotShort)}</span>
                            </span>
                            <span class="text-[10px] ink-muted">Inspect &rsaquo;</span>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }

    function renderTowerPill(districtId, towerName) {
        const CANON = getCanon();
        if (!districtId || !towerName) return "";
        const bound = CANON && CANON.resolveTowerOrBuilding
            ? CANON.resolveTowerOrBuilding("tower", districtId, towerName, state.dmMode)
            : null;
        const cit = (bound && bound.scotRef)
            || (CANON && CANON.districtCitations && CANON.districtCitations[districtId])
            || { shortLabel: "SCoT" };

        return `
            <button
                type="button"
                class="loc-tower-pill"
                data-loc-kind="tower"
                data-district-id="${esc(districtId)}"
                data-tower-name="${esc(towerName)}"
                data-scot-ref="${esc(cit.shortLabel)}"
                aria-haspopup="dialog"
                onclick="openTowerOrBuildingModal('tower', ${jsAttrArg(districtId)}, ${jsAttrArg(towerName)})"
            >
                <span class="loc-tower-glyph inline-flex items-center" style="width:11px;height:11px;" aria-hidden="true">${LOC_GLYPHS.tower}</span>
                <span>${esc(towerName)}</span>
            </button>
        `;
    }

    function renderBuildingChip(districtId, buildingName) {
        const CANON = getCanon();
        if (!districtId || !buildingName) return "";
        const bound = CANON && CANON.resolveTowerOrBuilding
            ? CANON.resolveTowerOrBuilding("building", districtId, buildingName, state.dmMode)
            : null;
        const cit = (bound && bound.scotRef)
            || (CANON && CANON.districtCitations && CANON.districtCitations[districtId])
            || { shortLabel: "SCoT" };

        return `
            <button
                type="button"
                class="loc-building-chip"
                data-loc-kind="building"
                data-district-id="${esc(districtId)}"
                data-building-name="${esc(buildingName)}"
                data-scot-ref="${esc(cit.shortLabel)}"
                aria-haspopup="dialog"
                onclick="openTowerOrBuildingModal('building', ${jsAttrArg(districtId)}, ${jsAttrArg(buildingName)})"
            >${esc(buildingName)}</button>
        `;
    }

    function renderVisitorNeedCard(need) {
        if (!need) return "";
        const vis = typeof getVisibleVisitorNeed === "function" ? getVisibleVisitorNeed(need) : need;
        const CANON = getCanon();
        const cit = (CANON && CANON.visitorNeedCitations && CANON.visitorNeedCitations[vis.id]) || {
            catKey: "market",
            ledgerLabel: "Ch. 1",
            shortLabel: "SCoT Ch. 1",
            label: "Sharn: City of Towers"
        };
        const catKey = cit.catKey || "market";
        const scotRefAttr = `SCoT ${cit.ledgerLabel}`;

        return `
            <article class="loc-needs-card" data-loc-cat="${esc(catKey)}" data-need-id="${esc(vis.id)}">
                <div class="loc-needs-head">
                    <span class="loc-medallion" aria-hidden="true">${getGlyphSvg(catKey)}</span>
                    <div class="min-w-0 flex-1">
                        <div class="atlas-eyebrow ink-info">${esc(vis.tag)}</div>
                        <h4 class="atlas-title font-bold text-[15px] ink-primary leading-snug mt-0.5">${esc(vis.title)}</h4>
                    </div>
                </div>
                <div class="px-3 pb-3 space-y-2.5">
                    <p class="text-[11px] ink-secondary leading-relaxed">${esc(vis.summary)}</p>
                    <div class="loc-price-ledger" role="list">
                        ${(vis.prices || []).map(([item, cost]) => `
                            <div class="loc-price-row" role="listitem">
                                <span class="loc-price-label">${esc(item)}</span>
                                <span class="loc-price-value">${esc(cost)}</span>
                            </div>
                        `).join("")}
                    </div>
                    <div class="flex flex-wrap gap-1 pt-0.5">
                        ${(vis.districtIds || []).map(id => DISTRICT_BY_ID[id]).filter(Boolean).map(d => `
                            <button type="button" onclick="selectDistrict(${jsAttrArg(d.id)}, true)" class="atlas-chip px-2 py-0.5 text-[10px] ink-accent font-medium">${esc(d.name)}</button>
                        `).join("")}
                    </div>
                </div>
                <footer class="loc-scot-inline-footer" data-scot-ref="${esc(scotRefAttr)}" title="${esc(cit.label)}">
                    <span class="inline-flex items-center gap-1.5 min-w-0 truncate">
                        <span class="inline-flex shrink-0" style="width:12px;height:12px;">${LOC_GLYPHS.scotBook}</span>
                        <span class="truncate">Sharn: City of Towers &middot; ${esc(cit.ledgerLabel)}</span>
                    </span>
                    <span class="uppercase tracking-wider opacity-75 shrink-0">Tariff Ledger</span>
                </footer>
            </article>
        `;
    }

    function renderSearchLocationRow(loc) {
        const resolved = resolveInputForCard(loc, { districtId: loc && loc.districtId });
        if (!resolved) return "";
        const { proj } = resolved;
        const dName = (proj.district && proj.district.name) || (loc && loc.districtName) || "";
        const shortPage = ((proj.scotRef && proj.scotRef.shortLabel) || "SCoT").replace(/^SCoT\s+/i, "");

        return `
            <button type="button" onclick="jumpSearchItem('location', ${jsAttrArg(proj.key)})" class="loc-search-row">
                <div class="flex items-center gap-2 min-w-0">
                    <span class="w-2 h-2 rounded-full shrink-0" style="background: var(--loc-cat-${esc(proj.catKey)}, var(--accent))"></span>
                    <span class="text-[11.5px] font-semibold ink-primary truncate">${esc(proj.name)}</span>
                    ${proj.tier === "major" ? `<span class="loc-tier-pill loc-tier-pill-major">Major</span>` : ""}
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <span class="text-[10px] ink-muted truncate max-w-[105px]">${esc(dName)}</span>
                    <span class="loc-scot-pill">${esc(shortPage)}</span>
                </div>
            </button>
        `;
    }

    /* ----------------------------------------------------------------------
       4. MODAL VARIANT HTML RENDERERS (MINOR / MAJOR / PICKER)
       ---------------------------------------------------------------------- */
    function renderBackToPickerBtnHtml() {
        if (!modalRuntime.fromPicker || !modalRuntime.lastPicker) return "";
        const visibleKeys = getCanon().resolvePinTargets(
            modalRuntime.lastPicker.districtId,
            modalRuntime.lastPicker.rawLabel,
            state.dmMode
        );
        if (visibleKeys.length < 2) return "";
        return `
            <button type="button" class="loc-back-picker-btn" onclick="reopenLastLocationPicker()">
                <span>&larr;</span>
                <span>Back to Pin Sites (${visibleKeys.length})</span>
            </button>
        `;
    }

    function renderMinorModalInnerHtml(proj) {
        const d = proj.district;
        const regMeta = d ? REGION_META[d.region] : { color: "#9a671f", code: "S", textCol: "#ffffff" };
        const socialCol = (d && CLASS_COLORS[d.social]) || "#059669";
        const tierLabel = proj.tierBadgeOverride || "Minor Venue";
        const glyphName = proj.medallionGlyphOverride || proj.catKey;
        const scotLedger = (proj.scotRef && proj.scotRef.ledgerLabel) || "Ch. 2";
        const scotAttr = `SCoT ${scotLedger}`;

        // CRITICAL PLAYER-SAFE RULE: Omit .loc-dm-callout from DOM completely unless state.dmMode === true && proj.dmSecrets
        const dmCalloutHtml = (state.dmMode === true && proj.dmSecrets)
            ? `
                <section class="loc-dm-callout dm-only" aria-label="Dungeon Master Secrets">
                    <div class="atlas-eyebrow ink-danger">DM Secrets &amp; Hidden Canon</div>
                    <p>${esc(proj.dmSecrets)}</p>
                </section>
            `
            : "";

        return `
            <div class="loc-modal-topbar" aria-hidden="true"></div>
            <div class="loc-sheet-handle" aria-hidden="true"></div>

            <header class="loc-modal-header">
                ${renderBackToPickerBtnHtml()}
                <div class="flex items-start justify-between gap-3">
                    <div class="flex items-start gap-3 min-w-0">
                        <span class="loc-medallion loc-medallion-lg mt-0.5" aria-hidden="true">
                            ${getGlyphSvg(glyphName)}
                        </span>
                        <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-1.5 mb-1">
                                <span class="loc-tier-pill loc-tier-pill-minor">${esc(tierLabel)}</span>
                                <span class="loc-cat-pill">${esc(proj.category)}</span>
                            </div>
                            <h2 id="locModalTitle" class="atlas-title font-bold text-[21px] sm:text-[23px] ink-primary leading-tight">
                                ${esc(proj.name)}
                            </h2>
                            <p id="locModalSubtitle" class="text-xs ink-secondary font-medium mt-0.5">
                                ${esc(proj.subtitle)}
                            </p>
                        </div>
                    </div>

                    <button type="button" class="loc-modal-close" onclick="closeLocationModal()" aria-label="Close location modal">
                        ${LOC_GLYPHS.closeX}
                    </button>
                </div>

                ${d ? `
                    <div class="loc-breadcrumb-row">
                        <button type="button" class="loc-breadcrumb-btn" onclick="jumpFromLocationModalToDistrict(${jsAttrArg(d.id)})">
                            <span class="w-2 h-2 rounded-full shrink-0" style="background:${esc(regMeta.color)}"></span>
                            <span>${esc(d.name)}</span>
                        </button>
                        <span aria-hidden="true">&middot;</span>
                        <span>${esc(d.ward)}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span>${esc(d.region)}</span>
                        <span class="px-2 py-0.5 rounded-full atlas-mono text-[9.5px] font-semibold uppercase ml-auto"
                              style="background:${esc(socialCol)}1a; color:${esc(socialCol)}; border:1px solid ${esc(socialCol)}44;">
                            ${esc(d.social)}
                        </span>
                    </div>
                ` : ""}
            </header>

            <div class="loc-modal-body space-y-4">
                ${proj.atmosphere ? `
                    <div class="loc-atmosphere">
                        <div class="atlas-eyebrow mb-1" style="color: var(--loc-cat-ink);">Street-Level Atmosphere</div>
                        <p>&ldquo;${esc(proj.atmosphere)}&rdquo;</p>
                    </div>
                ` : ""}

                <section class="loc-section">
                    <h3 class="atlas-eyebrow ink-accent">Overview</h3>
                    <p class="text-[12.5px] ink-primary leading-relaxed">${esc(proj.summary)}</p>
                </section>

                ${proj.ledgerRows.length ? `
                    <section class="loc-section">
                        <h3 class="atlas-eyebrow ink-accent">Typical Prices &amp; Services</h3>
                        <div class="loc-price-ledger" role="list">
                            ${proj.ledgerRows.map(([label, val]) => `
                                <div class="loc-price-row" role="listitem">
                                    <span class="loc-price-label">${esc(label)}</span>
                                    <span class="loc-price-value">${esc(val)}</span>
                                </div>
                            `).join("")}
                        </div>
                    </section>
                ` : ""}

                ${proj.visibleNpcs.length ? `
                    <section class="loc-section">
                        <h3 class="atlas-eyebrow ink-accent">Proprietor &amp; Known Locals</h3>
                        <div class="space-y-1.5">
                            ${proj.visibleNpcs.map(n => `
                                <button type="button" class="loc-npc-mini" onclick="jumpFromLocationModalToNpc(${jsAttrArg(n.id)})">
                                    <div class="min-w-0">
                                        <div class="text-xs font-semibold ink-primary truncate">${esc(n.name)}</div>
                                        <div class="text-[10.5px] ink-muted truncate">${esc(n.title)}</div>
                                    </div>
                                    <span class="text-[10.5px] ink-accent font-semibold shrink-0">Inspect &rarr;</span>
                                </button>
                            `).join("")}
                        </div>
                    </section>
                ` : ""}

                ${proj.visibleFactions.length ? `
                    <section class="loc-section">
                        <h3 class="atlas-eyebrow ink-accent">Affiliated Factions</h3>
                        <div class="flex flex-wrap gap-1.5">
                            ${proj.visibleFactions.map(f => `
                                <button type="button" class="atlas-chip px-2.5 py-1 text-[10.5px] inline-flex items-center gap-1.5"
                                        onclick="jumpFromLocationModalToFaction(${jsAttrArg(f.id)})">
                                    <span class="w-2 h-2 rounded-full shrink-0" style="background:${esc(f.color)}"></span>
                                    <span>${esc(f.name)}</span>
                                </button>
                            `).join("")}
                        </div>
                    </section>
                ` : ""}

                ${proj.hooks.length ? `
                    <section class="loc-section">
                        <h3 class="atlas-eyebrow ink-info">Word Inside &amp; Hooks</h3>
                        <div class="space-y-1.5">
                            ${proj.hooks.map(h => `
                                <div class="loc-hook-item">${esc(h)}</div>
                            `).join("")}
                        </div>
                    </section>
                ` : ""}

                ${dmCalloutHtml}
            </div>

            <footer class="loc-modal-footer">
                <div class="loc-scot-ledger" data-scot-ref="${esc(scotAttr)}" title="${esc((proj.scotRef && proj.scotRef.label) || '')}">
                    <span class="inline-flex shrink-0" style="width:13px;height:13px;">${LOC_GLYPHS.scotBook}</span>
                    <span class="truncate">
                        <span class="loc-scot-ledger-book">Sharn: City of Towers</span> &middot; ${esc(scotLedger)}
                    </span>
                </div>

                <div class="flex flex-wrap items-center gap-1.5">
                    ${d ? `
                        <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToDistrict(${jsAttrArg(d.id)})">District</button>
                        <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToMap(${jsAttrArg(d.id)})">Map</button>
                    ` : ""}
                    <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="copyLocationShareLink(${jsAttrArg(proj.key)}, this)">Copy Link</button>
                    <button type="button" class="atlas-btn-solid px-2.5 py-1 text-[11px]" onclick="closeLocationModal()">Close</button>
                </div>
            </footer>
        `;
    }

    function renderMajorModalInnerHtml(proj) {
        const d = proj.district;
        const regMeta = d ? REGION_META[d.region] : { color: "#9a671f", code: "S", textCol: "#ffffff" };
        const socialCol = (d && CLASS_COLORS[d.social]) || "#059669";
        const watchCol = (d && WATCH_COLORS[d.watch]) || "#059669";
        const elevLabel = (d && STRATUM_MODAL_LABELS[d.stratum]) || "Upper City";
        const scotLedger = (proj.scotRef && proj.scotRef.ledgerLabel) || "Ch. 2";
        const scotSection = (proj.scotRef && proj.scotRef.section) || "";
        const scotAttr = `SCoT ${scotLedger}`;

        const inDistrictFolio = d && typeof isInFolio === "function" && isInFolio("districts", d.id);
        const primaryWebFaction = proj.visibleFactions.length
            ? (proj.visibleFactions.find(f => d && f.hqDistrictId === d.id) || proj.visibleFactions[0])
            : null;

        // CRITICAL PLAYER-SAFE RULE: Omit .loc-dm-callout from DOM completely unless state.dmMode === true && proj.dmSecrets
        const dmCalloutHtml = (state.dmMode === true && proj.dmSecrets)
            ? `
                <section class="loc-dm-callout dm-only" aria-label="Dungeon Master Canon">
                    <div class="atlas-eyebrow ink-danger">DM Canon &amp; Hidden Plots</div>
                    <p>${esc(proj.dmSecrets)}</p>
                </section>
            `
            : "";

        return `
            <div class="loc-modal-topbar" aria-hidden="true"></div>
            <div class="loc-sheet-handle" aria-hidden="true"></div>

            <header class="loc-modal-header">
                ${renderBackToPickerBtnHtml()}
                <div class="flex items-start justify-between gap-3">
                    <div class="flex items-start gap-3.5 min-w-0">
                        <span class="loc-medallion loc-medallion-crest mt-0.5" aria-hidden="true">
                            ${getGlyphSvg(proj.catKey === "landmark" ? "landmark" : proj.catKey)}
                        </span>
                        <div class="min-w-0">
                            <div class="flex flex-wrap items-center gap-1.5 mb-1">
                                <span class="loc-tier-pill loc-tier-pill-major">Major Institution</span>
                                <span class="loc-cat-pill">${esc(proj.category)}</span>
                            </div>
                            <h2 id="locModalTitle" class="atlas-title font-bold text-[24px] sm:text-[28px] ink-primary leading-[1.12]">
                                ${esc(proj.name)}
                            </h2>
                            <p id="locModalSubtitle" class="atlas-title italic text-[13.5px] sm:text-[14.5px] ink-secondary mt-0.5">
                                ${esc(proj.subtitle)}
                            </p>
                        </div>
                    </div>

                    <button type="button" class="loc-modal-close" onclick="closeLocationModal()" aria-label="Close institutional dossier">
                        ${LOC_GLYPHS.closeX}
                    </button>
                </div>

                ${d ? `
                    <div class="loc-breadcrumb-row">
                        <button type="button" class="loc-breadcrumb-btn" onclick="jumpFromLocationModalToDistrict(${jsAttrArg(d.id)})">
                            <span class="line-bullet w-4 h-4 text-[9px]" style="background:${esc(regMeta.color)}; color:${esc(regMeta.textCol)}">${esc(regMeta.code)}</span>
                            <span>${esc(d.name)}</span>
                        </button>
                        <span aria-hidden="true">&middot;</span>
                        <span>${esc(d.ward)}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span class="atlas-mono text-[10px]">${esc(elevLabel)}</span>
                        <span aria-hidden="true">&middot;</span>
                        <span class="atlas-mono text-[10px] font-semibold" style="color:${esc(watchCol)}">Watch: ${esc(d.watch)}</span>
                    </div>
                ` : ""}

                <div class="loc-action-strip">
                    ${d ? `
                        <button type="button" class="atlas-btn-accent px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToDistrict(${jsAttrArg(d.id)})">
                            District &rarr;
                        </button>
                        <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToMap(${jsAttrArg(d.id)})">
                            Show on Map
                        </button>
                    ` : ""}
                    ${primaryWebFaction ? `
                        <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToWeb(${jsAttrArg(primaryWebFaction.id)})">
                            Power Web
                        </button>
                    ` : ""}
                    ${d ? `
                        <button type="button" class="${inDistrictFolio ? "atlas-btn-solid" : "atlas-btn"} px-2.5 py-1 text-[11px]" onclick="toggleFolioFromLocationModal(${jsAttrArg(d.id)})">
                            ${inDistrictFolio ? "In District Folio" : "+ District Folio"}
                        </button>
                    ` : ""}
                    <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="copyLocationShareLink(${jsAttrArg(proj.key)}, this)">
                        Copy Link
                    </button>
                </div>
            </header>

            <div class="loc-modal-body">
                <div class="loc-major-grid">
                    <div class="loc-major-main">
                        <section class="loc-section">
                            <h3 class="atlas-eyebrow ink-accent">Canonical Significance &amp; Overview</h3>
                            <p class="text-[12.5px] ink-primary leading-relaxed">${esc(proj.summary)}</p>
                            ${proj.architecture ? `
                                <div class="loc-arch-note">
                                    <div class="atlas-eyebrow ink-accent mb-1">Architecture &amp; Physical Plan</div>
                                    ${esc(proj.architecture)}
                                </div>
                            ` : ""}
                        </section>

                        ${proj.wings.length ? `
                            <section class="loc-section">
                                <div class="loc-section-head">
                                    <h3 class="atlas-eyebrow ink-accent">Wings, Halls &amp; Sub-Locations</h3>
                                    <span class="atlas-mono text-[10px] ink-muted">${proj.wings.length} ${proj.wings.length === 1 ? "Architectural Plate" : "Architectural Plates"}</span>
                                </div>
                                <div class="loc-wings-list">
                                    ${proj.wings.map(w => `
                                        <div class="loc-wing-card">
                                            <div class="loc-wing-head">
                                                <div class="flex items-center gap-2 flex-wrap">
                                                    <span class="loc-wing-name">${esc(w.name)}</span>
                                                    ${w.role ? `<span class="atlas-badge tone-accent text-[9px] uppercase">${esc(w.role)}</span>` : ""}
                                                </div>
                                                ${w.scotPage ? `<span class="loc-scot-pill">${esc(w.scotPage)}</span>` : ""}
                                            </div>
                                            <p class="loc-wing-detail">${esc(w.detail)}</p>
                                        </div>
                                    `).join("")}
                                </div>
                            </section>
                        ` : ""}

                        ${(proj.accessNote || proj.ledgerRows.length) ? `
                            <section class="loc-section">
                                <h3 class="atlas-eyebrow ink-accent">Services, Access &amp; Tariffs</h3>
                                ${proj.accessNote ? `
                                    <div class="loc-access-note">
                                        <strong>Access Policy:</strong> ${esc(proj.accessNote)}
                                    </div>
                                ` : ""}
                                ${proj.ledgerRows.length ? `
                                    <div class="loc-price-ledger" role="list">
                                        ${proj.ledgerRows.map(([label, val]) => `
                                            <div class="loc-price-row" role="listitem">
                                                <span class="loc-price-label">${esc(label)}</span>
                                                <span class="loc-price-value">${esc(val)}</span>
                                            </div>
                                        `).join("")}
                                    </div>
                                ` : ""}
                            </section>
                        ` : ""}

                        ${proj.hooks.length ? `
                            <section class="loc-section">
                                <h3 class="atlas-eyebrow ink-info">Hooks &amp; Street Talk</h3>
                                <div class="space-y-1.5">
                                    ${proj.hooks.map(h => `
                                        <div class="loc-hook-item">${esc(h)}</div>
                                    `).join("")}
                                </div>
                            </section>
                        ` : ""}
                    </div>

                    <aside class="loc-major-rail" aria-label="Institutional facts and affiliates">
                        ${d ? `
                            <section class="loc-section">
                                <h3 class="atlas-eyebrow ink-accent">Architectural Quick Facts</h3>
                                <div class="loc-facts-grid">
                                    <div class="loc-fact-cell">
                                        <div class="atlas-eyebrow">Quarter</div>
                                        <div class="loc-fact-val">${esc(d.region)}</div>
                                    </div>
                                    <div class="loc-fact-cell">
                                        <div class="atlas-eyebrow">Social Standing</div>
                                        <div class="loc-fact-val" style="color:${esc(socialCol)}">${esc(d.social)}</div>
                                    </div>
                                    <div class="loc-fact-cell">
                                        <div class="atlas-eyebrow">Watch &amp; Security</div>
                                        <div class="loc-fact-val" style="color:${esc(watchCol)}">${esc(d.watch)}</div>
                                    </div>
                                    <div class="loc-fact-cell">
                                        <div class="atlas-eyebrow">Elevation Tier</div>
                                        <div class="loc-fact-val">${esc(elevLabel)}</div>
                                    </div>
                                </div>
                            </section>
                        ` : ""}

                        ${proj.visibleNpcs.length ? `
                            <section class="loc-section">
                                <h3 class="atlas-eyebrow ink-accent">Leadership &amp; Notable Figures</h3>
                                <div class="space-y-1.5">
                                    ${proj.visibleNpcs.map(n => `
                                        <button type="button" class="loc-npc-mini" onclick="jumpFromLocationModalToNpc(${jsAttrArg(n.id)})">
                                            <div class="min-w-0">
                                                <div class="text-xs font-semibold ink-primary truncate">${esc(n.name)}</div>
                                                <div class="text-[10.5px] ink-muted truncate">${esc(n.title)}</div>
                                            </div>
                                            <span class="text-[10.5px] ink-accent font-semibold shrink-0">Inspect &rarr;</span>
                                        </button>
                                    `).join("")}
                                </div>
                            </section>
                        ` : ""}

                        ${proj.visibleFactions.length ? `
                            <section class="loc-section">
                                <h3 class="atlas-eyebrow ink-accent">Controlling Factions &amp; Stakes</h3>
                                <div class="flex flex-wrap gap-1.5">
                                    ${proj.visibleFactions.map(f => {
                                        const isHq = d && f.hqDistrictId === d.id;
                                        return `
                                            <button type="button" class="atlas-chip px-2.5 py-1 text-[10.5px] inline-flex items-center gap-1.5"
                                                    onclick="jumpFromLocationModalToFaction(${jsAttrArg(f.id)})">
                                                <span class="w-2 h-2 rounded-full shrink-0" style="background:${esc(f.color)}"></span>
                                                <span>${esc(f.name)}</span>
                                                ${isHq ? `<span class="atlas-mono text-[9px] font-bold px-1 rounded bg-[var(--accent-soft)] ink-accent">HQ</span>` : ""}
                                            </button>
                                        `;
                                    }).join("")}
                                </div>
                            </section>
                        ` : ""}

                        ${dmCalloutHtml}
                    </aside>
                </div>
            </div>

            <footer class="loc-modal-footer">
                <div class="loc-scot-ledger" data-scot-ref="${esc(scotAttr)}" title="${esc((proj.scotRef && proj.scotRef.label) || '')}">
                    <span class="inline-flex shrink-0" style="width:14px;height:14px;">${LOC_GLYPHS.scotBook}</span>
                    <span>
                        <span class="loc-scot-ledger-book">Sharn: City of Towers</span>
                        &middot; ${esc(scotLedger)}${scotSection ? ` (${esc(scotSection)})` : ""}
                    </span>
                </div>
                <div class="flex items-center gap-2">
                    <span class="atlas-mono text-[9.5px] ink-muted hidden sm:inline">Eberron Campaign Setting (2004)</span>
                    <button type="button" class="atlas-btn-solid px-3 py-1 text-[11px]" onclick="closeLocationModal()">Close</button>
                </div>
            </footer>
        `;
    }

    function renderPickerModalInnerHtml(districtId, rawLabel, targetKeys) {
        const rawDistrict = DISTRICT_BY_ID[districtId];
        const d = rawDistrict ? getPublicDistrictMeta(rawDistrict) : null;
        const regMeta = d ? REGION_META[d.region] : { color: "#9a671f" };
        const visiblePinLabel = typeof getVisibleMapIconLabel === "function"
            ? getVisibleMapIconLabel(rawLabel)
            : rawLabel;

        const items = targetKeys
            .map(k => getProjectedLocation(k))
            .filter(Boolean);

        // Sort Major Institutions first while keeping relative canon order
        const sorted = [
            ...items.filter(p => p.tier === "major"),
            ...items.filter(p => p.tier !== "major")
        ];

        return `
            <div class="loc-modal-topbar" aria-hidden="true"></div>
            <div class="loc-sheet-handle" aria-hidden="true"></div>

            <header class="loc-modal-header">
                <div class="flex items-start justify-between gap-3">
                    <div class="flex items-start gap-2.5 min-w-0">
                        <span class="loc-medallion loc-medallion-lg mt-0.5" aria-hidden="true">${LOC_GLYPHS.mapPin}</span>
                        <div class="min-w-0">
                            <div class="atlas-eyebrow ink-accent">${sorted.length} Locations at This Pin</div>
                            <h2 id="locModalTitle" class="atlas-title font-bold text-[19px] ink-primary leading-snug mt-0.5">
                                ${esc(visiblePinLabel)}
                            </h2>
                            <p id="locModalSubtitle" class="text-[11px] ink-muted mt-0.5">
                                ${d ? `${esc(d.name)} &middot; ${esc(d.ward)} &middot; ` : ""}Choose a site to inspect
                            </p>
                        </div>
                    </div>
                    <button type="button" class="loc-modal-close" onclick="closeLocationModal()" aria-label="Close venue picker">
                        ${LOC_GLYPHS.closeX}
                    </button>
                </div>
            </header>

            <div class="loc-modal-body">
                <div class="loc-picker-list" role="list">
                    ${sorted.map(p => {
                        const isMajor = p.tier === "major";
                        const scotShort = (p.scotRef && p.scotRef.shortLabel) || "SCoT";
                        return `
                            <button
                                type="button"
                                role="listitem"
                                class="loc-picker-option${isMajor ? " is-major" : ""}"
                                data-loc-cat="${esc(p.catKey)}"
                                data-loc-key="${esc(p.key)}"
                                ${isMajor ? `style="--loc-quarter-color:${esc(regMeta.color)}"` : ""}
                                onclick="openLocationModal(${jsAttrArg(p.key)}, { fromPicker: true })"
                            >
                                <div class="flex items-start gap-2.5 min-w-0">
                                    <span class="loc-medallion mt-0.5" aria-hidden="true">${getGlyphSvg(p.catKey)}</span>
                                    <div class="min-w-0">
                                        <div class="flex items-center gap-1.5 flex-wrap">
                                            <span class="${isMajor ? "atlas-title font-bold text-[14px]" : "font-semibold text-[12.5px]"} ink-primary">${esc(p.name)}</span>
                                            <span class="loc-tier-pill ${isMajor ? "loc-tier-pill-major" : "loc-tier-pill-minor"}">${isMajor ? "Major" : "Minor"}</span>
                                        </div>
                                        <div class="text-[11px] ink-secondary truncate mt-0.5">${esc(p.subtitle)}</div>
                                        <div class="mt-1">
                                            <span class="loc-scot-pill">${LOC_GLYPHS.scotBook}<span>${esc(scotShort)}</span></span>
                                        </div>
                                    </div>
                                </div>
                                <span class="loc-chevron" aria-hidden="true">${LOC_GLYPHS.chevronRight}</span>
                            </button>
                        `;
                    }).join("")}
                </div>
            </div>

            <footer class="loc-modal-footer">
                ${d ? `
                    <button type="button" class="atlas-btn px-2.5 py-1 text-[11px]" onclick="jumpFromLocationModalToDistrict(${jsAttrArg(d.id)})">
                        Open ${esc(d.name)} District &rarr;
                    </button>
                ` : `<span></span>`}
                <button type="button" class="atlas-btn-solid px-2.5 py-1 text-[11px]" onclick="closeLocationModal()">Close</button>
            </footer>
        `;
    }

    /* ----------------------------------------------------------------------
       5. MODAL LIFECYCLE, ACCESSIBILITY, FOCUS TRAP & DEEP-LINKING
       ---------------------------------------------------------------------- */
    function getModalDom() {
        const backdrop = document.getElementById("locationModal");
        let dialog = document.getElementById("locationDialog");
        if (backdrop && !dialog) {
            dialog = document.createElement("div");
            dialog.id = "locationDialog";
            dialog.className = "loc-modal-dialog loc-modal-minor";
            dialog.setAttribute("role", "dialog");
            dialog.setAttribute("aria-modal", "true");
            dialog.setAttribute("aria-labelledby", "locModalTitle");
            dialog.setAttribute("aria-describedby", "locModalSubtitle");
            dialog.setAttribute("tabindex", "-1");
            backdrop.appendChild(dialog);
        }
        return { backdrop, dialog };
    }

    function captureTriggerFocus() {
        if (typeof document === "undefined") return;
        const backdrop = document.getElementById("locationModal");
        const active = document.activeElement;
        if (!modalRuntime.isOpen && active && active !== document.body && (!backdrop || !backdrop.contains(active))) {
            modalRuntime.lastTriggerEl = active;
        }
    }

    function mountModalFrame(variant, catKey, quarterColor, html, focusSelector) {
        const { backdrop, dialog } = getModalDom();
        if (!backdrop || !dialog) return false;

        if (typeof hideTooltip === "function") hideTooltip();
        if (typeof hideSearchQuickJump === "function") hideSearchQuickJump();

        dialog.className = `loc-modal-dialog loc-modal-${variant}`;
        dialog.setAttribute("data-variant", variant);
        dialog.setAttribute("data-loc-cat", catKey || "landmark");
        if (quarterColor) {
            dialog.style.setProperty("--loc-quarter-color", quarterColor);
        } else {
            dialog.style.removeProperty("--loc-quarter-color");
        }
        dialog.innerHTML = html;

        backdrop.classList.remove("hidden");
        if (document.documentElement) {
            document.documentElement.classList.add("loc-modal-open");
        }

        modalRuntime.isOpen = true;
        modalRuntime.variant = variant;

        const bodyEl = dialog.querySelector(".loc-modal-body");
        if (bodyEl) bodyEl.scrollTop = 0;

        const targetFocus = (focusSelector && dialog.querySelector(focusSelector))
            || dialog.querySelector(".loc-modal-close")
            || dialog;
        if (targetFocus && typeof targetFocus.focus === "function") {
            try {
                targetFocus.focus({ preventScroll: true });
            } catch (_) {
                targetFocus.focus();
            }
        }
        return true;
    }

    function parseSynthesizedKey(str) {
        if (typeof str !== "string") return null;
        const m = str.match(/^(tower|building)::([a-z0-9-]+)::([\s\S]+)$/);
        if (!m) return null;
        return { kind: m[1], districtId: m[2], name: m[3] };
    }

    function openLocationModal(keyOrPayload, opts = {}) {
        const CANON = getCanon();
        if (!keyOrPayload || !CANON) return false;

        // Support synthesized deep-link keys ("tower::<districtId>::<name>" / "building::<districtId>::<name>")
        if (typeof keyOrPayload === "string") {
            const synth = parseSynthesizedKey(keyOrPayload);
            if (synth) {
                return openSynthesizedLocationModal(synth.kind, synth.districtId, synth.name, opts);
            }
        }

        const proj = getProjectedLocation(keyOrPayload);
        if (!proj) return false;

        captureTriggerFocus();

        const fromPicker = Boolean(opts && opts.fromPicker);
        if (!fromPicker && !(opts && opts.preservePicker)) {
            modalRuntime.lastPicker = null;
        }
        modalRuntime.fromPicker = fromPicker;
        modalRuntime.activeKey = proj.key;
        modalRuntime.synthesized = null;
        state.activeLocationKey = proj.key;

        if (opts && opts.selectDistrict && proj.districtId && DISTRICT_BY_ID[proj.districtId]) {
            selectDistrict(proj.districtId, Boolean(opts.jumpStratum));
        }

        const regMeta = proj.district ? REGION_META[proj.district.region] : null;
        const quarterColor = regMeta ? regMeta.color : "#9a671f";

        if (proj.tier === "major") {
            return mountModalFrame("major", proj.catKey, quarterColor, renderMajorModalInnerHtml(proj), ".loc-modal-close");
        }
        return mountModalFrame("minor", proj.catKey, null, renderMinorModalInnerHtml(proj), ".loc-modal-close");
    }

    function openLocationByVenue(districtId, venueName, opts = {}) {
        const CANON = getCanon();
        if (!CANON || !districtId || !venueName) return false;
        const rec = CANON.resolveVenue(districtId, venueName);
        if (!rec) return false;
        return openLocationModal(rec.key || rec.slug, opts);
    }

    function openSynthesizedLocationModal(kind, districtId, name, opts = {}) {
        const normKind = kind === "tower" ? "tower" : "building";
        const proj = buildSynthesizedProjection(normKind, districtId, name);
        if (!proj) return false;

        captureTriggerFocus();

        modalRuntime.fromPicker = false;
        modalRuntime.lastPicker = null;
        modalRuntime.activeKey = proj.key;
        modalRuntime.synthesized = { kind: normKind, districtId, name };
        state.activeLocationKey = proj.key;

        if (opts && opts.selectDistrict && DISTRICT_BY_ID[districtId]) {
            selectDistrict(districtId, Boolean(opts.jumpStratum));
        }

        return mountModalFrame("minor", proj.catKey, null, renderMinorModalInnerHtml(proj), ".loc-modal-close");
    }

    function openTowerOrBuildingModal(kind, districtId, name, opts = {}) {
        const CANON = getCanon();
        if (!districtId || !name) return false;
        const cleanItem = String(name).trim();
        if (!state.dmMode) {
            if (typeof DM_ONLY_NAMED_TOWERS !== "undefined" && DM_ONLY_NAMED_TOWERS.has(cleanItem)) return false;
            if (typeof SCOT_HIDDEN_BUILDINGS !== "undefined" && SCOT_HIDDEN_BUILDINGS.has(cleanItem)) return false;
            if (isRawVenueNameHidden(cleanItem)) return false;
        }
        const scot = SCOT_DETAILS[districtId] || null;
        const allowedList = kind === "tower" ? getVisibleNamedTowers(scot) : getVisibleBuildings(scot);
        if (!Array.isArray(allowedList) || !allowedList.includes(cleanItem)) {
            return false;
        }
        if (CANON && typeof CANON.resolveTowerOrBuilding === "function") {
            const bound = CANON.resolveTowerOrBuilding(kind, districtId, cleanItem, state.dmMode);
            if (bound && isCanonRecordVisible(bound)) {
                return openLocationModal(bound.key || bound.slug, opts);
            }
        }
        return openSynthesizedLocationModal(kind, districtId, cleanItem, opts);
    }

    function openLocationByMapPin(districtId, rawLabel) {
        const CANON = getCanon();
        if (!districtId) return false;

        // Always sync background district context cleanly without forcing mobile drawer over the modal
        if (DISTRICT_BY_ID[districtId] && state.selectedId !== districtId) {
            state.selectedId = districtId;
            state.selectedRegion = DISTRICT_BY_ID[districtId].region;
            state.rumorOffset = 0;
            renderMetroMap();
            renderPlateauMap();
            renderElevationView();
            renderDistrictDetail();
            renderRegionLore();
            renderDirectory();
        }

        if (!CANON || typeof CANON.resolvePinTargets !== "function") {
            selectDistrict(districtId, false);
            return false;
        }

        const visibleKeys = CANON.resolvePinTargets(districtId, rawLabel, state.dmMode)
            .filter(k => Boolean(getProjectedLocation(k)));

        if (visibleKeys.length === 0) {
            selectDistrict(districtId, false);
            return false;
        }

        if (visibleKeys.length === 1) {
            modalRuntime.lastPicker = null;
            return openLocationModal(visibleKeys[0], { fromPicker: false });
        }

        captureTriggerFocus();
        modalRuntime.lastPicker = { districtId, rawLabel, keys: visibleKeys };
        modalRuntime.fromPicker = false;
        modalRuntime.activeKey = null;
        modalRuntime.synthesized = null;
        state.activeLocationKey = null;

        const firstProj = getProjectedLocation(visibleKeys[0]);
        const pinCatKey = firstProj ? firstProj.catKey : "landmark";

        return mountModalFrame(
            "picker",
            pinCatKey,
            null,
            renderPickerModalInnerHtml(districtId, rawLabel, visibleKeys),
            ".loc-picker-option"
        );
    }

    function reopenLastLocationPicker() {
        if (!modalRuntime.lastPicker) return false;
        const { districtId, rawLabel } = modalRuntime.lastPicker;
        return openLocationByMapPin(districtId, rawLabel);
    }

    function closeLocationModal(opts = {}) {
        const backdrop = document.getElementById("locationModal");
        const dialog = document.getElementById("locationDialog");
        if (backdrop) backdrop.classList.add("hidden");
        if (dialog) dialog.innerHTML = "";
        if (document.documentElement) {
            document.documentElement.classList.remove("loc-modal-open");
        }

        const triggerToRestore = modalRuntime.lastTriggerEl;
        modalRuntime.isOpen = false;
        modalRuntime.variant = null;
        modalRuntime.activeKey = null;
        modalRuntime.synthesized = null;
        modalRuntime.fromPicker = false;
        modalRuntime.lastTriggerEl = null;
        state.activeLocationKey = null;

        // Clean ?loc= / ?location= from address bar if History API is available
        try {
            if (typeof window !== "undefined" && window.history && window.history.replaceState && /^https?:/.test(window.location.protocol || "")) {
                const url = new URL(window.location.href);
                if (url.searchParams.has("loc") || url.searchParams.has("location")) {
                    url.searchParams.delete("loc");
                    url.searchParams.delete("location");
                    window.history.replaceState(null, "", url.pathname + (url.search ? url.search : "") + (url.hash || ""));
                }
            }
        } catch (_) {}

        if (!opts.skipFocusRestore && triggerToRestore && triggerToRestore.isConnected && typeof triggerToRestore.focus === "function") {
            try {
                triggerToRestore.focus({ preventScroll: true });
            } catch (_) {
                triggerToRestore.focus();
            }
        }
    }

    function renderCurrentLocationModal() {
        if (!modalRuntime.isOpen) return;
        if (modalRuntime.variant === "picker" && modalRuntime.lastPicker) {
            openLocationByMapPin(modalRuntime.lastPicker.districtId, modalRuntime.lastPicker.rawLabel);
            return;
        }
        if (modalRuntime.synthesized) {
            const { kind, districtId, name } = modalRuntime.synthesized;
            if (!openSynthesizedLocationModal(kind, districtId, name)) {
                closeLocationModal();
            }
            return;
        }
        if (modalRuntime.activeKey) {
            const ok = openLocationModal(modalRuntime.activeKey, {
                fromPicker: modalRuntime.fromPicker,
                preservePicker: true
            });
            if (!ok) closeLocationModal();
        }
    }

    function refreshLocationModalForDmMode() {
        if (!modalRuntime.isOpen) return;
        renderCurrentLocationModal();
    }

    function toggleFolioFromLocationModal(districtId) {
        if (!districtId || typeof toggleFolioItem !== "function") return;
        toggleFolioItem("districts", districtId);
        renderCurrentLocationModal();
    }

    /* ----------------------------------------------------------------------
       6. CROSS-MODAL NAVIGATION & PLAYER-SAFE SHAREABLE LINKS
       ---------------------------------------------------------------------- */
    function jumpFromLocationModalToDistrict(districtId) {
        closeLocationModal({ skipFocusRestore: true });
        if (districtId && DISTRICT_BY_ID[districtId]) {
            selectDistrict(districtId, true);
        }
    }

    function jumpFromLocationModalToMap(districtId) {
        closeLocationModal({ skipFocusRestore: true });
        if (!districtId || !DISTRICT_BY_ID[districtId]) return;
        selectDistrict(districtId, true);
        focusOnPlateau(districtId);
        if (typeof window !== "undefined" && window.innerWidth < 1024 && state.drawerOpen) {
            toggleDrawer(false);
        }
    }

    function jumpFromLocationModalToFaction(factionId) {
        closeLocationModal({ skipFocusRestore: true });
        if (factionId && FACTION_BY_ID[factionId] && isFactionVisible(factionId)) {
            openFactionDossier(factionId, true);
        }
    }

    function jumpFromLocationModalToWeb(factionOrLocKey) {
        closeLocationModal({ skipFocusRestore: true });
        let fid = null;
        if (factionOrLocKey && FACTION_BY_ID[factionOrLocKey] && isFactionVisible(factionOrLocKey)) {
            fid = factionOrLocKey;
        } else {
            const proj = getProjectedLocation(factionOrLocKey);
            if (proj && proj.visibleFactions.length) {
                fid = proj.visibleFactions[0].id;
            }
        }
        if (!fid) return;
        const preferBoard = (!DRAGONMARKED_HOUSE_IDS.has(fid) || SHARN_CITY_HOUSE_IDS.has(fid)) ? "city" : "houses";
        openPowerWebForFaction(fid, preferBoard);
    }

    function jumpFromLocationModalToNpc(npcId) {
        closeLocationModal({ skipFocusRestore: true });
        if (!npcId || !NPC_BY_ID[npcId] || !isNpcVisible(npcId)) return;
        jumpSearchItem("npc", npcId);
    }

    function getShareableLocationUrl(locKey) {
        const locObj = typeof window !== "undefined" && window.location ? window.location : null;
        const base = locObj && /^https?:/.test(locObj.protocol || "")
            ? `${locObj.origin}${locObj.pathname}`
            : "atlas_of_sharn_city_of_towers.html";

        const params = new URLSearchParams();
        const synth = parseSynthesizedKey(locKey);
        const proj = synth ? buildSynthesizedProjection(synth.kind, synth.districtId, synth.name) : getProjectedLocation(locKey);
        const did = (proj && proj.districtId) || state.selectedId;
        if (did) params.set("district", did);
        if (locKey) params.set("loc", locKey);
        if (state.theme === "dark") params.set("theme", "dark");
        // Strictly enforce Player-Safe URL invariant: NEVER include dm parameter
        params.delete("dm");

        const qs = params.toString();
        return qs ? `${base}?${qs}` : base;
    }

    function copyLocationShareLink(locKey, btnEl) {
        const url = getShareableLocationUrl(locKey);
        const showStatus = (label) => {
            if (btnEl) {
                const orig = btnEl.dataset.origLabel || btnEl.textContent;
                btnEl.dataset.origLabel = orig;
                btnEl.textContent = label;
                setTimeout(() => { btnEl.textContent = orig; }, 1600);
            }
        };
        const handleFallback = () => {
            if (btnEl) btnEl.title = url;
            showStatus("Copy Failed");
            if (typeof window !== "undefined" && typeof window.prompt === "function") {
                window.prompt("Copy shareable location link:", url);
            }
        };
        try {
            if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(url).then(() => showStatus("Copied Link")).catch(handleFallback);
                return;
            }
        } catch (_) {}
        handleFallback();
    }

    /**
     * Resolve and open a startup `?loc=` or `?location=` deep-link parameter
     * while strictly honoring Player-Safe visibility rules.
     */
    function handleInitialLocationDeepLink(params) {
        if (!params) return false;
        const rawParam = params.get("loc") || params.get("location");
        if (!rawParam) return false;

        const synth = parseSynthesizedKey(rawParam);
        if (synth) {
            const proj = buildSynthesizedProjection(synth.kind, synth.districtId, synth.name);
            if (!proj) return false;
            if (proj.districtId && DISTRICT_BY_ID[proj.districtId]) {
                selectDistrict(proj.districtId, true);
            }
            return openSynthesizedLocationModal(synth.kind, synth.districtId, synth.name);
        }

        const proj = getProjectedLocation(rawParam);
        if (!proj) return false;
        if (proj.districtId && DISTRICT_BY_ID[proj.districtId]) {
            selectDistrict(proj.districtId, true);
        }
        return openLocationModal(proj.key);
    }

    /* ----------------------------------------------------------------------
       7. KEYBOARD FOCUS TRAP, ESCAPE PRIORITY & BACKDROP LISTENERS
       ---------------------------------------------------------------------- */
    function getFocusableInside(container) {
        if (!container) return [];
        const nodes = container.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        return Array.from(nodes).filter(el => el.offsetParent !== null || el === document.activeElement);
    }

    function initLocationModalListeners() {
        if (typeof window === "undefined" || !window.addEventListener) return;

        // Capture-phase keydown so Escape closes #locationModal first without simultaneously closing #folioModal or clearing search
        window.addEventListener("keydown", (e) => {
            if (!modalRuntime.isOpen) return;
            const backdrop = document.getElementById("locationModal");
            const dialog = document.getElementById("locationDialog");
            if (!backdrop || backdrop.classList.contains("hidden") || !dialog) {
                modalRuntime.isOpen = false;
                return;
            }

            if (e.key === "Escape") {
                e.preventDefault();
                e.stopImmediatePropagation();
                closeLocationModal();
                return;
            }

            if (e.key === "Tab") {
                const focusables = getFocusableInside(dialog);
                if (!focusables.length) {
                    e.preventDefault();
                    dialog.focus();
                    return;
                }
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                const active = document.activeElement;
                if (e.shiftKey) {
                    if (active === first || !dialog.contains(active)) {
                        e.preventDefault();
                        last.focus();
                    }
                } else {
                    if (active === last || !dialog.contains(active)) {
                        e.preventDefault();
                        first.focus();
                    }
                }
                return;
            }

            if (modalRuntime.variant === "picker" && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
                const options = Array.from(dialog.querySelectorAll(".loc-picker-option"));
                if (!options.length) return;
                e.preventDefault();
                const curIdx = options.indexOf(document.activeElement);
                const nextIdx = e.key === "ArrowDown"
                    ? (curIdx < 0 ? 0 : (curIdx + 1) % options.length)
                    : (curIdx <= 0 ? options.length - 1 : curIdx - 1);
                options[nextIdx].focus();
            }
        }, true);

        const backdrop = document.getElementById("locationModal");
        if (backdrop) {
            backdrop.addEventListener("click", (e) => {
                if (e.target === backdrop) {
                    closeLocationModal();
                }
            });
        }
    }

    if (typeof document !== "undefined") {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", initLocationModalListeners, { once: true });
        } else {
            initLocationModalListeners();
        }
    }

    /* Expose public API on window */
    root.LOC_GLYPHS = LOC_GLYPHS;
    root.getProjectedLocation = getProjectedLocation;
    root.getDistrictCanonicalLocations = getDistrictCanonicalLocations;
    root.renderLocationItemCard = renderLocationItemCard;
    root.renderTowerPill = renderTowerPill;
    root.renderBuildingChip = renderBuildingChip;
    root.renderVisitorNeedCard = renderVisitorNeedCard;
    root.renderSearchLocationRow = renderSearchLocationRow;

    root.openLocationModal = openLocationModal;
    root.openLocationByVenue = openLocationByVenue;
    root.openLocationByMapPin = openLocationByMapPin;
    root.openSynthesizedLocationModal = openSynthesizedLocationModal;
    root.openTowerOrBuildingModal = openTowerOrBuildingModal;
    root.reopenLastLocationPicker = reopenLastLocationPicker;
    root.renderCurrentLocationModal = renderCurrentLocationModal;
    root.refreshLocationModalForDmMode = refreshLocationModalForDmMode;
    root.toggleFolioFromLocationModal = toggleFolioFromLocationModal;
    root.closeLocationModal = closeLocationModal;

    root.jumpFromLocationModalToDistrict = jumpFromLocationModalToDistrict;
    root.jumpFromLocationModalToMap = jumpFromLocationModalToMap;
    root.jumpFromLocationModalToFaction = jumpFromLocationModalToFaction;
    root.jumpFromLocationModalToWeb = jumpFromLocationModalToWeb;
    root.jumpFromLocationModalToNpc = jumpFromLocationModalToNpc;

    root.getShareableLocationUrl = getShareableLocationUrl;
    root.copyLocationShareLink = copyLocationShareLink;
    root.handleInitialLocationDeepLink = handleInitialLocationDeepLink;
})(typeof window !== "undefined" ? window : globalThis);
