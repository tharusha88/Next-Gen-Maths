# Graph Report - nextgen maths  (2026-12-15)

## Corpus Check
- 61 files · ~44,029 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .css 3, .ttf 1)

## Summary
- 388 nodes · 859 edges · 14 communities (13 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `17ed782e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- ChapterSunrise.jsx
- render-ridges.mjs
- MathMountain.jsx
- Nextgen Maths: UI/UX Audit
- react
- orbScene.js
- Nextgen Maths — H.M. Sashika Lakmal Dahanayake
- steps
- HeroOrb.jsx
- caption-timer.js
- encode.py
- Captions for Sir's video
- walkerPath.js

## God Nodes (most connected - your core abstractions)
1. `react` - 34 edges
2. `framer-motion` - 20 edges
3. `clamp()` - 18 edges
4. `fbm2()` - 17 edges
5. `MathMountain()` - 17 edges
6. `lucide-react` - 17 edges
7. `mix()` - 12 edges
8. `smooth()` - 12 edges
9. `SITE_CONFIG` - 12 edges
10. `Reveal()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `ChapterSunrise()` --calls--> `BigLine()`  [EXTRACTED]
  src/story/ChapterSunrise.jsx → src/story/StoryParts.jsx
- `StoryPage()` --calls--> `ChapterSunrise()`  [EXTRACTED]
  src/story/StoryPage.jsx → src/story/ChapterSunrise.jsx
- `useAtSummit()` --calls--> `useStoryPosition()`  [EXTRACTED]
  src/story/ChapterSunrise.jsx → src/story/storyPosition.js
- `ChapterBaseCamp()` --calls--> `Reveal()`  [EXTRACTED]
  src/story/ChapterBaseCamp.jsx → src/story/StoryParts.jsx
- `ChapterClimb()` --calls--> `Reveal()`  [EXTRACTED]
  src/story/ChapterClimb.jsx → src/story/StoryParts.jsx

## Import Cycles
- None detected.

## Communities (14 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.09
Nodes (28): dependencies, framer-motion@^11.15.0, lucide-react@^0.468.0, react@^18.3.1, react-dom@^18.3.1, three@^0.187.0, devDependencies, @csstools/postcss-cascade-layers@^6.0.2 (+20 more)

### Community 1 - "ChapterSunrise.jsx"
Cohesion: 0.18
Nodes (15): FEATURED_REVIEW, REVIEWS, SHOW_REVIEWS, ChapterSunrise(), easeOut(), LAG, useAtSummit(), useSlowerWords() (+7 more)

### Community 2 - "render-ridges.mjs"
Cohesion: 0.09
Nodes (52): display(), ground(), LOOKS, relief(), roughen(), shade(), unit(), clamp() (+44 more)

### Community 3 - "MathMountain.jsx"
Cohesion: 0.08
Nodes (44): climbPath(), climbStartFor(), DEPTH, groundAt(), linePoints(), MathMountain(), PULL_BACK, SINK_AT (+36 more)

### Community 4 - "Nextgen Maths: UI/UX Audit"
Cohesion: 0.08
Nodes (25): 10. Mobile cards have too much padding and weak grouping, 11. The tablet layout (768 px) is just the mobile layout stretched, 12. About section: unbalanced columns and uneven alignment, 13. Timetable filter tabs, 14. Timetable cards, 15. Offerings grid, 16. Things that look clickable but aren't, 17. Hero decorative chips (+17 more)

### Community 5 - "react"
Cohesion: 0.06
Nodes (58): framer-motion, lucide-react, react, App(), getBrowserLanguage(), getSavedLanguage(), Footer(), InstitutesSection() (+50 more)

### Community 6 - "orbScene.js"
Cohesion: 0.25
Nodes (13): three, createGlassMaterial(), loadPhoto(), planesOf(), clamp(), createWatchdog(), followPointerAndTilt(), smoothstep() (+5 more)

### Community 7 - "Nextgen Maths — H.M. Sashika Lakmal Dahanayake"
Cohesion: 0.33
Nodes (5): Deploying to Hostinger, Easy Customization (`clazz.lk` Team Guide), Nextgen Maths — Sashika Dahanayake, Quick Commands, Story Scenery (mountains, skies, student)

### Community 8 - "steps"
Cohesion: 0.07
Nodes (26): concurrency, cancel-in-progress, group, environment, runs-on, steps, name, url (+18 more)

### Community 9 - "HeroOrb.jsx"
Cohesion: 0.35
Nodes (10): HeroOrb(), whenIdle(), canShowOrb(), forgetOrbSupport(), hasHardwareWebGL2(), isWeakDevice(), onSlowConnection(), prefersReducedMotion() (+2 more)

### Community 10 - "caption-timer.js"
Cohesion: 0.20
Nodes (22): cues(), endNow(), history, langSelect, linesOf(), previewLoop(), renderRows(), rowsBody (+14 more)

### Community 11 - "encode.py"
Cohesion: 0.21
Nodes (3): bleed(), haze(), load()

### Community 13 - "walkerPath.js"
Cohesion: 0.42
Nodes (8): clamp01(), COOL, FALL, placeWalker(), pointOnPath(), smooth(), tint(), WARM

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `ChapterSunrise.jsx`, `MathMountain.jsx`, `HeroOrb.jsx`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0896551724137931 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `react` to `package.json`, `ChapterSunrise.jsx`, `MathMountain.jsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Should `render-ridges.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09176587301587301 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `package.json`, `ChapterSunrise.jsx`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `MathMountain.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08080808080808081 - nodes in this community are weakly interconnected._
- **Should `Nextgen Maths: UI/UX Audit` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._