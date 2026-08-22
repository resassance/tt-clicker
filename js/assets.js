'use strict';

/* ================== АССЕТЫ ИЗ ПАПОК assets/ ==================
   assets/trends/<id>.png   — обложка тренда
   assets/phones/<id>.png   — кастомный скин телефона (перекрывает CSS-градиент)
   assets/bg/background.png — общий фон-подложка под всей страницей
   Поддерживаемые форматы: png, jpg, jpeg, webp, gif. Если файла нет —
   используется дефолтное оформление. */

const assetCache = {};      // "<dir>/<id>" -> { status: 'pending'|'found'|'missing', url }

function assetPathIn(dir, id, ext) { return dir + id + '.' + ext; }

function detectAssetIn(dir, id, cb) {
  const key = dir + id;
  if (assetCache[key] && assetCache[key].status !== 'pending') {
    cb(assetCache[key]);
    return;
  }
  assetCache[key] = { status: 'pending', url: null };
  let i = 0;
  const tryNext = () => {
    if (i >= ASSET_EXTS.length) {
      assetCache[key] = { status: 'missing', url: null };
      cb(assetCache[key]);
      return;
    }
    const url = assetPathIn(dir, id, ASSET_EXTS[i]);
    const img = new Image();
    img.onload = () => {
      assetCache[key] = { status: 'found', url };
      cb(assetCache[key]);
    };
    img.onerror = () => { i++; tryNext(); };
    img.src = url;
  };
  tryNext();
}

/* ---- Тренды ---- */

function detectAsset(id, cb) { detectAssetIn(ASSET_DIR, id, cb); }

function applyAssetBackground(id, cb) {
  detectAsset(id, (res) => {
    const v = el.video;
    if (res.status === 'found') {
      v.style.backgroundImage = 'url("' + res.url + '")';
      v.classList.add('has-asset');
    } else {
      v.style.backgroundImage = '';
      v.classList.remove('has-asset');
    }
    if (cb) cb(res);
  });
}

function getAssetStatus(id) { return assetCache[ASSET_DIR + id] || { status: 'pending', url: null }; }

/* Прогнать детект для всех трендов (используется панелью «Ассеты», если есть) */
function scanAllAssets(cb) {
  let left = TRENDS.length;
  for (const t of TRENDS) {
    detectAsset(t.id, () => {
      left--;
      if (left === 0 && cb) cb();
    });
  }
}

function assetFileNameFor(id) {
  const st = getAssetStatus(id);
  if (st.status === 'found') return st.url.split('/').pop();
  return id + '.png';
}

/* ---- Скины телефонов ---- */

function detectPhoneAsset(id, cb) { detectAssetIn(PHONE_ASSET_DIR, id, cb); }

/* ---- Общий фон страницы ---- */

function detectBackgroundAsset(cb) { detectAssetIn(BG_ASSET_DIR, BG_ASSET_NAME, cb); }

function applyCustomBackground() {
  if (!el.customBg) return;
  detectBackgroundAsset((res) => {
    if (res.status === 'found') {
      el.customBg.style.backgroundImage =
        'linear-gradient(rgba(10,10,12,.45), rgba(10,10,12,.45)), url("' + res.url + '")';
      el.customBg.classList.add('show');
    } else {
      el.customBg.style.backgroundImage = '';
      el.customBg.classList.remove('show');
    }
  });
}
