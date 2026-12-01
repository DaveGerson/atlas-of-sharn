/* ==========================================================================
 * Atlas of Sharn — Gazetteer Folio (curated volumes, custom booklet, export)
 *
 * Five curated Gazetteer Volumes plus a custom folio of pinned quarters,
 * districts, powers and citizens. Renders the print-ready `#folioModal`,
 * exports Markdown (with a sandbox-safe clipboard fallback for Google Sites
 * iframes) and keeps the header badge count in sync. All canon is included:
 * NPC "Canon Notes & Intrigue" appear in both the booklet and the export.
 * ========================================================================== */

import type { District, FolioItemType, FolioState, GazetteerVolume, GazetteerVolumeKey, RegionName } from '../types/atlas';
import { DISTRICT_BY_ID } from '../data/districts';
import { REGION_LORE, WARD_STATS } from '../data/regions';
import { FACTION_BY_ID } from '../data/factions';
import { NPC_BY_ID } from '../data/npcs';
import { GAZETTEER_VOLUMES, GAZETTEER_VOLUME_KEYS } from '../data/gazetteers';
import { getLocationsByDistrict } from '../data/locations-index';
import { IS_EMBEDDED, getFolioTotal, saveFolioState, state } from '../state/store';
import { appHooks } from '../state/hooks';
import { esc, jsArg } from './location-modals';

const PRESET_BUTTONS: Record<string, GazetteerVolumeKey> = {
  presetBtnGrand: 'grand-tour',
  presetBtnLaw: 'governance-law',
  presetBtnVisitor: 'visitors-life',
  presetBtnEmbassies: 'embassies-shadows',
  presetBtnHistory: 'history-goods-depths',
};

const PRESET_LABELS: Record<GazetteerVolumeKey, string> = {
  'grand-tour': 'Grand Tour',
  'governance-law': 'I. Governance & Law',
  'visitors-life': 'II. Daily Life & Travel',
  'embassies-shadows': 'III. Embassies & Shadows',
  'history-goods-depths': 'IV. History & Markets',
};

const isVolumeKey = (key: string): key is GazetteerVolumeKey => (GAZETTEER_VOLUME_KEYS as string[]).includes(key);

function getActiveVolume(): GazetteerVolume | null {
  const key = state.folioVolume;
  return key !== 'custom' && isVolumeKey(key) ? GAZETTEER_VOLUMES[key] : null;
}

/** Drop ids that no longer resolve (stale storage, renamed records). */
function sanitizeFolio(folio: FolioState): FolioState {
  return {
    regions: folio.regions.filter((r) => Boolean(REGION_LORE[r])),
    districts: folio.districts.filter((id) => Boolean(DISTRICT_BY_ID[id])),
    factions: folio.factions.filter((id) => Boolean(FACTION_BY_ID[id])),
    npcs: folio.npcs.filter((id) => Boolean(NPC_BY_ID[id])),
  };
}

function rerenderFolioConsumers(): void {
  appHooks.renderDistrictDetail();
  appHooks.renderRegionLore();
  appHooks.renderCodex();
}

function isFolioModalOpen(): boolean {
  const modal = document.getElementById('folioModal');
  return Boolean(modal && !modal.classList.contains('hidden'));
}

export function updateFolioBadge(): void {
  const badge = document.getElementById('folioCountBadge');
  if (badge) badge.textContent = String(getFolioTotal(sanitizeFolio(state.folio)));
}

export function toggleFolioItem(type: FolioItemType, id: string): void {
  const list = state.folio[type] as string[] | undefined;
  if (!Array.isArray(list) || !id) return;
  const idx = list.indexOf(id);
  if (idx >= 0) list.splice(idx, 1);
  else list.push(id);
  saveFolioState();
  rerenderFolioConsumers();
  if (isFolioModalOpen()) renderFolioContent();
}

function syncPresetButtons(activeKey: string): void {
  for (const [bid, key] of Object.entries(PRESET_BUTTONS)) {
    const b = document.getElementById(bid);
    if (!b) continue;
    b.className = `${key === activeKey ? 'atlas-btn-accent' : 'atlas-btn'} px-2 py-1.5 text-[11px]`;
    b.setAttribute('aria-pressed', String(key === activeKey));
  }
}

export function loadGazetteerPreset(key: GazetteerVolumeKey): void {
  if (!isVolumeKey(key)) return;
  const vol = GAZETTEER_VOLUMES[key];
  state.folioVolume = key;
  state.folio = sanitizeFolio({
    regions: [...(vol.regions ?? [])],
    districts: [...vol.districts],
    factions: [...vol.factions],
    npcs: [...vol.npcs],
  });
  syncPresetButtons(key);
  saveFolioState();
  rerenderFolioConsumers();
  renderFolioContent();
}

export function openGazetteerVolume(key: GazetteerVolumeKey): void {
  loadGazetteerPreset(key);
  openFolioModal();
}

export function clearFolio(): void {
  state.folioVolume = 'custom';
  state.folio = { regions: [], districts: [], factions: [], npcs: [] };
  syncPresetButtons('custom');
  saveFolioState();
  rerenderFolioConsumers();
  renderFolioContent();
}

let folioOpener: HTMLElement | null = null;

export function openFolioModal(): void {
  const modal = document.getElementById('folioModal');
  if (!modal) return;
  if (modal.classList.contains('hidden')) {
    const active = document.activeElement as HTMLElement | null;
    folioOpener = active && active !== document.body ? active : null;
  }
  appHooks.hideSearchQuickJump();
  modal.classList.remove('hidden');
  syncPresetButtons(state.folioVolume);
  renderFolioContent();
}

export function closeFolioModal(): void {
  const modal = document.getElementById('folioModal');
  if (!modal || modal.classList.contains('hidden')) return;
  modal.classList.add('hidden');
  const opener = folioOpener;
  folioOpener = null;
  if (opener?.isConnected) {
    try {
      opener.focus({ preventScroll: true });
    } catch {
      opener.focus();
    }
  }
}

/* --------------------------------------------------------------------------
 * Booklet rendering
 * ------------------------------------------------------------------------ */

const removeBtn = (type: FolioItemType, id: string): string =>
  `<button type="button" onclick="toggleFolioItem('${type}', ${jsArg(id)})" class="no-print text-[10.5px] font-medium hover:underline" style="color: var(--danger-ink)">Remove</button>`;

function renderRegionCard(reg: RegionName): string {
  const l = REGION_LORE[reg];
  if (!l) return '';
  return `
    <div class="print-card atlas-card p-4 space-y-2">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h4 class="atlas-title font-bold text-base ink-primary">${esc(reg)}</h4>
          <div class="text-[11px] italic ink-secondary">&ldquo;${esc(l.tagline)}&rdquo;</div>
        </div>
        ${removeBtn('regions', reg)}
      </div>
      <div class="text-[11px] ink-secondary"><strong class="ink-primary">Population &amp; Elevation:</strong> ${esc(l.population)} &middot; ${esc(l.elevation)}</div>
      <p class="text-[11px] ink-secondary leading-relaxed">${esc(l.architecture)}</p>
      <p class="text-[11px] ink-secondary leading-relaxed"><strong class="ink-primary">Politics:</strong> ${esc(l.politics)}</p>
      <ul class="text-[10.5px] ink-secondary list-disc list-inside space-y-0.5">${(l.canonNotes ?? []).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
    </div>`;
}

function renderDistrictCard(d: District): string {
  const ws = WARD_STATS[d.ward];
  const venues = getLocationsByDistrict(d.id);
  return `
    <div class="print-card atlas-card p-4 space-y-2">
      <div class="flex items-start justify-between gap-2">
        <div>
          <div class="atlas-eyebrow">${esc(d.region)} &middot; ${esc(d.ward)}${ws ? ` &middot; Pop ${esc(ws.population)}` : ''}</div>
          <h4 class="atlas-title font-bold text-base ink-primary">${esc(d.name)} <span class="font-sans ink-secondary font-normal text-xs">&mdash; ${esc(d.districtType || d.type)}</span></h4>
        </div>
        ${removeBtn('districts', d.id)}
      </div>
      <p class="text-[11.5px] ink-primary leading-relaxed">${esc(d.blurb || d.desc)}</p>
      ${d.firstImpression ? `<p class="atlas-quote text-[11px] leading-relaxed">&ldquo;${esc(d.firstImpression)}&rdquo;</p>` : ''}
      ${d.buildings.length ? `<div class="text-[10.5px] ink-secondary"><strong class="ink-primary">Buildings Census:</strong> ${esc(d.buildings.join('; '))}</div>` : ''}
      ${d.namedTowers.length ? `<div class="text-[10.5px] ink-secondary"><strong class="ink-primary">Named Towers &amp; Shafts:</strong> ${esc(d.namedTowers.join(', '))}</div>` : ''}
      ${
        venues.length
          ? `<div class="space-y-1 pt-1">${venues
              .map(
                (v) =>
                  `<div class="text-[10.5px] ink-secondary"><strong class="ink-primary">${esc(v.name)}</strong>${v.tier === 'major' ? ' <span class="atlas-mono text-[9px] ink-accent">MAJOR</span>' : ''} (<em>${esc(v.subtitle)}</em>): ${esc(v.summary)} <span class="atlas-mono text-[9.5px] ink-muted">${esc(v.scotRef?.shortLabel ?? '')}</span></div>`,
              )
              .join('')}</div>`
          : ''
      }
      ${d.loreNotes ? `<div class="text-[10.5px] pt-1" style="color: var(--accent-ink)"><strong class="ink-primary">Local Ways &amp; History:</strong> ${esc(d.loreNotes)}</div>` : ''}
      ${d.scotRef ? `<div class="atlas-mono text-[9.5px] ink-muted">${esc(d.scotRef.label)}</div>` : ''}
    </div>`;
}

export function renderFolioContent(): void {
  const box = document.getElementById('folioContent');
  if (!box) return;
  const vol = getActiveVolume();
  const folio = sanitizeFolio(state.folio);
  const total = getFolioTotal(folio);

  if (total === 0 && !vol) {
    box.innerHTML = `
      <div class="text-center py-10 space-y-4">
        <div class="atlas-title font-bold text-lg ink-primary">Choose a Curated Gazetteer or Pin Your Own</div>
        <p class="text-[12px] ink-secondary max-w-lg mx-auto leading-relaxed">
          Open any pre-assembled city compendium below&mdash;ready to read, export to Markdown, or print cleanly&mdash;or click <strong class="ink-primary">+ Folio</strong> on any District, Quarter, Faction, or Citizen to assemble a custom booklet.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-2 pt-1">
          ${GAZETTEER_VOLUME_KEYS.map(
            (k, i) =>
              `<button type="button" onclick="loadGazetteerPreset(${jsArg(k)})" class="${i === 0 ? 'atlas-btn-accent' : 'atlas-btn'} px-3.5 py-2 text-xs">${esc(PRESET_LABELS[k] ?? GAZETTEER_VOLUMES[k].title)}</button>`,
          ).join('')}
        </div>
      </div>`;
    return;
  }

  const volHtml = vol
    ? `
    <section class="space-y-3 pb-4" style="border-bottom: 1px solid var(--border-subtle)">
      <div class="pb-2" style="border-bottom: 1px solid var(--accent-border)">
        <div class="atlas-eyebrow" style="color: var(--accent)">Curated Reference Compendium</div>
        <p class="text-[11.5px] ink-secondary mt-1">${esc(vol.subtitle)}</p>
      </div>
      ${
        vol.sections.length
          ? `<div class="space-y-3">${vol.sections
              .map(
                (sec) => `
        <div class="print-card atlas-card p-4 space-y-2">
          <h3 class="atlas-eyebrow" style="color: var(--accent-ink)">${esc(sec.heading)}</h3>
          <ul class="space-y-1.5 text-[11.5px] ink-primary leading-relaxed list-disc list-inside">${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        </div>`,
              )
              .join('')}</div>`
          : ''
      }
    </section>`
    : '';

  const regHtml = folio.regions.map(renderRegionCard).join('');
  const distHtml = folio.districts.map((id) => renderDistrictCard(DISTRICT_BY_ID[id])).join('');
  const facHtml = folio.factions
    .map((id) => {
      const f = FACTION_BY_ID[id];
      const hq = DISTRICT_BY_ID[f.hqDistrictId];
      return `
      <div class="print-card atlas-card p-3.5 space-y-1.5">
        <div class="flex items-start justify-between gap-2">
          <h4 class="atlas-title font-bold text-sm ink-primary">${esc(f.name)} <span class="font-sans ink-secondary font-normal text-[11px]">(${esc(f.category)} &middot; HQ: ${esc(hq ? hq.name : f.hqDistrictId)})</span></h4>
          ${removeBtn('factions', f.id)}
        </div>
        <p class="text-[11px] ink-secondary leading-relaxed">${esc(f.summary)}</p>
        <p class="text-[10.5px] ink-muted"><strong class="ink-secondary">Operations &amp; Intrigue:</strong> ${esc(f.operations)}</p>
        ${f.page ? `<div class="atlas-mono text-[9.5px] ink-muted">${esc(f.page)}</div>` : ''}
      </div>`;
    })
    .join('');
  const npcHtml = folio.npcs
    .map((id) => {
      const n = NPC_BY_ID[id];
      const d = DISTRICT_BY_ID[n.districtId];
      return `
      <div class="print-card atlas-card p-3.5 space-y-1">
        <div class="flex items-start justify-between gap-2">
          <h4 class="font-semibold text-xs ink-primary">${esc(n.name)} <span class="ink-secondary font-normal">&mdash; ${esc(n.title)}</span></h4>
          ${removeBtn('npcs', n.id)}
        </div>
        <div class="atlas-mono text-[10.5px]" style="color: var(--accent-ink)">${esc(n.statline)} &middot; ${esc(n.location)} (${esc(d ? d.name : n.districtId)})</div>
        <p class="text-[11px] ink-secondary">${esc(n.summary)}</p>
        ${
          n.canonNote
            ? `<div class="atlas-callout callout-danger p-2 text-[10.5px] ink-secondary"><strong class="atlas-eyebrow ink-danger block mb-0.5">Canon Notes &amp; Intrigue</strong>${esc(n.canonNote)}</div>`
            : ''
        }
      </div>`;
    })
    .join('');

  box.innerHTML = `
    <div class="pb-3" style="border-bottom: 1px solid var(--border-subtle)">
      <h1 class="atlas-title font-bold text-xl ink-primary">${esc(vol ? vol.title : 'The Archival Gazetteer of Sharn')}</h1>
      <p class="atlas-mono text-[11px] ink-muted mt-0.5">Living-City Gazetteer &middot; ${folio.regions.length} Quarters, ${folio.districts.length} Districts, ${folio.factions.length} Powers, ${folio.npcs.length} Citizens</p>
    </div>
    ${volHtml}
    ${regHtml ? `<section class="space-y-2.5"><h3 class="atlas-eyebrow">Quarters &amp; Regional Architecture</h3>${regHtml}</section>` : ''}
    ${distHtml ? `<section class="space-y-2.5"><h3 class="atlas-eyebrow">Featured Neighborhoods, Towers &amp; Landmarks</h3>${distHtml}</section>` : ''}
    ${facHtml ? `<section class="space-y-2"><h3 class="atlas-eyebrow">Civic, Guild, Faith &amp; Shadow Powers</h3>${facHtml}</section>` : ''}
    ${npcHtml ? `<section class="space-y-2"><h3 class="atlas-eyebrow">Notable Citizens of Sharn</h3>${npcHtml}</section>` : ''}`;
}

/* --------------------------------------------------------------------------
 * Markdown export
 * ------------------------------------------------------------------------ */

export function buildFolioMarkdown(): string {
  const vol = getActiveVolume();
  const folio = sanitizeFolio(state.folio);
  const lines: string[] = [`# ${vol ? vol.title : 'Archival Gazetteer of Sharn'}`, ''];

  if (vol) {
    lines.push(`*${vol.subtitle}*`, '');
    for (const sec of vol.sections) {
      lines.push(`## ${sec.heading}`, '');
      sec.bullets.forEach((b) => lines.push(`- ${b}`));
      lines.push('');
    }
  }

  if (folio.regions.length) {
    lines.push('## Quarters of Sharn', '');
    for (const reg of folio.regions) {
      const l = REGION_LORE[reg];
      lines.push(
        `### ${reg}`,
        `*${l.tagline}*`,
        '',
        `- **Population:** ${l.population}`,
        `- **Elevation:** ${l.elevation}`,
        `- **Architecture:** ${l.architecture}`,
        `- **Politics:** ${l.politics}`,
      );
      (l.canonNotes ?? []).forEach((c) => lines.push(`- **Note:** ${c}`));
      lines.push('');
    }
  }

  if (folio.districts.length) {
    lines.push('## Districts, Towers & Landmarks', '');
    for (const id of folio.districts) {
      const d = DISTRICT_BY_ID[id];
      lines.push(`### ${d.name} (${d.region} — ${d.ward})`, d.blurb || d.desc, '');
      if (d.firstImpression) lines.push(`> "${d.firstImpression}"`, '');
      lines.push(`- **District Type:** ${d.districtType || d.type}`);
      if (d.buildings.length) lines.push(`- **Buildings Census:** ${d.buildings.join('; ')}`);
      if (d.namedTowers.length) lines.push(`- **Named Towers:** ${d.namedTowers.join(', ')}`);
      getLocationsByDistrict(id).forEach((v) =>
        lines.push(`- **${v.name}** (${v.subtitle}): ${v.summary}${v.scotRef ? ` *(${v.scotRef.shortLabel})*` : ''}`),
      );
      if (d.loreNotes) lines.push(`- **Local History:** ${d.loreNotes}`);
      if (d.scotRef) lines.push(`- **Source:** ${d.scotRef.label}`);
      lines.push('');
    }
  }

  if (folio.factions.length) {
    lines.push('## Powers & Organizations', '');
    for (const id of folio.factions) {
      const f = FACTION_BY_ID[id];
      lines.push(`### ${f.name} (${f.category})`, f.summary, `- **Operations & Intrigue:** ${f.operations}`);
      if (f.page) lines.push(`- **Source:** ${f.page}`);
      lines.push('');
    }
  }

  if (folio.npcs.length) {
    lines.push('## Notable Citizens', '');
    for (const id of folio.npcs) {
      const n = NPC_BY_ID[id];
      lines.push(`- **${n.name}** — ${n.title} (${n.statline}; ${n.location}): ${n.summary}`);
      if (n.canonNote) lines.push(`  - *Canon Notes & Intrigue:* ${n.canonNote}`);
    }
    lines.push('');
  }
  return lines.join('\n');
}

export function downloadFolioMarkdown(): void {
  const md = buildFolioMarkdown();
  try {
    if (!IS_EMBEDDED && typeof Blob !== 'undefined' && typeof URL.createObjectURL === 'function') {
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = state.folioVolume && state.folioVolume !== 'custom' ? `Sharn_${state.folioVolume}.md` : 'Sharn_City_Gazetteer.md';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      return;
    }
  } catch {
    /* fall through to the sandbox fallback */
  }

  // Google Sites sandbox fallback: copy to clipboard + reveal a selectable Markdown card.
  try {
    navigator.clipboard?.writeText(md).catch(() => undefined);
  } catch {
    /* clipboard blocked */
  }
  const box = document.getElementById('folioContent');
  if (!box) return;
  document.getElementById('mdFallbackBox')?.remove();
  const wrap = document.createElement('div');
  wrap.id = 'mdFallbackBox';
  wrap.className = 'atlas-callout callout-info p-3 space-y-2 mb-3';
  wrap.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <span class="atlas-eyebrow ink-info">Markdown Export Ready (Embedded Mode Fallback)</span>
      <button type="button" data-md-close class="atlas-btn px-2 py-0.5 text-[10px]">Close</button>
    </div>
    <textarea readonly class="atlas-input w-full h-36 p-2 atlas-mono text-[10.5px]" aria-label="Folio Markdown export"></textarea>`;
  const ta = wrap.querySelector('textarea');
  if (ta) {
    ta.value = md;
    ta.addEventListener('click', () => ta.select());
  }
  wrap.querySelector('[data-md-close]')?.addEventListener('click', () => wrap.remove());
  box.insertBefore(wrap, box.firstChild);
}
