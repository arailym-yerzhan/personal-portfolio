# AGENTS.md — rules for developers and AI agents

Read this before changing anything in the portfolio.

## Sources of truth

1. `content/en.json` — the only place for site text and personal data.
2. Task 01 requirements (FR-xx, NFR-xx, US-xx, AC-xx) — what the site must do.
3. Task 02 content and privacy rules — what may be published.
4. `docs/design/` (Task 03) — structure, components, decisions DD-01…DD-03.
5. The approved design concept "Three Lines" — colours, fonts, patterns (tokens at the top of `styles.css`).

When these disagree, ask the owner; do not guess.

## Content rules

- **Never invent** personal details, achievements, dates, roles, links or numbers. Missing data stays `null` and renders as a placeholder.
- Do not publish: phone number, home address, student ID, date of birth, grades, other people's personal data.
- LinkedIn and CV are not shown until the owner provides them.
- Write the full email address only in `contact.emailUser` + `contact.emailDomain`, never joined in the source.
- Team projects must say they are team projects and state the owner's role.

## Emblem rules

- Use only the files in `assets/img/emblem-*.webp`. Never redraw, recolour, crop, stretch or animate them.
- Show them on a white medallion with breathing room, all at the same size.
- Identity elsewhere comes from the patterns (`.pattern--pages`, `.pattern--colonnade`, `.pattern--ascent`) and palette tokens, not from repeating the emblems.

## Code rules

- **No dependencies and no build step.** Plain HTML, CSS and ES modules. Do not add npm packages, frameworks or CDNs.
- **No inline styles or scripts** in HTML (the Content Security Policy blocks them). Styles go in `styles.css`, behaviour in `assets/js/`.
- Insert data with `textContent` (use `el()` from `components/dom.js`). Never use `innerHTML` with content.
- External links: `externalLink()` helper (`target="_blank" rel="noopener noreferrer"` plus hidden "(opens in a new tab)").
- One component per file in `assets/js/components/`, named in kebab-case, exporting a PascalCase builder (`ProjectCard`) or an `init…` function for behaviour.
- CSS: use the tokens in `:root`; mobile-first; breakpoints 640, 860, 1024 px; BEM-like class names (`block__element--modifier`).
- Comments explain *why* and reference requirement IDs where useful.

## Accessibility rules (NFR-03, WCAG 2.1 AA)

- One `h1`; headings in order; landmarks (`header`, `nav`, `main`, `footer`).
- Text contrast ≥ 4.5:1. Sand `#CCB593` is for dark backgrounds only; on light use `--sand-dark`.
- Interactive targets ≥ 44 × 44 px and a visible focus ring.
- Real `<button>` and `<a href>` only; toggles use `aria-pressed` / `aria-expanded`.
- Every image has `alt`; decorative images use `alt=""`.
- Respect `prefers-reduced-motion`.

## Performance rules (NFR-04)

- Images: WebP, about 1400 px wide for screenshots, 256 px for emblems; always set `width` and `height`; `loading="lazy"` below the first screen.
- Keep the local page weight under 1.5 MB (checked by the tests).

## i18n

- `content/en.json` is the source; `kk.json` and `ru.json` contain the same keys with translated text only.
- Arrays are merged item by item in the same order as `en.json`: never reorder them in one file only. Images, links and categories stay in `en.json`.
- Every text change is made in all three files in the same commit. The tests flag English words left in KZ/RU.
- Names, brands and technologies stay in Latin script (Arailym Yerzhan, BIL (KTL), Samgau Bilim, GitHub, Power BI…).
- Files are UTF-8 without BOM. Headings use Bodoni Moda for Latin and Old Standard TT for Cyrillic (Kazakh letters included).

## Before you finish a change

1. `python3 tests/smoke_test.py` — all checks must pass.
2. Look at `tests/screenshots/` for mobile and desktop.
3. Update `README.md` if structure, features or commands changed.
4. Record AI-assisted work in `docs/ai-evidence/` (prompt + what changed).
