# Portfolio Website — Task 03: Software Design and UML

**Author:** Arailym Yerzhan · **Date:** 2026-12-06 · **Inputs:** Task 01 (Requirements Baseline), Task 02 (Content, Privacy and Ethics)

This section defines the structure of the portfolio before implementation: sitemap, wireframes, UML models, architecture and key design decisions. All diagrams are stored as editable source files (Mermaid, PlantUML) in `docs/design/`.

## 1. Design Artifacts

| ID | Artifact | File | Format |
|---|---|---|---|
| D-01 | Sitemap | `diagrams/sitemap.mmd` | Mermaid |
| D-02 | Wireframes (desktop, mobile) | `wireframes/wireframes.md` | Low-fidelity text wireframes |
| D-03 | Use Case diagram | `diagrams/use-case.puml` | PlantUML |
| D-04 | Component diagram | `diagrams/component.puml` | PlantUML |

To render: paste a `.mmd` file into mermaid.live and a `.puml` file into plantuml.com, or use the Mermaid / PlantUML extension in VS Code.

## 2. Sitemap and Navigation

The site is a **single page** (`index.html`) with one anchored section per content area; an optional project detail view is reserved for later (Task 01, §3).

| Anchor | Section | Task 01 ref. |
|---|---|---|
| `#about` | Hero / About | FR-01 |
| `#education` | Education, completed courses | FR-03, FR-04 |
| `#skills` | Technical skills, languages | FR-05 |
| `#projects` | Project cards, category filter | FR-06, FR-07 |
| `#achievements` | Physics Olympiad placements | FR-08 |
| `#experience` | Volunteering (Samgau Bilim Foundation) | FR-09 |
| `#interests` | Interests, future plans | FR-10 |
| `#contact` | Email, GitHub, LinkedIn, CV | FR-11, FR-12 |

**Navigation:** a sticky header holds the menu and the language switcher. On screens below 768 px the menu collapses into a button that opens a full-width overlay and closes after a link is chosen (AC-02.2). All links are keyboard-reachable with visible focus (NFR-03). External links open in a new tab with `rel="noopener noreferrer"` (NFR-06).

## 3. Wireframes

See `wireframes/wireframes.md`. Desktop uses a multi-column grid (3 project cards per row, side-by-side Achievements and Experience); mobile is a single column with stacked cards, wrapping tags and a hamburger menu. Missing owner data is shown with the `Placeholder` component (Task 02, §5).

## 4. Architecture

**Style:** static, client-side rendered single page. No server, database or user accounts (C-01, E-01). Hosted on GitHub Pages or Netlify over HTTPS (C-02, NFR-06, NFR-09).

**Planned folder structure:**

```
portfolio-website/
├── index.html              semantic skeleton: header, 8 <section>s, footer
├── assets/
│   ├── css/styles.css      CSS variables, mobile-first breakpoints
│   ├── js/main.js          bootstraps the page
│   ├── js/i18n.js          language loading and switching
│   ├── js/renderer.js      builds sections from content data
│   ├── js/components/      reusable UI components (below)
│   ├── img/                own or licensed images, metadata stripped
│   └── cv/cv.pdf           [owner to supply]
├── content/
│   ├── en.json             all site text in English
│   ├── kk.json             Kazakh (planned)
│   └── ru.json             Russian (planned)
└── docs/design/            this document and diagrams
```

**Components and reuse** (see `diagrams/component.puml`):

| Component | Responsibility | Reused in | Task 01 ref. |
|---|---|---|---|
| NavBar | Section links, mobile menu | Header | FR-02 |
| LanguageSwitcher | Select EN / KZ / RU | Header, mobile menu | — (Task 02) |
| SectionHeader | Section title and anchor | All 8 sections | — |
| Card | Title, text, optional image and links | Projects, Achievements, Experience, Education | FR-03, FR-06, FR-08, FR-09 |
| TagList | Row of labelled tags | Skills, project technologies | FR-05, FR-06 |
| ProjectFilter | Show/hide cards by category | Projects | FR-07 |
| ContactLinks | Email, GitHub, LinkedIn, CV button | Contact, Hero | FR-11, FR-12 |
| Placeholder | Visible marker for missing owner data | Any section | C-03, AC-05.1 |
| BackToTop | Scroll to top | Footer | FR-13 |

## 5. Content Storage and Language Switching

**Content storage.** All text lives in one JSON file per language in `content/`, following the Content Inventory IDs from Task 02 (CI-01 … CI-19). Adding a project means adding one entry to the `projects` array; the renderer creates the card (NFR-07, AC-10.1). A field the owner has not supplied keeps the value `null` and is rendered by `Placeholder`.

Example structure (abridged):

```json
{
  "hero": { "name": "Arailym Yerzhan", "title": "3rd-year Information Systems student at KBTU", "intro": null },
  "projects": [
    { "id": "food-delivery", "title": "Food Delivery System", "category": "web", "description": null, "tech": [], "repo": null }
  ]
}
```

**Language switching.**

1. On load, `i18n.js` picks the language: saved choice → browser language → English.
2. It fetches `content/<lang>.json`, sets `<html lang="…">`, and `renderer.js` redraws the sections.
3. The switcher saves the choice in `localStorage` so it persists between visits; no cookies are used (NFR-05).
4. A key missing in `kk.json` or `ru.json` falls back to English.
5. Only English is enabled in release 1 (Task 01, E-04). KZ and RU appear in the switcher once their files are approved by the owner (Task 02, PER-04).

## 6. Design Decisions and Trade-offs

| ID | Decision | Alternatives | Benefits | Trade-offs |
|---|---|---|---|---|
| DD-01 | Vanilla HTML, CSS and JavaScript instead of a framework | Angular (known to the owner) | No build step; small page weight (NFR-04); deploys directly to free hosting; easy to maintain | Components are written by hand; no built-in routing or i18n library |
| DD-02 | Single page with anchored sections | Multi-page site | Fast navigation, one request, simple structure for a small content volume | Longer page; deep links rely on anchors; per-section SEO is weaker |
| DD-03 | Content in per-language JSON files rendered by JavaScript | Text written directly in HTML | Content separated from layout (NFR-07); translations are added without touching code | Content needs JavaScript; search engines and no-JS users get less. Mitigation: English hero and contact text are also written statically in `index.html` |

## 7. Third-Party Components and Licenses

The site needs no third-party code. If optional assets are used, only the following openly licensed ones are allowed (Task 02, PER-02):

| Component | Use | License | Condition |
|---|---|---|---|
| Inter font | Body and heading text | SIL Open Font License 1.1 | Keep the license notice; or use a system font stack (no license needed) |
| Lucide icons | Interface icons (menu, arrow, mail) | ISC | Keep the copyright notice |
| Simple Icons | GitHub and LinkedIn logos | CC0 1.0 (icons); brand marks follow each brand's guidelines | Use logos only to link to the owner's profiles |
| modern-normalize | Consistent CSS defaults | MIT | Keep the license header |
| Mermaid / PlantUML | Diagrams in documentation only, not shipped with the site | MIT / GPL-3.0 | Documentation tools only |

All licenses are listed in the footer "Credits & licenses" note. Own components (Section 4) are written for this project.

## 8. Traceability Summary

| Design element | Covers |
|---|---|
| Sitemap D-01, NavBar | FR-02, US-02, AC-02.1, AC-02.2 |
| Wireframes D-02 | NFR-01, NFR-02 |
| Use Case diagram D-03 | US-01 – US-13 |
| Component diagram D-04, Card, TagList, renderer | FR-03 – FR-12, NFR-07, AC-10.1 |
| Placeholder component | C-03, AC-03.2, AC-05.1, Task 02 §5 |
| Language switching | Task 01 E-04, Task 02 CI inventory, PER-04 |
| Licenses table | Task 02 PER-02 |
