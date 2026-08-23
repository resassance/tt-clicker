'use strict';

/* ================== ДАННЫЕ ИГРЫ ================== */
/* Тексты (названия, слоганы, описания) вынесены в i18n.js — здесь только
   игровые id/числа/иконки, общие для обоих языков. */

const TRENDS = [
  { id: 'normis',      threshold: 0,                       emoji: '🐱', pool: ['🐱', '🕺', '😂', '🙈', '❤️', '📱'] },
  { id: 'girlypop',    threshold: 500,                      emoji: '🖤', pool: ['🖤', '🌙', '💋', '✨', '🎧', '💅'] },
  { id: 'deadinside',  threshold: 10000,                    emoji: '💀', pool: ['💀', '🖤', '🎧', '😭', '⚫', '🪦'] },
  { id: 'sigma',       threshold: 25000,                    emoji: '🗿', pool: ['🗿', '💪', '📈', '🔥', '😤', '🧠'] },
  { id: 'looksmaxx',   threshold: 50000,                    emoji: '🪞', pool: ['🪞', '🧴', '🦷', '📏', '💉', '🧬'] },
  { id: 'ai',          threshold: 75000,                    emoji: '🤖', pool: ['🤖', '🦝', '🐹', '✨', '🎶', '😵'] },
  { id: 'absurd',      threshold: 150000,                   emoji: '🍆', pool: ['🍆', '🥒', '🕺', '💥', '🌈', '🤯'] },
  { id: 'cryptobro',   threshold: 300000,                   emoji: '🪙', pool: ['🪙', '📈', '🚀', '💸', '🦍', '🐕'] },
  { id: 'meta',        threshold: 700000,                   emoji: '🌟', pool: ['🌟', '👁️', '🌀', '💜', '🚀', '♾️'] },
  { id: 'tyrant',      threshold: 100000000,                emoji: '🔊', pool: ['🔊', '🎶', '🌀', '⚡', '🔥', '🕺'] },
  { id: 'grifter',     threshold: 300000000,                emoji: '💼', pool: ['💼', '🕶️', '📊', '🤝', '💰', '🎩'] },
  { id: 'diva',        threshold: 500000000,                emoji: '🩰', pool: ['🩰', '💅', '🎭', '💋', '👑', '✨'] },
  { id: 'disciple',    threshold: 1000000000,               emoji: '😈', pool: ['😈', '👹', '💚', '😆', '🤡', '🖤'] },
  { id: 'plague',      threshold: 10000000000,              emoji: '☣️', pool: ['☣️', '🧑‍🚀', '🦠', '🧟', '💊', '😷'] },
  { id: 'aufguys',     threshold: 30000000000,              emoji: '🐺', pool: ['🧢', '🐺', '🎧', '🔥', '🅰️', '💪'] },
  { id: 'trillion',    threshold: 100000000000,             emoji: '💎', pool: ['💎', '🤑', '🏦', '🪙', '📊', '♾️'] },
  { id: 'singularity', threshold: 1000000000000,            emoji: '🌌', pool: ['🌌', '🪐', '⚛️', '♾️', '0️⃣', '🌀'] },
  { id: 'trendempress',threshold: 3000000000000,            emoji: '👑', pool: ['👑', '💅', '🔥', '😈', '💋', '⚡'] },
  { id: 'multiverse',  threshold: 100000000000000,          emoji: '🕳️', pool: ['🕳️', '🌐', '👾', '🔁', '🫥', '🪞'] },
  { id: 'postirony',   threshold: 10000000000000000,        emoji: '🎭', pool: ['🎭', '🙃', '🫠', '📉', '🧊', '🎪'] },
  { id: 'gptfeed',     threshold: 1000000000000000000,      emoji: '🧠', pool: ['🧠', '🤖', '📡', '💾', '🔗', '🛰️'] },
  { id: 'eternal',     threshold: 100000000000000000000,    emoji: '♾️', pool: ['♾️', '🌀', '🕰️', '🫧', '🌫️', '🔚'] },
];

const PHONES = [
  { id: 'default', icon: '📱', price: 0,         clickBonus: 0 },
  { id: 'clone',   icon: '📳', price: 5000,      clickBonus: 2 },
  { id: 'flagman', icon: '📴', price: 100000,    clickBonus: 10 },
  { id: 'gold',    icon: '🏆', price: 5000000,   clickBonus: 50 },
  { id: 'quantum', icon: '🔮', price: 500000000, clickBonus: 300 },
];

/* Апгрейды силы клика — 11 уровней, чтобы прогресс не заканчивался слишком рано */
const CLICK_UPGRADES = [
  { id: 'likes',        icon: '👍',  effect: 1,       basePrice: 15 },
  { id: 'clickbait',    icon: '😱',  effect: 5,       basePrice: 300 },
  { id: 'bait',         icon: '💬',  effect: 15,      basePrice: 3000 },
  { id: 'hype',         icon: '🔥',  effect: 40,      basePrice: 20000 },
  { id: 'collab',       icon: '🤝',  effect: 150,     basePrice: 250000 },
  { id: 'viral',        icon: '🌪️', effect: 700,     basePrice: 4000000 },
  { id: 'brand',        icon: '🏷️', effect: 3500,    basePrice: 70000000 },
  { id: 'aiedit',       icon: '🎬',  effect: 18000,   basePrice: 1400000000 },
  { id: 'memefactory',  icon: '🏭',  effect: 100000,  basePrice: 30000000000 },
  { id: 'trendsetter',  icon: '👑',  effect: 700000,  basePrice: 800000000000 },
  { id: 'godmode',      icon: '⚡',  effect: 5000000, basePrice: 30000000000000 },
];

/* Апгрейды пассивного дохода — 13 уровней, доходят до масштабов последних трендов */
const AUTO_UPGRADES = [
  { id: 'hashtags',      icon: '#️⃣',  effect: 1,             basePrice: 60 },
  { id: 'editor',        icon: '🧑‍💻', effect: 8,             basePrice: 900 },
  { id: 'networks',      icon: '🌐',  effect: 40,            basePrice: 9000 },
  { id: 'algorithm',     icon: '🧬',  effect: 200,           basePrice: 60000 },
  { id: 'studio',        icon: '🎥',  effect: 1500,          basePrice: 1200000 },
  { id: 'tvnetwork',     icon: '📡',  effect: 12000,         basePrice: 25000000 },
  { id: 'aifarm',        icon: '🤖',  effect: 100000,        basePrice: 600000000 },
  { id: 'satellite',     icon: '🛰️', effect: 800000,        basePrice: 15000000000 },
  { id: 'megacorp',      icon: '🏢',  effect: 6000000,       basePrice: 400000000000 },
  { id: 'hivemind',      icon: '🧠',  effect: 50000000,      basePrice: 12000000000000 },
  { id: 'singfarm',      icon: '🌌',  effect: 500000000,     basePrice: 400000000000000 },
  { id: 'quantumserver', icon: '💾',  effect: 6000000000,    basePrice: 15000000000000000 },
  { id: 'realityrender', icon: '🎇',  effect: 80000000000,   basePrice: 600000000000000000 },
];

/* Множительные апгрейды — постоянный % ко ВСЕМУ доходу (клик + пассив), перемножаются между собой */
const MULT_UPGRADES = [
  { id: 'algoboost', icon: '📈', effect: 0.15, basePrice: 2000000,           maxLevel: 20 },
  { id: 'empire',    icon: '🏛️', effect: 0.30, basePrice: 500000000000000,  maxLevel: 15 },
];
const MULT_PRICE_GROWTH = 1.35;

const BOOST_CONFIGS = [
  { id: 'recommend', icon: '🚀', duration: 30, mult: 2 },
];

const SHADOW_BAN_CLICKS = 100;
const MAX_UPGRADE_LEVEL = 25;
const PRICE_GROWTH = 1.18;
const SAVE_KEY = 'tt-clicker-save-v1';
const SAVE_INTERVAL = 5000;
/* Яндекс просит не дёргать player.setData слишком часто — синкаем в облако
   не чаще раза в полминуты, а форсируем (flush) только на закрытии/паузе. */
const CLOUD_SAVE_MIN_INTERVAL = 30000;
const VIRAL_CHANCE = 0.02;
const VIRAL_MULT = 10;

/* Каждые N купленных улучшений (клик+авто+множители, суммарно) — межстраничная реклама */
const INTERSTITIAL_EVERY_N_UPGRADES = 10;

/* Офлайн-доход — капается двумя часами */
const OFFLINE_CAP_SEC = 7200;

/* Ежедневный бонус — зависит от силы клика и пассивного дохода в секунду */
const DAILY_BONUS_CLICK_MULT = 60;
const DAILY_BONUS_AUTO_MULT = 600;
const DAILY_BONUS_MIN = 50;

/* ================== АССЕТЫ (папка assets/) ================== */

const ASSET_DIR = 'assets/trends/';
const PHONE_ASSET_DIR = 'assets/phones/';
const BG_ASSET_DIR = 'assets/bg/';
const ASSET_EXTS = ['png', 'jpg', 'jpeg', 'webp', 'gif'];

/* Смена фоновой сцены по мере роста просмотров — файлы кладутся как
   assets/bg/<id>.<png|jpg|jpeg|webp|gif>, порог триггерит смену независимо
   от трендов. */
const BACKGROUNDS = [
  { id: 'bedroom', threshold: 0 },
  { id: 'kitchen', threshold: 100000 },
  { id: 'school',  threshold: 50000000 },
  { id: 'yard',    threshold: 5000000000 },
];
