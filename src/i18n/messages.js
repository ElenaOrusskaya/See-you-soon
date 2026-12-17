export const messages = {
  ru: {
    meta: {
      title: 'До встречи! — демоверсия',
      description:
        'Пиксельный платформер: дорога через Белград, бой с рабочими сообщениями и встреча в аэропорту.',
      imageAlt: 'Герой пиксельной игры на фоне Нового Белграда.',
      locale: 'ru_RU',
    },
    title: 'До встречи!',
    titleLines: ['ДО', 'ВСТРЕЧИ!'],
    detail: 'Белград · Демоверсия',
    footer: 'Пиксельная игра · демоверсия',
    language: 'Язык игры',
    labels: {
      game: 'Пиксельная игра «До встречи!»',
      hud: 'Энергия и собранные предметы',
      energy: 'Энергия',
      burger: 'Плескавицы',
      tulip: 'Тюльпаны',
      heart: 'Записки',
      bag: 'Пакет LEGO',
      scene: 'Пиксельный пейзаж Белграда',
      touch: 'Экранное управление',
      left: 'Влево',
      right: 'Вправо',
      attack: 'Удар трезубцем',
      route: 'Маршрут',
      controls: 'Управление',
    },
    sound: {
      label: 'Звук',
      on: 'Включить звук',
      off: 'Выключить звук',
    },
    menu: {
      description: 'Доберись до аэропорта и встреть путешественницу.',
      start: 'Старт',
    },
    controls: {
      move: 'Движение',
      space: 'Пробел',
      jump: 'Прыжок',
      attack: 'Удар',
      pause: 'Пауза',
      unarmed: 'Найди трезубец, чтобы открыть «Удар»',
      armed: 'Отражай сферы кнопкой «Удар» или перепрыгивай их.',
    },
    zones: [
      {
        name: 'Новый Белград',
        subtitle: 'Новый Белград',
      },
      {
        name: 'По дороге',
        subtitle: 'Дорога в аэропорт',
      },
      {
        name: 'Аэропорт',
        subtitle: 'Аэропорт Никола Тесла',
      },
    ],
    energy: '{count} из {total} порций бамбла',
    cards: {
      intro: {
        title: 'Один рейс до встречи',
        body: 'Герой выходит из дома после трёх утренних бамблов. В аэропорту его ждёт встреча! Собери три жёлтых тюльпана и пакет LEGO, найди трезубец и справься с рабочими сообщениями.',
        action: 'В путь',
      },
      note: {
        kicker: 'Дорожная записка · {count} из {total}',
        action: 'Дальше',
      },
      paused: {
        title: 'Пауза',
        body: 'Небольшой перерыв. Приключение скоро продолжится.',
        action: 'Продолжить',
        secondary: 'В начало',
      },
      exhausted: {
        kicker: 'Энергия · 0 / 3',
        title: 'Герой уснул',
        body: 'Что-то я устал. Недостаток бамбла в крови.',
        action: 'Начать сначала',
      },
      complete: {
        kicker: 'Демоверсия пройдена',
        title: 'Вы добрались!',
        body: 'Рабочие сообщения побеждены, подарки собраны, а рейс уже прибыл. Самое время встретиться! Спасибо за игру — можно пройти маршрут ещё раз.',
        action: 'Сыграть ещё раз',
      },
    },
    notes: [
      {
        title: 'Город из бетона',
        body: 'Новый Белград просыпается среди бетонных башен. Впереди аэропорт, а пока — прогулка, плескавицы и немного приключений.',
      },
      {
        title: 'Работа подождёт',
        body: 'Даже по дороге в аэропорт рабочие сообщения находят героя. Сферы можно перепрыгнуть или отбить трезубцем. Сегодня у нас другие планы.',
      },
      {
        title: 'Кофейная пауза',
        body: 'Один бамбл — ещё немного сил для пути. После битвы загляни за кофе: чем меньше энергии осталось, тем больше стаканчиков встретится впереди.',
      },
      {
        title: 'Почти у цели',
        body: 'Табло прилётов уже близко. Проверь подарки: три жёлтых тюльпана и пакет LEGO. Осталось пройти последний участок и встретить путешественницу.',
      },
    ],
    toasts: {
      weapon: 'Трезубец найден! F или «Удар»',
      fall: 'Герой вернулся в начало участка.',
      missingGifts: 'Рейс уже прибыл! Вернись за подарками: {gifts}. ←',
      tulips: 'тюльпаны ({count} из {total})',
      bag: 'пакет LEGO',
      and: ' и ',
    },
    captions: ['Привет!', 'Это тебе!', 'Спасибо за встречу!', 'Добро пожаловать в Белград!'],
    notification: 'Хумус!',
  },
  en: {
    meta: {
      title: 'See you soon! — Demo',
      description:
        'A pixel platformer: cross Belgrade, battle work messages and meet a traveler at the airport.',
      imageAlt: "The pixel game's hero against the New Belgrade skyline.",
      locale: 'en_US',
    },
    title: 'See you soon!',
    titleLines: ['SEE YOU', 'SOON!'],
    detail: 'Belgrade · Demo',
    footer: 'Pixel game · Demo',
    language: 'Game language',
    labels: {
      game: 'See you soon! pixel game',
      hud: 'Energy and collected items',
      energy: 'Energy',
      burger: 'Burgers',
      tulip: 'Tulips',
      heart: 'Notes',
      bag: 'LEGO bag',
      scene: 'Pixel landscape of Belgrade',
      touch: 'Touch controls',
      left: 'Move left',
      right: 'Move right',
      attack: 'Thrust with the trident',
      route: 'Route',
      controls: 'Controls',
    },
    sound: {
      label: 'Sound',
      on: 'Turn sound on',
      off: 'Turn sound off',
    },
    menu: {
      description: 'Make your way to the airport and meet the traveler.',
      start: 'Start',
    },
    controls: {
      move: 'Move',
      space: 'Space',
      jump: 'Jump',
      attack: 'Attack',
      pause: 'Pause',
      unarmed: 'Find the trident to unlock Attack.',
      armed: 'Tap Attack to deflect orbs, or jump over them.',
    },
    zones: [
      {
        name: 'New Belgrade',
        subtitle: 'New Belgrade',
      },
      {
        name: 'On the road',
        subtitle: 'Road to the airport',
      },
      {
        name: 'Airport',
        subtitle: 'Nikola Tesla Airport',
      },
    ],
    energy: '{count} of {total} Bumble coffees',
    cards: {
      intro: {
        title: 'One flight away',
        body: 'Three morning Bumble coffees, a full energy bar and someone to meet at the airport! Collect three yellow tulips and a LEGO bag, find the trident and fend off work messages. Bumble is an espresso and orange juice drink that restores your energy.',
        action: "Let's go",
      },
      note: {
        kicker: 'Travel note · {count} of {total}',
        action: 'Continue',
      },
      paused: {
        title: 'Paused',
        body: "A short break. The adventure will be here when you're ready.",
        action: 'Resume',
        secondary: 'Main menu',
      },
      exhausted: {
        kicker: 'Energy · 0 / 3',
        title: 'The hero fell asleep',
        body: 'Feeling a little tired. Not enough Bumble in my bloodstream.',
        action: 'Start over',
      },
      complete: {
        kicker: 'Demo complete',
        title: 'You made it!',
        body: "Work messages defeated, gifts collected and the flight has landed. Time to say hello! Thanks for playing — you're welcome to take the journey again.",
        action: 'Play again',
      },
    },
    notes: [
      {
        title: 'A city of concrete',
        body: 'New Belgrade wakes up among its concrete towers. The airport is ahead, but first: a walk, some Serbian burgers and a little adventure.',
      },
      {
        title: 'Work can wait',
        body: 'Work messages can find you even on the way to the airport. Jump over the orbs or deflect them with the trident. Today, we have other plans.',
      },
      {
        title: 'Coffee break',
        body: 'One Bumble coffee gives you a little more energy for the road. Look for coffee after each battle: the less energy you have left, the more cups will appear ahead.',
      },
      {
        title: 'Almost there',
        body: "The arrivals board is just around the corner. Check your gifts: three yellow tulips and a LEGO bag. One last stretch, and it's time to meet the traveler.",
      },
    ],
    toasts: {
      weapon: 'Trident found! Press F or tap Attack.',
      fall: 'Back at the start of this section.',
      missingGifts: 'The flight has landed! Go back for the gifts: {gifts}. ←',
      tulips: 'tulips ({count} of {total})',
      bag: 'the LEGO bag',
      and: ' and ',
    },
    captions: [
      'Hello!',
      'These are for you!',
      'Thanks for meeting me!',
      'Welcome to Belgrade!',
    ],
    notification: 'Hummus!',
  },
};
