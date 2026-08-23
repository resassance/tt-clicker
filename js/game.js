'use strict';

/* ================== ПОКУПКИ ================== */

function findUpgrade(id) {
  for (const u of CLICK_UPGRADES) if (u.id === id) return u;
  for (const u of AUTO_UPGRADES) if (u.id === id) return u;
  return null;
}

function buyUpgrade(id) {
  const u = findUpgrade(id);
  if (!u) return;
  const price = upgradePrice(u);
  if (upgradeLevel(u.id) >= MAX_UPGRADE_LEVEL) return;
  if (viewsInt() < price) {
    toast(t('ui.toastNotEnough')(fmt(price - viewsInt())));
    return;
  }
  state.views -= price;
  state.upgradeLevels[u.id] = (state.upgradeLevels[u.id] || 0) + 1;
  state.totalUpgradesBought++;
  toast(t('ui.toastUpgradeBought')(t('upgrades.' + u.id), upgradeLevel(u.id)));
  renderAll();

  if (state.totalUpgradesBought % INTERSTITIAL_EVERY_N_UPGRADES === 0) {
    showUpgradeInterstitial();
  }
}

function buyMultUpgrade(id) {
  const u = MULT_UPGRADES.find((x) => x.id === id);
  if (!u) return;
  if (upgradeLevel(u.id) >= u.maxLevel) return;
  const price = multUpgradePrice(u);
  if (viewsInt() < price) {
    toast(t('ui.toastNotEnough')(fmt(price - viewsInt())));
    return;
  }
  state.views -= price;
  state.upgradeLevels[u.id] = (state.upgradeLevels[u.id] || 0) + 1;
  state.totalUpgradesBought++;
  toast(t('ui.toastUpgradeBought')(t('upgrades.' + u.id), upgradeLevel(u.id)));
  renderAll();

  if (state.totalUpgradesBought % INTERSTITIAL_EVERY_N_UPGRADES === 0) {
    showUpgradeInterstitial();
  }
}

/** Полноэкранная реклама каждые INTERSTITIAL_EVERY_N_UPGRADES улучшений. */
function showUpgradeInterstitial() {
  Bridge.notifyGameplayStop();
  const shown = Bridge.showInterstitial({
    onOpen: () => { gamePaused = true; },
    onClose: () => { gamePaused = false; Bridge.notifyGameplayStart(); },
    onError: () => { gamePaused = false; Bridge.notifyGameplayStart(); },
    onOffline: () => { gamePaused = false; Bridge.notifyGameplayStart(); },
  });
  if (!shown) Bridge.notifyGameplayStart();
}

function buyBoost(id) {
  const b = BOOST_CONFIGS.find((x) => x.id === id);
  if (!b) return;
  if (boostActive() || state.boostAdPlaying) return;

  state.boostAdPlaying = true;
  renderAll();

  Bridge.notifyGameplayStop();
  const shown = Bridge.showRewarded({
    onRewarded: () => {
      state.boostUntil = Date.now() + b.duration * 1000;
      toast(t('ui.toastBoostActive')(b.mult, b.duration));
    },
    onClose: () => {
      state.boostAdPlaying = false;
      Bridge.notifyGameplayStart();
      renderAll();
    },
    onError: () => {
      state.boostAdPlaying = false;
      Bridge.notifyGameplayStart();
      toast(t('ui.toastAdFailed'));
      renderAll();
    },
  });

  if (!shown) {
    // Нет доступного рекламного SDK (например, локальная разработка вне
    // Яндекс.Игр) — не выдаём награду, просто сообщаем об этом.
    state.boostAdPlaying = false;
    Bridge.notifyGameplayStart();
    toast(t('ui.toastAdOnlyPlatform'));
    renderAll();
  }
}

/* ================== МАГАЗИН ТЕЛЕФОНОВ ================== */

function buyPhone(id) {
  const p = PHONES.find((x) => x.id === id);
  if (!p || ownsPhone(id)) return;
  if (viewsInt() < p.price) {
    toast(t('ui.toastNotEnough')(fmt(p.price - viewsInt())));
    return;
  }
  state.views -= p.price;
  state.ownedPhones.push(id);
  state.activePhone = id;
  toast(t('ui.toastPhoneBought')(t('phones.' + id + '.name')));
  applyPhoneSkin();
  renderAll();
}

function selectPhone(id) {
  if (!ownsPhone(id) || state.activePhone === id) return;
  state.activePhone = id;
  toast(t('ui.toastPhoneSelected')(t('phones.' + activePhone().id + '.name')));
  applyPhoneSkin();
  renderAll();
}

/* ================== ЭВОЛЮЦИЯ ТРЕНДА ================== */

function checkTrend() {
  const idx = trendIndexFor(state.views);
  if (idx !== cache.curTrend) renderTrend(idx, true);
}

/* ================== ФОНОВАЯ СЦЕНА ================== */

function checkBackground() {
  const idx = bgIndexFor(state.views);
  if (idx !== cache.curBg) {
    cache.curBg = idx;
    const scene = BACKGROUNDS[idx];
    applyCustomBackground(scene.id);
    toast(t('ui.toastNewScene')(t('scenes.' + scene.id)), 'evo');
  }
}

/* ================== ТЕНЕВОЙ БАН ================== */

function activateShadowBan() {
  if (state.shadowBanActive) return;
  state.shadowBanActive = true;
  state.sbClicksDone = 0;
  state.sbAdPlaying = false;
  renderAll();
  toast(t('ui.toastShadowBanStart')(SHADOW_BAN_CLICKS));
}

function endShadowBan(msg) {
  state.shadowBanActive = false;
  state.sbClicksDone = 0;
  state.sbAdPlaying = false;
  cache.nextBanAt = Date.now() + randBetween(120000, 300000);
  renderAll();
  if (msg) toast(msg);
}

function onShadowBanClick() {
  if (state.sbAdPlaying || !state.shadowBanActive) return;
  state.sbClicksDone++;
  state.totalClicks++;
  const gain = Math.round(clickPower());
  state.views += gain;
  state.totalEarned += gain;
  if (state.sbClicksDone >= SHADOW_BAN_CLICKS) {
    endShadowBan(t('ui.toastShadowBanBroken'));
  } else {
    renderLight();
  }
}

function onAdBtnClick(e) {
  if (e && e.stopPropagation) e.stopPropagation();
  if (state.sbAdPlaying) return;
  state.sbAdPlaying = true;
  renderAll();

  Bridge.notifyGameplayStop();
  const shown = Bridge.showRewarded({
    onRewarded: () => {
      endShadowBan(t('ui.toastShadowBanAdWatched'));
    },
    onClose: () => {
      // Закрыли без досмотра до награды — бан остаётся, просто снимаем
      // индикатор "идёт показ рекламы".
      if (state.shadowBanActive) {
        state.sbAdPlaying = false;
        renderAll();
      }
      Bridge.notifyGameplayStart();
    },
    onError: () => {
      state.sbAdPlaying = false;
      Bridge.notifyGameplayStart();
      toast(t('ui.toastAdFailed'));
      renderAll();
    },
  });

  if (!shown) {
    state.sbAdPlaying = false;
    Bridge.notifyGameplayStart();
    toast(t('ui.toastAdOnlyPlatform'));
    renderAll();
  }
}

/* ================== КЛИКИ ================== */

function onVideoClick(e) {
  const gain = clickGain();
  state.views += gain;
  state.totalEarned += gain;
  state.totalClicks++;

  // иногда подменяем слоган для живости
  if (Math.random() < 0.03) el.trendSlogan.textContent = rand(t('trends.' + TRENDS[cache.curTrend].id + '.slogans'));

  if (Math.random() < VIRAL_CHANCE) {
    const bonus = Math.max(10, Math.round(gain * VIRAL_MULT));
    state.views += bonus;
    state.totalEarned += bonus;
    toast(rand(t('ui.viralLines'))(fmt(bonus)));
    spawnPop(e.clientX, e.clientY, '🔥');
    spawnPop(e.clientX - 40, e.clientY - 30, '💥');
  }

  spawnEmoji(e.clientX, e.clientY);
  checkTrend();
  checkBackground();
  renderLight();
}

/* ================== ПРАВЫЕ КНОПКИ ================== */

function handleSideAction(type, e) {
  if (type === 'like') {
    state.likes++;
    const gain = Math.round(clickPower());
    state.views += gain;
    state.totalEarned += gain;
    state.totalClicks++;
    const btn = e.currentTarget;
    btn.classList.remove('liked');
    void btn.offsetWidth;
    btn.classList.add('liked');
    const rect = btn.getBoundingClientRect();
    spawnPop(rect.left + rect.width / 2, rect.top + 6, '❤️');
  } else if (type === 'comment') {
    toast(rand(t('ui.sideComments')));
    spawnPop(e.clientX, e.clientY, '💬');
  } else if (type === 'share') {
    const gain = Math.round(clickPower());
    state.views += gain;
    state.totalEarned += gain;
    toast(t('ui.toastShare')(fmt(gain)));
    spawnPop(e.clientX, e.clientY, '➡️');
  } else if (type === 'sound') {
    const tag = e.currentTarget.querySelector('.sb-num');
    if (tag) tag.textContent = rand(t('ui.sideTags'));
    spawnPop(e.clientX, e.clientY, '🎵');
  }
  renderLight();
}

/* ================== ЕЖЕДНЕВНЫЙ БОНУС ================== */

function showDailyBonus() {
  if (!el.dailyBonus) return;
  cache.pendingDailyBonus = computeDailyBonus();
  renderDailyBonusUI();
  el.dailyBonus.classList.remove('hidden');
}

function hideDailyBonus() {
  if (el.dailyBonus) el.dailyBonus.classList.add('hidden');
}

function claimDailyBonus(doubled) {
  const amount = doubled ? cache.pendingDailyBonus * 2 : cache.pendingDailyBonus;
  state.views += amount;
  state.totalEarned += amount;
  state.lastDailyBonusClaim = Date.now();
  hideDailyBonus();
  toast(t('ui.dailyBonusClaimed')(fmt(amount)));
  renderAll();
  save();
}

function onDailyBonusClaim() {
  claimDailyBonus(false);
}

function onDailyBonusDouble() {
  Bridge.notifyGameplayStop();
  const shown = Bridge.showRewarded({
    onRewarded: () => {
      toast(t('ui.dailyBonusDoubled'));
      claimDailyBonus(true);
    },
    onClose: () => { Bridge.notifyGameplayStart(); },
    onError: () => {
      Bridge.notifyGameplayStart();
      toast(t('ui.toastAdFailed'));
    },
  });
  if (!shown) {
    Bridge.notifyGameplayStart();
    toast(t('ui.toastAdOnlyPlatform'));
  }
}

/* ================== ГЛАВНЫЙ ЦИКЛ ================== */

let lastFullRender = 0;

function tick() {
  if (gamePaused) return;

  const now = Date.now();

  if (!(state.shadowBanActive && state.sbAdPlaying)) {
    const perSec = passiveGainPerSec();
    if (perSec > 0) {
      state.views += perSec * 0.1;
      state.totalEarned += perSec * 0.1;
    }
  }

  checkTrend();
  checkBackground();

  if (!state.shadowBanActive && now >= cache.nextBanAt) {
    activateShadowBan();
  }

  renderLight();

  // Полную перерисовку не гоняем каждый тик — только изредка для статистики;
  // DOM панелей и так пересоздаётся по событиям (покупка/смена тренда/буст).
  if (now - lastFullRender > 1500) {
    renderAll();
    lastFullRender = now;
  }
}
