// Crossword tab (#cross, #cross/n4; v6.9, user's request 2026-12-03: "a new tab like a crossword to learn new words
// with meaning, with two tabs in it, N5 and N4"). Lazy section 'crossword', loaded by js/app.js.
// The clue is the English meaning (with the word's picture, and Hinglish when that setting is on); the answer is the
// word's kana. Typing is by an on-screen kana keypad, because most learners' phones have no Japanese keyboard turned on.
// Nothing is saved (the no-tracking rule): each level keeps its puzzle in memory until the app is closed.
import { WORDS } from './vocab-data.js';
import { pool, makePuzzle, keypad } from './crossword-gen.js';
import { sayable } from './core.js';
import { prefetchClip } from './clips.js';
import { icon } from './icons.js';

const LEVELS = ['n5', 'n4'];
const POOLS = Object.fromEntries(LEVELS.map(l => [l, { hira: pool(WORDS, l, 'hira'), kata: pool(WORDS, l, 'kata') }]));
const KATA_EVERY = 4; // every 4th puzzle of a level is all katakana (see pool() in crossword-gen.js for why)
const key = (r, c) => `${r},${c}`;

export function initCrossword(ctx) {
  const { esc, render, speak } = ctx;
  const S = () => ctx.S();
  let level = 'n5';
  const games = {}; // level → game; switching N5 / N4 keeps both in progress

  const made = { n5: 0, n4: 0 }; // puzzles made per level this session, for the katakana turn
  function newGame(lv) {
    const script = ++made[lv] % KATA_EVERY === 0 ? 'kata' : 'hira';
    const puz = makePuzzle(POOLS[lv][script]);
    // makePuzzle has never failed in 600 seeded runs, but if it ever did, try once more rather than show nothing.
    const p = puz || makePuzzle(POOLS[lv].hira);
    p.script = puz ? script : 'hira';
    const first = p.entries[0];
    games[lv] = { puz: p, keys: keypad(p), fill: new Map(), bad: new Set(), solved: new Set(), shown: new Set(),
      sel: { r: first.r, c: first.c }, dir: first.dir };
    p.entries.forEach(e => prefetchClip(sayable(e.w.jp, e.w.kana)));
  }
  const game = () => games[level] || (newGame(level), games[level]);

  // The word the cursor is in: the one in the current direction if there is one, else the other.
  function current(g) {
    const at = e => e.cells.some(([r, c]) => r === g.sel.r && c === g.sel.c);
    return g.puz.entries.find(e => e.dir === g.dir && at(e)) || g.puz.entries.find(at);
  }

  // ---------- Screen ----------
  function screen() {
    ctx.clearSess();
    render(`
      <h1 class="page">Crossword <span lang="ja">クロスワード</span></h1>
      <div class="seg">${LEVELS.map(l => `<button class="${l === level ? 'on' : ''}" data-act="x-level" data-arg="${l}">${l.toUpperCase()} words</button>`).join('')}</div>
      <details class="fold"><summary>${icon('help')} How to play</summary><div class="fold-body">
        Each clue is a word's meaning. Fill in its reading in kana, one kana per square, small ゃ and っ included.
        Tap a square, then tap the kana below. Tap the same square again to switch between across and down.
        Finished words are read out and added to the list at the bottom.
        ${S().settings.hindi ? '<div class="hi intro-hg" lang="hi-Latn">Meaning dekho, kana bharo. Har sahi shabd sunai dega.</div>' : ''}
      </div></details>
      <div id="xwrap"></div>`);
    draw();
  }

  // Everything below the heading is redrawn on each tap, in place, so the page doesn't jump back to the top.
  function draw() {
    const wrap = document.getElementById('xwrap');
    if (!wrap) return;
    const g = game(), { puz } = g, cur = current(g);
    const inWord = new Set(cur ? cur.cells.map(([r, c]) => key(r, c)) : []);
    const nums = new Map(puz.entries.map(e => [key(e.r, e.c), e.num]));
    const done = g.solved.size === puz.entries.length;
    let cells = '';
    for (let r = 0; r < puz.rows; r++) for (let c = 0; c < puz.cols; c++) {
      const k = key(r, c);
      if (!puz.answer.has(k)) { cells += '<span class="xb" aria-hidden="true"></span>'; continue; }
      const cls = ['xc', inWord.has(k) && 'word', g.sel.r === r && g.sel.c === c && 'sel', g.bad.has(k) && 'bad',
        puz.entries.some(e => g.solved.has(e) && e.cells.some(([rr, cc]) => rr === r && cc === c)) && 'ok'].filter(Boolean).join(' ');
      cells += `<button class="${cls}" data-act="x-cell" data-arg="${r}.${c}" aria-label="Square ${r + 1}-${c + 1}${g.fill.get(k) ? `, ${g.fill.get(k)}` : ', empty'}">
        ${nums.has(k) ? `<small>${nums.get(k)}</small>` : ''}<b lang="ja">${g.fill.get(k) || ''}</b></button>`;
    }
    const clue = e => `${e.w.pic ? `${e.w.pic} ` : ''}${esc(e.w.en)}${S().settings.hindi ? ` <span class="hi" lang="hi-Latn">· ${esc(e.w.hg)}</span>` : ''} <span class="muted">(${e.w.kana.length})</span>`;
    const list = dir => puz.entries.filter(e => e.dir === dir).map(e => `<li class="${g.solved.has(e) ? 'ok' : ''}${e === cur ? ' now' : ''}" data-act="x-clue" data-arg="${puz.entries.indexOf(e)}">
        <b>${e.num}</b> <span>${clue(e)}${g.solved.has(e) ? ` <span lang="ja" class="xans">${esc(e.w.kana)}</span>` : ''}</span></li>`).join('');
    const learned = puz.entries.filter(e => g.solved.has(e));
    wrap.innerHTML = `
      ${done ? `<div class="card xdone">${icon('finish')} <b>All ${puz.entries.length} words done.</b> ${g.shown.size ? `${g.shown.size} shown with Reveal.` : 'No reveals!'}
        <button class="btn primary" data-act="x-new">${icon('random')} New puzzle</button></div>` : ''}
      <div class="xgrid" id="xgrid">${cells}</div>
      ${puz.script === 'kata' ? `<p class="xkata"><b lang="ja">カタカナ</b> puzzle: every answer is written in katakana. Every ${KATA_EVERY}th puzzle is one.</p>` : ''}
      ${cur && !done ? `<div class="xclue" aria-live="polite"><b>${cur.num} ${cur.dir === 'a' ? 'Across' : 'Down'}</b> ${clue(cur)}</div>
      ${keypadHtml(g.keys)}` : ''}
      <div class="row xtools">
        <button class="btn small" data-act="x-check">${icon('check-all')} Check</button>
        <button class="btn small" data-act="x-reveal" ${cur && !done ? '' : 'disabled'}>${icon('reveal')} Reveal this word</button>
        <button class="btn small ghost" data-act="x-new">${icon('random')} New puzzle</button>
      </div>
      <div class="xclues">
        <div><h2 class="sec">Across</h2><ol class="xlist">${list('a')}</ol></div>
        <div><h2 class="sec">Down</h2><ol class="xlist">${list('d')}</ol></div>
      </div>
      ${learned.length ? `<h2 class="sec">Words from this puzzle <small class="muted">tap to hear</small></h2>
        <ul class="phrases">${learned.map(e => `<li class="ex" data-act="say-text" data-arg="${esc(sayable(e.w.jp, e.w.kana))}">
          <div class="jp" lang="ja">${esc(e.w.jp)}${e.w.jp !== e.w.kana ? ` <span class="kana-inline">${esc(e.w.kana)}</span>` : ''}</div>
          ${S().settings.romaji ? `<div class="ro">${esc(e.w.ro)}</div>` : ''}
          <div class="en">${e.w.pic ? `${e.w.pic} ` : ''}${esc(e.w.en)}${g.shown.has(e) ? ' <small class="muted">(revealed)</small>' : ''}</div>
          ${S().settings.hindi ? `<div class="hi" lang="hi-Latn">${esc(e.w.hg)}</div>` : ''}</li>`).join('')}</ul>` : ''}`;
    // The grid's column count is set through CSSOM: the self-only CSP blocks style attributes in HTML.
    document.getElementById('xgrid').style.setProperty('--cols', puz.cols);
  }

  // Keypad (v6.9.1, user: "improve the key layout, keep 5 in a row"): 5 keys a row in kana-chart order, so look-alikes
  // sit side by side (か が, つ っ). Rows lined up by vowel (a i u e o columns) were measured: ~15 rows, too tall for a
  // phone. Puzzles now use one script, but the blocks stay as a guard so a row never mixes hiragana and katakana.
  // Delete comes last: double width when it fits, single when only one square is left on the last row (a double key
  // would drop to a row of its own).
  function keypadHtml(keys) {
    const key = k => `<button class="xk" data-act="x-key" data-arg="${k}" lang="ja">${k}</button>`;
    const hira = keys.filter(k => /[ぁ-ゖ]/.test(k)), kata = keys.filter(k => !/[ぁ-ゖ]/.test(k));
    const blocks = [hira, kata].filter(b => b.length);
    const del = `<button class="xk del${blocks[blocks.length - 1].length % 5 === 4 ? ' one' : ''}" data-act="x-back" aria-label="Delete">${icon('backspace')}</button>`;
    return `<div class="xpad">${blocks.map((b, i) => `${blocks.length > 1 ? `<p class="xpad-h" lang="ja">${b === hira ? 'ひらがな' : 'カタカナ'}</p>` : ''}
      <div class="xkeys">${b.map(key).join('')}${i === blocks.length - 1 ? del : ''}</div>`).join('')}</div>`;
  }

  // ---------- Playing ----------
  function select(r, c) {
    const g = game();
    if (!g.puz.answer.has(key(r, c))) return;
    const here = g.puz.entries.filter(e => e.cells.some(([rr, cc]) => rr === r && cc === c));
    // Tapping the selected square again turns the cursor round, when a word also runs the other way.
    if (g.sel.r === r && g.sel.c === c && here.some(e => e.dir !== g.dir)) g.dir = g.dir === 'a' ? 'd' : 'a';
    else if (!here.some(e => e.dir === g.dir)) g.dir = here[0].dir;
    g.sel = { r, c };
    draw();
  }

  // A word counts as found once every square holds the right kana; it is read out once, the first time.
  function markSolved(g) {
    for (const e of g.puz.entries) {
      if (g.solved.has(e) || !e.cells.every(([r, c]) => g.fill.get(key(r, c)) === g.puz.answer.get(key(r, c)))) continue;
      g.solved.add(e);
      speak(sayable(e.w.jp, e.w.kana));
    }
  }

  function type(ch) {
    const g = game(), cur = current(g);
    if (!cur) return;
    const k = key(g.sel.r, g.sel.c);
    g.fill.set(k, ch); g.bad.delete(k);
    markSolved(g);
    // Move to the next square of the word that is still empty, else simply the next square.
    const i = cur.cells.findIndex(([r, c]) => r === g.sel.r && c === g.sel.c);
    const rest = cur.cells.slice(i + 1);
    const next = rest.find(([r, c]) => !g.fill.get(key(r, c))) || rest[0];
    if (next) g.sel = { r: next[0], c: next[1] };
    draw();
  }

  function back() {
    const g = game(), cur = current(g);
    if (!cur) return;
    const k = key(g.sel.r, g.sel.c);
    if (g.fill.get(k) && !locked(g, k)) { g.fill.delete(k); g.bad.delete(k); return draw(); }
    const i = cur.cells.findIndex(([r, c]) => r === g.sel.r && c === g.sel.c);
    if (i > 0) { const [r, c] = cur.cells[i - 1]; g.sel = { r, c }; if (!locked(g, key(r, c))) g.fill.delete(key(r, c)); }
    draw();
  }
  // Squares of a found word stay put: deleting them would un-find a word that was already read out and listed.
  const locked = (g, k) => g.puz.entries.some(e => g.solved.has(e) && e.cells.some(([r, c]) => key(r, c) === k));

  function check() {
    const g = game();
    g.bad = new Set([...g.fill].filter(([k, ch]) => g.puz.answer.get(k) !== ch).map(([k]) => k));
    draw();
  }

  function reveal() {
    const g = game(), cur = current(g);
    if (!cur) return;
    cur.cells.forEach(([r, c]) => { g.fill.set(key(r, c), g.puz.answer.get(key(r, c))); g.bad.delete(key(r, c)); });
    if (!g.solved.has(cur)) g.shown.add(cur);
    markSolved(g);
    draw();
  }

  function move(dr, dc) {
    const g = game();
    for (let r = g.sel.r + dr, c = g.sel.c + dc; r >= 0 && c >= 0 && r < g.puz.rows && c < g.puz.cols; r += dr, c += dc) {
      if (g.puz.answer.has(key(r, c))) { g.dir = dc ? 'a' : 'd'; return select(r, c); }
    }
  }

  const actions = {
    'x-level': l => { level = LEVELS.includes(l) ? l : 'n5'; ctx.go(level === 'n5' ? 'cross' : 'cross/n4'); },
    'x-cell': rc => { const [r, c] = rc.split('.').map(Number); select(r, c); },
    'x-clue': i => { const g = game(), e = g.puz.entries[+i]; if (!e) return; g.dir = e.dir; g.sel = { r: e.r, c: e.c }; draw(); document.getElementById('xgrid')?.scrollIntoView({ block: 'nearest' }); },
    'x-key': ch => type(ch),
    'x-back': () => back(),
    'x-check': () => check(),
    'x-reveal': () => reveal(),
    'x-new': () => { newGame(level); draw(); },
  };

  function route(h) {
    if (h === 'cross') { level = 'n5'; screen(); return true; }
    if (h === 'cross/n4') { level = 'n4'; screen(); return true; }
    return false;
  }

  // Physical keyboard on a computer: arrows move, Backspace deletes. Kana come from the on-screen keypad (or any
  // Japanese keyboard that sends the kana itself).
  function keydown(e) {
    if (!document.getElementById('xgrid') || e.target.closest?.('input, textarea, select')) return false;
    const arrows = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] };
    if (arrows[e.key]) { e.preventDefault(); move(...arrows[e.key]); return true; }
    if (e.key === 'Backspace') { e.preventDefault(); back(); return true; }
    if (/^[ぁ-ゖァ-ヺー]$/.test(e.key) && game().keys.includes(e.key)) { e.preventDefault(); type(e.key); return true; }
    return false;
  }

  // keydown and rerender act only while the crossword is on screen (#xgrid / #xwrap exist); clear() has nothing to
  // stop, because puzzles are meant to survive leaving the tab.
  return { actions, route, keydown,
    rerender() { if (!document.getElementById('xwrap')) return false; screen(); return true; },
    clear() {} };
}
