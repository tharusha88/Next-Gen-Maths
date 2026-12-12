import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import cascadeLayers from '@csstools/postcss-cascade-layers';

export default defineConfig({
  // Relative asset paths, so one build works at a domain root (Hostinger) and
  // in a sub-folder (GitHub Pages: tharusha88.github.io/Next-Gen-Maths/)
  base: './',
  plugins: [react(), tailwindcss()],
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
