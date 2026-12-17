import assert from 'node:assert/strict';
import test from 'node:test';
import { createI18n, LANGUAGE_STORAGE_KEY, resolveLanguage } from '../src/i18n/index.js';
import { messages } from '../src/i18n/messages.js';
import { ITEMS, ZONES } from '../src/game/level.js';

function fakeBrowser({
  href = 'https://example.com/game/?ref=cv#start',
  saved,
  language = 'ru-RU',
} = {}) {
  const values = new Map(saved ? [[LANGUAGE_STORAGE_KEY, saved]] : []);
  const browser = {
    navigator: { language },
    location: { href },
    localStorage: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    },
    history: {
      state: { keep: true },
      replaceState(state, _, url) {
        assert.deepEqual(state, { keep: true });
        browser.location.href = url;
      },
    },
  };
  return browser;
}

function entries(value, prefix = '') {
  return Object.entries(value).flatMap(([key, item]) =>
    typeof item === 'object' ? entries(item, prefix + key + '.') : [[prefix + key, item]],
  );
}

test('RU and EN cover the same messages, placeholders, notes and route sections', () => {
  const ru = Object.fromEntries(entries(messages.ru));
  const en = Object.fromEntries(entries(messages.en));
  assert.deepEqual(Object.keys(ru), Object.keys(en));
  for (const [key, value] of Object.entries(en)) {
    assert.equal(typeof value, 'string');
    assert.ok(value.trim(), key);
    assert.doesNotMatch(value, /[А-Яа-яЁё]/, key);
    const placeholders = (text) =>
      [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
    assert.deepEqual(placeholders(ru[key]), placeholders(value), key);
  }
  for (const locale of ['ru', 'en']) {
    assert.equal(messages[locale].zones.length, ZONES.length);
    for (const item of ITEMS.filter((item) => item.kind === 'heart')) {
      assert.ok(messages[locale].notes[item.note]?.body);
    }
  }
});

test('a shared language link overrides saved preferences and browser language', () => {
  assert.equal(
    resolveLanguage({ requested: 'en', saved: 'ru', browserLanguage: 'ru-RU' }),
    'en',
  );
  assert.equal(
    resolveLanguage({ requested: 'ru', saved: 'en', browserLanguage: 'en-GB' }),
    'ru',
  );
  assert.equal(
    resolveLanguage({ requested: 'bad', saved: 'ru', browserLanguage: 'en-US' }),
    'ru',
  );
  assert.equal(resolveLanguage({ saved: 'invalid', browserLanguage: 'ru-RU' }), 'ru');
  assert.equal(resolveLanguage({ browserLanguage: 'de-DE' }), 'en');
});

test('switching language persists it and preserves other link parameters and history state', () => {
  const browser = fakeBrowser();
  const i18n = createI18n(browser);
  assert.equal(i18n.locale, 'ru');
  assert.equal(i18n.setLocale('en'), true);
  assert.equal(i18n.t('cards.note.kicker', { count: 2, total: 4 }), 'Travel note · 2 of 4');
  assert.equal(browser.localStorage.getItem(LANGUAGE_STORAGE_KEY), 'en');
  const url = new URL(browser.location.href);
  assert.equal(url.searchParams.get('lang'), 'en');
  assert.equal(url.searchParams.get('ref'), 'cv');
  assert.equal(url.hash, '#start');
  assert.equal(createI18n(browser).locale, 'en');
  const before = browser.location.href;
  assert.equal(i18n.setLocale('xx'), false);
  assert.equal(browser.location.href, before);
  assert.equal(i18n.locale, 'en');
});

test('language switching still works when storage or URL updates are blocked', () => {
  const browser = fakeBrowser();
  Object.defineProperty(browser, 'localStorage', {
    get() {
      throw new Error('Blocked storage');
    },
  });
  browser.history.replaceState = () => {
    throw new Error('Blocked history');
  };
  const i18n = createI18n(browser);
  assert.equal(i18n.locale, 'ru');
  assert.doesNotThrow(() => i18n.setLocale('en'));
  assert.equal(i18n.t('controls.jump'), 'Jump');
});
