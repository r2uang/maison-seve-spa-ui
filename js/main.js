const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

// Hero carousel
const slides = [...document.querySelectorAll('.hero-slide')];
let activeSlide = 0;
function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === activeSlide));
  const note = document.querySelector('.hero-note');
  if (note) note.querySelector('span').textContent = `0${activeSlide + 1}`;
}
document.querySelector('.hero-next')?.addEventListener('click', () => showSlide(activeSlide + 1));
document.querySelector('.hero-prev')?.addEventListener('click', () => showSlide(activeSlide - 1));
let carouselTimer = setInterval(() => showSlide(activeSlide + 1), 6500);
document.querySelector('.hero')?.addEventListener('mouseenter', () => clearInterval(carouselTimer));
document.querySelector('.hero')?.addEventListener('mouseleave', () => {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(() => showSlide(activeSlide + 1), 6500);
});

// Treatment selector: content can be replaced with approved clinic copy later.
const treatmentContent = {
  acne: { eyebrow:'SKIN CONCERN / 01', title:'Da mụn & lỗ chân lông', text:'Thăm khám tình trạng da, xác định nguyên nhân và xây dựng liệu trình chăm sóc phù hợp với từng mức độ mụn.', image:'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85' },
  pigment: { eyebrow:'SKIN CONCERN / 02', title:'Nám & các vấn đề sắc tố', text:'Đánh giá tình trạng sắc tố và tư vấn hướng chăm sóc phù hợp, hướng đến làn da đều màu và khỏe mạnh.', image:'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85' },
  scar: { eyebrow:'SKIN CONCERN / 03', title:'Sẹo & bề mặt da', text:'Tìm hiểu giải pháp hỗ trợ cải thiện kết cấu da, bề mặt da và dấu vết sau mụn theo tình trạng thực tế.', image:'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=85' },
  aging: { eyebrow:'SKIN CONCERN / 04', title:'Trẻ hóa & nâng cơ', text:'Các giải pháp chăm sóc dấu hiệu lão hóa, hỗ trợ làn da tươi tắn và săn chắc hơn.', image:'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85' },
  filler: { eyebrow:'SKIN CONCERN / 05', title:'Meso / Filler / Botox', text:'Tư vấn thông tin và chỉ định phù hợp sau khi được chuyên gia thăm khám trực tiếp.', image:'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85' }
};
document.querySelectorAll('.treatment-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.treatment-tab').forEach(item => item.classList.remove('active'));
    tab.classList.add('active');
    const data = treatmentContent[tab.dataset.treatment];
    document.querySelector('#treatmentEyebrow').textContent = data.eyebrow;
    document.querySelector('#treatmentTitle').textContent = data.title;
    document.querySelector('#treatmentText').textContent = data.text;
    document.querySelector('#treatmentImage').style.backgroundImage = `url("${data.image}")`;
  });
});

// Demo form behavior. Connect to CRM/API before production.
document.querySelector('#bookingForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const phone = String(data.get('phone') || '').replace(/\s/g, '');
  const message = form.querySelector('.form-message');
  if (!/^[0-9+()-]{9,15}$/.test(phone)) {
    message.textContent = 'Vui lòng kiểm tra lại số điện thoại.';
    return;
  }
  message.textContent = 'Cảm ơn bạn! Đây là bản demo giao diện, biểu mẫu chưa kết nối hệ thống nhận dữ liệu.';
  form.reset();
});

const backTop = document.querySelector('.back-top');
window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 500));
backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
