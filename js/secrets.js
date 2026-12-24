// ============================================================================
// PASLAPTYS. Jei skaiti šitą failą, tu jau sukčiauji. Bet vis tiek sveikas atvykęs.
// ============================================================================
{
  const IDS = ['bulb', 'say', 'cord', 'nova', 'blackout', 'shake', 'sleep', 'away', 'snake', 'twinkle', 'logic', 'disco', 'gravity', 'clock', 'night', 'lost'];
  const hint = (id) => Site.t('h' + id[0].toUpperCase() + id.slice(1));
  const found = new Set((store.get('secrets') || '').split(',').filter((id) => IDS.includes(id)));
  const root = document.documentElement, body = document.body, calm = Lights.calm;
  const box = $('#secrets'), toast = $('#toast'), row = $('#row'), input = $('#word');
  const tally = () => `${found.size} / ${IDS.length}`;
  let toastTimer = 0;

  // ---------- skaičiuoklė apačioje ir sąrašas ----------
  row.replaceChildren(...IDS.map(() => document.createElement('i')));
  function draw() {
    [...row.children].forEach((el, i) => el.classList.toggle('lit', found.has(IDS[i])));
    row.setAttribute('aria-label', `${Site.t('secrets')}: ${tally()}`);
    $('#count').textContent = toast.querySelector('b').textContent = tally();
    $('#list').replaceChildren(...IDS.map((id) => { const li = document.createElement('li'); li.textContent = hint(id); li.classList.toggle('lit', found.has(id)); return li; }));
    $('#won').hidden = $('[data-fx=gold]').hidden = found.size < IDS.length;
    input.placeholder = Site.t('typeHere');
    $('#bulb').setAttribute('aria-label', hint('bulb')); $('#cord').setAttribute('aria-label', hint('cord'));
  }
  function find(id) {
    if (found.has(id)) return;
    found.add(id); store.set('secrets', [...found].join(',')); draw();
    toast.hidden = true; void toast.offsetWidth; toast.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { toast.hidden = true; }, 6000);
    if (Sound.on) [1, 3, 5, 8].forEach((n, i) => setTimeout(Sound.tone, i * 90, n));
    if (found.size === IDS.length) setTimeout(finale, 2600);
  }
  Site.onLanguage(draw);
  const openBox = () => { toast.hidden = true; if (!box.open) box.showModal(); };
  row.addEventListener('click', openBox);
  toast.addEventListener('click', openBox);
  for (const d of [box, $('#puzzle')]) d.addEventListener('click', (e) => { if (e.target === d) d.close(); });

  const mid = () => [innerWidth / 2, innerHeight / 2];
  const fireworks = (n, gentle) => { for (let i = 0; i < n; i++) setTimeout(() => { const x = innerWidth * (0.15 + Math.random() * 0.7), y = innerHeight * (0.15 + Math.random() * 0.5); gentle || i % 3 ? Lights.wave(x, y, 1.6) : Lights.blast(x, y); }, i * 420); };
  function finale() {
    if (box.open) box.close();
    setFx('gold'); Stage.play('star', undefined, { hold: 9 }); fireworks(16, true);
  }

  // ---------- 1. atsilaisvinusi lemputė ----------
  const bulb = $('#bulb');
  const screw = () => bulb.classList.add('fixed');
  if (found.has('bulb')) screw();
  bulb.addEventListener('click', () => { screw(); const r = bulb.getBoundingClientRect(); Lights.wave(r.left + 22, r.top + 22, 1.6); find('bulb'); });

  // ---------- 2. bet koks žodis ----------
  let typed = '', typeTimer = 0;
  const plain = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i').trim();
  const list = (s) => s.split(' ').map(plain);
  const SPELLS = [
    [list('snake gyvate cuska waz schlange serpiente serpent змея змія 蛇 ヘビ 뱀'), () => snake()],
    [list('disco disko diskoteka diskoteek discoteca discotheque party диско дискотека ديسكو ディスコ 디스코 迪斯科'), () => party()],
    [list('gravity gravitacija gravitatsioon grawitacja schwerkraft gravitation gravité gravedad gravidade gravità zwaartekracht tyngdekraft painovoima gravitace гравітація гравитация yerçekimi الجاذبية جاذبية 重力 중력'), () => gravity()],
    [list('logic logika'), () => puzzle()],
    [list('time clock laikas laikrodis'), () => clock()],
    [list('love heart meile sirdis'), () => Stage.play('heart', undefined, { hold: 6 })],
    [list('star zvaigzde'), () => { Stage.play('star', undefined, { hold: 6 }); }],
    [list('snow sniegas'), () => weather('snow')],
    [list('rain matrix lietus'), () => weather('rain')],
    [list('soundz'), () => { setSound(true); Stage.play('disc', undefined, { hold: 8 }); }],
    [list('lumiqo'), () => { Stage.play('tree', undefined, { hold: 8 }); fireworks(4, true); }],
    [list('dark tamsa'), () => blackout()],
    [list('light sviesa day diena'), () => flip(...mid())],
    [list('boom firework fireworks fejerverkas'), () => fireworks(9)],
  ];
  function cast(text) {
    const word = plain(text), digits = word.replace(/\s/g, '');
    if (/^[1-8]{3,}$/.test(digits)) { [...digits].forEach((d, i) => setTimeout(key, i * 330, +d)); return true; }
    const spell = SPELLS.find(([names]) => names.includes(word));
    if (spell) { if (Stage.busy) Stage.release(); spell[1](); }
    return !!spell;
  }
  function say(text, hold = 4.5) {
    text = text.trim().slice(0, 18);
    if (!text) return;
    Stage.play('say', text, { hold, dur: 1 });
    history.replaceState(null, '', '#say=' + encodeURIComponent(text));     // nuorodą galima nusiųsti draugui
    find('say');
  }
  function type(ch) {
    typed = ch === null ? typed.slice(0, -1) : (typed + ch).slice(0, 18);
    clearTimeout(typeTimer);
    if (typed.trim().length < 2) { if (Stage.busy) Stage.release(); typeTimer = setTimeout(() => { typed = ''; }, 1500); return; }
    if (cast(typed)) { typed = ''; return; }
    Stage.play('say', typed.trim(), { hold: 0, dur: 0.55 });
    typeTimer = setTimeout(() => { const t = typed; typed = ''; if (t.trim().length > 2) say(t); else Stage.release(); }, 1900);
  }
  box.querySelector('form').addEventListener('submit', (e) => {
    const text = input.value;
    if (e.submitter && e.submitter.value === 'close' && document.activeElement !== input) return;
    if (!text.trim()) return;
    e.preventDefault(); input.value = ''; box.close();
    if (!cast(text)) say(text);
  });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); if (input.value.trim()) box.querySelector('form').requestSubmit(); } });

  // ---------- 9. ir 10. kodas bei skaičių klavišai ----------
  const CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let codeAt = 0, tune = '';
  function key(n) {
    Sound.tone(n);
    Lights.wave(innerWidth * ((n - 0.5) / 8), innerHeight * 0.55, 1.2);
    tune = (tune + n).slice(-7);
    if (tune === '1155665') { tune = ''; setTimeout(() => { weather('stars'); Stage.play('star', undefined, { hold: 5 }); find('twinkle'); }, 500); }
  }
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if (game) endGame(); goHome(); lightsOn(); land(); typed = ''; if (Stage.busy) Stage.release(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || game || box.open || $('#puzzle').open || e.target.closest('input, select, textarea')) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    codeAt = k === CODE[codeAt] ? codeAt + 1 : k === CODE[0] ? (codeAt === 2 ? 2 : 1) : 0;
    if (codeAt === CODE.length) { codeAt = 0; snake(); return; }
    if (codeAt > 8) return;
    if (!typed && /^[1-8]$/.test(k)) { if (!e.repeat) key(+k); return; }
    if (e.key === 'Backspace' && typed) type(null);
    else if (e.key === ' ' && typed) { e.preventDefault(); type(' '); }
    else if (/^[\p{L}\p{N}!?.&+-]$/u.test(e.key) && !e.repeat) type(e.key);
  });

  // ---------- 3. virvutė: diena ir naktis ----------
  const paintDay = (on) => { root.classList.toggle('day', on); Lights.day(on); $('meta[name=theme-color]').content = on ? '#eceef3' : '#08080c'; };
  if (store.get('day') === '1') paintDay(true);
  function flip(x, y) {
    const on = !root.classList.contains('day');
    store.set('day', on ? '1' : '');
    if (!document.startViewTransition || calm.matches) { paintDay(on); return; }
    document.startViewTransition(() => paintDay(on)).ready.then(() => {
      const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 750, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
    }, () => {});
  }
  {
    const cord = $('#cord'), path = cord.querySelector('path'), knob = cord.querySelector('circle');
    const n = 9, L = Math.min(104, innerHeight * 0.13), seg = L / (n - 1);
    const pts = Array.from({ length: n }, (_, i) => ({ x: 0, y: i * seg, px: 0, py: i * seg }));
    let drag = null, frame = 0, rest = 0, pulled = false;
    const render = () => {
      path.setAttribute('d', 'M' + pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L'));
      knob.setAttribute('cx', pts[n - 1].x); knob.setAttribute('cy', pts[n - 1].y);
    };
    const tick = () => {
      frame = 0;
      let moving = 0;
      for (let i = 1; i < n; i++) {
        const p = pts[i], vx = (p.x - p.px) * 0.985, vy = (p.y - p.py) * 0.985;
        p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + 0.55; moving += Math.abs(vx) + Math.abs(vy);
      }
      for (let k = 0; k < 14; k++) {
        if (drag) { pts[n - 1].x = drag.x; pts[n - 1].y = drag.y; }
        for (let i = 1; i < n; i++) {
          const a = pts[i - 1], b = pts[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - seg) / d / (i === 1 ? 1 : 2) * (drag ? 0.6 : 1);
          if (i > 1) { a.x += dx * f; a.y += dy * f; }
          b.x -= dx * f; b.y -= dy * f;
        }
      }
      render();
      rest = moving < 0.6 ? rest + 1 : 0;
      if (drag || rest < 40) frame = requestAnimationFrame(tick);
    };
    const wake = () => { rest = 0; if (!frame) frame = requestAnimationFrame(tick); };
    const pull = () => { const r = knob.getBoundingClientRect(); flip(r.left + r.width / 2, r.top + r.height / 2); find('cord'); };
    const grab = (e) => { const r = cord.getBoundingClientRect(); return { x: Math.max(-110, Math.min(110, e.clientX - r.left)), y: Math.min(280, e.clientY - r.top) }; };
    cord.addEventListener('pointerdown', (e) => { cord.setPointerCapture(e.pointerId); drag = grab(e); pulled = false; wake(); });
    cord.addEventListener('pointermove', (e) => { if (drag) { drag = grab(e); if (Math.hypot(drag.x, drag.y) > L + 34) pulled = true; } });
    const drop = () => { if (!drag) return; drag = null; wake(); if (pulled) pull(); };
    cord.addEventListener('pointerup', drop); cord.addEventListener('pointercancel', drop);
    cord.addEventListener('click', (e) => {                              // spustelėjus arba paspaudus Enter
      if (pulled) { pulled = false; return; }
      drag = { x: 0, y: L + 42 }; wake(); setTimeout(() => { drag = null; wake(); pull(); }, e.detail ? 130 : 200);
    });
    addEventListener('pointermove', (e) => {                             // pelė užkliudo virvutę
      if (drag || calm.matches || e.pointerType !== 'mouse') return;
      const r = cord.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (y < L + 20 && Math.abs(x) < 26 && Math.abs(e.movementX) > 1) { const i = Math.max(1, Math.min(n - 1, Math.round(y / seg))); pts[i].x += Math.max(-9, Math.min(9, e.movementX * 0.5)); wake(); }
    }, { passive: true });
    render(); if (!calm.matches) { pts[n - 1].px = -5; wake(); }
  }

  // ---------- 4. palaikyk lemputes ----------
  {
    let start = null, timer = 0;
    const cancel = () => { clearInterval(timer); if (start) Lights.pull(start.x, start.y, 0); start = null; };
    addEventListener('pointerdown', (e) => {
      if (isControl(e.target) || e.button > 0 || root.classList.contains('dark')) return;
      cancel(); start = { x: e.clientX, y: e.clientY, t: performance.now() };
      timer = setInterval(() => {
        const v = Math.min(1, (performance.now() - start.t - 350) / 1500);
        if (v > 0) Lights.pull(start.x, start.y, v * v);
        if (v >= 1) { const s = start; cancel(); Lights.blast(s.x, s.y); if (navigator.vibrate) navigator.vibrate(60); find('nova'); }
      }, 30);
    });
    addEventListener('pointermove', (e) => { if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 34) cancel(); }, { passive: true });
    for (const t of ['pointerup', 'pointercancel', 'blur']) addEventListener(t, cancel);
    $('.hero').addEventListener('contextmenu', (e) => { if (start && !isControl(e.target)) e.preventDefault(); });
  }

  // ---------- 5. logotipas penkis kartus: dingo elektra ----------
  let taps = [], darkTimer = 0;
  const torch = (e) => { root.style.setProperty('--mx', e.clientX + 'px'); root.style.setProperty('--my', e.clientY + 'px'); };
  function blackout() {
    if (root.classList.contains('dark')) return;
    torch({ clientX: mouse.x, clientY: mouse.y });
    root.classList.add('dark'); Lights.power(0.9); setSound(false);
    addEventListener('pointermove', torch, { passive: true }); addEventListener('pointerdown', torch, { passive: true });
    darkTimer = setTimeout(lightsOn, 45000);
    find('blackout');
  }
  function lightsOn() {
    if (!root.classList.contains('dark')) return;
    clearTimeout(darkTimer); root.classList.remove('dark'); Lights.power(1); Lights.wave(...mid(), 1.5);
    removeEventListener('pointermove', torch); removeEventListener('pointerdown', torch);
  }
  $('#brand').addEventListener('click', () => {
    if (root.classList.contains('dark')) { lightsOn(); taps = []; return; }
    const t = performance.now(); taps = [...taps.filter((v) => t - v < 2600), t];
    if (taps.length >= 5) { taps = []; blackout(); }
  });

  // ---------- 6. papurtyk ----------
  const drop = () => { Lights.fall(); find('shake'); };
  {
    let dir = 0, turns = [], seen = 0, last = 0;
    addEventListener('pointermove', (e) => {
      if (game || box.open || root.classList.contains('dark') || Math.abs(e.movementX) < 14) return;
      const d = Math.sign(e.movementX), t = performance.now();
      if (d !== dir) { dir = d; turns = [...turns.filter((v) => t - v < 1100), t]; if (turns.length >= 7) { turns = []; drop(); } }
    }, { passive: true });
    if (window.DeviceMotionEvent && !DeviceMotionEvent.requestPermission) addEventListener('devicemotion', (e) => {
      const a = e.accelerationIncludingGravity; if (!a || a.x === null) return;
      const t = performance.now(), g = Math.hypot(a.x, a.y, a.z);
      if (Math.abs(g - 9.8) > 13) { if (t - last > 1200) seen = 0; last = t; if (++seen >= 5) { seen = 0; drop(); } }
    });
  }

  // ---------- 7. ramybė ir 8. sugrįžimas ----------
  {
    let idle = 0, asleep = false, left = 0;
    const nap = () => {
      if (document.hidden || Stage.busy || Sound.on || game || box.open || $('#puzzle').open || root.classList.contains('dark')) { wake(); return; }
      asleep = true; Lights.power(0.55); Lights.speed(0.35); Stage.play('say', 'z z z', { hold: 0, dur: 3, mode: 'sleep' });
    };
    const wake = () => {
      clearTimeout(idle); idle = setTimeout(nap, 60000);
      if (!asleep) return;
      asleep = false; Lights.power(1); Lights.speed(1); Stage.release(); Lights.wave(mouse.x, mouse.y, 1.3); find('sleep');
    };
    for (const t of ['pointermove', 'pointerdown', 'keydown', 'scroll', 'touchstart']) addEventListener(t, wake, { passive: true });
    wake();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { left = performance.now(); document.title = '○ ' + SITE.studio; return; }
      document.title = '● ' + SITE.studio; setTimeout(() => { document.title = SITE.studio; }, 2500);
      if (left && performance.now() - left > 2500) { Lights.wave(...mid(), 1.5); find('away'); }
    });
  }

  // ---------- 9. gyvatėlė ant lempučių sienos ----------
  let game = null;
  const panel = $('#game'), score = $('#score');
  const DIRS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
  function snake() {
    if (game) return;
    if (box.open) box.close();
    find('snake');
    const { cols, rows } = Lights.size, gw = Math.floor((cols - 2) / 3), gh = Math.floor((rows - 2) / 3);
    const ox = 1 + Math.floor((cols - 2 - gw * 3) / 2), oy = 1 + Math.floor((rows - 2 - gh * 3) / 2);
    const cells = new Float32Array(gw * gh);
    panel.hidden = false; clearTimeout(skyTimer); Lights.ambient(''); Lights.hand(mouse.x, mouse.y, false);
    const fresh = () => {
      const y = gh >> 1, x = gw >> 1;
      Object.assign(game, { body: [[x, y], [x - 1, y], [x - 2, y], [x - 3, y]], dir: [1, 0], next: [], over: false, points: 0 });
      score.textContent = 0; food();
      Stage.play('board', undefined, { hold: 0, dur: 0.8, mode: 'play' });
      clearTimeout(game.timer); game.timer = setTimeout(tick, 700); show();
    };
    const food = () => { do { game.food = [Math.floor(Math.random() * gw), 2 + Math.floor(Math.random() * (gh - 3))]; } while (game.body.some(([x, y]) => x === game.food[0] && y === game.food[1])); };
    const show = () => {
      cells.fill(0);
      game.body.forEach(([x, y], i) => { cells[y * gw + x] = i ? 0.95 - 0.5 * (i / game.body.length) : 1; });
      cells[game.food[1] * gw + game.food[0]] = 2;
      Lights.board((k, j) => {
        const u = k - ox, v = j - oy;
        if (u < 0 || v < 0 || u >= gw * 3 || v >= gh * 3 || u % 3 === 2 || v % 3 === 2) return 0;
        return cells[Math.floor(v / 3) * gw + Math.floor(u / 3)];
      });
    };
    const tick = () => {
      if (game.next.length) game.dir = game.next.shift();
      const [hx, hy] = game.body[0], head = [(hx + game.dir[0] + gw) % gw, (hy + game.dir[1] + gh) % gh];
      const eat = head[0] === game.food[0] && head[1] === game.food[1];
      if (!eat) game.body.pop();
      if (game.body.some(([x, y]) => x === head[0] && y === head[1])) { over(); return; }
      game.body.unshift(head);
      if (eat) {
        score.textContent = ++game.points; food(); if (Sound.on) Sound.tone(1 + (game.points % 8));
        Lights.wave((ox + head[0] * 3) * innerWidth / cols, (oy + head[1] * 3) * innerHeight / rows, 0.8);
      }
      show(); game.timer = setTimeout(tick, Math.max(62, 128 - game.points * 3));
    };
    const over = () => {
      const best = Math.max(game.points, +store.get('snake') || 0); store.set('snake', best);
      score.textContent = `${game.points} / ${best}`;
      game.over = performance.now(); Lights.blast(...mid());
      game.timer = setTimeout(() => Stage.play('say', String(game.points), { hold: 0, dur: 1.4, mode: 'play' }), 500);
    };
    const turn = (d) => {
      if (game.over) { if (performance.now() - game.over > 900) fresh(); return; }
      const l = game.next[game.next.length - 1] || game.dir;
      if (d && game.next.length < 3 && (d[0] !== -l[0] || d[1] !== -l[1]) && (d[0] !== l[0] || d[1] !== l[1])) game.next.push(d);
    };
    let from = null;
    game = {
      keys: (e) => { const d = DIRS[e.key.length === 1 ? e.key.toLowerCase() : e.key]; if (d || e.key === ' ' || e.key === 'Enter') { if (e.target === $('#quit') && !d) return; e.preventDefault(); turn(d); } },
      down: (e) => { from = [e.clientX, e.clientY]; if (game.over) turn(); },
      move: (e) => {
        if (!from) return;
        const x = e.clientX - from[0], y = e.clientY - from[1];
        if (Math.hypot(x, y) > 22) { from = [e.clientX, e.clientY]; turn(Math.abs(x) > Math.abs(y) ? [Math.sign(x), 0] : [0, Math.sign(y)]); }
      },
      up: () => { from = null; },
    };
    addEventListener('keydown', game.keys); panel.addEventListener('pointerdown', game.down); panel.addEventListener('pointermove', game.move); panel.addEventListener('pointerup', game.up);
    fresh();
  }
  function endGame() {
    if (!game) return;
    clearTimeout(game.timer);
    removeEventListener('keydown', game.keys); panel.removeEventListener('pointerdown', game.down); panel.removeEventListener('pointermove', game.move); panel.removeEventListener('pointerup', game.up);
    game = null; panel.hidden = true; Lights.ambient(sky); Stage.release();
  }
  $('#quit').addEventListener('click', endGame);

  // ---------- 11. Morzė apačioje ir lempučių galvosūkis ----------
  {
    const MORSE = '.-.. --- --. .. -.-.', talk = row.children[IDS.indexOf('logic')], beats = [];   // L O G I C
    for (const letter of MORSE.split(' ')) { for (const c of letter) beats.push(...(c === '.' ? [1] : [1, 1, 1]), 0); beats.push(0, 0); }
    beats.push(0, 0, 0, 0, 0, 0);
    let i = 0, timer = 0;
    new IntersectionObserver(([e]) => {
      clearInterval(timer); talk.classList.remove('talk');
      if (e.isIntersecting) { i = 0; timer = setInterval(() => { talk.classList.toggle('talk', !!beats[i]); i = (i + 1) % beats.length; }, 210); }
    }).observe(row);
  }
  const grid = $('#cells');
  grid.replaceChildren(...Array.from({ length: 25 }, (_, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('aria-label', `${(i % 5) + 1}, ${Math.floor(i / 5) + 1}`); b.setAttribute('aria-pressed', 'true');
    b.addEventListener('click', () => { press(i); if ([...grid.children].every((c) => c.getAttribute('aria-pressed') === 'true')) solved(); });
    return b;
  }));
  function press(i) {
    const x = i % 5, y = Math.floor(i / 5);
    for (const [u, v] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const c = x + u >= 0 && x + u < 5 && y + v >= 0 && y + v < 5 && grid.children[(y + v) * 5 + x + u];
      if (c) c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'));
    }
  }
  function puzzle() {
    if (box.open) box.close();
    if (Stage.busy) Stage.release();
    [...grid.children].forEach((c) => c.setAttribute('aria-pressed', 'true'));
    const picks = new Set(); while (picks.size < 5) picks.add(Math.floor(Math.random() * 25));     // visada išsprendžiama per 5 paspaudimus
    picks.forEach(press);
    $('#puzzle').showModal();
  }
  function solved() {
    setTimeout(() => { $('#puzzle').close(); Stage.play('say', 'LOGIC!', { hold: 4 }); fireworks(5, true); find('logic'); }, 500);
  }

  // ---------- 12. diskoteka ----------
  let dance = null;
  function party() {
    if (!dance) dance = { sound: Sound.on, fx: Lights.fx };
    clearTimeout(dance.timer); setSound(true, true); setFx('rainbow', false); Lights.speed(1.7);
    Stage.play('ball', undefined, { hold: 16 }); find('disco');
    dance.timer = setTimeout(goHome, 17000);
  }
  function goHome() {
    if (!dance) return;
    clearTimeout(dance.timer); Lights.speed(1); setFx(dance.fx, false); setSound(dance.sound); dance = null;
  }

  // ---------- 13. gravitacija ----------
  let falling = null;
  function gravity() {
    if (falling || calm.matches) { find('gravity'); return; }
    if (box.open) box.close();
    if (Stage.busy) Stage.release();
    Lights.fall(); find('gravity');
    const floor = innerHeight;
    const things = $$('.brand, nav a, #sound, .lang, .lead h1, .lead p, .fx button, .hint, .name span, .big, .files > *, .text .note, .tilt, .shot figcaption, .phones img, .steps li.on > *, .install h2, .ways li, .row i, .small p')
      .map((el) => ({ el, r: el.getBoundingClientRect() })).filter(({ r }) => r.width && r.bottom > 0 && r.top < floor)
      .map(({ el, r }) => ({ el, r, x: 0, y: 0, a: 0, vx: (Math.random() - 0.5) * 260, vy: -Math.random() * 260, va: (Math.random() - 0.5) * 110, wait: Math.random() * 0.5 }));
    things.forEach((o) => { o.el.style.transition = 'none'; o.el.classList.add('falling'); });
    const kick = (e) => things.forEach((o) => {
      const dx = o.r.left + o.x + o.r.width / 2 - e.clientX, dy = o.r.top + o.y + o.r.height / 2 - e.clientY, d = Math.hypot(dx, dy);
      if (d < 260) { o.vx += (dx / (d + 1)) * 700; o.vy -= 900 * (1 - d / 300); o.va += dx; }
    });
    let last = performance.now(); const began = last;
    const tick = (now) => {
      if (!falling) return;
      const dt = Math.min(0.033, (now - last) / 1000); last = now;
      for (const o of things) {
        if ((o.wait -= dt) > 0) continue;
        o.vy += 2300 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.a += o.va * dt;
        const lean = Math.abs(Math.sin((o.a * Math.PI) / 180)), half = (o.r.height * (1 - lean) + Math.min(o.r.width, 400) * lean) / 2, low = floor - half - (o.r.top + o.r.height / 2);
        if (o.y > low) { o.y = low; o.vy *= -0.42; o.vx *= 0.8; o.va = o.va * 0.55 - (Math.abs(o.vy) < 60 ? o.a * 0.6 : 0); if (Math.abs(o.vy) < 40) o.vy = 0; }
        if (o.r.left + o.x < 0) { o.x = -o.r.left; o.vx = Math.abs(o.vx) * 0.6; }
        if (o.r.right + o.x > innerWidth && o.r.width < innerWidth) { o.x = innerWidth - o.r.right; o.vx = -Math.abs(o.vx) * 0.6; }
        o.el.style.transform = `translate(${o.x.toFixed(1)}px, ${o.y.toFixed(1)}px) rotate(${o.a.toFixed(1)}deg)`;
      }
      if (now - began > 9000) land(); else requestAnimationFrame(tick);
    };
    falling = { things, kick };
    addEventListener('pointerdown', kick); addEventListener('scroll', land, { once: true });
    requestAnimationFrame(tick);
  }
  function land() {
    if (!falling) return;
    const { things, kick } = falling; falling = null;
    removeEventListener('pointerdown', kick); removeEventListener('scroll', land);
    things.forEach(({ el }) => { el.style.transition = 'transform 1.1s cubic-bezier(.2,.9,.2,1)'; el.style.transform = ''; });
    setTimeout(() => things.forEach(({ el }) => { el.style.transition = ''; el.classList.remove('falling'); }), 1150);
  }

  // ---------- 14. laikrodis ----------
  const hhmm = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const clock = () => { Stage.play('say', hhmm(), { hold: 6 }); find('clock'); };
  $('#year').addEventListener('click', clock);

  // ---------- 15. naktis, šventės ir orai ----------
  let sky = '', skyTimer = 0;
  function weather(name) {
    clearTimeout(skyTimer);
    if (Stage.busy) Stage.release();
    Lights.ambient(name); skyTimer = setTimeout(() => Lights.ambient(sky), 25000);
  }
  {
    const d = new Date(), h = d.getHours(), day = d.getDate(), month = d.getMonth() + 1;
    if (month === 12 && day >= 24 && day <= 26) sky = 'snow';
    if (h < 5) { sky = 'stars'; setTimeout(find, 5000, 'night'); }
    Lights.ambient(sky);
    if (month === 1 && day === 1) setTimeout(() => { Stage.play('say', String(d.getFullYear()), { hold: 5 }); fireworks(12, true); }, 2600);
  }

  // ---------- nuoroda su žinute: purelogic.fun/#say=labas ----------
  const message = () => {
    const m = /^#say=(.+)/.exec(location.hash);
    if (!m) return;
    try { const t = decodeURIComponent(m[1]).slice(0, 18).trim(); if (t) Stage.play('say', t, { hold: 5, dur: 2 }); } catch (e) { /* sugadinta nuoroda */ }
  };
  message(); addEventListener('hashchange', message);

  // ---------- tiems, kurie atsidaro konsolę ----------
  window.light = (text = 'hello') => { if (!cast(String(text))) say(String(text)); return tally(); };
  console.log('%c● ● ●  Pure Logic', 'font: 700 22px monospace; color: #4fe3c1');
  console.log("You found the switchboard. Try  light('hello')  or  light('disco')");
}
