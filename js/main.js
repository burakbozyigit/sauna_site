/* ============================================
   Ruddy Baar — Main JavaScript
   Simple, readable, no frameworks
   ============================================ */

let currentLang = 'en';
let currentPage = 'home';

/* --- Language --- */
function setLanguage(lang) {
  currentLang = lang;
  document.body.classList.remove('lang-en', 'lang-et', 'lang-ru');
  document.body.classList.add('lang-' + lang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  localStorage.setItem('rb-lang', lang);
}

/* --- Navigation --- */
function showPage(pageId) {
  currentPage = pageId;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });
  document.querySelectorAll('.footer-nav a').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });
  document.getElementById('nav-links').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  window.location.hash = pageId === 'home' ? '' : pageId;
}

/* --- Mobile Nav --- */
function toggleMobileNav() {
  document.getElementById('nav-links').classList.toggle('open');
}

/* --- Menu Filter --- */
function filterMenu(category) {
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === category);
  });
  document.querySelectorAll('.menu-item').forEach(item => {
    item.style.display = (category === 'all' || item.dataset.cat === category) ? 'flex' : 'none';
  });
}

/* --- Contact Form --- */
async function handleContactForm(event) {
  event.preventDefault();
  const form = event.target;
  const btn = form.querySelector('.btn-primary');
  btn.textContent = currentLang === 'en' ? 'Sending...' : currentLang === 'et' ? 'Saatmine...' : 'Отправка...';
  btn.disabled = true;
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    });
    if (response.ok) {
      btn.textContent = currentLang === 'en' ? '✓ Sent!' : currentLang === 'et' ? '✓ Saadetud!' : '✓ Отправлено!';
      btn.style.background = '#5a8a3a';
      form.reset();
      setTimeout(() => {
        btn.textContent = currentLang === 'en' ? 'Send Message' : currentLang === 'et' ? 'Saada sõnum' : 'Отправить';
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    } else { throw new Error(); }
  } catch {
    btn.textContent = currentLang === 'en' ? 'Error — try again' : currentLang === 'et' ? 'Viga — proovi uuesti' : 'Ошибка — попробуйте снова';
    btn.style.background = '#8a3a3a';
    btn.disabled = false;
  }
}

/* --- Highlight Today --- */
function highlightToday() {
  const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const today = days[new Date().getDay()];
  const row = document.querySelector('.hours-table tr[data-day="' + today + '"]');
  if (row) row.classList.add('today');
}

/* --- Hash Routing --- */
function routeFromHash() {
  const hash = window.location.hash.replace('#', '');
  const valid = ['home', 'menu', 'gallery', 'contact'];
  showPage(valid.includes(hash) ? hash : 'home');
}

/* --- Init --- */
document.addEventListener('DOMContentLoaded', function () {
  const savedLang = localStorage.getItem('rb-lang') || 'en';
  setLanguage(['en', 'et', 'ru'].includes(savedLang) ? savedLang : 'en');
  routeFromHash();
  window.addEventListener('hashchange', routeFromHash);
  highlightToday();
  const form = document.getElementById('contact-form');
  if (form) form.addEventListener('submit', handleContactForm);
  document.getElementById('year').textContent = new Date().getFullYear();
});
