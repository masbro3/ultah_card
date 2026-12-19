/* SCRIPT.JS - huruf tempel, pilihan surat, bunga, konfeti, player. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];

/* 1. Huruf tempel: [latar, tinta, font] */
const STYLES = [
  ['#f6ecd9', '#4a2530', 'Abril Fatface'], ['#e9b949', '#4a2530', 'Playfair Display'],
  ['#f2a7b5', '#4a2530', 'Rozha One'], ['#7d93b8', '#16233d', 'Special Elite'],
  ['#3b2a4a', '#fff4e6', 'Abril Fatface'], ['#8fae8b', '#1f3a2a', 'Playfair Display'],
];
function restyle(el) {
  const [b, c, f] = pick(STYLES), s = el.style;
  s.setProperty('--b', b); s.setProperty('--c', c); s.setProperty('--f', `"${f}", Georgia, serif`);
  s.setProperty('--r', rnd(-7, 7).toFixed(1) + 'deg'); s.setProperty('--y', rnd(-4, 4).toFixed(1) + 'px');
}
const cut = $('#cut');
let n = 0;
cut.innerHTML = cut.dataset.words.split('|').map(w =>
  `<span class="w">${[...w].map(ch => `<span class="l" aria-hidden="true" style="--n:${n++}">${ch}</span>`).join('')}</span>`).join('');
$$('.l').forEach(restyle);
cut.addEventListener('click', e => {           // ketuk huruf = ganti gaya
  const l = e.target.closest('.l');
  if (!l) return;
  restyle(l); l.classList.remove('pop'); void l.offsetWidth; l.classList.add('pop');
});

/* 2. Buket: [x, y, ukuran, warna, delay] */
const SETS = [
  [[30,66,34,'#e58d9d',.15],[67,38,42,'#f6b9c2',0],[98,82,32,'#d4607a',.3],[14,108,24,'#fff1e6',.45],[84,52,22,'#f6b9c2',.38]],
  [[30,66,34,'#f6b9c2',.2],[67,38,42,'#e58d9d',.05],[98,82,32,'#fff1e6',.35],[14,108,24,'#f2a7b5',.5],[84,52,22,'#e58d9d',.42]],
];
const bouquet = i => `<svg viewBox="0 0 120 170" focusable="false">
<g fill="none" stroke="var(--sage)" stroke-width="2.6" stroke-linecap="round"><path d="M60 170C57 128 38 104 30 74"/><path d="M60 170C60 120 62 84 67 46"/><path d="M60 170C66 132 88 114 98 90"/><path d="M60 170C50 146 24 136 14 116"/><path d="M63 100C70 84 80 70 84 58"/></g>
<g fill="var(--sage)"><path d="M47 128q-17-3-24-19q17-1 24 19z"/><path d="M63 140q16-6 30-1q-12 12-30 1z"/><path d="M58 98q-12-10-8-26q14 10 8 26z"/></g>
${SETS[i].map(([x, y, s, c, d]) => `<use class="fh" href="#fl" x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" style="color:${c};--d:${d}s"/>`).join('')}</svg>`;
$$('[data-bq]').forEach(el => el.innerHTML = bouquet(+el.dataset.bq));

/* 3. Konfeti kertas, sekali saja */
function burst(count = 26) {
  if (calm) return;
  const box = $('#confetti'), cs = ['#fff4e6', '#e9b949', '#f2a7b5', '#7d93b8', '#8fae8b'];
  box.innerHTML = Array.from({ length: count }, () =>
    `<i style="left:${rnd(0, 100)}%;--dx:${rnd(-70, 70) | 0}px;--r:${rnd(-540, 540) | 0}deg;--t:${rnd(2.4, 4).toFixed(1)}s;--dl:${rnd(0, 1).toFixed(2)}s;--c:${pick(cs)}"></i>`).join('');
  setTimeout(() => box.innerHTML = '', 5500);
}

/* 4. Alur: sampul -> pilih -> baca */
const scenes = $$('.scene'), src = $$('#letters article'), cards = $('#cards');
const seen = new Set(); let cur = 0, finished = false;
function go(id, focus) {
  scenes.forEach(s => s.hidden = s.id !== id);
  scrollTo(0, 0);
  $(focus)?.focus({ preventScroll: true });
}
const tilts = [-2.5, 1.8, -1.2], tapes = [-4, 3, -2], cols = ['#e58d9d', '#e9b949', '#d4607a'];
cards.innerHTML = src.map((a, i) => `<li><button class="card" type="button" data-i="${i}" style="--n:${i};--r:${tilts[i % 3]}deg;--t:${tapes[i % 3]}deg">
<svg class="ic" viewBox="-20 -20 40 40" style="color:${cols[i % 3]}" aria-hidden="true"><use href="#fl"/></svg>
<span><b>${a.dataset.tab}</b><small>buka</small></span></button></li>`).join('');

function read(i) {
  cur = i; seen.add(i);
  const sheet = $('#sheet'), a = src[i];
  sheet.innerHTML = '';
  const h = Object.assign(document.createElement('h2'), { id: 'read-t', tabIndex: -1, textContent: a.dataset.tab });
  const kids = [h, ...[...a.children].map(c => c.cloneNode(true))];
  kids.forEach((k, j) => { k.classList.add('rv'); k.style.setProperty('--i', j); sheet.append(k); });
  sheet.insertAdjacentHTML('beforeend', `<div class="bq" aria-hidden="true">${bouquet(i % 2)}</div>`);
  $('#next').textContent = i < src.length - 1 ? 'surat berikutnya' : 'selesai';
  const card = cards.children[i].firstElementChild;
  card.querySelector('small').textContent = 'sudah dibaca';
  go('read', '#read-t');
}
function hub() {
  if (seen.size === src.length && !finished) {   // semua surat sudah dibaca
    finished = true;
    $('#hub-t').textContent = 'udah semua. happy birthday, zeeevv.';
    burst(40);
  }
  go('hub', '#hub-t');
}
$('#start').addEventListener('click', () => { burst(); go('hub', '#hub-t'); });
cards.addEventListener('click', e => { const b = e.target.closest('.card'); if (b) read(+b.dataset.i); });
$('#back').addEventListener('click', hub);
$('#next').addEventListener('click', () => cur < src.length - 1 ? read(cur + 1) : hub());
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#read').hidden) hub(); });

/* 5. Gerak halus mengikuti kursor (hanya mouse) */
if (!calm && matchMedia('(pointer:fine)').matches) {
  addEventListener('pointermove', e => {
    const r = document.documentElement.style;
    r.setProperty('--mx', ((e.clientX / innerWidth - .5) * 2).toFixed(2));
    r.setProperty('--my', ((e.clientY / innerHeight - .5) * 2).toFixed(2));
  });
}

/* 6. Player lagu */
const song = $('#song'), playBtn = $('#play-btn'), note = $('#song-note'), missing = 'lagu.mp3 belum ada di folder';
playBtn.addEventListener('click', () => song.paused ? song.play().catch(() => note.textContent = missing) : song.pause());
['play', 'pause'].forEach(ev => song.addEventListener(ev, () => {
  const on = !song.paused;
  $('#player').classList.toggle('on', on);
  playBtn.setAttribute('aria-pressed', on);
  playBtn.setAttribute('aria-label', on ? 'Jeda lagu' : 'Putar lagu');
}));
song.addEventListener('timeupdate', () => $('#song-bar').style.width = (song.currentTime / song.duration * 100 || 0) + '%');
song.addEventListener('error', () => note.textContent = missing);
