# Implementation report — first release

**Date:** 2026-12-06 · **Prompt:** `01-initial-prompt.md` · **First working version:** `v1-first-working-version.zip`

## What was built

A static, single-page, responsive portfolio following Task 01 requirements, the Task 03 architecture and the approved "Three Lines" design.

| Area | Result |
|---|---|
| Sections | Hero/About, The path (education, achievements, volunteering), Tools & languages, Selected work, Beyond study, Contact, Footer |
| Navigation | Sticky header; desktop links with current-section highlight; mobile overlay menu with focus trap, Escape and close-on-link |
| Projects | 3 cards from JSON with screenshots, roles, technologies, GitHub links; filter All / Web / Data with aria-pressed and live status |
| Emblems | "Seal chain" in the hero; medallions on patterned bands in The path; patterns derived from each emblem |
| Content | All text in `content/en.json`; one placeholder left (Data Analytics programme name) |
| i18n | EN enabled; KZ/RU buttons visible but disabled until translations are approved (Task 01 E-04) |
| Privacy | No LinkedIn, CV, phone, address or student ID; email joined in the browser; no cookies or tracking |
| Security | CSP meta tag, no inline scripts/styles, `textContent` only, `rel="noopener noreferrer"` |

## Technologies

HTML5, CSS3 (custom properties, grid, flexbox), JavaScript ES modules, JSON content. No frameworks, no npm dependencies, no build step. Fonts from Google Fonts (OFL). Tests: Python 3 + Playwright (dev only).

## Tests

`python3 tests/smoke_test.py` — **68/68 checks passed**:

- Static: JSON valid, every referenced file exists, no inline styles, local page weight about 230 KB (< 1.5 MB).
- At 360, 768, 1280 and 1440 px: no JS errors, no horizontal scroll, all sections rendered, one h1, menu button only below 860 px, touch targets ≥ 44 px.
- Mobile menu: opens, focus to first link, label changes, Escape closes and returns focus, link closes menu and scrolls to section.
- Desktop navigation scrolls to sections.
- Filter: 1 / 2 / 3 visible cards, aria-pressed, live region text.
- External links safe; all three GitHub links and the mailto link present; full email not in source; no LinkedIn/CV.
- Images have alt; decorative emblems inside a labelled link; `lang="en"`; KZ/RU disabled; skip link is first in tab order; focus ring visible.
- Opening `index.html` as a file shows a clear message instead of empty sections.

Visual check of screenshots at all four widths.

## Deviations from earlier documents

- Task 03 sitemap listed Education, Achievements and Experience as separate anchors; the approved design merges them into "The path". Anchors `#education`, `#achievements` and `#experience` still exist inside it.
- The courses list (FR-04) and CV download (FR-12) were removed at the owner's request.

## Remaining issues

1. Fonts load from Google Fonts (third-party request). Self-hosting the WOFF2 files would improve privacy and speed; not done because the build environment had no network access.
2. Lighthouse and axe audits were not run (tools not available offline); contrast was checked by calculation against the palette.
3. KZ and RU translations are not written yet.
4. GitHub username differs between the owner's link (`arailym-yerzhan`) and the JetFood README (`araylim-yerzhan`); needs confirmation.
5. The Data Analytics training programme name is still a placeholder.
6. Not yet deployed; the live URL in README.md is a placeholder.
