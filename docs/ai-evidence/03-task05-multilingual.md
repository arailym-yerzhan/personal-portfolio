# AI Evidence — Task 05: three-language version

**Date:** 2026-12-06 · **Tool:** Claude (Anthropic)

## Prompt (verbatim)

> Complete Task 5 for my portfolio website: implement a fully functional three-language experience in English, Kazakh, and Russian. Requirements: 1. Translate all website content, including navigation, buttons, headings, project descriptions, skills, education, achievements, contact section, and footer. 2. Implement a working language switcher for EN / KZ / RU. 3. When switching languages, update the entire website instantly without reloading the page. 4. Keep the same design, layout, animations, and functionality in all languages. 5. Use the existing project structure and JSON content files. Avoid unnecessary changes. 6. Ensure correct UTF-8 encoding and proper display of Kazakh and Russian characters. 7. Check that no text remains untranslated in any language. 8. Preserve all existing functionality and ensure the website works correctly. After completing the task, list the modified files and explain how to test the language switcher. Do not redesign the website or add unrelated features.

## Result

- New `content/kk.json`, `content/ru.json` (text only, merged onto `en.json`).
- Switcher enabled for EN / KZ / RU; page re-renders in place, keeps filter and reading position, remembers the choice.
- Cyrillic-capable heading font (Old Standard TT) added behind Bodoni Moda.
- Tests: 102/102 passed, including automatic detection of leftover English text in KZ/RU.

## Owner review needed

Translations were written by AI and should be read by a native speaker before submission, especially the Kazakh text.
