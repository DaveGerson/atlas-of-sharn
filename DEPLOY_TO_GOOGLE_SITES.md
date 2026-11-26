# Deploying *Atlas of Sharn* to Google Sites

## Live Now — Paste Into Google Sites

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

Google Sites places raw `Insert → Embed → Embed Code` fragments inside constrained, opaque-origin sandboxes that can clip tall canvases and restrict persistent browser storage or file downloads. The **Atlas of Sharn** is engineered to thrive cleanly inside Google Sites via either of two zero-cost deployment paths.

---

## Option 1 (Recommended — 2 Minutes): Static Web Host + Google Sites Full-Page Embed

Hosting `index.html` on **GitHub Pages**, **Netlify Drop**, or **Cloudflare Pages** gives the Atlas a stable HTTPS origin—making deep links, copy-link, Markdown downloads, and theme preference persistence work smoothly.

1. Upload [`index.html`](./index.html) (or push this `deploy_google_sites/` folder) to your static host:
   - **Netlify Drop:** Drag the `deploy_google_sites/` folder onto `https://app.netlify.com/drop` and copy the generated `https://...netlify.app/` URL.
   - **GitHub Pages:** Commit `deploy_google_sites/index.html` into a repo's root or `/docs` folder and enable **Settings → Pages**.
2. Open your **Google Site** editor:
   - **Best Experience (Dedicated Full-Page Canvas):** Create a new page → change **Layout** to **Full Page Embed** (or drag a wide section embed across all 12 columns, `~850px` tall) → paste your hosted URL with `?embed=1` appended:
     `https://your-site.example/?embed=1`
   - **Or paste** [`google_sites_embed_snippet.html`](./google_sites_embed_snippet.html) into **Insert → Embed → Embed Code**, replacing `YOUR_HOSTED_ATLAS_URL`.

### Multi-Page Google Sites Deep Links
You can also embed **focused views** across separate Google Sites sub-pages using query parameters:
- **Transit Map:** `?view=metro&embed=1`
- **Plateau Map:** `?view=map&embed=1`
- **Skyline Cutaway:** `?view=elevation&embed=1`
- **Power Web:** `?view=web&embed=1`
- **Feature a Specific District:** `?view=map&district=twelve-pillars&embed=1`
- **Night Graphite Theme:** `&theme=dark`

---

## Option 2 (100% Google-Native): Google Apps Script Web App

Zero external hosting required—everything runs directly under your Google account:

1. Visit `https://script.google.com` and click **New Project**.
2. Replace `Code.gs` with the contents of [`apps_script/Code.gs`](./apps_script/Code.gs).
3. Click **+** next to **Files** → **HTML** → name it exact-case **`Index`** → paste the full contents of [`index.html`](./index.html).
4. *(Optional)* In **Project Settings**, check **Show "appsscript.json" manifest file**, then match [`apps_script/appsscript.json`](./apps_script/appsscript.json).
5. Click **Deploy → New deployment → Web app**:
   - **Execute as:** *Me*
   - **Who has access:** *Anyone*
6. Authorize when prompted, copy the `/exec` Web App URL, and embed that URL directly inside Google Sites (**Insert → Embed → By URL**).

---

## Built-In Google Sites Sandbox Protections

* **Safe Storage Fallback:** `safeStorageGet` / `safeStorageSet` catch `SecurityError` in strict sandboxed iframes and fall back transparently to in-memory state.
* **Embedded Viewport Layout:** `?embed=1` (or automatic `window.self !== window.top` detection) enables compact header framing and locks outer scrollbars cleanly inside `100vh`.
* **Markdown Export Resilience:** When a sandboxed iframe blocks `<a download>`, clicking **Export .MD** automatically copies the Gazetteer Markdown and reveals a selectable copy box.
* **Stand-Alone Pop-Out:** In embedded HTTP(S) mode, an inconspicuous `↗` button appears next to the theme toggle to pop out a full browser tab at the current view and district.
