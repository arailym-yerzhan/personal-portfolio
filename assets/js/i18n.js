/**
 * i18n — picks the language, loads content/<lang>.json and falls back to English.
 * Task 03 §5. Only languages in ENABLED can be selected; KZ and RU are added
 * to ENABLED once content/kk.json and content/ru.json are approved by the owner.
 */
// A language is listed here only after the owner approves its content file.
export const ENABLED = ['en', 'kk', 'ru'];
export const DEFAULT_LANG = 'en';
const STORAGE_KEY = 'portfolio-lang';

/** Saved choice → browser language → English. */
export function getInitialLanguage() {
  let saved = null;
  try {
    saved = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked (private mode, strict settings): ignore.
  }
  const browser = (navigator.languages || [navigator.language || ''])
    .map((code) => code.toLowerCase().slice(0, 2))
    .map((code) => (code === 'kz' ? 'kk' : code));
  const candidates = [saved, ...browser, DEFAULT_LANG];
  return candidates.find((code) => code && ENABLED.includes(code)) || DEFAULT_LANG;
}

export function saveLanguage(lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Not critical: the choice simply is not remembered.
  }
}

const cache = new Map();

async function fetchJson(lang) {
  if (cache.has(lang)) return cache.get(lang);
  const response = await fetch(`content/${lang}.json`, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`content/${lang}.json: HTTP ${response.status}`);
  const data = await response.json();
  cache.set(lang, data); // switching back and forth needs no new request
  return data;
}

const isObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * Lays a translation over the English content.
 * Objects merge key by key; arrays merge item by item (same order as en.json),
 * so kk.json / ru.json hold only text and never repeat image paths or links.
 */
export function deepMerge(base, override) {
  if (override === undefined) return base;
  if (Array.isArray(base) && Array.isArray(override)) {
    return base.map((item, index) => deepMerge(item, override[index]));
  }
  if (isObject(base) && isObject(override)) {
    const result = { ...base };
    for (const [key, value] of Object.entries(override)) result[key] = deepMerge(base[key], value);
    return result;
  }
  return override;
}

/** English is always loaded; another language only fills in what it translates. */
export async function loadContent(lang) {
  const english = await fetchJson(DEFAULT_LANG);
  if (lang === DEFAULT_LANG) return english;
  try {
    return deepMerge(english, await fetchJson(lang));
  } catch (error) {
    console.warn(`Falling back to English: ${error.message}`);
    return english;
  }
}
