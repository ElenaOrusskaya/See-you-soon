import { MAX_ENERGY, TOTALS, ZONES } from '../game/level.js';

const pixel = (name, className = '') =>
  `<img class="pixel-icon ${className}" data-icon="${name}" width="13" height="13" alt="" />`;
const text = (key) => `<span data-i18n="${key}"></span>`;

const stats = [
  ['burger', '0'],
  ['tulip', `0 / ${TOTALS.tulip}`],
  ['heart', `0 / ${TOTALS.heart}`],
  ['bag', '0 / 1'],
];

export function mount(root) {
  root.innerHTML = `
    <header class="site-header shell">
      <div class="identity">
        <div class="identity-icon">${pixel('heart')}</div>
        <div>
          <div class="identity-name">${text('title')}</div>
          <div class="eyebrow identity-detail">${text('detail')}</div>
        </div>
      </div>
      <div class="header-actions">
        <div class="language-switch" role="group" data-i18n-label="language">
          <button type="button" data-locale="ru" lang="ru" aria-label="Русский" aria-pressed="false">RU</button>
          <button type="button" data-locale="en" lang="en" aria-label="English" aria-pressed="false">EN</button>
        </div>
        <button class="utility sound-button" type="button" data-sound aria-pressed="false">
          ${pixel('mute')} ${text('sound.label')}
        </button>
      </div>
    </header>
    <main class="shell">
      <section class="game" data-i18n-label="labels.game">
        <div class="hud" data-i18n-label="labels.hud">
          <div class="stat stat--energy" data-energy role="meter" data-i18n-label="labels.energy" aria-valuemin="0" aria-valuemax="${MAX_ENERGY}" aria-valuenow="${MAX_ENERGY}">
            <span class="eyebrow stat-label">${text('labels.energy')}</span>
            <div class="energy-cups" aria-hidden="true">${pixel('coffee').repeat(MAX_ENERGY)}</div>
          </div>
          ${stats
            .map(
              ([kind, value]) => `
            <div class="stat stat--${kind}">
              <span class="stat-icon">${pixel(kind)}</span>
              <div class="stat-text">
                <span class="eyebrow stat-label">${text('labels.' + kind)}</span>
                <span class="stat-value" data-count="${kind}">${value}</span>
              </div>
            </div>
          `,
            )
            .join('')}
        </div>
        <div class="stage" data-mode="menu">
          <canvas class="scene" width="480" height="216" data-i18n-label="labels.scene" role="img"></canvas>
          <div class="cover">
            <div class="location-label">${pixel('home')} ${text('zones.0.name')}</div>
            <h1><span class="sr-only">${text('title')}</span><img class="title-art" width="47" height="20" alt="" /></h1>
            <p>${text('menu.description')}</p>
            <button class="pixel-button" type="button" data-start><span aria-hidden="true" class="play-symbol"></span> ${text('menu.start')}</button>
          </div>
          <div class="stage-top" hidden>
            <span class="stage-location" data-location></span>
            <button class="stage-pause" type="button" data-pause data-i18n-label="controls.pause">${pixel('pause')}</button>
          </div>
          <div class="stage-toast" data-toast hidden role="status"></div>
          <div class="scene-caption" data-caption hidden></div>
          <div class="overlay" hidden>
            <section class="card" role="dialog" aria-modal="true" aria-labelledby="card-title" aria-describedby="card-body">
              <div class="card-language"></div>
              <div class="card-icon" data-card-icon></div>
              <p class="eyebrow card-kicker" data-card-kicker></p>
              <h2 id="card-title"></h2>
              <p id="card-body"></p>
              <button type="button" class="pixel-button" data-card-button></button>
              <button type="button" class="text-button" data-card-secondary hidden>${text('cards.paused.secondary')}</button>
            </section>
          </div>
        </div>
        <div class="touch-controls" data-i18n-label="labels.touch" hidden>
          <div class="touch-direction">
            <button type="button" data-input="left" data-i18n-label="labels.left">←</button>
            <button type="button" data-input="right" data-i18n-label="labels.right">→</button>
          </div>
          <div class="touch-actions">
            <button type="button" data-input="jump" data-i18n-label="controls.jump">${text('controls.jump')}</button>
            <button type="button" data-input="attack" data-i18n-label="labels.attack" disabled>${text('controls.attack')}</button>
          </div>
        </div>
      </section>
      <div class="details">
        <section class="details-panel controls" data-i18n-label="labels.controls">
          <h2 class="eyebrow">${text('labels.controls')}</h2>
          <div class="control-desk">
            <span class="control"><kbd>←</kbd> <kbd>→</kbd> ${text('controls.move')}</span>
            <span class="control"><kbd>${text('controls.space')}</kbd> ${text('controls.jump')}</span>
            <span class="control"><kbd>F</kbd> ${text('controls.attack')}</span>
          </div>
          <p class="control-touch"></p>
        </section>
        <section class="details-panel route" data-i18n-label="labels.route">
          <h2 class="eyebrow">${text('labels.route')}</h2>
          <ol>
            ${ZONES.map(
              (zone, index) => `
              <li class="route-step" data-zone="${index}">
                ${pixel(zone.icon)} ${text('zones.' + index + '.name')}
              </li>
            `,
            ).join('')}
          </ol>
        </section>
      </div>
    </main>
    <footer class="site-footer shell">${pixel('heart')} ${text('footer')}</footer>
  `;
}

export function iconMarkup(name) {
  return pixel(name);
}
