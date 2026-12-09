# Graph Report - nextgen maths  (2026-12-10)

## Corpus Check
- 25 files · ~18,878 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 3, .ttf 1, .woff 1)

## Summary
- 147 nodes · 279 edges · 11 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4af5be15`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- App.jsx
- astroSinhala.jsx
- LanguageGate.jsx
- Nextgen Maths: UI/UX Audit
- App.jsx
- dependencies
- Nextgen Maths — H.M. Sashika Lakmal Dahanayake
- steps
- deploy.yml
- MathBackdrop.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 20 edges
2. `App()` - 16 edges
3. `lucide-react` - 14 edges
4. `CONTENT` - 11 edges
5. `P2: Layout, spacing and consistency` - 11 edges
6. `si()` - 10 edges
7. `SectionHeader()` - 10 edges
8. `framer-motion` - 10 edges
9. `SITE_CONFIG` - 9 edges
10. `Nextgen Maths: UI/UX Audit` - 7 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `ensureAstroFont()`  [EXTRACTED]
  src/App.jsx → src/utils/astroSinhala.jsx
- `App()` --calls--> `si()`  [EXTRACTED]
  src/App.jsx → src/utils/astroSinhala.jsx
- `AboutSection()` --calls--> `si()`  [EXTRACTED]
  src/components/AboutSection.jsx → src/utils/astroSinhala.jsx
- `LanguageGate()` --calls--> `si()`  [EXTRACTED]
  src/components/LanguageGate.jsx → src/utils/astroSinhala.jsx
- `App()` --calls--> `Footer()`  [EXTRACTED]
  src/App.jsx → src/components/Footer.jsx

## Import Cycles
- None detected.

## Communities (11 total, 0 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.14
Nodes (17): devDependencies, tailwindcss@^4.0.9, @tailwindcss/vite@^4.0.9, vite@^6.1.0, @vitejs/plugin-react@^4.3.4, name, private, scripts (+9 more)

### Community 1 - "App.jsx"
Cohesion: 0.20
Nodes (13): App(), getInitialLanguage(), AboutSection(), ExpandableContent(), HeroSection(), InstitutesSection(), FORMULAS, MathLoader() (+5 more)

### Community 2 - "astroSinhala.jsx"
Cohesion: 0.24
Nodes (11): Navbar(), ASTRO_PAIRS, astroizeTree(), AstroText(), convertSinhalaRunToAstro(), ensureAstroFont(), escapeRegex(), getFontSnapshot() (+3 more)

### Community 3 - "LanguageGate.jsx"
Cohesion: 0.60
Nodes (4): LanguageGate(), makeQuestion(), MathCheck(), randomInt()

### Community 4 - "Nextgen Maths: UI/UX Audit"
Cohesion: 0.08
Nodes (25): 10. Mobile cards have too much padding and weak grouping, 11. The tablet layout (768 px) is just the mobile layout stretched, 12. About section: unbalanced columns and uneven alignment, 13. Timetable filter tabs, 14. Timetable cards, 15. Offerings grid, 16. Things that look clickable but aren't, 17. Hero decorative chips (+17 more)

### Community 5 - "App.jsx"
Cohesion: 0.28
Nodes (12): framer-motion, lucide-react, react, Footer(), CONTENT, INSTITUTES, RAW_CONTENT, RAW_INSTITUTES (+4 more)

### Community 6 - "dependencies"
Cohesion: 0.25
Nodes (6): dependencies, framer-motion@^11.15.0, lucide-react@^0.468.0, react@^18.3.1, react-dom@^18.3.1, react-dom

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

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.jsx` to `package.json`, `App.jsx`, `astroSinhala.jsx`, `LanguageGate.jsx`, `dependencies`, `MathBackdrop.jsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.14035087719298245 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `App.jsx` to `package.json`, `LanguageGate.jsx`, `dependencies`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `Nextgen Maths: UI/UX Audit` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `App.jsx` to `package.json`, `App.jsx`, `LanguageGate.jsx`, `dependencies`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `steps` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._