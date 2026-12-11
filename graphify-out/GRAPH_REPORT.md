# Graph Report - nextgen maths  (2026-12-11)

## Corpus Check
- 25 files · ~19,531 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .ttf 1, .woff 1)

## Summary
- 152 nodes · 290 edges · 13 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f97b0193`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- App
- astroSinhala.jsx
- P2: Layout, spacing and consistency
- Nextgen Maths: UI/UX Audit
- App.jsx
- MathCheck.jsx
- Nextgen Maths — H.M. Sashika Lakmal Dahanayake
- steps
- deploy.yml
- MathBackdrop.jsx
- dependencies
- MathLoader.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 20 edges
2. `App()` - 16 edges
3. `lucide-react` - 14 edges
4. `CONTENT` - 11 edges
5. `SectionHeader()` - 11 edges
6. `P2: Layout, spacing and consistency` - 11 edges
7. `framer-motion` - 11 edges
8. `si()` - 10 edges
9. `SITE_CONFIG` - 8 edges
10. `Nextgen Maths: UI/UX Audit` - 7 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `MathLoader()`  [EXTRACTED]
  src/App.jsx → src/components/MathLoader.jsx
- `LanguageGate()` --calls--> `MathCheck()`  [EXTRACTED]
  src/components/LanguageGate.jsx → src/components/MathCheck.jsx
- `App()` --calls--> `Footer()`  [EXTRACTED]
  src/App.jsx → src/components/Footer.jsx
- `App()` --calls--> `HeroSection()`  [EXTRACTED]
  src/App.jsx → src/components/HeroSection.jsx
- `App()` --calls--> `MathBackdrop()`  [EXTRACTED]
  src/App.jsx → src/components/MathBackdrop.jsx

## Import Cycles
- None detected.

## Communities (13 total, 0 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.12
Nodes (21): devDependencies, @csstools/postcss-cascade-layers@^6.0.2, lightningcss@^1.33.0, tailwindcss@^4.0.9, @tailwindcss/vite@^4.0.9, vite@^6.1.0, @vitejs/plugin-react@^4.3.4, name (+13 more)

### Community 1 - "App"
Cohesion: 0.22
Nodes (14): App(), getInitialLanguage(), AboutSection(), Footer(), HeroSection(), InstitutesSection(), CardEffects(), LanguageGate() (+6 more)

### Community 2 - "astroSinhala.jsx"
Cohesion: 0.29
Nodes (9): ASTRO_PAIRS, astroizeTree(), AstroText(), convertSinhalaRunToAstro(), ensureAstroFont(), escapeRegex(), getFontSnapshot(), listeners (+1 more)

### Community 3 - "P2: Layout, spacing and consistency"
Cohesion: 0.18
Nodes (11): 10. Mobile cards have too much padding and weak grouping, 11. The tablet layout (768 px) is just the mobile layout stretched, 12. About section: unbalanced columns and uneven alignment, 13. Timetable filter tabs, 14. Timetable cards, 15. Offerings grid, 16. Things that look clickable but aren't, 17. Hero decorative chips (+3 more)

### Community 4 - "Nextgen Maths: UI/UX Audit"
Cohesion: 0.13
Nodes (14): 1. Mobile navbar overflows, so the menu button can't be reached on any phone, 2. The custom CSS cancels Tailwind's border and hover classes on 17 cards, 3. The floating WhatsApp button covers footer content, 4. Sinhala display headings use the Astro 11 legacy font (ASCII-mapped glyphs), 5. Type is too small, especially for Sinhala, 6. Touch and click targets below the WCAG 2.5.8 minimum (24 × 24 px), 7. The teacher's name is cut off in the hero caption, 8. Sinhala layout breaks at 1024 px (+6 more)

### Community 5 - "App.jsx"
Cohesion: 0.29
Nodes (12): framer-motion, lucide-react, react, ExpandableContent(), CONTENT, INSTITUTES, RAW_CONTENT, RAW_INSTITUTES (+4 more)

### Community 6 - "MathCheck.jsx"
Cohesion: 0.83
Nodes (3): makeQuestion(), MathCheck(), randomInt()

### Community 7 - "Nextgen Maths — H.M. Sashika Lakmal Dahanayake"
Cohesion: 0.40
Nodes (4): Deploying to Hostinger, Easy Customization (`clazz.lk` Team Guide), Nextgen Maths — H.M. Sashika Lakmal Dahanayake, Quick Commands

### Community 8 - "steps"
Cohesion: 0.14
Nodes (14): environment, runs-on, steps, name, url, jobs, deploy, id (+6 more)

### Community 9 - "deploy.yml"
Cohesion: 0.15
Nodes (12): concurrency, cancel-in-progress, group, name, on, push, workflow_dispatch, permissions (+4 more)

### Community 10 - "MathBackdrop.jsx"
Cohesion: 0.60
Nodes (3): EQUATIONS, FloatingEquations(), MathBackdrop()

### Community 11 - "dependencies"
Cohesion: 0.25
Nodes (6): dependencies, framer-motion@^11.15.0, lucide-react@^0.468.0, react@^18.3.1, react-dom@^18.3.1, react-dom

### Community 13 - "MathLoader.jsx"
Cohesion: 0.50
Nodes (3): FORMULAS, MathLoader(), WAVE_PATH

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.jsx` to `package.json`, `App`, `astroSinhala.jsx`, `MathCheck.jsx`, `MathBackdrop.jsx`, `dependencies`, `MathLoader.jsx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1225296442687747 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `App.jsx` to `package.json`, `App`, `dependencies`, `MathCheck.jsx`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `Nextgen Maths: UI/UX Audit` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `App.jsx` to `package.json`, `App`, `MathCheck.jsx`, `dependencies`, `MathLoader.jsx`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._