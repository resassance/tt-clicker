'use strict';

/* ================== ВИЗУАЛЬНЫЕ ЭФФЕКТЫ ================== */

function toast(msg, cls) {
  const t = document.createElement('div');
  t.className = 'toast' + (cls ? ' ' + cls : '');
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.remove(), 400);
  }, 2600);
}

/** Эмодзи-частица из пула текущего тренда, летит вверх от точки клика */
function spawnEmoji(x, y) {
  const em = rand(TRENDS[cache.curTrend].pool);
  const bit = document.createElement('div');
  bit.className = 'emoji-bit';
  bit.textContent = em;
  const rect = el.video.getBoundingClientRect();
  bit.style.left = (x - rect.left) + 'px';
  bit.style.top = (y - rect.top) + 'px';
  bit.style.setProperty('--dx', (Math.random() * 180 - 90) + 'px');
  el.particles.appendChild(bit);
  setTimeout(() => bit.remove(), 900);
}

/** Крупный эмодзи-всплеск (лайки, вирусные ролики) */
function spawnPop(x, y, emoji) {
  const bit = document.createElement('div');
  bit.className = 'emoji-pop';
  bit.textContent = emoji;
  const rect = el.video.getBoundingClientRect();
  bit.style.left = (x - rect.left - 20) + 'px';
  bit.style.top = (y - rect.top - 20) + 'px';
  el.particles.appendChild(bit);
  setTimeout(() => bit.remove(), 700);
}