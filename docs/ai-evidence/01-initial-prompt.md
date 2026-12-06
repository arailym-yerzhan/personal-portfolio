# AI Evidence — Initial implementation prompt

**Date:** 2026-12-06 · **Tool:** Claude (Anthropic) · **Author of prompt:** Arailym Yerzhan

## Prompt (verbatim, original language: Russian)

> Выступи в роли профессионального веб-разработчика. Начни реализацию моего сайта-портфолио на основе существующего проекта, требований Task 1 и дизайн-документации Task 3.
> Используй HTML5, CSS3 и JavaScript. Создай полноценный адаптивный сайт с чистым кодом и понятной структурой файлов. Следуй утверждённому дизайну, используй мои реальные данные и проекты. Реализуй навигацию, фильтрацию проектов, мобильное меню и остальные необходимые функции.
> Создай README.md и AGENTS.md с описанием проекта, структуры, инструкциями по запуску и правилами разработки. Проверь код, удали неиспользуемые зависимости и протестируй адаптивность и функциональность.
> Сохрани исходный промпт и первую рабочую версию для AI Evidence. В конце предоставь отчёт о реализации, используемых технологиях, проведённых тестах и оставшихся проблемах.

## Inputs given to the AI

- Task 01 — Requirements Baseline and Agile Plan (FR-01…FR-13, NFR-01…NFR-09, US-01…US-13).
- Task 02 — Content, Privacy and Ethics (content inventory, data classification, risks).
- Task 03 — Software Design and UML (`docs/design/`).
- Approved design concept "Three Lines" (Claude design canvas: desktop, mobile, style guide).
- Owner data: contacts, About text, project roles and links, education years, achievements, volunteering.
- Assets: emblems of KBTU, BIL (KTL), Samgau Bilim Foundation (used with the owner's approval); project screenshots.

## First working version

`docs/ai-evidence/v1-first-working-version.zip` — snapshot of the site taken right after the first version passed the automated tests, before any later edits.
