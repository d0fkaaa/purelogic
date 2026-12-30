// ============================================================================
// LEMPUČIŲ GRANDINĖ pradžios ekrano apačioje – vienintelė „Pure Logic“ temos vieta puslapyje.
// Atidarius svetainę lemputės susirenka į logotipą, jis virsta įprastu, o jos grįžta į eilę.
// Lemputės visada baltos (šviesiame fone juodos), niekada spalvotos.
// ============================================================================
const Strand = (() => {
  const cv = $('#strand'), bar = cv.parentElement, logo = bar.querySelector('.logo'), bulb = $('#bulb'), hero = bar.parentElement, g = cv.getContext('2d'), calm = Lights.calm;
  const LIFT = 130, DEEP = 14;                              // kiek drobė pakyla virš juostos; kiek lemputės nutolusios nuo juostos krašto
  let W = 0, H = 0, dots = [], marks = [], cx = 0, hillH = 0, hillW = 0, loose = -1, waves = [], hand = { x: 0, k: 0, to: 0 }, frame = 0, last = 0, T = 0, seen = true, born = calm.matches ? 9 : 0, ink = [];

  const ease = (v) => { v = Math.min(1, Math.max(0, v)); return v < 0.5 ? 4 * v ** 3 : 1 - (2 - 2 * v) ** 3 / 2; };
  const top = (x) => { const u = Math.min(1, Math.abs(x - cx) / hillW); return LIFT - hillH * (0.5 + 0.5 * Math.cos(u * Math.PI)); };

  function resize() {
    const w = bar.clientWidth, h = bar.clientHeight + LIFT, dpr = Math.min(2, devicePixelRatio || 1);
    if (!w) return;
    W = w; H = h; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.height = h + 'px';
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const small = w < 700, gap = small ? 9.5 : 11.5;
    cx = w / 2; hillH = small ? 58 : 76; hillW = small ? 104 : 168;
    // lemputės vienodu atstumu palei kraštą
    dots = []; let run = gap, px = -20, py = top(-20) + DEEP;
    for (let x = -20; x <= w + 20; x += 0.5) {
      const slope = top(x + 0.5) - top(x - 0.5), n = Math.hypot(1, slope), nx = slope / n, ny = -1 / n, X = x - nx * DEEP, Y = top(x) - ny * DEEP;
      run += Math.hypot(X - px, Y - py); px = X; py = Y;
      if (run >= gap) { run = 0; dots.push({ x: X, y: Y, nx, ny, r: Math.random() }); }
    }
    loose = dots.findIndex((d) => d.x > w * (small ? 0.89 : 0.84));
    if (loose > 0) { bulb.style.left = dots[loose].x + 'px'; bulb.style.top = dots[loose].y - LIFT + 'px'; }
    // logotipo taškai: linija ir po vieną eilę iš abiejų jos pusių
    const path = logo.querySelector('path'), long = path.getTotalLength(), box = logo.getBoundingClientRect(), at = cv.getBoundingClientRect(), k = box.width / 100;
    marks = [];
    for (let s = 0; s <= long; s += 3.6 / k) {
      const a = path.getPointAtLength(s), b = path.getPointAtLength(Math.min(long, s + 0.5)), c = path.getPointAtLength(Math.max(0, s - 0.5)), m = Math.hypot(b.x - c.x, b.y - c.y) || 1;
      for (const o of [-6.2, 0, 6.2]) {
        const from = dots[Math.floor(Math.random() * dots.length)];
        marks.push({ x: box.left - at.left + (a.x - ((b.y - c.y) / m) * o) * k, y: box.top - at.top + (a.y + ((b.x - c.x) / m) * o) * k, fx: from.x, fy: from.y, wait: Math.random() * 0.4 });
      }
    }
  }
  const dot = (x, y, r, b) => {
    if (b > 0.5) { g.globalAlpha = (b - 0.5) * 0.36; g.beginPath(); g.arc(x, y, r * 3.1, 0, 7); g.fill(); }
    g.globalAlpha = Math.min(1, b); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  };
  function paint() {
    if (!W) return;
    g.clearRect(0, 0, W, H);
    g.globalAlpha = 1; g.fillStyle = ink[0]; g.beginPath(); g.moveTo(cx - hillW, LIFT + 1);
    for (let x = cx - hillW; x <= cx + hillW; x += 2) g.lineTo(x, top(x));
    g.lineTo(cx + hillW, LIFT + 1); g.fill();
    g.fillStyle = ink[1];
    const size = W < 700 ? 1.9 : 2.2;
    dots.forEach((d, i) => {
      if (i === loose) return;
      const far = Math.abs(d.x - cx), on = ease((born - 1.35 - (far / W) * 1.1) / 0.5);
      if (!on) return;
      let up = hand.k * Math.exp(-(((d.x - hand.x) / 46) ** 2)) * 11, b = 0.42 + 0.34 * Math.max(0, Math.sin(d.x * 0.011 - T * 0.9)) ** 3 + up * 0.05;
      up += Math.sin(d.x * 0.014 + T * 0.8) * 1.6;
      for (const w of waves) { const e = Math.exp(-(((Math.abs(d.x - w.x) - w.age * 620) / 44) ** 2)) * w.k * Math.max(0, 1 - w.age / 1.8); up += e * 15; b += e * 0.7; }
      dot(d.x + d.nx * up, d.y + d.ny * up, size, b * on);
    });
    if (born < 2.2) {                                       // lemputės skrenda į logotipą, o jis jas pakeičia
      const gone = ease((born - 1.45) / 0.35);
      for (const m of marks) { const v = ease((born - 0.1 - m.wait) / 0.85), bow = Math.sin(v * Math.PI) * -46; dot(m.fx + (m.x - m.fx) * v, m.fy + (m.y - m.fy) * v + bow, 1.5, (1 - gone) * Math.min(1, born * 5)); }
    }
    logo.style.opacity = ease((born - 1.25) / 0.35);
    g.globalAlpha = 1;
  }
  function loop(ms) {
    frame = 0; const dt = Math.min(0.05, (ms - last) / 1000 || 0.016); last = ms; T += dt; if (born < 9) born += dt;
    hand.k += (hand.to - hand.k) * (1 - 0.88 ** (dt * 60));
    waves.forEach((w) => { w.age += dt; }); waves = waves.filter((w) => w.age < 1.8);
    paint(); run();
  }
  function run() { if (!frame && seen && !document.hidden && !calm.matches) { last = performance.now(); frame = requestAnimationFrame(loop); } }
  function colours() { const s = getComputedStyle(root); ink = [s.getPropertyValue('--bg').trim(), s.getPropertyValue('--text').trim()]; paint(); }

  new ResizeObserver(() => { resize(); paint(); }).observe(bar);
  new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; if (seen) run(); }).observe(hero);
  document.addEventListener('visibilitychange', run);
  calm.addEventListener('change', () => { born = 9; paint(); run(); });
  addEventListener('day', colours);
  // ranka pakelia lemputes, paspaudimas paleidžia bangą
  const near = (e) => { const r = bar.getBoundingClientRect(); return e.clientY > r.top - 90 && e.clientY < r.bottom; };
  hero.addEventListener('pointermove', (e) => { hand.x = e.clientX; hand.to = near(e) ? 1 : 0; }, { passive: true });
  hero.addEventListener('pointerdown', (e) => { waves.push({ x: e.clientX, age: 0, k: near(e) ? 1 : 0.6 }); }, { passive: true });
  for (const t of ['pointerleave', 'pointerup', 'pointercancel']) hero.addEventListener(t, (e) => { if (t === 'pointerleave' || e.pointerType !== 'mouse') hand.to = 0; });
  resize(); colours(); run();
  return { wave(x = W / 2) { waves.push({ x, age: 0, k: 1 }); } };
})();
