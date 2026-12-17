import { MAX_ENERGY, TOTALS } from '../game/level.js';
import { drawIcons, drawTitle } from '../art/pixels.js';
import { iconMarkup } from './layout.js';

export function createInterface(root, i18n) {
  const select = (selector) => root.querySelector(selector);
  const document = root.ownerDocument;
  const game = select('.game');
  const stage = select('.stage');
  const sound = select('[data-sound]');
  const overlay = select('.overlay');
  const cardButton = select('[data-card-button]');
  const cardSecondary = select('[data-card-secondary]');
  const toast = select('[data-toast]');
  const caption = select('[data-caption]');
  const start = select('[data-start]');
  const pause = select('[data-pause]');
  const touch = select('.touch-controls');
  const attack = select('[data-input="attack"]');
  const touchTip = select('.control-touch');
  const cover = select('.cover');
  const top = select('.stage-top');
  const details = select('.details');
  const energyMeter = select('[data-energy]');
  const cups = energyMeter.querySelectorAll('.pixel-icon');
  const languageSwitch = select('.language-switch');
  const languageHome = select('.header-actions');
  const languageSlot = select('.card-language');
  const languageButtons = [...root.querySelectorAll('[data-locale]')];
  let toastTimer;
  let currentZone = 0;
  let currentCard;
  let currentToast;
  let captionIndex;

  drawIcons(root);

  function mode(name) {
    stage.dataset.mode = name;
    cover.hidden = name !== 'menu';
    top.hidden = name !== 'playing';
    caption.hidden = name !== 'reunion';
    touch.hidden = name !== 'playing';
    overlay.hidden = !['intro', 'note', 'paused', 'exhausted', 'complete'].includes(name);
    if (overlay.hidden) languageHome.prepend(languageSwitch);
    else languageSlot.append(languageSwitch);
    sound.inert = !overlay.hidden;
    details.inert = !overlay.hidden;
    if (name !== 'playing') {
      window.clearTimeout(toastTimer);
      toast.hidden = true;
    }

    if (!overlay.hidden) {
      cardButton.focus({ preventScroll: true });
      overlay.scrollIntoView({ block: 'nearest' });
    } else if (name === 'menu') {
      start.focus({ preventScroll: true });
    } else if (name === 'playing') {
      stage.focus({ preventScroll: true });
      if (touch.getClientRects().length) game.scrollIntoView({ block: 'nearest' });
    }
  }

  function renderCard() {
    if (!currentCard) return;
    const { type, index } = currentCard;
    const icons = {
      intro: 'home',
      note: 'heart',
      paused: 'pause',
      exhausted: 'coffee',
      complete: 'heart',
    };
    const data = { ...i18n.messages.cards[type] };
    if (type === 'intro') data.kicker = i18n.messages.zones[0].name;
    if (type === 'paused') data.kicker = i18n.messages.title;
    if (type === 'note') {
      Object.assign(data, i18n.messages.notes[index]);
      data.kicker = i18n.t('cards.note.kicker', {
        count: index + 1,
        total: i18n.messages.notes.length,
      });
    }
    const graphic = select('[data-card-icon]');
    graphic.innerHTML = iconMarkup(icons[type]);
    drawIcons(graphic);
    select('[data-card-kicker]').textContent = data.kicker;
    select('#card-title').textContent = data.title;
    select('#card-body').textContent = data.body;
    cardButton.textContent = data.action;
    cardSecondary.hidden = type !== 'paused';
  }

  function showCard(type, index) {
    currentCard = { type, index };
    renderCard();
  }

  function energy(value) {
    energyMeter.setAttribute('aria-valuenow', String(value));
    energyMeter.setAttribute(
      'aria-valuetext',
      i18n.t('energy', { count: value, total: MAX_ENERGY }),
    );
    cups.forEach((cup, index) => cup.classList.toggle('is-empty', index >= value));
  }

  function weapon(armed) {
    attack.disabled = !armed;
    touchTip.textContent = i18n.t(armed ? 'controls.armed' : 'controls.unarmed');
  }

  function zone(index) {
    currentZone = index;
    select('[data-location]').textContent = i18n.messages.zones[index].subtitle;
    for (const step of root.querySelectorAll('[data-zone]')) {
      if (Number(step.dataset.zone) === index) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    }
  }

  function setSound(enabled) {
    sound.setAttribute('aria-pressed', String(enabled));
    sound.setAttribute('aria-label', i18n.t(enabled ? 'sound.off' : 'sound.on'));
    sound.querySelector('img').dataset.icon = enabled ? 'sound' : 'mute';
    drawIcons(sound);
  }

  function renderToast() {
    if (!currentToast) return;
    const { key, params } = currentToast;
    if (key === 'missingGifts') {
      const gifts = [
        params.tulip < TOTALS.tulip
          ? i18n.t('toasts.tulips', { count: params.tulip, total: TOTALS.tulip })
          : '',
        !params.bag ? i18n.t('toasts.bag') : '',
      ].filter(Boolean);
      toast.textContent = i18n.t('toasts.missingGifts', {
        gifts: gifts.join(i18n.t('toasts.and')),
      });
    } else {
      toast.textContent = i18n.t('toasts.' + key, params);
    }
  }

  function showToast(key, params = {}, kind = '') {
    window.clearTimeout(toastTimer);
    currentToast = { key, params };
    renderToast();
    toast.dataset.kind = kind;
    toast.hidden = false;
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 3600);
  }

  function refreshLanguage() {
    document.documentElement.lang = i18n.locale;
    document.title = i18n.t('meta.title');
    for (const node of root.querySelectorAll('[data-i18n]')) {
      node.textContent = i18n.t(node.dataset.i18n);
    }
    for (const node of root.querySelectorAll('[data-i18n-label]')) {
      node.setAttribute('aria-label', i18n.t(node.dataset.i18nLabel));
    }
    for (const button of languageButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.locale === i18n.locale));
    }
    const metadata = [
      ['meta[name="description"]', 'meta.description'],
      ['meta[property="og:title"]', 'meta.title'],
      ['meta[property="og:description"]', 'meta.description'],
      ['meta[property="og:site_name"]', 'title'],
      ['meta[property="og:locale"]', 'meta.locale'],
      ['meta[property="og:image:alt"]', 'meta.imageAlt'],
    ];
    for (const [selector, key] of metadata) {
      document.querySelector(selector)?.setAttribute('content', i18n.t(key));
    }
    drawTitle(select('.title-art'), i18n.messages.titleLines);
    energy(Number(energyMeter.getAttribute('aria-valuenow')));
    weapon(!attack.disabled);
    zone(currentZone);
    setSound(sound.getAttribute('aria-pressed') === 'true');
    renderCard();
    renderToast();
    if (captionIndex !== undefined) caption.textContent = i18n.messages.captions[captionIndex];
  }

  refreshLanguage();

  return {
    stage,
    start,
    pause,
    sound,
    cardButton,
    cardSecondary,
    languageButtons,
    canvas: select('.scene'),
    mode,
    energy,
    weapon,
    zone,
    setSound,
    refreshLanguage,
    intro: () => showCard('intro'),
    note: (index) => showCard('note', index),
    paused: () => showCard('paused'),
    exhausted: () => showCard('exhausted'),
    complete: () => showCard('complete'),
    counts(counts) {
      for (const [kind, value] of Object.entries(counts)) {
        const stat = select('[data-count="' + kind + '"]');
        stat.textContent = kind === 'burger' ? String(value) : value + ' / ' + TOTALS[kind];
        stat.closest('.stat').classList.toggle('is-complete', value === TOTALS[kind]);
      }
    },
    toast: showToast,
    missingGifts: (counts) => showToast('missingGifts', { ...counts }),
    caption(index) {
      captionIndex = index;
      caption.textContent = i18n.messages.captions[index];
    },
    trapFocus(event) {
      if (event.code !== 'Tab' || overlay.hidden) return;
      event.preventDefault();
      const buttons = [
        ...languageButtons,
        cardButton,
        ...(!cardSecondary.hidden ? [cardSecondary] : []),
      ];
      const current = buttons.indexOf(document.activeElement);
      const next =
        current < 0
          ? 0
          : (current + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length;
      buttons[next].focus();
    },
  };
}
