'use strict';

/* ================== СОСТОЯНИЕ ================== */

const DEFAULT_STATE = () => ({
  views: 0,           // храним как float (пассивный доход по 0.1)
  totalEarned: 0,
  totalClicks: 0,
  likes: 0,
  upgradeLevels: {},  // id -> уровень (клик/авто/множители — общий словарь)
  totalUpgradesBought: 0, // счётчик покупок улучшений — для показа рекламы каждые N штук
  boostUntil: 0,
  shadowBanActive: false,
  sbClicksDone: 0,
  sbAdPlaying: false,
  boostAdPlaying: false,
  ownedPhones: ['default'],
  activePhone: 'default',
  lastDailyBonusClaim: 0,
  lastSaved: Date.now(),
});

let state = DEFAULT_STATE();

const cache = {
  curTrend: 0,
  curBg: 0,
  nextBanAt: Date.now() + 1000 * 60 * 2,
  pendingDailyBonus: 0,
};

/* ================== DOM-ССЫЛКИ ================== */

const $ = (id) => document.getElementById(id);

const el = {
  views: $('views'),
  boostChip: $('boostChip'),
  video: $('video'),
  trendEmoji: $('trendEmoji'),
  trendName: $('trendName'),
  trendSlogan: $('trendSlogan'),
  progressLevel: $('progressLevel'),
  progressBar: $('progressBar'),
  progressNext: $('progressNext'),
  particles: $('particles'),
  incomePerSec: $('incomePerSec'),
  shadowBan: $('shadowBan'),
  sbDesc: $('sbDesc'),
  sbFill: $('sbFill'),
  sbClicks: $('sbClicks'),
  sbHint: $('sbHint'),
  sbAdBtn: $('sbAdBtn'),
  sbAdTimer: $('sbAdTimer'),
  clickUpgrades: $('clickUpgrades'),
  autoUpgrades: $('autoUpgrades'),
  quickBoostBtn: $('quickBoostBtn'),
  multUpgrades: $('multUpgrades'),
  panelStats: $('panelStats'),
  statViews: $('statViews'),
  statClicks: $('statClicks'),
  statPerClick: $('statPerClick'),
  statPerSec: $('statPerSec'),
  statTrend: $('statTrend'),
  statTotalEarned: $('statTotalEarned'),
  trendTrack: $('trendTrack'),
  railLeft: $('railLeft'),
  railRight: $('railRight'),
  railTabLeft: $('railTabLeft'),
  railTabRight: $('railTabRight'),
  railOverlay: $('railOverlay'),
  phoneBody: $('phoneBody'),
  panelPhones: $('panelPhones'),
  phoneShopList: $('phoneShopList'),
  langBtn: $('langBtn'),
  customBg: $('customBg'),
  dailyBonus: $('dailyBonus'),
  dailyBonusAmount: $('dailyBonusAmount'),
  dailyBonusClaimBtn: $('dailyBonusClaimBtn'),
  dailyBonusDoubleBtn: $('dailyBonusDoubleBtn'),
};

/* ================== УТИЛИТЫ ================== */

function fmt(n) {
  if (!isFinite(n)) return '∞';
  n = Math.floor(n);
  if (n < 1000) return String(n);
  const units = ['K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No'];
  let i = -1;
  do { n /= 1000; i++; } while (n >= 1000 && i < units.length - 1);
  const s = Number.isInteger(n) || n >= 100
    ? Math.floor(n).toString()
    : n >= 10 ? n.toFixed(1) : n.toFixed(2);
  return s + units[i];
}

function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randBetween(a, b) { return a + Math.random() * (b - a); }

/* ================== ПРОИЗВОДНЫЕ ================== */

function upgradeLevel(id) { return state.upgradeLevels[id] || 0; }
function upgradePrice(u) {
  return Math.ceil(u.basePrice * Math.pow(PRICE_GROWTH, upgradeLevel(u.id)));
}
function upgradeEffectTotal(u) { return u.effect * upgradeLevel(u.id); }

function multUpgradePrice(u) {
  return Math.ceil(u.basePrice * Math.pow(MULT_PRICE_GROWTH, upgradeLevel(u.id)));
}
function affordMultUpgrade(u) {
  return upgradeLevel(u.id) < u.maxLevel && viewsInt() >= multUpgradePrice(u);
}
/** Суммарный множитель дохода от всех купленных постоянных бонусов (перемножается) */
function permMultTotal() {
  let m = 1;
  for (const u of MULT_UPGRADES) m *= Math.pow(1 + u.effect, upgradeLevel(u.id));
  return m;
}
/** Суммарный текущий % (для отображения в описании конкретного апгрейда) */
function multUpgradePercent(u) { return (Math.pow(1 + u.effect, upgradeLevel(u.id)) - 1) * 100; }

/** Целые просмотры — показ и сравнение с ценой работают только с ними */
function viewsInt() { return Math.floor(state.views); }

function affordUpgrade(u) {
  return upgradeLevel(u.id) < MAX_UPGRADE_LEVEL && viewsInt() >= upgradePrice(u);
}

function ownsPhone(id) { return state.ownedPhones.includes(id); }
function activePhone() { return PHONES.find((p) => p.id === state.activePhone) || PHONES[0]; }
function phoneClickBonus() { return activePhone().clickBonus; }

function clickPower() {
  let p = 1 + phoneClickBonus();
  for (const u of CLICK_UPGRADES) p += upgradeEffectTotal(u);
  return p * permMultTotal();
}

function autoIncome() {
  let a = 0;
  for (const u of AUTO_UPGRADES) a += upgradeEffectTotal(u);
  return a * permMultTotal();
}

function boostActive() { return Date.now() < state.boostUntil; }
function boostMult() { return boostActive() ? BOOST_CONFIGS[0].mult : 1; }
function boostLeftSec() { return Math.max(0, Math.ceil((state.boostUntil - Date.now()) / 1000)); }

function campaignMult() {
  let m = boostMult();
  if (state.shadowBanActive) m *= 0.5;
  return m;
}

function clickGain() { return Math.max(1, Math.round(clickPower() * campaignMult())); }
function passiveGainPerSec() { return autoIncome() * campaignMult(); }

function trendIndexFor(views) {
  let idx = 0;
  for (let i = 0; i < TRENDS.length; i++) {
    if (viewsInt() >= TRENDS[i].threshold) idx = i;
  }
  return idx;
}

function bgIndexFor(views) {
  let idx = 0;
  for (let i = 0; i < BACKGROUNDS.length; i++) {
    if (viewsInt() >= BACKGROUNDS[i].threshold) idx = i;
  }
  return idx;
}

/* ================== ЕЖЕДНЕВНЫЙ БОНУС ================== */

/** Размер бонуса — зависит от текущей силы клика и пассивного дохода в секунду */
function computeDailyBonus() {
  const raw = clickPower() * DAILY_BONUS_CLICK_MULT + passiveGainPerSec() * DAILY_BONUS_AUTO_MULT;
  return Math.max(DAILY_BONUS_MIN, Math.round(raw));
}

/** Бонус доступен, если ещё не забирали сегодня — сравниваем календарный день
 *  (по локальному времени устройства), а не разницу в часах. Так, если взять
 *  бонус вечером, следующий уже будет доступен с утра нового дня. */
function dailyBonusDue() {
  if (!state.lastDailyBonusClaim) return true;
  const last = new Date(state.lastDailyBonusClaim);
  const now = new Date();
  return last.getFullYear() !== now.getFullYear()
    || last.getMonth() !== now.getMonth()
    || last.getDate() !== now.getDate();
}

/* ================== СОХРАНЕНИЕ ================== */
/* localStorage — быстрый и всегда доступный слой (пишем часто).
   Облако Яндекса — синхронизация между устройствами: пишем реже (не чаще
   CLOUD_SAVE_MIN_INTERVAL), а на моментах, где игра может закрыться
   (скрытие вкладки, beforeunload, системная пауза) — форсируем flush.
   При загрузке побеждает более свежая по lastSaved копия — локальная
   или облачная. */

let lastCloudSaveAt = 0;

function saveLocal() {
  state.lastSaved = Date.now();
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (err) {}
}

function saveCloud(flush) {
  if (!Bridge.hasCloudSave()) return;
  const now = Date.now();
  if (!flush && now - lastCloudSaveAt < CLOUD_SAVE_MIN_INTERVAL) return;
  lastCloudSaveAt = now;
  Bridge.saveCloudData(state, !!flush);
}

/** @param {boolean} [flush] — форсировать немедленную отправку в облако
 *  (использовать перед возможным закрытием игры: скрытие вкладки, пауза). */
function save(flush) {
  saveLocal();
  saveCloud(flush);
}

/**
 * Грузит сохранение: сравнивает локальную копию и облачную (если доступна
 * платформа с игроком) и применяет более свежую по полю lastSaved.
 * @returns {Promise<{hasLocal:boolean, hasCloud:boolean, usedCloud:boolean}>}
 */
async function load() {
  let localState = null;
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) localState = JSON.parse(raw);
  } catch (err) {}

  let cloudState = null;
  if (Bridge.hasCloudSave()) {
    try {
      cloudState = await Bridge.loadCloudData();
    } catch (err) {}
  }

  let chosen = null;
  let usedCloud = false;
  if (localState && cloudState) {
    usedCloud = (cloudState.lastSaved || 0) > (localState.lastSaved || 0);
    chosen = usedCloud ? cloudState : localState;
  } else if (cloudState) {
    chosen = cloudState;
    usedCloud = true;
  } else if (localState) {
    chosen = localState;
  }

  if (chosen) state = Object.assign(DEFAULT_STATE(), chosen);

  return { hasLocal: !!localState, hasCloud: !!cloudState, usedCloud };
}

function applyOfflineIncome() {
  const elapsed = Math.min(OFFLINE_CAP_SEC, (Date.now() - (state.lastSaved || Date.now())) / 1000);
  if (elapsed > 5) {
    const gained = autoIncome() * elapsed * 0.6;
    if (gained > 1) {
      state.views += gained;
      state.totalEarned += gained;
      return Math.floor(gained);
    }
  }
  return 0;
}
