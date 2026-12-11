# Nextgen Maths: UI/UX Audit

Date: 2026-12-09. Tested on the running dev build at 1440, 1024, 768 and 375 px, in English and Sinhala.
Each finding was confirmed in the browser (screenshots plus DOM measurements) unless it is marked *code review*.

Severity: **P0** broken, **P1** high, **P2** medium (layout, spacing, consistency), **P3** polish.

---

## P0: Broken

### 1. Mobile navbar overflows, so the menu button can't be reached on any phone
- At 375 px the nav row needs **429 px** but has **302 px**. The hamburger sits at x = 429–466, outside the screen, and "Student LMS" is cut off ("Student LM").
- The page wrapper uses `overflow-x-clip`, so nothing scrolls sideways to reveal it. Every viewport narrower than about 500 px loses navigation completely.
- Same problem in Sinhala ("LMS පිවිසුම්" clipped).
- Where: `src/components/Navbar.jsx:36` (row), `:120` (LMS link), `:134` (hamburger).
- Fix: give the brand `min-w-0` and the right-hand group `shrink-0`. Below `sm`, show the LMS link as an icon only (or move it into the drawer). Below `sm`, hide the "Sashika Dahanayake" subtitle or let it truncate.

### 2. The custom CSS cancels Tailwind's border and hover classes on 17 cards
- `.glass-surface`, `.glass-surface-gold` and `.btn-specular` are written outside any `@layer` in `src/index.css:127-160`. In Tailwind v4, utilities live in `@layer utilities`, and CSS outside a layer always beats layered CSS.
- Measured: every `glass-surface` element that asks for `border-cyan-400/xx` or `border-emerald-400/25` actually renders `rgba(255,255,255,0.09)`. That is 17 elements, including the language dialog, hero portrait frame, floating chips and all offering, timetable and institute cards.
- So `hover:border-cyan-400/35` on the offering, timetable and institute cards **does nothing**: cards give no hover feedback.
- Fix: wrap the custom classes in `@layer components { … }` or declare them with `@utility`. Utilities will then win as intended.

### 3. The floating WhatsApp button covers footer content
- At the bottom of the page (1440 px) the button (x 1213–1405, y 835–880) sits right on top of the footer's **clazz.lk** link (x 1205–1288, y 826–852). The link can't be clicked.
- Where: `src/App.jsx:100`, `src/components/Footer.jsx:11` (`pb-12`).
- Fix: give the footer about `pb-28` on desktop and mobile, or hide the button once the footer is in view (IntersectionObserver).

---

## P1: High

### 4. Sinhala display headings use the Astro 11 legacy font (ASCII-mapped glyphs)
- **Copying is broken.** Selecting the About heading "ගුරුවරයා පිළිබඳව" and copying it gives `.=rejrhdගුරුවරයා ms<sn|jපිළිබඳව`.
- **Uneven word spacing.** At the same 20 px size, the space between words is **3.6 px** in the language-dialog card title (words look glued together) and **10 px** in the dialog subtitle. The space character falls back to whichever font the parent element uses.
- Every Sinhala word is rendered twice in the DOM, which also confuses find-in-page and browser translation.
- The gradient on the thin Astro strokes makes the accent word (e.g. "නිවැරදිම") look lighter than the words around it.
- Where: `src/utils/astroSinhala.jsx`, `src/index.css:65-90`.
- Recommendation: switch display headings to a Unicode Sinhala display face with proper OpenType shaping, such as Abhaya Libre, Yaldevi, Gemunu Libre or Noto Serif Sinhala (all on Google Fonts). That removes the mapping table, the duplicate spans and the 87 KB font preload.

### 5. Type is too small, especially for Sinhala
- Text sizes found on the English desktop page: **72 text nodes at 12 px and 2 at 11 px**. Body copy is mostly 14 px, and on mobile nearly every paragraph is `text-sm` (14 px).
- Sinhala's stacked vowel signs need more size than Latin text, yet stat labels, dialog descriptions, badges and card meta in Sinhala are 12 px.
- 11 px items: the brand subtitle `Navbar.jsx:57` and the portrait role `HeroSection.jsx:274`.
- Fix: minimum 12 px for meta text only (13–14 px is better), 16 px body text on mobile, and one size step larger for Sinhala body and meta text.

### 6. Touch and click targets below the WCAG 2.5.8 minimum (24 × 24 px)
| Element | Size | Where |
|---|---|---|
| Timetable "Map Directions" | 104 × **16** | `TimetableSection.jsx:162` |
| Institutes "Open in Google Maps" | 167 × **20** | `InstitutesSection.jsx:85` |
| Footer quick links / contacts | ~60 × **18–20** | `Footer.jsx` |
| Language-dialog icon button | 26 × **22** | `Navbar.jsx:107-115` |
| සිං / EN toggles | 36 × 24 | `Navbar.jsx:87-104` |
| Hamburger (once reachable) | 37 × 37 | `Navbar.jsx:130` |
Aim for 44 px on touch screens. Pad the links (e.g. `py-2.5 -my-2.5`) rather than making the text bigger.

### 7. The teacher's name is cut off in the hero caption
- At 375 px: "H.M. Sashika Lakmal Dahanaya…" and "Former Technical Officer · Universit…". At 1024 px in Sinhala: "එච්. එම්. සශික ලක්මාල් දහ…".
- The name is the most important trust signal on the page and shouldn't be truncated.
- Where: `HeroSection.jsx:277`, `:282`. Fix: remove `truncate` and let it wrap (`text-balance`).

### 8. Sinhala layout breaks at 1024 px
- The nav item "මා පිළිබඳව" wraps onto two lines, and the nav row overflows (891 px of content in 887 px).
- Hero stats: "6–11 ශ්‍රේණි" wraps, and the labels wrap to 2–3 lines, so the four columns end up at different heights.
- Fix: add `whitespace-nowrap` to the nav links and show the desktop nav from `xl` in Sinhala (or tighten the gaps). Keep the stats at `grid-cols-2` until `xl` inside the 7/12 column.

---

## P2: Layout, spacing and consistency

### 9. No spacing, radius or type scale
- **Card padding:** 8 different values: `p-5`, `p-6/7`, `p-7`, `p-7/8`, `p-8/9`, `p-8/10`, `p-8/11`, `p-8/12`.
- **Corner radius:** 9 values: 9, 12, 16, 18, 24, 26, 28, 32, 36 px.
- **Heading sizes:** made-up values such as `2.05rem`, `2.1rem`, `2.15rem`, `2.25rem`, `3.1rem`, `1.0625rem`. Ten distinct text sizes in total.
- Suggested tokens: radius 12 / 16 / 24 (plus `full` for pills); card padding 24 (mobile) / 32 (desktop); type 12 · 14 · 16 · 18 · 20 · 24 · 30 · 36 · 48.

### 10. Mobile cards have too much padding and weak grouping
- At 375 px: 24 px section padding + 32 px card padding leaves a **263 px** text column.
- About credential cards place the metric pill beside the text, leaving about 130 px for the copy, which then wraps to 4 lines (`AboutSection.jsx:57-80`).
- Space inside cards (32 px) is about the same as the gaps between cards (24–28 px), so related items don't read as groups.
- Fix: `p-6` cards on mobile; stack the pill above the title below `sm`.

### 11. The tablet layout (768 px) is just the mobile layout stretched
- The hero portrait (about 700 × 735 px) is followed straight away by the About illustration (about 700 × 800 px): more than 1.5 screens of images before any About text.
- Fix: switch to two columns from `md`, or cap image height (`max-h-[60vh]`).

### 12. About section: unbalanced columns and uneven alignment
- On desktop the left column is about 230 px taller than the right, leaving empty space under "My Vision".
- The credential card titles start at different x positions because the "10+ Years", "7+ Years" and "Dual Medium" pills are different widths.
- On mobile, the illustration and all three credential cards come **before** the bio, so the main story is several screens down.
- Fix: give the pills a fixed width (or stack them); reorder on mobile (`order-*`) so the bio comes first.

### 13. Timetable filter tabs
- The active tab drops its 1 px border, so it changes size (40 vs 41 px) and its neighbours shift when you switch (`TimetableSection.jsx:79-83`). Use `border-transparent` on the active tab.
- The focus ring is clipped at the top: the tablist has `overflow-x:auto` (which forces `overflow-y:auto`) and `padding-top:0` (`:65`).
- *Code review:* it uses `role="tablist"`/`tab` but has no arrow-key navigation, roving tabindex or `aria-controls`. Since it is a filter, plain buttons with `aria-pressed` are simpler and correct.

### 14. Timetable cards
- Two stacked dividers in every card (`:136` and `:145`): too many lines for a small card.
- "Join via WhatsApp" wraps to two lines at 375 px.
- Content gap: the hero promises **Grade 6–11** and both mediums, but the timetable has no Grade 6 or 7 classes and every card says "English Medium". Either add the missing classes or reword the claim.
- *Code review:* "Join via WhatsApp" and "Map Directions" repeat with identical link text. Add an `aria-label` with the grade and day.

### 15. Offerings grid
- The first four cards are in 2 columns and the extra three are in 3 columns, so the cards change width when expanded (`OfferingsSection.jsx:106`).
- `justify-between` (`:18`) pushes the title to the bottom, so the gap between symbol and title changes from card to card.
- The "Available Class Formats" chips (`:81`) look exactly like the timetable filter buttons but can't be clicked.

### 16. Things that look clickable but aren't
- The "From 'I can't' to 'I understand.'" box in Philosophy uses the same gradient as the main buttons but isn't clickable (`PhilosophySection.jsx:121`). Restyle it as a quote or callout.
- The class-format chips (see 15).
- The institute formula badges (πr², a²+b²=c², sin²θ+cos²θ=1, `InstitutesSection.jsx:63`) mean nothing in that context, and screen readers read them out.

### 17. Hero decorative chips
- The quadratic chip overlaps the top-left corner of the portrait frame and sits right under the nav. At 768 px the Pythagoras chip sticks out past the card edge.
- Mark both as `aria-hidden` and keep them inside the frame.

### 18. The navbar changes height on scroll
- Padding switches from `py-3.5` to `py-3` once you scroll. The header is sticky and in the page flow, so all content jumps by 4 px (`Navbar.jsx:29-35`). Keep the padding the same.

---

## P3: Polish

19. **Collapsed "See More" text is still read by screen readers.** It is hidden with height 0 and opacity 0 but has no `inert` or `hidden` attribute and no `aria-controls` (`ExpandableContent.jsx:41-63`).
20. **Some motion ignores the reduced-motion setting.** The hero eyebrow's `animate-pulse` (`HeroSection.jsx:130`) and `scroll-smooth` on `<html>` (`index.html:2`). Use `motion-safe:`.
21. **The mobile menu can't be closed with Esc or by tapping outside** (*code review*, once #1 is fixed).
22. **Awkward footer heading.** It reads "Direct Contact & Connect & Watch Lessons" (`Footer.jsx:81`). Give it a single title.
23. **Dead code.** `WhatsAppSupportSection.jsx` is never imported, and it reuses `id="support"`, which `InstitutesSection.jsx:132` already has.
24. **Load speed.** Every visitor downloads `Astro11.ttf` (87 KB), even English ones. `teacher-about.jpg` is 244 KB with no WebP or `srcset`. The JS bundle is 390 KB, and the Astro mapping table is a large part of it.
25. **The language dialog blocks every first visit**, including visitors arriving from search. Consider defaulting to the browser language and relying on the visible toggle. This is a judgement call.

---

## What already works
- The language picker is a proper `<dialog>` that traps focus, and Esc defaults to English.
- `MotionConfig reducedMotion="user"` is set globally.
- `text-wrap: balance/pretty` is used, and paragraphs are capped at 54–60 characters per line.
- Body text contrast passes AA (slate-300/400 on the navy surface is about 7:1 or better).
- Numbers use `tabular-nums`; section headings are in a clean h1 → h2 → h3 order.

## Fix status (2026-12-09)

Every item below was fixed and re-tested in the browser at 375, 768, 1024 and 1440 px, in English and Sinhala.

| # | What changed | Verified |
|---|---|---|
| 1 | Phones get a single 44 px language switch and a 44 px menu button. The LMS link moves into the menu below 640 px. The full desktop nav starts at 1280 px. | At 375 px the nav row fits (318/318 px). The menu button is on screen. |
| 2 | Custom classes moved into `@layer components` in `index.css`. | All 17 cards render their intended border color. The hover rule now lives in `utilities`. |
| 3 | The floating WhatsApp button hides while the footer is in view. | The button is gone at the page bottom, and the clazz.lk link can be clicked. |
| 4 | Astro 11 kept. Its glyphs are not selectable, so copying gives the Unicode text. Word spaces render in Astro too. The font and its 32 KB glyph map load only when Sinhala is shown, and the preload is removed. | Copying gives "ගුරුවරයා පිළිබඳව". Word spaces measure 0.34 em everywhere. English visitors make 0 Astro requests. |
| 5 | No 11 px text. Body copy is 16 px on mobile. Sinhala text is one step larger (`:root:lang(si)` tokens). | 12 px is used only for badges, eyebrows and the copyright line (13 px in Sinhala). |
| 6 | Every link and button is at least 36 px; key touch targets are 44 px. | Nothing measured under 36 px. |
| 7 | The name and credential wrap instead of truncating. | Full name shows at 375 and 1024 px (Sinhala). |
| 8 | Nav links never wrap. Hero stats use 2 columns where the column is narrow. | At 1024 px in Sinhala the row fits (895/895 px) and the stats form an even 2×2 grid. |
| 9 | Radius scale 12/16/24 px, cards `p-6`/`p-8`/`p-10`, headings 24/30/36 and 36/48 px, `leading-body`/`leading-heading` tokens, shared `SectionHeader`. | — |
| 10–12 | Cards use `p-6` on mobile. About: bio first, sticky illustration, credentials in one even row with the pill above the title. Tablet images capped at 448 px. | Checked on screenshots at every width. |
| 13 | Filters are toggle buttons with `aria-pressed`. Border stays put, focus ring has room, a live region announces the count. | All buttons 44 px. Width doesn't change when selected (181/181 px). |
| 14 | One divider per card, 44 px links, `aria-describedby` with grade and day. The existing "Sinhala Medium, Online & Individual" inquiry card fills the sixth grid slot. | — |
| 15 | One grid for all programs; an odd last card spans the full row. Class formats shown as a checklist. | All cards keep the same width when expanded. |
| 16 | "I can't → I understand" restyled as a left-border callout. Institute formula badges removed. | — |
| 17 | Hero chips anchored inside the photo and marked `aria-hidden`. | They no longer cover the Sinhala caption at 1024 px. |
| 18 | Navbar keeps the same padding when scrolled. | Height 69.3 px before and after scrolling. |
| 19 | Collapsed "See More" text is `inert` and linked with `aria-controls`. | `inert` while collapsed, removed when opened. |
| 20 | `motion-safe:animate-pulse`; smooth scroll only when reduced motion is off. | — |
| 21 | Menu closes on Esc (focus returns to the menu button), on an outside tap, and once the desktop nav appears. | Tested. |
| 22 | Footer has separate "Direct Contact" and "Connect & Watch Lessons" headings. | — |
| 23 | `WhatsAppSupportSection.jsx` moved to the Windows Recycle Bin. | — |
| 24 | Photos served as WebP (238→110 KB and 83→22 KB) with real width/height. Main JS bundle 390→361 KB. | Browser loads the `.webp` files. |
| 25 | The language dialog still greets new visitors, but is skipped for Sinhala-language browsers and for deep links such as `/#timetable`. | Tested with a real reload. |

**Decided (2026-12-09): keep Astro 11** for Sinhala display headings, as part of the brand look. A side effect we accept: each Sinhala heading is in the page twice (Astro glyphs plus a hidden Unicode copy), and the gradient accent word renders with thinner strokes.

**Follow-up (2026-12-09): gaps between sections.** The space between one section's last content and the next section's eyebrow was 128 px on desktop and 96 px on phones. In the timetable it looked much bigger, because the custom-class card was taller than the class cards and left about 100 px of empty space inside each card in its row. Every section now uses `py-6 sm:py-7 lg:py-8`: the hero bottom, About, Philosophy, Programs, Timetable and Institutes. The footer top is `pt-10 sm:pt-12`. The gap under each section heading (`SectionHeader`) and the matching inner gaps in About and Programs went from `8/10` to `6/8`. The custom-class card dropped its badge (it repeated the title) and the second link, so its row is as tall as the class cards. Measured: 64 px between every section at 1440 px and 48 px at 375 px (81 / 65 px above the footer, which includes its border).

**Follow-up (2026-12-10): Sara Pramesha for Sinhala text.** All Sinhala text other than display headings now uses Sara Pramesha. Headings stay in Astro 11. Sara Pramesha is a legacy font with the same key layout as Astro 11, so it reuses the existing converted run (`.si-astro`); only CSS decides which font draws it. The font is served as `public/fonts/sara-pramesha.woff` (44 KB, converted from the 71 KB TTF). It loads together with Astro 11, and only when Sinhala is shown.
- **Size and spacing:** Sara Pramesha draws about 60% as tall as Noto Sans Sinhala, so text runs are `1.4em` with `line-height: 1` (line spacing unchanged) and `word-spacing: -0.2em`.
- **Space before a Sinhala word:** each run now includes the space before it, so the gap after "." or "," or an English word matches the gaps between Sinhala words. The hidden Unicode copy uses `white-space: pre`, so copied text keeps that space.
- **Flex parents:** `AstroText` wraps its output in one `span.si-text`, so chips and buttons no longer drop the space in "8 ශ්‍රේණිය". This was already broken before today.
- **Checked:** no visible unconverted Sinhala text (only the hidden screen-reader announcement), the nav fits at 1024 and 1280 px, no sideways scroll at 375 px, and copying a paragraph gives clean Unicode. English visitors download neither font.
- **License:** the file has no license statement. Its name table credits Rev. Deeyakaduwe Saranasiri (2003). Before going live, confirm the font may be used on a website.

**Follow-up (2026-12-10): maths question and loading screen on first visit.** The first-visit dialog now has two steps.
1. **Language:** pick a language.
2. **Maths question:** fill in the blank of an easy sum. The answer box *is* the blank, for example `7 + 5 = [ ]`. The sums are single-digit +, −, or × up to 5 × 5, and a "New question" button swaps the sum.
3. **Loading screen:** a correct answer shows a green tick, then a 1.7 s maths screen (`MathLoader.jsx`): a sine curve draws itself on axes, formulas cycle underneath, and a progress bar fills, with "Connecting to mathematics…" in the chosen language. It then fades into the site.

Details:
- **Wrong or empty answers:** red border, a shake, a message read out to screen readers, and the box clears and keeps focus.
- **Esc:** goes back one step. From the language cards it picks English and asks the question.
- **Esc twice:** the browser forces the dialog closed (dialogs may block Esc only once per user action). The site then opens in the picked language without the question, so no one gets locked out.
- **Reduced motion:** no curve drawing, formula cycling or shake, and the loader lasts 0.7 s.
- **Who sees it:** the dialog opens by itself on every page load: opening the link, a new tab, or a refresh. That covers returning visitors and Sinhala browsers too; the page behind it starts in their saved or browser language. Every pick in the dialog asks the question, including when it's opened with the nav's language button. The EN/සිං toggle in the nav still switches instantly. When opened from the nav, Esc on the language cards closes the dialog and keeps the current language.
- **Dev server:** `vite.config.js` now ignores `graphify-out/`, so rebuilding the code graph no longer reloads the page being tested.
- **Bug found and fixed during testing:** the question stayed mounted after the dialog closed and re-fired its "solved" callback on later re-renders, restarting the loader. The callback is now held in a ref, and the dialog resets to the language step when it closes.

**Follow-up (2026-12-10): older phone browsers.** A client's phone showed the language dialog unstyled: grey default buttons, no layout, and both copies of the Sinhala text. Tailwind v4 puts every style inside `@layer` and writes colours as `oklch()`. Browsers before Chrome 99 / Safari 15.4 drop everything inside `@layer`, and before Chrome 111 they can't read `oklch()`.

- **Build fix** (`vite.config.js`): `@csstools/postcss-cascade-layers` unwraps the layers and keeps their priority order. `build.cssMinify: 'lightningcss'` writes plain hex colours with the `display-p3`/`lab` versions behind `@supports`, for the same browsers the JS targets (Chrome 87, Safari 14).
- **Gradients:** `.text-gradient-quantum`, `.bg-gradient-quantum` and `.bg-gradient-whatsapp` now have a plain version before the `in oklch` one. Without it, gradient text would be invisible on old browsers. The hero photo fade uses `bg-linear-[to_top]` for the same reason.
- **Checked:** computed styles of all 562 page elements and all 47 dialog elements match the previous build in current Chrome. The only differences are gradients drawn natively in oklch and rounding in the sixth decimal.
- **Still modern-only (cosmetic):** hover nudges, the press shrink and the chevron flip use `translate`/`scale`/`rotate` (Chrome 104+). On older browsers they simply don't move.
