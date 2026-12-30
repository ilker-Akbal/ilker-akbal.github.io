'use strict';

const nav = document.getElementById('nav');
const menu = document.querySelector('.menu-toggle');
function showMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', event => {
  const open = !nav.classList.contains('open');
  showMenu(open);
  if (open && event.detail === 0) nav.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});
document.documentElement.classList.add('enhanced');

// Links still open the MP4 in browsers without dialog support.
const modal = document.querySelector('dialog');
const player = modal.querySelector('video');
const fault = modal.querySelector('.fault');
const title = document.getElementById('trailer-name');
if (typeof modal.showModal === 'function') {
  for (const link of document.querySelectorAll('[data-trailer]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = link.dataset.trailer;
      player.setAttribute('aria-label', link.getAttribute('aria-label'));
      fault.hidden = true;
      fault.querySelector('a').href = link.href;
      modal.showModal();
      for (const [lang, label] of [['tr', 'Türkçe'], ['en', 'English']]) {
        const track = document.createElement('track');
        track.kind = 'captions';
        track.srclang = lang;
        track.label = label;
        track.default = lang === 'en' && document.documentElement.lang === 'en';
        track.src = link.href.replace(/\.mp4$/, '-' + lang + '.vtt');
        player.appendChild(track);
      }
      player.src = link.href;
      player.play().catch(() => {
        // Playback can also start using the native controls.
        if (modal.open && player.error) fault.hidden = false;
      });
    });
  }
  player.addEventListener('error', () => {
    if (modal.open && player.hasAttribute('src')) fault.hidden = false;
  });
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  modal.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.replaceChildren();
    player.load();
  });
}
