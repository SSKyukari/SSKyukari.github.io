// ==========================================================
// こもれび珈琲 - main.js
// ==========================================================

// ---------- ハンバーガーメニュー（スマホ用） ----------
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');

function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  nav.classList.toggle('is-open', open);
}

menuBtn.addEventListener('click', () => {
  const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
  setMenu(!isOpen);
});

// メニュー内のリンクを押したら閉じる
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// Escキーで閉じる
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});

// ---------- スクロールでふわっと表示 ----------
const fadeTargets = document.querySelectorAll('.section .container > *, .concept__inner > *');
fadeTargets.forEach((el) => el.classList.add('js-fade'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target); // 一度表示したら監視をやめる
    }
  });
}, { threshold: 0.15 });

fadeTargets.forEach((el) => observer.observe(el));
