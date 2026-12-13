# Graph Report - nextgen maths  (2026-12-13)

## Corpus Check
- 46 files · ~33,172 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .css 2, .ttf 1)

## Summary
- 289 nodes · 590 edges · 13 communities (12 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ba1db671`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- StoryPage.jsx
- SirVideo.jsx
- StorySky.jsx
- Nextgen Maths: UI/UX Audit
- App.jsx
- orbScene.js
- Nextgen Maths — H.M. Sashika Lakmal Dahanayake
- steps
- HeroOrb.jsx
- caption-timer.js
- StoryPage.jsx
- Captions for Sir's video

## God Nodes (most connected - your core abstractions)
1. `react` - 30 edges
2. `framer-motion` - 17 edges
3. `lucide-react` - 17 edges
4. `MathMountain()` - 13 edges
5. `SITE_CONFIG` - 11 edges
6. `BigLine()` - 11 edges
7. `Reveal()` - 11 edges
8. `P2: Layout, spacing and consistency` - 11 edges
9. `App()` - 10 edges
10. `StoryPage()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `MathLoader()`  [EXTRACTED]
  src/App.jsx → src/components/MathLoader.jsx
- `App()` --calls--> `StoryPage()`  [EXTRACTED]
  src/App.jsx → src/story/StoryPage.jsx
- `StoryPage()` --calls--> `ChapterBaseCamp()`  [EXTRACTED]
  src/story/StoryPage.jsx → src/story/ChapterBaseCamp.jsx
- `StoryPage()` --calls--> `ChapterClimb()`  [EXTRACTED]
  src/story/StoryPage.jsx → src/story/ChapterClimb.jsx
- `StoryPage()` --calls--> `ChapterHand()`  [EXTRACTED]
  src/story/StoryPage.jsx → src/story/ChapterHand.jsx

## Import Cycles
- None detected.

## Communities (13 total, 1 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.09
Nodes (28): dependencies, framer-motion@^11.15.0, lucide-react@^0.468.0, react@^18.3.1, react-dom@^18.3.1, three@^0.187.0, devDependencies, @csstools/postcss-cascade-layers@^6.0.2 (+20 more)

### Community 1 - "StoryPage.jsx"
Cohesion: 0.11
Nodes (32): framer-motion, InstitutesSection(), SectionHeader(), TimetableSection(), FEATURED_REVIEW, REVIEWS, SHOW_REVIEWS, INSTITUTES (+24 more)

### Community 2 - "SirVideo.jsx"
Cohesion: 0.40
Nodes (5): CAPTION_FILES, CAPTION_LABELS, CAPTIONS, pickSource(), SirVideo()

### Community 3 - "StorySky.jsx"
Cohesion: 0.10
Nodes (31): climbPath(), climbStartFor(), DEPTH, EDGES, linePoints(), MathMountain(), PULL_BACK, ridges (+23 more)

### Community 4 - "Nextgen Maths: UI/UX Audit"
Cohesion: 0.08
Nodes (25): 10. Mobile cards have too much padding and weak grouping, 11. The tablet layout (768 px) is just the mobile layout stretched, 12. About section: unbalanced columns and uneven alignment, 13. Timetable filter tabs, 14. Timetable cards, 15. Offerings grid, 16. Things that look clickable but aren't, 17. Hero decorative chips (+17 more)

### Community 5 - "App.jsx"
Cohesion: 0.12
Nodes (27): lucide-react, react, App(), getInitialLanguage(), Footer(), CardEffects(), LanguageGate(), makeQuestion() (+19 more)

### Community 6 - "orbScene.js"
Cohesion: 0.29
Nodes (12): three, clamp(), createWatchdog(), followPointerAndTilt(), smoothstep(), createEdgeMaterial(), createGlowMaterial(), createOrbMaterial() (+4 more)

### Community 7 - "Nextgen Maths — H.M. Sashika Lakmal Dahanayake"
Cohesion: 0.40
Nodes (4): Deploying to Hostinger, Easy Customization (`clazz.lk` Team Guide), Nextgen Maths — Sashika Dahanayake, Quick Commands

### Community 8 - "steps"
Cohesion: 0.07
Nodes (26): concurrency, cancel-in-progress, group, environment, runs-on, steps, name, url (+18 more)

### Community 9 - "HeroOrb.jsx"
Cohesion: 0.35
Nodes (10): HeroOrb(), whenIdle(), canShowOrb(), forgetOrbSupport(), hasHardwareWebGL2(), isWeakDevice(), onSlowConnection(), prefersReducedMotion() (+2 more)

### Community 10 - "caption-timer.js"
Cohesion: 0.20
Nodes (22): cues(), endNow(), history, langSelect, linesOf(), previewLoop(), renderRows(), rowsBody (+14 more)

### Community 11 - "StoryPage.jsx"
Cohesion: 0.15
Nodes (17): ChapterCant(), HIDDEN, SHOWN, ChapterLight(), StoryPage(), probeAt(), progress(), smoothstep() (+9 more)

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.jsx` to `package.json`, `StoryPage.jsx`, `SirVideo.jsx`, `StorySky.jsx`, `HeroOrb.jsx`, `StoryPage.jsx`?**
  _High betweenness centrality (0.238) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0896551724137931 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `StoryPage.jsx` to `package.json`, `StorySky.jsx`, `StoryPage.jsx`, `App.jsx`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Should `StoryPage.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10531400966183575 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `App.jsx` to `package.json`, `StoryPage.jsx`, `SirVideo.jsx`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `StorySky.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0957983193277311 - nodes in this community are weakly interconnected._
- **Should `Nextgen Maths: UI/UX Audit` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._