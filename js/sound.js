// ============================================================================
// GARSAS. Muzika kuriama pačioje naršyklėje, todėl jokių dainų failų nėra.
// Groja tik paspaudus garso mygtuką arba suradus tam tikras paslaptis.
// ============================================================================
const Sound = (() => {
  let ctx = null, out, echo, meter, data, timer = 0, next = 0, beat = 0, on = false, disco = false;
  const CHORDS = [[45, 57, 60, 64, 67, 71], [41, 53, 57, 60, 64, 69], [48, 55, 60, 64, 67, 71], [43, 55, 59, 62, 66, 69]];
  const RIFF = [1, 3, 5, 4, 2, 5, 3, 4];
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);

  function open() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      out = ctx.createGain(); out.gain.value = 0.0001;
      const squeeze = ctx.createDynamicsCompressor();
      meter = ctx.createAnalyser(); meter.fftSize = 256; meter.smoothingTimeConstant = 0.72; data = new Uint8Array(128);
      out.connect(squeeze); squeeze.connect(meter); meter.connect(ctx.destination);
      echo = ctx.createDelay(1); echo.delayTime.value = 0.36;
      const back = ctx.createGain(); back.gain.value = 0.38;
      echo.connect(back); back.connect(echo); echo.connect(out);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return true;
  }

  function note(m, t, len, { type = 'triangle', vol = 0.1, cut = 2200, soft = 0.01, wet = false, to = out } = {}) {
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = type; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.value = cut;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + soft); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(f); f.connect(g); g.connect(to); if (wet) g.connect(echo);
    o.start(t); o.stop(t + len + 0.05);
  }
  function kick(t, vol = 0.5) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.32);
  }
  function hat(t) {
    const n = Math.floor(ctx.sampleRate * 0.05), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = b; f.type = 'highpass'; f.frequency.value = 7000; g.gain.value = 0.12;
    s.connect(f); f.connect(g); g.connect(out); s.start(t);
  }

  function play() {
    const len = 60 / (disco ? 120 : 86) / 2;                    // aštuntinė nata
    if (next < ctx.currentTime) next = ctx.currentTime + 0.06;
    while (next < ctx.currentTime + 0.35) {
      const c = CHORDS[Math.floor(beat / 16) % 4], i = beat % 16;
      if (disco) {
        if (i % 2 === 0) kick(next); else hat(next);
        note(c[0] - (i % 2 ? 0 : 12), next, len * 0.9, { type: 'sawtooth', vol: 0.13, cut: 520 });
        if (i % 4 === 3) c.slice(1, 5).forEach((m) => note(m + 12, next, 0.16, { type: 'square', vol: 0.028, cut: 2600, wet: true }));
      } else {
        if (i === 0) c.slice(1).forEach((m, k) => note(m, next + k * 0.03, len * 17, { type: 'sine', vol: 0.055, soft: 0.9, cut: 1400 }));
        if (i % 8 === 0) { note(c[0] - 12, next, len * 7, { type: 'sine', vol: 0.24, soft: 0.03 }); kick(next, 0.22); }
        if (i % 2 === 0 || i % 5 === 3) note(c[RIFF[(i + Math.floor(beat / 16)) % 8]] + 12, next, 0.7, { vol: 0.075, wet: true });
      }
      next += len; beat++;
    }
  }

  return {
    get on() { return on; },
    start(party = false) {
      if (!open()) return;
      if (party !== disco) beat = 0;
      disco = party; on = true;
      out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setTargetAtTime(0.62, ctx.currentTime, 0.25);
      clearInterval(timer); timer = setInterval(play, 90); play();
    },
    stop() {
      on = false; disco = false; clearInterval(timer);
      if (ctx) { out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.18); }
    },
    // Viena do–re–mi gamos nata: 1 – do, 8 – aukštas do
    tone(n) {
      if (!open()) return;
      note([60, 62, 64, 65, 67, 69, 71, 72][n - 1] + 12, ctx.currentTime, 0.9, { vol: 0.16, to: meter });
    },
    levels() {
      if (!on || !ctx) return null;
      meter.getByteFrequencyData(data);
      const avg = (a, b) => { let s = 0; for (let i = a; i < b; i++) s += data[i]; return s / (b - a) / 255; };
      return [Math.min(1, avg(0, 3) * 1.05), Math.min(1, avg(3, 10) * 1.35), Math.min(1, avg(10, 40) * 2.2)];
    },
    hush(hidden) { if (ctx && on) hidden ? ctx.suspend() : ctx.resume(); },
  };
})();
