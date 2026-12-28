# Graph Report - nextgen maths  (2026-12-28)

## Corpus Check
- 94 files · ~60,481 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .css 11, (none) 3, .ttf 1)

## Summary
- 525 nodes · 1229 edges · 13 communities (12 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `41ab6b18`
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
- ReviewsDialog.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 60 edges
2. `lucide-react` - 26 edges
3. `framer-motion` - 23 edges
4. `clamp()` - 18 edges
5. `fbm2()` - 17 edges
6. `MathMountain()` - 17 edges
7. `si()` - 16 edges
8. `SITE_CONFIG` - 16 edges
9. `ChapterLight()` - 13 edges
10. `mix()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `StoryPage()`  [EXTRACTED]
  src/App.jsx → src/story/StoryPage.jsx
- `ChapterSunrise()` --calls--> `BigLine()`  [EXTRACTED]
  src/story/ChapterSunrise.jsx → src/story/StoryParts.jsx
- `StoryPage()` --calls--> `ChapterSunrise()`  [EXTRACTED]
  src/story/StoryPage.jsx → src/story/ChapterSunrise.jsx
- `useAtSummit()` --calls--> `useStoryPosition()`  [EXTRACTED]
  src/story/ChapterSunrise.jsx → src/story/storyPosition.js
- `ChapterBaseCamp()` --calls--> `Reveal()`  [EXTRACTED]
  src/story/ChapterBaseCamp.jsx → src/story/StoryParts.jsx

## Import Cycles
- None detected.

## Communities (13 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (31): dependencies, framer-motion@^11.15.0, lucide-react@^0.468.0, react@^18.3.1, react-dom@^18.3.1, three@^0.187.0, devDependencies, @csstools/postcss-cascade-layers@^6.0.2 (+23 more)

### Community 2 - "render-ridges.mjs"
Cohesion: 0.09
Nodes (52): display(), ground(), LOOKS, relief(), roughen(), shade(), unit(), clamp() (+44 more)

### Community 3 - "MathMountain.jsx"
Cohesion: 0.07
Nodes (46): climbPath(), climbStartFor(), DEPTH, groundAt(), linePoints(), MathMountain(), PULL_BACK, SINK_AT (+38 more)

### Community 4 - "Nextgen Maths: UI/UX Audit"
Cohesion: 0.08
Nodes (25): 10. Mobile cards have too much padding and weak grouping, 11. The tablet layout (768 px) is just the mobile layout stretched, 12. About section: unbalanced columns and uneven alignment, 13. Timetable filter tabs, 14. Timetable cards, 15. Offerings grid, 16. Things that look clickable but aren't, 17. Hero decorative chips (+17 more)

### Community 5 - "ChapterLight.jsx"
Cohesion: 0.07
Nodes (48): framer-motion, react, FORMULAS, WAVE_PATH, AboutBioModal, ChapterCant(), HIDDEN, SHOWN (+40 more)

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
Nodes (62): lucide-react, App(), getBrowserLanguage(), getSavedLanguage(), ClassEnquiryDialog(), EMPTY, fieldId(), HALF_WIDTH (+54 more)

### Community 10 - "caption-timer.js"
Cohesion: 0.20
Nodes (22): cues(), endNow(), history, langSelect, linesOf(), previewLoop(), renderRows(), rowsBody (+14 more)

### Community 11 - "encode.py"
Cohesion: 0.10
Nodes (25): bleed(), haze(), load(), cut_out(), main(), smoothstep(), blur(), find_window() (+17 more)

### Community 14 - "ReviewsDialog.jsx"
Cohesion: 0.08
Nodes (27): FEATURED_REVIEW, REVIEW_PICKS, REVIEWS, ChapterSunrise(), easeOut(), LAG, useAtSummit(), useSlowerWords() (+19 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `ChapterLight.jsx` to `package.json`, `MathMountain.jsx`, `orbScene.js`, `react`, `ReviewsDialog.jsx`?**
  _High betweenness centrality (0.292) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `ChapterLight.jsx` to `package.json`, `react`, `MathMountain.jsx`, `ReviewsDialog.jsx`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `render-ridges.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09176587301587301 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `package.json`, `ChapterLight.jsx`, `ReviewsDialog.jsx`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `MathMountain.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07456140350877193 - nodes in this community are weakly interconnected._
- **Should `Nextgen Maths: UI/UX Audit` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._