# Arailym Yerzhan — Portfolio Website

Personal portfolio of **Arailym Yerzhan**, 3rd-year Information Systems student at Kazakh-British Technical University (KBTU). One page that brings together education, skills, projects, achievements, volunteering and contacts for recruiters, internship coordinators, teachers and teammates.

**Live site:** [link to be added after deployment]

## Features

| Feature | Task 01 reference |
|---|---|
| Hero with name, About text and a "seal chain" of the three emblems | FR-01 |
| Sticky header, desktop navigation, mobile overlay menu (Escape, focus trap, closes on link) | FR-02, AC-02.1, AC-02.2 |
| Highlight of the section in view | FR-02 |
| "The path": BIL (KTL), KBTU and Samgau Bilim Foundation with emblems and line patterns | FR-03, FR-08, FR-09 |
| Skills and language levels | FR-05 |
| Project cards with screenshots, roles, technologies and GitHub links | FR-06 |
| Project filter (All / Web development / Data analytics) with a live-region status | FR-07, AC-05.3 |
| Interests and next steps | FR-10 |
| Contact: email (assembled in the browser) and GitHub | FR-11 |
| Back to top link in the footer | FR-13 |
| Full English, Kazakh and Russian versions; switcher updates the page instantly, keeps the filter and reading position, remembers the choice | Task 05, Task 03 §5 |

LinkedIn and CV download are intentionally not shown (not available yet).

## Technologies

- HTML5 (semantic sections, landmarks, skip link)
- CSS3 (custom properties, grid, flexbox, mobile-first media queries, no framework)
- JavaScript (ES modules, no framework, no build step, no npm dependencies)
- Content in JSON (`content/en.json`, `content/kk.json`, `content/ru.json`, UTF-8)
- Fonts: Bodoni Moda, Old Standard TT (Cyrillic headings), Manrope, JetBrains Mono via Google Fonts (SIL Open Font License 1.1)
- Dev-only tests: Python 3 + Playwright

## Project structure

```
portfolio-website/
├── index.html                 Page skeleton, static hero/contact text, CSP
├── assets/
│   ├── css/styles.css         All styles: tokens → base → components → sections
│   ├── js/main.js             Bootstraps language → content → render → behaviour
│   ├── js/i18n.js             Language choice, JSON loading, English fallback
│   ├── js/renderer.js         Builds sections from content JSON
│   ├── js/components/         Reusable UI pieces (see Task 03 §4)
│   │   ├── dom.js             el() helper and safe external links
│   │   ├── nav-bar.js         Mobile menu, scroll state, current section
│   │   ├── language-switcher.js
│   │   ├── project-filter.js
│   │   ├── project-card.js
│   │   ├── path-chapter.js
│   │   ├── tag-list.js
│   │   ├── contact-links.js
│   │   └── placeholder.js
│   └── img/                   Emblems, project screenshots (WebP), favicon
├── content/
│   ├── en.json                All site text and data (source language)
│   ├── kk.json                Kazakh text only, merged onto en.json
│   └── ru.json                Russian text only, merged onto en.json
├── tests/smoke_test.py        Automated checks (dev only, not deployed)
├── docs/
│   ├── design/                Task 03: design doc, sitemap, UML, wireframes
│   └── ai-evidence/           Original prompt and first working version
├── AGENTS.md                  Rules for developers and AI agents
└── README.md
```

## Run locally

The page loads its content with `fetch`, so it must be served over HTTP (opening `index.html` as a file shows a message instead of the content).

```bash
cd portfolio-website
python3 -m http.server 8000
# open http://localhost:8000
```

Any static server works (`npx serve`, VS Code Live Server).

## Edit content

All text lives in `content/en.json`; `kk.json` and `ru.json` hold the same keys with translated text only.

- **Add a project:** add one object to `projects` (id, number, category `web` or `data`, layout `tall` | `wide` | `feature`, title, meta, description, tech, link or `null`, image). Put the screenshot in `assets/img/` as WebP, about 1400 px wide.
- **Missing data:** set the value to `null`; the page shows a visible `[… to be added]` placeholder instead of inventing text.
- **Change a text:** edit it in all three files. Arrays (path, projects, skills) are matched by position, so keep the same order as `en.json`; image paths and links live only in `en.json`.
- **Missing translation:** a key left out of `kk.json` / `ru.json` falls back to English (the tests report leftover English words).

## Test

```bash
python3 tests/smoke_test.py
```

The script starts a local server and checks, at 360, 768, 1280 and 1440 px: no JavaScript errors, no horizontal scroll, rendering of all sections, 44 px touch targets, mobile menu behaviour, navigation, project filter, external link safety, alt text, keyboard focus, language state and the file-opening message. Screenshots are saved to `tests/screenshots/`.

## Deploy (GitHub Pages)

1. Push the folder to a public GitHub repository.
2. Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. The site is published at `https://<username>.github.io/<repository>/` over HTTPS.

`tests/` and `docs/` are harmless if published; delete them from the deployed branch if you prefer.

## Privacy and security

- No cookies, analytics or tracking. The language choice is kept in `localStorage` only.
- No phone number, address, student ID or date of birth (Task 02 §2).
- The email address is stored in two parts and joined in the browser to reduce scraping.
- Content Security Policy allows scripts and styles only from this site (plus Google Fonts CSS/fonts); text from JSON is inserted with `textContent`, never `innerHTML`.
- External links open in a new tab with `rel="noopener noreferrer"`.

## Credits and licences

- Emblems belong to KBTU, BIL (KTL) and Samgau Bilim Foundation; used with the owner's approval and not modified.
- Project screenshots: the owner's own projects (JetFood — team project; Expense Tracking App — team project; coffee analytics dashboard).
- Fonts: SIL Open Font License 1.1.
- Code: written for this project.
