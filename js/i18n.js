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
      quickBoostIdle: (mult) => '🚀 ×' + mult + ' ко всему (реклама)',
      quickBoostActive: (mult, sec) => '🚀 ×' + mult + ' ко всему · ' + sec + 'с',
      quickBoostPlaying: '📺 Идёт показ рекламы...',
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
      toastNewScene: (name) => '📍 Локация сменилась: ' + name,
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
    scenes: {
      bedroom: 'Спальня',
      kitchen: 'Кухня',
      school: 'Школа',
      yard: 'Двор',
    },
    trends: {
      normis:      { name: 'Эра Нормисов', slogans: ['Фильтр «румяна» врубил — все дуют щёки 🐱', 'Селфи в коридоре, потому что больше негде 😂', 'Обычное лицо плюс один фильтр — уже контент 🙈', 'Стою у двери, снимаю сторис ❤️', 'Улыбка на автомате, глаза скучают 📱'] },
      girlypop:    { name: 'Альтушки', slogans: ['Чёрная помада и десять пирсингов ко вторнику 🖤', 'Комната обклеена стикерами и фазами луны 🌙', 'Худи на два размера больше — это стиль 🖤', 'Взгляд исподлобья дороже макияжа 💅', 'Плейлист из одной эмоции — грусть под гитару 🎧'] },
      deadinside:  { name: 'Дед Инсайд / zxc', slogans: ['Снял очки — и сразу стал аниме-персонажем 😎', 'Глаза горят, а внутри пустота 💀', 'Мангу листаю, а живу в своей серии 🖤', 'zxcursed, всем дизлайк 😭', 'ч/б панель вместо реальной жизни 🎧'] },
      sigma:       { name: 'Сигма / Гигачад', slogans: ['Кабинет на 30 этаже, взгляд в никуда 🗿', 'Скрестил руки — рынок притих 💪', 'Дождь за окном, пиджак в полоску 😤', 'Улыбка Бейла на минималках 😏', 'Молчит громче, чем весь опенспейс 🧠'] },
      looksmaxx:   { name: 'Лукс­максеры', slogans: ['Семь лиц эволюции — и это ещё не финал 🪞', 'Из мешков под глазами в мраморную челюсть 🦷', 'Каждое фото — новый уровень апгрейда лица 📏', 'Башня из версий себя, снизу вверх 🧴', 'Последнее лицо в стопке всегда самое сияющее 🧬'] },
      ai:          { name: 'ИИ-Брейнрот', slogans: ['Существо с битой стоит в узорчатых обоях 🎶', 'У него нет костей, зато есть характер 💥', 'Коридор ведёт в никуда, а он улыбается 🦝', 'Нейросеть перепутала анатомию, но получилось смешно 🐹', 'Свет с потолка, а страшнее — его улыбка ✨'] },
      absurd:      { name: 'Абсурдные Шортсы', slogans: ['Лежит на диване, а мороженое подносят по расписанию 🍆', 'Пять рук — один рожок с вишенкой 🥒', 'Друзья обслуживают, как в дорогом отеле 🕺', 'Три шарика мороженого, счастье безлимитно 💥', 'Скибиди-сервис прямо в гостиной 🌈'] },
      cryptobro:   { name: 'Криптаны', slogans: ['Хомяк в костюме серьёзнее любого банкира 🪙', 'В голове — пиксельная новостройка, мечта о квартире 🏦', 'Тапаю, копятся блоки, вот-вот куплю студию 📈', 'Хомяк скрестил лапки — сделка одобрена 🤝', 'Продал квартиру, купил ещё тапов 🐕'] },
      meta:        { name: 'Абсолютный Гигачад Брейнрота', slogans: ['Петух в одной кроссовке бежит сквозь пламя 🌟', 'Плитка плавится, а он невозмутим 🌀', 'Второй кроссовок потерян где-то в прошлой жизни ♾️', 'Бежит не от опасности, а к славе 💜', 'Нейросеть слепила финального босса брейнрота 👁️'] },
      tyrant:      { name: 'Бумбокс-Тиран', slogans: ['Колонка размером с холодильник — и вся улица танцует 🔊', 'Фонк врубил, соседи сдались без боя 🎶', 'Несёт колонку, будто трофей 🌀', 'Громкость решает, что слушает весь район ⚡', 'Неон на динамиках ярче фонаря во дворе 🔥'] },
      grifter:     { name: 'Темщики', slogans: ['Вместо головы — кондиционер, зато гонит красиво 💼', 'Три вентилятора, один смысл: воздух вместо ответа 🤝', 'За спиной торнадо, а он всё ещё «заходи в проект» 📊', 'Продаёт горячий воздух — буквально 💰', 'Обещания дуют сильнее, чем его же вентилятор 🕶️'] },
      diva:        { name: 'Роковая Балерина', slogans: ['В каждом интервью снова про шпагат и духовность 🩰', 'Одна и та же фраза — но с новым придыханием 💅', 'Камера включилась — начался моноспектакль 🎭', 'Вопрос ещё не задан, а ответ уже готов 💋', 'Двадцать интервью — один и тот же монолог наизусть 👑'] },
      disciple:    { name: 'Троллфейс', slogans: ['Зелёная улыбка из 2010-х снова в тренде 😈', 'Ты злишься — он доволен 👹', 'Каждый ответ — байт, и он всегда работает 😆', 'Эта улыбка пережила десять лет интернета 💚', 'Проблема? 🤡'] },
      plague:      { name: 'Мем-Чума', slogans: ['Улыбается в камеру — и заражает весь фид ☣️', 'Красный айфон снимает вертикалку без остановки 🦠', 'Один сторис — и весь чат уже пересылает 🧟', 'Кто не переслал — тот уже элемент тренда 😷', 'Съёмка не останавливается даже на кухне 🧑‍🚀'] },
      aufguys:     { name: 'Ауф-Пацаны', slogans: ['АУФ! — и хрюкнул для солидности 🐺', 'Треники, кроссы, семки — форма на все случаи 🧢', 'Фонк из колонки, разборки у гаражей 🎧', '«Мы семья», — сказал в третий раз, облокотившись на капот 💪', 'Свинособачка одобряет движ во дворе 🐺🔥'] },
      trillion:    { name: 'Триллионный Клик', slogans: ['Триллион кликов, а звезда ленты — этот кот 💎', 'Прищурился один раз — собрал миллиард лайков 🤑', 'Алгоритму плевать на триллионы, ему важен этот прищур 🏦', 'Пушистое недовольство приносит больше, чем биржа 🪙', 'Инвестор снял видео с котом вместо отчёта 📊'] },
      singularity: { name: 'Сингулярность', slogans: ['Вишни слиплись — получилась целая галактика 🌌', 'Каждая ягода теперь владеет своей планетой 🪐', 'Компот превратился в космос ⚛️', 'Гравитация уступила место вишнёвому притяжению 🌀', 'Ты смотришь на вселенную, а она вся из вишен ♾️'] },
      trendempress:{ name: 'Тренд-Императрица', slogans: ['Золотая кнопка на полке — трофей всей семьи 👑', 'Папа держит на руках сына, а она держит алгоритм 💋', 'Плейбаттоны в ряд, как ордена за плейлисты 😈', 'Съёмочная группа — это просто её родные 💅', 'Один семейный кадр стоит дороже квартиры ⚡'] },
      multiverse:  { name: 'Мультивселенная Мемов', slogans: ['В соседней вселенной ты уже забанен 🕳️', 'Каждый скролл открывает новый мир мемов 🌐', 'Ты одновременно смотришь всё и ничего 🫥', 'Зеркальный тренд повторил сам себя 🪞', 'Портал за порталом, лента бесконечна 👾'] },
      postirony:   { name: 'Пост-Ирония 3000', slogans: ['Классическое лицо из рэйдж-комиксов вернулось в тренды 🎭', 'Скепсис на пиксельном лице — самый честный мем 🙃', 'Мем 2011 года иронизирует над мемами 2026-го 🫠', 'Палец у подбородка — главный жест эпохи 📉', 'Старая школа смеётся последней 🎪'] },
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
      quickBoostIdle: (mult) => '🚀 ×' + mult + ' to everything (ad)',
      quickBoostActive: (mult, sec) => '🚀 ×' + mult + ' to everything · ' + sec + 's',
      quickBoostPlaying: '📺 Ad is playing...',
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
      toastNewScene: (name) => '📍 Scene changed: ' + name,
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
    scenes: {
      bedroom: 'Bedroom',
      kitchen: 'Kitchen',
      school: 'School',
      yard: 'Yard',
    },
    trends: {
      normis:      { name: 'Normie Era', slogans: ['Blush filter on — everyone\'s puffing their cheeks 🐱', 'Selfie in the hallway because there\'s nowhere else 😂', 'Plain face plus one filter is already content 🙈', 'Standing by the door, shooting a story ❤️', 'Autopilot smile, bored eyes 📱'] },
      girlypop:    { name: 'Alt Girls', slogans: ['Black lipstick and ten piercings by Tuesday 🖤', 'Room covered in stickers and moon phases 🌙', 'A hoodie two sizes too big is a whole personality 🖤', 'A side-eye look outshines any makeup 💅', 'One-emotion playlist — sad and acoustic 🎧'] },
      deadinside:  { name: 'Dead Inside / zxc', slogans: ['Took the glasses off, instantly became an anime character 😎', 'Eyes glowing, nothing behind them 💀', 'Scrolling manga panels while living inside one 🖤', 'zxcursed, dislike everything 😭', 'B&W panel instead of an actual life 🎧'] },
      sigma:       { name: 'Sigma / Gigachad', slogans: ['30th-floor office, staring into nothing 🗿', 'Crossed his arms — the market went quiet 💪', 'Rain outside, pinstripe suit on 😤', 'Budget Bateman smirk 😏', 'Says nothing louder than the whole open-space 🧠'] },
      looksmaxx:   { name: 'Looksmaxxers', slogans: ['Seven faces of evolution, and it\'s still not final form 🪞', 'From eye bags to a jawline carved from marble 🦷', 'Each photo is a new upgrade tier for the face 📏', 'A tower of past selves, stacked bottom to top 🧴', 'The last face in the stack always glows the brightest 🧬'] },
      ai:          { name: 'AI Brainrot', slogans: ['A creature with a bat, standing in patterned wallpaper 🎶', 'No bones, but plenty of personality 💥', 'The hallway leads nowhere, and it\'s still smiling 🦝', 'The neural net got the anatomy wrong, but it\'s hilarious 🐹', 'The ceiling light is bright, but that grin is brighter ✨'] },
      absurd:      { name: 'Absurd Shorts', slogans: ['Lounging on the couch while ice cream arrives on schedule 🍆', 'Five hands, one cone with a cherry on top 🥒', 'Friends serve him like it\'s a five-star hotel 🕺', 'Three scoops of ice cream, unlimited happiness 💥', 'Skibidi room service, straight to the living room 🌈'] },
      cryptobro:   { name: 'Crypto Bros', slogans: ['A hamster in a suit looks more serious than any banker 🪙', 'A pixel apartment building floats in his head — the dream 🏦', 'Tap, tap, blocks pile up, almost enough for a studio 📈', 'The hamster shook hands — deal approved 🤝', 'Sold the apartment, bought more taps 🐕'] },
      meta:        { name: 'Absolute Gigachad of Brainrot', slogans: ['A rooster in one sneaker running through the flames 🌟', 'The tiles are melting and he\'s unbothered 🌀', 'The other sneaker got lost in a past life ♾️', 'Not running from danger — running toward fame 💜', 'The neural net built the final boss of brainrot 👁️'] },
      tyrant:      { name: 'Boombox Tyrant', slogans: ['A speaker the size of a fridge, and the whole street dances 🔊', 'Cranked the phonk, the neighbors surrendered 🎶', 'Carries the speaker like a trophy 🌀', 'Volume decides what the whole block listens to ⚡', 'Neon on the speakers outshines the streetlight 🔥'] },
      grifter:     { name: 'Hustlers', slogans: ['An AC unit instead of a head, but he still talks a big game 💼', 'Three fans, one message: hot air instead of answers 🤝', 'A tornado behind him, and he\'s still pitching "the project" 📊', 'Selling hot air — literally 💰', 'His promises blow harder than his own fan 🕶️'] },
      diva:        { name: 'Diva on Repeat', slogans: ['Every interview circles back to the splits and spirituality 🩰', 'Same line, delivered with fresh dramatic flair 💅', 'The camera turns on and the one-woman show begins 🎭', 'The question isn\'t even finished and the answer already is 💋', 'Twenty interviews, one monologue memorized by heart 👑'] },
      disciple:    { name: 'Trollface', slogans: ['The green grin from the 2010s is trending again 😈', 'You\'re mad, he\'s thrilled 👹', 'Every reply is bait, and it always works 😆', 'That grin survived a decade of the internet 💚', 'Problem? 🤡'] },
      plague:      { name: 'Meme Plague', slogans: ['Smiles at the camera and infects the whole feed ☣️', 'The red iPhone films vertical video nonstop 🦠', 'One story and the whole group chat is already forwarding it 🧟', 'Whoever hasn\'t reposted it yet is already part of the trend 😷', 'Filming never stops, not even in the kitchen 🧑‍🚀'] },
      aufguys:     { name: 'Auf Guys', slogans: ['AUF! — and grunted like a pig for extra credibility 🐺', 'Tracksuit, sneakers, sunflower seeds — the uniform for everything 🧢', 'Phonk from the speaker, drama by the garages 🎧', '"We\'re family," said for the third time, leaning on the hood 💪', 'The courtyard pig approves of tonight\'s hangout 🐺🔥'] },
      trillion:    { name: 'Trillionth Click', slogans: ['A trillion clicks, and the feed\'s real star is this cat 💎', 'One squint and it racked up a billion likes 🤑', 'The algorithm doesn\'t care about trillions, it cares about that squint 🏦', 'Fluffy disapproval earns more than the stock market 🪙', 'An investor filmed the cat instead of a quarterly report 📊'] },
      singularity: { name: 'Singularity', slogans: ['The cherries stuck together and formed a whole galaxy 🌌', 'Every berry now owns its own planet 🪐', 'The fruit bowl turned into outer space ⚛️', 'Gravity gave way to cherry-flavored gravity 🌀', 'You\'re staring at the universe, and it\'s made entirely of cherries ♾️'] },
      trendempress:{ name: 'Trend Empress', slogans: ['A gold Play Button on the shelf — the whole family\'s trophy 👑', 'Dad\'s holding their son, she\'s holding the algorithm 💋', 'Play Buttons lined up like medals for playlists 😈', 'The whole camera crew is just her family 💅', 'One family photo is worth more than an apartment ⚡'] },
      multiverse:  { name: 'Meme Multiverse', slogans: ['In the next universe over, you\'re already banned 🕳️', 'Every scroll opens a new world of memes 🌐', 'You\'re watching everything and nothing at once 🫥', 'The mirror trend repeated itself 🪞', 'Portal after portal, the feed never ends 👾'] },
      postirony:   { name: 'Post-Irony 3000', slogans: ['The classic rage-comic face is trending again 🎭', 'Skepticism on a pixel face — the most honest meme there is 🙃', 'A 2011 meme making fun of 2026 memes 🫠', 'Finger on the chin — the defining gesture of the era 📉', 'Old school laughs last 🎪'] },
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
