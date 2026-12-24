// ============================================================================
// Kalbos, atsisiuntimo mygtukai ir lempučių iškaba
// ============================================================================
{
  const $$ = (s) => [...document.querySelectorAll(s)];

  // ---------- kalbos ----------
  // Angliški tekstai yra pačiame index.html, kitos kalbos – languages.js
  const english = {};
  $$('[data-t]').forEach((el) => { english[el.dataset.t] = el.textContent; });

  const texts = (code) => {
    if (code === 'en' || !LANGUAGES[code]) return english;
    const lines = LANGUAGES[code].text.trim().split('\n');
    return Object.fromEntries(TEXT_KEYS.map((k, i) => [k, lines[i] || english[k]]));
  };

  const remember = (code) => { try { localStorage.setItem('lang', code); } catch (e) { /* naršyklė neleidžia saugoti */ } };
  const remembered = () => { try { return localStorage.getItem('lang'); } catch (e) { return null; } };

  const select = document.getElementById('lang');
  select.replaceChildren(...Object.entries(LANGUAGES).map(([code, l]) => new Option(l.name, code)));

  function setLanguage(code) {
    if (!LANGUAGES[code]) code = 'en';
    const t = texts(code);
    const root = document.documentElement;
    root.lang = code;
    root.dir = code === 'ar' ? 'rtl' : 'ltr';
    $$('[data-t]').forEach((el) => { el.textContent = t[el.dataset.t].replace('{studio}', SITE.studio); });
    $$('[data-app]').forEach((box) => drawFiles(box, t));
    select.value = code;
  }

  // ---------- atsisiuntimo mygtukai ----------
  function drawFiles(box, t) {
    const app = box.dataset.app;
    if (!SITE.downloadsReady) {
      const systems = [...new Set(SITE.downloads[app].map((d) => d.system))];
      box.replaceChildren(...systems.map((system) => {
        const p = document.createElement('p'), name = document.createElement('b'), info = document.createElement('small');
        name.textContent = system; info.textContent = t.soon;
        p.append(name, info);
        return p;
      }));
      return;
    }
    box.replaceChildren(...SITE.downloads[app].map((d) => {
      const a = document.createElement('a');
      const name = document.createElement('b');
      const info = document.createElement('small');
      const note = d.note === 'setup' ? t.setup : d.note === 'portable' ? t.portable : d.note;
      name.textContent = d.system;
      info.textContent = `${note}, ${d.mb}\u00a0MB`;
      a.href = 'downloads/' + encodeURIComponent(d.file);
      a.download = d.file;
      a.setAttribute('aria-label', `${t.download}: ${app === 'soundz' ? 'SoundZ' : 'Lumiqo'}, ${d.system}, ${note}, ${d.mb} MB`);
      a.append(name, info);
      return a;
    }));
  }

  document.title = SITE.studio;
  $$('#install, nav a[href="#install"]').forEach((el) => { el.hidden = !SITE.downloadsReady; });
  $$('[data-studio]').forEach((el) => { el.textContent = SITE.studio; });
  document.getElementById('year').textContent = Math.max(2026, new Date().getFullYear());
  select.addEventListener('change', () => { setLanguage(select.value); remember(select.value); });
  setLanguage(remembered() || 'en');   // pirmą kartą visada angliškai

  // ---------- lempučių iškaba ----------
  const cv = document.getElementById('sign');
  const x = cv.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const PALETTES = {
    aurora: ['#4fe3c1', '#36d69a', '#3fb6e8', '#4c8dff', '#4fe3c1'],
    candy: ['#ff3b4e', '#ffffff'],
    fire: ['#d92414', '#ff5a1f', '#ff9a2e', '#ffd76a'],
    rainbow: ['#ff4a4a', '#ffb13d', '#f4ec4a', '#4fe07a', '#42c4ff', '#4c74ff', '#ff5fc0', '#ff4a4a'],
  };
  const SHADES = 40;
  let w = 0, h = 0, step = 12, cols = 0, rows = 0, mask = [], off = null, sprites = [], fx = 'aurora';
  let waves = [], hand = null, visible = true, frame = 0, last = 0;

  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  function shade(list, p) {
    const f = Math.min(0.9999, Math.max(0, p)) * (list.length - 1), i = Math.floor(f), a = rgb(list[i]), b = rgb(list[i + 1]);
    return a.map((v, k) => Math.round(v + (b[k] - v) * (f - i)));
  }

  function makeSprites() {
    const dpr = Math.min(devicePixelRatio || 1, 2), size = Math.ceil(step * 2.4 * dpr);
    sprites = Array.from({ length: SHADES }, (_, i) => {
      const s = document.createElement('canvas');
      s.width = s.height = size;
      const g = s.getContext('2d'), c = shade(PALETTES[fx], i / (SHADES - 1)), m = size / 2;
      const glow = g.createRadialGradient(m, m, 0, m, m, m);
      glow.addColorStop(0, `rgba(${c},.55)`); glow.addColorStop(0.45, `rgba(${c},.16)`); glow.addColorStop(1, `rgba(${c},0)`);
      g.fillStyle = glow; g.fillRect(0, 0, size, size);
      g.fillStyle = `rgb(${c})`; g.beginPath(); g.arc(m, m, step * 0.31 * dpr, 0, 7); g.fill();
      g.fillStyle = `rgba(${c.map((v) => Math.round(v + (255 - v) * 0.65))},.9)`; g.beginPath(); g.arc(m, m, step * 0.15 * dpr, 0, 7); g.fill();
      return s;
    });
  }

  function layout() {
    w = cv.clientWidth; h = cv.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = w * dpr; cv.height = h * dpr;
    step = w < 600 ? 6.5 : w < 1000 ? 10 : 12.5;
    cols = Math.ceil(w / step); rows = Math.floor(h / step);

    // Žodis nupiešiamas mažame paveikslėlyje ir paverčiamas lempučių tinkleliu
    const k = 4, m = document.createElement('canvas');
    m.width = cols * k; m.height = rows * k;
    const g = m.getContext('2d', { willReadFrequently: true });
    const font = (px) => { g.font = `800 ${px}px Rubik, "Segoe UI Black", "Arial Black", sans-serif`; };
    font(100);
    // Viena eilutė arba po žodį eilutėje: imame tą variantą, kurio raidės didesnės
    const GAP = 14, words = SITE.sign.split(' ');
    const best = [[SITE.sign], words].map((lines) => {
      const ms = lines.map((s) => g.measureText(s));
      const tall = ms.reduce((sum, b) => sum + b.actualBoundingBoxAscent + b.actualBoundingBoxDescent, GAP * (lines.length - 1));
      return { lines, tall, px: Math.min((m.width * 0.88) / Math.max(...ms.map((b) => b.width)), (m.height * 0.84) / tall) * 100 };
    }).reduce((a, b) => (b.px > a.px ? b : a));
    font(best.px);
    let y = (m.height - (best.tall * best.px) / 100) / 2;
    for (const s of best.lines) {
      const r = g.measureText(s);
      g.fillText(s, (m.width - r.width) / 2, y + r.actualBoundingBoxAscent);
      y += r.actualBoundingBoxAscent + r.actualBoundingBoxDescent + (GAP * best.px) / 100;
    }
    const d = g.getImageData(0, 0, m.width, m.height).data;
    mask = new Uint8Array(cols * rows);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      let sum = 0;
      for (let v = 0; v < k; v++) for (let u = 0; u < k; u++) sum += d[((j * k + v) * m.width + i * k + u) * 4 + 3];
      mask[j * cols + i] = sum / (k * k) > 115 ? 1 : 0;
    }

    // Nedegančios lemputės
    off = document.createElement('canvas'); off.width = cv.width; off.height = cv.height;
    const o = off.getContext('2d'); o.scale(dpr, dpr); o.fillStyle = '#171c2f';
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { o.beginPath(); o.arc((i + 0.5) * step, (j + 0.5) * step, step * 0.2, 0, 7); o.fill(); }
    makeSprites();
    paint(calm.matches ? 2 : performance.now() / 1000);
  }

  function colour(i, j, t) {
    if (fx === 'candy') return ((((i + j - t * 5) % 12) + 12) % 12) < 6 ? 0 : 1;
    if (fx === 'fire') return 0.95 - (1 - j / rows) * 0.75 + 0.22 * Math.sin(i * 0.5 + t * 4) * Math.sin(j * 0.4 + t * 6 + i);
    if (fx === 'rainbow') return (((i / cols) * 1.1 + j * 0.012 - t * 0.12) % 1 + 1) % 1;
    return 0.5 + 0.5 * Math.sin(i * 0.07 + j * 0.11 + t * 0.6 + Math.sin(i * 0.035 - t * 0.35) * 2);
  }

  function paint(t) {
    if (!off) return;
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, cv.width, cv.height);
    x.drawImage(off, 0, 0);
    const dpr = cv.width / w, size = step * 2.4 * dpr;
    x.globalCompositeOperation = 'lighter';
    waves = waves.filter((v) => t - v.t < 1.8);
    for (let i = 0; i < cols; i++) {
      const loud = 0.5 + 0.28 * Math.sin(i * 0.23 + t * 2.1) + 0.22 * Math.sin(i * 0.61 - t * 3.3);
      const top = rows - loud * rows * 0.62;
      for (let j = 0; j < rows; j++) {
        let a = mask[j * cols + i] ? 0.74 + 0.26 * loud : j > top ? 0.15 : 0;
        for (const v of waves) {
          const age = t - v.t, d = Math.abs(Math.hypot(i - v.i, j - v.j) - age * 34);
          if (d < 3) a += (1 - d / 3) * (1 - age / 1.8) * 0.8;
        }
        if (hand) { const d = Math.hypot(i - hand.i, j - hand.j); if (d < 5) a += (1 - d / 5) * 0.55; }
        if (a < 0.02) continue;
        x.globalAlpha = Math.min(1, a);
        const s = sprites[Math.min(SHADES - 1, Math.max(0, Math.round(colour(i, j, t) * (SHADES - 1))))];
        x.drawImage(s, (i + 0.5) * step * dpr - size / 2, (j + 0.5) * step * dpr - size / 2, size, size);
      }
    }
  }

  function loop(now) {
    frame = 0;
    if (now - last > 30) { last = now; paint(now / 1000); }
    run();
  }
  function run() { if (!frame && visible && !document.hidden && !calm.matches) frame = requestAnimationFrame(loop); }

  const cell = (e) => { const r = cv.getBoundingClientRect(); return { i: (e.clientX - r.left) / step, j: (e.clientY - r.top) / step }; };
  cv.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') hand = cell(e); });
  cv.addEventListener('pointerleave', () => { hand = null; });
  cv.addEventListener('pointerdown', (e) => { if (!calm.matches) waves.push({ ...cell(e), t: performance.now() / 1000 }); });

  const buttons = $$('#fx button');
  buttons.forEach((b) => {
    const dots = b.querySelectorAll('i'), p = PALETTES[b.dataset.fx];
    dots.forEach((d, i) => { d.style.background = `rgb(${shade(p, b.dataset.fx === 'candy' ? i % 2 : [0.05, 0.45, 0.7][i])})`; });
    b.addEventListener('click', () => {
      fx = b.dataset.fx;
      buttons.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
      makeSprites();
      if (calm.matches) paint(2); else waves.push({ i: cols / 2, j: rows / 2, t: performance.now() / 1000 });
    });
  });

  new ResizeObserver(layout).observe(cv);
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; run(); }).observe(cv);
  document.addEventListener('visibilitychange', run);
  calm.addEventListener('change', () => { if (calm.matches) paint(2); run(); });
  if (document.fonts && document.fonts.load) document.fonts.load('800 40px Rubik', SITE.sign).then(layout, () => {});
  run();
}
