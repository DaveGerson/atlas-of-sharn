/* ==========================================================================
 * Atlas of Sharn — DOM/SVG helpers, editorial theme controller & tooltips
 * ========================================================================== */

import type { District, MapVertex, ThemeName } from '../types/atlas';
import { CLASS_COLORS, REGION_META, WATCH_COLORS } from '../data/regions';
import { safeStorageSet, state, THEME_STORAGE_KEY } from '../state/store';
import { appHooks } from '../state/hooks';

export const SVG_NS = 'http://www.w3.org/2000/svg';

/** Attribute bag for `el()`. Numbers are stringified. */
export type SvgAttrs = Record<string, string | number>;

/** Create an SVG element, set attributes, and optionally append it to `parent`. */
export function el<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: SvgAttrs = {},
  parent: Element | null = null,
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (parent) parent.appendChild(node);
  return node;
}

export function escapeHtml(str: unknown): string {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Arithmetic centroid of a plateau-map polygon. */
export function getCentroid(pts: readonly MapVertex[]): MapVertex {
  let x = 0;
  let y = 0;
  pts.forEach((p) => {
    x += p[0];
    y += p[1];
  });
  return [x / pts.length, y / pts.length];
}

/** District fill for the active lens (quarter, social standing, or watch). */
export function getDistrictColor(d: District): string {
  if (state.lens === 'class') return CLASS_COLORS[d.social] || '#78736a';
  if (state.lens === 'watch') return WATCH_COLORS[d.watch] || '#78736a';
  return REGION_META[d.region].color;
}

/* --------------------------------------------------------------------------
 * Theme tokens
 * ------------------------------------------------------------------------ */

export interface ThemeTokens {
  isDark: boolean;
  canvasBg: string;
  waterFill: string;
  waterStroke: string;
  waterLabel: string;
  landFill: string;
  landStroke: string;
  zoneFill: string;
  zoneStroke: string;
  skyBg: string;
  skyStroke: string;
  skyText: string;
  cotdBg: string;
  cotdStroke: string;
  cotdText: string;
  cogsBg: string;
  cogsStroke: string;
  cogsText: string;
  keyBg: string;
  keyStroke: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  cardFill: string;
  cardFocusFill: string;
  cardStroke: string;
  pinBg: string;
  lineCasing: string;
  bridgeCasing: string;
  bridgeStroke: string;
  hubFill: string;
  hubStroke: string;
  labelHalo: string;
  ally: string;
  rival: string;
  allyText: string;
  rivalText: string;
}

const DARK_TOKENS: ThemeTokens = {
  isDark: true,
  canvasBg: '#141417',
  waterFill: '#13222e',
  waterStroke: '#284a62',
  waterLabel: '#60a5c7',
  landFill: '#1c1c21',
  landStroke: '#383842',
  zoneFill: '#1a1a1f',
  zoneStroke: '#2d2d35',
  skyBg: '#13222e',
  skyStroke: '#2b5f80',
  skyText: '#7dd3fc',
  cotdBg: '#1d1d22',
  cotdStroke: '#484854',
  cotdText: '#b8b4ab',
  cogsBg: '#1d130f',
  cogsStroke: '#c2410c',
  cogsText: '#fdba74',
  keyBg: '#1b1b20',
  keyStroke: '#34343e',
  textPrimary: '#f2f0ea',
  textSecondary: '#c0bcb3',
  textMuted: '#8a857c',
  accent: '#d1a45c',
  cardFill: '#1c1c21',
  cardFocusFill: '#27262d',
  cardStroke: '#35353f',
  pinBg: '#1c1c21',
  lineCasing: '#101012',
  bridgeCasing: '#141417',
  bridgeStroke: '#73706a',
  hubFill: '#f2f0ea',
  hubStroke: '#101012',
  labelHalo: 'rgba(12,12,14,0.85)',
  ally: '#10b981',
  rival: '#f43f5e',
  allyText: '#6ee7b7',
  rivalText: '#fda4af',
};

const LIGHT_TOKENS: ThemeTokens = {
  isDark: false,
  canvasBg: '#f8f6f1',
  waterFill: '#dce8ef',
  waterStroke: '#adc7d7',
  waterLabel: '#3b6d8a',
  landFill: '#ede9df',
  landStroke: '#c4bdb0',
  zoneFill: '#f1ede4',
  zoneStroke: '#d8d2c6',
  skyBg: '#eaf4fa',
  skyStroke: '#7db8da',
  skyText: '#0369a1',
  cotdBg: '#eceae4',
  cotdStroke: '#a8a29e',
  cotdText: '#57534e',
  cogsBg: '#231612',
  cogsStroke: '#c2410c',
  cogsText: '#fdba74',
  keyBg: '#ffffff',
  keyStroke: '#d6d1c6',
  textPrimary: '#171614',
  textSecondary: '#4a463f',
  textMuted: '#78736a',
  accent: '#9a671f',
  cardFill: '#ffffff',
  cardFocusFill: '#faf6ee',
  cardStroke: '#d8d3c8',
  pinBg: '#ffffff',
  lineCasing: '#f8f6f1',
  bridgeCasing: '#f8f6f1',
  bridgeStroke: '#948f85',
  hubFill: '#ffffff',
  hubStroke: '#171614',
  labelHalo: 'rgba(20,18,15,0.78)',
  ally: '#059669',
  rival: '#dc2626',
  allyText: '#065f46',
  rivalText: '#991b1b',
};

/** SVG palette for the active theme. */
export function getThemeTokens(): ThemeTokens {
  return state.theme === 'dark' ? DARK_TOKENS : LIGHT_TOKENS;
}

interface GradientStop {
  color?: string;
  opacity?: string;
}

/** Recolor the shared `<defs>` gradients (`waterGrad`, `magmaGrad`, `cloudGrad`). */
export function applyThemeToSvgDefs(): void {
  const isDark = state.theme === 'dark';
  const setStops = (id: string, stops: GradientStop[]): void => {
    const grad = document.getElementById(id);
    if (!grad) return;
    const els = grad.querySelectorAll('stop');
    stops.forEach((st, i) => {
      const stopEl = els[i];
      if (!stopEl) return;
      if (st.color) stopEl.setAttribute('stop-color', st.color);
      if (st.opacity !== undefined) stopEl.setAttribute('stop-opacity', st.opacity);
    });
  };
  setStops('waterGrad', isDark ? [{ color: '#152938' }, { color: '#101820' }] : [{ color: '#dce8ef' }, { color: '#e9eef2' }]);
  setStops(
    'magmaGrad',
    isDark
      ? [{ color: '#5c2112' }, { color: '#26110b' }, { color: '#111012' }]
      : [{ color: '#4d1b0f' }, { color: '#26130e' }, { color: '#181412' }],
  );
  setStops(
    'cloudGrad',
    isDark
      ? [
          { color: '#38bdf8', opacity: '0.24' },
          { color: '#0c4a6e', opacity: '0.12' },
          { color: '#141417', opacity: '0' },
        ]
      : [
          { color: '#0284c7', opacity: '0.16' },
          { color: '#0284c7', opacity: '0.06' },
          { color: '#f8f6f1', opacity: '0' },
        ],
  );
}

const SUN_ICON =
  '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77"/></svg>';
const MOON_ICON =
  '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

/**
 * Switch theme, persist it, recolor SVG defs, and (by default) re-render the
 * four SVG views through `appHooks`.
 */
export function applyTheme(theme: ThemeName | string, rerender = true): void {
  const next: ThemeName = theme === 'dark' ? 'dark' : 'light';
  state.theme = next;
  const isDark = next === 'dark';
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.classList.toggle('dark-atlas', isDark);
  }
  const btn = document.getElementById('btnThemeToggle');
  if (btn) {
    btn.title = isDark ? 'Switch to Daylight Paper Theme' : 'Switch to Dark Graphite Theme';
    btn.innerHTML = isDark ? SUN_ICON : MOON_ICON;
  }
  safeStorageSet(THEME_STORAGE_KEY, next);
  applyThemeToSvgDefs();
  if (rerender) {
    appHooks.renderMetroMap();
    appHooks.renderPlateauMap();
    appHooks.renderElevationView();
    appHooks.renderPowerWeb();
  }
}

export function toggleTheme(): void {
  applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
}

/* --------------------------------------------------------------------------
 * Hover tooltip (#hoverTooltip)
 * ------------------------------------------------------------------------ */

/** Pointer-ish event with client coordinates (mouse, pointer, or synthetic). */
export interface ClientPoint {
  clientX: number;
  clientY: number;
}

function getTooltipEl(): HTMLElement | null {
  return document.getElementById('hoverTooltip');
}

/** District hover card used by the metro map, plateau map, and cutaway. */
export function showTooltip(d: District, e: ClientPoint): void {
  const tip = getTooltipEl();
  if (!tip) return;
  const meta = REGION_META[d.region];
  const blurb = d.blurb || d.desc;
  tip.innerHTML = `
    <div class="flex items-center gap-1.5 mb-0.5">
      <span class="line-bullet w-4 h-4 text-[9px]" style="background:${meta.color}; color:${meta.textCol}">${meta.code}</span>
      <strong class="ink-primary text-xs font-semibold">${escapeHtml(d.name)}</strong>
    </div>
    <div class="text-[10.5px] ink-muted">${escapeHtml(d.ward)} &middot; ${escapeHtml(d.type)}</div>
    <div class="text-[10.5px] mt-1 flex items-center gap-2 font-medium">
      <span style="color:${CLASS_COLORS[d.social]}">${escapeHtml(d.social)}</span>
      <span class="ink-muted">&middot;</span>
      <span style="color:${WATCH_COLORS[d.watch]}">Watch: ${escapeHtml(d.watch)}</span>
    </div>
    <div class="text-[10.5px] ink-secondary leading-snug mt-1.5 pt-1 hairline-t" style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${escapeHtml(blurb)}</div>
  `;
  tip.classList.remove('hidden');
  moveTooltip(e);
}

/** Show arbitrary pre-escaped HTML in the hover tooltip. */
export function showTooltipHtml(html: string, e: ClientPoint): void {
  const tip = getTooltipEl();
  if (!tip) return;
  tip.innerHTML = html;
  tip.classList.remove('hidden');
  moveTooltip(e);
}

export function moveTooltip(e: ClientPoint): void {
  const tip = getTooltipEl();
  if (!tip || tip.classList.contains('hidden')) return;
  const w = tip.offsetWidth || 290;
  const h = tip.offsetHeight || 130;
  const x = Math.max(8, Math.min(window.innerWidth - w - 12, e.clientX + 14));
  const y = Math.max(8, Math.min(window.innerHeight - h - 12, e.clientY + 14));
  tip.style.left = `${x}px`;
  tip.style.top = `${y}px`;
}

export function hideTooltip(): void {
  const tip = getTooltipEl();
  if (tip) tip.classList.add('hidden');
}

/** Global listeners that dismiss stale tooltips (scroll, blur, leave, Escape, stray hover). */
export function initTooltipGuards(): void {
  ['elevationSvg', 'webSvg', 'metroSvg', 'sharnMapSvg', 'viewElevation', 'viewWeb'].forEach((id) => {
    const node = document.getElementById(id);
    if (node) node.addEventListener('mouseleave', hideTooltip);
  });
  ['viewElevation', 'viewWeb'].forEach((id) => {
    const sec = document.getElementById(id);
    if (sec) sec.addEventListener('scroll', hideTooltip, { passive: true, capture: true });
  });
  window.addEventListener('scroll', hideTooltip, { passive: true, capture: true });
  window.addEventListener('blur', hideTooltip);
  if (document.documentElement) {
    document.documentElement.addEventListener('mouseleave', hideTooltip);
  }
  document.addEventListener('pointerdown', hideTooltip, { capture: true });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') hideTooltip();
  });
  ['elevationSvg', 'webSvg'].forEach((id) => {
    const svgEl = document.getElementById(id);
    if (!svgEl) return;
    svgEl.addEventListener('mousemove', (e) => {
      const tip = getTooltipEl();
      if (!tip || tip.classList.contains('hidden')) return;
      const target = e.target instanceof Element ? e.target : null;
      const hit = target ? target.closest('[data-district-id], .web-node, .web-edge-hit, .web-edge-pill') : null;
      if (!hit) hideTooltip();
    });
  });
}
