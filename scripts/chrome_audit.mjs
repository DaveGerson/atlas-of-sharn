#!/usr/bin/env node
/* ==========================================================================
 * Atlas of Sharn: production build audit.
 *
 * Audits the BUILT Vite output (dist/), not the dev sources:
 *   0. Static dist checks: index.html, no Tailwind CDN, precompiled CSS,
 *      lazy `locations-major-*.js` chunk emitted as its own file and absent
 *      from the entry bundle.
 *   1. Serves dist/ with `python3 -m http.server`, drives headless Chrome over
 *      CDP, and asserts ZERO console errors / uncaught exceptions / failed
 *      requests across 10 scenario groups (boot + lazy-load proof, plateau map,
 *      cutaway, power web, codex, minor/major modals, picker + spoof guards,
 *      folio + keyboard guard, mobile).
 *   2. Writes full-window PNGs to .audit-out/ (and the five `v2_*` hero shots
 *      to AUDIT_BRAIN_DIR when set).
 *
 * Usage:  npm run build && npm run audit
 * Env:    CHROME_BIN, AUDIT_PORT, AUDIT_DBG_PORT, AUDIT_OUT_DIR, AUDIT_BRAIN_DIR
 * ========================================================================== */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST_DIR = path.join(REPO_ROOT, 'dist');
const OUT_DIR = process.env.AUDIT_OUT_DIR || path.join(REPO_ROOT, '.audit-out');
const BRAIN_DIR = process.env.AUDIT_BRAIN_DIR || '';
const PORT = Number(process.env.AUDIT_PORT || 18800 + Math.floor(Math.random() * 900));
const DBG_PORT = Number(process.env.AUDIT_DBG_PORT || 19300 + Math.floor(Math.random() * 900));
const PROF_DIR = path.join(os.tmpdir(), `sharn-chrome-prof-${process.pid}-${Date.now()}`);
const CHROME_BIN =
  process.env.CHROME_BIN ||
  ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find((p) => fs.existsSync(p));
const BASE = `http://127.0.0.1:${PORT}/index.html`;
const HERO_SHOTS = new Set([
  'v2_01_plateau_map_light.png',
  'v2_02_power_web_city.png',
  'v2_03_major_modal_light.png',
  'v2_04_major_modal_dark.png',
  'v2_05_mobile_major_modal.png',
]);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0;

function assert(label, ok, info) {
  if (!ok) {
    throw new Error(`FAIL ${label}${info === undefined ? '' : ': ' + (typeof info === 'string' ? info : JSON.stringify(info))}`);
  }
  passed++;
  console.log(`  ok  ${label}`);
}

/* ------------------------------------------------------------------------ *
 * 0. Static dist checks
 * ---------------------------------------------------------------------- */
function staticDistChecks() {
  const indexPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexPath)) {
    console.error('dist/index.html is missing. Run `npm run build` first (then `npm run audit`).');
    process.exit(2);
  }
  const html = fs.readFileSync(indexPath, 'utf8');
  const assetsDir = path.join(DIST_DIR, 'assets');
  const assets = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];

  assert('dist/index.html has no cdn.tailwindcss.com', !/cdn\.tailwindcss\.com/i.test(html));
  assert('dist/index.html has no inline <script> bodies', ![...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].some((m) => m[1].trim()));
  const css = assets.find((f) => /^index-.*\.css$/.test(f));
  assert('precompiled assets/index-*.css exists', Boolean(css), assets);
  assert('dist/index.html links the precompiled CSS', Boolean(css) && html.includes(`assets/${css}`));
  const entry = assets.find((f) => /^index-.*\.js$/.test(f));
  assert('entry assets/index-*.js exists', Boolean(entry), assets);
  const lazy = assets.find((f) => /^locations-major-.*\.js$/.test(f));
  assert('lazy assets/locations-major-*.js exists as a separate file', Boolean(lazy), assets);
  assert('dist/index.html does not preload the lazy chunk', !/locations-major-/.test(html));
  const entrySrc = fs.readFileSync(path.join(assetsDir, entry), 'utf8');
  const LAZY_MARKER = 'covered arcade\u2014The Bridge'; // Morgrave dossier `architecture` prose, only in locations-major.ts
  assert('entry bundle does not contain Major dossier prose', !entrySrc.includes(LAZY_MARKER));
  assert('lazy chunk carries the Major dossier prose', fs.readFileSync(path.join(assetsDir, lazy), 'utf8').includes(LAZY_MARKER));
  const cssSrc = fs.readFileSync(path.join(assetsDir, css), 'utf8');
  assert('CSS ships .loc-canon-callout and no .loc-dm-callout / .dm-only', cssSrc.includes('.loc-canon-callout') && !cssSrc.includes('.loc-dm-callout') && !cssSrc.includes('.dm-only'));
  assert('dist/index.html has no #dmModeBadge / "Unlock DM Secrets"', !html.includes('dmModeBadge') && !html.includes('Unlock DM Secrets'));
  console.log('0. Static dist checks: OK');
}

/* ------------------------------------------------------------------------ *
 * CDP client
 * ---------------------------------------------------------------------- */
class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.problems = [];
    this.requests = [];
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
        return;
      }
      const p = msg.params || {};
      switch (msg.method) {
        case 'Runtime.exceptionThrown':
          this.problems.push('EXCEPTION: ' + (p.exceptionDetails?.exception?.description || p.exceptionDetails?.text));
          break;
        case 'Runtime.consoleAPICalled':
          if (p.type === 'error') this.problems.push('console.error: ' + (p.args || []).map((a) => a.value ?? a.description).join(' '));
          break;
        case 'Log.entryAdded':
          if (p.entry?.level === 'error' && !/favicon\.ico/.test((p.entry.url || '') + ' ' + (p.entry.text || ''))) {
            this.problems.push(`log.error: ${p.entry.text} ${p.entry.url || ''}`);
          }
          break;
        case 'Network.requestWillBeSent':
          this.requests.push(p.request.url);
          break;
        case 'Network.loadingFailed':
          if (!p.canceled) this.problems.push('request failed: ' + (p.errorText || '') + ' ' + p.requestId);
          break;
        default:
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
    if (r.exceptionDetails) throw new Error('JS eval exception: ' + JSON.stringify(r.exceptionDetails.exception?.description || r.exceptionDetails.text) + ' in ' + expression.slice(0, 160));
    return r.result ? r.result.value : undefined;
  }
  async screenshot(filename) {
    const { data } = await this.send('Page.captureScreenshot', { format: 'png' });
    const buf = Buffer.from(data, 'base64');
    fs.writeFileSync(path.join(OUT_DIR, filename), buf);
    if (BRAIN_DIR && HERO_SHOTS.has(filename)) {
      fs.mkdirSync(BRAIN_DIR, { recursive: true });
      fs.writeFileSync(path.join(BRAIN_DIR, filename), buf);
    }
  }
  close() {
    try { this.ws.close(); } catch { /* ignore */ }
  }
}

async function waitForPageWs() {
  for (let i = 0; i < 60; i++) {
    try {
      const targets = await (await fetch(`http://127.0.0.1:${DBG_PORT}/json/list`)).json();
      const page = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch { /* retry */ }
    await sleep(150);
  }
  throw new Error('Timed out waiting for Chrome CDP endpoint');
}

/* ------------------------------------------------------------------------ *
 * Main
 * ---------------------------------------------------------------------- */
async function main() {
  staticDistChecks();

  if (!CHROME_BIN) throw new Error('Chrome/Chromium not found; set CHROME_BIN to run the headless browser audit');
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const srv = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: DIST_DIR, stdio: 'ignore' });
  const chrome = spawn(
    CHROME_BIN,
    ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-first-run', `--remote-debugging-port=${DBG_PORT}`, '--window-size=1440,900', `--user-data-dir=${PROF_DIR}`, 'about:blank'],
    { stdio: 'ignore' },
  );
  const cleanup = () => {
    try { chrome.kill('SIGKILL'); } catch { /* ignore */ }
    try { srv.kill('SIGKILL'); } catch { /* ignore */ }
    try { fs.rmSync(PROF_DIR, { recursive: true, force: true }); } catch { /* ignore */ }
  };
  process.on('exit', cleanup);

  try {
    // Wait for the static server.
    for (let i = 0; i < 40; i++) {
      try { if ((await fetch(BASE)).ok) break; } catch { /* retry */ }
      await sleep(100);
    }

    const cdp = new CDP(await waitForPageWs());
    await cdp.connect();
    // Network.enable BEFORE the first navigation so the lazy-load proof is airtight.
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Log.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    const ev = (expr) => cdp.eval(expr);
    const nav = async (url) => {
      cdp.requests.length = 0;
      await cdp.send('Page.navigate', { url });
      for (let i = 0; i < 80; i++) {
        const ready = await ev(`document.readyState === 'complete' && !!window.__ATLAS__ && document.getElementById('panelDetail')?.innerHTML.length > 200 && document.querySelectorAll('#layerDistricts *').length > 0`).catch(() => false);
        if (ready) break;
        await sleep(120);
      }
      await ev(`window.__setTheme = (n) => { const cur = document.documentElement.classList.contains('dark-atlas') ? 'dark' : 'light'; if (cur !== n) document.getElementById('btnThemeToggle').click(); }`);
      await sleep(350);
    };
    const majorRequested = () => cdp.requests.some((u) => u.includes('locations-major-'));
    const noErrors = (label) => assert(`${label}: zero console errors / uncaught exceptions / failed requests`, cdp.problems.length === 0, cdp.problems);
    const waitFor = async (expr, ms = 5000) => {
      for (let t = 0; t < ms; t += 100) {
        if (await ev(expr).catch(() => false)) return true;
        await sleep(100);
      }
      return false;
    };
    const modalOpen = `!document.getElementById('locationModal').classList.contains('hidden')`;
    const SCOT_ATTR = `el => !(el.dataset && el.dataset.scotRef && el.dataset.scotRef.trim())`;

    /* ---------------- 1. Initial boot & lazy-load proof ---------------- */
    console.log('1. Initial boot & lazy-load proof');
    await nav(BASE);
    assert('page requested index-*.js and index-*.css', cdp.requests.some((u) => /assets\/index-[^/]+\.js/.test(u)) && cdp.requests.some((u) => /assets\/index-[^/]+\.css/.test(u)), cdp.requests);
    assert('locations-major chunk NOT requested on initial load', !majorRequested(), cdp.requests);
    assert('no Tailwind CDN request', !cdp.requests.some((u) => u.includes('cdn.tailwindcss.com')), cdp.requests);
    const boot = await ev(`({
      d: __ATLAS__.DISTRICTS.length, f: __ATLAS__.FACTIONS.length, n: __ATLAS__.NPCS.length,
      l: __ATLAS__.LOCATIONS.length, links: Object.keys(__ATLAS__.POWER_WEB_LINKS).length,
      badge: !!document.getElementById('dmModeBadge'),
      unlock: document.body.innerText.includes('Unlock DM Secrets') || document.documentElement.innerHTML.includes('Unlock DM Secrets'),
      dmOnly: document.querySelectorAll('.dm-only').length,
      dmClass: document.documentElement.classList.contains('dm-mode'),
      hasDmMode: 'dmMode' in __ATLAS__.state,
      font: getComputedStyle(document.body).fontFamily
    })`);
    assert('window.__ATLAS__ counts 97 / 34 / 138 / 210 / 79', boot.d === 97 && boot.f === 34 && boot.n === 138 && boot.l === 210 && boot.links === 79, boot);
    assert('zero #dmModeBadge, "Unlock DM Secrets", .dm-only, dm-mode class, state.dmMode', !boot.badge && !boot.unlock && boot.dmOnly === 0 && !boot.dmClass && !boot.hasDmMode, boot);
    assert('Tailwind precompiled CSS applied (body font family set)', /Plus Jakarta|sans-serif/i.test(boot.font), boot.font);
    noErrors('boot');

    /* ---------------- 2. Plateau map, district items, search, XSS ---------------- */
    console.log('2. Default plateau map & district items');
    const plateau = await ev(`({
      view: __ATLAS__.state.view,
      mapVisible: !document.getElementById('viewMap').classList.contains('hidden'),
      metroHidden: document.getElementById('viewMetro').classList.contains('hidden'),
      btnActive: document.getElementById('btnViewMap').classList.contains('is-active'),
      districts: document.querySelectorAll('#layerDistricts *').length
    })`);
    assert("default view is 'map' with plateau map active", plateau.view === 'map' && plateau.mapVisible && plateau.metroHidden && plateau.btnActive && plateau.districts > 0, plateau);
    await ev(`(() => { __setTheme('light'); setStratum('upper'); selectDistrict('clifftop', true); })()`);
    await sleep(300);
    const items = await ev(`(() => {
      const q = s => Array.from(document.querySelectorAll('#panelDetail ' + s));
      const groups = { majors: q('.loc-item-major'), minors: q('.loc-item-minor'), towers: q('.loc-tower-pill'), buildings: q('.loc-building-chip') };
      const all = Object.values(groups).flat();
      return {
        majors: groups.majors.length, minors: groups.minors.length, towers: groups.towers.length, buildings: groups.buildings.length,
        missingScot: all.filter(${SCOT_ATTR}).length
      };
    })()`);
    assert('clifftop dossier renders .loc-item-major/.loc-item-minor/.loc-tower-pill/.loc-building-chip', items.majors >= 1 && items.minors >= 1 && items.towers >= 1 && items.buildings >= 1, items);
    assert('0 district item cards missing data-scot-ref', items.missingScot === 0, items);
    const search = await ev(`(() => {
      const out = {};
      for (const q of ['Aurum', 'Morgrave']) {
        handleSearch(q);
        out[q] = { badge: document.getElementById('headerCountBadge').textContent.trim(), pop: document.getElementById('searchResultsPop').innerText.trim() };
      }
      clearSearch();
      handleSearch('<img src=x onerror=window.__xss=1>');
      switchDrawerTab('directory');
      out.xss = {
        flag: typeof window.__xss !== 'undefined',
        imgs: document.querySelectorAll('#panelDirectory img, #searchResultsPop img, #panelDetail img').length,
        badge: document.getElementById('headerCountBadge').textContent.trim()
      };
      clearSearch(); switchDrawerTab('detail');
      return out;
    })()`);
    for (const q of ['Aurum', 'Morgrave']) {
      const m = Number(search[q].badge.split(' ')[0]);
      assert(`search "${q}" returns matches in the open reference`, m > 0 && !/No matching/i.test(search[q].pop), search[q]);
    }
    assert('XSS query stays escaped (no window.__xss, no injected <img>)', !search.xss.flag && search.xss.imgs === 0, search.xss);
    await ev(`(() => { __setTheme('light'); setStratum('upper'); selectDistrict('clifftop', true); const h = Array.from(document.querySelectorAll('#panelDetail h3')).find(x => x.textContent.includes('Named Towers')); if (h) h.scrollIntoView({ block: 'start' }); })()`);
    await sleep(300);
    await cdp.screenshot('v2_01_plateau_map_light.png');
    noErrors('plateau');

    /* ---------------- 3. Cutaway ---------------- */
    console.log('3. Cutaway view');
    await ev(`switchView('elevation')`);
    await sleep(350);
    const cut = await ev(`(() => {
      const root = document.getElementById('viewElevation');
      const txt = root.textContent;
      return {
        tiles: document.querySelectorAll('#elevationSvg [data-district-id]').length,
        aurum: txt.includes('[Aurum]'), boromar: txt.includes('[Boromar]'), gath: /Gath/.test(txt), darkeye: /Darkeye/i.test(txt)
      };
    })()`);
    assert('cutaway renders all 97 districts', cut.tiles === 97, cut);
    assert('canonical tags [Aurum], [Boromar], lich Gath, Darkeye are openly visible', cut.aurum && cut.boromar && cut.gath && cut.darkeye, cut);
    await cdp.screenshot('v2_cutaway.png');
    noErrors('cutaway');

    /* ---------------- 4. Power web ---------------- */
    console.log('4. Power web (both boards)');
    await ev(`switchView('web')`);
    await sleep(350);
    const city = await ev(`(() => ({
      board: __ATLAS__.state.webBoard,
      nodes: document.querySelectorAll('#webSvg .web-node').length,
      edges: document.querySelectorAll('#webLinkLedger [data-ledger-edge]').length,
      shadowPill: document.getElementById('webFilterBar').innerText.includes('Shadow & Conspiracies'),
      scotRefs: (document.getElementById('webLinkLedger').innerText.match(/SCoT/g) || []).length
    }))()`);
    assert("city board: 28 nodes, 60 ledger edges, 'Shadow & Conspiracies' pill, SCoT refs shown", city.board === 'city' && city.nodes === 28 && city.edges === 60 && city.shadowPill && city.scotRefs > 0, city);
    // Hero shot: graph on top, SCoT ledger rows scrolled into the lower third.
    await ev(`(() => {
      const ledger = document.getElementById('webLinkLedger');
      let sc = ledger.parentElement;
      while (sc && !(sc.scrollHeight > sc.clientHeight + 20 && /(auto|scroll)/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
      if (sc) sc.scrollTop = ledger.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 470;
    })()`);
    await sleep(250);
    await cdp.screenshot('v2_02_power_web_city.png');
    await ev(`(() => { const ledger = document.getElementById('webLinkLedger'); let sc = ledger.parentElement; while (sc && !(sc.scrollHeight > sc.clientHeight + 20 && /(auto|scroll)/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement; if (sc) sc.scrollTop = 0; })()`);
    const filt = await ev(`(() => {
      const bar = () => Array.from(document.querySelectorAll('#webFilterBar button')).map(b => b.textContent.trim());
      setWebFilter('houses');
      const housesEdges = document.querySelectorAll('#webLinkLedger [data-ledger-edge]').length;
      setWebFilter('shadow');
      const shadowEdges = document.querySelectorAll('#webLinkLedger [data-ledger-edge]').length;
      setWebFilter('rivals');
      focusWebFaction('city-council');
      const badges = Array.from(document.querySelectorAll('#webSvg text')).map(t => t.textContent);
      const sel = document.getElementById('webSelectedBar').innerText;
      const res = { housesEdges, shadowEdges, pills: bar(), allyBadge: badges.includes('ALLY'), alliesText: sel.includes('Allies:'), selLen: sel.length };
      focusWebFaction('city-council'); setWebFilter('all');
      return res;
    })()`);
    assert("'Houses & City Stakes' filter narrows the ledger", filt.housesEdges > 0 && filt.housesEdges < 60, filt);
    assert("'Shadow & Conspiracies' filter narrows the ledger", filt.shadowEdges > 0 && filt.shadowEdges < 60, filt);
    assert("Rivals Only + focusWebFaction('city-council'): no ALLY badges / 'Allies:' text", !filt.allyBadge && !filt.alliesText && filt.selLen > 0, filt);
    await ev(`setWebBoard('houses')`);
    await sleep(300);
    const houses = await ev(`(() => ({
      board: __ATLAS__.state.webBoard,
      nodes: document.querySelectorAll('#webSvg .web-node').length,
      edges: document.querySelectorAll('#webLinkLedger [data-ledger-edge]').length,
      scotRefs: (document.getElementById('webLinkLedger').innerText.match(/SCoT/g) || []).length
    }))()`);
    assert('houses board: 13 nodes, 19 ledger edges, SCoT refs shown', houses.board === 'houses' && houses.nodes === 13 && houses.edges === 19 && houses.scotRefs > 0, houses);
    const cross = await ev(`(() => {
      openPowerWebForFaction('house-cannith', 'city');
      const cityBar = { board: __ATLAS__.state.webBoard, text: document.getElementById('webSelectedBar').innerText };
      openPowerWebForFaction('house-cannith', 'houses');
      const housesBar = { board: __ATLAS__.state.webBoard, text: document.getElementById('webSelectedBar').innerText };
      return { cityBar, housesBar };
    })()`);
    assert('cross-board focus (House Cannith South) works on both boards', cross.cityBar.board === 'city' && cross.housesBar.board === 'houses' && /Cannith/i.test(cross.cityBar.text + cross.housesBar.text), cross);
    await ev(`setWebBoard('city')`);
    noErrors('power web');

    /* ---------------- 5. Codex (4 tabs) ---------------- */
    console.log('5. Codex');
    const fac = await ev(`(() => {
      switchView('map');
      __ATLAS__.state.selectedFactionId = null;
      openCodexView('factions');
      const cards = () => document.querySelectorAll('#panelCodex .atlas-card-interactive').length;
      const pillLabels = Array.from(document.querySelectorAll('#panelCodex button.atlas-chip')).map(b => b.textContent.trim());
      const res = { all: cards(), pillLabels };
      for (const [k, cat] of [['houses', 'Dragonmarked Houses'], ['guilds', 'Academies & Guilds'], ['shadow', 'Shadow & Faith']]) {
        setCodexFilter(cat);
        res[k] = cards();
      }
      setCodexFilter('all');
      return res;
    })()`);
    assert('factions: 34 total, split Dragonmarked Houses 13 + Academies & Guilds 4 + Shadow & Faith 8', fac.all === 34 && fac.houses === 13 && fac.guilds === 4 && fac.shadow === 8 && ['Dragonmarked Houses', 'Academies & Guilds', 'Shadow & Faith'].every((l) => fac.pillLabels.includes(l)), fac);
    const npc = await ev(`(() => {
      openCodexView('npcs');
      const root = document.getElementById('panelCodex');
      root.querySelectorAll('details').forEach(d => { d.open = true; });
      return { cards: root.querySelectorAll('details[data-npc-id]').length, canon: (root.textContent.match(/Canon Notes & Intrigue/g) || []).length };
    })()`);
    assert("citizens: 138 cards, 'Canon Notes & Intrigue' callouts visible", npc.cards === 138 && npc.canon > 0, npc);
    const emb = await ev(`(() => {
      openCodexView('embassies');
      const root = document.getElementById('panelCodex');
      return { behind: (root.textContent.match(/Behind the Embassy/g) || []).length, total: __ATLAS__.state.codexMode };
    })()`);
    assert("embassies: 14 'Behind the Embassy' callouts visible", emb.behind === 14 && emb.total === 'embassies', emb);
    const guide = await ev(`(() => {
      openCodexView('locations', 'needs');
      const needs = Array.from(document.querySelectorAll('#panelCodex .loc-needs-card'));
      const badFooter = needs.filter(c => { const f = c.querySelector('.loc-scot-inline-footer'); return !f || !f.innerText.includes('Sharn: City of Towers'); }).length;
      setCodexLocationSub('communities');
      const enclaves = document.querySelectorAll('#panelCodex button[onclick*="setCommunitySpotlight"]').length;
      setCodexLocationSub('venues');
      const venues = Array.from(document.querySelectorAll('#panelCodex .loc-item-card'));
      return { needs: needs.length, badFooter, enclaves, venues: venues.length, venuesMissingScot: venues.filter(${SCOT_ATTR}).length };
    })()`);
    assert("visitor's guide: 11 Needs with 'Sharn: City of Towers' footers", guide.needs === 11 && guide.badFooter === 0, guide);
    assert("visitor's guide: 12 Enclaves", guide.enclaves === 12, guide);
    assert("visitor's guide: 210 Venues, 0 missing data-scot-ref", guide.venues === 210 && guide.venuesMissingScot === 0, guide);
    noErrors('codex');

    /* ---------------- 6. Minor modal ---------------- */
    console.log('6. Minor modal');
    await ev(`openLocationModal('callestan::The Cracked Mirror')`);
    await sleep(250);
    const minor = await ev(`(() => {
      const d = document.getElementById('locationDialog');
      const scot = d.querySelector('.loc-scot-ledger');
      return { open: ${modalOpen}, variant: d.getAttribute('data-variant'), title: document.getElementById('locModalTitle')?.textContent.trim(),
        scot: scot?.innerText.trim() || '', scotRef: scot?.getAttribute('data-scot-ref') || '', canon: d.querySelectorAll('.loc-canon-callout').length };
    })()`);
    assert('Cracked Mirror: data-variant="minor", SCoT citation, .loc-canon-callout present', minor.open && minor.variant === 'minor' && /Cracked Mirror/.test(minor.title) && minor.scot.includes('Sharn: City of Towers') && minor.scotRef && minor.canon >= 1, minor);
    await ev(`__setTheme('dark')`);
    await sleep(200);
    const minorDark = await ev(`({ dark: document.documentElement.classList.contains('dark-atlas'), open: ${modalOpen}, variant: document.getElementById('locationDialog').getAttribute('data-variant') })`);
    assert('minor modal survives light → dark theme switch', minorDark.dark && minorDark.open && minorDark.variant === 'minor', minorDark);
    await ev(`window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))`);
    await sleep(200);
    assert('Escape closes the minor modal', await ev(`document.getElementById('locationModal').classList.contains('hidden')`));
    await ev(`__setTheme('light'); openLocationModal('clifftop::The Drunken Dragon')`);
    await sleep(250);
    const dd = await ev(`(() => { const d = document.getElementById('locationDialog'); return { v: d.getAttribute('data-variant'), scot: d.querySelector('.loc-scot-ledger')?.innerText || '' }; })()`);
    assert('Drunken Dragon: minor variant with SCoT citation', dd.v === 'minor' && dd.scot.includes('Sharn: City of Towers'), dd);
    await ev(`closeLocationModal()`);
    noErrors('minor modal');

    /* ---------------- 7. Major modal (lazy chunk trigger) ---------------- */
    console.log('7. Major modal (lazy chunk)');
    await nav(BASE);
    assert('fresh load: locations-major chunk still not requested', !majorRequested(), cdp.requests);
    await ev(`(() => { __setTheme('light'); selectDistrict('university-district', true); openLocationModal('morgrave-university'); })()`);
    const loaded = await waitFor(`document.querySelectorAll('#locationDialog .loc-wing-card').length >= 5 && !document.querySelector('#locationDialog .loc-dossier-loading')`);
    assert('opening Morgrave University fetches the locations-major chunk', loaded && majorRequested(), cdp.requests.filter((u) => u.includes('assets/')));
    await sleep(300);
    const major = await ev(`(() => {
      const d = document.getElementById('locationDialog');
      const wings = Array.from(d.querySelectorAll('.loc-wing-card'));
      const wingText = wings.map(w => w.innerText).join(' ');
      const scot = d.querySelector('.loc-scot-ledger');
      const canon = d.querySelector('.loc-canon-callout');
      const cr = canon ? canon.getBoundingClientRect() : null;
      return {
        open: ${modalOpen}, variant: d.getAttribute('data-variant'), title: document.getElementById('locModalTitle')?.textContent.trim(),
        wings: wings.length, laretDezina: wingText.includes('Lareth Hall') && wingText.includes('Dezina Museum'),
        npcs: d.querySelectorAll('.loc-npc-mini').length, factions: d.querySelectorAll('.loc-major-rail .atlas-chip').length,
        canon: !!canon, canonVisible: !!cr && cr.width > 0 && cr.height > 0, canonTitle: canon?.innerText.toLowerCase().includes('canon notes') || false,
        scot: scot?.innerText.trim() || '', scotRef: scot?.getAttribute('data-scot-ref') || '',
        shareBtn: !!d.querySelector('[onclick*="copyLocationShareLink"]')
      };
    })()`);
    assert('Morgrave: data-variant="major", 5 wing plates (Lareth Hall & Dezina Museum)', major.open && major.variant === 'major' && /Morgrave University/.test(major.title) && major.wings === 5 && major.laretDezina, major);
    assert('Morgrave: 5 NPCs, 2 factions', major.npcs === 5 && major.factions === 2, major);
    assert('Morgrave: .loc-canon-callout visible ("Canon Notes")', major.canon && major.canonVisible && major.canonTitle, major);
    assert('Morgrave: SCoT pp. 68–72 citation', major.scot.includes('Sharn: City of Towers') && major.scot.includes('68–72') && major.scotRef, major);
    const scrollCanon = `(() => { const d = document.getElementById('locationDialog'); d.querySelector('.loc-canon-callout')?.scrollIntoView({ block: 'center' }); })()`;
    await ev(scrollCanon);
    await sleep(250);
    await cdp.screenshot('v2_03_major_modal_light.png');
    await ev(`document.querySelector('#locationDialog .loc-modal-body, #locationDialog')?.scrollTo?.(0, 0)`);
    const share = await ev(`(async () => {
      let captured = null;
      try { Object.defineProperty(navigator, 'clipboard', { value: { writeText: (t) => { captured = t; return Promise.resolve(); } }, configurable: true }); } catch (e) { /* ignore */ }
      const btn = document.querySelector('#locationDialog [onclick*="copyLocationShareLink"]');
      btn.click();
      await new Promise(r => setTimeout(r, 150));
      return { captured, label: btn.textContent.trim() };
    })()`);
    assert('copyLocationShareLink builds ?loc=morgrave-university (no dm=)', !!share.captured && share.captured.includes('loc=morgrave-university') && !share.captured.includes('dm=') && share.captured.includes('district='), share);
    await sleep(1800); // let the "Copied Link" feedback label revert before the dark hero shot
    await ev(`__setTheme('dark')`);
    await sleep(250);
    const majorDark = await ev(`(() => { const d = document.getElementById('locationDialog'); return { dark: document.documentElement.classList.contains('dark-atlas'), open: ${modalOpen}, variant: d.getAttribute('data-variant'), wings: d.querySelectorAll('.loc-wing-card').length, canon: d.querySelectorAll('.loc-canon-callout').length }; })()`);
    assert('major modal in Night Graphite dark: 5 wings + canon callout', majorDark.dark && majorDark.open && majorDark.variant === 'major' && majorDark.wings === 5 && majorDark.canon >= 1, majorDark);
    await ev(scrollCanon);
    await sleep(250);
    await cdp.screenshot('v2_04_major_modal_dark.png');
    await ev(`(() => { closeLocationModal(); __setTheme('light'); })()`);
    noErrors('major modal');

    /* ---------------- 8. Picker, synthesized items, spoofing guard, deep links ---------------- */
    console.log('8. Pin picker, synthesized items, spoofing guard, deep links');
    const picker = await ev(`(() => {
      openLocationByMapPin('clifftop', 'Drunken Dragon & Clifftop Guild');
      const d = document.getElementById('locationDialog');
      const res = { variant: d.getAttribute('data-variant'), options: d.querySelectorAll('.loc-picker-option').length };
      d.querySelector('.loc-picker-option').click();
      const back = document.querySelector('#locationDialog .loc-back-picker-btn');
      res.child = document.getElementById('locationDialog').getAttribute('data-variant');
      res.hasBack = !!back;
      if (back) back.click();
      res.returned = document.getElementById('locationDialog').getAttribute('data-variant');
      res.returnedOptions = document.querySelectorAll('#locationDialog .loc-picker-option').length;
      closeLocationModal();
      return res;
    })()`);
    assert('map pin → picker with 2 options → choose → .loc-back-picker-btn returns to picker', picker.variant === 'picker' && picker.options === 2 && picker.hasBack && ['major', 'minor'].includes(picker.child) && picker.returned === 'picker' && picker.returnedOptions === 2, picker);
    const synth = await ev(`(() => {
      const out = {};
      const litLedger = id => (document.querySelector('#locationDialog .loc-scot-ledger')?.innerText || '');
      selectDistrict('clifftop', true);
      const tower = Array.from(document.querySelectorAll('#panelDetail .loc-tower-pill')).find(b => /Breland Tower/.test(b.dataset.towerName || b.textContent)) || document.querySelector('#panelDetail .loc-tower-pill');
      tower.click();
      out.tower = { open: ${modalOpen}, title: document.getElementById('locModalTitle')?.textContent.trim(), scot: litLedger(), name: tower.dataset.towerName };
      closeLocationModal();
      const bld = Array.from(document.querySelectorAll('#panelDetail .loc-building-chip'))[0];
      bld.click();
      out.building = { open: ${modalOpen}, title: document.getElementById('locModalTitle')?.textContent.trim(), scot: litLedger(), name: bld.dataset.buildingName };
      closeLocationModal();
      return out;
    })()`);
    assert('Breland Tower census pill opens a synthesized modal with district SCoT citation', synth.tower.open && !!synth.tower.title && synth.tower.scot.includes('Sharn: City of Towers'), synth);
    assert('Building census chip opens a synthesized modal with district SCoT citation', synth.building.open && !!synth.building.title && synth.building.scot.includes('Sharn: City of Towers'), synth);
    const spoofApi = await ev(`[openTowerOrBuildingModal('building', 'clifftop', 'Arbitrary Spoof'), openLocationModal('building::clifftop::Arbitrary Spoof'), document.getElementById('locationModal').classList.contains('hidden')]`);
    assert('spoofed building::clifftop::Arbitrary Spoof rejected via API', spoofApi[0] === false && spoofApi[1] === false && spoofApi[2] === true, spoofApi);
    await nav(`${BASE}?loc=${encodeURIComponent('building::clifftop::Arbitrary Spoof')}`);
    assert('spoofed ?loc=building::clifftop::Arbitrary%20Spoof stays closed', await ev(`document.getElementById('locationModal').classList.contains('hidden')`));
    await nav(`${BASE}?loc=morgrave-university`);
    assert('?loc=morgrave-university auto-opens the Major modal', await waitFor(`${modalOpen} && document.getElementById('locationDialog').getAttribute('data-variant') === 'major' && document.querySelectorAll('#locationDialog .loc-wing-card').length === 5`), cdp.problems);
    await nav(`${BASE}?dm=1`);
    const legacy = await ev(`({ badge: !!document.getElementById('dmModeBadge'), dmClass: document.documentElement.classList.contains('dm-mode'), dmState: 'dmMode' in __ATLAS__.state, share: window.location.search })`);
    assert('legacy ?dm=1 is ignored (no badge / mode)', !legacy.badge && !legacy.dmClass && !legacy.dmState, legacy);
    noErrors('deep links');

    /* ---------------- 9. Folio & keyboard guard ---------------- */
    console.log('9. Folio & keyboard guard');
    await nav(BASE);
    const folios = await ev(`(() => {
      const out = {};
      for (const k of ['grand-tour', 'governance-law', 'visitors-life', 'embassies-shadows', 'history-goods-depths']) {
        openGazetteerVolume(k);
        out[k] = document.getElementById('folioContent').innerText.length;
      }
      return out;
    })()`);
    assert('all 5 curated folio volumes render', Object.keys(folios).length === 5 && Object.values(folios).every((n) => n > 500), folios);
    const keys = await ev(`(() => {
      const search = document.getElementById('searchInput');
      search.blur();
      openGazetteerVolume('grand-tour');
      window.dispatchEvent(new KeyboardEvent('keydown', { key: '/', bubbles: true, cancelable: true }));
      const folioGuard = document.activeElement !== search;
      closeFolioModal();
      openLocationModal('callestan::The Cracked Mirror');
      window.dispatchEvent(new KeyboardEvent('keydown', { key: '/', bubbles: true, cancelable: true }));
      const locGuard = document.activeElement !== search;
      closeLocationModal();
      window.dispatchEvent(new KeyboardEvent('keydown', { key: '/', bubbles: true, cancelable: true }));
      return { folioGuard, locGuard, freeFocus: document.activeElement === search };
    })()`);
    assert("'/' does not steal focus from #folioModal or #locationModal, but focuses search when free", keys.folioGuard && keys.locGuard && keys.freeFocus, keys);
    await ev(`(() => { document.getElementById('searchInput').blur(); clearFolio(); })()`);
    noErrors('folio');

    /* ---------------- 10. Mobile ---------------- */
    console.log('10. Mobile 390x844');
    // mobile:false on purpose: Chrome's `mobile:true` emulation inflates the layout viewport (innerWidth 397 /
    // innerHeight 858 even on an empty page), which would make every overflow check below vacuous.
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: false });
    await nav(BASE);
    const mobDefault = await ev(`({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, holidays: document.getElementById('holidaySelectMobile').options.length })`);
    assert('mobile default view: scrollWidth <= innerWidth', mobDefault.sw <= mobDefault.iw, mobDefault);
    await ev(`selectDistrict('dragon-towers', true)`);
    await sleep(300);
    const drawer = await ev(`({ open: __ATLAS__.state.drawerOpen, backdrop: !document.getElementById('drawerBackdrop').classList.contains('hidden'), holidays: document.getElementById('holidaySelectMobile').options.length, sw: document.documentElement.scrollWidth, iw: window.innerWidth })`);
    assert('mobile drawer opens with backdrop; #holidaySelectMobile has 16 options; no horizontal overflow', drawer.open && drawer.backdrop && drawer.holidays === 16 && drawer.sw <= drawer.iw, drawer);
    await cdp.screenshot('v2_mobile_drawer.png');
    const modalGeom = `(() => {
      const d = document.getElementById('locationDialog');
      const footer = d.querySelector('.loc-modal-footer'); const close = d.querySelector('.loc-modal-close');
      const f = footer && footer.getBoundingClientRect(); const c = close && close.getBoundingClientRect();
      return { open: ${modalOpen}, variant: d.getAttribute('data-variant'), docSw: document.documentElement.scrollWidth, iw: window.innerWidth,
        dlgSw: d.scrollWidth, dlgCw: d.clientWidth,
        footerVisible: !!f && f.height > 0 && f.bottom <= window.innerHeight + 2 && f.top >= 0,
        closeVisible: !!c && c.width > 0 && c.right <= window.innerWidth + 2 && c.top >= 0,
        footerButtonsInView: Array.from(d.querySelectorAll('.loc-modal-footer button')).every(b => b.getBoundingClientRect().bottom <= window.innerHeight && b.getBoundingClientRect().top >= 0), wings: d.querySelectorAll('.loc-wing-card').length };
    })()`;
    await ev(`(() => { if (__ATLAS__.state.drawerOpen) toggleDrawer(false); __setTheme('light'); openLocationModal('morgrave-university'); })()`);
    await waitFor(`document.querySelectorAll('#locationDialog .loc-wing-card').length >= 5`);
    await sleep(350);
    const mMajor = await ev(modalGeom);
    assert('mobile Major modal sheet: no overflow, footer + close visible', mMajor.open && mMajor.variant === 'major' && mMajor.wings === 5 && mMajor.docSw <= mMajor.iw && mMajor.dlgSw <= mMajor.dlgCw + 1 && mMajor.footerVisible && mMajor.closeVisible && mMajor.footerButtonsInView, mMajor);
    await cdp.screenshot('v2_05_mobile_major_modal.png');
    await ev(`(() => { closeLocationModal(); openLocationModal('clifftop::The Drunken Dragon'); })()`);
    await sleep(300);
    const mMinor = await ev(modalGeom);
    assert('mobile Minor modal sheet: no overflow, footer + close visible', mMinor.open && mMinor.variant === 'minor' && mMinor.docSw <= mMinor.iw && mMinor.dlgSw <= mMinor.dlgCw + 1 && mMinor.footerVisible && mMinor.closeVisible && mMinor.footerButtonsInView, mMinor);
    noErrors('mobile');

    console.log(`\nALL CHROME AUDITS PASSED: ${passed} assertions, 0 console errors, 0 uncaught exceptions.`);
    cdp.close();
  } finally {
    cleanup();
  }
}

main().catch((err) => {
  console.error('\n' + (err && err.message ? err.message : err));
  process.exit(1);
});
