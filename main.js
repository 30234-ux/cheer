// ===== main.js : Navbar + Footer ที่ใช้ร่วมกันทุกหน้า + ฟังก์ชัน Filter / Modal / Lightbox =====
const PAGES = [
  ['index.html','หน้าแรก'],['about.html','เกี่ยวกับฉัน'],['projects.html','ผลงาน'],
  ['activities.html','กิจกรรมและเกียรติบัตร'],['contact.html','ติดต่อ']
];
const cur = document.body.dataset.page;
const links = (cls) => PAGES.map(([h,t]) =>
  `<a href="${h}" class="${cls} ${h===cur?'text-red-700 font-semibold border-red-700':'text-gray-600 border-transparent hover:text-red-700'}">${t}</a>`).join('');

document.getElementById('navbar').innerHTML = `
<header class="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200">
  <div class="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
    <a href="index.html" class="font-head text-lg font-semibold text-gray-900 flex items-center gap-2">
      <span class="w-3 h-3 bg-red-700 inline-block"></span>กัญจน์ชญาน์ คงทอง</a>
    <nav class="hidden md:flex gap-7 text-sm">${links('py-5 border-b-2')}</nav>
    <button id="menuBtn" class="md:hidden p-2 text-gray-700" aria-label="เปิดเมนู">
      <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
  </div>
  <nav id="mobileMenu" class="hidden md:hidden flex-col px-5 pb-3 text-sm bg-white border-t border-gray-100">${links('py-3 border-l-4 pl-3')}</nav>
</header>`;
document.getElementById('footer').innerHTML = `
<footer class="bg-gray-900 text-gray-300 mt-20">
  <div class="max-w-6xl mx-auto px-5 py-10 grid gap-6 md:grid-cols-3 text-sm">
    <div><p class="font-head text-white text-lg">กัญจน์ชญาน์ คงทอง</p>
      <p class="mt-2">นักเรียนโรงเรียนเตรียมอุดมศึกษาพัฒนาการรัชดา<br>Portfolio สำหรับ TCAS รอบ Portfolio</p></div>
    <div class="flex flex-col gap-1">${PAGES.map(([h,t])=>`<a href="${h}" class="hover:text-red-400">${t}</a>`).join('')}</div>
    <div><p>อีเมล: kanchaya@example.com</p><p>โทร: 08x-xxx-xxxx</p></div>
  </div>
  <p class="border-t border-gray-800 text-center text-xs py-4 text-gray-500">© 2026 กัญจน์ชญาน์ คงทอง. สงวนลิขสิทธิ์</p>
</footer>`;
document.getElementById('menuBtn').onclick = () => {
  const m = document.getElementById('mobileMenu'); m.classList.toggle('hidden'); m.classList.toggle('flex');
};

// รูปที่โหลดไม่ได้ จะแสดงกรอบสีเทาแทน (ไม่ให้รูปแตก)
const FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#d1d5db"/><text x="50%" y="50%" fill="#6b7280" font-size="28" text-anchor="middle" font-family="sans-serif">รูปภาพ</text></svg>');
document.querySelectorAll('img').forEach(i => i.addEventListener('error', () => { if (i.src !== FALLBACK) i.src = FALLBACK; }));

// ----- Filter (projects.html) -----
document.querySelectorAll('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
  const f = btn.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(b => { const on = b === btn;
    b.classList.toggle('bg-red-700', on); b.classList.toggle('text-white', on);
    b.classList.toggle('bg-white', !on); b.classList.toggle('text-gray-700', !on); });
  document.querySelectorAll('[data-cat]').forEach(c => c.classList.toggle('hidden', f !== 'all' && c.dataset.cat !== f));
}));

// ----- Modal ผลงาน -----
const modal = document.getElementById('modal');
if (modal) {
  document.querySelectorAll('[data-open-modal]').forEach(b => b.addEventListener('click', () => {
    const card = b.closest('[data-cat]');
    document.getElementById('mImg').src = card.querySelector('img').src;
    document.getElementById('mTitle').textContent = card.dataset.title;
    document.getElementById('mTags').textContent = card.dataset.tags;
    document.getElementById('mDesc').textContent = card.dataset.desc;
    modal.classList.remove('hidden'); modal.classList.add('flex');
  }));
  const closeM = () => { modal.classList.add('hidden'); modal.classList.remove('flex'); };
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closeM(); });
  document.addEventListener('keydown', e => e.key === 'Escape' && closeM());
}

// ----- Lightbox (activities.html) -----
const lb = document.getElementById('lightbox');
if (lb) {
  document.querySelectorAll('[data-lightbox] img').forEach(img => img.addEventListener('click', () => {
    document.getElementById('lbImg').src = img.src; document.getElementById('lbCap').textContent = img.alt;
    lb.classList.remove('hidden'); lb.classList.add('flex');
  }));
  const closeL = () => { lb.classList.add('hidden'); lb.classList.remove('flex'); };
  lb.addEventListener('click', closeL);
  document.addEventListener('keydown', e => e.key === 'Escape' && closeL());
}

// ----- ฟอร์มติดต่อ (สาธิต: ยังไม่ได้ส่งไปเซิร์ฟเวอร์) -----
const form = document.getElementById('contactForm');
if (form) form.addEventListener('submit', e => {
  e.preventDefault(); form.reset();
  document.getElementById('formOk').classList.remove('hidden');
});
