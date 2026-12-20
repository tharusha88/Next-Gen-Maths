# Graph Report - nextgen maths  (2026-12-20)

## Corpus Check
- 86 files · ~56,277 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 11, (none) 3, .ttf 1)

## Summary
- 498 nodes · 1162 edges · 14 communities (13 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c4aac07b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- render-ridges.mjs
- MathMountain.jsx
- Nextgen Maths: UI/UX Audit
- ChapterLight.jsx
- orbScene.js
- Nextgen Maths — H.M. Sashika Lakmal Dahanayake
- steps
- react
- caption-timer.js
- encode.py
- Captions for Sir's video
- astroSinhala.jsx
- ReviewsDialog.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 53 edges
2. `framer-motion` - 22 edges
3. `lucide-react` - 21 edges
4. `clamp()` - 18 edges
5. `fbm2()` - 17 edges
6. `MathMountain()` - 16 edges
7. `SITE_CONFIG` - 14 edges
8. `ChapterLight()` - 13 edges
9. `mix()` - 12 edges
10. `smooth()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `ReviewWall()` --calls--> `ReviewsDialog()`  [EXTRACTED]
  src/story/reviews/ReviewWall.jsx → src/story/reviews/ReviewsDialog.jsx
- `App()` --calls--> `MathLoader()`  [EXTRACTED]
  src/App.jsx → src/components/MathLoader.jsx
- `App()` --calls--> `ensureAstroFont()`  [EXTRACTED]
  src/App.jsx → src/utils/astroSinhala.jsx
- `display()` --calls--> `clamp()`  [EXTRACTED]
  tools/scenery/render-student.mjs → tools/scenery/noise.mjs
- `useAtSummit()` --calls--> `useStoryPosition()`  [EXTRACTED]
  src/story/ChapterSunrise.jsx → src/story/storyPosition.js

## Import Cycles
- None detected.

## Communities (14 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.08
Nodes (30): dependencies, framer-motion@^11.15.0, lucide-react@^0.468.0, react@^18.3.1, react-dom@^18.3.1, three@^0.187.0, devDependencies, @csstools/postcss-cascade-layers@^6.0.2 (+22 more)

### Community 2 - "render-ridges.mjs"
Cohesion: 0.09
Nodes (52): display(), ground(), LOOKS, relief(), roughen(), shade(), unit(), clamp() (+44 more)

### Community 3 - "MathMountain.jsx"
Cohesion: 0.07
Nodes (48): framer-motion, climbPath(), climbStartFor(), DEPTH, groundAt(), linePoints(), MathMountain(), PULL_BACK (+40 more)

### Community 4 - "Nextgen Maths: UI/UX Audit"
Cohesion: 0.08
Nodes (25): 10. Mobile cards have too much padding and weak grouping, 11. The tablet layout (768 px) is just the mobile layout stretched, 12. About section: unbalanced columns and uneven alignment, 13. Timetable filter tabs, 14. Timetable cards, 15. Offerings grid, 16. Things that look clickable but aren't, 17. Hero decorative chips (+17 more)

### Community 5 - "ChapterLight.jsx"
Cohesion: 0.13
Nodes (23): ChapterLight(), rise, ClassroomSlide(), DriveQuote(), DriveSlide(), HeroControls(), FADE, GLIDE (+15 more)

### Community 6 - "orbScene.js"
Cohesion: 0.15
Nodes (23): three, HeroOrb(), whenIdle(), createGlassMaterial(), loadPhoto(), planesOf(), clamp(), createWatchdog() (+15 more)

### Community 7 - "Nextgen Maths — H.M. Sashika Lakmal Dahanayake"
Cohesion: 0.33
Nodes (5): Deploying to Hostinger, Easy Customization (`clazz.lk` Team Guide), Nextgen Maths — Sashika Dahanayake, Quick Commands, Story Scenery (mountains, skies, student)

### Community 8 - "steps"
Cohesion: 0.07
Nodes (26): concurrency, cancel-in-progress, group, environment, runs-on, steps, name, url (+18 more)

### Community 9 - "react"
Cohesion: 0.05
Nodes (71): lucide-react, react, App(), getBrowserLanguage(), getSavedLanguage(), Footer(), FooterHorizon(), InstitutesSection() (+63 more)

### Community 10 - "caption-timer.js"
Cohesion: 0.20
Nodes (22): cues(), endNow(), history, langSelect, linesOf(), previewLoop(), renderRows(), rowsBody (+14 more)

### Community 11 - "encode.py"
Cohesion: 0.10
Nodes (25): bleed(), haze(), load(), cut_out(), main(), smoothstep(), blur(), find_window() (+17 more)

### Community 13 - "astroSinhala.jsx"
Cohesion: 0.22
Nodes (11): RAW_STORY, STORY, ASTRO_PAIRS, astroizeTree(), AstroText(), convertSinhalaRunToAstro(), ensureAstroFont(), escapeRegex() (+3 more)

### Community 14 - "ReviewsDialog.jsx"
Cohesion: 0.13
Nodes (12): REVIEWS, countOf(), FILTERS, ReviewsDialog(), SOURCE_ICONS, WrittenReview(), useLightDismiss(), Bars() (+4 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `MathMountain.jsx`, `ChapterLight.jsx`, `orbScene.js`, `astroSinhala.jsx`, `ReviewsDialog.jsx`?**
  _High betweenness centrality (0.273) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0766488413547237 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `MathMountain.jsx` to `package.json`, `react`, `ChapterLight.jsx`, `ReviewsDialog.jsx`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `render-ridges.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.0931899641577061 - nodes in this community are weakly interconnected._
- **Should `MathMountain.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07481005260081823 - nodes in this community are weakly interconnected._
- **Should `Nextgen Maths: UI/UX Audit` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._
- **Should `ChapterLight.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13368983957219252 - nodes in this community are weakly interconnected._