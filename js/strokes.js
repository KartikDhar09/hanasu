// Stroke-order board: draws a kanji or basic kana stroke by stroke, with play / step / numbers controls.
// Since v6.5 this is a widget, not a screen of its own: js/study.js puts it on every kanji page and on the kana
// stroke pages (the old Strokes screen was merged into Kanji at the user's request, 2026-11-28).
// Stroke data: KanjiVG (CC BY-SA 3.0), one small file per character in /strokes, made by scripts/strokes.mjs and
// fetched only when that character's page is opened.
import { BASIC_HIRA, BASIC_KATA } from './kana-data.js';
import { toRomaji } from './conjugate.js';
import { icon } from './icons.js';

export const KANA = { hira: BASIC_HIRA, kata: BASIC_KATA };
export const scriptOf = ch => BASIC_HIRA.includes(ch) ? 'hira' : BASIC_KATA.includes(ch) ? 'kata' : null;
// Katakana are read through their hiragana twin; を/ヲ get the spelling learners also meet (wo).
export const kanaRomaji = ch => { const r = toRomaji(ch.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60))); return ch === 'を' || ch === 'ヲ' ? 'o (wo)' : r; };

const SVG = 'http://www.w3.org/2000/svg';
// Paths are attached with setAttribute, never innerHTML, and only drawing commands pass: a tampered stroke file
// can't inject markup.
const SAFE_PATH = /^[MmCcSsLlHhVvZz0-9.,\s-]+$/;
const fileFor = ch => `/strokes/${ch.codePointAt(0).toString(16).padStart(5, '0')}.json`;
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const cache = new Map();

function loadStrokes(ch) {
  if (!cache.has(ch)) cache.set(ch, fetch(fileFor(ch)).then(r => r.ok ? r.json() : null).then(d => {
    if (!d || !Array.isArray(d.p) || !d.p.every(p => typeof p === 'string' && SAFE_PATH.test(p))) return null;
    return { p: d.p, n: Array.isArray(d.n) && d.n.length === d.p.length ? d.n : [] };
  }).catch(() => null));
  return cache.get(ch);
}

// Small copies of a kanji with some strokes coloured, for the "How it's built" parts (v6.7). Markup from study.js:
// <svg class="kmini" data-ch="海" data-hl="1,2,3">; this fills each one once the stroke file is in (it is usually
// cached already, because the board on the same page asked for it first). Built with createElementNS, like the board.
export async function fillMinis(root = document) {
  for (const svg of root.querySelectorAll('svg.kmini[data-ch]:not([data-done])')) {
    svg.dataset.done = '1';
    const data = await loadStrokes(svg.dataset.ch);
    if (!data) continue; // offline: the chip still shows the part's shape and meaning
    const on = new Set(svg.dataset.hl.split(',').map(Number));
    data.p.forEach((d, i) => { const p = document.createElementNS(SVG, 'path'); p.setAttribute('d', d); p.setAttribute('class', on.has(i + 1) ? 'on' : 'off'); svg.append(p); });
  }
}

// One board per module that shows it. Only one board is on screen at a time, so the elements are found by id.
export function createStrokeBoard() {
  let st = null; // { ch, data, step, numbers, playing, isPlaying, paths, nums }

  // `extra` = buttons the page adds to the second control row (Hear it, for kana).
  const html = (ch, extra = '') => `
    <div class="board" id="board" aria-label="Stroke order of ${ch}" role="img">
      <svg viewBox="0 0 109 109" id="strokes" aria-hidden="true"><path class="guide-line" d="M54.5 0V109M0 54.5H109"/></svg>
    </div>
    <div class="stroke-count" id="count" aria-live="polite">Loading…</div>
    <div class="row center stroke-controls">
      <button class="btn icon" data-act="stroke-prev" aria-label="Previous stroke">‹</button>
      <button class="btn primary" data-act="stroke-play" id="play">${icon('start')} Play</button>
      <button class="btn icon" data-act="stroke-next" aria-label="Next stroke">›</button>
    </div>
    <div class="row center">
      <button class="btn small ghost" data-act="stroke-numbers" id="nums">${icon('numbers')} Hide numbers</button>${extra}
    </div>`;

  // Call right after the page with html(ch) is rendered. Plays once on open, like the old Strokes screen.
  async function show(ch) {
    st = { ch, data: null, step: 0, numbers: true, playing: 0 };
    const s = st;
    const data = await loadStrokes(ch);
    if (st !== s) return; // the user moved to another page while it loaded
    if (!data) {
      // Offline without the file: still show the character itself, since the kanji page has no other big copy of it.
      document.getElementById('board')?.insertAdjacentHTML('beforeend', `<div class="kbig board-fallback" lang="ja">${ch}</div>`);
      const c = document.getElementById('count'); if (c) c.textContent = 'Couldn’t load the strokes. Check your connection and try again.';
      return;
    }
    st.data = data;
    build();
    st.step = data.p.length;
    draw();
    play();
  }

  // Each stroke is one <path>; numbers sit beside the stroke's start, as in printed stroke-order charts.
  function build() {
    const svg = document.getElementById('strokes');
    st.data.p.forEach(d => { const g = document.createElementNS(SVG, 'path'); g.setAttribute('d', d); g.setAttribute('class', 'ghost'); svg.append(g); });
    st.paths = st.data.p.map(d => { const p = document.createElementNS(SVG, 'path'); p.setAttribute('d', d); p.setAttribute('class', 'stroke'); svg.append(p); return p; });
    st.nums = st.data.n.map(([x, y], i) => { const t = document.createElementNS(SVG, 'text'); t.setAttribute('x', x); t.setAttribute('y', y); t.setAttribute('class', 'num'); t.textContent = i + 1; svg.append(t); return t; });
  }

  // Strokes before the current step are drawn; the current one is highlighted.
  function draw() {
    const n = st.paths.length;
    st.paths.forEach((p, i) => {
      p.getAnimations?.().forEach(a => a.cancel());
      p.style.strokeDasharray = p.style.strokeDashoffset = '';
      p.classList.toggle('done', i < st.step);
      p.classList.toggle('current', i === st.step - 1 && st.step < n);
    });
    st.nums.forEach((t, i) => { t.classList.toggle('shown', st.numbers && i < st.step); });
    document.getElementById('count').textContent = st.step === 0 ? `${n} strokes` : `Stroke ${st.step} of ${n}`;
  }

  // Draws the strokes in order, one after another, the way a pen would.
  async function play() {
    if (!st?.data) return;
    // Tied to this character's state: opening another page makes a new st (whose counter starts again at 0),
    // so checking the counter alone let an old animation run on into the new page.
    const s = st, token = ++s.playing;
    const live = () => st === s && s.playing === token;
    st.isPlaying = true;
    const btn = document.getElementById('play');
    btn.innerHTML = icon('pause') + ' Stop';
    if (reduceMotion()) {
      for (let i = 1; i <= s.paths.length; i++) { if (!live()) return; s.step = i; draw(); await wait(500); }
    } else {
      s.step = 0; draw();
      for (let i = 0; i < s.paths.length; i++) {
        if (!live()) return;
        s.step = i + 1; draw();
        const p = s.paths[i], len = p.getTotalLength();
        p.classList.add('current');
        p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
        await p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: Math.max(280, len * 9), easing: 'ease-in-out', fill: 'forwards' }).finished.catch(() => {});
        if (!live()) return;
        p.style.strokeDashoffset = 0;
        await wait(120);
      }
      if (live()) draw();
    }
    if (live()) { s.isPlaying = false; btn.innerHTML = icon('also') + ' Replay'; }
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const stop = () => { if (!st) return; st.playing++; st.isPlaying = false; const b = document.getElementById('play'); if (b) b.innerHTML = icon('start') + ' Play'; };

  function stepBy(d) {
    if (!st?.data) return;
    stop();
    st.step = Math.max(0, Math.min(st.paths.length, st.step + d));
    draw();
  }

  function toggleNumbers() {
    if (!st?.data) return;
    st.numbers = !st.numbers;
    document.getElementById('nums').innerHTML = icon('numbers') + (st.numbers ? ' Hide numbers' : ' Show numbers');
    draw();
  }

  const actions = {
    'stroke-play': () => (st?.isPlaying ? (stop(), draw()) : play()),
    'stroke-prev': () => stepBy(-1),
    'stroke-next': () => stepBy(1),
    'stroke-numbers': () => toggleNumbers(),
  };

  // clear() runs on every route change: bumping the counter ends a running animation before the page is replaced.
  return { html, show, actions, clear() { if (st) st.playing++; st = null; } };
}
