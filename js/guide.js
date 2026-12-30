// ============================================================================
// Diegimo instrukcija: judantys paveikslėliai kiekvienam žingsniui
// Pavadinimai mygtukuose paimami iš pačių žingsnių tekstų (tai, kas juose parašyta kabutėse)
// ============================================================================
const Guide = (() => {
  const guide = $('#guide'), stage = $('#stage'), dialog = $('#next'), home = guide.parentElement, prev = $('#prev'), fwd = $('#fwd');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let sys = 'iPhone', app = 'SoundZ', portable = false, at = 0, seen = false, held = false, file = null;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const quoted = (key) => [...Site.t(key).matchAll(/[“”„«「『‘‚]\s*([^“”„«»」』’]+?)\s*[”“»」』’]/g)].map((m) => m[1]);
  const box = (x, y, w, h, r, c = 'fl', more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}" ${more}/>`;
  // tekstas pats susitraukia, kad tilptų į nurodytą plotį
  const txt = (x, y, s, size = 11, c = '', wide = 0) => {
    const len = [...String(s)].reduce((n, ch) => n + (/[\u3000-\u9fff\uac00-\ud7af]/.test(ch) ? 1.02 : 0.6), 0);
    return `<text x="${x}" y="${y}" class="${c}" style="font-size:${(wide ? Math.min(size, wide / len) : size).toFixed(1)}px">${esc(s)}</text>`;
  };
  const g = (c, ...inside) => `<g class="${c}">${inside.join('')}</g>`;
  const tap = (x, y, slot = 'a', from = [34, 60]) => `<g transform="translate(${x} ${y})"><g class="tap t${slot}" style="--fx:${from[0]}px;--fy:${from[1]}px"><circle r="13" class="ring"/><circle r="9" class="dot"/></g></g>`;
  const icon = (x, y, s) => box(x, y, s, s, s * 0.26, 'ink') + `<text x="${x + s / 2}" y="${y + s * 0.68}" class="mid inv" style="font-size:${s * 0.5}px;font-weight:600">${app[0]}</text>`;
  const share = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" class="line"><path d="M-3.5 -2H-7V9H7V-2H3.5M0 4V-10M-4 -6L0 -10L4 -6"/></g>`;
  const check = (x, y, r = 16) => `<g transform="translate(${x} ${y})"><circle r="${r}" class="ink"/><path d="M${-r * 0.42} ${r * 0.02}L${-r * 0.1} ${r * 0.34}L${r * 0.46} ${-r * 0.32}" class="line inv"/></g>`;
  const blocks = (x, y, w, n) => Array.from({ length: n }, (_, i) => box(x, y + i * 22, w * [1, 0.82, 0.92, 0.7][i % 4], 12, 6)).join('');

  const phone = (inside) => `<svg viewBox="0 0 220 400" class="ph"><clipPath id="glass"><rect x="17" y="7" width="186" height="386" rx="25"/></clipPath><g clip-path="url(#glass)">${inside}</g><rect x="15" y="5" width="190" height="390" rx="28" class="edge"/><rect x="88" y="14" width="44" height="11" rx="5.5" class="ink"/></svg>`;
  const desk = (inside) => `<svg viewBox="0 0 420 290" class="de"><clipPath id="glass"><rect x="12" y="8" width="396" height="240" rx="12"/></clipPath><g clip-path="url(#glass)">${inside}</g><rect x="11" y="7" width="398" height="242" rx="13" class="edge"/><path d="M170 250L164 276M250 250L256 276M148 278H272" class="line"/></svg>`;
  const win = (x, y, w, h, mac, ...inside) => box(x, y, w, h, 9, 'card') + (mac ? [0, 1, 2].map((i) => `<circle cx="${x + 13 + i * 10}" cy="${y + 12}" r="3" class="hi"/>`).join('') : `<path d="M${x + w - 18} ${y + 9}l6 6m0 -6l-6 6M${x + w - 36} ${y + 12}h7" class="line thin"/>`) + inside.join('');

  const safari = (...more) => txt(110, 74, app, 25, 'mid big') + blocks(40, 100, 140, 4) + box(40, 200, 64, 64, 10) + box(116, 200, 64, 64, 10)
    + box(28, 318, 164, 26, 13, 'card') + txt(110, 335, 'purelogic.fun', 11, 'mid') + `<path d="M46 361l-6 6l6 6M74 361l6 6l-6 6M146 361h8v12h-8zM154 361h8v12h-8zM176 361h10v10h-10zM173 364v10h10" class="line dimmed"/>` + share(110, 367) + more.join('');
  const sheet = (label) => box(17, 118, 186, 290, 20, 'card') + box(98, 126, 24, 4, 2, 'hi') + icon(32, 142, 34) + txt(76, 157, app, 13, 'strong') + txt(76, 171, 'purelogic.fun', 10, 'soft')
    + box(30, 194, 160, 34, 9) + box(30, 234, 160, 34, 9) + box(30, 284, 160, 40, 9, 'hi') + txt(42, 308, label, 11.5, 'strong', 112) + `<path d="M166 296h16v16h-16zM174 300v8M170 304h8" class="line thin"/>` + box(30, 332, 160, 34, 9);
  const homeScreen = (...more) => Array.from({ length: 11 }, (_, i) => box(33 + (i % 4) * 41, 58 + Math.floor(i / 4) * 52, 30, 30, 8)).join('') + more.join('');
  const pageDesk = (...inside) => win(28, 24, 364, 210, false, box(44, 48, 230, 18, 9), txt(56, 61, 'purelogic.fun', 10.5, 'soft'), ...inside);

  const SCENES = {
    i1: () => phone(g('hideA', box(26, 176, 168, 44, 14, 'card'), txt(110, 203, 'purelogic.fun', 14, 'mid strong'), `<g transform="translate(110 110)" class="line"><circle r="24"/><path d="M11 -11L4 4L-11 11L-4 -4Z"/></g>`) + g('showA', safari()) + tap(150, 200)),
    i2: () => phone(safari() + g('beat', `<circle cx="110" cy="367" r="17" class="line"/>`) + g('riseA', sheet(quoted('i3')[0] || '+')) + tap(110, 367)),
    i3: () => phone(safari() + sheet(quoted('i3')[0] || '+') + g('flashB', box(30, 284, 160, 40, 9, 'ink'), txt(42, 308, quoted('i3')[0] || '+', 11.5, 'strong inv', 112)) + tap(130, 304, 'b')),
    i4: () => phone(g('hideB', box(17, 60, 186, 340, 20, 'card'), icon(32, 124, 40), box(82, 124, 108, 40, 9), txt(92, 149, app, 14, 'strong'), `<path d="M${app === 'SoundZ' ? 142 : 140} 135v19" class="line caret"/>`, txt(190, 91, quoted('i4')[0] || 'Add', 13, 'end strong', 90)) + g('showB', homeScreen(g('pop', icon(156, 162, 30)), txt(171, 203, app, 7.5, 'mid'))) + tap(176, 87, 'a', [-40, 90])),
    a1: () => phone(txt(110, 74, app, 25, 'mid big') + blocks(40, 100, 140, 6) + box(30, 40, 160, 0.1, 0) + g('riseA', box(26, 292, 168, 56, 14, 'card'), icon(36, 303, 34), txt(80, 318, `${app}.apk`, 12, 'strong', 104), g('fill', box(80, 328, 100, 5, 2.5, 'ink')), box(80, 328, 100, 5, 2.5)) + tap(120, 320, 'b')),
    a2: () => phone(icon(88, 72, 44) + txt(110, 138, 'Chrome', 13, 'mid strong') + box(28, 168, 164, 52, 14) + txt(38, 197, quoted('a2')[0] || '', 11, 'strong', 100) + g('sw', box(146, 182, 34, 22, 11, 'hi'), g('swOn', box(146, 182, 34, 22, 11, 'ink')), `<circle cx="157" cy="193" r="7.5" class="knob"/>`) + blocks(34, 244, 150, 3) + tap(163, 193)),
    a4: () => phone(blocks(40, 60, 140, 12) + box(28, 110, 164, 190, 20, 'card') + `<path d="M110 130l20 7v15c0 12-9 20-20 25c-11-5-20-13-20-25v-15zM110 142v14M110 162v2" class="line"/>` + blocks(46, 196, 128, 2) + g('hideA', txt(110, 272, quoted('a4')[0] || '…', 11.5, 'mid under', 120)) + g('showA', box(42, 238, 136, 28, 14, 'ink'), txt(110, 256, quoted('a4')[1] || 'OK', 11, 'mid inv strong', 116)) + tap(110, 270) + tap(110, 251, 'b')),
    a3: () => phone(homeScreen() + g('hideB', box(28, 132, 164, 136, 20, 'card'), icon(88, 148, 44), txt(110, 212, app, 14, 'mid strong'), g('hideA', box(104, 230, 72, 25, 12.5, 'ink'), txt(140, 246, quoted('a3')[0] || 'OK', 11, 'mid inv strong', 62)), g('showA', box(46, 238, 128, 6, 3), g('fillB', box(46, 238, 128, 6, 3, 'ink')))) + g('showB', g('pop', icon(156, 162, 30)), txt(171, 203, app, 7.5, 'mid')) + tap(142, 243)),
    w1: () => desk(pageDesk(txt(60, 110, app, 26, 'big'), blocks(60, 128, 130, 3), g('showA', box(230, 74, 150, 62, 9, 'card'), icon(242, 86, 30), txt(282, 100, `${app}-Setup.exe`, 10.5, 'strong', 90), box(282, 110, 86, 5, 2.5), g('fillB', box(282, 110, 86, 5, 2.5, 'ink'))), `<path d="M352 50v12M347 57l5 5l5 -5M346 66h12" class="line"/>`) + tap(330, 106, 'b')),
    p1: () => desk(pageDesk(box(230, 74, 150, 62, 9, 'card'), icon(242, 86, 30), txt(282, 100, `${app}-Portable.exe`, 10.5, 'strong', 90), blocks(60, 100, 130, 4)) + g('showA', win(70, 44, 280, 170, false, box(84, 70, 60, 130, 7), box(154, 70, 182, 78, 7), blocks(154, 162, 150, 2), txt(245, 116, app, 20, 'mid big'))) + tap(318, 106)),
    w2: () => desk(box(12, 8, 396, 240, 0) + box(70, 38, 280, 180, 4, 'card') + txt(90, 70, 'Windows', 17, 'big') + blocks(90, 88, 200, 2) + g('hideA', txt(90, 152, quoted('w2')[0] || '…', 12.5, 'under', 180)) + g('showA', box(90, 138, 160, 10, 5), box(90, 156, 120, 10, 5), box(222, 180, 112, 26, 3, 'ink'), txt(278, 197, quoted('w2')[1] || 'OK', 11, 'mid inv strong', 100)) + tap(118, 148) + tap(278, 194, 'b')),
    w3: () => desk(box(12, 8, 396, 240, 0) + win(80, 40, 260, 170, false, icon(100, 64, 40), txt(154, 90, app, 18, 'big'), g('hideA', box(100, 124, 220, 22, 5), txt(110, 139, `C:\\${app}`, 10.5, 'soft'), box(254, 172, 66, 24, 5, 'ink'), `<path d="M282 178l6 6l-6 6" class="line inv"/>`), g('showA', box(100, 132, 220, 8, 4), g('fillB', box(100, 132, 220, 8, 4, 'ink'))), g('showB', check(287, 180))) + tap(287, 184)),
    m1: () => desk(box(12, 8, 396, 14, 0) + win(130, 34, 160, 196, true, `<rect x="180" y="62" width="60" height="38" rx="5" class="line"/><path d="M172 106h76" class="line"/>`, txt(210, 130, 'Mac', 14, 'mid strong'), box(150, 144, 120, 24, 6, 'hi'), txt(210, 160, 'Apple M1 / Intel', 10.5, 'mid strong', 112), blocks(158, 180, 104, 2)) + g('beat', `<rect x="145" y="140" width="130" height="32" rx="9" class="line"/>`) + tap(262, 156)),
    m2: () => desk(box(12, 8, 396, 14, 0) + win(70, 44, 280, 170, true, `<path d="M190 128h32M214 120l9 8l-9 8" class="line dimmed"/>`, `<path d="M248 104h20l6 7h34v42h-60z" class="line"/>`, `<path d="M270 143l9 -20l9 20M273 137h12" class="line thin"/>`) + g('drag', icon(106, 104, 50)) + `<g transform="translate(131 132)"><g class="tap drag2"><circle r="13" class="ring"/><circle r="9" class="dot"/></g></g>`),
    m3: () => desk(box(12, 8, 396, 14, 0) + g('hideA', icon(185, 96, 52), txt(211, 166, app, 12, 'mid')) + g('showA', win(135, 52, 150, 156, true, icon(190, 76, 40), `<g transform="translate(228 112)"><circle r="10" class="ink"/><path d="M0 -5V1M0 4.5V5" class="line inv"/></g>`, blocks(155, 132, 110, 2), box(155, 178, 110, 20, 6, 'hi'))) + tap(211, 122)),
    m4: () => desk(box(12, 8, 396, 14, 0) + win(50, 34, 320, 200, true, box(62, 60, 84, 164, 7), box(70, 98, 68, 20, 5, 'hi'), txt(76, 111, quoted('m4')[0] || '…', 8.5, 'strong', 58), `<clipPath id="pane"><rect x="156" y="58" width="206" height="168"/></clipPath><g clip-path="url(#pane)">${g('scroll', blocks(166, 70, 170, 7), box(162, 236, 194, 62, 8), icon(172, 248, 28), blocks(208, 250, 60, 2), box(276, 252, 74, 26, 6, 'ink'), txt(313, 269, quoted('m4')[1] || 'OK', 10, 'mid inv strong', 66))}</g>`) + tap(313, 169, 'b')),
  };
  const STEPS = { iPhone: ['i1', 'i2', 'i3', 'i4'], Android: ['a1', 'a2', 'a3', 'a4'], Windows: ['w1', 'w2', 'w3'], Mac: ['m1', 'm2', 'm3', 'm4'] };
  const list = () => (sys === 'Windows' && portable ? ['p1', 'w2'] : STEPS[sys]);
  const buttons = () => $$(`#guide [data-sys=${sys}] .count button`).filter((b) => !b.parentElement.hidden);

  function show(i) {
    const keys = list(); at = (i + keys.length) % keys.length;
    stage.innerHTML = SCENES[keys[at]]();
    stage.firstElementChild.classList.add('tick');
    buttons().forEach((b, n) => { if (n === at) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    // lange matomas tik vienas žingsnis
    $('#step').textContent = `${at + 1} / ${keys.length}`; prev.hidden = !at; fwd.textContent = Site.t(at === keys.length - 1 ? 'done' : 'fwd');
    dialog.dataset.at = at;
  }
  function draw() {
    $$('#guide [data-sys]').forEach((el) => { el.hidden = el.dataset.sys !== sys; });
    $$('#guide [data-only]').forEach((el) => { el.hidden = (el.dataset.only === 'portable') !== portable; });
    const link = SITE.downloads[app.toLowerCase()].web, a = $('#openweb');
    a.textContent = dialog.open ? Site.t('web') : app; a.href = link;
    $$('#guide [data-for]').forEach((el) => { el.hidden = dialog.open && el.dataset.for !== app; });
    show(0);
  }
  // žingsniai eina patys, kol lankytojas pasirenka vieną iš jų
  stage.addEventListener('animationiteration', (e) => { if (e.animationName === 'tick' && !held && !calm.matches) show(at + 1); });
  new IntersectionObserver((en) => { seen = en[en.length - 1].isIntersecting; stage.classList.toggle('stop', !seen); }).observe(stage);
  guide.addEventListener('click', async (e) => {
    const b = e.target.closest('.count button');
    if (b) { held = true; show(buttons().indexOf(b)); return; }
    if (e.target.closest('#copy')) {
      const url = new URL(SITE.downloads[app.toLowerCase()].web, location.href).href, c = $('#copy');
      try { await navigator.clipboard.writeText(url); c.textContent = Site.t('copied'); setTimeout(() => { c.textContent = Site.t('copy'); }, 2200); } catch (err) { prompt('', url); }
    }
  });
  // paspaudus mygtuką, instrukcija atsidaro lange ir eina po vieną žingsnį. „far“ – failas skirtas telefonui, o žiūrima iš kompiuterio
  const url = (d) => (d.from || SITE.from) + encodeURIComponent(d.file);
  function open(which, d, far) {
    sys = d.system; app = which.name; portable = d.note === 'portable'; held = true; file = d.file ? d : null;
    $('#next h2').textContent = `${app}, ${sys === 'iPhone' ? 'iPhone' : sys}`;
    dialog.classList.toggle('scan', !!far);
    const again = $('#again'); again.hidden = !file; again.textContent = Site.t(far ? 'anyway' : 'again');
    if (file) { again.href = url(d); again.download = d.file; }
    $('#next .slot').append(guide); if (!dialog.open) dialog.showModal(); draw(); dialog.scrollTop = 0; fwd.focus({ preventScroll: true });
  }
  $('#next .far svg').innerHTML = `<path d="${SITE.qr}"/>`;
  $('#again').addEventListener('click', () => { dialog.classList.remove('scan'); $('#again').textContent = Site.t('again'); });
  prev.addEventListener('click', () => { show(at - 1); dialog.scrollTop = 0; });
  fwd.addEventListener('click', () => { if (at === list().length - 1) dialog.close(); else { show(at + 1); dialog.scrollTop = 0; } });
  dialog.addEventListener('close', () => { if (dialog.open) return; home.append(guide); portable = false; held = false; app = 'SoundZ'; if (STEPS[Device.pick]) sys = Device.pick; draw(); });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  Site.onLanguage(draw);
  return { open, set(system) { if (!STEPS[system]) return; sys = system; app = 'SoundZ'; portable = false; held = false; draw(); } };
})();
Device.onPick((d) => Guide.set(d));
