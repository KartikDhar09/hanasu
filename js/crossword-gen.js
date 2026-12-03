// Builds a small kana crossword from the N5 or N4 word list. Pure (no DOM, no storage), so scripts/check.mjs can run it
// thousands of times. Called by js/crossword.js (the Crossword tab, v6.9, user's request 2026-12-03).
// One kana per square, small kana (ゃ, っ) included as written: the answer is exactly the word's kana from the list,
// so what you type is what you will read elsewhere in the app. Words only cross where the kana are identical.

export const MAX = 9;           // squares per side: 9 still gives 32 px squares on a 320 px phone
export const TARGET = 9;        // words per puzzle; fewer is accepted when the layout won't take more
export const MIN_WORDS = 6;
const KANA_ONLY = /^[ぁ-ゖァ-ヺー]{2,7}$/;

// Seeded random numbers, so a test can rebuild the same puzzle. The UI passes a fresh seed each time.
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// Words that can be answers: kana only, 2–7 squares, no 〜 patterns or digits. One entry per spelling, because a
// crossword can't tell はし (bridge) from はし (chopsticks) apart; the clue would be ambiguous.
// Also left out: hiragana words whose clue already spells the answer (すし = "sushi", きもの = "kimono"). Katakana
// loanwords stay even when the meaning matches (バナナ = "banana"): writing them in katakana is the practice.
const plainLatin = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]+/g, ' ').trim();
export const givesAway = w => /^[ぁ-ゖー]+$/.test(w.kana) && plainLatin(`${w.en} ${w.hg}`).split(' ').includes(plainLatin(w.ro).replace(/ /g, ''));
// script: 'hira' = answers without katakana, 'kata' = katakana answers only, omitted = both.
// v6.9.1: puzzles use one script each. Mixed, katakana words were almost never placed (ア can only cross ア, so a
// katakana word had nothing to cross): 23 of 300 N5 puzzles and 2 of 300 N4 puzzles had any. A puzzle made only of
// katakana words fills fine (8–9 words in 200 of 200 tries), so js/crossword.js makes every 4th puzzle one.
// Words mixing both scripts (けしゴム) belong to neither puzzle kind: a puzzle stays all one script.
const KATA = /[ァ-ヺ]/, ALL_KATA = /^[ァ-ヺー]+$/;
const scriptOk = (kana, script) => !script || (script === 'kata' ? ALL_KATA.test(kana) : !KATA.test(kana));
export function pool(words, level, script) {
  const seen = new Set();
  return words.filter(w => w.level === level && KANA_ONLY.test(w.kana) && !givesAway(w)
    && scriptOk(w.kana, script) && !seen.has(w.kana) && seen.add(w.kana));
}

const key = (r, c) => `${r},${c}`;

// Tries to place `kana` crossing what is already on the grid. Returns every legal spot with its number of crossings.
function spots(grid, kana, first) {
  const out = [];
  const len = kana.length;
  for (const dir of ['a', 'd']) {
    const [dr, dc] = dir === 'a' ? [0, 1] : [1, 0];
    for (let r = 0; r <= MAX - (dir === 'd' ? len : 1); r++) {
      for (let c = 0; c <= MAX - (dir === 'a' ? len : 1); c++) {
        let cross = 0, ok = true;
        // The squares just before and after the word must be empty, or two words would run together.
        if (grid.has(key(r - dr, c - dc)) || grid.has(key(r + dr * len, c + dc * len))) continue;
        for (let i = 0; i < len && ok; i++) {
          const rr = r + dr * i, cc = c + dc * i, cell = grid.get(key(rr, cc));
          if (cell) {
            // A crossing: same kana, and that square isn't already part of a word going this way.
            if (cell.ch !== kana[i] || cell[dir]) ok = false; else cross++;
          } else {
            // A new square must not touch another word side-on, or it would spell nonsense words across the grid.
            const side = dir === 'a' ? [key(rr - 1, cc), key(rr + 1, cc)] : [key(rr, cc - 1), key(rr, cc + 1)];
            if (side.some(k => grid.has(k))) ok = false;
          }
        }
        if (ok && (first ? true : cross > 0) && cross < len) out.push({ r, c, dir, cross });
      }
    }
  }
  return out;
}

function attempt(words, rand) {
  const grid = new Map(), placed = [], used = new Set(), meanings = new Set();
  const order = [...words].sort(() => rand() - 0.5);
  for (const w of order) {
    if (placed.length >= TARGET) break;
    if (used.has(w.kana) || meanings.has(w.en)) continue;
    const first = placed.length === 0;
    if (first && w.kana.length < 4) continue; // a longer first word gives later words more to cross
    let options = spots(grid, w.kana, first);
    if (first) options = options.filter(o => o.dir === 'a' && o.r === 4 && o.c === Math.floor((MAX - w.kana.length) / 2));
    if (!options.length) continue;
    const best = Math.max(...options.map(o => o.cross));
    const pick = options.filter(o => o.cross === best)[Math.floor(rand() * options.filter(o => o.cross === best).length)];
    [...w.kana].forEach((ch, i) => {
      const k = key(pick.r + (pick.dir === 'd' ? i : 0), pick.c + (pick.dir === 'a' ? i : 0));
      const cell = grid.get(k) || { ch };
      cell[pick.dir] = true;
      grid.set(k, cell);
    });
    placed.push({ w, r: pick.r, c: pick.c, dir: pick.dir });
    used.add(w.kana); meanings.add(w.en);
  }
  return { grid, placed };
}

// The finished puzzle, cropped to the squares in use, with clue numbers in reading order (left to right, top down).
export function makePuzzle(words, rand = Math.random) {
  let best = null;
  for (let i = 0; i < 40 && (!best || best.placed.length < TARGET); i++) {
    const a = attempt(words, rand);
    if (!best || a.placed.length > best.placed.length) best = a;
  }
  if (!best || best.placed.length < MIN_WORDS) return null;
  const rows = best.placed.flatMap(p => [p.r, p.r + (p.dir === 'd' ? p.w.kana.length - 1 : 0)]);
  const cols = best.placed.flatMap(p => [p.c, p.c + (p.dir === 'a' ? p.w.kana.length - 1 : 0)]);
  const r0 = Math.min(...rows), c0 = Math.min(...cols);
  const entries = best.placed.map(p => ({ ...p, r: p.r - r0, c: p.c - c0 }));
  const starts = [...new Set(entries.map(e => key(e.r, e.c)))].sort((x, y) => { const [a, b] = x.split(',').map(Number), [c, d] = y.split(',').map(Number); return a - c || b - d; });
  entries.forEach(e => { e.num = starts.indexOf(key(e.r, e.c)) + 1; e.cells = [...e.w.kana].map((_, i) => [e.r + (e.dir === 'd' ? i : 0), e.c + (e.dir === 'a' ? i : 0)]); });
  entries.sort((a, b) => (a.dir === b.dir ? 0 : a.dir === 'a' ? -1 : 1) || a.num - b.num);
  const answer = new Map();
  for (const e of entries) e.cells.forEach(([r, c], i) => answer.set(key(r, c), e.w.kana[i]));
  return { rows: Math.max(...rows) - r0 + 1, cols: Math.max(...cols) - c0 + 1, entries, answer };
}

// Kana that look or sound alike, so the keypad isn't only the right answers: が next to か, っ next to つ, ソ next to ン.
const NEAR = ['かが', 'きぎ', 'くぐ', 'けげ', 'こご', 'さざ', 'しじ', 'すず', 'せぜ', 'そぞ', 'ただ', 'ちぢ', 'つづっ', 'てで', 'とど',
  'はばぱ', 'ひびぴ', 'ふぶぷ', 'へべぺ', 'ほぼぽ', 'やゃ', 'ゆゅ', 'よょ', 'わ', 'ぬめ', 'るろ', 'れわね', 'さち', 'あお',
  'カガ', 'キギ', 'クグ', 'ケゲ', 'コゴ', 'サザ', 'シジツ', 'スズ', 'セゼ', 'ソゾン', 'タダ', 'チヂ', 'ツヅッシ', 'テデ', 'トド',
  'ハバパ', 'ヒビピ', 'フブプ', 'ヘベペ', 'ホボポ', 'ヤャ', 'ユュ', 'ヨョ', 'ンソ', 'クタ', 'ノメ'];

// The keypad: every kana the answers need, plus look-alikes, in kana order (hiragana before katakana).
export function keypad(puzzle) {
  const need = new Set(puzzle.answer.values()), keys = new Set(need);
  for (const ch of need) for (const g of NEAR) if (g.includes(ch)) for (const x of g) keys.add(x);
  return [...keys].sort((a, b) => a.codePointAt(0) - b.codePointAt(0));
}
