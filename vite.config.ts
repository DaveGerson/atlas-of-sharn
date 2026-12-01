import { defineConfig, type Plugin } from 'vite';

/**
 * `src/data/locations-major.ts` (the 36 Major Location dossiers) must stay a
 * lazy chunk, fetched only when a Major Location modal opens. This guard fails
 * the build if it ever ends up inside the entry chunk or is statically
 * imported by it (e.g. someone adds `import { MAJOR_DOSSIERS } from ...`).
 * Load it only via `await import('./data/locations-major')`.
 */
function lazyMajorDossierGuard(): Plugin {
  const MAJOR_MODULE = /[\\/]src[\\/]data[\\/]locations-major\.ts$/;
  return {
    name: 'atlas:lazy-major-dossier-guard',
    apply: 'build',
    generateBundle(_options, bundle) {
      const chunks = Object.values(bundle).filter((f) => f.type === 'chunk');
      const home = chunks.find((c) => Object.keys(c.modules).some((id) => MAJOR_MODULE.test(id)));
      if (!home) return; // not imported anywhere yet
      const entries = chunks.filter((c) => c.isEntry);
      const eager = new Set(entries.flatMap((c) => [c.fileName, ...c.imports]));
      if (eager.has(home.fileName)) {
        this.error(
          `locations-major.ts landed in eagerly loaded chunk "${home.fileName}". ` +
            `Import it only with a dynamic import() so it stays a lazy chunk.`,
        );
      }
    },
  };
}

export default defineConfig({
  // Relative base works for GitHub Pages (/atlas-of-sharn/), `vite preview`,
  // and Google Sites `?embed=1` iframes alike.
  base: './',
  plugins: [lazyMajorDossierGuard()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    sourcemap: false,
    assetsInlineLimit: 0,
    // The main bundle carries the full 97-district gazetteer; that is expected.
    chunkSizeWarningLimit: 1500,
    rolldownOptions: {
      output: {
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
  server: {
    open: false,
  },
});
