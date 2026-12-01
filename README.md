# Atlas of Sharn: City of Towers

Interactive editorial monograph and living-city atlas for **Sharn: City of Towers** (*9 Quarters · 20 Wards · 97 Districts · 34 Powers · 14 Foreign Missions · 138 Named Citizens · 210 Locations (36 Major + 174 Minor) · 79 Power Web Bonds · 15 Living Calendar Dates · 5 Curated Gazetteer Volumes*). Open canon: every Canon Note & Intrigue is visible, and every location cites its *SCoT* pages.

Built with **Vite + TypeScript + precompiled Tailwind CSS** and deployed to GitHub Pages by GitHub Actions.

## Live Site & Embed Links

- **Standalone Full-Window Atlas:** `https://davegerson.github.io/atlas-of-sharn/`
- **Google Sites Embed URL:** `https://davegerson.github.io/atlas-of-sharn/?embed=1`

### View-Specific Deep Links (append `&theme=dark` for Night Graphite)
- **Sharn Transit Map:** `?view=metro&embed=1`
- **Plateau Map:** `?view=map&embed=1`
- **Skyline Cutaway:** `?view=elevation&embed=1`
- **Power Web:** `?view=web&embed=1` (`&board=houses` for Dragonmarked Houses & Intrigue)
- **District:** `?view=map&district=university-district&embed=1`
- **Location dossier:** `?loc=morgrave-university`

See [`DEPLOY_TO_GOOGLE_SITES.md`](./DEPLOY_TO_GOOGLE_SITES.md) and [`google_sites_embed_snippet.html`](./google_sites_embed_snippet.html) for Google Sites setup.

## Development

Requires Node >= 20.19 and `python3` (the audit uses `python3 -m http.server`) plus Google Chrome for the E2E audit.

```bash
npm ci               # install
npm run dev          # Vite dev server with HMR
npm run check        # typecheck + validate data + production build -> dist/
npm run preview      # serve dist/ locally
npm run audit        # headless-Chrome E2E against dist/ (run after npm run build)
```

| Path | Role |
| --- | --- |
| `index.html` | Vite entry shell (markup only) |
| `src/main.ts` | Entry: styles, hooks, `window` handlers, URL boot |
| `src/data/` | Typed canon data (`locations-major.ts` is a lazy chunk) |
| `src/views/` | SVG views, drawer, location modals, folio |
| `src/styles/` | Tailwind layers, editorial tokens, location modal CSS |
| `scripts/` | `validate-data.mjs`, `chrome_audit.mjs` |
| `dist/` | Build output (gitignored; deployed by CI) |

See [`MAINTENANCE.md`](./MAINTENANCE.md) for data recipes and the deploy workflow, [`AGENTS.md`](./AGENTS.md) for agent rules, and [`docs/location-ui-design-spec.md`](./docs/location-ui-design-spec.md) for the location UI spec.
