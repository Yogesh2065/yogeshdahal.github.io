const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});
nav.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
});
document.getElementById('year').textContent = new Date().getFullYear();

// English / Japanese switch
const lang = document.getElementById('lang');
const items = document.querySelectorAll('[data-ja]');
items.forEach(el => el.dataset.en = el.textContent);
let japanese = false;
lang.addEventListener('click', () => {
  japanese = !japanese;
  items.forEach(el => el.textContent = japanese ? el.dataset.ja : el.dataset.en);
  document.documentElement.lang = japanese ? 'ja' : 'en';
  lang.textContent = japanese ? 'English' : '日本語';
});
