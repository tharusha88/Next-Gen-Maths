# Graph Report - nextgen maths  (2026-12-16)

## Corpus Check
- 71 files · ~48,645 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: .css 6, (none) 3, .ttf 1)

## Summary
- 423 nodes · 964 edges · 13 communities (12 shown, 1 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `17a390d8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- walkerPath.js
- render-ridges.mjs
- MathMountain.jsx
- Nextgen Maths: UI/UX Audit
- react
- orbScene.js
- Nextgen Maths — H.M. Sashika Lakmal Dahanayake
- steps
- caption-timer.js
- encode.py
- Captions for Sir's video
- App.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 41 edges
2. `framer-motion` - 22 edges
3. `clamp()` - 18 edges
4. `lucide-react` - 18 edges
5. `fbm2()` - 17 edges
6. `MathMountain()` - 16 edges
7. `StoryPage()` - 12 edges
8. `mix()` - 12 edges
9. `smooth()` - 12 edges
10. `SITE_CONFIG` - 12 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `MathLoader()`  [EXTRACTED]
  src/App.jsx → src/components/MathLoader.jsx
- `App()` --calls--> `StoryPage()`  [EXTRACTED]
  src/App.jsx → src/story/StoryPage.jsx
- `Footer()` --calls--> `FooterHorizon()`  [EXTRACTED]
  src/components/Footer.jsx → src/components/FooterHorizon.jsx
- `ChapterLight()` --calls--> `HeroOrb()`  [EXTRACTED]
  src/story/ChapterLight.jsx → src/story/orb/HeroOrb.jsx
- `useAtSummit()` --calls--> `useStoryPosition()`  [EXTRACTED]
  src/story/ChapterSunrise.jsx → src/story/storyPosition.js

## Import Cycles
- None detected.

## Communities (13 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.09
Nodes (28): dependencies, framer-motion@^11.15.0, lucide-react@^0.468.0, react@^18.3.1, react-dom@^18.3.1, three@^0.187.0, devDependencies, @csstools/postcss-cascade-layers@^6.0.2 (+20 more)

### Community 1 - "walkerPath.js"
Cohesion: 0.42
Nodes (8): clamp01(), COOL, FALL, placeWalker(), pointOnPath(), smooth(), tint(), WARM

### Community 2 - "render-ridges.mjs"
Cohesion: 0.09
Nodes (52): display(), ground(), LOOKS, relief(), roughen(), shade(), unit(), clamp() (+44 more)

### Community 3 - "MathMountain.jsx"
Cohesion: 0.08
Nodes (46): climbPath(), climbStartFor(), DEPTH, groundAt(), linePoints(), MathMountain(), PULL_BACK, SINK_AT (+38 more)

### Community 4 - "Nextgen Maths: UI/UX Audit"
Cohesion: 0.08
Nodes (25): 10. Mobile cards have too much padding and weak grouping, 11. The tablet layout (768 px) is just the mobile layout stretched, 12. About section: unbalanced columns and uneven alignment, 13. Timetable filter tabs, 14. Timetable cards, 15. Offerings grid, 16. Things that look clickable but aren't, 17. Hero decorative chips (+17 more)

### Community 5 - "react"
Cohesion: 0.07
Nodes (58): framer-motion, lucide-react, react, FooterHorizon(), InstitutesSection(), SectionHeader(), TimetableSection(), STORY (+50 more)

### Community 6 - "orbScene.js"
Cohesion: 0.15
Nodes (23): three, HeroOrb(), whenIdle(), createGlassMaterial(), loadPhoto(), planesOf(), clamp(), createWatchdog() (+15 more)

### Community 7 - "Nextgen Maths — H.M. Sashika Lakmal Dahanayake"
Cohesion: 0.33
Nodes (5): Deploying to Hostinger, Easy Customization (`clazz.lk` Team Guide), Nextgen Maths — Sashika Dahanayake, Quick Commands, Story Scenery (mountains, skies, student)

### Community 8 - "steps"
Cohesion: 0.07
Nodes (26): concurrency, cancel-in-progress, group, environment, runs-on, steps, name, url (+18 more)

### Community 10 - "caption-timer.js"
Cohesion: 0.20
Nodes (22): cues(), endNow(), history, langSelect, linesOf(), previewLoop(), renderRows(), rowsBody (+14 more)

### Community 11 - "encode.py"
Cohesion: 0.14
Nodes (8): bleed(), haze(), load(), enlarge(), smooth(), cut_out(), main(), smoothstep()

### Community 14 - "App.jsx"
Cohesion: 0.11
Nodes (27): App(), getBrowserLanguage(), getSavedLanguage(), Footer(), CardEffects(), LanguageGate(), makeQuestion(), MathCheck() (+19 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `MathMountain.jsx`, `App.jsx`, `orbScene.js`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0896551724137931 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `react` to `package.json`, `MathMountain.jsx`, `App.jsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `render-ridges.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.09176587301587301 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `package.json`, `App.jsx`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Should `MathMountain.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07518796992481203 - nodes in this community are weakly interconnected._
- **Should `Nextgen Maths: UI/UX Audit` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._