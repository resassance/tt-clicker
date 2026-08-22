'use strict';

/* ================== ЛОКАЛИЗАЦИЯ (RU / EN) ================== */

const LANG_KEY = 'tt-clicker-lang';

const FLAG_RU = '<svg viewBox="0 0 9 6" xmlns="http://www.w3.org/2000/svg"><rect width="9" height="6" fill="#fff"/><rect y="2" width="9" height="2" fill="#0039A6"/><rect y="4" width="9" height="2" fill="#D52B1E"/></svg>';
const FLAG_EN = '<svg viewBox="0 0 9 6" xmlns="http://www.w3.org/2000/svg">'
  + '<rect width="9" height="6" fill="#B22234"/>'
  + '<g fill="#fff">'
  + '<rect y="0.46" width="9" height="0.46"/>'
  + '<rect y="1.38" width="9" height="0.46"/>'
  + '<rect y="2.31" width="9" height="0.46"/>'
  + '<rect y="3.23" width="9" height="0.46"/>'
  + '<rect y="4.15" width="9" height="0.46"/>'
  + '<rect y="5.08" width="9" height="0.46"/>'
  + '</g>'
  + '<rect width="3.6" height="3.23" fill="#3C3B6E"/>'
  + '</svg>';

const TEXTS = {
  ru: {
    ui: {
      pageTitle: 'ТТ Кликер — эволюция трендов',
      brandName: 'ТТ КЛИКЕР',
      subtitle: 'покори ленту мемами',
      langBtnLabel: 'Сменить язык',
      railUpgradesAria: 'Магазин улучшений',
      railAutoAria: 'Автоматизация',
      defaultTag: '#тренд',
      railUpgrades: 'Апгрейды',
      railAuto: 'Авто',
      viewsLabel: 'просмотров',
      comments: 'Комменты',
      share: 'Делиться',
      subscribe: 'подписаться',
      passiveLabel: 'пассивный:',
      perSec: '/сек',
      sbTitle: 'Теневой бан!',
      sbDesc: (n) => 'Твой контент не рекомендуют — просмотры ×0.5.<br>Быстро тыкай по экрану (' + n + ' раз) или смотри рекламу.',
      sbAdBtn: '📺 Разбан за рекламу',
      sbAdTimer: '📺 Идёт показ рекламы...',
      sbHint: (done, total) => 'Тыкай — уже <b>' + done + '</b>/' + total,
      tabStats: 'Статистика',
      tabPhones: 'Телефоны',
      statLabViews: 'просмотров',
      statLabClicks: 'кликов',
      statLabPerClick: 'за клик',
      statLabPerSec: 'в секунду',
      statLabTrend: 'тренд',
      statLabTotalEarned: 'всего заработано',
      progressLevelPrefix: 'Уровень тренда: ',
      progressMaxed: '🌟 Максимальный тренд достигнут!',
      progressNext: (name, emoji, threshold) => 'Следующий: ' + name + ' ' + emoji + ' (' + threshold + ')',
      trendProgressTitle: 'Прогресс эволюции трендов',
      phoneShopTitle: 'Магазин телефонов',
      clickPowerTitle: 'Сила клика',
      boostsTitle: 'Множители',
      permMultTitle: 'Глобальные бонусы',
      automationTitle: 'Автоматизация',
      maxedLabel: 'МАКС',
      levelLabel: (l) => ' ур. ' + l,
      selectLabel: 'Выбрать',
      activeLabel: 'АКТИВЕН',
      buyPhoneLabel: (price) => 'Купить — ' + price,
      activeBoostLabel: (s) => 'АКТИВЕН ' + s + 'с',
      boostAdPlayingLabel: '📺 Идёт показ рекламы...',
      boostIdleLabel: '📺 Запустить за рекламу',
      boostAdOnlyPlatform: '📺 Реклама доступна только на платформе Яндекс.Игр',
      clickUpgradeDesc: (eff, total) => '+' + eff + ' к клику (сейчас +' + total + ')',
      autoUpgradeDesc: (eff, total) => '+' + eff + '/сек (сейчас +' + total + '/сек)',
      multUpgradeDesc: (eff, total) => '+' + eff + '% ко всему доходу (сейчас +' + total.toFixed(0) + '%)',
      boostChip: (mult, sec) => '🔥 Рекомендации ×' + mult + ' · ' + sec + 'с',
      toastNotEnough: (need) => '😕 Не хватает просмотров! Нужно ещё ' + need,
      toastUpgradeBought: (name, level) => '✅ ' + name + ' → ур. ' + level,
      toastAdOnlyPlatform: '📺 Реклама доступна только на платформе Яндекс.Игр',
      toastAdFailed: '😕 Не удалось показать рекламу, попробуй ещё раз',
      toastBoostActive: (mult, duration) => '🚀 Попал в Рекомендации! ×' + mult + ' на ' + duration + ' сек',
      toastPhoneBought: (name) => '📦 Куплено: ' + name,
      toastPhoneSelected: (name) => '📱 Активен: ' + name,
      toastShadowBanStart: (count) => '🔒 ТЕНЕВОЙ БАН! Тыкай быстро ' + count + ' раз или смотри рекламу',
      toastShadowBanBroken: '💪 Бан пробит! Просмотры снова в норме',
      toastShadowBanAdWatched: '📺 Реклама просмотрена — ты снова в Рекомендациях!',
      toastCloudLoaded: '☁️ Загружено сохранение из облака Яндекса',
      toastOfflineGain: (amount) => '⏳ Пока тебя не было: +' + amount + ' просмотров',
      toastWelcome: '👋 Тыкай по экрану — зарабатывай просмотры!',
      toastNewTrend: (name) => '🔥 Новый тренд: ' + name,
      toastShare: (gain) => '➡️ Шортс разлетелся по дедам! +' + gain,
      dailyBonusTitle: '🎁 Ежедневный бонус',
      dailyBonusDesc: 'Возвращайся каждый день и получай бонус — его размер зависит от твоей силы клика и пассивного дохода.',
      dailyBonusAmountLabel: 'Бонус сегодня:',
      dailyBonusClaimBtn: 'Забрать',
      dailyBonusDoubleBtn: '📺 Удвоить за рекламу',
      dailyBonusClaimed: (amount) => '🎁 Ежедневный бонус: +' + amount + ' просмотров',
      dailyBonusDoubled: '✨ Бонус удвоен!',
      viralLines: [
        (b) => '🔥 ВИРУСНЫЙ РОЛИК! +' + b + ' просмотров',
        (b) => '💥 ШОРТС УЛЕТЕЛ В ШАРЫ! +' + b + ' просмотров',
        (b) => '🚨 ТОП-1 В ФОР-Ю! +' + b + ' просмотров',
        (b) => '🌟 ТРЕНД ПОДХВАТИЛИ БЛОГЕРЫ! +' + b + ' просмотров',
      ],
      sideComments: [
        '💬 «POV: я тот самый кот»', '💬 «ЛОЛ, скинула в чат»',
        '💬 «КТО ЭТО СМОНТИРОВАЛ 💀»', '💬 «подписался из-за музыки»',
        '💬 «МАМА, Я ТЕПЕРЬ ЗВЕЗДА ЛЕНТЫ»',
      ],
      sideTags: ['#мем', '#фонк', '#сигма', '#бренрот', '#ии', '#тренды', '#оффник'],
    },
    trends: {
      normis:      { name: 'Эра Нормисов', slogans: ['Танцуем под протёкшую музыку 🐱', 'POV: зашёл не в тот класс 😂', 'Лайк, если кот смешной 🙈', 'Дуэт с самим собой 🕺', 'Котик качает попой 🎶'] },
      girlypop:    { name: 'Бэдди-Эстетика', slogans: ['GRWM: три часа ради пятнадцати секунд 🎀', 'Розовый — это не цвет, это личность 💖', 'Скинкер важнее диплома 🧴✨', '«Это просто эстетика», — сказала она, покупая седьмую сумку 👛', 'Плейлист для плача в машине готов 🎧💅'] },
      deadinside:  { name: 'Дед Инсайд / zxc', slogans: ['1000-7, и снова триста… 💀', 'ч/б, фонк и взгляд в пропасть 🖤', 'Маска улыбается, я — нет 🎭', 'zxcursed, всем дизлайк 😭', 'Жить в соло под шум дождя 🌧️'] },
      sigma:       { name: 'Сигма / Гигачад', slogans: ['База. Соло-режим. Гриндим 🗿', 'Гигачад улыбнулся — рынок дрогнул 😏', 'Пока она листает — я качаюсь 💪', 'Сигма-улыбка на фоне градиента 📈', 'Диалог двух сигм — это взгляд 👁️'] },
      looksmaxx:   { name: 'Лукс­максеры', slogans: ['Мьюинг 24/7 — челюсть уже как из мрамора 🦷', 'Индекс канти растёт, самооценка — нет 📏', 'Ретинол, коллаген, холодный душ — по расписанию 🧴', '«Ты просто не оптимизирован», — сказал он зеркалу 🪞', 'PSL считает каждый, кроме тех, кому норм 🧬'] },
      ai:          { name: 'ИИ-Брейнрот', slogans: ['Тун тун тун сахур, тун-тун! 🎶', 'Шрек-вонючка в июле 💩', 'Енот Педро танцует 24/7 🦝', 'Chipi Chipi Chapa Chapa 🐹', 'ИИ-руины, и все пляшут ✨'] },
      absurd:      { name: 'Абсурдные Шортсы', slogans: ['Нейро-овощ поёт о соплях 🍆', 'Скибиди-сигма-ворлд 💥', 'Мутант с шестью руками танцует 🕺', 'Гипнотический текст: КУПИ ЙЕРУСАЛИМ 🥒', 'Трёхглазый кот читает реп 🌈'] },
      cryptobro:   { name: 'Криптаны', slogans: ['«Это не пирамида, это утилити-токен» 🪙', 'Портфель в минусе, вайб на миллион 🚀', 'Продал квартиру ради монеты с собачкой 🐕', 'HODL — это не стратегия, это стадия отрицания 💸', 'Ракета опять «вот-вот полетит» 🚀🦍'] },
      meta:        { name: 'Абсолютный Гигачад Брейнрота', slogans: ['ВСЕ мемы слились в единый сияющий фейс 🌟', 'Скибиди + сигма + ИИ + нормис = АБСОЛЮТ ♾️', 'Фейс виден из любой галактики 🌀', 'Ты сам теперь тренд, поздравляю 💜', 'Алгоритм поклонился тебе 👁️'] },
      tyrant:      { name: 'Алгоритм-Тиран', slogans: ['Нейросеть решила, что трендов теперь будет ВОТ СТОЛЬКО 🌀', 'Ты не выбираешь мем — мем выбирает тебя 🧿', 'Алгоритм-Тиран листает твою ленту сам 👁️', 'Четыреста мемов в секунду, а ты просто клацаешь 🌪️', 'Дата стал центром Вселенной 📈'] },
      grifter:     { name: 'Темщики', slogans: ['Схема на схеме, а сверху ещё вебинар 💼', '«Это не развод, это партнёрство» 🤝', 'Дропшиппинг-курс продал сам себе 📊', 'Первый миллион — на скриншотах 💰', 'Юрлицо закрыл, открыл новое под другим именем 🕶️'] },
      disciple:    { name: 'Тренд-Апостолы', slogans: ['жиза-мемы: ты уже прочитал это 🥲', 'апостолы тренда читают твои мысли 😇', 'тихий сап смайлов и 2000-летних дедов ⛪', 'ноу-го, но ты всё равно листаешь 🎀', 'мем-месса: все вы.. хах, ты так веришь ✝️'] },
      plague:      { name: 'Мем-Чума', slogans: ['Мем-чума: каждый скриншот заразен ☣️', '100500 скачиваний за секунду, и всё туториалы 🦠', 'Кто не скинул — тот уже мем 🧟', 'Твой телефон теперь сам снимает шортсы 😷', 'Инфекция добралась до мам в чатах 🧑‍🚀'] },
      aufguys:     { name: 'Ауф-Пацаны', slogans: ['АУФ! — и все сразу всё поняли 🐺', 'Треники в любую погоду — это стиль жизни 🧢', 'Фонк в наушниках, разборки во дворе 🎧', '«Мы семья», — сказал он в третий раз за вечер 💪', 'Волчий вой вместо приветствия 🐺🔥'] },
      trillion:    { name: 'Триллионный Клик', slogans: ['Триллион кликов — «понятно, это всё алго» 💎', 'Теперь ты владелец самой популярной пустоты 🤑', 'Числа закончились, начались триллионы 🏦', 'Каждый тап — выпуск новой валюты мемов 🪙', 'Инвестор назвал тебя «венчурным тапальщиком» 📊'] },
      singularity: { name: 'Сингулярность', slogans: ['Все тренды — одна сингулярность ♾️', 'Время существует, чтобы листать 🌌', 'Мем сингулярности поглотил контент ⚛️', '0 и бесконечность — это про тренды 🌀', 'Ты и есть алгоритм. Поздравляю 🌌'] },
      trendempress:{ name: 'Тренд-Императрица', slogans: ['Она не следует трендам — тренды следуют за ней 👑', 'Улыбка стоит дороже твоего годового дохода 💋', 'Один взгляд — и алгоритм на коленях 😈', 'Гардероб дороже, чем твой ВВП 💅', 'Императрица заходит — сервера падают ⚡'] },
      multiverse:  { name: 'Мультивселенная Мемов', slogans: ['В соседней вселенной ты уже забанен 🕳️', 'Каждый скролл открывает новый мир мемов 🌐', 'Ты одновременно смотришь всё и ничего 🫥', 'Зеркальный тренд повторил сам себя 🪞', 'Портал за порталом, лента бесконечна 👾'] },
      postirony:   { name: 'Пост-Ирония 3000', slogans: ['Смешно настолько, что уже не смешно 🎭', 'Ирония над иронией над иронией 🙃', 'Мем сам иронизирует над тем, что ты его смотришь 🫠', 'Серьёзно как никогда — то есть не очень 📉', 'Цирк уехал, мемы остались 🎪'] },
      gptfeed:     { name: 'ГПТ Правит Лентой', slogans: ['Нейросеть написала тренд про нейросеть 🧠', 'Лента подстроилась под тебя за 0.001 сек 📡', 'Промпт: «сделай вирусно». Готово 🤖', 'Контент генерится быстрее, чем ты моргаешь 💾', 'Алгоритм читает мысли до того, как ты подумал 🔗'] },
      eternal:     { name: 'Вечный Скролл', slogans: ['Конца ленты не существует — ты это выяснил 🕰️', 'Скролл продолжается даже во сне 🫧', 'Здесь заканчивается число, но не тренд ♾️', 'Ты долистал до края интернета. Там ещё лента 🌫️', 'Финал — это просто ещё один тренд 🔚'] },
    },
    upgrades: {
      likes: 'Накрутка лайков', clickbait: 'Кликбейт-заголовок', bait: 'Байт на комментарии', hype: 'Хайп под тренд',
      collab: 'Коллаб с блогером', viral: 'Вирусный челлендж', brand: 'Бренд-интеграция', aiedit: 'ИИ-монтаж',
      memefactory: 'Мем-фабрика', trendsetter: 'Трендсеттер', godmode: 'Режим Бога Ленты',
      hashtags: 'Хештег-ферма', editor: 'Школьник-эдитор', networks: 'Сетка пабликов', algorithm: 'Взлом алгоритма',
      studio: 'Мини-студия', tvnetwork: 'ТВ-Сеть Мемов', aifarm: 'Ферма ИИ-Ботов', satellite: 'Медиа-Спутник',
      megacorp: 'Медиа-Мегакорпорация', hivemind: 'Улей-Разум Контента', singfarm: 'Ферма Сингулярности',
      quantumserver: 'Квантовый Сервер', realityrender: 'Рендер Реальности',
      algoboost: 'Алгоритм-мастерство', empire: 'Медиа-Империя',
    },
    phones: {
      default: { name: 'Треснутый Первенец', desc: 'Тот самый, с которого всё началось' },
      clone:   { name: 'Дешёвый Клон', desc: '+2 к клику. Экран мерцает, но работает' },
      flagman: { name: 'Флагман Прошлого Года', desc: '+10 к клику. Скидка была слишком заманчивой' },
      gold:    { name: 'Золотой Лимитэд', desc: '+50 к клику. Блогеры завидуют молча' },
      quantum: { name: 'Квантовый Скролл-Пад', desc: '+300 к клику. Листает ленту до того, как ты подумал' },
    },
    boosts: {
      recommend: { name: 'Попал в Рекомендации', desc: '×2 ко ВСЕМУ на 30 сек — смотри рекламу, чтобы запустить' },
    },
  },
  en: {
    ui: {
      pageTitle: 'TT Clicker — Trend Evolution',
      brandName: 'TT CLICKER',
      subtitle: 'conquer the feed with memes',
      langBtnLabel: 'Switch language',
      railUpgradesAria: 'Upgrades shop',
      railAutoAria: 'Automation',
      defaultTag: '#trend',
      railUpgrades: 'Upgrades',
      railAuto: 'Auto',
      viewsLabel: 'views',
      comments: 'Comments',
      share: 'Share',
      subscribe: 'subscribe',
      passiveLabel: 'passive:',
      perSec: '/sec',
      sbTitle: 'Shadow Ban!',
      sbDesc: (n) => 'Your content is being suppressed — views ×0.5.<br>Tap the screen fast (' + n + ' times) or watch an ad.',
      sbAdBtn: '📺 Unban with an ad',
      sbAdTimer: '📺 Ad is playing...',
      sbHint: (done, total) => 'Keep tapping — <b>' + done + '</b>/' + total,
      tabStats: 'Stats',
      tabPhones: 'Phones',
      statLabViews: 'views',
      statLabClicks: 'clicks',
      statLabPerClick: 'per click',
      statLabPerSec: 'per second',
      statLabTrend: 'trend',
      statLabTotalEarned: 'total earned',
      progressLevelPrefix: 'Trend level: ',
      progressMaxed: '🌟 Maximum trend reached!',
      progressNext: (name, emoji, threshold) => 'Next: ' + name + ' ' + emoji + ' (' + threshold + ')',
      trendProgressTitle: 'Trend Evolution Progress',
      phoneShopTitle: 'Phone Shop',
      clickPowerTitle: 'Click Power',
      boostsTitle: 'Boosts',
      permMultTitle: 'Global Bonuses',
      automationTitle: 'Automation',
      maxedLabel: 'MAX',
      levelLabel: (l) => ' lvl. ' + l,
      selectLabel: 'Select',
      activeLabel: 'ACTIVE',
      buyPhoneLabel: (price) => 'Buy — ' + price,
      activeBoostLabel: (s) => 'ACTIVE ' + s + 's',
      boostAdPlayingLabel: '📺 Ad is playing...',
      boostIdleLabel: '📺 Launch with an ad',
      boostAdOnlyPlatform: '📺 Ads are only available on the Yandex Games platform',
      clickUpgradeDesc: (eff, total) => '+' + eff + ' to click (currently +' + total + ')',
      autoUpgradeDesc: (eff, total) => '+' + eff + '/sec (currently +' + total + '/sec)',
      multUpgradeDesc: (eff, total) => '+' + eff + '% to all income (currently +' + total.toFixed(0) + '%)',
      boostChip: (mult, sec) => '🔥 Recommended ×' + mult + ' · ' + sec + 's',
      toastNotEnough: (need) => '😕 Not enough views! Need ' + need + ' more',
      toastUpgradeBought: (name, level) => '✅ ' + name + ' → lvl. ' + level,
      toastAdOnlyPlatform: '📺 Ads are only available on the Yandex Games platform',
      toastAdFailed: '😕 Could not show the ad, try again',
      toastBoostActive: (mult, duration) => '🚀 Made it to Recommended! ×' + mult + ' for ' + duration + ' sec',
      toastPhoneBought: (name) => '📦 Bought: ' + name,
      toastPhoneSelected: (name) => '📱 Active: ' + name,
      toastShadowBanStart: (count) => '🔒 SHADOW BAN! Tap fast ' + count + ' times or watch an ad',
      toastShadowBanBroken: '💪 Ban broken! Views are back to normal',
      toastShadowBanAdWatched: '📺 Ad watched — you\'re back in Recommended!',
      toastCloudLoaded: '☁️ Save loaded from Yandex cloud',
      toastOfflineGain: (amount) => '⏳ While you were away: +' + amount + ' views',
      toastWelcome: '👋 Tap the screen — earn views!',
      toastNewTrend: (name) => '🔥 New trend: ' + name,
      toastShare: (gain) => '➡️ The short blew up everywhere! +' + gain,
      dailyBonusTitle: '🎁 Daily Bonus',
      dailyBonusDesc: 'Come back every day for a bonus — its size depends on your click power and passive income.',
      dailyBonusAmountLabel: 'Today\'s bonus:',
      dailyBonusClaimBtn: 'Claim',
      dailyBonusDoubleBtn: '📺 Double with an ad',
      dailyBonusClaimed: (amount) => '🎁 Daily bonus: +' + amount + ' views',
      dailyBonusDoubled: '✨ Bonus doubled!',
      viralLines: [
        (b) => '🔥 VIRAL VIDEO! +' + b + ' views',
        (b) => '💥 SHORT BLEW UP! +' + b + ' views',
        (b) => '🚨 #1 ON FOR YOU! +' + b + ' views',
        (b) => '🌟 INFLUENCERS PICKED UP THE TREND! +' + b + ' views',
      ],
      sideComments: [
        '💬 "POV: I\'m that exact cat"', '💬 "LOL, sent it to the group chat"',
        '💬 "WHO EDITED THIS 💀"', '💬 "subscribed for the music"',
        '💬 "MOM, I\'M A FEED STAR NOW"',
      ],
      sideTags: ['#meme', '#phonk', '#sigma', '#brainrot', '#ai', '#trends', '#offliner'],
    },
    trends: {
      normis:      { name: 'Normie Era', slogans: ['Dancing to a leaked track 🐱', 'POV: walked into the wrong classroom 😂', 'Like if the cat is funny 🙈', 'Duet with myself 🕺', 'Kitty shaking it 🎶'] },
      girlypop:    { name: 'Baddie Aesthetic', slogans: ['GRWM: three hours for fifteen seconds of footage 🎀', 'Pink isn\'t a color, it\'s a personality 💖', 'Skincare over homework, every time 🧴✨', '"It\'s just aesthetic," she said, buying bag number seven 👛', 'The crying-in-the-car playlist is ready 🎧💅'] },
      deadinside:  { name: 'Dead Inside / zxc', slogans: ['1000-7, and three hundred again… 💀', 'B&W, phonk, and a thousand-yard stare 🖤', 'The mask smiles, I don\'t 🎭', 'zxcursed, dislike everything 😭', 'Living solo to the sound of rain 🌧️'] },
      sigma:       { name: 'Sigma / Gigachad', slogans: ['Based. Solo mode. Grinding 🗿', 'Gigachad smiled — the market shook 😏', 'While she scrolls, I lift 💪', 'Sigma smirk on a gradient background 📈', 'A chat between two sigmas is just a glance 👁️'] },
      looksmaxx:   { name: 'Looksmaxxers', slogans: ['Mewing 24/7 — jawline\'s basically marble now 🦷', 'Canthal tilt going up, self-esteem not so much 📏', 'Retinol, collagen, cold showers — right on schedule 🧴', '"You\'re just not optimized," he told the mirror 🪞', 'Everyone\'s rating their PSL except the people who are fine 🧬'] },
      ai:          { name: 'AI Brainrot', slogans: ['Tung tung tung sahur, tung-tung! 🎶', 'Stinky Shrek in July 💩', 'Raccoon Pedro dances 24/7 🦝', 'Chipi Chipi Chapa Chapa 🐹', 'AI ruins, and everyone\'s dancing ✨'] },
      absurd:      { name: 'Absurd Shorts', slogans: ['Neuro-vegetable sings about boogers 🍆', 'Skibidi-sigma-world 💥', 'Six-armed mutant dancing 🕺', 'Hypnotic text: BUY JERUSALEM 🥒', 'Three-eyed cat spitting bars 🌈'] },
      cryptobro:   { name: 'Crypto Bros', slogans: ['"It\'s not a pyramid scheme, it\'s a utility token" 🪙', 'Portfolio down bad, vibe up a million 🚀', 'Sold the apartment for a dog-themed coin 🐕', 'HODL isn\'t a strategy, it\'s a stage of grief 💸', 'The rocket is "about to launch" again 🚀🦍'] },
      meta:        { name: 'Absolute Gigachad of Brainrot', slogans: ['ALL memes merged into one glowing face 🌟', 'Skibidi + sigma + AI + normie = ABSOLUTE ♾️', 'The face is visible from any galaxy 🌀', 'You are the trend now, congrats 💜', 'The algorithm bowed to you 👁️'] },
      tyrant:      { name: 'Algorithm Tyrant', slogans: ['The neural net decided THIS many trends exist now 🌀', 'You don\'t pick the meme — the meme picks you 🧿', 'The Algorithm Tyrant scrolls your feed itself 👁️', 'Four hundred memes a second, and you\'re just tapping 🌪️', 'Data became the center of the Universe 📈'] },
      grifter:     { name: 'Hustlers', slogans: ['Scheme on top of a scheme, plus a webinar on top of that 💼', '"It\'s not a scam, it\'s a partnership" 🤝', 'Sold the dropshipping course to himself 📊', 'First million — only in screenshots 💰', 'Closed the LLC, opened a new one under another name 🕶️'] },
      disciple:    { name: 'Trend Apostles', slogans: ['relatable memes: you already read this one 🥲', 'the trend apostles read your mind 😇', 'a quiet sermon of emojis and ancient elders ⛪', 'no-go, but you keep scrolling anyway 🎀', 'meme mass: all of you... heh, you really believe it ✝️'] },
      plague:      { name: 'Meme Plague', slogans: ['Meme plague: every screenshot is contagious ☣️', '100,500 downloads a second, all tutorials 🦠', 'Whoever didn\'t share it is already a meme 🧟', 'Your phone films shorts by itself now 😷', 'The infection reached the moms\' group chats 🧑‍🚀'] },
      aufguys:     { name: 'Auf Guys', slogans: ['AUF! — and everyone instantly understood 🐺', 'Tracksuit in any weather — it\'s a lifestyle 🧢', 'Phonk in the headphones, beef in the courtyard 🎧', '"We\'re family," he said for the third time tonight 💪', 'A wolf howl instead of a greeting 🐺🔥'] },
      trillion:    { name: 'Trillionth Click', slogans: ['A trillion clicks — "yeah, it\'s all the algorithm" 💎', 'Now you own the most popular emptiness there is 🤑', 'The numbers ran out, trillions began 🏦', 'Every tap mints a new meme currency 🪙', 'An investor called you a "venture tapper" 📊'] },
      singularity: { name: 'Singularity', slogans: ['All trends collapse into one singularity ♾️', 'Time exists so you can scroll 🌌', 'The singularity meme absorbed all content ⚛️', '0 and infinity — that\'s what trends are 🌀', 'You are the algorithm now. Congrats 🌌'] },
      trendempress:{ name: 'Trend Empress', slogans: ['She doesn\'t follow trends — trends follow her 👑', 'That smile costs more than your yearly salary 💋', 'One glance and the algorithm kneels 😈', 'Her wardrobe costs more than your GDP 💅', 'The empress logs on — the servers go down ⚡'] },
      multiverse:  { name: 'Meme Multiverse', slogans: ['In the next universe over, you\'re already banned 🕳️', 'Every scroll opens a new world of memes 🌐', 'You\'re watching everything and nothing at once 🫥', 'The mirror trend repeated itself 🪞', 'Portal after portal, the feed never ends 👾'] },
      postirony:   { name: 'Post-Irony 3000', slogans: ['So funny it stopped being funny 🎭', 'Irony about irony about irony 🙃', 'The meme is ironic about you watching it 🫠', 'Dead serious — which means not really 📉', 'The circus left, the memes stayed 🎪'] },
      gptfeed:     { name: 'GPT Rules The Feed', slogans: ['A neural net wrote a trend about neural nets 🧠', 'The feed adapted to you in 0.001 sec 📡', 'Prompt: "make it go viral." Done 🤖', 'Content generates faster than you can blink 💾', 'The algorithm reads your mind before you think it 🔗'] },
      eternal:     { name: 'Eternal Scroll', slogans: ['The feed has no end — you found that out 🕰️', 'The scrolling continues even in your dreams 🫧', 'The number ends here, but the trend doesn\'t ♾️', 'You scrolled to the edge of the internet. There\'s more feed 🌫️', 'The ending is just another trend 🔚'] },
    },
    upgrades: {
      likes: 'Fake Likes Farm', clickbait: 'Clickbait Headline', bait: 'Comment Bait', hype: 'Trend Hype',
      collab: 'Influencer Collab', viral: 'Viral Challenge', brand: 'Brand Integration', aiedit: 'AI Editing',
      memefactory: 'Meme Factory', trendsetter: 'Trendsetter', godmode: 'Feed God Mode',
      hashtags: 'Hashtag Farm', editor: 'Teen Editor', networks: 'Public Pages Network', algorithm: 'Algorithm Hack',
      studio: 'Mini Studio', tvnetwork: 'Meme TV Network', aifarm: 'AI Bot Farm', satellite: 'Media Satellite',
      megacorp: 'Media Megacorp', hivemind: 'Content Hivemind', singfarm: 'Singularity Farm',
      quantumserver: 'Quantum Server', realityrender: 'Reality Render',
      algoboost: 'Algorithm Mastery', empire: 'Media Empire',
    },
    phones: {
      default: { name: 'Cracked First Phone', desc: 'The one that started it all' },
      clone:   { name: 'Cheap Knockoff', desc: '+2 to click. Screen flickers but it works' },
      flagman: { name: 'Last Year\'s Flagship', desc: '+10 to click. The discount was too tempting' },
      gold:    { name: 'Gold Limited Edition', desc: '+50 to click. Influencers seethe quietly' },
      quantum: { name: 'Quantum Scroll-Pad', desc: '+300 to click. Scrolls the feed before you even think' },
    },
    boosts: {
      recommend: { name: 'Made It To Recommended', desc: '×2 to EVERYTHING for 30 sec — watch an ad to activate' },
    },
  },
};

let LANG = (function () {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'ru' || saved === 'en') return saved;
  } catch (e) {}
  return 'ru';
})();

function t(path) {
  const parts = path.split('.');
  let node = TEXTS[LANG];
  for (const p of parts) node = node && node[p];
  if (node === undefined) {
    node = TEXTS.ru;
    for (const p of parts) node = node && node[p];
  }
  return node;
}

function currentFlagSvg() { return LANG === 'ru' ? FLAG_RU : FLAG_EN; }

function applyStaticI18n() {
  document.documentElement.lang = LANG;
  document.title = t('ui.pageTitle');
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = t(node.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-html]').forEach((node) => {
    node.innerHTML = t(node.getAttribute('data-i18n-html'));
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((node) => {
    // формат: "attr1:key1;attr2:key2"
    node.getAttribute('data-i18n-attr').split(';').forEach((pair) => {
      const [attr, key] = pair.split(':');
      if (attr && key) node.setAttribute(attr.trim(), t(key.trim()));
    });
  });
  if (el.langBtn) {
    el.langBtn.innerHTML = currentFlagSvg();
    el.langBtn.setAttribute('aria-label', t('ui.langBtnLabel'));
    el.langBtn.title = t('ui.langBtnLabel');
  }
}

function setLang(lang) {
  if (lang !== 'ru' && lang !== 'en') return;
  if (lang === LANG) return;
  LANG = lang;
  try { localStorage.setItem(LANG_KEY, LANG); } catch (e) {}
  applyStaticI18n();
  if (typeof renderTrend === 'function') renderTrend(cache.curTrend, false);
  if (typeof renderAll === 'function') renderAll();
  if (typeof renderDailyBonusUI === 'function') renderDailyBonusUI();
}

function toggleLang() { setLang(LANG === 'ru' ? 'en' : 'ru'); }
