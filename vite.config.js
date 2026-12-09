import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative asset paths, so one build works at a domain root (Hostinger) and
  // in a sub-folder (GitHub Pages: tharusha88.github.io/Next-Gen-Maths/)
  base: './',
  plugins: [react(), tailwindcss()],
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
  },
});
