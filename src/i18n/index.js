import { messages } from './messages.js';

export const LANGUAGES = ['ru', 'en'];
export const LANGUAGE_STORAGE_KEY = 'see-you-soon-language';

export function resolveLanguage({ requested, saved, browserLanguage } = {}) {
  if (LANGUAGES.includes(requested)) return requested;
  if (LANGUAGES.includes(saved)) return saved;
  return browserLanguage?.toLowerCase().split('-')[0] === 'ru' ? 'ru' : 'en';
}

export function createI18n(browser = window) {
  let saved;
  try {
    saved = browser.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch {
    // The game also works when browser storage is unavailable.
  }
  let locale = resolveLanguage({
    requested: new URL(browser.location.href).searchParams.get('lang'),
    saved,
    browserLanguage: browser.navigator.language,
  });

  return {
    get locale() {
      return locale;
    },
    get messages() {
      return messages[locale];
    },
    t(key, params = {}) {
      const text = key.split('.').reduce((value, part) => value?.[part], messages[locale]);
      if (typeof text !== 'string') throw new Error('Missing translation: ' + key);
      return text.replace(/\{(\w+)\}/g, (_, name) => String(params[name] ?? '{' + name + '}'));
    },
    setLocale(next) {
      if (!LANGUAGES.includes(next)) return false;
      locale = next;
      try {
        browser.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
      } catch {
        // Language switching does not require persistent storage.
      }
      try {
        const url = new URL(browser.location.href);
        url.searchParams.set('lang', next);
        browser.history.replaceState(browser.history.state, '', url.href);
      } catch {
        // Embedded browsers may restrict URL updates without affecting the game.
      }
      return true;
    },
  };
}
