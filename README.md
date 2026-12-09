# Nextgen Maths — H.M. Sashika Lakmal Dahanayake

Official bilingual (**Sinhala & English**) landing page for **Nextgen Maths** (Grade 6–11 G.C.E. O/L Mathematics), powered by **clazz.lk Hybrid LMS**.

## Quick Commands

```bash
# Start local development server
npm run dev

# Build static production files for Hostinger
npm run build
```

## Easy Customization (`clazz.lk` Team Guide)

1. **Add Teacher Portrait Photo:**
   - Place Sir's photo/cutout at `public/images/teacher.png` (or `.webp`, and update `SITE_CONFIG.teacherPhoto` in `src/data/teacherContent.js`).
   - Until a photo file is placed there, the Hero automatically renders the interactive **Nextgen Mathematical Visualizer & Educator Identity Stage**.
2. **Update LMS URL, Timetable, or Contact Links:**
   - Edit `src/data/teacherContent.js` — all Sinhala & English text, weekly timetable slots, institute Google Maps URLs, phone numbers, and `SITE_CONFIG.lmsLoginUrl` live in that single file.

## Deploying to Hostinger

1. Run `npm run build`.
2. Open the generated `dist/` folder (it already includes `.htaccess` for routing and 1-year asset caching).
3. Upload everything inside `dist/` to your Hostinger **hPanel → File Manager → `public_html`** directory.
