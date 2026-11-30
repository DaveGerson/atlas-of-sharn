# Atlas of Sharn — City of Towers

Interactive editorial monograph and living-city atlas for **Sharn: City of Towers** (*9 Quarters · 20 Wards · 97 Districts · 34 Powers · 14 Foreign Missions · 138 Named Citizens · 76 Mapped Landmarks · 15 Living Calendar Dates · 4 Curated Gazetteer Volumes*).

## Live Site & Embed Links

- **Standalone Full-Window Atlas:** `https://davegerson.github.io/atlas-of-sharn/`
- **Google Sites Embed URL:** `https://davegerson.github.io/atlas-of-sharn/?embed=1`

### View-Specific Deep Links (Append `&theme=dark` for Dark Graphite Mode)
- **Sharn Transit Map:** `https://davegerson.github.io/atlas-of-sharn/?view=metro&embed=1`
- **Plateau Map:** `https://davegerson.github.io/atlas-of-sharn/?view=map&embed=1`
- **Skyline Cutaway:** `https://davegerson.github.io/atlas-of-sharn/?view=elevation&embed=1`
- **Power Web:** `https://davegerson.github.io/atlas-of-sharn/?view=web&embed=1`
- **Direct District Example (Morgrave University):** `https://davegerson.github.io/atlas-of-sharn/?view=map&district=university-district&embed=1`

See [`DEPLOY_TO_GOOGLE_SITES.md`](./DEPLOY_TO_GOOGLE_SITES.md) and [`google_sites_embed_snippet.html`](./google_sites_embed_snippet.html) for ready-to-paste Google Sites setup steps.

## Development & Maintenance

`index.html` is the single-file canonical application (no bundler or build step required). See [`MAINTENANCE.md`](./MAINTENANCE.md) for data structure and spoiler-projection recipes, [`AGENTS.md`](./AGENTS.md) for agent workflow rules, and run headless validation locally with:

```bash
node scripts/chrome_audit.mjs
```
