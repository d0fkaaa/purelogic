// ============================================================================
// Kalbos, atsisiuntimas, meniu, spalvos ir slinkimo efektai
// ============================================================================
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* naršyklė neleidžia saugoti */ } },
};
const root = document.documentElement;

// ---------- įrenginys: iš kur žiūrima svetainė ----------
const Device = (() => {
  const ua = navigator.userAgent, SYSTEMS = ['iPhone', 'Android', 'Windows', 'Mac'], listeners = [];
  const name = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'iPhone' : /Android/.test(ua) ? 'Android' : /Macintosh/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : '';
  let pick = name || 'Windows';
  return { SYSTEMS, name, get pick() { return pick; }, set(s) { pick = s; listeners.forEach((fn) => fn(s)); }, onPick(fn) { listeners.push(fn); fn(pick); } };
})();

// ---------- kalbos ----------
// Angliški tekstai yra pačiame index.html, kitos kalbos – js/lang
const Site = (() => {
  const english = {}, listeners = [];
  $$('[data-t]').forEach((el) => { english[el.dataset.t] = el.textContent; });
  let texts = english, asked = 'en';

  const select = $('#lang');
  select.replaceChildren(...Object.entries(LANGUAGES).map(([code, name]) => new Option(name, code)));

  async function setLanguage(code) {
    if (!LANGUAGES[code]) code = 'en';
    asked = code; select.value = code;
    if (code !== 'en') await loadLanguage(code);
    if (asked !== code) return;                            // kol krovėsi, pasirinko kitą
    texts = { ...english, ...TEXTS[code] };
    root.lang = code; root.dir = code === 'ar' ? 'rtl' : 'ltr';
    $$('[data-t]').forEach((el) => { el.textContent = texts[el.dataset.t].replace('{studio}', SITE.studio); });
    $$('[data-label]').forEach((el) => el.setAttribute('aria-label', texts[el.dataset.label]));
    $$('[data-app]').forEach(drawFiles);
    Lights.side(root.dir === 'rtl' ? -1 : 1);
    root.classList.remove('wait');
    if (Lights.shape === 'word') Lights.redraw();           // teksto aukštis pasikeitė
    listeners.forEach((fn) => fn());
  }

  // Atsisiuntimo mygtukai programėlių skyriuose, meniu ir skyriuje „Atsisiųsti“
  const tag = (name, text, ...inside) => { const el = document.createElement(name); if (text) el.textContent = text; el.append(...inside); return el; };
  function drawFiles(box) {
    const app = SITE.downloads[box.dataset.app], big = box.classList.contains('get'), short = box.classList.contains('short');
    // skyriuje „Atsisiųsti“ – pasirinkto įrenginio failai, kitur – to, iš kurio žiūrima
    const system = big ? Device.pick : Device.name || 'Windows';
    const items = app.files.filter((d) => d.system === system && !(short && d.note === 'portable')).map((d) => {
      const note = d.note === 'setup' ? texts.setup : d.note === 'portable' ? texts.portable : d.note, size = `${d.mb}\u00a0MB`;
      const name = tag('b', short ? app.name : d.system), info = tag('small', SITE.downloadsReady ? `${short ? (d.system === 'Mac' ? `Mac ${d.note.replace('Apple ', '')}` : d.system) : note}, ${size}` : texts.soon);
      if (!SITE.downloadsReady) return tag('p', '', name, info);
      const a = tag('a', '', name, info);
      a.href = (d.from || SITE.from) + encodeURIComponent(d.file); a.download = d.file;
      a.setAttribute('aria-label', `${texts.download}: ${app.name}, ${d.system}, ${note}, ${size}`);
      a.addEventListener('click', () => { const menu = $('#menu'); if (menu.open) menu.close(); Guide.open(app.name, d.system, d.note === 'portable'); });
      return a;
    });
    // versija naršyklei: „iPhone“ ji dedama į pradžios ekraną, kitur tiesiog atsidaro
    const phone = system === 'iPhone', web = tag('a', '', tag('b', short || (phone && !big) ? app.name : phone ? 'iPhone' : 'Online'), tag('small', phone ? texts.webI : texts.web));
    web.href = app.web; web.classList.add('web');
    if (phone) web.addEventListener('click', (e) => { e.preventDefault(); const menu = $('#menu'); if (menu.open) menu.close(); Guide.open(app.name, 'iPhone', false); });
    if (big || phone || !items.length) items.push(web);
    if (!big && !short) { const more = tag('a', '', tag('b', texts.other)); more.href = '#download'; more.classList.add('more'); items.push(more); }
    box.replaceChildren(...(big ? [tag('h3', app.name, tag('small', `${texts.version} ${app.version}`))] : []), ...items);
  }
  $('#codes').replaceChildren(...Object.values(SITE.downloads).flatMap((app) => app.files.flatMap((d) => [tag('dt', d.file), tag('dd', d.sha)])));

  document.title = SITE.studio;
  $$('[data-studio]').forEach((el) => { el.textContent = SITE.studio; });
  $('#year').textContent = Math.max(2026, new Date().getFullYear());
  select.addEventListener('change', () => { setLanguage(select.value); store.set('lang', select.value); });

  // įrenginio pasirinkimas skyriuje „Atsisiųsti“
  $('#devs').replaceChildren(...Device.SYSTEMS.map((s) => { const b = tag('button', s === 'iPhone' ? 'iPhone, iPad' : s); b.type = 'button'; b.dataset.dev = s; b.addEventListener('click', () => Device.set(s)); return b; }));
  Device.onPick((s) => {
    $$('#devs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.dev === s)));
    $('#yours').hidden = s !== Device.name;
    if (!root.classList.contains('wait')) $$('.get[data-app]').forEach(drawFiles);
  });

  setLanguage(store.get('lang') || 'en');                  // pirmą kartą visada angliškai
  return { t: (k) => texts[k], onLanguage: (fn) => { listeners.push(fn); fn(); } };
})();

// ---------- scena: ką dabar rodo lemputės ----------
const Stage = (() => {
  const MODES = ['quiet', 'sleep', 'play', 'menu'];
  let base = 'word', busy = false, timer = 0;
  return {
    get busy() { return busy; },
    set(name) { base = name; if (!busy) Lights.show(name); },
    // Laikinai parodo ką nors kita, o tada grįžta prie puslapio
    play(name, arg, { hold = 3.5, dur = 1.1, mode = 'quiet' } = {}) {
      clearTimeout(timer); busy = true;
      document.body.classList.remove(...MODES); document.body.classList.add(mode);
      Lights.show(name, arg, dur);
      if (hold) timer = setTimeout(this.release, hold * 1000 + dur * 1000);
    },
    release() {
      clearTimeout(timer); if (!busy) return;
      busy = false; document.body.classList.remove(...MODES);
      Lights.show(base);
    },
  };
})();

// Telefone figūra stovi virš teksto. Kai sąrašas pakyla iki vidurio, siena pritemsta, kad netrukdytų skaityti
const pose = (el) => {
  const list = innerWidth < 900 && el.querySelector('.get, .folds');
  return list && list.getBoundingClientRect().top < innerHeight / 2 ? 'read' : el.dataset.lights;
};
const centre = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.target.tagName === 'LI') e.target.classList.toggle('on', e.isIntersecting);
    if (e.isIntersecting) Stage.set(pose(e.target));
  }
}, { rootMargin: '-50% 0px -50% 0px' });
$$('[data-lights]').forEach((el) => centre.observe(el));
const over = new IntersectionObserver((entries) => {
  const scene = entries[entries.length - 1].target.closest('[data-lights]'), r = scene.getBoundingClientRect(), mid = innerHeight / 2;
  if (r.top < mid && r.bottom > mid) Stage.set(pose(scene));
}, { rootMargin: '-50% 0px -50% 0px' });
$$('.get, .folds').forEach((el) => over.observe(el));

const rise = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rise.unobserve(e.target); } }), { threshold: 0.12 });
$$('.lead, .mood, .head, .big, .devs, .text .files, .text .note, .shot figcaption, .sheet > h3, .sheet .list li, .sheet .count li, .get, .install h2, .guide, .folds').forEach((el) => { el.classList.add('rise'); rise.observe(el); });

// ---------- spalvos: iš pradžių juodai balta, spalvas įjungia lankytojas ----------
const Colour = (() => {
  let on = store.get('colour') === '1', fx = Lights.PALETTES[store.get('fx')] && store.get('fx') !== 'mono' ? store.get('fx') : 'aurora';
  const draw = () => {
    root.classList.toggle('colour', on); $('#fx').hidden = !on;
    Lights.setFx(on ? fx : 'mono');
    $$('[data-switch=colour]').forEach((b) => b.setAttribute('aria-checked', String(on)));
    $$('#fx button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.fx === fx)));
  };
  const api = {
    get state() { return { on, fx }; },
    // save = false: tik laikinai (pavyzdžiui, diskotekai)
    set(next, save = true) { ({ on = on, fx = fx } = next); if (save) { store.set('colour', on ? '1' : ''); store.set('fx', fx); } draw(); },
  };
  $$('#fx button').forEach((b) => {
    const [c1, c2] = Lights.PALETTES[b.dataset.fx].css;
    b.querySelector('i').style.background = `linear-gradient(135deg, ${c1} 35%, ${c2} 65%)`;
    b.addEventListener('click', () => { api.set({ fx: b.dataset.fx }); const r = b.getBoundingClientRect(); Lights.wave(r.left + 22, r.top + 22, 1.1); });
  });
  $$('[data-switch=colour]').forEach((b) => b.addEventListener('click', () => { api.set({ on: !on }); const r = b.getBoundingClientRect(); Lights.wave(r.left + r.width / 2, r.top + r.height / 2, 1.3); }));
  draw();
  return api;
})();

// ---------- diena ir naktis ----------
const Day = (() => {
  const paint = (on) => {
    root.classList.toggle('day', on); Lights.day(on);
    $('meta[name=theme-color]').content = on ? '#f2f2f2' : '#070707';
    $$('[data-switch=day]').forEach((b) => b.setAttribute('aria-checked', String(on)));
  };
  if (store.get('day') === '1') paint(true);
  // Nauja šviesa pasklinda iš taško (x, y)
  function flip(x, y) {
    const on = !root.classList.contains('day');
    store.set('day', on ? '1' : '');
    if (!document.startViewTransition || Lights.calm.matches) { paint(on); return; }
    document.startViewTransition(() => paint(on)).ready.then(() => {
      const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 750, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
    }, () => {});
  }
  $$('[data-switch=day]').forEach((b) => b.addEventListener('click', () => { const r = b.getBoundingClientRect(); flip(r.right - 24, r.top + r.height / 2); }));
  return { flip };
})();

// ---------- „jei, tada, kitaip“: paspausk, kas vyksta namuose, ir pažiūrėk, ką padarys šviesos ----------
{
  const box = $('#rule'), chips = $$('#rule [data-do]'), then = $('#then');
  let on = null;
  const draw = () => {
    chips.forEach((b) => b.setAttribute('aria-pressed', String(b === on)));
    then.textContent = on ? Site.t(on.dataset.then) : '…';
    $$('#rule [data-way]').forEach((el) => el.classList.toggle('on', (el.dataset.way === 'then') === !!on));
  };
  chips.forEach((b) => b.addEventListener('click', () => {
    on = b === on ? null : b; draw();
    box.dataset.lights = on ? b.dataset.do : 'tree'; Stage.set(box.dataset.lights);     // sąlyga negalioja – įprastas efektas
    const r = b.getBoundingClientRect(); Lights.wave(r.left + r.width / 2, r.top + r.height / 2, 0.7);
  }));
  Site.onLanguage(draw);
}

// ---------- kava: puslapio adresas ir kaina laikomi kava/kava.json, juo naudojasi ir programėlės ----------
{
  const go = $('#kava'), out = $('#cups'), HOSTS = ['buymeacoffee.com', 'www.buymeacoffee.com', 'ko-fi.com'];
  let n = 1, info = { url: '', price: 0, currency: '€' };
  const good = () => { try { const u = new URL(info.url.replace('{n}', 1).replace('{sum}', 1)); return u.protocol === 'https:' && HOSTS.includes(u.hostname); } catch (e) { return false; } };
  const draw = () => {
    out.textContent = n; $('[data-cup="-1"]').disabled = n < 2;
    const sum = info.price > 0 ? new Intl.NumberFormat(root.lang, { maximumFractionDigits: 2 }).format(info.price * n) : '';
    if (good()) { go.href = info.url.replace('{n}', n).replace('{sum}', info.price > 0 ? (info.price * n).toFixed(2) : n); go.target = '_blank'; go.rel = 'noopener'; go.textContent = Site.t('cB') + (sum ? `, ${sum}\u00a0${info.currency}` : ''); }
    else { go.removeAttribute('href'); go.textContent = Site.t('soon'); }
  };
  $$('[data-cup]').forEach((b) => b.addEventListener('click', () => {
    n = Math.min(50, Math.max(1, n + Number(b.dataset.cup))); draw();
    const r = b.getBoundingClientRect(); Lights.wave(r.left + r.width / 2, r.top + r.height / 2, 0.5);
  }));
  Site.onLanguage(draw);
  fetch('kava/kava.json').then((r) => r.json()).then((o) => { info = { url: String(o.url || ''), price: Number(o.price) || 0, currency: String(o.currency || '€') }; draw(); }).catch(() => {});
}

// ---------- meniu ----------
{
  const menu = $('#menu'), wide = () => innerWidth >= 900;
  const light = (name) => Stage.play(name, undefined, { hold: 0, dur: 0.7, mode: 'menu' });
  $('#open').addEventListener('click', () => { menu.showModal(); light(wide() ? 'logo' : 'calm'); });
  $$('#menu [data-shape]').forEach((el) => ['pointerenter', 'focus'].forEach((type) => el.addEventListener(type, () => { if (wide() && menu.open) light(el.dataset.shape); })));
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) menu.close();               // nuoroda pati nuveda į skyrių arba pradeda siuntimą
    if (e.target.closest('#hunt')) { menu.close(); $('#row').click(); }
  });
  menu.addEventListener('close', () => { if (document.body.classList.contains('menu')) Stage.release(); });
}

// ---------- slinkimas ----------
{
  const top = $('.top'), scrolled = [...$$('.tilt'), $('.phones')];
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
const isControl = (el) => el instanceof Element && !!el.closest('a, button, select, input, label, summary, dialog, #game');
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
root.addEventListener('pointerleave', () => { mouse.on = false; Lights.hand(mouse.x, mouse.y, false); });

for (const tilt of $$('.tilt')) {
  tilt.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || Lights.calm.matches) return;
    const r = tilt.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, s = tilt.style;
    s.setProperty('--ry', ((x - 0.5) * 7).toFixed(2)); s.setProperty('--rx', ((0.5 - y) * 6).toFixed(2));
    s.setProperty('--gx', x * 100 + '%'); s.setProperty('--gy', y * 100 + '%'); s.setProperty('--shine', 1);
  });
  tilt.addEventListener('pointerleave', () => ['--rx', '--ry', '--shine'].forEach((k) => tilt.style.removeProperty(k)));
}

// ---------- programėlių pavadinimai: raidės storėja prie pelės ----------
const letters = $$('.name').flatMap((h) => {
  const word = h.textContent;
  h.setAttribute('aria-label', word);
  h.replaceChildren(...[...word].map((c) => { const s = document.createElement('span'); s.textContent = c; s.setAttribute('aria-hidden', 'true'); return s; }));
  return [...h.children].map((el) => ({ el, w: 420 }));
});
Lights.each((soft) => {
  for (const l of letters) {
    const r = l.el.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) continue;
    const b = l.el.getBoundingClientRect(), d = Math.hypot(mouse.x - b.left - b.width / 2, mouse.y - b.top - b.height / 2);
    l.w += (420 + (mouse.on ? Math.max(0, 1 - d / 300) ** 1.5 * 480 : 0) - l.w) * soft(0.14);
    l.el.style.setProperty('--w', l.w.toFixed(0));
  }
});
