import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SERVE_DIR = REPO_ROOT;
const OUT_DIR = process.env.AUDIT_OUT_DIR || path.join(REPO_ROOT, '.audit-out');
const BRAIN_DIR = process.env.AUDIT_BRAIN_DIR || '/home/djiv/.gemini/antigravity-cli/brain/9e00dc49-aae7-4c0f-a302-94a1159a6a0e';
const PORT = Number(process.env.AUDIT_PORT || (18800 + Math.floor(Math.random() * 900)));
const DBG_PORT = Number(process.env.AUDIT_DBG_PORT || (19300 + Math.floor(Math.random() * 900)));
const PROF_DIR = path.join(os.tmpdir(), `sharn-chrome-prof-${process.pid}-${Date.now()}`);
const CHROME_BIN = process.env.CHROME_BIN || [
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser'
].find(p => fs.existsSync(p));

const sleep = ms => new Promise(r => setTimeout(r, ms));

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.events = [];
  }
  async connect() {
    await new Promise((res, rej) => {
      this.ws.addEventListener('open', res, { once: true });
      this.ws.addEventListener('error', rej, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { res, rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(JSON.stringify(msg.error)));
        else res(msg.result);
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const r = await this.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) {
      throw new Error('JS Eval Exception: ' + JSON.stringify(r.exceptionDetails));
    }
    return r.result ? r.result.value : undefined;
  }
  async screenshot(filename, copyToBrain = false) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    const buf = Buffer.from(data, 'base64');
    fs.writeFileSync(path.join(OUT_DIR, filename), buf);
    if (copyToBrain && BRAIN_DIR) {
      fs.mkdirSync(BRAIN_DIR, { recursive: true });
      fs.writeFileSync(path.join(BRAIN_DIR, filename), buf);
    }
  }
  close() {
    try { this.ws.close(); } catch (_) {}
  }
}

async function waitForPageWs() {
  for (let i = 0; i < 40; i++) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${DBG_PORT}/json/list`)).json();
      const page = targets.find(t => t.type === 'page' && t.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch (_) {}
    await sleep(150);
  }
  throw new Error('Timed out waiting for Chrome CDP endpoint');
}

async function main() {
  const indexPath = path.join(SERVE_DIR, 'index.html');
  const html = fs.readFileSync(indexPath, 'utf8');
  const scripts = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)]
    .map(m => m[1])
    .filter(s => s.trim().length > 0);
  for (const s of scripts) {
    new Function(s);
  }
  const modularJsFiles = [
    path.join(SERVE_DIR, 'data', 'locations-canon.js'),
    path.join(SERVE_DIR, 'js', 'location-modals.js')
  ];
  for (const filePath of modularJsFiles) {
    const src = fs.readFileSync(filePath, 'utf8');
    new Function(src);
  }
  console.log(`0. JS Syntax Check: OK (${scripts.length} inline scripts + ${modularJsFiles.length} modular JS files)`);

  if (!CHROME_BIN) {
    throw new Error('Chrome/Chromium executable not found; set CHROME_BIN to run headless browser audit');
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });

  const srv = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], {
    cwd: SERVE_DIR,
    stdio: 'ignore'
  });
  const chrome = spawn(CHROME_BIN, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    `--remote-debugging-port=${DBG_PORT}`,
    '--window-size=1440,900',
    `--user-data-dir=${PROF_DIR}`,
    'about:blank'
  ], { stdio: 'ignore' });

  const cleanup = () => {
    try { chrome.kill('SIGKILL'); } catch (_) {}
    try { srv.kill('SIGKILL'); } catch (_) {}
    try { fs.rmSync(PROF_DIR, { recursive: true, force: true }); } catch (_) {}
  };
  process.on('exit', cleanup);

  try {
    const wsUrl = await waitForPageWs();
    const cdp = new CDP(wsUrl);
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    const nav = async (url) => {
      cdp.events.length = 0;
      await cdp.send('Page.navigate', { url });
      for (let i = 0; i < 50; i++) {
        const ready = await cdp.eval(`document.readyState === 'complete' && typeof state !== 'undefined' && document.getElementById('layerDistricts')?.children.length > 0`).catch(() => false);
        if (ready) break;
        await sleep(120);
      }
      await sleep(250);
    };

    const assertNoErrors = (label) => {
      const errs = cdp.events.filter(e =>
        e.method === 'Runtime.exceptionThrown' ||
        (e.method === 'Runtime.consoleAPICalled' && e.params && e.params.type === 'error')
      );
      if (errs.length) {
        throw new Error(`${label} console/page errors: ` + JSON.stringify(errs));
      }
    };

    // 1. Default Player View (1440x900)
    await nav(`http://127.0.0.1:${PORT}/index.html`);
    assertNoErrors('PlayerDefault');

    const pCheck = await cdp.eval(`(() => {
      const viewMapVis = !document.getElementById('viewMap').classList.contains('hidden');
      const viewMetroHid = document.getElementById('viewMetro').classList.contains('hidden');
      const btnMapAct = document.getElementById('btnViewMap').classList.contains('is-active');
      const dmClass = document.documentElement.classList.contains('dm-mode');
      const badgeHid = document.getElementById('dmModeBadge').classList.contains('hidden');
      const share = getShareableAtlasUrl();
      const queries = ['Aurum', 'Tirashana', 'Zotharr', 'Creation Forge'].map(q => {
        handleSearch(q);
        return {
          q,
          badge: document.getElementById('headerCountBadge').textContent,
          pop: document.getElementById('searchResultsPop').innerText.trim()
        };
      });
      clearSearch();
      let govOk = false;
      const folios = ['grand-tour', 'governance-law', 'visitors-life', 'embassies-shadows', 'history-goods-depths'].map(k => {
        openGazetteerVolume(k);
        const txt = document.getElementById('folioContent').innerText;
        if (k === 'governance-law') {
          govOk = txt.includes('Lt. Kestran Dal') && !txt.includes('Guardian Six');
        }
        return { k, len: txt.length };
      });
      closeFolioModal();

      // House Tarkanan spotlight must show scrubbed 4 districts + Callestan HQ
      setFactionSpotlight('house-tarkanan', true);
      const spotText = document.getElementById('factionSpotlightBanner').innerText;
      const tarkananSpotOk = spotText.includes('4 districts') && spotText.includes('Callestan') && !spotText.includes('7 districts') && !spotText.includes('Dragon Towers');
      clearFactionSpotlight();
      setStratum('upper');
      selectDistrict('university-district', false);

      // DOM XSS safety check in Directory empty state
      handleSearch('<img src=x onerror="window.__xss=1">');
      switchDrawerTab('directory');
      const xssOk = typeof window.__xss === 'undefined' && document.querySelectorAll('#panelDirectory img').length === 0;
      clearSearch();
      switchDrawerTab('detail');

      // Folio badge DM lock cleanup
      applyDmMode(true, false);
      state.folio = { regions: [], districts: [], factions: ['lords-of-dust'], npcs: [] };
      updateFolioBadge();
      const dmFolioBadge = document.getElementById('folioCountBadge').textContent;
      applyDmMode(false, false);
      const playerFolioBadge = document.getElementById('folioCountBadge').textContent;
      state.folio = { regions: [], districts: [], factions: [], npcs: [] };
      saveFolioState();

      return {
        viewMapVis, viewMetroHid, btnMapAct, dmClass, badgeHid,
        dmState: state.dmMode, view: state.view, share, queries, folios,
        govOk, tarkananSpotOk, xssOk,
        folioCleanupOk: dmFolioBadge === '1' && playerFolioBadge === '0'
      };
    })()`);
    console.log('1. Player Check:', JSON.stringify(pCheck));
    if (!pCheck.viewMapVis || !pCheck.viewMetroHid || !pCheck.btnMapAct || pCheck.dmClass || !pCheck.badgeHid || pCheck.dmState || pCheck.view !== 'map' || !pCheck.govOk || !pCheck.tarkananSpotOk || !pCheck.xssOk || !pCheck.folioCleanupOk) {
      throw new Error('Initial view/mode/regression check failed');
    }
    if (pCheck.share.includes('dm=')) throw new Error('Share URL leaked dm=');
    for (const q of pCheck.queries) {
      if (q.badge !== '0 of 97' || !q.pop.includes('No matching')) {
        throw new Error('Player search leaked match for ' + JSON.stringify(q));
      }
    }
    await cdp.screenshot('33_player_default_map.png');

    // Cutaway in Player Mode
    await cdp.eval(`switchView('elevation')`);
    await sleep(250);
    const elevCnt = await cdp.eval(`document.querySelectorAll('#elevationSvg [data-district-id]').length`);
    console.log('2. Cutaway districts count:', elevCnt);
    if (elevCnt !== 97) throw new Error('Expected 97 cutaway districts, got ' + elevCnt);
    await cdp.screenshot('34_player_cutaway_clean.png');

    // Power Web — Player City Powers Board (includes 7 Sharn-stakeholder Houses, separate from Academies & Guilds)
    await cdp.eval(`switchView('web')`);
    await sleep(250);
    const pWeb = await cdp.eval(`(() => ({
      board: state.webBoard,
      nodes: document.querySelectorAll('#webSvg .web-node').length,
      ledgerCount: document.querySelectorAll('#webLinkLedger [data-ledger-edge]').length,
      houseEdgesInCity: (_webStateCache.edges || []).filter(e => DRAGONMARKED_HOUSE_IDS.has(e.a) && DRAGONMARKED_HOUSE_IDS.has(e.b)).length,
      hasTarkanan: Boolean(_webStateCache.nodeEls['house-tarkanan']),
      hasTyrants: Boolean(_webStateCache.nodeEls['the-tyrants']),
      hasCannith: Boolean(_webStateCache.nodeEls['house-cannith']),
      hasPhiarlan: Boolean(_webStateCache.nodeEls['house-phiarlan']),
      hasShadowBtn: document.getElementById('webFilterBar').innerText.includes('Hidden Conspiracies'),
      scotRefs: (document.getElementById('webLinkLedger').innerText.match(/SCoT pp?\\./g) || []).length,
      kilkFactions: getPublicNpc(NPC_BY_ID['kilk-councilor']).factionIds,
      silaenaFactions: getPublicNpc(NPC_BY_ID['silaena-cazal']).factionIds,
      tarkananHq: getPublicFaction(FACTION_BY_ID['house-tarkanan']).hqDistrictId,
      tyrantsAllies: getPublicFaction(FACTION_BY_ID['the-tyrants']).allies,
      cannithTyrantLeak: getPublicFaction(FACTION_BY_ID['house-cannith']).allies.includes('the-tyrants'),
      subtitle: document.getElementById('webSubtitle').textContent.trim()
    }))()`);
    console.log('3. Player City Power Web:', JSON.stringify(pWeb));
    if (
      pWeb.board !== 'city' || pWeb.nodes !== 22 || pWeb.ledgerCount !== 38 ||
      pWeb.houseEdgesInCity !== 0 || !pWeb.hasTarkanan || !pWeb.hasTyrants ||
      !pWeb.hasCannith || pWeb.hasPhiarlan || pWeb.hasShadowBtn || pWeb.scotRefs > 0 ||
      JSON.stringify(pWeb.kilkFactions) !== '["city-council"]' ||
      JSON.stringify(pWeb.silaenaFactions) !== '["sharn-watch"]' ||
      pWeb.tarkananHq !== 'callestan' ||
      JSON.stringify(pWeb.tyrantsAllies) !== '["boromar-clan"]' ||
      pWeb.cannithTyrantLeak
    ) {
      throw new Error('Player City Power Web check failed: ' + JSON.stringify(pWeb));
    }
    const houseStakeCount = await cdp.eval(`(() => {
      setWebFilter('houses');
      const cnt = document.querySelectorAll('#webLinkLedger [data-ledger-edge]').length;
      setWebFilter('rivals');
      focusWebFaction('city-council');
      const badgeTexts = Array.from(document.querySelectorAll('#webSvg text')).map(t => t.textContent);
      const selBarText = document.getElementById('webSelectedBar').innerText;
      const syncOk = !badgeTexts.includes('ALLY') && !selBarText.includes('Allies:');
      focusWebFaction('city-council');
      setWebFilter('all');
      return { cnt, syncOk };
    })()`);
    if (houseStakeCount.cnt !== 14 || !houseStakeCount.syncOk) {
      throw new Error('Houses & City Stakes / Filter+Focus sync check failed: ' + JSON.stringify(houseStakeCount));
    }
    await sleep(150);
    await cdp.screenshot('35_player_web_clean.png');

    // Power Web — Player Dragonmarked Houses & Intrigue Board
    await cdp.eval(`setWebBoard('houses')`);
    await sleep(250);
    const hWeb = await cdp.eval(`(() => ({
      board: state.webBoard,
      nodes: document.querySelectorAll('#webSvg .web-node').length,
      ledgerCount: document.querySelectorAll('#webLinkLedger [data-ledger-edge]').length,
      scotRefs: (document.getElementById('webLinkLedger').innerText.match(/SCoT pp?\\./g) || []).length,
      share: getShareableAtlasUrl()
    }))()`);
    console.log('3b. Player Houses Power Web:', JSON.stringify(hWeb));
    if (hWeb.board !== 'houses' || hWeb.nodes !== 13 || hWeb.ledgerCount !== 19 || hWeb.scotRefs > 0 || !hWeb.share.includes('board=houses') || hWeb.share.includes('dm=')) {
      throw new Error('Player Houses Power Web check failed: ' + JSON.stringify(hWeb));
    }
    await cdp.screenshot('38_player_houses_web.png');

    // Focus cross-board navigation (House Cannith South across City vs Houses) & Codex split + Leak Audit
    await cdp.eval(`openPowerWebForFaction('house-cannith', 'city')`);
    await sleep(150);
    const cityFocusCheck = await cdp.eval(`(() => ({
      board: state.webBoard,
      selText: document.getElementById('webSelectedBar').innerText
    }))()`);
    await cdp.eval(`openPowerWebForFaction('house-cannith', 'houses')`);
    await sleep(150);
    const housesFocusCheck = await cdp.eval(`(() => ({
      board: state.webBoard,
      selText: document.getElementById('webSelectedBar').innerText
    }))()`);
    const leakAudit = await cdp.eval(`(() => {
      state.selectedFactionId = null;
      openCodexView('factions');
      const codexPills = Array.from(document.querySelectorAll('#panelCodex button.atlas-chip')).map(b => b.textContent.trim());
      const houseCatCount = getVisibleFactions().filter(f => f.category === 'Dragonmarked Houses').length;
      const acadCatCount = getVisibleFactions().filter(f => f.category === 'Academies & Guilds').length;
      const rx = /aurum|dreaming dark|lords of dust|emerald claw|children of winter|dragon below|thora tavin|tarkanan mansion|shifting hall|guardian six|tsucora|psionic combat|creation forge|blackmail|darkweave|shrine of the shadow|boromar dreamlily|\\boni\\b|ogre mage|hidden villains|guardian tethyn olar/i;
      const webRx = /aurum|dreaming dark|lords of dust|emerald claw|children of winter|dragon below|thora tavin|tarkanan mansion|shifting hall|cracked mirror|guardian six|tsucora|psionic combat|creation forge|SCoT pp?\\./i;
      const hits = [];
      const checkSymmetry = (list, label) => {
        const map = Object.fromEntries(list.map(f => [f.id, f]));
        list.forEach(f => {
          ['allies', 'rivals'].forEach(t => {
            (f[t] || []).forEach(bid => {
              if (!map[bid] || !(map[bid][t] || []).includes(f.id)) {
                hits.push('asymmetric:' + label + ':' + f.id + '.' + t + '->' + bid);
              }
            });
          });
        });
      };
      checkSymmetry(FACTIONS, 'dm');
      checkSymmetry(getVisibleFactions(), 'player');
      getVisibleFactions().forEach(f => {
        const txt = JSON.stringify(f);
        if (webRx.test(txt)) hits.push('faction:' + f.id + ':' + txt.match(webRx)[0]);
      });
      getVisibleNpcs().forEach(n => {
        const txt = JSON.stringify(n);
        if (webRx.test(txt)) hits.push('npc:' + n.id + ':' + txt.match(webRx)[0]);
      });
      const cavPub = getPublicNpc(NPC_BY_ID['cavallah']);
      const cavText = [cavPub.name, cavPub.title, cavPub.statline, cavPub.location, cavPub.summary].join(' ');
      if (/\\boni\\b|ogre mage/i.test(cavText)) {
        hits.push('npc:cavallah:oni');
      }
      (_webStateCache.edges || []).forEach(ed => {
        const txt = JSON.stringify(ed);
        if (webRx.test(txt)) hits.push('webEdge:' + ed.key + ':' + txt.match(webRx)[0]);
      });
      Object.keys(REGION_LORE).forEach(r => {
        const blob = JSON.stringify(getPublicRegionLore(r));
        if (rx.test(blob)) hits.push('region:' + r + ':' + blob.match(rx)[0]);
      });
      Object.keys(WARD_STATS).forEach(w => {
        const blob = JSON.stringify(getVisibleWardStats(w, WARD_STATS[w]));
        if (rx.test(blob)) hits.push('ward:' + w + ':' + blob.match(rx)[0]);
      });
      switchDrawerTab('numbers');
      document.querySelectorAll('#panelNumbers details').forEach(d => { d.open = true; });
      if (/absentia|heartflow|darkeye/i.test(document.getElementById('panelNumbers').innerText)) {
        hits.push('almanac:drugs');
      }
      switchDrawerTab('detail');
      if (/darkeye/i.test(document.getElementById('elevationSvg').textContent)) {
        hits.push('cutaway:darkeye');
      }
      DISTRICTS.forEach(d => {
        const sc = SCOT_DETAILS[d.id];
        const m = getPublicDistrictMeta(d);
        const b = getPublicDistrictBlurb(d);
        const v = getVisibleVenues(d.id, sc);
        const bg = getVisibleBuildings(sc);
        const t = getVisibleNamedTowers(sc);
        const l = getVisibleDistrictLoreNotes(d.id, sc);
        const blob = JSON.stringify({ m, b, v, bg, t, l });
        if (rx.test(blob)) hits.push('district:' + d.id + ':' + blob.match(rx)[0]);
      });
      return {
        hits,
        codexHasSplit: codexPills.includes('Dragonmarked Houses') && codexPills.includes('Academies & Guilds') && !codexPills.includes('Houses & Guilds'),
        houseCatCount,
        acadCatCount
      };
    })()`);
    const cityFocusOk = cityFocusCheck.board === 'city' && cityFocusCheck.selText.includes('Inter-House Intrigue:') && cityFocusCheck.selText.includes('House Kundarak');
    const housesFocusOk = housesFocusCheck.board === 'houses' && housesFocusCheck.selText.includes('Sharn City Ties:') && housesFocusCheck.selText.includes('Silver Flame');
    console.log('3c. Player Leak Audit, Codex Split & Cross-Board Focus:', JSON.stringify({ ...leakAudit, cityFocusOk, housesFocusOk }));
    if (leakAudit.hits.length || !leakAudit.codexHasSplit || leakAudit.houseCatCount !== 13 || leakAudit.acadCatCount !== 4 || !cityFocusOk || !housesFocusOk) {
      throw new Error('Player Leak Audit / Codex / Cross-Board Focus failed: ' + JSON.stringify({ ...leakAudit, cityFocusOk, housesFocusOk }));
    }
    assertNoErrors('PlayerViews');

    // 2. DM Mode (?dm=1) at 1440x900
    await nav(`http://127.0.0.1:${PORT}/index.html?dm=1&view=web`);
    await sleep(250);
    assertNoErrors('DmModeWeb');
    const dmWeb = await cdp.eval(`({
      dmClass: document.documentElement.classList.contains('dm-mode'),
      dmState: state.dmMode,
      board: state.webBoard,
      badgeVis: !document.getElementById('dmModeBadge').classList.contains('hidden'),
      share: getShareableAtlasUrl(),
      nodes: document.querySelectorAll('#webSvg .web-node').length,
      ledgerCount: document.querySelectorAll('#webLinkLedger [data-ledger-edge]').length,
      subtitle: document.getElementById('webSubtitle').textContent.trim()
    })`);
    console.log('4. DM Mode Web:', JSON.stringify(dmWeb));
    if (!dmWeb.dmClass || !dmWeb.dmState || dmWeb.board !== 'city' || !dmWeb.badgeVis || dmWeb.share.includes('dm=') || dmWeb.nodes !== 28 || dmWeb.ledgerCount !== 60) {
      throw new Error('DM Mode Web check failed: ' + JSON.stringify(dmWeb));
    }
    await cdp.screenshot('36_dm_mode_web.png');

    // 6. Item UI & 100% SCoT Citation Coverage (Desktop 1440x900, Player Mode, Light Theme)
    await nav(`http://127.0.0.1:${PORT}/index.html`);
    await cdp.eval(`(() => {
      applyTheme('light', true);
      selectDistrict('clifftop', true);
      const towerHeading = Array.from(document.querySelectorAll('#panelDetail h3')).find(h => h.textContent.includes('Named Towers'));
      if (towerHeading) towerHeading.scrollIntoView({ block: 'start' });
    })()`);
    await sleep(250);
    assertNoErrors('LocationItemsUI');
    const itemUi = await cdp.eval(`(() => {
      const majors = Array.from(document.querySelectorAll('#panelDetail .loc-item-major'));
      const minors = Array.from(document.querySelectorAll('#panelDetail .loc-item-minor'));
      const towers = Array.from(document.querySelectorAll('#panelDetail .loc-tower-pill'));
      const buildings = Array.from(document.querySelectorAll('#panelDetail .loc-building-chip'));
      const allTagged = [...majors, ...minors, ...towers, ...buildings];
      const missingScotRef = allTagged.filter(el => !(el.dataset && el.dataset.scotRef && el.dataset.scotRef.trim())).length;

      // Every visible SCOT_DETAILS venue across all 97 districts resolves cleanly through SHARN_LOCATIONS_CANON
      const CANON = window.SHARN_LOCATIONS_CANON;
      const unresolvedVenues = [];
      let totalVisibleVenues = 0;
      DISTRICTS.forEach(d => {
        const vis = getVisibleVenues(d.id, SCOT_DETAILS[d.id]);
        vis.forEach(v => {
          totalVisibleVenues++;
          const rec = CANON && CANON.resolveVenue(d.id, v.name);
          const proj = rec ? getProjectedLocation(rec) : null;
          if (!rec || !proj) unresolvedVenues.push(d.id + '::' + v.name);
        });
      });

      // Codex Needs
      openCodexView('locations', 'needs');
      const needsCards = Array.from(document.querySelectorAll('#panelCodex .loc-needs-card'));
      const needsBadFooter = needsCards.filter(c => {
        const f = c.querySelector('.loc-scot-inline-footer');
        return !f || !f.innerText.includes('Sharn: City of Towers') || !(f.dataset && f.dataset.scotRef && f.dataset.scotRef.trim());
      }).length;

      // Codex Venues
      openCodexView('locations', 'venues');
      const codexVenueCards = Array.from(document.querySelectorAll('#panelCodex .loc-item-card'));
      const codexVenueBadScot = codexVenueCards.filter(c => !(c.dataset && c.dataset.scotRef && c.dataset.scotRef.trim())).length;

      // Restore District Detail view of Clifftop for screenshot
      selectDistrict('clifftop', true);
      const towerHeading = Array.from(document.querySelectorAll('#panelDetail h3')).find(h => h.textContent.includes('Named Towers'));
      if (towerHeading) towerHeading.scrollIntoView({ block: 'start' });

      return {
        majors: majors.length,
        minors: minors.length,
        towers: towers.length,
        buildings: buildings.length,
        missingScotRef,
        totalVisibleVenues,
        unresolvedVenues,
        needsCount: needsCards.length,
        needsBadFooter,
        codexVenueCount: codexVenueCards.length,
        codexVenueBadScot
      };
    })()`);
    console.log('6. Item UI & SCoT Coverage:', JSON.stringify(itemUi));
    if (
      itemUi.majors < 1 || itemUi.minors < 1 || itemUi.towers < 1 || itemUi.buildings < 1 ||
      itemUi.missingScotRef > 0 || itemUi.unresolvedVenues.length > 0 ||
      itemUi.needsCount !== 11 || itemUi.needsBadFooter > 0 ||
      itemUi.codexVenueCount < 190 || itemUi.codexVenueBadScot > 0
    ) {
      throw new Error('Item UI & SCoT coverage check failed: ' + JSON.stringify(itemUi));
    }
    await sleep(150);
    await cdp.screenshot('loc_01_district_items_light.png', true);

    // 7. Minor Location Modal (Player Mode, Light & Dark + Escape)
    await cdp.eval(`openLocationModal('clifftop::The Drunken Dragon')`);
    await sleep(200);
    const minorLight = await cdp.eval(`(() => {
      const backdrop = document.getElementById('locationModal');
      const dialog = document.getElementById('locationDialog');
      const title = document.getElementById('locModalTitle')?.textContent.trim() || '';
      const bodyTxt = dialog?.querySelector('.loc-modal-body')?.innerText.trim() || '';
      const scotEl = dialog?.querySelector('.loc-scot-ledger');
      return {
        open: backdrop && !backdrop.classList.contains('hidden'),
        variant: dialog?.getAttribute('data-variant'),
        title,
        bodyLen: bodyTxt.length,
        scotText: scotEl?.innerText.trim() || '',
        scotRef: scotEl?.getAttribute('data-scot-ref') || '',
        dmCallouts: document.querySelectorAll('.loc-dm-callout').length
      };
    })()`);
    console.log('7a. Minor Modal (Light):', JSON.stringify(minorLight));
    if (
      !minorLight.open || minorLight.variant !== 'minor' ||
      !minorLight.title.includes('Drunken Dragon') || minorLight.bodyLen < 40 ||
      !minorLight.scotText.includes('Sharn: City of Towers') || !minorLight.scotRef ||
      minorLight.dmCallouts !== 0
    ) {
      throw new Error('Minor Modal (Light) check failed: ' + JSON.stringify(minorLight));
    }
    await cdp.screenshot('loc_02_minor_modal_light.png', true);

    await cdp.eval(`applyTheme('dark', true)`);
    await sleep(150);
    const minorDark = await cdp.eval(`(() => {
      const dialog = document.getElementById('locationDialog');
      return {
        darkClass: document.documentElement.classList.contains('dark-atlas'),
        open: !document.getElementById('locationModal').classList.contains('hidden'),
        variant: dialog?.getAttribute('data-variant'),
        dmCallouts: document.querySelectorAll('.loc-dm-callout').length
      };
    })()`);
    await cdp.eval(`window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))`);
    await sleep(150);
    const minorEscClosed = await cdp.eval(`document.getElementById('locationModal').classList.contains('hidden')`);
    console.log('7b. Minor Modal (Dark + Escape):', JSON.stringify({ ...minorDark, minorEscClosed }));
    if (!minorDark.darkClass || !minorDark.open || minorDark.variant !== 'minor' || minorDark.dmCallouts !== 0 || !minorEscClosed) {
      throw new Error('Minor Modal (Dark + Escape) check failed: ' + JSON.stringify({ ...minorDark, minorEscClosed }));
    }

    // 8. Major Location Modal (Player Mode Light & Dark)
    await cdp.eval(`(() => {
      applyTheme('light', true);
      selectDistrict('university-district', true);
      openLocationModal('morgrave-university');
    })()`);
    await sleep(250);
    const majorLight = await cdp.eval(`(() => {
      const backdrop = document.getElementById('locationModal');
      const dialog = document.getElementById('locationDialog');
      const wings = Array.from(dialog?.querySelectorAll('.loc-wing-card') || []);
      const wingText = wings.map(w => w.innerText).join(' ');
      const npcs = dialog?.querySelectorAll('.loc-npc-mini').length || 0;
      const factions = dialog?.querySelectorAll('.loc-major-rail .atlas-chip').length || 0;
      const scotEl = dialog?.querySelector('.loc-scot-ledger');
      const shareUrl = getShareableLocationUrl('morgrave-university');
      return {
        open: backdrop && !backdrop.classList.contains('hidden'),
        variant: dialog?.getAttribute('data-variant'),
        title: document.getElementById('locModalTitle')?.textContent.trim() || '',
        wingCount: wings.length,
        hasLarethAndDezina: wingText.includes('Lareth Hall') && wingText.includes('Dezina Museum'),
        npcs,
        factions,
        scotText: scotEl?.innerText.trim() || '',
        scotRef: scotEl?.getAttribute('data-scot-ref') || '',
        dmCallouts: document.querySelectorAll('.loc-dm-callout').length,
        shareUrl
      };
    })()`);
    console.log('8a. Major Modal (Light):', JSON.stringify(majorLight));
    if (
      !majorLight.open || majorLight.variant !== 'major' ||
      !majorLight.title.includes('Morgrave University') ||
      majorLight.wingCount < 4 || !majorLight.hasLarethAndDezina ||
      majorLight.npcs < 1 || majorLight.factions < 1 ||
      !majorLight.scotText.includes('Sharn: City of Towers') || !majorLight.scotText.includes('68–72') ||
      majorLight.dmCallouts !== 0 ||
      majorLight.shareUrl.includes('dm=') || !majorLight.shareUrl.includes('loc=morgrave-university')
    ) {
      throw new Error('Major Modal (Light) check failed: ' + JSON.stringify(majorLight));
    }
    await cdp.screenshot('loc_03_major_modal_light.png', true);

    await cdp.eval(`applyTheme('dark', true)`);
    await sleep(200);
    const majorDark = await cdp.eval(`(() => {
      const dialog = document.getElementById('locationDialog');
      return {
        darkClass: document.documentElement.classList.contains('dark-atlas'),
        open: !document.getElementById('locationModal').classList.contains('hidden'),
        variant: dialog?.getAttribute('data-variant'),
        wingCount: dialog?.querySelectorAll('.loc-wing-card').length || 0,
        dmCallouts: document.querySelectorAll('.loc-dm-callout').length
      };
    })()`);
    console.log('8b. Major Modal (Dark):', JSON.stringify(majorDark));
    if (!majorDark.darkClass || !majorDark.open || majorDark.variant !== 'major' || majorDark.wingCount < 4 || majorDark.dmCallouts !== 0) {
      throw new Error('Major Modal (Dark) check failed: ' + JSON.stringify(majorDark));
    }
    await cdp.screenshot('loc_04_major_modal_dark.png', true);
    await cdp.eval(`(() => { closeLocationModal(); applyTheme('light', true); })()`);
    await sleep(150);

    // 9. Multi-Venue Map Pin Picker & Back-to-Picker
    await cdp.eval(`openLocationByMapPin('clifftop', 'Drunken Dragon & Clifftop Guild')`);
    await sleep(200);
    const pickerOpen = await cdp.eval(`(() => {
      const dialog = document.getElementById('locationDialog');
      const options = dialog?.querySelectorAll('.loc-picker-option') || [];
      return {
        open: !document.getElementById('locationModal').classList.contains('hidden'),
        variant: dialog?.getAttribute('data-variant'),
        optionCount: options.length
      };
    })()`);
    console.log('9a. Pin Picker:', JSON.stringify(pickerOpen));
    if (!pickerOpen.open || pickerOpen.variant !== 'picker' || pickerOpen.optionCount < 2) {
      throw new Error('Pin Picker check failed: ' + JSON.stringify(pickerOpen));
    }
    await cdp.screenshot('loc_05_pin_picker_light.png', true);

    const pickerRoundtrip = await cdp.eval(`(() => {
      const opt = document.querySelector('#locationDialog .loc-picker-option');
      opt.click();
      const childVariant = document.getElementById('locationDialog')?.getAttribute('data-variant');
      const backBtn = document.querySelector('#locationDialog .loc-back-picker-btn');
      const hasBackBtn = Boolean(backBtn);
      if (backBtn) backBtn.click();
      const returnedVariant = document.getElementById('locationDialog')?.getAttribute('data-variant');
      const returnedOpts = document.querySelectorAll('#locationDialog .loc-picker-option').length;
      closeLocationModal();
      return { childVariant, hasBackBtn, returnedVariant, returnedOpts };
    })()`);
    console.log('9b. Pin Picker Back-to-Picker:', JSON.stringify(pickerRoundtrip));
    if (!pickerRoundtrip.hasBackBtn || (pickerRoundtrip.childVariant !== 'major' && pickerRoundtrip.childVariant !== 'minor') || pickerRoundtrip.returnedVariant !== 'picker' || pickerRoundtrip.returnedOpts < 2) {
      throw new Error('Pin Picker roundtrip failed: ' + JSON.stringify(pickerRoundtrip));
    }

    // 10. Synthesized Tower & Building Modals
    const synthCheck = await cdp.eval(`(() => {
      const CANON = window.SHARN_LOCATIONS_CANON;

      // Test a synthesized Tower pill (pick a district tower without a standalone match, e.g. university-district)
      selectDistrict('university-district', true);
      const univExpectedLedger = CANON.districtCitations['university-district'].ledgerLabel;
      const towerBtn = Array.from(document.querySelectorAll('#panelDetail .loc-tower-pill')).find(btn => {
        const tName = btn.dataset.towerName;
        return !CANON.resolveTowerOrBuilding('tower', 'university-district', tName, false);
      }) || document.querySelector('#panelDetail .loc-tower-pill');
      towerBtn.click();
      const towerTitle = document.getElementById('locModalTitle')?.textContent.trim() || '';
      const towerScot = document.querySelector('#locationDialog .loc-scot-ledger')?.innerText.trim() || '';
      const towerTier = document.querySelector('#locationDialog .loc-tier-pill')?.textContent.trim() || '';
      const towerOpen = !document.getElementById('locationModal').classList.contains('hidden');
      closeLocationModal();

      // Test a synthesized Building chip in clifftop
      selectDistrict('clifftop', true);
      const clifftopExpectedLedger = CANON.districtCitations['clifftop'].ledgerLabel;
      const bldgBtn = Array.from(document.querySelectorAll('#panelDetail .loc-building-chip')).find(btn => {
        const bName = btn.dataset.buildingName;
        return !CANON.resolveTowerOrBuilding('building', 'clifftop', bName, false);
      }) || document.querySelector('#panelDetail .loc-building-chip');
      bldgBtn.click();
      const bldgTitle = document.getElementById('locModalTitle')?.textContent.trim() || '';
      const bldgScot = document.querySelector('#locationDialog .loc-scot-ledger')?.innerText.trim() || '';
      const bldgTier = document.querySelector('#locationDialog .loc-tier-pill')?.textContent.trim() || '';
      const bldgOpen = !document.getElementById('locationModal').classList.contains('hidden');
      closeLocationModal();

      return {
        towerOpen, towerTitle, towerTier, towerScot, univExpectedLedger,
        bldgOpen, bldgTitle, bldgTier, bldgScot, clifftopExpectedLedger
      };
    })()`);
    console.log('10. Synthesized Tower & Building Modals:', JSON.stringify(synthCheck));
    if (
      !synthCheck.towerOpen || !synthCheck.towerTitle || !synthCheck.towerScot.includes('Sharn: City of Towers') || !synthCheck.towerScot.includes(synthCheck.univExpectedLedger) ||
      !synthCheck.bldgOpen || !synthCheck.bldgTitle || !synthCheck.bldgScot.includes('Sharn: City of Towers') || !synthCheck.bldgScot.includes(synthCheck.clifftopExpectedLedger)
    ) {
      throw new Error('Synthesized Tower/Building Modal check failed: ' + JSON.stringify(synthCheck));
    }
    assertNoErrors('LocationModalsPlayer');

    // 11. Deep-Link & DM-Toggle Security + Major DM Mode
    await nav(`http://127.0.0.1:${PORT}/index.html?loc=morgrave-university`);
    await sleep(250);
    const deepMajor = await cdp.eval(`({
      open: !document.getElementById('locationModal').classList.contains('hidden'),
      variant: document.getElementById('locationDialog')?.getAttribute('data-variant'),
      title: document.getElementById('locModalTitle')?.textContent.trim() || '',
      dmCallouts: document.querySelectorAll('.loc-dm-callout').length
    })`);
    console.log('11a. Deep-Link ?loc=morgrave-university:', JSON.stringify(deepMajor));
    if (!deepMajor.open || deepMajor.variant !== 'major' || !deepMajor.title.includes('Morgrave University') || deepMajor.dmCallouts !== 0) {
      throw new Error('Deep-link Major check failed: ' + JSON.stringify(deepMajor));
    }

    await nav(`http://127.0.0.1:${PORT}/index.html?loc=${encodeURIComponent('dragon-towers::House Tarkanan Mansion')}`);
    await sleep(250);
    const deepDmBlocked = await cdp.eval(`({
      closed: document.getElementById('locationModal').classList.contains('hidden'),
      dmState: state.dmMode
    })`);
    console.log('11b. Deep-Link dmOnly blocked in Player Mode:', JSON.stringify(deepDmBlocked));
    if (!deepDmBlocked.closed || deepDmBlocked.dmState) {
      throw new Error('Player Mode failed to block dmOnly ?loc= deep-link: ' + JSON.stringify(deepDmBlocked));
    }

    // 11b-extra. Adversarial Regression Guards (Scrubbed Fronts, Spoofed/Cross-Kind ?loc=, Guard Order, Deduped NPCs, '/' Focus Trap)
    await nav(`http://127.0.0.1:${PORT}/index.html?loc=${encodeURIComponent('building::clifftop::Spoofed Test')}`);
    await sleep(200);
    const spoofBlocked = await cdp.eval(`document.getElementById('locationModal').classList.contains('hidden')`);
    await nav(`http://127.0.0.1:${PORT}/index.html?loc=${encodeURIComponent('tower::high-walls::Shrines: Dragon Below, Radiant Idols')}`);
    await sleep(200);
    const crossKindBlocked = await cdp.eval(`document.getElementById('locationModal').classList.contains('hidden')`);

    const advPlayerGuards = await cdp.eval(`(() => {
      // (a) Scrubbed fronts must not expose covert syndicate chips or Ch. 5 Tyrants/Boromar pages in Player Mode
      openLocationModal('callestan::The Cracked Mirror');
      const mirrorTxt = document.getElementById('locationDialog')?.innerText || '';
      const mirrorClean = !/tyrants|155/i.test(mirrorTxt);
      closeLocationModal();

      openLocationModal("dragoneyes::Velvet's");
      const velvetTxt = document.getElementById('locationDialog')?.innerText || '';
      const velvetClean = !/tyrants/i.test(velvetTxt);
      closeLocationModal();

      openLocationModal('callestan::Silvermist');
      const silverTxt = document.getElementById('locationDialog')?.innerText || '';
      const silverClean = !/boromar/i.test(silverTxt);
      closeLocationModal();

      openLocationModal('little-plains::Talenta Council Hall & Dino Ledges');
      const plainsTxt = document.getElementById('locationDialog')?.innerText || '';
      const plainsClean = !/boromar|150/i.test(plainsTxt);
      closeLocationModal();

      // (c) Guard order on openTowerOrBuildingModal for DM_ONLY_NAMED_TOWERS
      const grayHouseRet = openTowerOrBuildingModal('tower', 'ocean-view', 'The Gray House');
      const grayHouseClosed = document.getElementById('locationModal').classList.contains('hidden');

      // (d) Deduplicated Ellfate NPC card + '/' shortcut blocked while modal is open
      openLocationModal("olladras-kitchen::Ellfate's Eatery");
      const ellfateNpcCards = document.querySelectorAll('#locationDialog .loc-npc-mini').length;
      window.dispatchEvent(new KeyboardEvent('keydown', { key: '/', bubbles: true, cancelable: true }));
      const slashDidNotStealFocus = document.activeElement !== document.getElementById('searchInput');
      closeLocationModal();

      return {
        mirrorClean, velvetClean, silverClean, plainsClean,
        grayHouseRet, grayHouseClosed,
        ellfateNpcCards, slashDidNotStealFocus
      };
    })()`);
    console.log('11b-extra. Adversarial Regression Guards:', JSON.stringify({ spoofBlocked, crossKindBlocked, ...advPlayerGuards }));
    if (
      !spoofBlocked || !crossKindBlocked ||
      !advPlayerGuards.mirrorClean || !advPlayerGuards.velvetClean ||
      !advPlayerGuards.silverClean || !advPlayerGuards.plainsClean ||
      advPlayerGuards.grayHouseRet !== false || !advPlayerGuards.grayHouseClosed ||
      advPlayerGuards.ellfateNpcCards !== 1 || !advPlayerGuards.slashDidNotStealFocus
    ) {
      throw new Error('Adversarial regression guard failed: ' + JSON.stringify({ spoofBlocked, crossKindBlocked, ...advPlayerGuards }));
    }

    await nav(`http://127.0.0.1:${PORT}/index.html?dm=1`);
    await sleep(200);
    const dmSecurityCheck = await cdp.eval(`(() => {
      openLocationModal('morgrave-university');
      const majorDmCallouts = document.querySelectorAll('.loc-dm-callout').length;
      const dmShareUrl = getShareableLocationUrl('morgrave-university');
      closeLocationModal();

      openLocationModal('dragon-towers::House Tarkanan Mansion');
      const tarkananOpenInDm = !document.getElementById('locationModal').classList.contains('hidden');
      const tarkananDmCallouts = document.querySelectorAll('.loc-dm-callout').length;
      applyDmMode(false);
      const closedAfterDmOff = document.getElementById('locationModal').classList.contains('hidden');
      return { majorDmCallouts, dmShareUrl, tarkananOpenInDm, tarkananDmCallouts, closedAfterDmOff };
    })()`);
    console.log('11c. DM Major + DM-Toggle Auto-Close Security:', JSON.stringify(dmSecurityCheck));
    if (
      dmSecurityCheck.majorDmCallouts < 1 ||
      dmSecurityCheck.dmShareUrl.includes('dm=') ||
      !dmSecurityCheck.tarkananOpenInDm ||
      dmSecurityCheck.tarkananDmCallouts < 1 ||
      !dmSecurityCheck.closedAfterDmOff
    ) {
      throw new Error('DM Mode / Auto-close security check failed: ' + JSON.stringify(dmSecurityCheck));
    }
    assertNoErrors('LocationDeepLinkSecurity');

    // 3. Mobile (390x844, Player View)
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await nav(`http://127.0.0.1:${PORT}/index.html`);
    await cdp.eval(`selectDistrict('dragon-towers', true)`);
    await sleep(250);
    assertNoErrors('MobilePlayer');
    const mob = await cdp.eval(`({
      drawerOpen: state.drawerOpen,
      backdropVis: !document.getElementById('drawerBackdrop').classList.contains('hidden'),
      holMobCount: document.getElementById('holidaySelectMobile').options.length,
      scrollW: document.documentElement.scrollWidth,
      innerW: window.innerWidth,
      lensMobVis: getComputedStyle(document.getElementById('lensSelectMobile')).display !== 'none',
      detailHasTarkanan: document.getElementById('panelDetail').innerText.includes('Tarkanan')
    })`);
    console.log('5. Mobile Check:', JSON.stringify(mob));
    if (!mob.drawerOpen || !mob.backdropVis || mob.holMobCount !== 16 || mob.detailHasTarkanan) {
      throw new Error('Mobile check failed: ' + JSON.stringify(mob));
    }
    await cdp.screenshot('37_mobile_player_drawer.png');

    // 12. Mobile (390x844) Major & Minor Location Modals
    await cdp.eval(`(() => {
      if (state.drawerOpen) toggleDrawer(false);
      applyTheme('light', true);
      openLocationModal('morgrave-university');
    })()`);
    await sleep(250);
    const mobMajor = await cdp.eval(`(() => {
      const dialog = document.getElementById('locationDialog');
      const footer = dialog?.querySelector('.loc-modal-footer');
      const closeBtn = dialog?.querySelector('.loc-modal-close');
      const fRect = footer ? footer.getBoundingClientRect() : null;
      const cRect = closeBtn ? closeBtn.getBoundingClientRect() : null;
      return {
        open: !document.getElementById('locationModal').classList.contains('hidden'),
        variant: dialog?.getAttribute('data-variant'),
        docScrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
        innerH: window.innerHeight,
        dlgScrollW: dialog?.scrollWidth || 0,
        dlgClientW: dialog?.clientWidth || 0,
        footerVisible: Boolean(fRect && fRect.height > 0 && fRect.bottom <= window.innerHeight + 2 && fRect.top >= 0),
        closeVisible: Boolean(cRect && cRect.width > 0 && cRect.height > 0 && cRect.right <= window.innerWidth + 2 && cRect.top >= 0)
      };
    })()`);
    console.log('12a. Mobile Major Modal:', JSON.stringify(mobMajor));
    if (
      !mobMajor.open || mobMajor.variant !== 'major' ||
      mobMajor.docScrollW > mobMajor.innerW ||
      mobMajor.dlgScrollW > mobMajor.dlgClientW + 1 ||
      !mobMajor.footerVisible || !mobMajor.closeVisible
    ) {
      throw new Error('Mobile Major Modal check failed: ' + JSON.stringify(mobMajor));
    }
    await cdp.screenshot('loc_06_mobile_major_modal.png', true);

    await cdp.eval(`(() => {
      closeLocationModal();
      openLocationModal('clifftop::The Drunken Dragon');
    })()`);
    await sleep(200);
    const mobMinor = await cdp.eval(`(() => {
      const dialog = document.getElementById('locationDialog');
      const footer = dialog?.querySelector('.loc-modal-footer');
      const closeBtn = dialog?.querySelector('.loc-modal-close');
      const fRect = footer ? footer.getBoundingClientRect() : null;
      const cRect = closeBtn ? closeBtn.getBoundingClientRect() : null;
      return {
        open: !document.getElementById('locationModal').classList.contains('hidden'),
        variant: dialog?.getAttribute('data-variant'),
        docScrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
        dlgScrollW: dialog?.scrollWidth || 0,
        dlgClientW: dialog?.clientWidth || 0,
        footerVisible: Boolean(fRect && fRect.height > 0 && fRect.bottom <= window.innerHeight + 2 && fRect.top >= 0),
        closeVisible: Boolean(cRect && cRect.width > 0 && cRect.height > 0 && cRect.right <= window.innerWidth + 2 && cRect.top >= 0)
      };
    })()`);
    console.log('12b. Mobile Minor Modal:', JSON.stringify(mobMinor));
    if (
      !mobMinor.open || mobMinor.variant !== 'minor' ||
      mobMinor.docScrollW > mobMinor.innerW ||
      mobMinor.dlgScrollW > mobMinor.dlgClientW + 1 ||
      !mobMinor.footerVisible || !mobMinor.closeVisible
    ) {
      throw new Error('Mobile Minor Modal check failed: ' + JSON.stringify(mobMinor));
    }
    assertNoErrors('MobileLocationModals');

    console.log('ALL CHROME AUDITS PASSED WITH ZERO ERRORS.');
    cdp.close();
  } finally {
    cleanup();
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
