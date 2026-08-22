'use strict';

/* ================== ОТРИСОВКА ТРЕНДА ================== */

function renderTrend(idx, announce) {
  cache.curTrend = idx;
  const trend = TRENDS[idx];
  el.video.style.backgroundImage = '';
  el.video.classList.remove('has-asset');
  el.video.className = 'video trend-' + trend.id;
  el.trendEmoji.textContent = trend.emoji;
  el.trendName.textContent = t('trends.' + trend.id + '.name');
  el.trendSlogan.textContent = rand(t('trends.' + trend.id + '.slogans'));

  // перезапуск анимации плавучего эмодзи
  el.trendEmoji.style.animation = 'none';
  void el.trendEmoji.offsetWidth;
  el.trendEmoji.style.animation = '';

  applyAssetBackground(trend.id);

  renderProgress();
  if (announce) toast(t('ui.toastNewTrend')(t('trends.' + trend.id + '.name')), 'evo');
}

function renderProgress() {
  const trend = TRENDS[cache.curTrend];
  const next = TRENDS[cache.curTrend + 1];
  el.progressLevel.textContent = t('ui.progressLevelPrefix') + t('trends.' + trend.id + '.name');
  if (!next) {
    el.progressBar.style.setProperty('--p', '100%');
    el.progressNext.textContent = t('ui.progressMaxed');
    return;
  }
  const span = next.threshold - trend.threshold;
  const cur = viewsInt() - trend.threshold;
  const pct = Math.min(100, Math.max(0, (cur / span) * 100));
  el.progressBar.style.setProperty('--p', pct + '%');
  el.progressNext.textContent = t('ui.progressNext')(t('trends.' + next.id + '.name'), next.emoji, fmt(next.threshold));
}

/* ================== МАГАЗИН ================== */

const upgradeBtnRefs = {}; // id -> {btn, priceText}
const boostBtnRefs = {};   // id -> {btn, idleText}
const phoneBtnRefs = {};   // id -> {btn, price}
const multBtnRefs = {};    // id -> {btn}

function renderUpgradeList(listEl, upgrades, category) {
  listEl.innerHTML = '';
  let rebuiltAny = false;
  for (const u of upgrades) {
    const lvl = upgradeLevel(u.id);
    const maxed = lvl >= MAX_UPGRADE_LEVEL;
    const price = maxed ? 0 : upgradePrice(u);

    const row = document.createElement('div');
    row.className = 'upgrade';

    const ico = document.createElement('div');
    ico.className = 'up-ico';
    ico.textContent = u.icon;

    const info = document.createElement('div');
    info.className = 'up-info';
    const name = document.createElement('div');
    name.className = 'up-name';
    name.textContent = t('upgrades.' + u.id);
    const lvlSpan = document.createElement('span');
    lvlSpan.className = 'lvl';
    lvlSpan.textContent = maxed ? ' ' + t('ui.maxedLabel') : t('ui.levelLabel')(lvl);
    name.appendChild(lvlSpan);
    const desc = document.createElement('div');
    desc.className = 'up-desc';
    desc.textContent = category === 'click'
      ? t('ui.clickUpgradeDesc')(u.effect, lvl * u.effect)
      : t('ui.autoUpgradeDesc')(u.effect, lvl * u.effect);
    info.appendChild(name);
    info.appendChild(desc);

    const btn = document.createElement('button');
    btn.className = 'up-cost' + (maxed ? ' maxed' : '');
    btn.textContent = maxed ? t('ui.maxedLabel') : fmt(price);
    btn.disabled = maxed || !affordUpgrade(u);
    btn.addEventListener('click', () => buyUpgrade(u.id));

    row.appendChild(ico);
    row.appendChild(info);
    row.appendChild(btn);
    listEl.appendChild(row);

    upgradeBtnRefs[u.id] = { btn, idleText: btn.textContent };
    if (btn.disabled === false) rebuiltAny = true;
  }
  return rebuiltAny;
}

function renderMultUpgrades() {
  const wrap = el.multUpgrades;
  if (!wrap) return;
  wrap.innerHTML = '';
  for (const u of MULT_UPGRADES) {
    const lvl = upgradeLevel(u.id);
    const maxed = lvl >= u.maxLevel;
    const price = maxed ? 0 : multUpgradePrice(u);

    const row = document.createElement('div');
    row.className = 'upgrade';

    const ico = document.createElement('div');
    ico.className = 'up-ico';
    ico.textContent = u.icon;

    const info = document.createElement('div');
    info.className = 'up-info';
    const name = document.createElement('div');
    name.className = 'up-name';
    name.textContent = t('upgrades.' + u.id);
    const lvlSpan = document.createElement('span');
    lvlSpan.className = 'lvl';
    lvlSpan.textContent = maxed ? ' ' + t('ui.maxedLabel') : t('ui.levelLabel')(lvl);
    name.appendChild(lvlSpan);
    const desc = document.createElement('div');
    desc.className = 'up-desc';
    desc.textContent = t('ui.multUpgradeDesc')(Math.round(u.effect * 100), multUpgradePercent(u));
    info.appendChild(name);
    info.appendChild(desc);

    const btn = document.createElement('button');
    btn.className = 'up-cost' + (maxed ? ' maxed' : '');
    btn.textContent = maxed ? t('ui.maxedLabel') : fmt(price);
    btn.disabled = maxed || !affordMultUpgrade(u);
    btn.addEventListener('click', () => buyMultUpgrade(u.id));

    row.appendChild(ico);
    row.appendChild(info);
    row.appendChild(btn);
    wrap.appendChild(row);

    multBtnRefs[u.id] = { btn };
  }
}

function renderBoost() {
  const wrap = el.boostUpgrades;
  wrap.innerHTML = '';
  for (const b of BOOST_CONFIGS) {
    const active = boostActive();

    const card = document.createElement('div');
    card.className = 'boost-card';
    card.innerHTML =
      '<div class="up-ico">' + b.icon + '</div>' +
      '<div class="boost-info">' +
      '<div class="boost-name">' + t('boosts.' + b.id + '.name') + '</div>' +
      '<div class="boost-desc">' + t('boosts.' + b.id + '.desc') + '</div>' +
      '</div>';

    const btn = document.createElement('button');
    btn.className = 'boost-buy';
    const idle = t('ui.boostIdleLabel');
    if (active) {
      btn.textContent = t('ui.activeBoostLabel')(boostLeftSec());
    } else if (state.boostAdPlaying) {
      btn.textContent = t('ui.boostAdPlayingLabel');
    } else {
      btn.textContent = idle;
    }
    btn.disabled = active || state.boostAdPlaying;
    btn.addEventListener('click', () => buyBoost(b.id));

    card.appendChild(btn);
    wrap.appendChild(card);
    boostBtnRefs[b.id] = { btn, idleText: idle };
  }
}

/* Быстрая live-проверка доступности кнопок (без перестройки DOM) */
function syncShopAffordability() {
  for (const u of CLICK_UPGRADES) {
    const r = upgradeBtnRefs[u.id];
    if (r) r.btn.disabled = upgradeLevel(u.id) >= MAX_UPGRADE_LEVEL || !affordUpgrade(u);
  }
  for (const u of AUTO_UPGRADES) {
    const r = upgradeBtnRefs[u.id];
    if (r) r.btn.disabled = upgradeLevel(u.id) >= MAX_UPGRADE_LEVEL || !affordUpgrade(u);
  }
  for (const u of MULT_UPGRADES) {
    const r = multBtnRefs[u.id];
    if (r) r.btn.disabled = upgradeLevel(u.id) >= u.maxLevel || !affordMultUpgrade(u);
  }
  for (const b of BOOST_CONFIGS) {
    const r = boostBtnRefs[b.id];
    if (!r) continue;
    if (boostActive()) {
      r.btn.disabled = true;
      r.btn.textContent = t('ui.activeBoostLabel')(boostLeftSec());
    } else if (state.boostAdPlaying) {
      r.btn.disabled = true;
      r.btn.textContent = t('ui.boostAdPlayingLabel');
    } else {
      r.btn.disabled = false;
      r.btn.textContent = r.idleText;
    }
  }
  for (const p of PHONES) {
    const r = phoneBtnRefs[p.id];
    if (r) r.btn.disabled = viewsInt() < r.price;
  }
}

/* ================== МАГАЗИН ТЕЛЕФОНОВ ================== */

function applyPhoneSkin() {
  const p = activePhone();
  el.phoneBody.className = 'phone skin-' + p.id;
  el.phoneBody.style.backgroundImage = '';
  el.phoneBody.classList.remove('has-custom-skin');
  detectPhoneAsset(p.id, (res) => {
    if (activePhone().id !== p.id) return; // телефон успели сменить, пока грузилась картинка
    if (res.status === 'found') {
      el.phoneBody.style.backgroundImage = 'url("' + res.url + '")';
      el.phoneBody.classList.add('has-custom-skin');
    }
  });
}

function renderPhoneShop() {
  const wrap = el.phoneShopList;
  wrap.innerHTML = '';
  for (const p of PHONES) {
    const owned = ownsPhone(p.id);
    const active = state.activePhone === p.id;

    const card = document.createElement('div');
    card.className = 'phone-card' + (active ? ' active' : '');

    const ico = document.createElement('div');
    ico.className = 'up-ico';
    ico.textContent = p.icon;

    const info = document.createElement('div');
    info.className = 'boost-info';
    const name = document.createElement('div');
    name.className = 'boost-name';
    name.textContent = t('phones.' + p.id + '.name');
    const desc = document.createElement('div');
    desc.className = 'boost-desc';
    desc.textContent = t('phones.' + p.id + '.desc');
    info.appendChild(name);
    info.appendChild(desc);

    const btn = document.createElement('button');
    btn.className = 'boost-buy';
    if (active) {
      btn.textContent = t('ui.activeLabel');
      btn.disabled = true;
      btn.classList.add('maxed');
    } else if (owned) {
      btn.textContent = t('ui.selectLabel');
      btn.disabled = false;
      btn.addEventListener('click', () => selectPhone(p.id));
    } else {
      btn.textContent = t('ui.buyPhoneLabel')(fmt(p.price));
      btn.disabled = viewsInt() < p.price;
      btn.addEventListener('click', () => buyPhone(p.id));
      phoneBtnRefs[p.id] = { btn, price: p.price };
    }

    card.appendChild(ico);
    card.appendChild(info);
    card.appendChild(btn);
    wrap.appendChild(card);
  }
}

/* ================== СТАТИСТИКА ================== */

function renderStats() {
  el.statViews.textContent = fmt(viewsInt());
  el.statClicks.textContent = fmt(state.totalClicks);
  el.statPerClick.textContent = fmt(clickPower()) + '×' + campaignMult().toFixed(1);
  el.statPerSec.textContent = fmt(passiveGainPerSec()) + t('ui.perSec');
  el.statTotalEarned.textContent = fmt(state.totalEarned);
  el.statTrend.textContent = t('trends.' + TRENDS[cache.curTrend].id + '.name');
}

function renderTrendTrack() {
  el.trendTrack.innerHTML = '';
  for (let i = 0; i < TRENDS.length; i++) {
    const tr = TRENDS[i];
    const unlocked = viewsInt() >= tr.threshold;
    const current = i === cache.curTrend;
    const row = document.createElement('div');
    row.className = 'track-row ' + (current ? 'current' : unlocked ? 'unlocked' : 'locked');
    const name = document.createElement('span');
    name.className = 't-name';
    name.textContent = t('trends.' + tr.id + '.name');
    const thr = document.createElement('span');
    thr.className = 'track-thr';
    thr.textContent = fmt(tr.threshold);
    row.appendChild(name);
    row.appendChild(thr);
    el.trendTrack.appendChild(row);
  }
}

/* ================== ЧИП И ОВЕРЛЕЙ ================== */

function renderBoostChip() {
  if (boostActive()) {
    el.boostChip.classList.remove('hidden');
    el.boostChip.textContent = t('ui.boostChip')(BOOST_CONFIGS[0].mult, boostLeftSec());
  } else {
    el.boostChip.classList.add('hidden');
  }
}

function renderShadowBanUI() {
  if (!state.shadowBanActive) {
    el.shadowBan.classList.add('hidden');
    return;
  }
  el.shadowBan.classList.remove('hidden');
  el.sbDesc.innerHTML = t('ui.sbDesc')(SHADOW_BAN_CLICKS);
  el.sbFill.style.width = Math.min(100, (state.sbClicksDone / SHADOW_BAN_CLICKS) * 100) + '%';
  el.sbHint.innerHTML = t('ui.sbHint')(state.sbClicksDone, SHADOW_BAN_CLICKS);
  if (state.sbAdPlaying) {
    el.sbAdBtn.classList.add('hidden');
    el.sbAdTimer.classList.remove('hidden');
  } else {
    el.sbAdBtn.classList.remove('hidden');
    el.sbAdTimer.classList.add('hidden');
  }
}

/* ================== ЕЖЕДНЕВНЫЙ БОНУС ================== */

function renderDailyBonusUI() {
  if (!el.dailyBonusAmount) return;
  el.dailyBonusAmount.textContent = fmt(cache.pendingDailyBonus);
}

/* ================== ПОЛНАЯ / ЛЁГКАЯ ОТРИСОВКА ================== */

function renderAll() {
  el.views.textContent = fmt(viewsInt());
  el.incomePerSec.textContent = fmt(passiveGainPerSec());
  renderProgress();
  renderUpgradeList(el.clickUpgrades, CLICK_UPGRADES, 'click');
  renderUpgradeList(el.autoUpgrades, AUTO_UPGRADES, 'auto');
  renderMultUpgrades();
  renderBoost();
  renderPhoneShop();
  renderStats();
  renderTrendTrack();
  renderBoostChip();
  renderShadowBanUI();
}

/** Лёгкая отрисовка — каждый тик (0.1с). Обновляет и доступность магазина. */
function renderLight() {
  el.views.textContent = fmt(viewsInt());
  el.incomePerSec.textContent = fmt(passiveGainPerSec());
  renderProgress();
  renderBoostChip();
  renderShadowBanUI();
  syncShopAffordability();
  const likeNum = document.querySelector('[data-type="like"] .sb-num');
  if (likeNum) likeNum.textContent = fmt(state.likes);
}
