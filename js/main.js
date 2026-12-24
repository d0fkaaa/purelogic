// ============================================================================
// Kalbos, atsisiuntimo mygtukai, slinkimas ir matomi efektai
// ============================================================================
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* naršyklė neleidžia saugoti */ } },
};

// ---------- kalbos ----------
// Angliški tekstai yra pačiame index.html, kitos kalbos – languages.js
const Site = (() => {
  const english = {}, listeners = [];
  $$('[data-t]').forEach((el) => { english[el.dataset.t] = el.textContent; });
  let texts = english;

  const read = (code) => {
    if (code === 'en') return english;
    const lines = LANGUAGES[code].text.trim().split('\n');
    return Object.fromEntries(TEXT_KEYS.map((k, i) => [k, lines[i] || english[k]]));
  };

  const select = $('#lang');
  select.replaceChildren(...Object.entries(LANGUAGES).map(([code, l]) => new Option(l.name, code)));

  function setLanguage(code) {
    if (!LANGUAGES[code]) code = 'en';
    texts = read(code);
    const root = document.documentElement;
    root.lang = code; root.dir = code === 'ar' ? 'rtl' : 'ltr';
    $$('[data-t]').forEach((el) => { el.textContent = texts[el.dataset.t].replace('{studio}', SITE.studio); });
    $$('[data-label]').forEach((el) => el.setAttribute('aria-label', texts[el.dataset.label]));
    $$('[data-app]').forEach(drawFiles);
    $('#sound').setAttribute('aria-label', texts.sound);
    select.value = code;
    Lights.side(root.dir === 'rtl' ? -1 : 1);
    listeners.forEach((fn) => fn());
  }

  function drawFiles(box) {
    const app = box.dataset.app, make = (tag, name, info) => {
      const el = document.createElement(tag), b = document.createElement('b'), s = document.createElement('small');
      b.textContent = name; s.textContent = info; el.append(b, s);
      return el;
    };
    if (!SITE.downloadsReady) {
      box.replaceChildren(...[...new Set(SITE.downloads[app].map((d) => d.system))].map((system) => make('p', system, texts.soon)));
      return;
    }
    box.replaceChildren(...SITE.downloads[app].map((d) => {
      const note = d.note === 'setup' ? texts.setup : d.note === 'portable' ? texts.portable : d.note;
      const a = make('a', d.system, `${note}, ${d.mb}\u00a0MB`);
      a.href = 'downloads/' + encodeURIComponent(d.file); a.download = d.file;
      a.setAttribute('aria-label', `${texts.download}: ${app === 'soundz' ? 'SoundZ' : 'Lumiqo'}, ${d.system}, ${note}, ${d.mb} MB`);
      return a;
    }));
  }

  document.title = SITE.studio;
  $$('#install, nav a[href="#install"]').forEach((el) => { el.hidden = !SITE.downloadsReady; });
  $$('[data-studio]').forEach((el) => { el.textContent = SITE.studio; });
  $('#year').textContent = Math.max(2026, new Date().getFullYear());
  select.addEventListener('change', () => { setLanguage(select.value); store.set('lang', select.value); });

  return { t: (k) => texts[k], start: () => setLanguage(store.get('lang') || 'en'), onLanguage: (fn) => { listeners.push(fn); fn(); } };
})();
Site.start();   // pirmą kartą visada angliškai

// ---------- scena: ką dabar rodo lemputės ----------
const Stage = (() => {
  let base = 'word', busy = false, timer = 0;
  return {
    get busy() { return busy; },
    set(name) { base = name; if (!busy) Lights.show(name); },
    // Laikinai parodo ką nors kita, o tada grįžta prie puslapio
    play(name, arg, { hold = 3.5, dur = 1.1, mode = 'quiet' } = {}) {
      clearTimeout(timer); busy = true;
      document.body.classList.remove('quiet', 'sleep', 'play'); document.body.classList.add(mode);
      Lights.show(name, arg, dur);
      if (hold) timer = setTimeout(this.release, hold * 1000 + dur * 1000);
    },
    release() {
      clearTimeout(timer); if (!busy) return;
      busy = false; document.body.classList.remove('quiet', 'sleep', 'play');
      Lights.show(base);
    },
  };
})();

const centre = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.target.tagName === 'LI') e.target.classList.toggle('on', e.isIntersecting);
    if (e.isIntersecting) Stage.set(e.target.dataset.lights);
  }
}, { rootMargin: '-50% 0px -50% 0px' });
$$('[data-lights]').forEach((el) => centre.observe(el));

const rise = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rise.unobserve(e.target); } }), { threshold: 0.15 });
$$('.lead, .mood, .big, .files, .text .note, .shot figcaption, .install h2, .ways > div').forEach((el) => { el.classList.add('rise'); rise.observe(el); });

// ---------- slinkimas ----------
{
  const top = $('.top'), scrolled = [$('.tilt'), $('.phones')];
  let before = 0, due = false;
  const update = () => {
    due = false;
    const y = scrollY, h = innerHeight;
    if (Math.abs(y - before) > 6) { top.classList.toggle('up', y > before && y > 120); before = y; }
    if (Lights.calm.matches) return;
    for (const el of scrolled) {
      const r = el.parentElement.getBoundingClientRect(), box = el.classList.contains('phones') ? el.getBoundingClientRect() : r;
      el.style.setProperty('--in', Math.min(1, Math.max(0, (box.top - h * 0.12) / (h * 0.8))).toFixed(3));
    }
  };
  addEventListener('scroll', () => { if (!due) { due = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

// ---------- pelė ir prisilietimai ----------
const isControl = (el) => el instanceof Element && !!el.closest('a, button, select, input, label, dialog, #game');
const playing = () => document.body.classList.contains('play');
const mouse = { x: innerWidth / 2, y: innerHeight / 2, on: false };
addEventListener('pointermove', (e) => {
  mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true;
  Lights.hand(e.clientX, e.clientY, !playing());
}, { passive: true });
addEventListener('pointerdown', (e) => {
  Lights.hand(e.clientX, e.clientY, !playing());
  if (!isControl(e.target)) Lights.wave(e.clientX, e.clientY);
}, { passive: true });
for (const type of ['pointerup', 'pointercancel']) addEventListener(type, (e) => { if (e.pointerType !== 'mouse') { mouse.on = false; Lights.hand(e.clientX, e.clientY, false); } }, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { mouse.on = false; Lights.hand(mouse.x, mouse.y, false); });

{
  const tilt = $('.tilt');
  tilt.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || Lights.calm.matches) return;
    const r = tilt.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, s = tilt.style;
    s.setProperty('--ry', ((x - 0.5) * 7).toFixed(2)); s.setProperty('--rx', ((0.5 - y) * 6).toFixed(2));
    s.setProperty('--gx', x * 100 + '%'); s.setProperty('--gy', y * 100 + '%'); s.setProperty('--shine', 1);
  });
  tilt.addEventListener('pointerleave', () => ['--rx', '--ry', '--shine'].forEach((k) => tilt.style.removeProperty(k)));
}

// ---------- pavadinimai: raidės storėja prie pelės ir šokinėja pagal garsą ----------
const letters = $$('.name').flatMap((h) => {
  const word = h.textContent;
  h.setAttribute('aria-label', word);
  h.replaceChildren(...[...word].map((c) => { const s = document.createElement('span'); s.textContent = c; s.setAttribute('aria-hidden', 'true'); return s; }));
  return [...h.children].map((el, i) => ({ el, i, w: 420, y: 0 }));
});
const bars = $$('#sound i');
Lights.each((soft) => {
  for (const l of letters) {
    const r = l.el.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) continue;
    const b = l.el.getBoundingClientRect(), d = Math.hypot(mouse.x - b.left - b.width / 2, mouse.y - b.top - b.height / 2);
    const w = 420 + (mouse.on ? Math.max(0, 1 - d / 300) ** 1.5 * 480 : 0), y = Sound.on ? -Lights.loud[l.i % 3] * 22 : 0;
    l.w += (w - l.w) * soft(0.14); l.y += (y - l.y) * soft(0.2);
    l.el.style.setProperty('--w', l.w.toFixed(0)); l.el.style.setProperty('--y', l.y.toFixed(1));
  }
  if (Sound.on) bars.forEach((b, i) => { b.style.height = 4 + Lights.loud[i % 3] * (i === 3 ? 9 : 13) + 'px'; });
});

// ---------- garsas ----------
Lights.listen(Sound.levels);
const setSound = (on, party) => {
  if (on) Sound.start(party); else { Sound.stop(); bars.forEach((b) => { b.style.height = ''; }); }
  $('#sound').setAttribute('aria-pressed', String(on));
};
$('#sound').addEventListener('click', () => setSound(!Sound.on));
document.addEventListener('visibilitychange', () => Sound.hush(document.hidden));

// ---------- šviesų efektai ----------
const setFx = (name, save = true) => {
  if (!Lights.PALETTES[name]) name = 'aurora';
  Lights.setFx(name);
  $$('#fx button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.fx === name)));
  if (save) store.set('fx', name);
};
$$('#fx button').forEach((b) => {
  const [c1, c2] = Lights.PALETTES[b.dataset.fx].css;
  b.querySelector('i').style.background = `linear-gradient(135deg, ${c1} 35%, ${c2} 65%)`;
  b.addEventListener('click', () => { setFx(b.dataset.fx); const r = b.getBoundingClientRect(); Lights.wave(r.left + 22, r.top + 22, 1.1); });
});
setFx(store.get('fx') || 'aurora', false);
