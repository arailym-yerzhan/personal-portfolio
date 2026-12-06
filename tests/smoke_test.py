"""
Smoke and responsiveness tests for the portfolio (dev-only, not deployed).

Run from the project root:
    python3 tests/smoke_test.py            # starts a local server on :8765
Requires: Python 3.10+, Playwright for Python with a Chromium/Chrome browser.
Screenshots are written to tests/screenshots/.

Each check prints PASS/FAIL with the Task 01 requirement it covers.
"""
from __future__ import annotations

import functools
import http.server
import json
import pathlib
import re
import sys
import threading

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
SHOTS = ROOT / "tests" / "screenshots"
PORT = 8765
URL = f"http://127.0.0.1:{PORT}/index.html"
VIEWPORTS = {"mobile-360": (360, 800), "tablet-768": (768, 1024), "laptop-1280": (1280, 800), "desktop-1440": (1440, 900)}

results: list[tuple[bool, str]] = []


def check(ok: bool, name: str, detail: str = "") -> None:
    results.append((ok, name))
    print(f"{'PASS' if ok else 'FAIL'}  {name}" + (f" — {detail}" if detail and not ok else ""))


def serve() -> http.server.ThreadingHTTPServer:
    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args):  # keep test output readable
            pass

    handler = functools.partial(QuietHandler, directory=str(ROOT))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server


def mirrors(base, other, path="") -> list[str]:
    """Keys in a translation that do not exist in en.json, or arrays of another length."""
    problems = []
    if isinstance(other, dict):
        for key, value in other.items():
            if not isinstance(base, dict) or key not in base:
                problems.append(f"{path}.{key} not in en.json")
            else:
                problems += mirrors(base[key], value, f"{path}.{key}")
    elif isinstance(other, list):
        if not isinstance(base, list) or len(base) != len(other):
            problems.append(f"{path}: array length differs from en.json")
        else:
            for i, (b, o) in enumerate(zip(base, other)):
                problems += mirrors(b, o, f"{path}[{i}]")
    return problems


def static_checks() -> None:
    content = json.loads((ROOT / "content" / "en.json").read_text(encoding="utf-8"))
    check(True, "content/en.json is valid JSON")
    for lang in ("kk", "ru"):
        raw = (ROOT / "content" / f"{lang}.json").read_bytes()
        check(not raw.startswith(b"\xef\xbb\xbf"), f"content/{lang}.json is UTF-8 without BOM")
        translation = json.loads(raw.decode("utf-8"))
        problems = mirrors(content, translation)
        check(not problems, f"content/{lang}.json mirrors en.json (Task 05)", "; ".join(problems))
    images = [c["emblem"]["src"] for c in content["path"]] + [p["image"]["src"] for p in content["projects"]]
    missing = [src for src in images if not (ROOT / src).exists()]
    check(not missing, "every image referenced in content exists", ", ".join(missing))
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    for src in re.findall(r'(?:src|href)="((?:assets|content)/[^"#]+)"', html):
        check((ROOT / src).exists(), f"index.html asset exists: {src}")
    check("style=" not in html, "no inline styles in index.html (CSP style-src 'self')")
    weight = sum(p.stat().st_size for p in [ROOT / "index.html", *(ROOT / "assets").rglob("*.*"), ROOT / "content" / "en.json"])
    check(weight < 1.5 * 1024 * 1024, f"local page weight {weight / 1024:.0f} KB < 1.5 MB (NFR-04)")


def browser_checks() -> None:
    SHOTS.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome")

        for name, (width, height) in VIEWPORTS.items():
            page = browser.new_page(viewport={"width": width, "height": height})
            errors: list[str] = []
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            # Google Fonts may be unreachable in offline test environments; the site falls back to system fonts.
            page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" and "fonts.g" not in (msg.location or {}).get("url", "") else None)
            page.goto(URL, wait_until="networkidle")
            page.wait_for_selector(".project")
            check(not errors, f"[{name}] no JavaScript errors", "; ".join(errors))
            overflow = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            check(overflow <= 0, f"[{name}] no horizontal scroll (NFR-01)", f"overflow {overflow}px")
            check(page.locator(".chapter").count() == 3, f"[{name}] 3 path chapters with emblems rendered")
            check(page.locator(".project").count() == 3, f"[{name}] 3 project cards rendered (FR-06)")
            check(page.locator("h1").count() == 1, f"[{name}] exactly one h1")
            toggle_visible = page.locator("#menu-toggle").is_visible()
            check(toggle_visible == (width < 860), f"[{name}] menu button shown only below 860px")
            small_targets = page.evaluate(
                """() => [...document.querySelectorAll('a, button')]
                    .filter(n => n.offsetParent !== null && !n.closest('.site-nav__list, .project__head'))
                    .map(n => n.getBoundingClientRect())
                    .filter(r => r.width > 0 && r.height < 44).length"""
            )
            check(small_targets == 0, f"[{name}] interactive targets ≥ 44px high", f"{small_targets} small")
            # Scroll through the page so lazy images load before the screenshot.
            page.evaluate("async () => { const imgs = [...document.images]; imgs.forEach(i => { i.loading = 'eager'; }); await Promise.all(imgs.map(i => i.decode().catch(() => null))); }")
            page.screenshot(path=str(SHOTS / f"{name}-first-screen.png"))
            page.screenshot(path=str(SHOTS / f"{name}.png"), full_page=True)
            page.close()

        # Mobile menu behaviour (FR-02, AC-02.2)
        page = browser.new_page(viewport={"width": 360, "height": 800})
        page.goto(URL, wait_until="networkidle")
        page.click("#menu-toggle")
        check(page.get_attribute("#menu-toggle", "aria-expanded") == "true", "menu opens; aria-expanded=true")
        check(page.locator("#site-menu").is_visible(), "menu overlay visible when open")
        check(page.evaluate("document.activeElement.getAttribute('href')") == "#path", "focus moves to the first menu link")
        check(page.get_attribute("#menu-toggle", "aria-label") == "Close menu", "toggle label changes to 'Close menu'")
        page.screenshot(path=str(SHOTS / "mobile-menu-open.png"))
        page.keyboard.press("Escape")
        check(page.get_attribute("#menu-toggle", "aria-expanded") == "false", "Escape closes the menu")
        check(page.evaluate("document.activeElement.id") == "menu-toggle", "focus returns to the menu button")
        page.click("#menu-toggle")
        page.click("#site-menu a[href='#projects']")
        page.wait_for_timeout(900)
        check(page.get_attribute("#menu-toggle", "aria-expanded") == "false", "choosing a link closes the menu (AC-02.2)")
        top = page.evaluate("document.getElementById('projects').getBoundingClientRect().top")
        check(0 <= top < 200, "link scrolls to its section (AC-02.1)", f"section top at {top:.0f}px")
        page.close()

        # Desktop navigation, filter, links, language
        page = browser.new_page(viewport={"width": 1280, "height": 800})
        page.goto(URL, wait_until="networkidle")
        check(page.locator(".site-nav").is_visible(), "desktop navigation visible")
        page.click("#site-menu a[href='#skills']")
        page.wait_for_timeout(900)
        top = page.evaluate("document.getElementById('skills').getBoundingClientRect().top")
        check(0 <= top < 200, "desktop nav link scrolls to its section", f"{top:.0f}px")

        def visible_cards() -> int:
            return page.locator(".project:not([hidden])").count()

        page.click("[data-filter='data']")
        check(visible_cards() == 1, "filter 'Data analytics' shows 1 project (AC-05.3)")
        check(page.get_attribute("[data-filter='data']", "aria-pressed") == "true", "active filter has aria-pressed=true")
        check(page.text_content("#project-status") == "Showing 1 of 3 projects", "live region announces the result")
        page.click("[data-filter='web']")
        check(visible_cards() == 2, "filter 'Web development' shows 2 projects")
        page.click("[data-filter='all']")
        check(visible_cards() == 3, "filter 'All' shows 3 projects")

        external = page.evaluate(
            """() => [...document.querySelectorAll('a[href^="http"]')].map(a => [a.href, a.target, a.rel])"""
        )
        bad = [href for href, target, rel in external if target != "_blank" or "noopener" not in rel]
        check(external and not bad, f"{len(external)} external links open in a new tab with rel=noopener (NFR-06)", str(bad))
        hrefs = [href for href, _, _ in external]
        for expected in ["https://github.com/aiym650/JetFood", "https://github.com/ka1akat/Web_Project", "https://github.com/arailym-yerzhan"]:
            check(expected in hrefs, f"link present: {expected}")
        check(page.locator("a[href='mailto:ar_yerzhan@kbtu.kz']").count() == 1, "email link built in the browser (FR-11)")
        html_source = (ROOT / "index.html").read_text(encoding="utf-8") + (ROOT / "content" / "en.json").read_text(encoding="utf-8")
        check("ar_yerzhan@kbtu.kz" not in html_source, "full email address not present in source files (Task 02 §4)")
        check("linkedin" not in html_source.lower() and "cv" not in re.findall(r"\b\w+\b", html_source.lower()), "no LinkedIn or CV elements")

        missing_alt = page.evaluate("[...document.images].filter(i => !i.hasAttribute('alt')).length")
        check(missing_alt == 0, "every image has an alt attribute (NFR-03)")
        decorative_ok = page.evaluate(
            "[...document.querySelectorAll('img[alt=\"\"]')].every(i => i.closest('a[aria-label]'))"
        )
        check(decorative_ok, "empty-alt emblems sit inside a labelled link")
        check(page.evaluate("document.documentElement.lang") == "en", "html lang='en'")
        disabled = page.evaluate("[...document.querySelectorAll('#language-switcher button:disabled')].map(b => b.dataset.lang)")
        check(disabled == [], "EN, KZ and RU are all enabled (Task 05)", str(disabled))
        check(page.locator(".placeholder").count() == 1, "one visible placeholder left (Data Analytics programme name)")

        # Keyboard: skip link first, focus ring visible
        page.goto(URL, wait_until="networkidle")
        page.keyboard.press("Tab")
        check(page.evaluate("document.activeElement.className") == "skip-link", "first Tab reaches the skip link (NFR-03)")
        page.keyboard.press("Tab")
        shadow = page.evaluate("getComputedStyle(document.activeElement).boxShadow")
        check(shadow not in ("none", ""), "focused element shows a visible focus ring")
        page.close()

        language_checks(browser)

        # Opened as a file: clear message instead of a blank page
        page = browser.new_page()
        page.goto((ROOT / "index.html").as_uri())
        page.wait_for_timeout(3000)
        check(page.locator(".content-error-message").is_visible(), "file:// opening shows the 'use a web server' message")
        page.close()

        browser.close()


# Latin words allowed inside Kazakh/Russian text: names, brands, technologies, codes.
LATIN_OK = {
    "arailym", "yerzhan", "en", "kz", "ru", "kbo", "bil", "ktl", "samgau", "bilim", "github", "python", "java",
    "javascript", "html", "css", "angular", "django", "sql", "power", "bi", "typescript", "rest", "framework",
    "leaflet", "sqlite", "jetfood", "jetpoints", "kpi", "ux", "ui", "frontend", "it", "ar_yerzhan", "kbtu",
    "c1", "b2",
}
TEXT_JS = """() => {
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode, el = node.parentElement;
    if (!node.textContent.trim() || el.closest('script, noscript, .content-error-message')) continue;
    out.push(node.textContent.trim());
  }
  document.querySelectorAll('[aria-label], img[alt], [title]').forEach((n) => {
    ['aria-label', 'alt', 'title'].forEach((a) => n.getAttribute(a) && out.push(n.getAttribute(a)));
  });
  out.push(document.title, document.querySelector('meta[name=description]').content);
  return out;
}"""


def untranslated(texts: list[str]) -> list[str]:
    found = []
    for text in texts:
        words = re.findall(r"[A-Za-z_][A-Za-z0-9_]+", text)
        bad = [w for w in words if w.lower() not in LATIN_OK]
        if bad:
            found.append(f"{text[:60]!r} ({', '.join(bad)})")
    return found


def wait_for_lang(page, lang: str) -> None:
    """Polls from Python: the site's CSP (script-src 'self') blocks Playwright's wait_for_function."""
    for _ in range(50):
        if page.evaluate("document.documentElement.lang") == lang:
            return
        page.wait_for_timeout(100)
    raise AssertionError(f"language {lang} was not applied")


def language_checks(browser) -> None:
    page = browser.new_page(viewport={"width": 1280, "height": 800})
    page.goto(URL, wait_until="networkidle")
    page.wait_for_selector(".project")
    page.evaluate("window.__noReload = true")
    page.click("[data-filter='data']")
    page.evaluate("window.scrollTo({ top: 1200, behavior: 'instant' })")
    english_title = page.title()
    # The section under the header is the one the reader is looking at.
    section_id = page.evaluate(
        "(() => { const h = document.querySelector('.site-header').offsetHeight;"
        " return [...document.querySelectorAll('main > section[id]')]"
        ".filter(s => s.getBoundingClientRect().top <= h + 1).pop().id; })()"
    )
    reading = f"document.getElementById('{section_id}').getBoundingClientRect().top"
    skills_top = page.evaluate(reading)

    expectations = {
        "kk": {"nav": "Жобалар", "hero": "Мен ҚБТУ-дағы", "status": "Көрсетілген жобалар: 1 / 3"},
        "ru": {"nav": "Проекты", "hero": "Я студентка КБТУ", "status": "Показано проектов: 1 из 3"},
    }
    for lang, expect in expectations.items():
        # element.click(): Playwright's own click scrolls the page first, which would hide a real jump.
        page.locator(f"#language-switcher button[data-lang='{lang}']").evaluate("button => button.click()")
        wait_for_lang(page, lang)
        check(page.evaluate("window.__noReload === true"), f"[{lang}] switched without reloading the page")
        moved = abs(page.evaluate(reading) - skills_top)
        check(moved < 2, f"[{lang}] reader stays at the same place on the page (#{section_id})", f"moved {moved:.0f}px")
        check(page.get_attribute(f"#language-switcher button[data-lang='{lang}']", "aria-pressed") == "true", f"[{lang}] its button is pressed")
        check(page.title() != english_title, f"[{lang}] page title translated")
        check(page.text_content("#site-menu a[href='#projects']") == expect["nav"], f"[{lang}] navigation translated")
        check(expect["hero"] in page.text_content(".hero__intro"), f"[{lang}] About text translated")
        check(page.locator(".project:not([hidden])").count() == 1, f"[{lang}] project filter kept (1 card)")
        check(page.text_content("#project-status") == expect["status"], f"[{lang}] filter status translated")
        leftovers = untranslated(page.evaluate(TEXT_JS))
        check(not leftovers, f"[{lang}] no untranslated text, labels or alt text", "; ".join(leftovers))
        check(page.locator("img[src*='emblem']").count() == 6 and page.locator(".project img").count() == 3, f"[{lang}] emblems and screenshots still shown")
        check(page.locator("a[href='mailto:ar_yerzhan@kbtu.kz']").count() == 1, f"[{lang}] contact links still work")

    page.click("#language-switcher button[data-lang='ru']")
    page.reload(wait_until="networkidle")
    page.wait_for_selector(".project")
    check(page.evaluate("document.documentElement.lang") == "ru", "chosen language remembered after reload")
    page.click("#language-switcher button[data-lang='en']")
    wait_for_lang(page, 'en')
    check(page.text_content("#site-menu a[href='#projects']") == "Projects", "switching back to EN restores English")
    page.close()

    for lang in ("kk", "ru"):
        for width in (360, 1280):
            mobile = browser.new_page(viewport={"width": width, "height": 800})
            mobile.add_init_script(f"localStorage.setItem('portfolio-lang', '{lang}')")
            mobile.goto(URL, wait_until="networkidle")
            mobile.wait_for_selector(".project")
            overflow = mobile.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
            check(overflow <= 0, f"[{lang} {width}px] no horizontal scroll", f"{overflow}px")
            if width == 360:
                mobile.click("#menu-toggle")
                label = mobile.get_attribute("#menu-toggle", "aria-label")
                check(label in ("Мәзірді жабу", "Закрыть меню"), f"[{lang}] menu button label translated", label)
                mobile.keyboard.press("Escape")
            mobile.evaluate("async () => { const imgs = [...document.images]; imgs.forEach(i => { i.loading = 'eager'; }); await Promise.all(imgs.map(i => i.decode().catch(() => null))); }")
            mobile.screenshot(path=str(SHOTS / f"{lang}-{width}.png"), full_page=True)
            mobile.close()


if __name__ == "__main__":
    server = serve()
    try:
        static_checks()
        browser_checks()
    finally:
        server.shutdown()
    failed = [name for ok, name in results if not ok]
    print(f"\n{len(results) - len(failed)}/{len(results)} checks passed")
    sys.exit(1 if failed else 0)
