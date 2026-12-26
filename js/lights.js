// ============================================================================
// LEMPUTĖS. Viena siena iš ~12000 lempučių (telefone ~7000) už viso puslapio (WebGL).
// Lemputės visada lieka savo vietose sienoje: žodžiai ir figūros atsiranda tik
// keičiant jų ryškumą. Siena reaguoja į pelę, prisilietimus ir paslaptis.
// ============================================================================
const Lights = (() => {
  const cv = document.getElementById('lights');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  const WAVES = 6, TAU = Math.PI * 2;

  // mono – pradinė juodai balta tema (dienos režime lemputės juodos), kitos – spalvų režimui
  const PALETTES = {
    mono: { style: 0, css: ['', ''], stops: ['#dcdcdc', '#ffffff', '#c4c4c4', '#ffffff', '#dcdcdc'], day: ['#2a2a2a', '#0a0a0a', '#3a3a3a', '#0a0a0a', '#2a2a2a'] },
    aurora: { style: 0, css: ['#4fe3c1', '#6d8bff'], stops: ['#4fe3c1', '#36d69a', '#3fb6e8', '#5b7cff', '#b48cff'] },
    candy: { style: 1, css: ['#ff4a5c', '#ffffff'], stops: ['#ff3b4e', '#ff3b4e', '#ffffff', '#ffffff', '#ffffff'], day: ['#e8253a', '#e8253a', '#f2b3ba', '#f2b3ba', '#f2b3ba'] },
    fire: { style: 2, css: ['#ff6a2a', '#ffc04a'], stops: ['#c81e12', '#ff4a1c', '#ff8a2a', '#ffc04a', '#ffe9a8'] },
    rainbow: { style: 3, css: ['#ff5f9e', '#5b9bff'], stops: ['#ff4a5e', '#ffc23d', '#4fe07a', '#4c8dff', '#ff4a5e'] },
    gold: { style: 0, css: ['#ffcf5c', '#fff0c2'], stops: ['#c47d17', '#f0ad32', '#ffd36b', '#fff0c2', '#ffd36b'] },
  };
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smooth = (v) => v * v * (3 - 2 * v);
  let beat60 = 1;                                         // kiek 1/60 s kadrų praėjo: efektai vienodi 60 ir 240 Hz ekranuose
  const soft = (k) => 1 - Math.pow(1 - k, beat60);

  // ---------- šešėliuotojai ----------
  const VERT = `
precision highp float;
attribute vec4 a, r;      // ankstesnė vieta bei ryškumas; atsitiktiniai skaičiai
attribute vec2 w, g;      // vieta sienoje pikseliais ir nuo 0 iki 1
attribute float b;        // naujas ryškumas
uniform vec2 uView, uEye;
uniform float uDpr, uT, uMix, uStep, uStyle, uFall, uFly;
uniform mediump float uPower, uDay;
uniform vec3 uFrom;
uniform vec4 uHand, uBlast, uPull;
uniform vec4 uWave[${WAVES}];
uniform vec2 uAmb;
uniform vec3 uPal[5];
varying vec3 vC;
varying float vB;

vec3 pal(float c) {
  float f = clamp(c, 0., .9999) * 4.;
  int i = int(f);
  float k = fract(f);
  if (i == 0) return mix(uPal[0], uPal[1], k);
  if (i == 1) return mix(uPal[1], uPal[2], k);
  if (i == 2) return mix(uPal[2], uPal[3], k);
  return mix(uPal[3], uPal[4], k);
}
float hash(float x) { return fract(sin(x * 913.7) * 4375.5); }

void main() {
  float late = min(1., length(w - uFrom.xy) / uFrom.z) * .6 + r.x * .4;
  float d = clamp(uMix * 1.6 - late * .6, 0., 1.);
  d = d * d * (3. - 2. * d);
  float turn = sin(d * 3.14159);
  vec3 p = mix(a.xyz, vec3(w, 0.), d);
  p += (r.yzw - .5) * vec3(240., 240., 460.) * turn * uFly;     // tik atsidarant puslapiui
  p.z += abs(b - a.w) * turn * 46.;
  float br = mix(a.w, b, d);
  float white = clamp(br - 1., 0., 1.);
  br = min(br, 1.);

  // rami sienos šviesa, sniegas, lietus, žvaigždės
  float dim = 1. - smoothstep(.04, .3, br);
  float glow = sin(p.x * .0052 + uT * .31) * sin(p.y * .0071 - uT * .23) * .5 + .5;
  br += dim * glow * glow * glow * .13;
  float h = hash(g.x + .13);
  if (uAmb.x > 2.5) {
    br += dim * uAmb.y * step(.955, r.y) * pow(.5 + .5 * sin(uT * (.6 + r.z * 1.8) + r.w * 6.28), 3.) * .95;
  } else if (uAmb.x > 1.5) {
    float f = fract(g.y * 1.3 + uT * (.16 + .3 * h) + h * 7.);
    br += dim * uAmb.y * pow(1. - f, 7.) * .9;
    white = max(white, dim * uAmb.y * step(f, .02));
  } else if (uAmb.x > .5) {
    float f = fract(g.y * 1.4 + uT * (.03 + .05 * h) + h * 9.);
    float flake = dim * uAmb.y * step(.45, h) * (1. - smoothstep(0., .02, abs(f - .03)));
    br += flake * (.25 + .5 * h); white = max(white, flake);
  }

  // bangos
  for (int i = 0; i < ${WAVES}; i++) {
    vec4 v = uWave[i];
    if (v.w > 0.) {
      float k = 1. - abs(length(p.xy - v.xy) - v.z * 640.) / 74.;
      if (k > 0.) { k *= k * (1. - v.z / 1.9) * v.w; br += k * .85; p.z += k * 120.; }
    }
  }
  // ranka
  vec2 off = p.xy - uHand.xy;
  float near = (1. - smoothstep(0., uHand.w, length(off))) * uHand.z;
  p.xy += off / (length(off) + 1.) * near * near * 30.;
  p.z += near * 70.;
  br += near * near * .5;

  // įkrova ir sprogimas
  if (uPull.z > 0.) {
    vec2 q = p.xy - uPull.xy;
    float k = uPull.z * (.45 + .55 * r.x), an = k * 3.2;
    q = mat2(cos(an), sin(an), -sin(an), cos(an)) * q * (1. - k * .97);
    p.xy = uPull.xy + q + (r.yz - .5) * 60. * k;
    br += k * .55;
  }
  if (uBlast.w > 0.) {
    vec2 q = p.xy - uBlast.xy;
    float e = uBlast.z * exp(-uBlast.z * 1.9) * 2.6;
    vec2 dir = normalize(q + (r.yz - .5) * 340.);
    p.xy += dir * (220. + 980. * r.x) * e;
    p.z += (r.w - .35) * 900. * e;
    br += exp(-uBlast.z * 1.7) * .9;
  }
  // kritimas
  if (uFall >= 0.) {
    float t = max(0., uFall - r.x * .55), floorY = -uView.y * .5 + 6. + r.y * r.y * 90.;
    float y = p.y - 1500. * t * t;
    if (y < floorY) y = floorY + abs(sin((t - sqrt(max(0., p.y - floorY) / 1500.)) * 9.)) * 60. * r.z * exp(-t * 2.2);
    p.y = mix(y, p.y, smoothstep(2.7 + r.z * .5, 3.8 + r.z * .5, uFall));
  }

  p.xy += uEye * (p.z * .16 - 7.);
  float q = 1100. / max(120., 1100. - p.z);
  gl_Position = vec4(p.xy * q / (uView * .5), 0., 1.);
  gl_PointSize = uStep * 2.7 * q * uDpr;

  float cx = p.x / uView.x, cy = p.y / uView.y, c;
  if (uStyle > 2.5) c = fract(cx * 1.1 - cy * .35 - uT * .1 + 2.);
  else if (uStyle > 1.5) c = .5 - cy * 1.1 + .22 * sin(cx * 26. + uT * 3.6) * sin(cy * 17. - uT * 4.6 + r.x * 2.);
  else if (uStyle > .5) c = step(.5, fract((p.x + p.y) / 150. - uT * .3));
  else c = .5 + .5 * sin(cx * 5.2 + cy * 3.4 + uT * .55 + sin(cx * 2.6 - uT * .34) * 2.);
  vB = clamp(br, 0., 1.25) * uPower;
  vC = mix(pal(c), vec3(1.), white * (1. - uDay));
}`;

  const FRAG = `
precision mediump float;
uniform mediump float uDay, uPower;
varying vec3 vC;
varying float vB;
void main() {
  float d = length(gl_PointCoord - .5) * 2.;
  if (d > 1.) discard;
  float on = min(vB, 1.), core = 1. - smoothstep(.16 + .1 * on, .24 + .12 * on, d), halo = pow(1. - d, 2.7);
  vec3 off = vec3(mix(.47, .52, uDay));
  vec3 lit = mix(vC + core * .28 * on, vC * .82, uDay);
  vec3 c = mix(off, lit, smoothstep(.02, .3, vB));
  float a = core * (mix(.2, .3, uDay) * (.35 + .65 * uPower) + .8 * on) + halo * vB * mix(.4, .12, uDay);
  a = min(a, 1.);
  gl_FragColor = vec4(c * a, a * uDay);
}`;

  let prog, loc = {}, buf = {}, ok = false;
  function setup() {
    const make = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    prog = gl.createProgram();
    gl.attachShader(prog, make(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    loc = {};
    for (let i = 0; i < gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS); i++) {
      const name = gl.getActiveUniform(prog, i).name.replace('[0]', '');
      loc[name] = gl.getUniformLocation(prog, name);
    }
    for (const [name, size] of [['a', 4], ['b', 1], ['r', 4], ['g', 2], ['w', 2]]) {
      buf[name] = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf[name]);
      const l = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(l);
      gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0);
    }
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  const load = (name, data) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf[name]); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); };

  // ---------- siena ----------
  let W = 0, H = 0, dpr = 1, step = 12, cols = 0, rows = 0, N = 0, side = 1;
  let A, R, G, wall;
  let now = { name: 'word', data: null }, mix = 1, dur = 1.5, fly = 1;

  function resize() {
    const w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return;
    if (N && w === W && Math.abs(h - H) < 130) return;   // telefono adreso juosta neperstato sienos
    W = w; H = h; dpr = Math.min(devicePixelRatio || 1, 1.75);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    gl.viewport(0, 0, cv.width, cv.height);
    step = Math.max(6, Math.sqrt((W * H) / (W < 900 ? 7000 : 12000)));
    cols = Math.ceil(W / step) + 2; rows = Math.ceil(H / step) + 2;
    const first = !N;
    N = cols * rows;
    A = new Float32Array(N * 4); R = new Float32Array(N * 4); G = new Float32Array(N * 2); wall = new Float32Array(N * 2);
    for (let j = 0, i = 0; j < rows; j++) for (let k = 0; k < cols; k++, i++) {
      wall[i * 2] = (k - (cols - 1) / 2) * step;
      wall[i * 2 + 1] = ((rows - 1) / 2 - j) * step;
      G[i * 2] = k / cols; G[i * 2 + 1] = 1 - j / rows;
      for (let q = 0; q < 4; q++) R[i * 4 + q] = Math.random();
    }
    for (let i = 0; i < N; i++) {
      const x = wall[i * 2], y = wall[i * 2 + 1], q = i * 4;
      if (first) {                                       // pirmą kartą lemputės suskrenda iš tolumos
        A[q] = x * 2.2 + (R[q + 1] - 0.5) * W; A[q + 1] = y * 2.2 + (R[q + 2] - 0.5) * H;
        A[q + 2] = -900 + R[q + 3] * 1700; A[q + 3] = 0.12;
      } else { A[q] = x; A[q + 1] = y; }
    }
    if (first) { mix = 0; dur = 2.4; } else mix = 1;
    load('r', R); load('g', G); load('w', wall); load('a', A);
    now = make(now.name, now.arg); load('b', now.data);
    if (calm.matches) { mix = 1; paint(2); }
  }

  // Kur stovi figūra: plačiame ekrane – šone, telefone – viršuje
  const spot = () => (W >= 900 ? { x: side * W * 0.235, y: 0, s: Math.min(W * 0.42, H * 0.72) } : { x: 0, y: H * 0.222, s: Math.min(W * 0.78, H * 0.375) });

  // ---------- žodžiai sienoje ----------
  const FONT = (px) => `800 ${px}px Unbounded, "Segoe UI Black", "Arial Black", sans-serif`;
  function wordMask(text, top, bottom) {
    const k = 4, c = document.createElement('canvas');
    c.width = cols * k; c.height = rows * k;
    const g = c.getContext('2d', { willReadFrequently: true });
    const boxTop = c.height * top, boxH = c.height * (bottom - top), GAP = 22;
    g.font = FONT(100);
    const words = text.split(' ').filter(Boolean);
    const best = [[text], words].filter((l) => l.length).map((lines) => {
      const m = lines.map((s) => g.measureText(s));
      const tall = m.reduce((sum, b) => sum + b.actualBoundingBoxAscent + b.actualBoundingBoxDescent, GAP * (lines.length - 1));
      return { lines, tall, px: Math.min((c.width * 0.88) / Math.max(...m.map((b) => b.width)), boxH / tall) * 100 };
    }).reduce((x, y) => (y.px > x.px * (W < 900 ? 1.05 : 2.4) ? y : x));
    g.font = FONT(best.px);
    let y = boxTop + (boxH - (best.tall * best.px) / 100) / 2;
    for (const s of best.lines) {
      const m = g.measureText(s);
      g.fillText(s, (c.width - m.width) / 2, y + m.actualBoundingBoxAscent);
      y += m.actualBoundingBoxAscent + m.actualBoundingBoxDescent + (GAP * best.px) / 100;
    }
    const d = g.getImageData(0, 0, c.width, c.height).data, out = new Uint8Array(N);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      let sum = 0;
      for (let v = 0; v < k; v++) for (let u = 0; u < k; u++) sum += d[((j * k + v) * c.width + i * k + u) * 4 + 3];
      out[j * cols + i] = sum / (k * k) > 118 ? 1 : 0;
    }
    return out;
  }

  // ---------- figūros ----------
  // Kiekviena figūra pasako, kaip ryškiai šviečia sienos lemputės (0 – išjungta, 1 – dega, 2 – balta kibirkštis).
  //   draw(g, t)          – piešinys 100×100 lauke: permatomumas yra ryškumas, balta spalva – kibirkštis
  //   light(x, y, t, c)   – ryškumas taške nuo -0.5 iki 0.5 (c – kiek ten uždengia piešinys)
  //   frame(t, s)         – pasiruošimas prieš kiekvieną kadrą
  const glint = (x, y, t, c) => c * (0.86 + Math.exp(-(((x + y * 0.5 - ((t * 0.5) % 2.6) + 1.3) / 0.09) ** 2)));
  const star5 = (g, cx, cy, r) => { g.beginPath(); for (let i = 0; i < 10; i++) { const an = (i / 10) * TAU - Math.PI / 2, q = i % 2 ? r * 0.42 : r; g.lineTo(cx + Math.cos(an) * q, cy + Math.sin(an) * q); } g.closePath(); g.fill(); };
  const squeeze = (g, k) => { g.translate(50, 50); g.scale(Math.max(0.1, Math.abs(k)), 1); g.translate(-50, -50); };
  const line = (g, ...pts) => { g.beginPath(); pts.forEach(([x, y]) => g.lineTo(x, y)); g.stroke(); };
  const write = (g, text, px, x, y, font = FONT(px)) => { g.font = font; g.textAlign = 'center'; g.fillText(text, x, y); };
  const loops = (t, n) => { const v = (((t / n) % 1) + 1) % 1; return v; };

  let brush = [], loud = [0.4, 0.4, 0.4];
  const slow = { at: 0, last: 0, now: -1, dt(t) { if (t === this.now) return 0; const d = clamp(t - this.now, 0, 0.1); this.now = t; return d; } };
  const SHAPES = {
    calm: () => ({}),
    // {studio}
    logo: () => { const path = new Path2D(SITE.logo); return { draw: (g, t) => {      // šviesa bėga logotipo linija
      g.lineCap = 'butt'; g.lineJoin = 'miter'; g.lineWidth = 19; g.globalAlpha = 0.8; g.stroke(path);
      g.globalAlpha = 1; g.strokeStyle = '#fff'; g.setLineDash([34, 400]); g.lineDashOffset = 40 - loops(t, 4.2) * 340; g.stroke(path); g.setLineDash([]);
    } }; },
    tangle: () => ({ draw: (g, t) => {                        // susipainiojusi linija išsitiesia
      const v = loops(t, 8), k = smooth(clamp(v < 0.62 ? (v - 0.14) / 0.24 : (1 - v) / 0.16, 0, 1)), run = loops(t, 2.2);
      const P = (u) => [50 + (1 - k) * 42 * Math.sin(u * TAU * 2 + 0.7 + t * 0.12) + k * (u - 0.5) * 100, 50 + (1 - k) * 38 * Math.sin(u * TAU * 3 + t * 0.17)];
      g.lineWidth = 4.4; g.beginPath(); for (let i = 0; i <= 200; i++) g.lineTo(...P(i / 200)); g.stroke();
      g.fillStyle = '#fff'; g.globalAlpha = k; g.beginPath(); g.arc(...P(run), 5.5, 0, TAU); g.fill();
    } }),
    coin: () => ({ draw: (g, t) => {
      squeeze(g, Math.cos(t * 1.3)); g.lineWidth = 7;
      g.globalAlpha = 0.16; g.beginPath(); g.arc(50, 50, 42, 0, TAU); g.fill(); g.globalAlpha = 1;
      g.beginPath(); g.arc(50, 50, 42, 0, TAU); g.stroke(); write(g, '€0', 37, 50, 63.5);
    }, light: glint }),
    grow: () => ({ light: (x, y, t, c, u, v) => {             // iš vienos lemputės išauga visas tinklas
      const far = Math.abs(u) + Math.abs(v), age = loops(t, 7) * 7 * 7 - far;
      if (Math.abs(u) > 25 || Math.abs(v) > 25 || far > 34 || age < 0) return 0;
      const end = smooth(clamp((49 - (age + far)) / 6, 0, 1)), a = Math.abs(u) % 5, b = Math.abs(v) % 5;
      return end * (a === 0 && b === 0 ? 1 + clamp(1 - age / 9, 0, 1) : a === 0 || b === 0 ? 0.2 + 0.6 * clamp(1 - age / 7, 0, 1) : 0);
    } }),
    // SoundZ
    disc: () => ({ light: (x, y, t) => {
      const r = Math.hypot(x, y) / 0.5, an = Math.atan2(y, x) + t * 0.9;
      if (r > 1.02 || r < 0.05) return 0;
      if (r < 0.31) return r > 0.27 ? 0.1 : 0.9 + 0.7 * Math.max(0, Math.cos(an)) ** 8;
      const shine = Math.max(0, Math.cos(an * 2)) ** 5, groove = 0.5 + 0.5 * Math.cos(r * 58);
      return r > 0.96 ? 0.75 : 0.13 + groove * 0.2 + shine * (0.35 + groove * 0.75) + 0.16 * loud[0] * Math.sin(r * 20 - t * 5);
    } }),
    note: () => ({ draw: (g, t) => {
      g.translate(0, Math.sin(t * 1.6) * 2.5); squeeze(g, 0.9 + 0.1 * Math.cos(t * 0.9));
      g.beginPath(); g.ellipse(25, 79, 14, 10.5, -0.35, 0, TAU); g.fill();
      g.beginPath(); g.ellipse(73, 69, 14, 10.5, -0.35, 0, TAU); g.fill();
      line(g, [35.5, 77], [35.5, 22], [83.5, 12], [83.5, 67]);
      g.beginPath(); g.moveTo(35, 22); g.lineTo(84, 12); g.lineTo(84, 28); g.lineTo(35, 38); g.fill();
    }, light: glint }),
    theme: () => ({ draw: (g, t) => {                         // „Aa“ vis kitu šriftu
      const fonts = [FONT(56), '700 74px Georgia, serif', '700 66px Consolas, monospace', 'italic 700 74px "Segoe Print", "Comic Sans MS", cursive'], v = t / 2.1, i = Math.floor(v), k = smooth(clamp((v - i) / 0.22, 0, 1));
      if (k < 1) { g.globalAlpha = 1 - k; write(g, 'Aa', 0, 50, 71, fonts[(i + fonts.length - 1) % fonts.length]); }
      g.globalAlpha = k; write(g, 'Aa', 0, 50, 71, fonts[i % fonts.length]);
    }, light: glint, fx: 'rainbow' }),
    fade: () => ({ light: (x, y, t) => {                      // viena daina nutyla, kita įsibėgėja
      if (Math.abs(x) > 0.54) return 0;
      const u = x / 1.08 + 0.5, v = Math.abs(y) / 0.27, e = smooth(clamp((u - 0.14) / 0.72, 0, 1));
      const one = (1 - e) * (0.42 + 0.55 * Math.abs(Math.sin(u * 21 - t * 2.4) * Math.sin(u * 7 + t)));
      const two = e * (0.42 + 0.55 * Math.abs(Math.sin(u * 15 - t * 2.9) * Math.cos(u * 9 - t * 1.3)));
      return v < two ? 1.7 : v < one ? 0.42 : 0;
    } }),
    moon: () => ({ draw: (g, t) => {
      g.beginPath(); g.arc(42, 56, 38, 0, TAU); g.fill();
      g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(60, 45, 33, 0, TAU); g.fill(); g.globalCompositeOperation = 'source-over';
      for (let i = 0; i < 3; i++) { const u = loops(t / 5 + i / 3, 1); g.globalAlpha = Math.sin(u * Math.PI); write(g, 'z', 14 + u * 15, 56 + u * 34, 62 - u * 50); }
    } }),
    loop: () => ({ draw: (g, t) => {                          // muzika be pabaigos
      const P = (u) => { const s = Math.sin(u * TAU), c = Math.cos(u * TAU), k = 1 + s * s; return [50 + (49 * c) / k, 50 + (62 * s * c) / k]; };
      g.lineWidth = 9; g.globalAlpha = 0.24; g.beginPath(); for (let i = 0; i <= 120; i++) g.lineTo(...P(i / 120)); g.stroke();
      const at = loops(t, 4.4);
      for (let i = 0; i < 34; i++) { g.globalAlpha = (i / 34) ** 2 * 0.5; g.beginPath(); g.arc(...P(at + i * 0.009), 4.6, 0, TAU); g.fill(); }
      g.fillStyle = '#fff'; g.globalAlpha = 1; g.beginPath(); g.arc(...P(at + 0.31), 6, 0, TAU); g.fill();
    } }),
    search: () => ({ draw: (g, t) => {
      const x = 46 + Math.sin(t * 0.9) * 17, y = 42 + Math.sin(t * 1.4) * 14, rows = () => { for (let i = 0; i < 6; i++) { g.fillRect(4, 8 + i * 16, 7, 7); g.fillRect(17, 8 + i * 16, 40 + ((i * 37) % 38), 7); } };
      g.globalAlpha = 0.2; rows();
      g.globalAlpha = 1; g.save(); g.beginPath(); g.arc(x, y, 23, 0, TAU); g.clip(); g.clearRect(0, 0, 100, 100); rows(); g.restore();
      g.lineWidth = 6; g.beginPath(); g.arc(x, y, 26, 0, TAU); g.stroke(); g.lineWidth = 9; line(g, [x + 20, y + 20], [x + 34, y + 34]);
    } }),
    // Lumiqo
    tree: () => {
      const bulbs = Array.from({ length: 230 }, (_, k) => { const h = 1 - Math.sqrt(1 - k / 230); return { h, an: h * TAU * 7.5, tw: Math.random() * TAU }; });
      return { draw: (g, t) => {
        g.globalAlpha = 0.17; g.beginPath(); g.moveTo(50, 9); g.lineTo(88, 95); g.quadraticCurveTo(50, 104, 12, 95); g.fill();
        for (const b of bulbs) {
          const an = b.an + t * 0.5, z = Math.cos(an), r = (1 - b.h) * 38;
          g.globalAlpha = z > -0.15 ? 0.62 + 0.38 * Math.sin(b.tw + t * 2.2) : 0.16;
          g.beginPath(); g.arc(50 + Math.sin(an) * r, 95 - b.h * 86 + z * r * 0.13, z > -0.15 ? 1.75 : 1.2, 0, TAU); g.fill();
        }
        g.globalAlpha = 1; g.fillStyle = '#fff'; star5(g, 50, 7, 9.5);
      } };
    },
    scan: () => ({ draw: (g, t) => {
      g.lineWidth = 6;
      for (const [x, y, sx, sy] of [[4, 4, 1, 1], [96, 4, -1, 1], [4, 96, 1, -1], [96, 96, -1, -1]]) line(g, [x, y + 19 * sy], [x, y], [x + 19 * sx, y]);
      const at = 50 - 42 * Math.cos(t * 1.1), down = Math.sin(t * 1.1) > 0;
      g.globalAlpha = 0.3; g.lineWidth = 1.6; line(g, [10, at], [90, at]);
      for (let i = 0; i < 130; i++) {
        const u = i / 130, y = 16 + u * 68, d = at - y;
        g.fillStyle = Math.abs(d) < 3 ? '#fff' : '#000'; g.globalAlpha = Math.abs(d) < 3 ? 1 : (down ? d > 0 : d < 0) ? 0.9 : 0.16;
        g.beginPath(); g.arc(50 + Math.sin(u * TAU * 4.5) * (6 + u * 27), y, 1.8, 0, TAU); g.fill();
      }
    } }),
    bars: () => {
      const level = new Float32Array(9);
      return { frame: (t) => {
        for (let i = 0; i < 9; i++) level[i] += (clamp(loud[i < 3 ? 0 : i < 6 ? 1 : 2] * (0.75 + 0.55 * Math.sin(i * 2.4 + t * (2.6 + i * 0.5))), 0.06, 1) - level[i]) * soft(0.2);
      }, light: (x, y) => {
        const i = (x + 0.5) * 9, k = Math.floor(i), up = (y + 0.4) / 0.8;
        if (k < 0 || k > 8 || i - k > 0.76 || up < 0 || up > 1) return 0;
        return up < level[k] ? (up > level[k] - 0.05 ? 1.9 : 0.9) : 0.1;
      } };
    },
    paint: () => {
      let ink = null;
      return { frame: (t, s) => {
        ink = ink || (s.ink = new Float32Array(s.n));
        const dots = brush.length ? brush : [[Math.sin(t * 1.5) * 0.34, Math.sin(t * 2.25 + 0.6) * 0.34]], fade = Math.pow(0.9955, beat60);
        for (let k = 0; k < s.n; k++) {
          ink[k] *= fade;
          for (const [px, py] of dots) {
            const x = brush.length ? (px - s.at.x) / s.at.s : px, y = brush.length ? (py - s.at.y) / s.at.s : py;
            if (Math.hypot(s.xs[k] - x, s.ys[k] - y) < 0.045) ink[k] = 1;
          }
        }
        brush = [];
      }, light: (x, y, t, c, u, v, k) => (Math.max(Math.abs(x), Math.abs(y)) > 0.47 ? 0 : Math.max(0.13, ink[k])) };
    },
    room: () => ({ draw: (g) => {
      g.lineWidth = 4;
      line(g, [23, 14], [4, 84], [42, 84], [23, 14]); line(g, [15, 44], [31, 50]); line(g, [9, 64], [37, 70]);
      g.strokeRect(56, 8, 40, 40); line(g, [76, 8], [76, 48]); line(g, [56, 28], [96, 28]);
      line(g, [55, 66], [97, 66]); line(g, [55, 84], [97, 84]);
    }, light: (x, y, t, c) => c * (0.3 + 1.1 * Math.max(0, Math.sin(x * 7 - y * 4 - t * 2.4)) ** 2) }),
    cycle: () => ({ draw: (g, t) => {                         // efektai vienas po kito
      const v = t / 2, i = Math.floor(v), k = smooth(clamp((v - i) / 0.25, 0, 1));
      const four = [() => { g.beginPath(); g.arc(50, 42, 34, 0, TAU); g.fill(); }, () => star5(g, 50, 45, 42), () => { for (let q = 0; q < 5; q++) g.fillRect(14 + q * 15.5, 8, 8, 68); }, () => heart(g, 0.78, -5)];
      if (k < 1) { g.globalAlpha = 1 - k; four[(i + 3) % 4](); }
      g.globalAlpha = k; four[i % 4]();
      for (let q = 0; q < 4; q++) { g.globalAlpha = q === i % 4 ? 1 : 0.25; g.beginPath(); g.arc(29 + q * 14, 93, 3.6, 0, TAU); g.fill(); }
    } }),
    clock: () => ({ draw: (g) => {                            // tikras laikas
      const d = new Date(), s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() + s / 60, h = d.getHours() + m / 60;
      const hand = (v, r, w) => { g.lineWidth = w; line(g, [50, 50], [50 + Math.sin(v * TAU) * r, 50 - Math.cos(v * TAU) * r]); };
      g.lineWidth = 5.5; g.beginPath(); g.arc(50, 50, 45, 0, TAU); g.stroke();
      g.globalAlpha = 0.5; g.lineWidth = 3; for (let i = 0; i < 12; i++) { const an = (i / 12) * TAU; line(g, [50 + Math.sin(an) * 34, 50 - Math.cos(an) * 34], [50 + Math.sin(an) * 38, 50 - Math.cos(an) * 38]); }
      g.globalAlpha = 1; hand(h / 12, 20, 7); hand(m / 60, 32, 5); g.strokeStyle = '#fff'; hand(s / 60, 36, 2);
    } }),
    slow: () => ({ light: (x, y, t) => {                      // ta pati daina lėtai ir greitai
      if (Math.abs(x) > 0.52) return 0;
      const v = loops(t, 9), k = v < 0.5 ? smooth(clamp((v - 0.02) / 0.09, 0, 1)) : 1 - smooth(clamp((v - 0.52) / 0.09, 0, 1));
      const f = 9 + k * 24, run = (slow.at += (1.1 + k * 5.4) * slow.dt(t)), edge = Math.cos((x / 1.04) * Math.PI);
      const h = (0.34 - k * 0.12) * edge * (0.55 + 0.45 * Math.sin(x * 5 + run * 0.3)), d = Math.abs(y - Math.sin(x * f - run) * h);
      return Math.max(0, 1 - d / 0.055) * 1.15 + 0.12 * Math.max(0, 1 - d / 0.2);
    } }),
    squares: () => ({ draw: (g) => {                          // plytelės rodo tikrą laiką
      const d = new Date(), n = String(d.getHours()).padStart(2, '0') + String(d.getMinutes()).padStart(2, '0');
      for (let i = 0; i < 4; i++) {
        const x = 3 + (i % 2) * 49, y = 3 + (i > 1) * 49;
        g.globalAlpha = 0.16; g.fillRect(x, y, 45, 45); g.globalAlpha = 1; write(g, n[i], 37, x + 22.5, y + 35.5);
      }
    }, light: glint }),
    film: () => ({ light: (x, y, t) => {                      // ekranas ir jo spalvos ant sienos
      const f = (a, b) => 0.5 + 0.5 * Math.sin(a * 7 + t * 1.1) * Math.cos(b * 9 - t * 0.8 + Math.sin(a * 3 + t * 0.5) * 2);
      const X = 0.3, Y = 0.175, a = clamp(x, -X, X), b = clamp(y - 0.04, -Y, Y), far = Math.hypot(x - a, y - 0.04 - b);
      if (far === 0) return X - Math.abs(x) < 0.022 || Y - Math.abs(y - 0.04) < 0.022 ? 1.1 : 0.12 + 0.75 * f(x, y);
      if (y < -0.13 && y > -0.23 && Math.abs(x) < 0.035 || Math.abs(y + 0.235) < 0.02 && Math.abs(x) < 0.13) return 0.8;
      return far < 0.05 ? 0 : Math.max(0, 1 - (far - 0.05) / 0.2) * f(a, b) ** 2 * 1.1;
    } }),
    branch: () => ({ draw: (g, t) => {                        // šviesa prieina kryžkelę ir pasirenka kelią
      const n = Math.floor(t / 3.2), v = (t / 3.2) % 1, left = n % 2 === 0, e = left ? 20 : 80;
      g.globalAlpha = 0.2; g.lineWidth = 6; line(g, [50, 6], [50, 38], [20, 58], [20, 74]); line(g, [50, 38], [80, 58], [80, 74]);
      const P = (u) => { const q = [[50, 6], [50, 38], [e, 58], [e, 74]], w = clamp(u, 0, 1) * 3, i = Math.min(2, Math.floor(w)), m = w - i; return [q[i][0] + (q[i + 1][0] - q[i][0]) * m, q[i][1] + (q[i + 1][1] - q[i][1]) * m]; };
      g.globalAlpha = 1; g.lineWidth = 8; g.beginPath(); for (let i = 0; i <= 12; i++) g.lineTo(...P(v * 1.7 - 0.28 + (i / 12) * 0.28)); g.stroke();
      const on = smooth(clamp((v * 1.7 - 0.95) / 0.12, 0, 1)) * (1 - smooth(clamp((v - 0.9) / 0.1, 0, 1)));
      g.globalAlpha = 0.2 + 0.8 * (left ? on : 0); star5(g, 20, 88, 13); g.globalAlpha = 0.2 + 0.8 * (left ? 0 : on); g.beginPath(); g.arc(80, 87, 10, 0, TAU); g.fill();
    } }),
    rain: () => ({ draw: (g, t) => {                          // skėtis lietuje
      g.lineWidth = 3; g.globalAlpha = 0.55;
      for (let i = 0; i < 15; i++) { const x = 3 + i * 6.8, y = loops(t * 1.3 + i * 0.381, 1) * 112 - 8, roof = Math.abs(x - 50) < 39 ? 47 - 32 * Math.sqrt(1 - ((x - 50) / 40) ** 2) : 100; if (y + 9 < roof) line(g, [x, y], [x, y + 8]); }
      g.globalAlpha = 1; g.beginPath(); g.arc(50, 54, 38, Math.PI, 0); for (let i = 0; i < 4; i++) g.arc(78.5 - i * 19, 54, 9.5, 0, Math.PI, true); g.fill();
      g.lineWidth = 5; line(g, [50, 54], [50, 84]); g.beginPath(); g.arc(42, 84, 8, 0, Math.PI); g.stroke();
    } }),
    cup: () => ({ draw: (g, t) => {                           // garuojantis puodelis
      g.beginPath(); g.moveTo(12, 38); g.lineTo(72, 38); g.lineTo(72, 62); g.quadraticCurveTo(72, 86, 48, 86); g.lineTo(36, 86); g.quadraticCurveTo(12, 86, 12, 62); g.closePath(); g.fill();
      g.lineWidth = 7; g.beginPath(); g.arc(73, 56, 13.5, -Math.PI / 2, Math.PI / 2); g.stroke(); g.lineWidth = 6; line(g, [8, 96], [78, 96]);
      g.lineWidth = 5;
      for (let i = 0; i < 3; i++) { for (let q = 0; q < 9; q++) { const y = 29 - q * 3.4, w = (u) => 25 + i * 17 + Math.sin(u * 0.21 + t * 2.1 + i * 1.7) * 3.6; g.globalAlpha = Math.max(0, Math.sin(((q + 0.6) / 9.4) * Math.PI)) * (0.45 + 0.4 * Math.sin(t * 1.3 + i * 2)); line(g, [w(y), y], [w(y - 3.4), y - 3.4]); } }
    }, light: glint }),
    // kiti skyriai
    arrow: () => ({ draw: (g, t) => {
      const y = Math.abs(Math.sin(t * 1.7)) * 11 - 6; g.lineWidth = 11;
      line(g, [50, 10 + y], [50, 62 + y]); line(g, [27, 41 + y], [50, 64 + y], [73, 41 + y]); line(g, [10, 74], [10, 93], [90, 93], [90, 74]);
    }, light: glint }),
    ask: () => ({ draw: (g, t) => { squeeze(g, 0.82 + 0.18 * Math.cos(t * 0.8)); write(g, '?', 108, 50, 89); }, light: glint }),
    // paslaptys
    ball: () => ({ light: (x, y, t) => {
      const r = Math.hypot(x, y) / 0.47; if (r > 1) return Math.abs(x) < 0.012 && y > 0 ? 0.6 : 0;
      const lat = Math.asin(y / 0.47), lon = Math.atan2(x, Math.sqrt(Math.max(0, 0.2209 - x * x - y * y))) + t * 1.1;
      const a = Math.floor(lat * 6.4), b = Math.floor(lon * 6.4), k = Math.abs(Math.sin(a * 12.9 + b * 78.2) * 43758.5) % 1;
      return (0.16 + 0.55 * k + (k > 0.82 ? 1.2 * Math.max(0, Math.sin(t * 5 + k * 90)) : 0)) * (1.15 - 0.6 * r * r);
    }, centre: true }),
    heart: () => ({ draw: (g, t) => heart(g, 0.93 + 0.07 * Math.abs(Math.sin(t * 2.6)) ** 6), light: glint, centre: true, fx: 'candy' }),
    star: () => ({ draw: (g, t) => { squeeze(g, Math.cos(t * 0.8)); star5(g, 50, 53, 49); }, light: glint, centre: true, fx: 'gold' }),
  };
  function heart(g, k = 1, up = 0) {
    g.save(); g.translate(50, 50 + up); g.scale(k, k); g.translate(-50, -50);
    g.beginPath(); g.moveTo(50, 92); g.bezierCurveTo(-24, 44, 16, -10, 50, 24); g.bezierCurveTo(84, -10, 124, 44, 50, 92); g.fill(); g.restore();
  }

  function make(name, arg) {
    const data = new Float32Array(N), at = { x: 0, y: 0, s: 1 };
    if (name === 'word' || name === 'say') {
      const lead = document.querySelector('.hero .lead'), end = lead ? (lead.offsetTop - 26) / H : 1;     // pavadinimas telpa virš teksto
      const m = name === 'word' ? wordMask(SITE.sign, Math.max(0.15, 88 / H), clamp(end, 0.36, W < 900 ? 0.55 : 0.68)) : wordMask(arg, 0.18, 0.82);
      for (let i = 0; i < N; i++) if (m[i]) data[i] = 1;
      return { name, arg, data, at };
    }
    if (name === 'read') return { name, arg, data, at, hush: 0.1 };          // prie ilgesnio teksto siena pritemsta
    if (name === 'board' || name === 'calm') return { name, arg, data, at };
    // Figūros kvadrate esančios sienos lemputės
    const s = SHAPES[name](), sp = s.centre ? { x: 0, y: 0, s: Math.min(W, H) * 0.74 } : spot(), C = (cols - 1) / 2, Q = (rows - 1) / 2;
    const cu = Math.round(sp.x / step + C), cv2 = Math.round(Q - sp.y / step), half = Math.ceil((sp.s * 0.58) / step);
    sp.x = (cu - C) * step; sp.y = (Q - cv2) * step;
    const ids = [], xs = [], ys = [], us = [], vs = [];
    for (let v = -half; v <= half; v++) for (let u = -half; u <= half; u++) {
      const k = cu + u, j = cv2 + v;
      if (k < 0 || j < 0 || k >= cols || j >= rows) continue;
      ids.push(j * cols + k); xs.push((u * step) / sp.s); ys.push((-v * step) / sp.s); us.push(u); vs.push(v);
    }
    return Object.assign(s, { name, arg, data, at: sp, ids, xs, ys, us, vs, half, n: ids.length });
  }

  // Uždega figūros lemputes. Piešinys perskaitomas po 3×3 taškus kiekvienai lemputei, todėl kraštai švelnūs.
  const pad = document.createElement('canvas'), pen = pad.getContext('2d', { willReadFrequently: true }), K = 3;
  function shine(s, t) {
    if (s.frame) s.frame(t, s);
    const side = (s.half * 2 + 1) * K;
    let px = null;
    if (s.draw) {
      if (pad.width !== side) pad.width = pad.height = side;
      const k = (s.at.s / 100 / step) * K, o = side / 2 - 50 * k;
      pen.setTransform(1, 0, 0, 1, 0, 0); pen.clearRect(0, 0, side, side);
      pen.save(); pen.setTransform(k, 0, 0, k, o, o);
      pen.globalAlpha = 1; pen.globalCompositeOperation = 'source-over'; pen.fillStyle = pen.strokeStyle = '#000'; pen.lineCap = pen.lineJoin = 'round'; pen.lineWidth = 7;
      s.draw(pen, t); pen.restore();
      px = pen.getImageData(0, 0, side, side).data;
    }
    for (let i = 0; i < s.n; i++) {
      let c = 0;
      if (px) {
        const x0 = (s.us[i] + s.half) * K, y0 = (s.vs[i] + s.half) * K;
        for (let v = 0; v < K; v++) for (let u = 0; u < K; u++) { const q = ((y0 + v) * side + x0 + u) * 4; c += px[q + 3] * (1 + px[q] / 255); }
        c /= 255 * K * K;
      }
      s.data[s.ids[i]] = s.light ? s.light(s.xs[i], s.ys[i], t, c, s.us[i], s.vs[i], i) : c;
    }
  }

  // Dabartinis kiekvienos lemputės ryškumas, kad naujas virsmas prasidėtų nuo jo
  const reach = () => Math.max(W, H) * 0.75;
  function bake() {
    for (let i = 0; i < N; i++) {
      const q = i * 4, x = wall[i * 2], y = wall[i * 2 + 1];
      const late = Math.min(1, Math.hypot(x - now.at.x, y - now.at.y) / reach()) * 0.6 + R[q] * 0.4;
      const d = smooth(clamp(mix * 1.6 - late * 0.6, 0, 1)), m = Math.sin(d * Math.PI) * fly;
      A[q] += (x - A[q]) * d + (R[q + 1] - 0.5) * 240 * m;
      A[q + 1] += (y - A[q + 1]) * d + (R[q + 2] - 0.5) * 240 * m;
      A[q + 2] += -A[q + 2] * d + (R[q + 3] - 0.5) * 460 * m;
      A[q + 3] += (now.data[i] - A[q + 3]) * d;
    }
    load('a', A);
  }

  // ---------- piešimas ----------
  const pal = PALETTES.mono.stops.map(rgb);
  let fxName = 'mono', eye = [0, 0], eyeTo = [0, 0], hand = [0, 0, 0], handTo = 0, waves = [], blast = null, pull = [0, 0, 0], fall = -1;
  let power = 1, powerTo = 1, day = 0, amb = [0, 0], ambTo = 0, frame = 0, last = 0, T = 0, onFrame = null, speed = 1, lit = 0, hush = 1;

  function paint(t) {
    if (!N) return;
    const mono = fxName === 'mono', pick = PALETTES[(!mono && now.fx) || fxName], stops = (day && pick.day) || pick.stops;
    stops.forEach((h, i) => { const c = rgb(h); for (let k = 0; k < 3; k++) pal[i][k] += (c[k] - pal[i][k]) * (calm.matches ? 1 : soft(0.08)); });
    if (now.ids && (calm.matches || performance.now() - lit > 15)) { lit = performance.now(); shine(now, t); load('b', now.data); }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const u1 = (n, v) => gl.uniform1f(loc[n], v);
    gl.uniform2f(loc.uView, W, H); gl.uniform2f(loc.uEye, eye[0], eye[1]);
    u1('uDpr', dpr); u1('uT', t); u1('uMix', mix); u1('uStep', step); u1('uPower', power * hush); u1('uDay', day); u1('uFly', fly);
    u1('uStyle', pick.style); u1('uFall', fall);
    gl.uniform3f(loc.uFrom, now.at.x, now.at.y, reach());
    gl.uniform4f(loc.uHand, hand[0], hand[1], hand[2], W < 900 ? 90 : 150);
    gl.uniform4f(loc.uBlast, blast ? blast.x : 0, blast ? blast.y : 0, blast ? blast.age : 0, blast ? 1 : 0);
    gl.uniform4f(loc.uPull, ...pull, 0);
    const w = new Float32Array(WAVES * 4);
    waves.forEach((v, i) => w.set([v.x, v.y, v.age, v.k], i * 4));
    gl.uniform4fv(loc.uWave, w);
    gl.uniform2f(loc.uAmb, amb[0], amb[1] * hush);
    gl.uniform3fv(loc.uPal, pal.flat());
    gl.drawArrays(gl.POINTS, 0, N);
  }

  function loop(ms) {
    frame = 0;
    const dt = clamp((ms - last) / 1000 || 0.016, 0.001, 0.1); last = ms; beat60 = dt * 60;
    T += dt * speed;
    mix = Math.min(1, mix + dt / dur);
    for (const k of [0, 1]) eye[k] += (eyeTo[k] - eye[k]) * soft(0.06);
    hand[2] += (handTo - hand[2]) * soft(0.12);
    power += (powerTo - power) * soft(0.09);
    amb[1] += (ambTo - amb[1]) * soft(0.03);
    hush += ((now.hush || 1) - hush) * soft(0.05);
    waves.forEach((v) => { v.age += dt; }); waves = waves.filter((v) => v.age < 1.9);
    if (blast && (blast.age += dt) > 6) blast = null;
    if (fall >= 0 && (fall += dt) > 5) fall = -1;
    const want = [0.42 + 0.3 * Math.sin(T * 2.1) * Math.sin(T * 0.7), 0.45 + 0.25 * Math.sin(T * 1.6 + 1), 0.4 + 0.28 * Math.sin(T * 2.7 + 2)];
    for (let k = 0; k < 3; k++) loud[k] += (want[k] - loud[k]) * soft(0.25);
    if (onFrame) onFrame(soft);
    paint(T);
    run();
  }
  function run() { if (ok && !frame && !document.hidden && !calm.matches) frame = requestAnimationFrame(loop); }
  const still = () => { if (ok && calm.matches) { mix = 1; hush = now.hush || 1; paint(2); } };

  // ---------- valdymas ----------
  const at = (x, y) => [x - W / 2, H / 2 - y];
  const api = {
    calm, PALETTES,
    get size() { return { cols, rows, W, H }; },
    get fx() { return fxName; },
    get shape() { return now.name; },
    show(name, arg, seconds = 1.5, force = false) {
      if (!ok || !N) { now.name = name; now.arg = arg; return; }
      if (!force && now.name === name && now.arg === arg) return;
      bake(); fly = 0; dur = seconds; mix = 0; lit = 0;
      now = make(name, arg); load('b', now.data);
      still();
    },
    // Tiesioginis sienos valdymas: value(stulpelis, eilutė) grąžina ryškumą
    board(value) {
      if (!ok || now.name !== 'board') return;
      for (let j = 0, i = 0; j < rows; j++) for (let k = 0; k < cols; k++, i++) now.data[i] = value(k, j);
      load('b', now.data); still();
    },
    setFx(name) {
      fxName = name;
      const st = document.documentElement.style;          // mono spalvas nustato style.css
      PALETTES[name].css.forEach((c, i) => { if (c) st.setProperty('--c' + (i + 1), c); else st.removeProperty('--c' + (i + 1)); });
      still();
    },
    wave(x, y, k = 1) { if (!calm.matches) { const [px, py] = at(x, y); waves.push({ x: px, y: py, age: 0, k }); if (waves.length > WAVES) waves.shift(); } },
    blast(x, y) { if (!calm.matches) { const [px, py] = at(x, y); blast = { x: px, y: py, age: 0 }; pull = [0, 0, 0]; } },
    pull(x, y, v) { const [px, py] = at(x, y); pull = [px, py, calm.matches ? 0 : v]; },
    fall() { if (!calm.matches && fall < 0) fall = 0; },
    hand(x, y, on) { [hand[0], hand[1]] = at(x, y); handTo = on ? 1 : 0; eyeTo = [clamp((x / W - 0.5) * 2, -1, 1), clamp((0.5 - y / H) * 2, -1, 1)]; if (now.name === 'paint') brush.push([hand[0], hand[1]]); },
    look(x, y) { eyeTo = [x, y]; },
    power(v) { powerTo = v; if (calm.matches) { power = v; still(); } },
    day(on) { day = on ? 1 : 0; if (ok) paint(calm.matches ? 2 : T); },
    ambient(name) { const k = ['', 'snow', 'rain', 'stars'].indexOf(name || ''); if (k > 0) { amb = [k, calm.matches ? 1 : 0]; ambTo = 1; } else ambTo = 0; still(); },
    speed(v) { speed = v; },
    side(v) { if (v !== side) { side = v; if (N) api.show(now.name, now.arg, 0.8, true); } },
    each(fn) { onFrame = fn; },
    redraw() { if (N) { now = make(now.name, now.arg); load('b', now.data); still(); } },
  };

  // ---------- paleidimas ----------
  try {
    if (!gl) throw new Error('WebGL nepasiekiamas');
    setup(); ok = true;
    resize();
    new ResizeObserver(resize).observe(cv);
    document.addEventListener('visibilitychange', () => { last = performance.now(); run(); });
    calm.addEventListener('change', () => { still(); run(); });
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ok = false; });
    cv.addEventListener('webglcontextrestored', () => { setup(); ok = true; load('r', R); load('g', G); load('w', wall); load('a', A); load('b', now.data); run(); });
    if (document.fonts && document.fonts.load) document.fonts.load('800 40px Unbounded', SITE.sign).then(() => api.redraw(), () => {});
    run();
  } catch (e) {
    ok = false;
    document.documentElement.classList.add('nolights');   // tuomet pavadinimas rodomas paprastu tekstu
    console.warn('Lemputės neveikia:', e.message);
  }
  return api;
})();
