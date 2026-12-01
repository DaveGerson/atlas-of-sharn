# Deploying *Atlas of Sharn* to Google Sites

## Live Now: Embed in Google Sites

The **Atlas of Sharn** is published and live on GitHub Pages (**`DaveGerson/atlas-of-sharn`**):

- **Main Google Sites Embed URL (Recommended — By URL):**
  `https://davegerson.github.io/atlas-of-sharn/?embed=1`
- **Standalone Browser URL:**
  `https://davegerson.github.io/atlas-of-sharn/`

### 3-Step Google Sites Setup
1. Open your Google Site editor and choose a page (recommended: create a new page and switch layout to **Full page embed**, or insert a wide full-width section at `~850px` tall).
2. Click **Insert → Embed → By URL** and paste `https://davegerson.github.io/atlas-of-sharn/?embed=1` *(or choose **Embed code** and paste [`google_sites_embed_snippet.html`](./google_sites_embed_snippet.html))*.
3. Click **Whole page** (when available) and **Publish**.

### View-Specific Google Sites Embed URLs
* **Sharn Transit Map:** `https://davegerson.github.io/atlas-of-sharn/?view=metro&embed=1`
* **Plateau Map:** `https://davegerson.github.io/atlas-of-sharn/?view=map&embed=1`
* **Skyline Cutaway:** `https://davegerson.github.io/atlas-of-sharn/?view=elevation&embed=1`
* **Power Web:** `https://davegerson.github.io/atlas-of-sharn/?view=web&embed=1`
* **Dark Graphite Default:** Append `&theme=dark` (e.g., `https://davegerson.github.io/atlas-of-sharn/?view=elevation&theme=dark&embed=1`)
* **Direct District Link Example:** `https://davegerson.github.io/atlas-of-sharn/?view=map&district=twelve-pillars&embed=1`

---

Google Sites places raw `Insert → Embed → Embed Code` fragments inside constrained, opaque-origin sandboxes that can clip tall canvases and restrict persistent browser storage or file downloads. The **Atlas of Sharn** is a Vite-built static site (`dist/`: `index.html` + hashed `assets/`), so it must be **hosted over HTTPS** and embedded **by URL**; it cannot be pasted into Google Sites as a single HTML file.

---

## Hosting: GitHub Actions → GitHub Pages (Recommended, Automatic)

Every push to `main` runs [`.github/workflows/deploy-pages.yml`](./.github/workflows/deploy-pages.yml): `npm ci` → `npm run typecheck` → `npm run validate` → `npm run build` → upload `dist/` → deploy. The build uses relative asset paths (`base: './'`), so the same output works at `https://davegerson.github.io/atlas-of-sharn/`, on `vite preview`, and inside the Google Sites iframe.

**One-time repository setup:** GitHub → **Settings → Pages → Build and deployment → Source: GitHub Actions**. After that, nothing is deployed by hand. Verify a release with:

```bash
gh run list --workflow deploy-pages.yml --limit 1
curl -sI https://davegerson.github.io/atlas-of-sharn/ | head -n 5
```

**Other static hosts (Netlify, Cloudflare Pages):** run `npm ci && npm run build` and publish the **`dist/`** folder (not the repository root, and not the source `index.html`, which references `/src/main.ts`).

## Google Sites Embed (`?embed=1` iframe)

Follow the **3-Step Google Sites Setup** above. For a dedicated canvas, use a **Full Page Embed** layout with the `?embed=1` URL, or paste [`google_sites_embed_snippet.html`](./google_sites_embed_snippet.html) into **Insert → Embed → Embed Code** (it wraps the same URL in an `<iframe>`).

The embed contract is unchanged by the Vite migration: same URL, same `?embed=1` and query parameters, same iframe snippet. Pages embedded **By URL** pick up each deployment automatically within ~1–2 minutes; no re-embedding is needed.

### Multi-Page Google Sites Deep Links
You can also embed **focused views** across separate Google Sites sub-pages using query parameters:
- **Transit Map:** `?view=metro&embed=1`
- **Plateau Map:** `?view=map&embed=1`
- **Skyline Cutaway:** `?view=elevation&embed=1`
- **Power Web:** `?view=web&embed=1`
- **Feature a Specific District:** `?view=map&district=twelve-pillars&embed=1`
- **Night Graphite Theme:** `&theme=dark`

---

## Archived: Google Apps Script Web App Mirror

> **Archived. Not supported by the Vite build.** The former recipe pasted the single-file `index.html` into an Apps Script HTML file. The current `index.html` is a shell that loads `/src/main.ts`, hashed CSS/JS assets, and a lazy `locations-major-*.js` chunk, so a copy-paste of one file renders a blank page. [`apps_script/`](./apps_script/) is kept only for history. Use the GitHub Pages URL with `?embed=1` instead.

---

## Built-In Google Sites Sandbox Protections

* **Safe Storage Fallback:** `safeStorageGet` / `safeStorageSet` catch `SecurityError` in strict sandboxed iframes and fall back transparently to in-memory state.
* **Embedded Viewport Layout:** `?embed=1` (or automatic `window.self !== window.top` detection) enables compact header framing and locks outer scrollbars cleanly inside `100vh`.
* **Markdown Export Resilience:** When a sandboxed iframe blocks `<a download>`, clicking **Export .MD** automatically copies the Gazetteer Markdown and reveals a selectable copy box.
* **Stand-Alone Pop-Out:** In embedded HTTP(S) mode, an inconspicuous `↗` button appears next to the theme toggle to pop out a full browser tab at the current view and district.
