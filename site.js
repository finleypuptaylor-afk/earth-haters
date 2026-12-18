'use strict';
const shell = document.getElementById('game-shell');
const mount = document.getElementById('game-mount');
const site = document.getElementById('site');
let gameFrame = null;
function play() {
  if (gameFrame) return;
  gameFrame = document.createElement('iframe');
  gameFrame.title = 'Earth Haters playable game';
  gameFrame.src = 'play/index.html';
  gameFrame.allow = 'autoplay; fullscreen; gamepad; clipboard-write';
  gameFrame.allowFullscreen = true;
  shell.hidden = false;
  site.inert = true;
  site.setAttribute('aria-hidden', 'true');
  document.body.classList.add('playing');
  mount.append(gameFrame);
  gameFrame.addEventListener('load', () => gameFrame.focus(), {once: true});
}
for (const button of document.querySelectorAll('[data-play]')) button.addEventListener('click', play);
document.getElementById('leave-game').addEventListener('click', async () => {
  if (!window.confirm('Return to the website? Your latest automatic save is kept; up to 30 seconds of recent progress may not be saved.')) return;
  if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
  gameFrame?.remove();
  gameFrame = null;
  shell.hidden = true;
  site.inert = false;
  site.removeAttribute('aria-hidden');
  document.body.classList.remove('playing');
  document.querySelector('[data-play]').focus();
});
document.getElementById('fullscreen').addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await shell.requestFullscreen();
    gameFrame?.focus();
  } catch {
    document.getElementById('fullscreen').textContent = 'Use browser fullscreen';
  }
});
document.addEventListener('fullscreenchange', () => {
  document.getElementById('fullscreen').textContent = document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen';
});
