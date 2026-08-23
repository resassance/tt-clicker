'use strict';

/* ================== БОКОВЫЕ ПАНЕЛИ (ДРОВЕРЫ НА УЗКИХ ЭКРАНАХ) ==================
   На широких экранах рейлы всегда пристыкованы к краям и .open ни на что не
   влияет (там нет transform в CSS). На узких — переключают выезд панели. */

function closeRails() {
  el.railLeft.classList.remove('open');
  el.railRight.classList.remove('open');
  el.railTabLeft.classList.remove('rail-tab-hide');
  el.railTabRight.classList.remove('rail-tab-hide');
  el.railOverlay.classList.remove('show');
}

function toggleRail(side) {
  const rail = side === 'left' ? el.railLeft : el.railRight;
  const tab = side === 'left' ? el.railTabLeft : el.railTabRight;
  const isOpen = rail.classList.contains('open');
  closeRails();
  if (!isOpen) {
    rail.classList.add('open');
    tab.classList.add('rail-tab-hide');
    el.railOverlay.classList.add('show');
  }
}

/* ================== ВКЛАДКИ ================== */

function switchTab(tab) {
  el.panelStats.classList.toggle('hidden', tab !== 'stats');
  el.panelPhones.classList.toggle('hidden', tab !== 'phones');
  $('tabStats').classList.toggle('active', tab === 'stats');
  $('tabPhones').classList.toggle('active', tab === 'phones');
  if (tab === 'stats') { renderStats(); renderTrendTrack(); }
  if (tab === 'phones') { renderPhoneShop(); }
}

/* ================== ПАУЗА ПО ТРЕБОВАНИЮ ПЛАТФОРМЫ ==================
   Яндекс.Игры может показать системный оверлей (например, полноэкранную
   рекламу) поверх игры и сообщает об этом через game_api_pause/resume —
   на это время останавливаем игровой тик и сохраняемся. */

let gamePaused = false;

function onPlatformPause() {
  gamePaused = true;
  save(true);
}

function onPlatformResume() {
  gamePaused = false;
}

/* ================== ИНИЦИАЛИЗАЦИЯ ================== */

async function init() {
  // Язык: если человек ещё не выбирал язык вручную — пробуем подхватить
  // язык окружения Яндекс.Игр после инициализации SDK.
  let hasStoredLang = false;
  try { hasStoredLang = !!localStorage.getItem(LANG_KEY); } catch (e) {}

  await Bridge.init({
    onPause: onPlatformPause,
    onResume: onPlatformResume,
  });

  if (!hasStoredLang) {
    const envLang = Bridge.getEnvLanguage();
    if (envLang === 'en') LANG = 'en';
  }
  applyStaticI18n();

  const loadInfo = await load();
  const offlineGain = applyOfflineIncome();
  cache.curTrend = trendIndexFor(state.views);
  renderTrend(cache.curTrend, false);
  applyPhoneSkin();
  cache.curBg = bgIndexFor(state.views);
  applyCustomBackground(BACKGROUNDS[cache.curBg].id);

  el.video.addEventListener('click', onVideoClick);
  el.shadowBan.addEventListener('click', onShadowBanClick);
  el.sbAdBtn.addEventListener('click', onAdBtnClick);

  document.querySelectorAll('.side-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => handleSideAction(btn.dataset.type, e));
  });

  $('tabStats').addEventListener('click', () => switchTab('stats'));
  $('tabPhones').addEventListener('click', () => switchTab('phones'));

  el.railTabLeft.addEventListener('click', () => toggleRail('left'));
  el.railTabRight.addEventListener('click', () => toggleRail('right'));
  el.railOverlay.addEventListener('click', closeRails);
  window.addEventListener('resize', closeRails);

  if (el.langBtn) el.langBtn.addEventListener('click', toggleLang);
  if (el.quickBoostBtn) el.quickBoostBtn.addEventListener('click', () => buyBoost(BOOST_CONFIGS[0].id));
  if (el.dailyBonusClaimBtn) el.dailyBonusClaimBtn.addEventListener('click', onDailyBonusClaim);
  if (el.dailyBonusDoubleBtn) el.dailyBonusDoubleBtn.addEventListener('click', onDailyBonusDouble);

  switchTab('stats');
  renderAll();

  setInterval(tick, 100);
  setInterval(() => save(), SAVE_INTERVAL);
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(true); });
  window.addEventListener('beforeunload', () => save(true));

  if (loadInfo.usedCloud && loadInfo.hasLocal) {
    setTimeout(() => toast(t('ui.toastCloudLoaded')), 1000);
  }
  if (offlineGain > 0) {
    setTimeout(() => toast(t('ui.toastOfflineGain')(fmt(offlineGain))), 700);
  }

  if (dailyBonusDue()) {
    setTimeout(() => showDailyBonus(), 900);
  } else {
    setTimeout(() => toast(t('ui.toastWelcome')), 300);
  }

  // Сообщаем платформе, что игра отрисована и интерактивна — самый конец
  // загрузки, уже после первого renderAll(), как требует Bridge.
  Bridge.notifyGameReady();
}

init();
