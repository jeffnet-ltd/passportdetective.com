// Case No. 001: a real World Wise case, played on the page.
// Same rules as the game: 10 points, one step down (8, 6, 4, 3, 2, 1) for every
// exhibit opened past the first three and every wrong guess; six guesses.
(() => {
  const STEPS = [10, 8, 6, 4, 3, 2, 1];
  const START_OPEN = 3;
  const MAX_GUESSES = 6;
  const ANSWER = 'JPN';

  /** Hardest first, as the game deals them. */
  const EXHIBITS = [
    { src: 'compass', kind: 'Weather desk', alt: 'A weather desk forecast: north of the equator, east of Greenwich. Climate: warm.' },
    { src: 'clock', kind: 'Telegram', alt: 'A telegram: suspect last seen, clocks 9 hours ahead of GMT.' },
    { src: 'crate', kind: 'Shipping crate', alt: 'A crate stamped Fragile, this way up: GIAPPONE. The label is written in Italian.' },
    { src: 'currency', kind: 'Banknote', alt: 'A 50 yen banknote.' },
    { src: 'dial', kind: 'Trunk call', alt: 'A trunk call abroad: +81, scribbled next to the phone.' },
    { src: 'capital', kind: 'Rail and air ticket', alt: "A rail and air ticket to Tokyo, found in the suspect's coat pocket." },
    { src: 'tld', kind: 'Luggage tag', alt: 'A luggage tag: if found, email lost-property@airport.jp.' },
    { src: 'silhouette', kind: 'Outline', alt: 'The outline of the country, cut from an atlas. Not to scale.' },
  ];

  /** Map points (engraved atlas, 1000 wide), how close each is, and the distance from the answer. */
  const SUSPECTS = [
    { code: 'ITA', name: 'Italy', x: 531.4, y: 115.9, near: 'far', km: 9700 },
    { code: 'CHN', name: 'China', x: 772, y: 135.3, near: 'subregion', km: 3100 },
    { code: 'KOR', name: 'South Korea', x: 836.5, y: 136.2, near: 'subregion', km: 900 },
    { code: 'JPN', name: 'Japan', x: 860.9, y: 132.5 },
    { code: 'PHL', name: 'Philippines', x: 843.4, y: 216.9, near: 'region', km: 3100 },
    { code: 'VNM', name: 'Vietnam', x: 795.1, y: 201.2, near: 'region', km: 3900 },
  ];
  const NEAR_LABEL = { neighbour: 'Neighbour!', subregion: 'Same region', region: 'Same continent', far: 'Far away' };
  const PIN = { near: '#d63a2f', mid: '#e8901f', far: '#2f6fd0' };
  const pinColour = (near) => (near === 'neighbour' ? PIN.near : near === 'far' ? PIN.far : PIN.mid);
  /** What the map frames before the solve, and the answer after it. */
  const START_BOX = { x: 500, y: 86, w: 400, h: 160 };
  const ANSWER_BOX = { x: 790, y: 84, w: 140, h: 100 };

  const $ = (id) => document.getElementById(id);
  const board = $('board');
  if (!board) return;
  const SVG = 'http://www.w3.org/2000/svg';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const num = (n) => n.toLocaleString('en-GB');

  let state;
  let viewing = null;

  // ---- Sound: the game's desk sounds, synthesised, only ever after a tap here. ----
  let ac = null;
  let out = null;
  let noiseBuf = null;
  function audio() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ac = new AC();
      out = ac.createGain();
      out.gain.value = 0.5;
      out.connect(ac.destination);
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }
  function env(t, peak, dur, attack = 0.003) {
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(out);
    return g;
  }
  function tone(t, from, to, dur, peak, type = 'sine') {
    const o = ac.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    if (to !== from) o.frequency.exponentialRampToValueAtTime(to, t + dur * 0.8);
    o.connect(env(t, peak, dur));
    o.start(t);
    o.stop(t + dur + 0.05);
  }
  function hiss(t, type, from, to, q, dur, peak, attack) {
    if (!noiseBuf) {
      noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const s = ac.createBufferSource();
    s.buffer = noiseBuf;
    const f = ac.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(from, t);
    if (to !== from) f.frequency.exponentialRampToValueAtTime(to, t + dur);
    s.connect(f);
    f.connect(env(t, peak, dur, attack));
    s.start(t, Math.random() * 0.5);
    s.stop(t + dur + 0.05);
  }
  const SOUNDS = {
    stamp(t) {
      tone(t, 140, 46, 0.18, 0.9);
      hiss(t, 'lowpass', 1400, 300, 0.7, 0.07, 0.55);
      hiss(t, 'bandpass', 3200, 3200, 1.2, 0.025, 0.18);
    },
    solved(t) {
      SOUNDS.stamp(t);
      const b = t + 0.16;
      tone(b, 1760, 1760, 1.5, 0.16);
      tone(b, 4420, 4420, 0.45, 0.05);
      tone(b, 3555, 3555, 0.8, 0.04);
    },
    paper(t) {
      hiss(t, 'bandpass', 700, 2600, 0.9, 0.24, 0.16, 0.07);
    },
    tap(t) {
      const v = 0.94 + Math.random() * 0.12;
      hiss(t, 'bandpass', 3400 * v, 3400 * v, 1.6, 0.014, 0.1, 0.001);
      tone(t, 720 * v, 380, 0.03, 0.07, 'triangle');
    },
  };
  function play(name, delay = 0) {
    if (!audio()) return;
    SOUNDS[name](ac.currentTime + 0.005 + delay);
  }

  // ---- The case ----

  const worth = () => STEPS[Math.min(state.opened - START_OPEN + state.misses.length, STEPS.length - 1)];
  const guessesLeft = () => MAX_GUESSES - state.misses.length - (state.won ? 1 : 0);

  function fresh() {
    return { opened: START_OPEN, misses: [], selected: null, won: false, justOpened: -1 };
  }

  function renderStrips() {
    for (const [id, from] of [['strip-top', 0], ['strip-bottom', 4]]) {
      const strip = $(id);
      strip.replaceChildren();
      for (let i = from; i < from + 4; i++) strip.append(exhibitButton(i));
    }
  }

  function exhibitButton(i) {
    const e = EXHIBITS[i];
    const open = i < state.opened || state.won;
    const isNext = !state.won && i === state.opened;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'exhibit' + (isNext ? ' next' : '') + (i === state.justOpened ? ' fresh' : '');
    if (open) {
      b.setAttribute('aria-label', `Exhibit ${i + 1}: ${e.kind}. Look closer`);
      const img = document.createElement('img');
      img.src = `assets/img/exhibits/${e.src}.webp`;
      img.alt = '';
      img.width = 640;
      img.height = 400;
      const n = document.createElement('span');
      n.className = 'num';
      n.textContent = i + 1;
      b.append(img, n);
      b.addEventListener('click', () => show(i));
    } else {
      const cost = worth() - STEPS[Math.min(state.opened - START_OPEN + state.misses.length + 1, STEPS.length - 1)];
      b.setAttribute('aria-label', isNext ? `Open exhibit ${i + 1}, costs ${cost} ${cost === 1 ? 'point' : 'points'}` : `Exhibit ${i + 1}, sealed`);
      b.disabled = !isNext;
      const env = document.createElement('span');
      env.className = 'envelope';
      env.innerHTML = isNext ? `<span>Open<small>${cost > 0 ? `−${cost} ${cost === 1 ? 'pt' : 'pts'}` : 'free'}</small></span>` : '<span>?</span>';
      b.append(env);
      if (isNext) b.addEventListener('click', openNext);
    }
    return b;
  }

  function openNext() {
    if (state.won || state.opened >= EXHIBITS.length) return;
    state.opened += 1;
    state.justOpened = state.opened - 1;
    play('paper');
    render();
    bump();
    show(state.opened - 1, true);
  }

  function renderSuspects() {
    const box = $('suspects');
    box.replaceChildren();
    for (const s of SUSPECTS) {
      const missed = state.misses.includes(s.code);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'suspect' + (missed ? ' missed' : '');
      b.textContent = s.name;
      b.setAttribute('aria-pressed', String(state.selected === s.code));
      if (missed) {
        b.disabled = true;
        b.setAttribute('aria-label', `${s.name}, already ruled out`);
      }
      if (state.won) b.disabled = true;
      b.addEventListener('click', () => {
        state.selected = s.code;
        play('tap');
        renderSuspects();
        renderPins();
        renderGuess();
      });
      box.append(b);
    }
  }

  function renderGuess() {
    const g = $('guess');
    const s = SUSPECTS.find((x) => x.code === state.selected);
    g.disabled = !s || state.won;
    g.textContent = state.won ? 'Solved' : s ? `Guess ${s.name}` : 'Pick a suspect';
  }

  function pin(x, y, colour, { aim = false, label = '' } = {}) {
    const g = document.createElementNS(SVG, 'g');
    g.setAttribute('class', 'pin-drop');
    const scale = currentBox.w / 260;
    g.setAttribute('transform', `translate(${x} ${y}) scale(${scale})`);
    const needle = document.createElementNS(SVG, 'path');
    needle.setAttribute('d', 'M0 0 L0 -9');
    needle.setAttribute('stroke', '#14245c');
    needle.setAttribute('stroke-width', '1.4');
    const head = document.createElementNS(SVG, 'circle');
    head.setAttribute('cx', '0');
    head.setAttribute('cy', aim ? '-11' : '-10');
    head.setAttribute('r', aim ? '4.2' : '3.6');
    head.setAttribute('fill', colour);
    head.setAttribute('class', 'pin-head');
    g.append(needle, head);
    if (label) {
      const t = document.createElementNS(SVG, 'title');
      t.textContent = label;
      g.append(t);
    }
    return g;
  }

  function renderPins() {
    const pins = $('pins');
    pins.replaceChildren();
    for (const code of state.misses) {
      const s = SUSPECTS.find((x) => x.code === code);
      pins.append(pin(s.x, s.y, pinColour(s.near), { label: `Not ${s.name}: ${NEAR_LABEL[s.near].toLowerCase()}` }));
    }
    const sel = !state.won && SUSPECTS.find((x) => x.code === state.selected);
    if (sel) pins.append(pin(sel.x, sel.y, '#d63a2f', { aim: true }));
  }

  function setStatus(html) {
    $('status').innerHTML = html;
  }

  function bump() {
    const w = $('worth');
    $('worth-n').textContent = worth();
    w.setAttribute('aria-label', `Worth ${worth()} points`);
    w.classList.remove('bump');
    void w.offsetWidth;
    w.classList.add('bump');
  }

  function render() {
    renderStrips();
    renderSuspects();
    renderPins();
    renderGuess();
    $('worth-n').textContent = worth();
    $('worth').setAttribute('aria-label', `Worth ${worth()} points`);
    if (!state.won && !state.lastMiss) {
      const left = guessesLeft();
      setStatus(`${state.opened} of 8 exhibits open&nbsp;· <strong>${left} ${left === 1 ? 'guess' : 'guesses'} left</strong>`);
    }
  }

  function slam(text, { good = false, small = '', hold = 1100 } = {}) {
    board.querySelectorAll('.slam').forEach((n) => n.remove());
    const s = document.createElement('div');
    s.className = 'slam stamp' + (good ? ' good' : '');
    s.style.setProperty('--tilt', good ? '-8deg' : '-11deg');
    s.setAttribute('aria-hidden', 'true');
    s.innerHTML = `${text}${small ? `<small>${small}</small>` : ''}`;
    board.append(s);
    play(good ? 'solved' : 'stamp', 0.09);
    if (hold) {
      setTimeout(() => {
        s.classList.add('leaving');
        setTimeout(() => s.remove(), 420);
      }, hold);
    }
  }

  function guess() {
    const s = SUSPECTS.find((x) => x.code === state.selected);
    if (!s || state.won) return;
    if (s.code === ANSWER) return solve();
    state.misses.push(s.code);
    state.selected = null;
    state.lastMiss = true;
    navigator.vibrate?.([30, 50, 30]);
    slam(`Not ${s.name}`, { small: NEAR_LABEL[s.near].toUpperCase() });
    render();
    bump();
    const left = guessesLeft();
    setStatus(`<strong>${NEAR_LABEL[s.near]}</strong>&nbsp;· Not ${s.name}, ${num(s.km)}&nbsp;km off&nbsp;· ${left} ${left === 1 ? 'guess' : 'guesses'} left`);
    state.lastMiss = false;
  }

  function solve() {
    const score = worth();
    state.won = true;
    const guesses = state.misses.length + 1;
    const exhibits = state.opened;
    closeViewer();
    document.querySelector('.dock').classList.add('done');
    render();
    slam('Solved', { good: true, small: `${exhibits} EXHIBITS · ${guesses} ${guesses === 1 ? 'GUESS' : 'GUESSES'}`, hold: 0 });
    setStatus(`<strong>Japan.</strong> Solved with ${exhibits} exhibits in ${guesses} ${guesses === 1 ? 'guess' : 'guesses'}.`);
    const shape = $('answer-shape');
    shape.setAttribute('fill-opacity', '0.9');
    shape.setAttribute('stroke-width', '0.8');
    flyTo(ANSWER_BOX, 1100);
    $('verdict-title').textContent = `+${score} ${score === 1 ? 'point' : 'points'}. Case closed.`;
    $('verdict-text').innerHTML =
      score >= 8
        ? `Cracked for ${score}: that's a <strong>gold seal</strong> in your passport. That was one country. The game has 211 countries and territories, dealt from fresh evidence every time.`
        : `Japan is stamped in your passport. Crack a case for 8 points or more and it gets a <strong>gold seal</strong>. That was one country; the game has 211 countries and territories.`;
    setTimeout(() => {
      const c = $('closed');
      c.classList.add('open');
      play('paper');
      if (c.getBoundingClientRect().top > innerHeight * 0.8) c.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'center' });
    }, reduced.matches ? 0 : 1300);
  }

  // ---- The big exhibit over the board ----

  function show(i, isNew = false) {
    viewing = i;
    const e = EXHIBITS[i];
    const v = $('viewer');
    $('viewer-label').textContent = `${isNew ? 'NEW EVIDENCE · ' : ''}EXHIBIT ${i + 1} OF 8 · ${e.kind.toUpperCase()}`;
    const img = $('viewer-img');
    img.src = `assets/img/exhibits/${e.src}.webp`;
    img.alt = e.alt;
    img.style.animation = 'none';
    void img.offsetWidth;
    img.style.animation = '';
    const last = (state.won ? EXHIBITS.length : state.opened) - 1;
    $('viewer-prev').disabled = i === 0;
    $('viewer-next').disabled = i >= last;
    v.classList.add('open');
    $('viewer-close').focus({ preventScroll: true });
  }
  function closeViewer() {
    if (viewing === null) return;
    const back = viewing;
    viewing = null;
    $('viewer').classList.remove('open');
    const target = board.querySelectorAll('.exhibit')[back];
    target?.focus({ preventScroll: true });
  }
  $('viewer-close').addEventListener('click', closeViewer);
  $('viewer-prev').addEventListener('click', () => viewing > 0 && show(viewing - 1));
  $('viewer-next').addEventListener('click', () => show(viewing + 1));
  $('viewer').addEventListener('click', (ev) => ev.target === $('viewer') && closeViewer());
  document.addEventListener('keydown', (ev) => {
    if (viewing === null) return;
    if (ev.key === 'Escape') closeViewer();
    if (ev.key === 'ArrowLeft' && viewing > 0) show(viewing - 1);
    if (ev.key === 'ArrowRight' && !$('viewer-next').disabled) show(viewing + 1);
  });

  // ---- The map: framed to the pane, flown to the answer at the end ----

  const map = $('map');
  let currentBox = START_BOX;
  /** The viewBox that shows `box` whole at the pane's own shape. */
  function fitted(box) {
    const r = map.getBoundingClientRect();
    const aspect = r.width && r.height ? r.width / r.height : 2.4;
    let { x, y, w, h } = box;
    if (w / h < aspect) {
      const nw = h * aspect;
      x -= (nw - w) / 2;
      w = nw;
    } else {
      const nh = w / aspect;
      y -= (nh - h) / 2;
      h = nh;
    }
    return { x, y, w, h };
  }
  function setBox(b) {
    map.setAttribute('viewBox', `${b.x} ${b.y} ${b.w} ${b.h}`);
  }
  function frame() {
    const b = fitted(currentBox);
    setBox(b);
  }
  function flyTo(box, ms) {
    const from = fitted(currentBox);
    const to = fitted(box);
    currentBox = box;
    if (reduced.matches) return setBox(to);
    const t0 = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    (function step(now) {
      const t = Math.min(1, (now - t0) / ms);
      const k = ease(t);
      setBox({ x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k, w: from.w + (to.w - from.w) * k, h: from.h + (to.h - from.h) * k });
      if (t < 1) requestAnimationFrame(step);
    })(t0);
  }
  new ResizeObserver(frame).observe($('map-pane'));

  // ---- Wire up ----

  $('guess').addEventListener('click', guess);
  $('again').addEventListener('click', () => {
    state = fresh();
    $('closed').classList.remove('open');
    document.querySelector('.dock').classList.remove('done');
    board.querySelectorAll('.slam').forEach((n) => n.remove());
    const shape = $('answer-shape');
    shape.setAttribute('fill-opacity', '0');
    shape.setAttribute('stroke-width', '0');
    currentBox = START_BOX;
    frame();
    render();
    bump();
    $('case').scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
  });

  state = fresh();
  render();
  frame();

  // ---- Today's post: today's real date and post number on the postmark ----
  const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const now = new Date();
  const epoch = new Date(2026, 11, 11);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const postNo = Math.round((today - epoch) / 86400000) + 1;
  if ($('pm-day')) {
    $('pm-day').textContent = `${now.getDate()} ${MONTHS[now.getMonth()]}`;
    $('pm-year').textContent = String(now.getFullYear());
    if (postNo >= 1) $('pm-no').textContent = `NO. ${postNo}`;
  }
  document.querySelectorAll('.year').forEach((n) => (n.textContent = String(now.getFullYear())));
})();
