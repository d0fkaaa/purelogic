// ============================================================================
// Kalbos, atsisiuntimas, meniu, paspaudžiami pavyzdžiai ir lempučių sienos valdymas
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
  const ua = navigator.userAgent, SYSTEMS = ['iPhone', 'Android', 'Windows', 'Mac', 'Web'].filter((s) => s !== 'Mac' || Object.values(SITE.downloads).some((a) => a.files.some((f) => f.system === s))), listeners = [];
  const name = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'iPhone' : /Android/.test(ua) ? 'Android' : /Macintosh/.test(ua) ? (SYSTEMS.includes('Mac') ? 'Mac' : 'Web') : /Windows/.test(ua) ? 'Windows' : '';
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
    asked = code; select.value = code; $('#code').textContent = code.toUpperCase();
    if (code !== 'en') await loadLanguage(code);
    if (asked !== code) return;                            // kol krovėsi, pasirinko kitą
    texts = { ...english, ...TEXTS[code] };
    root.lang = code; root.dir = code === 'ar' ? 'rtl' : 'ltr';
    $$('[data-t]').forEach((el) => { el.textContent = texts[el.dataset.t].replace('{studio}', SITE.studio); });
    $$('[data-label]').forEach((el) => el.setAttribute('aria-label', texts[el.dataset.label]));
    $$('[data-app]').forEach(drawFiles); drawAll();
    Lights.side(root.dir === 'rtl' ? -1 : 1);
    root.classList.remove('wait');
    listeners.forEach((fn) => fn());
  }

  // Kiekvienai programėlei – viena kortelė su vienu mygtuku tam įrenginiui, kuris pasirinktas (iš pradžių – tas, kuriuo žiūrima).
  const tag = (name, text, ...inside) => { const el = document.createElement(name); if (text) el.textContent = text; el.append(...inside); return el; };
  const address = (d) => (d.from || SITE.from) + encodeURIComponent(d.file), weight = (d) => `${d.mb}\u00a0MB`;
  // telefonui skirtas mygtukas kompiuteryje nieko nesiunčia: parodo kodą, kurį nuskaito telefonas
  const PHONES = ['iPhone', 'Android'], far = (system) => PHONES.includes(system) && !PHONES.includes(Device.name);
  const next = (app, d) => (e) => { if (far(d.system) || !d.file) e.preventDefault(); Guide.open(app, d, far(d.system)); };
  function drawFiles(box) {
    const app = SITE.downloads[box.dataset.app], system = Device.pick, files = SITE.downloadsReady ? app.files.filter((d) => d.system === system && d.note !== 'portable') : [];
    const quiet = (text, href, fn) => { const a = tag('a', text); a.href = href; if (fn) a.addEventListener('click', fn); return a; };
    const main = tag('a'), others = [];
    let label = app.files.length ? texts.tryW : texts.web, about = app.web.replace(/^/, 'purelogic.fun/').replace(/\/$/, '');
    if (files.length) {
      const d = files[0];
      label = texts.download; about = `${d.system}${d.system === 'Mac' ? ' (M1+)' : ''}, ${weight(d)}`;
      main.href = address(d); main.download = d.file; main.addEventListener('click', next(app, d));
      others.push(...files.slice(1).map((e) => { const a = quiet(`${e.system} (Intel), ${weight(e)}`, address(e), next(app, e)); a.download = e.file; return a; }), quiet(texts.tryW, app.web));
    } else {
      main.href = app.web;                                  // failo šiam įrenginiui nėra – veikia versija naršyklei
      if (system === 'iPhone') { if (far(system)) main.addEventListener('click', next(app, { system })); others.push(quiet(texts.webI, app.web, next(app, { system }))); }
    }
    main.className = 'go'; main.setAttribute('aria-label', `${label}: ${app.name}, ${about}`);
    const sign = tag('i'); sign.className = files.length ? 'down' : 'out'; sign.setAttribute('aria-hidden', 'true');
    main.append(tag('span', label), sign);
    const line = tag('p', '', tag('span', about), ...others), pic = new Image(); line.className = 'also';
    const phone = PHONES.includes(system); pic.src = `img/${app.name.toLowerCase()}-${phone ? (app.name === 'SoundZ' ? 'phone' : 'tree') : app.name === 'SoundZ' ? '1' : 'pc'}.webp`; pic.alt = ''; pic.className = phone ? 'phone' : 'screenshot';
    box.replaceChildren(tag('div', '', tag('h3', app.name), tag('p', texts[app.what]), main, line), pic);
  }
  // visi failai vienoje vietoje, su kodais patikrai
  function drawAll() {
    $('#codes').replaceChildren(...Object.values(SITE.downloads).filter((app) => app.files.length).map((app) => tag('div', '', tag('h4', `${app.name} ${app.version}`), ...app.files.map((d) => {
      const note = d.note === 'setup' ? texts.setup : d.note === 'portable' ? texts.portable : d.note, a = tag('a', d.system);
      a.href = address(d); a.download = d.file; a.addEventListener('click', next(app, d));
      return tag('p', '', a, tag('small', `${note}, ${weight(d)}`), tag('code', d.sha));
    }))));
  }

  document.title = SITE.studio;
  $$('[data-studio]').forEach((el) => { el.textContent = SITE.studio; });
  $('#year').textContent = Math.max(2026, new Date().getFullYear());
  select.addEventListener('change', () => { setLanguage(select.value); store.set('lang', select.value); });

  // įrenginio pasirinkimas: savasis jau paspaustas, kitą galima paspausti
  const which = () => { $('#which').textContent = texts[Device.name && Device.pick === Device.name ? 'devMine' : 'dev']; $('#devs [data-dev=Web]').textContent = texts.webC; };
  $('#devs').replaceChildren(...Device.SYSTEMS.map((s) => { const b = tag('button', s === 'iPhone' ? 'iPhone, iPad' : s); b.type = 'button'; b.dataset.dev = s; b.addEventListener('click', () => Device.set(s)); return b; }));
  Device.onPick((s) => {
    $$('#devs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.dev === s)));
    $('#install').hidden = s === 'Web';                     // naršyklėje nieko diegti nereikia
    if (!root.classList.contains('wait')) { $$('[data-app]').forEach(drawFiles); which(); }
  });
  listeners.push(which);

  // pirmą kartą visada angliškai, bet lankytojo kalba pasiūloma juostoje pačiame viršuje
  const own = (navigator.languages || [navigator.language]).map((l) => String(l).toLowerCase().split('-')[0].replace(/^n[bn]$/, 'no')).find((l) => l !== 'en' && LANGUAGES[l]), mine = $('#mine');
  if (own && READ[own] && !store.get('lang')) { mine.textContent = READ[own]; mine.lang = own; mine.hidden = false; root.classList.add('offer'); }
  mine.addEventListener('click', () => { select.value = own; select.dispatchEvent(new Event('change')); });
  listeners.push(() => { if (asked !== 'en') { mine.hidden = true; root.classList.remove('offer'); } });
  setLanguage(store.get('lang') || 'en');
  return { t: (k) => texts[k], onLanguage: (fn) => { listeners.push(fn); fn(); } };
})();

// ---------- lempučių siena: paprastai jos nėra, ją parodo tik paslaptys ir meniu ----------
const Stage = (() => {
  const MODES = ['quiet', 'sleep', 'play', 'menu'], plain = $('#plain');
  let busy = false, timer = 0, off = 0;
  const api = {
    get busy() { return busy; },
    // Puslapis pritemsta, o lemputės parodo figūrą arba žodį; hold – po kiek sekundžių puslapis grįžta (0 – pats negrįžta)
    play(name, arg, { hold = 3.5, dur = 1.1, mode = 'quiet' } = {}) {
      clearTimeout(timer); clearTimeout(off); busy = true;
      root.classList.add('wall'); document.body.classList.remove(...MODES); document.body.classList.add(mode);
      Lights.awake(true); Lights.show(name, arg, dur);
      plain.textContent = name === 'say' ? arg : name === 'word' ? SITE.studio : '';      // kai naršyklė nemoka WebGL
      if (hold) timer = setTimeout(api.release, (hold + dur) * 1000);
    },
    release() {
      clearTimeout(timer); if (!busy) return;
      busy = false; document.body.classList.remove(...MODES); root.classList.remove('wall');
      off = setTimeout(() => Lights.awake(false), 700);
    },
    // efektams be figūros: kritimui, bangoms, sprogimui
    wall(hold) { if (busy) return; api.play('word', undefined, { hold, dur: 0.7 }); },
  };
  return api;
})();

const rise = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rise.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.pad > .head, .pad > .big, .devs, .get, .tile, .intro > *, .paint > *, .facts li, .ruler > *, .show.wide').forEach((el) => { el.classList.add('rise'); rise.observe(el); });

// ---------- lempučių spalvos: visada baltos, tik diskotekoje įvairios, o radus visas paslaptis – auksinės ----------
const Colour = (() => {
  let on = store.get('gold') === '1', fx = 'gold';
  const draw = () => { root.classList.toggle('colour', on); Lights.setFx(on ? fx : 'mono'); };
  draw();
  return {
    get state() { return { on, fx }; },
    set(next) { ({ on = on, fx = fx } = next); draw(); },
    keep() { store.set('gold', '1'); this.set({ on: true, fx: 'gold' }); },
  };
})();

// ---------- diena ir naktis ----------
const Day = (() => {
  const paint = (on) => {
    root.classList.toggle('day', on); Lights.day(on); dispatchEvent(new Event('day'));
    $('meta[name=theme-color]').content = on ? '#ffffff' : '#070707';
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

// ---------- atsisiųsti: nuoroda į skyrių atidaro ir diegimo instrukciją ----------
{
  const open = () => { if (location.hash === '#install') $('#install').open = true; };
  open(); addEventListener('hashchange', open);
}

// ---------- paveikslėlio pakeitimas: naujas išryškėja ant seno ----------
const swap = async (box, src) => {
  if (box.dataset.src === src) return;
  box.dataset.src = src;
  const old = box.querySelector('img'), img = old.cloneNode(); img.loading = 'eager'; img.src = src;
  try { await img.decode(); } catch (e) { return; }
  if (box.dataset.src !== src) return;                      // kol krovėsi, paspaudė kitą
  img.classList.add('fresh'); box.append(img);
  setTimeout(() => { while (box.children.length > 1) box.firstElementChild.remove(); box.firstElementChild.classList.remove('fresh'); }, 450);
};

// ---------- „Nudažyk visą grotuvą“ ----------
$('#paints').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#paints button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  swap($('#show'), `img/soundz-${b.dataset.pic}.webp`);
});

// ---------- „Kartu dar geriau“: paspaudus groti, plytelė šviečia pagal muziką ----------
$('#jam').addEventListener('click', () => { const on = $('#duo').classList.toggle('on'); $('#jam').setAttribute('aria-pressed', String(on)); });
$('#week').children[(new Date().getDay() + 6) % 7].className = 'on';

// ---------- „jei, tada, kitaip“: paspausk, kas vyksta namuose, ir pažiūrėk, ką padarys šviesos ----------
{
  const chips = $$('#rule [data-do]'), then = $('#then');
  let on = null;
  const draw = () => {
    chips.forEach((b) => b.setAttribute('aria-pressed', String(b === on)));
    then.textContent = on ? Site.t(on.dataset.then) : '…';
    $$('#rule [data-way]').forEach((el) => el.classList.toggle('on', (el.dataset.way === 'then') === !!on));
  };
  chips.forEach((b) => b.addEventListener('click', () => { on = b === on ? null : b; draw(); swap($('#screen'), `img/lumiqo-${on ? b.dataset.do : 'tree'}.webp`); }));   // sąlyga negalioja – įprastas efektas
  Site.onLanguage(draw);
}

// ---------- kava: kaina ir mokėjimo nuoroda laikomos kava/kava.json, juo naudojasi ir programėlės; moka per kava/index.html ----------
{
  const go = $('#kava'), out = $('#cups');
  let at = 0, info = { pay: '', price: 0, currency: '€', packs: [1, 3, 5, 10] };
  const draw = () => {
    const n = info.packs[at], ready = info.pay && info.price > 0;
    out.textContent = n; $('[data-cup="-1"]').disabled = at < 1; $('[data-cup="1"]').disabled = at >= info.packs.length - 1;
    if (ready) { go.href = `kava/?n=${n}`; go.target = '_blank'; go.rel = 'noopener'; go.textContent = `${Site.t('cB')}, ${new Intl.NumberFormat(root.lang, { maximumFractionDigits: 2 }).format(info.price * n)}\u00a0${info.currency}`; }
    else { go.removeAttribute('href'); go.textContent = Site.t('soon'); }
  };
  $$('[data-cup]').forEach((b) => b.addEventListener('click', () => {
    at = Math.min(info.packs.length - 1, Math.max(0, at + Number(b.dataset.cup))); draw();
  }));
  Site.onLanguage(draw);
  fetch('kava/kava.json').then((r) => r.json()).then((o) => {
    const packs = (Array.isArray(o.packs) ? o.packs : []).filter((n) => Number.isInteger(n) && n > 0 && n <= 50);
    info = { pay: String(o.pay || ''), price: Number(o.price) || 0, currency: String(o.currency || '€'), packs: packs.length ? packs : info.packs }; at = 0; draw();
  }).catch(() => {});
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

// ---------- slinkimas: juosta viršuje pasislepia einant žemyn ----------
{
  let before = 0;
  addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - before) > 6) { $('.top').classList.toggle('up', y > before && y > 120); before = y; } }, { passive: true });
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
