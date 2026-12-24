// ============================================================================
// LEMPUTĖS. Viena siena iš ~12000 lempučių (telefone ~7000) už viso puslapio (WebGL).
// Jos rašo žodžius, virsta figūromis ir reaguoja į pelę, garsą bei paslaptis.
// ============================================================================
const Lights = (() => {
  const cv = document.getElementById('lights');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  const WAVES = 6, TAU = Math.PI * 2;

  const PALETTES = {
    aurora: { style: 0, css: ['#4fe3c1', '#6d8bff'], stops: ['#4fe3c1', '#36d69a', '#3fb6e8', '#5b7cff', '#b48cff'] },
    candy: { style: 1, css: ['#ff4a5c', '#ffffff'], stops: ['#ff3b4e', '#ff3b4e', '#ffffff', '#ffffff', '#ffffff'] },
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
attribute vec4 a, b, r;
attribute vec2 g;
uniform vec2 uView, uEye;
uniform float uDpr, uT, uMix, uStep, uStyle, uLoud, uFall, uFly;
uniform mediump float uPower, uDay;
uniform vec4 uTurn, uAt, uHand, uBlast, uPull;
uniform vec4 uWave[${WAVES}];
uniform vec2 uAmb;
uniform vec3 uPal[5];
varying vec3 vC;
varying float vB;

vec3 place(vec4 q) {
  if (q.w < .05) return q.xyz;
  vec3 p = q.xyz;
  p.z += sin(length(p.xy) * .055 - uT * 3.4) * uTurn.w * (.4 + uLoud);
  float s = sin(uTurn.z), c = cos(uTurn.z);
  p.xy = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  s = sin(uTurn.x); c = cos(uTurn.x);
  p.xz = vec2(c * p.x + s * p.z, c * p.z - s * p.x);
  s = sin(uTurn.y); c = cos(uTurn.y);
  p.yz = vec2(c * p.y - s * p.z, s * p.y + c * p.z);
  p *= uAt.z;
  p.xy += uAt.xy;
  return p;
}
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
  float d = clamp(uMix * 1.6 - r.x * .6, 0., 1.);
  d = d * d * (3. - 2. * d);
  vec3 p = mix(a.xyz, place(b), d);
  p += (r.yzw - .5) * vec3(240., 240., 460.) * sin(d * 3.14159) * uFly;
  float br = mix(a.w, b.w, d);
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
    vec4 w = uWave[i];
    if (w.w > 0.) {
      float k = 1. - abs(length(p.xy - w.xy) - w.z * 640.) / 74.;
      if (k > 0.) { k *= k * (1. - w.z / 1.9) * w.w; br += k * .85; p.z += k * 120.; }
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
  vec3 off = mix(vec3(.42, .46, .62), vec3(.5, .53, .6), uDay);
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
    for (const name of ['a', 'b', 'r', 'g']) {
      buf[name] = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf[name]);
      const l = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(l);
      gl.vertexAttribPointer(l, name === 'g' ? 2 : 4, gl.FLOAT, false, 0, 0);
    }
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  const load = (name, data) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf[name]); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); };

  // ---------- siena ----------
  let W = 0, H = 0, dpr = 1, step = 12, cols = 0, rows = 0, N = 0, side = 1;
  let A, R, G, wall, order;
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
    A = new Float32Array(N * 4); R = new Float32Array(N * 4); G = new Float32Array(N * 2); wall = new Float32Array(N * 4);
    for (let j = 0, i = 0; j < rows; j++) for (let k = 0; k < cols; k++, i++) {
      wall[i * 4] = (k - (cols - 1) / 2) * step;
      wall[i * 4 + 1] = ((rows - 1) / 2 - j) * step;
      G[i * 2] = k / cols; G[i * 2 + 1] = 1 - j / rows;
      for (let q = 0; q < 4; q++) R[i * 4 + q] = Math.random();
    }
    order = Uint32Array.from({ length: N }, (_, i) => i);
    for (let i = N - 1; i > 0; i--) { const k = (Math.random() * (i + 1)) | 0, v = order[i]; order[i] = order[k]; order[k] = v; }
    load('r', R); load('g', G);
    if (first) {                                         // pirmą kartą lemputės suskrenda iš tolumos
      for (let i = 0; i < N; i++) {
        A[i * 4] = wall[i * 4] * 2.2 + (R[i * 4 + 1] - 0.5) * W; A[i * 4 + 1] = wall[i * 4 + 1] * 2.2 + (R[i * 4 + 2] - 0.5) * H;
        A[i * 4 + 2] = -900 + R[i * 4 + 3] * 1700; A[i * 4 + 3] = 0.12;
      }
      mix = 0; dur = 2.4;
    } else { A.set(wall); mix = 1; }
    load('a', A);
    now = make(now.name, now.arg); load('b', now.data);
    if (calm.matches) { mix = 1; paint(2); }
  }

  // Kur stovi figūra: plačiame ekrane – šone, telefone – viršuje
  const spot = () => (W >= 900 ? { x: side * W * 0.235, y: 0, s: Math.min(W * 0.42, H * 0.72) } : { x: 0, y: H * 0.205, s: Math.min(W * 0.78, H * 0.375) });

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
  // Piešinys 100×100 paverčiamas taškais nuo -0.5 iki 0.5
  function drawn(draw, cells = 50) {
    const k = 4, c = document.createElement('canvas');
    c.width = c.height = cells * k;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.scale((cells * k) / 100, (cells * k) / 100);
    g.lineCap = g.lineJoin = 'round'; g.lineWidth = 7;
    draw(g);
    const d = g.getImageData(0, 0, c.width, c.height).data, pts = [];
    for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) {
      if (d[((j * k + 2) * c.width + i * k + 2) * 4 + 3] > 120) pts.push([(i + 0.5) / cells - 0.5, 0.5 - (j + 0.5) / cells, 0, 1]);
    }
    return pts;
  }
  const deep = (pts, z = 0.05) => pts.concat(pts.map(([x, y, , b]) => [x, y, -z, b * 0.45]));
  const panel = (nx, ny, w = 1, h = 1) => {
    const pts = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) pts.push([((i + 0.5) / nx - 0.5) * w, (0.5 - (j + 0.5) / ny) * h, 0, 0.1]);
    return pts;
  };
  const sway = (t) => Math.sin(t * 0.6) * 0.42;

  let brush = [], loud = [0.4, 0.4, 0.4];
  const SHAPES = {
    calm: () => ({ pts: [] }),
    // SoundZ: banguojanti plokštelė
    disc: () => {
      const pts = [];
      for (let i = 4; i <= 24; i++) {
        const r = (i / 24) * 0.56, n = Math.round((TAU * r) / 0.0155), b = i % 5 === 0 ? 1 : 0.42;
        for (let k = 0; k < n; k++) { const an = (k / n) * TAU; pts.push([Math.cos(an) * r, Math.sin(an) * r, 0, b * (0.75 + 0.25 * Math.sin(an * 2))]); }
      }
      return { pts, tilt: () => -0.95 + eye[1] * 0.25, spin: (t) => t * 0.35, turn: () => eye[0] * 0.35, ripple: 0.05 };
    },
    // Lumiqo: eglutė iš lempučių
    tree: () => {
      const pts = [];
      for (let k = 0; k < 560; k++) {
        const u = k / 560, t = 1 - Math.sqrt(1 - u), an = t * TAU * 11, r = (1 - t) * 0.36 + 0.004;
        pts.push([Math.cos(an) * r, t * 0.98 - 0.52, Math.sin(an) * r, 1]);
      }
      for (let k = 0; k < 1500; k++) {
        const t = 1 - Math.sqrt(Math.random()), an = Math.random() * TAU, r = (1 - t) * 0.33 * Math.sqrt(0.4 + 0.6 * Math.random());
        pts.push([Math.cos(an) * r, t * 0.96 - 0.52, Math.sin(an) * r, 0.2 + 0.2 * Math.random()]);
      }
      for (const [x, y] of drawn((g) => {
        g.beginPath();
        for (let i = 0; i < 10; i++) { const an = (i / 10) * TAU - Math.PI / 2, r = i % 2 ? 20 : 48; g.lineTo(50 + Math.cos(an) * r, 50 + Math.sin(an) * r); }
        g.fill();
      }, 13)) pts.push([x * 0.13, y * 0.13 + 0.49, 0, 2]);
      return { pts, turn: (t) => t * 0.45, tilt: () => 0.12 + eye[1] * 0.15 };
    },
    ball: () => {
      const pts = [];
      for (let j = 0; j < 30; j++) {
        const la = ((j + 0.5) / 30 - 0.5) * Math.PI, n = Math.max(4, Math.round(Math.cos(la) * 66));
        for (let i = 0; i < n; i++) { const lo = (i / n) * TAU; pts.push([Math.cos(la) * Math.cos(lo) * 0.44, Math.sin(la) * 0.44, Math.cos(la) * Math.sin(lo) * 0.44, (i + j) % 5 === 0 ? 2 : (i + j) % 2 ? 0.75 : 0.28]); }
      }
      return { pts, turn: (t) => t * 1.1, tilt: () => 0.25, centre: true };
    },
    // SoundZ savybės
    note: () => ({ pts: deep(drawn((g) => {
      g.beginPath(); g.ellipse(27, 77, 14, 10.5, -0.35, 0, TAU); g.fill();
      g.beginPath(); g.ellipse(73, 67, 14, 10.5, -0.35, 0, TAU); g.fill();
      g.beginPath(); g.moveTo(37, 75); g.lineTo(37, 24); g.lineTo(83, 14); g.lineTo(83, 65); g.stroke();
      g.beginPath(); g.moveTo(37, 24); g.lineTo(83, 14); g.lineTo(83, 28); g.lineTo(37, 38); g.fill();
    })), turn: sway }),
    theme: () => ({ pts: deep(drawn((g) => { g.font = FONT(56); g.textAlign = 'center'; g.fillText('Aa', 50, 70); }, 58)), turn: sway, fx: 'rainbow' }),
    fade: () => {
      const nx = 54, ny = 27;
      return { pts: panel(nx, ny, 1.1, 0.55), live: (k, t) => {
        const u = (k % nx) / (nx - 1), v = Math.abs(((k / nx) | 0) / (ny - 1) - 0.5) * 2, e = smooth(clamp((u - 0.12) / 0.76, 0, 1));
        const one = (1 - e) * (0.42 + 0.5 * Math.abs(Math.sin(u * 21 - t * 2.4) * Math.sin(u * 7 + t)));
        const two = e * (0.42 + 0.5 * Math.abs(Math.sin(u * 15 - t * 2.9) * Math.cos(u * 9 - t * 1.3)));
        return v < two ? 1.9 : v < one ? 0.9 : 0.09;
      } };
    },
    moon: () => ({ pts: deep(drawn((g) => {
      g.beginPath(); g.arc(44, 54, 36, 0, TAU); g.fill();
      g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(60, 44, 31, 0, TAU); g.fill();
      g.globalCompositeOperation = 'source-over'; g.font = FONT(24); g.fillText('z', 58, 50); g.font = FONT(17); g.fillText('z', 78, 32); g.font = FONT(12); g.fillText('z', 91, 19);
    }, 58)), turn: sway }),
    // Lumiqo savybės
    scan: () => {
      const frame = drawn((g) => {
        for (const [x, y, sx, sy] of [[8, 8, 1, 1], [92, 8, -1, 1], [8, 92, 1, -1], [92, 92, -1, -1]]) { g.beginPath(); g.moveTo(x, y + 20 * sy); g.lineTo(x, y); g.lineTo(x + 20 * sx, y); g.stroke(); }
      });
      const n = frame.length, bulbs = Array.from({ length: 420 }, (_, i) => { const u = i / 420; return [Math.sin(u * TAU * 5.5) * (0.06 + u * 0.27), 0.33 - u * 0.66 + Math.cos(u * 60) * 0.012, 0, 0.1]; });
      return { pts: frame.concat(bulbs), live: (k, t) => {
        if (k < n) return 0.9;
        const line = 0.42 * Math.cos(t * 1.1), d = line - bulbs[k - n][1];
        return Math.abs(d) < 0.02 ? 2 : (Math.sin(t * 1.1) > 0 ? d < 0 : d > 0) ? 0.85 : 0.12;
      } };
    },
    bars: () => {
      const nx = 45, ny = 34, level = new Float32Array(9);
      return { pts: panel(nx, ny, 1, 0.76), frame: (t) => {
        for (let i = 0; i < 9; i++) level[i] += (clamp(loud[i < 3 ? 0 : i < 6 ? 1 : 2] * (0.75 + 0.55 * Math.sin(i * 2.4 + t * (2.6 + i * 0.5))), 0.06, 1) - level[i]) * soft(0.2);
      }, live: (k) => {
        const i = k % nx, up = 1 - ((k / nx) | 0) / ny;
        if (i % 5 === 4) return 0.06;
        const l = level[(i / 5) | 0];
        return up < l ? (up > l - 0.05 ? 1.9 : 0.95) : 0.1;
      } };
    },
    paint: () => {
      const n = 34, pts = panel(n, n, 0.86, 0.86), ink = new Float32Array(n * n);
      return { pts, flat: true, frame: (t) => {
        const sp = spot(), dots = brush.length ? brush : [[Math.sin(t * 1.5) * 0.3, Math.sin(t * 2.25 + 0.6) * 0.3]];
        for (let k = 0; k < ink.length; k++) {
          ink[k] *= Math.pow(0.9955, beat60);
          for (const [px, py] of dots) {
            const x = brush.length ? (px - sp.x) / sp.s : px, y = brush.length ? (py - sp.y) / sp.s : py;
            const d = Math.hypot(pts[k][0] - x, pts[k][1] - y);
            if (d < 0.05) ink[k] = 1;
          }
        }
        brush = [];
      }, live: (k) => Math.max(0.1, ink[k]) };
    },
    room: () => ({ pts: deep(drawn((g) => {
      g.lineWidth = 4;
      g.beginPath(); g.moveTo(24, 14); g.lineTo(6, 78); g.lineTo(42, 78); g.closePath(); g.stroke();
      g.beginPath(); g.moveTo(17, 40); g.lineTo(32, 46); g.moveTo(11, 60); g.lineTo(37, 66); g.stroke();
      g.strokeRect(55, 12, 38, 38); g.beginPath(); g.moveTo(74, 12); g.lineTo(74, 50); g.moveTo(55, 31); g.lineTo(93, 31); g.stroke();
      g.beginPath(); g.moveTo(54, 66); g.lineTo(94, 66); g.moveTo(54, 80); g.lineTo(94, 80); g.stroke();
    }, 64)), turn: (t) => sway(t) * 0.7 }),
    // paslaptys
    heart: () => ({ pts: deep(drawn((g) => {
      g.beginPath(); g.moveTo(50, 88); g.bezierCurveTo(-18, 44, 18, -6, 50, 26); g.bezierCurveTo(82, -6, 118, 44, 50, 88); g.fill();
    })), turn: sway, beat: true, centre: true, fx: 'candy' }),
    star: () => ({ pts: deep(drawn((g) => {
      g.beginPath();
      for (let i = 0; i < 10; i++) { const an = (i / 10) * TAU - Math.PI / 2, r = i % 2 ? 20 : 48; g.lineTo(50 + Math.cos(an) * r, 52 + Math.sin(an) * r); }
      g.fill();
    })), turn: (t) => t * 0.8, beat: true, centre: true, fx: 'gold' }),
  };

  function make(name, arg) {
    const data = new Float32Array(wall);
    if (name === 'word' || name === 'say') {
      const text = name === 'word' ? SITE.sign : arg;
      const m = name === 'word' ? wordMask(text, W < 900 ? 0.17 : 0.17, W < 900 ? 0.55 : 0.68) : wordMask(text, 0.18, 0.82);
      for (let i = 0; i < N; i++) if (m[i]) data[i * 4 + 3] = 1;
      return { name, arg, data, wall: true };
    }
    if (name === 'board') return { name, arg, data, wall: true };
    const s = SHAPES[name](), sp = s.centre ? { x: 0, y: 0, s: Math.min(W, H) * 0.74 } : spot(), n = Math.min(s.pts.length, N);
    for (let k = 0; k < n; k++) {
      const p = s.pts[k], i = order[k] * 4;
      data[i] = p[0] * sp.s; data[i + 1] = p[1] * sp.s; data[i + 2] = p[2] * sp.s; data[i + 3] = p[3];
    }
    return { ...s, name, arg, data, n, at: sp };
  }

  // Dabartinė kiekvienos lemputės vieta, kad naujas virsmas prasidėtų nuo jos
  function pose(s, t) {
    if (s.wall || !s.at) return { turn: [0, 0, 0, 0], at: [0, 0, 1, 0] };
    const beat = s.beat ? 1 + 0.06 * Math.pow(Math.abs(Math.sin(t * 2.6)), 6) : 1;
    return { turn: [s.turn ? s.turn(t) : 0, s.tilt ? s.tilt(t) : 0, s.spin ? s.spin(t) : 0, (s.ripple || 0) * s.at.s], at: [s.at.x, s.at.y, beat, 0] };
  }
  function bake(t) {
    const { turn: [tx, ty, tz, rip], at } = pose(now, t), D = now.data;
    const sz = Math.sin(tz), cz = Math.cos(tz), sy = Math.sin(tx), cy = Math.cos(tx), sx = Math.sin(ty), cx = Math.cos(ty);
    for (let i = 0; i < N * 4; i += 4) {
      let x = D[i], y = D[i + 1], z = D[i + 2]; const b = D[i + 3];
      if (b >= 0.05) {
        z += Math.sin(Math.hypot(x, y) * 0.055 - t * 3.4) * rip * (0.4 + loud[0]);
        let u = cz * x - sz * y; y = sz * x + cz * y; x = u;
        u = cy * x + sy * z; z = cy * z - sy * x; x = u;
        u = cx * y - sx * z; z = sx * y + cx * z; y = u;
        x = x * at[2] + at[0]; y = y * at[2] + at[1]; z *= at[2];
      }
      const d = smooth(clamp(mix * 1.6 - R[i] * 0.6, 0, 1)), m = Math.sin(d * Math.PI) * fly;
      A[i] += (x - A[i]) * d + (R[i + 1] - 0.5) * 240 * m;
      A[i + 1] += (y - A[i + 1]) * d + (R[i + 2] - 0.5) * 240 * m;
      A[i + 2] += (z - A[i + 2]) * d + (R[i + 3] - 0.5) * 460 * m;
      A[i + 3] += (b - A[i + 3]) * d;
    }
    load('a', A);
  }

  // ---------- piešimas ----------
  const pal = PALETTES.aurora.stops.map(rgb);
  let fxName = 'aurora', eye = [0, 0], eyeTo = [0, 0], hand = [0, 0, 0], handTo = 0, waves = [], blast = null, pull = [0, 0, 0], fall = -1;
  let power = 1, powerTo = 1, day = 0, amb = [0, 0], ambTo = 0, frame = 0, last = 0, T = 0, levels = null, onFrame = null, speed = 1;

  function paint(t) {
    if (!N) return;
    const { turn, at } = pose(now, t), pick = PALETTES[now.fx || fxName];
    pick.stops.forEach((h, i) => { const c = rgb(h); for (let k = 0; k < 3; k++) pal[i][k] += (c[k] - pal[i][k]) * (calm.matches ? 1 : soft(0.08)); });
    if (now.live && now.n) {
      if (now.frame) now.frame(t);
      for (let k = 0; k < now.n; k++) now.data[order[k] * 4 + 3] = now.live(k, t);
      load('b', now.data);
    }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const u1 = (n, v) => gl.uniform1f(loc[n], v);
    gl.uniform2f(loc.uView, W, H); gl.uniform2f(loc.uEye, eye[0], eye[1]);
    u1('uDpr', dpr); u1('uT', t); u1('uMix', mix); u1('uStep', step); u1('uPower', power); u1('uDay', day); u1('uFly', fly);
    u1('uStyle', pick.style); u1('uLoud', loud[0]); u1('uFall', fall);
    gl.uniform4fv(loc.uTurn, turn); gl.uniform4fv(loc.uAt, at);
    gl.uniform4f(loc.uHand, hand[0], hand[1], hand[2], W < 900 ? 90 : 150);
    gl.uniform4f(loc.uBlast, blast ? blast.x : 0, blast ? blast.y : 0, blast ? blast.age : 0, blast ? 1 : 0);
    gl.uniform4f(loc.uPull, ...pull, 0);
    const w = new Float32Array(WAVES * 4);
    waves.forEach((v, i) => w.set([v.x, v.y, v.age, v.k], i * 4));
    gl.uniform4fv(loc.uWave, w);
    gl.uniform2f(loc.uAmb, amb[0], amb[1]);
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
    waves.forEach((v) => { v.age += dt; }); waves = waves.filter((v) => v.age < 1.9);
    if (blast && (blast.age += dt) > 6) blast = null;
    if (fall >= 0 && (fall += dt) > 5) fall = -1;
    const s = levels && levels();
    const want = s || [0.42 + 0.3 * Math.sin(T * 2.1) * Math.sin(T * 0.7), 0.45 + 0.25 * Math.sin(T * 1.6 + 1), 0.4 + 0.28 * Math.sin(T * 2.7 + 2)];
    for (let k = 0; k < 3; k++) loud[k] += (want[k] - loud[k]) * soft(0.25);
    if (onFrame) onFrame(soft);
    paint(T);
    run();
  }
  function run() { if (ok && !frame && !document.hidden && !calm.matches) frame = requestAnimationFrame(loop); }
  const still = () => { if (ok && calm.matches) { mix = 1; paint(2); } };

  // ---------- valdymas ----------
  const at = (x, y) => [x - W / 2, H / 2 - y];
  const api = {
    calm, PALETTES,
    get size() { return { cols, rows, W, H }; },
    get loud() { return loud; },
    get fx() { return fxName; },
    show(name, arg, seconds = 1.5, scatter = 1, force = false) {
      if (!ok || !N) { now.name = name; now.arg = arg; return; }
      if (!force && now.name === name && now.arg === arg) return;
      bake(T); fly = scatter; dur = seconds; mix = 0;
      now = make(name, arg); load('b', now.data);
      still();
    },
    // Tiesioginis sienos valdymas: value(stulpelis, eilutė) grąžina ryškumą
    board(value) {
      if (!ok || now.name !== 'board') return;
      for (let j = 0, i = 3; j < rows; j++) for (let k = 0; k < cols; k++, i += 4) now.data[i] = value(k, j);
      load('b', now.data); still();
    },
    setFx(name) {
      fxName = name;
      const [c1, c2] = PALETTES[name].css, st = document.documentElement.style;
      st.setProperty('--c1', c1); st.setProperty('--c2', c2);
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
    side(v) { if (v !== side) { side = v; if (N) api.show(now.name, now.arg, 0.8, 0.3, true); } },
    listen(fn) { levels = fn; },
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
    cv.addEventListener('webglcontextrestored', () => { setup(); ok = true; load('r', R); load('g', G); load('a', A); load('b', now.data); run(); });
    if (document.fonts && document.fonts.load) document.fonts.load('800 40px Unbounded', SITE.sign).then(() => api.redraw(), () => {});
    run();
  } catch (e) {
    ok = false;
    document.documentElement.classList.add('nolights');   // tuomet pavadinimas rodomas paprastu tekstu
    console.warn('Lemputės neveikia:', e.message);
  }
  return api;
})();
