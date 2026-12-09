# Graph Report - nextgen maths  (2026-12-10)

## Corpus Check
- 24 files · ~18,732 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: (none) 2, .ttf 1, .woff 1)

## Summary
- 120 nodes · 253 edges · 11 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- package.json
- App.jsx
- astroSinhala.jsx
- LanguageGate.jsx
- Nextgen Maths: UI/UX Audit
- App.jsx
- dependencies
- Nextgen Maths — H.M. Sashika Lakmal Dahanayake
- P2: Layout, spacing and consistency
- MathLoader.jsx
- MathBackdrop.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 20 edges
2. `App()` - 16 edges
3. `lucide-react` - 14 edges
4. `CONTENT` - 11 edges
5. `P2: Layout, spacing and consistency` - 11 edges
6. `SectionHeader()` - 10 edges
7. `si()` - 10 edges
8. `framer-motion` - 10 edges
9. `SITE_CONFIG` - 9 edges
10. `Nextgen Maths: UI/UX Audit` - 7 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `MathLoader()`  [EXTRACTED]
  src/App.jsx → src/components/MathLoader.jsx
- `App()` --calls--> `MathBackdrop()`  [EXTRACTED]
  src/App.jsx → src/components/MathBackdrop.jsx
- `App()` --calls--> `Footer()`  [EXTRACTED]
  src/App.jsx → src/components/Footer.jsx
- `App()` --calls--> `HeroSection()`  [EXTRACTED]
  src/App.jsx → src/components/HeroSection.jsx
- `App()` --calls--> `ensureAstroFont()`  [EXTRACTED]
  src/App.jsx → src/utils/astroSinhala.jsx

## Import Cycles
- None detected.

## Communities (11 total, 0 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.14
Nodes (17): devDependencies, tailwindcss@^4.0.9, @tailwindcss/vite@^4.0.9, vite@^6.1.0, @vitejs/plugin-react@^4.3.4, name, private, scripts (+9 more)

### Community 1 - "App.jsx"
Cohesion: 0.26
Nodes (13): App(), getInitialLanguage(), AboutSection(), ExpandableContent(), HeroSection(), InstitutesSection(), LanguageGate(), Navbar() (+5 more)

### Community 2 - "astroSinhala.jsx"
Cohesion: 0.29
Nodes (9): ASTRO_PAIRS, astroizeTree(), AstroText(), convertSinhalaRunToAstro(), ensureAstroFont(), escapeRegex(), getFontSnapshot(), listeners (+1 more)

### Community 3 - "LanguageGate.jsx"
Cohesion: 0.83
Nodes (3): makeQuestion(), MathCheck(), randomInt()

### Community 4 - "Nextgen Maths: UI/UX Audit"
Cohesion: 0.13
Nodes (14): 1. Mobile navbar overflows, so the menu button can't be reached on any phone, 2. The custom CSS cancels Tailwind's border and hover classes on 17 cards, 3. The floating WhatsApp button covers footer content, 4. Sinhala display headings use the Astro 11 legacy font (ASCII-mapped glyphs), 5. Type is too small, especially for Sinhala, 6. Touch and click targets below the WCAG 2.5.8 minimum (24 × 24 px), 7. The teacher's name is cut off in the hero caption, 8. Sinhala layout breaks at 1024 px (+6 more)

### Community 5 - "App.jsx"
Cohesion: 0.28
Nodes (12): framer-motion, lucide-react, react, Footer(), CONTENT, INSTITUTES, RAW_CONTENT, RAW_INSTITUTES (+4 more)

### Community 6 - "dependencies"
Cohesion: 0.25
Nodes (6): dependencies, framer-motion@^11.15.0, lucide-react@^0.468.0, react@^18.3.1, react-dom@^18.3.1, react-dom

### Community 7 - "Nextgen Maths — H.M. Sashika Lakmal Dahanayake"
Cohesion: 0.40
Nodes (4): Deploying to Hostinger, Easy Customization (`clazz.lk` Team Guide), Nextgen Maths — H.M. Sashika Lakmal Dahanayake, Quick Commands

### Community 8 - "P2: Layout, spacing and consistency"
Cohesion: 0.18
Nodes (11): 10. Mobile cards have too much padding and weak grouping, 11. The tablet layout (768 px) is just the mobile layout stretched, 12. About section: unbalanced columns and uneven alignment, 13. Timetable filter tabs, 14. Timetable cards, 15. Offerings grid, 16. Things that look clickable but aren't, 17. Hero decorative chips (+3 more)

### Community 9 - "MathLoader.jsx"
Cohesion: 0.50
Nodes (3): FORMULAS, MathLoader(), WAVE_PATH

### Community 10 - "MathBackdrop.jsx"
Cohesion: 0.60
Nodes (3): EQUATIONS, FloatingEquations(), MathBackdrop()

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.jsx` to `package.json`, `astroSinhala.jsx`, `LanguageGate.jsx`, `dependencies`, `MathLoader.jsx`, `MathBackdrop.jsx`?**
  _High betweenness centrality (0.165) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.14035087719298245 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `App.jsx` to `package.json`, `LanguageGate.jsx`, `dependencies`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `Nextgen Maths: UI/UX Audit` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `App.jsx` to `package.json`, `MathLoader.jsx`, `LanguageGate.jsx`, `dependencies`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._