import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import cascadeLayers from '@csstools/postcss-cascade-layers';

// Vite copies every imported file into the build, even when the code using it
// is left out. The voice notes are families' recordings: while SHOW_REVIEWS is
// off (src/data/storyReviews.js) they must not be in the published files.
const dropUnusedVoices = {
  name: 'drop-unused-voices',
  apply: 'build',
  enforce: 'post',
  generateBundle(_, bundle) {
    const code = Object.values(bundle).map((file) => (file.type === 'chunk' ? file.code : '')).join('');
    for (const fileName of Object.keys(bundle)) {
      if (fileName.endsWith('.m4a') && !code.includes(fileName.split('/').pop())) delete bundle[fileName];
    }
  },
};

// The recordings are not in git (.gitignore), so the copy GitHub builds has no
// files to import: give those imports an empty module instead of an error.
const allowMissingVoices = {
  name: 'allow-missing-voices',
  enforce: 'pre',
  resolveId(source, importer) {
    if (!importer || !/\/voices\/[\w-]+\.m4a\?url$/.test(source)) return null;
    const file = resolve(dirname(importer.split('?')[0]), source.split('?')[0]);
    return existsSync(file) ? null : '\0missing-voice';
  },
  load: (id) => (id === '\0missing-voice' ? 'export default undefined;' : null),
};

export default defineConfig({
  // Relative asset paths, so one build works at a domain root (Hostinger) and
  // in a sub-folder (GitHub Pages: tharusha88.github.io/Next-Gen-Maths/)
  base: './',
  plugins: [react(), tailwindcss(), allowMissingVoices, dropUnusedVoices],
  // Older phone browsers (Chrome < 99, Safari < 15.4, old Samsung Internet and
  // in-app browsers) ignore every style inside @layer, and Tailwind v4 puts all
  // of them there. Unwrap the layers, keeping their priority order.
  css: {
    postcss: { plugins: [cascadeLayers()] },
  },
  server: {
    port: 5173,
    strictPort: false,
    host: true,
    // The code graph rewrites these files often; they are not part of the site
    watch: { ignored: ['**/graphify-out/**'] },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    // Minify CSS with Lightning CSS for the same browsers the JS supports
    // (Chrome 87, Safari 14...): adds plain RGB fallbacks for oklch colours
    cssMinify: 'lightningcss',
    // three.js (the hero's 3D orb, about 530 KB, 133 KB gzipped) is its own
    // chunk, loaded only on devices that can run it, after the page is up
    chunkSizeWarningLimit: 600,
  },
});
