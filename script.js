// ---------- Language switcher ----------
function getPath(obj, path) {
  return path.split('.').reduce((o, k) => (o && o[k] !== undefined) ? o[k] : null, obj);
}

function applyLang(lang) {
  if (typeof translations === 'undefined' || !translations[lang]) return;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = getPath(translations[lang], el.getAttribute('data-i18n'));
    if (val !== null) el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const val = getPath(translations[lang], el.getAttribute('data-i18n-html'));
    if (val !== null) el.innerHTML = val;
  });
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.classList.toggle('on', btn.dataset.lang === lang);
  });
  localStorage.setItem('makkon_lang', lang);
  if (typeof renderMenu === 'function') renderMenu(lang);
}

document.querySelectorAll('.lang-switch button[data-lang]').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

const savedLang = localStorage.getItem('makkon_lang') || 'uz';
applyLang(savedLang);

// Sticky nav background on scroll
const nav = document.querySelector('.site-nav');
if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Scroll-reveal
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

// Mobile nav toggle
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
if (burger && navLinks) {
  burger.addEventListener('click', () => {
    const open = navLinks.style.display === 'flex';
    navLinks.style.display = open ? 'none' : 'flex';
    navLinks.style.cssText += open ? '' : 'position:absolute; top:100%; left:0; right:0; background:#071f14; flex-direction:column; padding:20px 28px; gap:18px;';
  });
}

// Menu page: category tab filter
const tabs = document.querySelectorAll('.menu-tab');
const cats = document.querySelectorAll('.menu-category');
if (tabs.length && cats.length) {
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('on'));
      tab.classList.add('on');
      const target = tab.dataset.target;
      cats.forEach(cat => {
        cat.style.display = (target === 'all' || cat.dataset.cat === target) ? '' : 'none';
      });
    });
  });
}

// Contact form — sends to /api/booking (Telegram), with real success/error states
const form = document.querySelector('.form-box form');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const lang = localStorage.getItem('makkon_lang') || 'uz';
    const t = (typeof translations !== 'undefined' && translations[lang]) ? translations[lang].contact : null;
    const original = btn.textContent;
    const name = form.querySelector('#name').value;
    const phone = form.querySelector('#phone').value;
    const message = form.querySelector('#msg').value;

    btn.disabled = true;
    btn.textContent = '...';

    try {
      const resp = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, message })
      });
      const data = await resp.json();
      if (!resp.ok || !data.success) throw new Error(data.error || 'Failed');
      btn.textContent = t ? t.sentMsg : 'Sent — thank you!';
      form.reset();
    } catch (err) {
      btn.textContent = t ? (t.errorMsg || 'Error — try calling us') : 'Error — try calling us';
      console.error('Booking form error:', err);
    } finally {
      btn.disabled = false;
      setTimeout(() => { btn.textContent = original; }, 3000);
    }
  });
}
