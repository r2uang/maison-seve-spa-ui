/* ═══════════════════════════════════════════════
   Maison Sèvè – main.js
   Load partials → init components
═══════════════════════════════════════════════ */

// ── Partial loader ──────────────────────────────
async function loadPartial(selector, url) {
  const el = document.querySelector(selector);
  if (!el) return;
  try {
    const res = await fetch(url);
    if (!res.ok) return;
    el.innerHTML = await res.text();
  } catch (_) { /* local file:// fallback – partials already inlined */ }
}

// ── Active nav link ─────────────────────────────
function setActiveNav() {
  const page = document.body.dataset.page || '';
  document.querySelectorAll('.main-nav [data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });
}

// ── Mobile menu ─────────────────────────────────
function initMenu() {
  const btn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(opened));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }));
}

// ── Hero carousel ───────────────────────────────
function initHero() {
  const slides = [...document.querySelectorAll('.hero-slide')];
  if (!slides.length) return;
  let cur = 0;
  function show(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle('active', idx === cur));
    const note = document.querySelector('.hero-note span');
    if (note) note.textContent = `0${cur + 1}`;
  }
  document.querySelector('.hero-next')?.addEventListener('click', () => show(cur + 1));
  document.querySelector('.hero-prev')?.addEventListener('click', () => show(cur - 1));
  let timer = setInterval(() => show(cur + 1), 6500);
  const hero = document.querySelector('.hero');
  hero?.addEventListener('mouseenter', () => clearInterval(timer));
  hero?.addEventListener('mouseleave', () => { clearInterval(timer); timer = setInterval(() => show(cur + 1), 6500); });
}

// ── Treatment tabs (homepage) ───────────────────
const treatmentContent = {
  acne:    { eyebrow:'SKIN CONCERN / 01', title:'Da mụn & lỗ chân lông',    text:'Thăm khám tình trạng da, xác định nguyên nhân và xây dựng liệu trình chăm sóc phù hợp với từng mức độ mụn.', image:'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85' },
  pigment: { eyebrow:'SKIN CONCERN / 02', title:'Nám & các vấn đề sắc tố', text:'Đánh giá tình trạng sắc tố và tư vấn hướng chăm sóc phù hợp, hướng đến làn da đều màu và khỏe mạnh.', image:'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85' },
  scar:    { eyebrow:'SKIN CONCERN / 03', title:'Sẹo & bề mặt da',          text:'Tìm hiểu giải pháp hỗ trợ cải thiện kết cấu da, bề mặt da và dấu vết sau mụn theo tình trạng thực tế.', image:'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=85' },
  aging:   { eyebrow:'SKIN CONCERN / 04', title:'Trẻ hóa & nâng cơ',        text:'Các giải pháp chăm sóc dấu hiệu lão hóa, hỗ trợ làn da tươi tắn và săn chắc hơn.', image:'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85' },
  filler:  { eyebrow:'SKIN CONCERN / 05', title:'Meso / Filler / Botox',     text:'Tư vấn thông tin và chỉ định phù hợp sau khi được chuyên gia thăm khám trực tiếp.', image:'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85' }
};
function initTreatmentTabs() {
  const tabs = document.querySelectorAll('.treatment-tab');
  if (!tabs.length) return;
  function activateTab(tab) {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const d = treatmentContent[tab.dataset.treatment];
    if (!d) return;
    document.querySelector('#treatmentEyebrow').textContent = d.eyebrow;
    document.querySelector('#treatmentTitle').textContent   = d.title;
    document.querySelector('#treatmentText').textContent    = d.text;
    document.querySelector('#treatmentImage').style.backgroundImage = `url("${d.image}")`;
  }
  tabs.forEach(t => t.addEventListener('click', () => activateTab(t)));
  // init first
  const first = document.querySelector('#treatmentImage');
  if (first) first.style.backgroundImage = `url("${treatmentContent.acne.image}")`;
}

// ── Dịch vụ sticky nav (dich-vu.html, dieu-tri-da.html) ───
function initDvNav() {
  const btns = document.querySelectorAll('.dv-nav-btn');
  if (!btns.length) return;
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Highlight on scroll
  const sections = [...document.querySelectorAll('.dv-section[id]')];
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        btns.forEach(b => b.classList.toggle('active', b.dataset.target === e.target.id));
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach(s => obs.observe(s));
}

// ── Booking / contact forms ─────────────────────
function initForms() {
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const phone = String(new FormData(form).get('phone') || '').replace(/\s/g, '');
      const msg = form.querySelector('.form-message');
      if (!/^[0-9+()-]{9,15}$/.test(phone)) {
        if (msg) msg.textContent = 'Vui lòng kiểm tra lại số điện thoại.';
        return;
      }
      if (msg) msg.textContent = 'Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm nhất có thể.';
      form.reset();
    });
  });
}

// ── Back to top ─────────────────────────────────
function initBackTop() {
  const btn = document.querySelector('.back-top');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 500));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ── Init ────────────────────────────────────────
document.addEventListener('DOMContentLoaded', async () => {
  await Promise.all([
    loadPartial('#header-slot', 'partials/header.html'),
    loadPartial('#footer-slot', 'partials/footer.html'),
  ]);
  setActiveNav();
  initMenu();
  initHero();
  initTreatmentTabs();
  initDvNav();
  initForms();
  initBackTop();
});
