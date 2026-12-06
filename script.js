/* ===== Settings you may want to edit ===== */
const WEDDING_DATE = '2026-12-11T15:00:00+06:00';   // বিয়ের তারিখ ও সময় (বাংলাদেশ সময়)
const SHARE_TEXT   = 'ইসতিয়াক ও মাইশার শুভ বিবাহের সাদর নিমন্ত্রণ — আপনার উপস্থিতি ও দোয়া কামনা করছি।';
/* ========================================= */

const $ = s => document.querySelector(s);
const bn = n => String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const uri = svg => 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';

/* ---------- scenery tiles (inline SVG) ---------- */
const FAR = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 160' preserveAspectRatio='none'>
<path d='M0 160V120Q90 84 190 112T380 104T580 98T800 120V160Z' fill='#8cc7a4'/>
<g fill='#6bb08c'>
 <rect x='60' y='128' width='44' height='32'/><path d='M54 128L82 108L110 128Z'/>
 <rect x='120' y='136' width='34' height='24'/><path d='M115 136L137 120L159 136Z'/>
 <rect x='620' y='128' width='50' height='32'/><path d='M614 128L645 106L676 128Z'/>
 <rect x='690' y='134' width='36' height='26'/><path d='M685 134L708 118L731 134Z'/>
</g>
<g fill='#3f8c69'>
 <rect x='310' y='112' width='180' height='48'/>
 <path d='M356 112A44 44 0 0 1 444 112Z'/>
 <path d='M326 112A20 20 0 0 1 366 112Z'/><path d='M434 112A20 20 0 0 1 474 112Z'/>
 <rect x='399' y='50' width='2.4' height='20'/><circle cx='400' cy='47' r='4.6'/>
 <rect x='298' y='62' width='13' height='98'/><path d='M295 62L304.5 40L314 62Z'/><rect x='294' y='82' width='21' height='4'/>
 <rect x='489' y='62' width='13' height='98'/><path d='M486 62L495.5 40L505 62Z'/><rect x='485' y='82' width='21' height='4'/>
</g>
<g fill='#d9efe0' opacity='.55'>
 <path d='M386 140v-14a14 14 0 0 1 28 0v14z'/><path d='M338 140v-9a9 9 0 0 1 18 0v9z'/><path d='M444 140v-9a9 9 0 0 1 18 0v9z'/>
</g></svg>`;

const MID = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 500 140' preserveAspectRatio='none'>
<g fill='#2e7d52'>
 <polygon points='60,18 88,62 32,62'/><polygon points='60,40 96,94 24,94'/><polygon points='60,62 104,126 16,126'/>
 <polygon points='290,44 310,76 270,76'/><polygon points='290,58 318,102 262,102'/><polygon points='290,74 324,128 256,128'/>
</g>
<g fill='#6b4a2a'><rect x='56' y='124' width='8' height='16'/><rect x='286' y='126' width='8' height='14'/><rect x='166' y='98' width='9' height='42'/><rect x='446' y='100' width='9' height='40'/>
<path d='M372 140 Q380 100 366 62 L374 62 Q392 100 384 140Z'/></g>
<g><circle cx='170' cy='80' r='34' fill='#3f9a62'/><circle cx='150' cy='96' r='22' fill='#378a56'/><circle cx='194' cy='94' r='24' fill='#46a56b'/>
<circle cx='450' cy='82' r='30' fill='#3f9a62'/><circle cx='432' cy='98' r='20' fill='#378a56'/><circle cx='470' cy='96' r='20' fill='#46a56b'/></g>
<g stroke='#2f8a4e' stroke-width='6' stroke-linecap='round' fill='none'>
 <path d='M370 62 Q348 48 330 60'/><path d='M370 62 Q356 38 340 36'/><path d='M370 62 Q382 36 404 36'/><path d='M370 62 Q396 48 414 62'/><path d='M370 62 Q372 40 372 30'/></g>
<g fill='#2c7448'><ellipse cx='110' cy='138' rx='26' ry='10'/><ellipse cx='230' cy='139' rx='30' ry='9'/><ellipse cx='410' cy='139' rx='26' ry='9'/></g>
</svg>`;

$('#far').style.backgroundImage = uri(FAR);
$('#mid').style.backgroundImage = uri(MID);
$('#far').style.backgroundSize = 'auto 100%';

/* ---------- bunting (jhhuli) ---------- */
(function bunting() {
  const colors = ['#c9a24a', '#0f7a5a', '#b3202a', '#f4b400', '#fbf5e4'];
  let out = '', k = 0;
  const segs = [[0, 4, 115, 46, 230, 4], [230, 4, 345, 46, 460, 4]];
  segs.forEach(([x0, y0, cx, cy, x1, y1]) => {
    out += `<path d='M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}' fill='none' stroke='#8a5e12' stroke-width='1.6'/>`;
    for (let i = 1; i < 11; i++) {
      const t = i / 11, u = 1 - t;
      const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
      const y = u * u * y0 + 2 * u * t * cy + t * t * y1;
      const dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx), dy = 2 * u * (cy - y0) + 2 * t * (y1 - cy);
      const a = Math.atan2(dy, dx) * 180 / Math.PI;
      out += `<polygon points='-8,0 8,0 0,21' fill='${colors[k++ % 5]}' stroke='rgba(0,0,0,.18)' transform='translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})'/>`;
    }
  });
  $('#bunting').innerHTML = out;
})();

/* ---------- lantern svg ---------- */
const LANTERN = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 92'>
<line x1='20' y1='0' x2='20' y2='14' stroke='#c9a24a' stroke-width='2'/>
<path d='M13 14h14l3 7H10z' fill='#c9a24a'/>
<path d='M11 21h18l5 9v24l-5 9H11l-5-9V30z' fill='#f2a93b'/>
<path d='M13 24h14l3 7v22l-3 7H13l-3-7V31z' fill='#ffe9a0'/>
<circle cx='20' cy='42' r='9' fill='#fff7c8'/>
<path d='M20 21v42M6 42h28' stroke='#a8782b' stroke-width='1.4' opacity='.7'/>
<path d='M11 63h18l-4 9H15z' fill='#c9a24a'/><circle cx='20' cy='78' r='3.4' fill='#c9a24a'/><path d='M20 81v9' stroke='#c9a24a' stroke-width='2'/>
</svg>`;
document.querySelectorAll('.lantern,.hang-lantern').forEach(el => el.style.backgroundImage = uri(LANTERN));
document.querySelectorAll('.lantern,.hang-lantern').forEach(el => { el.style.backgroundSize = 'contain'; el.style.backgroundRepeat = 'no-repeat'; el.style.backgroundPosition = 'center top'; });

/* ---------- stars & petals ---------- */
(function stars() {
  let h = '';
  for (let i = 0; i < 70; i++) {
    const s = (Math.random() * 2 + 1).toFixed(1);
    h += `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;width:${s}px;height:${s}px;animation-delay:${(Math.random() * 3).toFixed(2)}s;animation-duration:${(1.8 + Math.random() * 2.4).toFixed(2)}s"></i>`;
  }
  $('#stars').innerHTML = h;
})();
(function petals() {
  const host = $('#holud .chalk');
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('i');
    p.className = 'petal';
    p.style.left = (Math.random() * 100) + '%';
    p.style.animationDuration = (5 + Math.random() * 5) + 's';
    p.style.animationDelay = (-Math.random() * 8) + 's';
    p.style.background = ['#ffb300', '#ff8f00', '#ffd54a'][i % 3];
    p.style.transform = `scale(${0.7 + Math.random() * .7})`;
    host.appendChild(p);
  }
})();

/* ---------- sky colours through the day → night ---------- */
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;
const STOPS = [
  [0.00, '#8fd3f4', '#f9f1d8'],
  [0.30, '#79c6ee', '#fbe9bf'],
  [0.55, '#f2a46c', '#fbd89a'],
  [0.75, '#4a4f9c', '#f2a07a'],
  [0.90, '#141f58', '#3b3f86'],
  [1.00, '#08102e', '#1a2b68']
].map(s => [s[0], hex(s[1]), hex(s[2])]);
function skyAt(p) {
  for (let i = 0; i < STOPS.length - 1; i++) {
    const a = STOPS[i], b = STOPS[i + 1];
    if (p <= b[0]) { const t = (p - a[0]) / (b[0] - a[0]); return [rgb(mix(a[1], b[1], t)), rgb(mix(a[2], b[2], t))]; }
  }
  const l = STOPS[STOPS.length - 1]; return [rgb(l[1]), rgb(l[2])];
}

/* ---------- main scroll loop ---------- */
const sky = $('#sky'), sun = $('#sun'), moon = $('#moon'), stars = $('#stars'), tint = $('#tint');
const far = $('#far'), mid = $('#mid'), road = $('#road'), beam = $('#beam');
const wheels = document.querySelectorAll('.wheel'), lanterns = document.querySelectorAll('.lantern');
const clouds = document.querySelectorAll('.cloud'), root = document.documentElement, back = $('#back');
let target = 0, cur = 0, maxScroll = 1;
const measure = () => { maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight); };
addEventListener('resize', measure); addEventListener('load', measure);
addEventListener('scroll', () => { target = scrollY; }, { passive: true });

function render(y) {
  const p = clamp(y / maxScroll);
  far.style.backgroundPosition = (-y * 0.16) + 'px bottom';
  mid.style.backgroundPosition = (-y * 0.5) + 'px bottom';
  road.style.setProperty('--rx', (-y) + 'px');
  wheels.forEach(w => w.style.transform = `rotate(${y * 4.6}deg)`);

  const [top, bot] = skyAt(p);
  sky.style.background = `linear-gradient(${top},${bot})`;
  const night = smooth(0.5, 0.98, p);
  back.style.setProperty('--night', night); $('#front').style.setProperty('--night', night);
  tint.style.opacity = (night * 0.5).toFixed(3);
  sun.style.top = (10 + smooth(0, 0.78, p) * 62) + 'vh';
  sun.style.opacity = 1 - smooth(0.74, 0.86, p);
  sun.style.filter = `hue-rotate(${-smooth(.3, .75, p) * 18}deg) saturate(${1 + smooth(.4, .75, p) * .4})`;
  moon.style.opacity = smooth(0.74, 0.94, p);
  stars.style.opacity = smooth(0.68, 0.95, p);
  const lan = smooth(0.7, 0.95, p);
  lanterns.forEach(l => l.style.opacity = lan);
  beam.style.opacity = (night * 0.85).toFixed(2);
  clouds.forEach(c => c.style.opacity = 0.85 * (1 - smooth(0.45, 0.85, p)));
}
function frame() {
  const d = target - cur;
  cur = Math.abs(d) < 0.05 ? target : cur + d * 0.14;
  render(cur);
  requestAnimationFrame(frame);
}
measure(); target = cur = scrollY; requestAnimationFrame(frame);

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); } }), { threshold: 0.18, rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ---------- countdown ---------- */
const cdEls = { D: $('#cdD'), H: $('#cdH'), M: $('#cdM'), S: $('#cdS') };
function setCd(el, v) { const t = bn(String(v).padStart(2, '0')); if (el.textContent !== t) { el.textContent = t; el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip'); } }
function tick() {
  const diff = new Date(WEDDING_DATE) - new Date();
  if (diff <= 0) {
    document.querySelector('.countdown h2').textContent = 'আলহামদুলিল্লাহ';
    $('#cdNote').textContent = 'শুভ বিবাহের আনন্দঘন মুহূর্ত';
    Object.values(cdEls).forEach(e => e.textContent = '০০'); return;
  }
  const s = Math.floor(diff / 1000);
  setCd(cdEls.D, Math.floor(s / 86400)); setCd(cdEls.H, Math.floor(s % 86400 / 3600));
  setCd(cdEls.M, Math.floor(s % 3600 / 60)); setCd(cdEls.S, s % 60);
}
tick(); setInterval(tick, 1000);

/* ---------- gate, music, share ---------- */
const bgm = $('#bgm'), mBtn = $('#musicBtn');
$('#openBtn').addEventListener('click', () => {
  $('#gate').classList.add('open');
  document.body.classList.remove('locked');
  setTimeout(() => $('#gate').remove(), 1900);
  bgm.volume = 0.6;
  const pr = bgm.play(); if (pr) pr.catch(() => {});
  document.querySelectorAll('#hero .reveal').forEach(el => setTimeout(() => el.classList.add('in'), 500));
});
bgm.addEventListener('playing', () => mBtn.classList.add('on'));
mBtn.addEventListener('click', () => { if (bgm.paused) { bgm.play(); mBtn.classList.remove('muted'); } else { bgm.pause(); mBtn.classList.add('muted'); } });

$('#shareBtn').addEventListener('click', async () => {
  const data = { title: 'সাদর নিমন্ত্রণ', text: SHARE_TEXT, url: location.href };
  if (navigator.share) { try { await navigator.share(data); return; } catch (e) { return; } }
  window.open('https://wa.me/?text=' + encodeURIComponent(SHARE_TEXT + ' ' + location.href), '_blank');
});
