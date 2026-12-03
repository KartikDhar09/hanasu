// Static checks and logic tests, run with `npm test` before every deploy.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const errors = [];
const fail = msg => errors.push(msg);
const read = p => readFileSync(p, 'utf8');

// 1. Every script parses.
for (const f of [...readdirSync('js').map(f => 'js/' + f), 'sw.js', 'middleware.js', ...readdirSync('api').map(f => 'api/' + f)]) {
  try { execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' }); }
  catch (e) { fail(`${f} has a syntax error:\n${e.stderr}`); }
}

// 2. Files referenced by index.html exist.
const html = read('index.html');
for (const [, ref] of html.matchAll(/(?:src|href)="\/([^"#?]+)"/g)) {
  if (!existsSync(ref)) fail(`index.html references missing file /${ref}`);
}
for (const id of ['app', 'sheet', 'toast']) if (!html.includes(`id="${id}"`)) fail(`index.html is missing #${id}`);

// 3. Service worker precaches real files, including every module.
const shell = read('sw.js').match(/const SHELL = \[([\s\S]*?)\];/)?.[1] || '';
for (const [, f] of shell.matchAll(/'\/([^']*)'/g)) if (f && !existsSync(f)) fail(`sw.js precaches missing file /${f}`);
for (const f of readdirSync('js')) if (!shell.includes(`'/js/${f}'`)) fail(`sw.js does not precache /js/${f}`);

// 4. Manifest is valid with icons present.
try {
  const m = JSON.parse(read('manifest.webmanifest'));
  for (const i of m.icons) if (!existsSync(i.src.slice(1))) fail(`manifest icon missing: ${i.src}`);
} catch (e) { fail('manifest.webmanifest: ' + e.message); }

// 4b. Security: strict CSP and no inline script anywhere (the CSP would block it).
{
  const vc = JSON.parse(read('vercel.json'));
  const all = vc.headers.flatMap(h => h.headers);
  const csp = all.find(h => h.key === 'Content-Security-Policy')?.value || '';
  for (const d of ["script-src 'self'", "object-src 'none'", "frame-ancestors 'none'", "base-uri 'none'"]) if (!csp.includes(d)) fail(`vercel.json CSP missing ${d}`);
  for (const k of ['X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy', 'Strict-Transport-Security']) if (!all.some(h => h.key === k)) fail(`vercel.json missing ${k} header`);
  for (const f of ['index.html', 'login.html']) if (/<script(?![^>]*\bsrc=)/i.test(read(f))) fail(`${f} has an inline <script>`);
  for (const f of ['index.html', 'login.html', ...readdirSync('js').map(f => 'js/' + f)]) {
    if (/\son(click|input|change|load|error|submit|key\w*|mouse\w*)=/i.test(read(f))) fail(`${f} uses an inline event handler`);
    if (/\beval\(|new Function\(/.test(read(f))) fail(`${f} uses eval`);
  }
}

// 4c. Keep crawlers and AI agents out.
{
  const robots = read('robots.txt');
  if (!/User-agent: \*\s*\nDisallow: \/\s*$/m.test(robots)) fail('robots.txt must disallow everything for *');
  for (const ua of ['GPTBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Google-Extended', 'CCBot', 'PerplexityBot']) if (!robots.includes(`User-agent: ${ua}\nDisallow: /`)) fail(`robots.txt must block ${ua}`);
  const vc = JSON.parse(read('vercel.json'));
  if (!vc.headers.flatMap(h => h.headers).some(h => h.key === 'X-Robots-Tag' && h.value.includes('noindex'))) fail('vercel.json needs X-Robots-Tag noindex');
  if (!/<meta name="robots" content="noindex/.test(html)) fail('index.html needs a robots noindex meta tag');
  const r = vc.redirects?.[0];
  const re = new RegExp('^' + r.has[0].value + '$');
  for (const ua of ['Mozilla/5.0 (compatible; GPTBot/1.2; +https://openai.com/gptbot)', 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ChatGPT-User/1.0; +https://openai.com/bot)', 'Mozilla/5.0 (compatible; ClaudeBot/1.0; +claudebot@anthropic.com)', 'Claude-User/1.0'])
    if (!re.test(ua)) fail(`AI user agent not blocked: ${ua}`);
  for (const ua of ['Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36', 'curl/8.7.1'])
    if (re.test(ua)) fail(`a normal browser would be blocked: ${ua}`);
  if (new RegExp(r.source.replace('/((?!robots\\.txt$).*)', '^/((?!robots\\.txt$).*)$')).test('/robots.txt')) fail('the redirect must not apply to robots.txt (redirect loop)');
}

// 5. Lesson content is well-formed, and no Devanagari is left anywhere (the app uses Hinglish).
for (const f of readdirSync('js')) if (/[\u0900-\u097f]/.test(read('js/' + f))) fail(`js/${f} still contains Devanagari`);
const { UNITS, CARDS, TRACKS, COUNTRIES } = await import('../js/data.js');
const KANJI = /[一-龯]/;
const KEYS = new Set(['name', 'nameRo', 'country', 'countryKana', 'countryRo', 'countryEn', 'countryHi']);
const LATIN = /^[^\u0900-\u097f\u3040-\u30ff]*[a-z][^\u0900-\u097f\u3040-\u30ff]*$/i; // Hinglish: Roman letters, no Devanagari or kana
const ids = new Set();
for (const u of UNITS) {
  if (ids.has(u.id)) fail(`duplicate unit id ${u.id}`); ids.add(u.id);
  if (!TRACKS.some(t => t.id === u.track)) fail(`${u.id}: unknown track ${u.track}`);
  if (u.phrases.length < 4) fail(`${u.id}: needs at least 4 phrases for the quiz`);
  if (!u.dialogue?.some(l => l[0] === 'you')) fail(`${u.id}: dialogue has no lines for you`);
  const check = (row, where, offset) => {
    const [jp, kana, ro, en, hi] = row.slice(offset);
    if (![jp, kana, ro, en, hi].every(s => typeof s === 'string' && s.trim())) return fail(`${where}: empty field`);
    if (KANJI.test(kana.replace(/\{\w+\}/g, ''))) fail(`${where}: kana reading contains kanji: ${kana}`);
    if (/[\u3040-\u30ff\u4e00-\u9faf]/.test(ro)) fail(`${where}: romaji contains Japanese: ${ro}`);
    if (!LATIN.test(hi)) fail(`${where}: Hinglish meaning must be Roman letters: ${hi}`);
    for (const s of [jp, kana, ro, en, hi]) for (const [, p] of s.matchAll(/\{(\w+)\}/g)) if (!KEYS.has(p)) fail(`${where}: unknown placeholder {${p}}`);
  };
  u.phrases.forEach((p, i) => {
    check(p, `${u.id} phrase ${i}`, 0);
    if (p.length > 7) fail(`${u.id} phrase ${i}: too many fields`);
    const c = p[6];
    if (c && (c.length !== 3 || !c.every(x => typeof x === 'string' && x.trim()) || KANJI.test(c[1]))) fail(`${u.id} phrase ${i}: bad casual version`);
  });
  if (!TRACKS.find(t => t.id === u.track)?.hi || !u.hi) fail(`${u.id}: missing Hinglish title`);
  u.dialogue.forEach((l, i) => {
    if (!['you', 'them'].includes(l[0])) fail(`${u.id} line ${i}: who must be you/them`);
    check(l, `${u.id} line ${i}`, 1);
  });
}
for (const c of COUNTRIES) {
  if (c.length !== 5 || KANJI.test(c[1])) fail(`country ${c[3]} needs [jp, kana, romaji, english, hindi]`);
  if (!LATIN.test(c[4])) fail(`country ${c[3]}: Hinglish name missing`);
}
if (new Set(CARDS.map(c => c.id)).size !== CARDS.length) fail('duplicate card ids');

// 5b. Particles, verbs and kanji content.
const { PARTICLES, CONFUSABLE } = await import('../js/particles-data.js');
const { VERBS } = await import('../js/verbs-data.js');
const { KANJI: KANJI_LIST } = await import('../js/kanji-data.js');
const { conjugate, toRomaji, FORMS } = await import('../js/conjugate.js');
const romajiOk = (r, where) => { if (/[\u3040-\u30ff\u4e00-\u9faf\u0900-\u097f]/.test(r)) fail(`${where}: romaji contains non-Latin: ${r}`); };
const exOk = (e, where) => {
  if (e.length !== 5 || !e.every(x => typeof x === 'string' && x.trim())) return fail(`${where}: example needs [jp, kana, romaji, en, hinglish]`);
  if (/[\u4e00-\u9faf]/.test(e[1])) fail(`${where}: kana contains kanji: ${e[1]}`);
  romajiOk(e[2], where);
  if (!LATIN.test(e[4])) fail(`${where}: Hinglish must be Roman letters: ${e[4]}`);
};
for (const p of PARTICLES) {
  if (!(p.p in CONFUSABLE)) fail(`particle ${p.p} missing from CONFUSABLE`);
  if (p.examples.length < 2) fail(`particle ${p.p}: needs at least 2 examples`);
  for (const [i, e] of p.examples.entries()) {
    exOk(e, `particle ${p.p} ex ${i}`);
    for (const k of [0, 1, 2]) {
      const m = [...e[k].matchAll(/\[(.+?)\]/g)];
      if (m.length !== 1) fail(`particle ${p.p} ex ${i}: field ${k} must mark the particle exactly once`);
    }
    if (e[0].match(/\[(.+?)\]/)?.[1] !== p.p || e[1].match(/\[(.+?)\]/)?.[1] !== p.p) fail(`particle ${p.p} ex ${i}: marked particle is not ${p.p}`);
  }
}
for (const v of VERBS) {
  exOk(v.ex, `verb ${v.jp}`);
  try {
    const c = conjugate(v);
    for (const f of FORMS) if (!c[f.id]?.[0] || /[\u4e00-\u9faf]/.test(c[f.id][1])) fail(`verb ${v.jp}: bad ${f.id} form`);
  } catch (e) { fail(`verb ${v.jp}: ${e.message}`); }
}
if (new Set(VERBS.map(v => v.jp)).size !== VERBS.length) fail('duplicate verbs');
for (const k of KANJI_LIST) {
  if (!k.en || !LATIN.test(k.hg) || k.ex.length < 2) fail(`kanji ${k.ch}: needs meaning, Hinglish and 2 examples`);
  if (k.on && /[\u3040-\u309f]/.test(k.on)) fail(`kanji ${k.ch}: on’yomi should be katakana`);
  if (k.kun && /[\u30a1-\u30f6]/.test(k.kun)) fail(`kanji ${k.ch}: kun’yomi should be hiragana`);
  for (const [i, e] of k.ex.entries()) { exOk(e, `kanji ${k.ch} ex ${i}`); if (!e[0].includes(k.ch)) fail(`kanji ${k.ch} ex ${i}: word ${e[0]} doesn’t use it`); }
}
if (new Set(KANJI_LIST.map(k => k.ch)).size !== KANJI_LIST.length) fail('duplicate kanji');
if (KANJI_LIST.length < 250) fail('kanji should cover the full N5 + N4 list (250+)');

// 5c. Speaking content.
const SP = await import('../js/speaking-data.js');
const KR = await import('../js/kanji-readings.js');
for (const [i, item] of SP.QA.entries()) {
  if (item.a.length < 2) fail(`QA ${i}: needs 2 answers`);
  for (const l of [item.q, ...item.a]) {
    if (l.length !== 5 || !l.every(x => typeof x === 'string' && x.trim())) fail(`QA ${i}: line needs 5 fields`);
    else { if (/[\u4e00-\u9faf]/.test(l[1].replace(/\{\w+\}/g, ''))) fail(`QA ${i}: kana has kanji: ${l[1]}`); romajiOk(l[2], `QA ${i}`); if (!LATIN.test(l[4])) fail(`QA ${i}: Hinglish: ${l[4]}`); }
  }
}
for (const g of SP.PRONUNCIATION) for (const pair of g.pairs) for (const w of pair) if (w.length !== 5 || !/^[\u3040-\u309f]+$/.test(w[0])) fail(`pronunciation word ${w[0]}: needs [kana, romaji, en, hinglish, emoji]`);
for (const j of SP.JOBS) if (j.length !== 5) fail(`job ${j[0]}: needs 5 fields`);

// 5d. JLPT content.
const J = await import('../js/jlpt-data.js');
const JL = await import('../js/jlpt.js').catch(e => ({ err: e }));
if (new Set(J.GRAMMAR.map(g => g.id)).size !== J.GRAMMAR.length) fail('duplicate grammar ids');
for (const g of J.GRAMMAR) {
  if (!['n5', 'n4'].includes(g.level) || !g.pic || !g.how || !g.explain || !LATIN.test(g.hg)) fail(`grammar ${g.id}: missing fields`);
  if (g.ex.length < 2) fail(`grammar ${g.id}: needs 2 examples`);
  for (const [i, e] of g.ex.entries()) {
    exOk(e, `grammar ${g.id} ex ${i}`);
    for (const k of [0, 1, 2]) if ((e[k].match(/\[/g) || []).length !== 1) fail(`grammar ${g.id} ex ${i}: field ${k} must mark the grammar once`);
  }
}
for (const lv of ['n5', 'n4']) if (J.GRAMMAR.filter(g => g.level === lv).length < 20) fail(`${lv}: needs at least 20 grammar points`);
if (J.GRAMMAR.filter(g => g.level === 'n5').length < 60) fail('N5 grammar should be the full list (60+ points plus particles)');
if (J.GRAMMAR.filter(g => g.level === 'n4').length < 65) fail('N4 grammar should be the full list (65+ points)');

// 5e. Vocabulary and kanji pictures.
const V = await import('../js/vocab-data.js');
if (new Set(V.WORDS.map(w => w.id)).size !== V.WORDS.length) fail('duplicate vocabulary ids');
for (const w of V.WORDS) {
  if (!w.en || !LATIN.test(w.hg) || /[\u4e00-\u9faf]/.test(w.kana)) fail(`word ${w.jp}: needs meaning, Hinglish, kana`);
  if (/[^\x20-\x7e\u00c0-\u017f’'-]/.test(w.ro)) fail(`word ${w.jp}: odd romaji ${w.ro}`);
  romajiOk(w.ro, `word ${w.jp}`);
}
for (const lv of ['n5', 'n4']) if (V.WORDS.filter(w => w.level === lv).length < 50) fail(`${lv}: needs at least 50 words`);
if (V.WORDS.filter(w => w.level === 'n5').length < 650) fail('N5 vocabulary should be the full list (650+ words)');
{ const ks = V.WORDS.map(w => w.jp + '|' + w.kana); if (new Set(ks).size !== ks.length) fail('a word is listed twice'); }
if (V.WORDS.filter(w => w.level === 'n4').length < 550) fail('N4 vocabulary should be the full list (550+ words)');
if (V.WORDS.filter(w => w.level === 'life').length < 300) fail('Life & work vocabulary should have 300+ words');
for (const k of KANJI_LIST) if (!k.pic || !k.hint) fail(`kanji ${k.ch}: missing picture hint`);

// 5f. Reading and listening.
const E = await import('../js/exam-data.js');
const EX = await import('../js/exam.js');
if (new Set([...E.READING, ...E.LISTENING].map(x => x.id)).size !== E.READING.length + E.LISTENING.length) fail('duplicate reading/listening ids');
for (const r of E.READING) {
  if (!r.text || !r.en || !r.words.length || !r.qs.length) fail(`reading ${r.id}: incomplete`);
  for (const q of r.qs) if (!(q.answer >= 0 && q.answer < q.options.length) || new Set(q.options).size !== q.options.length) fail(`reading ${r.id}: bad question ${q.q}`);
}
// Real-length reading (js/exam-long.js). The whole point of these texts is their length and level, so both are
// pinned: a text edited down, or one using kanji the level has not taught, would quietly stop preparing the learner.
{
  const KD = await import('../js/kanji-data.js');
  const chOf = k => k.ch || k[0]; // N5 groups hold objects, N4 groups the one-line array form
  const taught = { n5: new Set(KD.KANJI_GROUPS.flatMap(g => g.kanji.map(chOf))) };
  taught.n4 = new Set([...taught.n5, ...KD.KANJI_GROUPS_N4.flatMap(g => g.kanji.map(chOf))]);
  if (taught.n5.size < 100 || taught.n4.size < 280) fail('reading check: the taught-kanji lists did not load');
  // Characters without spaces: [min, max] around the real paper's 250 / 450 (mid) and 250 / 400 (notice).
  const LEN = { n5: { mid: [220, 320], info: [180, 300] }, n4: { mid: [380, 520], info: [330, 460] } };
  const NQ = { n5: { mid: 2, info: 2 }, n4: { mid: 3, info: 2 } };
  const long = E.READING.filter(r => r.kind);
  for (const r of long) {
    const where = `reading ${r.id}`;
    if (!LEN[r.level]?.[r.kind]) { fail(`${where}: kind must be mid or info`); continue; }
    const n = r.text.replace(/\s/g, '').length, [min, max] = LEN[r.level][r.kind];
    if (n < min || n > max) fail(`${where}: ${n} characters, the real ${r.kind} text is ${min}–${max}`);
    if (r.qs.length !== NQ[r.level][r.kind]) fail(`${where}: needs ${NQ[r.level][r.kind]} questions`);
    for (const q of r.qs) if (q.options.length !== 4 || !q.en) fail(`${where}: every question needs 4 options and an English line`);
    const glossed = r.words.map(w => w[0]).join('');
    const above = [...new Set([...(r.text + r.qs.map(q => q.q + q.options.join('')).join(''))].filter(c => /[一-龯]/.test(c) && !taught[r.level].has(c) && !glossed.includes(c)))];
    if (above.length) fail(`${where}: kanji above ${r.level.toUpperCase()} must be in kana or in the key words: ${above.join('')}`);
    for (const w of r.words) if (w.length !== 3 || !/^[ぁ-ゖァ-ヺー〜 ]+$/.test(w[1])) fail(`${where}: key word ${w[0]} needs a kana reading and a meaning`);
    // The N5 paper puts a space between phrases; without them a kana-heavy text is far harder than the exam.
    if (r.level === 'n5' && r.kind === 'mid' && (r.text.match(/ /g) || []).length < 30) fail(`${where}: N5 texts are written with spaces between phrases`);
  }
  for (const lv of ['n5', 'n4']) for (const kind of ['mid', 'info']) {
    // Four of each means the same long text comes round in a mock about once in four, not every time.
    if (long.filter(r => r.level === lv && r.kind === kind).length < 4) fail(`${lv}: needs 4+ ${kind} reading texts`);
  }
}
for (const l of E.LISTENING) {
  if (!l.lines.length || !(l.answer >= 0 && l.answer < l.options.length)) fail(`listening ${l.id}: bad item`);
  for (const [who] of l.lines) if (!['m', 'f', 'n'].includes(who)) fail(`listening ${l.id}: speaker must be m/f/n`);
  for (const o of l.options) if (!o.jp || !o.en) fail(`listening ${l.id}: option needs jp + en`);
}
for (const lv of ['n5', 'n4']) {
  if (E.READING.filter(r => r.level === lv).length < 10 || E.LISTENING.filter(l => l.level === lv).length < 10) fail(`${lv}: needs 10+ readings and 10+ listening items`);
}

// 5f2. Exam question types and the full mock's counts.
const T = await import('../js/exam-types.js');
const uniq = (a, where) => { if (new Set(a).size !== a.length || a.some(x => !x || !String(x).trim())) fail(`${where}: options must be 4 different, non-empty answers`); };
for (const c of T.CONTEXT) {
  if (c.length !== 8 || !['n5', 'n4'].includes(c[0]) || !c[1].includes('（　）') || !c[2].includes('（　）')) fail(`context ${c[1]}: needs [level, jp（　）, kana（　）, en, right, 3 wrong]`);
  uniq(c.slice(4), `context ${c[1]}`);
}
for (const c of T.PARAPHRASE) {
  if (c.length !== 8 || !['n5', 'n4'].includes(c[0]) || !/\[.+?\]/.test(c[1])) fail(`paraphrase ${c[1]}: needs [level, jp with [part], kana, en, right, 3 wrong]`);
  uniq(c.slice(4), `paraphrase ${c[1]}`);
}
for (const u of T.USAGE) { if (u.length !== 7) fail(`usage ${u[0]}: needs [word, kana, en, right, 3 wrong]`); uniq(u.slice(3), `usage ${u[0]}`); }
for (const p of T.PASSAGES) {
  p.blanks.forEach((b, i) => { if (!p.text.includes('（' + '１２３４５６７８'[i] + '）')) fail(`passage ${p.id}: text has no blank ${i + 1}`); uniq(b, `passage ${p.id} blank ${i + 1}`); });
}
for (const o of T.ORDER) if (o.length !== 5 || o[2].length !== 4 || new Set(o[2]).size !== 4 || !o[4]) fail(`order ${o[1]}: needs [level, before, 4 different pieces, after, en]`);
for (const lv of ['n5', 'n4']) {
  const need = {}; for (const paper of EX.FULL[lv]) for (const [t, n] of paper.parts) need[t] = n;
  const have = {
    order: T.ORDER.filter(o => o[0] === lv).length,
    context: T.CONTEXT.filter(c => c[0] === lv).length, para: T.PARAPHRASE.filter(c => c[0] === lv).length, usage: T.USAGE.length,
    passage: T.PASSAGES.filter(p => p.level === lv).reduce((n, p) => n + p.blanks.length, 0),
    read: E.READING.filter(r => r.level === lv).reduce((n, r) => n + r.qs.length, 0),
    task: E.LISTENING.filter(l => l.level === lv && ['Task-based', 'Picture question'].includes(l.kind)).length,
    point: E.LISTENING.filter(l => l.level === lv && l.kind.startsWith('Key point')).length,
    say: E.LISTENING.filter(l => l.level === lv && l.kind === 'What do you say?').length,
    quick: E.LISTENING.filter(l => l.level === lv && l.kind === 'Quick response').length,
  };
  for (const [t, n] of Object.entries(have)) if (need[t] && n < need[t]) fail(`${lv} full mock: ${t} needs ${need[t]}, bank has ${n}`);
}

// 5f3. Counters: 10 readings in kana, a way to ask, examples that use the counter.
const CN = await import('../js/counters-data.js');
if (new Set(CN.COUNTERS.map(c => c.id)).size !== CN.COUNTERS.length) fail('duplicate counter ids');
for (const c of CN.COUNTERS) {
  const where = `counter ${c.c}`;
  if (!CN.COUNTER_GROUPS.some(g => g.id === c.group) || !['n5', 'n4'].includes(c.level)) fail(`${where}: bad group or level`);
  if (c.n.length !== 10 || !c.n.every(r => /^[ぁ-ゖー]+$/.test(r))) fail(`${where}: needs 10 readings in hiragana`);
  if (!/^[ぁ-ゖ]+$/.test(c.ask[1]) || !c.use || !LATIN.test(c.useHg) || !LATIN.test(c.hg) || c.items.length < 1) fail(`${where}: needs ask (kana), use, Hinglish and items`);
  if (c.ex.length < 2) fail(`${where}: needs 2 examples`);
  for (const e of c.ex) {
    if (e.length !== 5 || !LATIN.test(e[4]) || /[ぁ-ゖ]/.test(e[1].replace(/[ぁ-ゖ、。！？ー]/g, '')) === false && /[一-龯]/.test(e[1])) fail(`${where}: example needs [jp, kana, romaji, en, hinglish]: ${e[0]}`);
    if (!e[0].includes(c.c) && !c.nums?.some(x => e[0].includes(x)) && !e[0].includes(c.ask[0])) fail(`${where}: example doesn't use the counter: ${e[0]}`);
    romajiOk(e[2], where);
  }
}

// 5g. Sentence builder: every pattern × every allowed slot builds a clean sentence.
for (const p of SP.PATTERNS) {
  for (const g of [...p.x, ...(p.y || [])]) if (!SP.SLOTS[g]) fail(`pattern ${p.id}: unknown slot group ${g}`);
  if (!p.jp.includes('{X}') || !p.kana.includes('{X}') || !p.ro.includes('{X}') || !p.en.includes('{X}') || !p.hg.includes('{X}')) fail(`pattern ${p.id}: every field needs {X}`);
  for (const gx of p.x) for (const x of SP.SLOTS[gx].items) for (const y of p.y ? p.y.flatMap(g => SP.SLOTS[g].items) : [null]) {
    const l = SP.buildSentence(p, x, y);
    if (l.some(f => /[{}]/.test(f))) fail(`pattern ${p.id}: unfilled slot in ${l[0]}`);
    if (/[\u4e00-\u9faf]/.test(l[1])) fail(`pattern ${p.id}: kana has kanji: ${l[1]}`);
    romajiOk(l[2], `pattern ${p.id}`);
  }
}
for (const g of Object.values(SP.SLOTS)) for (const it of g.items) if (it.length !== 5 || /[\u4e00-\u9faf]/.test(it[1]) || !LATIN.test(it[4])) fail(`slot item ${it[0]}: needs [jp, kana, romaji, en, hinglish]`);

// 6. Logic tests.
const core = await import('../js/core.js');
const furiMod = await import('../js/furigana.js');
const WAYS_ALL = await (await import('../js/ways.js')).allWays();
const strokeMod = await import('./strokes.mjs');
const readingsMod = await import('../js/kanji-readings.js');
const test = (name, fn) => { try { fn(); } catch (e) { fail(`test "${name}": ${e.message}`); } };
const atest = async (name, fn) => { try { await fn(); } catch (e) { fail(`test "${name}": ${e.message}`); } };
test('no third-party requests (fonts are self-hosted)', () => {
  for (const f of ['index.html', 'login.html', 'css/app.css', 'sw.js', 'vercel.json']) assert.ok(!/googleapis|gstatic|https?:\/\/(?!rsms\.me)[a-z]/.test(readFileSync(f, 'utf8').replace(/https:\/\/(www\.)?w3\.org[^"' ]*/g, '')), `${f} references another origin`);
});
test('.vercelignore publishes only app files', () => {
  const lines = readFileSync('.vercelignore', 'utf8').split('\n').filter(l => l && !l.startsWith('#'));
  assert.equal(lines[0], '/*', 'must start by ignoring everything');
  for (const bad of ['scripts', '.github', 'README.md', 'package.json']) assert.ok(!lines.some(l => l.includes(bad)), `${bad} must stay private`);
  // Without these the deploy silently drops the login wall: the app would go out with no middleware at all.
  for (const need of ['!/login.html', '!/middleware.js', '!/api']) assert.ok(lines.includes(need), `${need} must be deployed`);
});
test('nothing but display settings and path levels is stored', () => {
  for (const f of readdirSync('js').filter(f => f.endsWith('.js'))) {
    const src = readFileSync('js/' + f, 'utf8');
    if (f !== 'app.js') assert.ok(!/localStorage|indexedDB|sessionStorage|document\.cookie/.test(src), `${f} touches storage`);
    assert.ok(!/practised\(|bumpStreak|quizBest|kanjiProgress|vocabProgress|readBest|listenDone|S\(\)\.(progress|spoken|mocks|intro|builder|jlptLevel)/.test(src), `${f} still tracks the learner`);
  }
  const app = readFileSync('js/app.js', 'utf8');
  // Saved: display settings and which levels of each path are complete (the user's choice, 2026-10-18; a list of
  // level numbers since v6.0). Nothing else.
  assert.match(app, /JSON\.stringify\(\{ settings: state\.settings, path: state\.path \}\)/);
  assert.match(app, /s\.path = Object\.fromEntries\(PATH_IDS\.map\(p => \[p, levelList\(s\.path\?\.\[p\]\)\]\)\)/, 'path levels are sanitised');
  assert.match(app, /Number\.isInteger\(x\) && x >= 0 && x < 99/, 'only whole level numbers in range are kept');
});
const clipsMod = await import('../js/clips.js');
const spoken = await (await import('./audio-texts.mjs')).audioTexts();
test('every line the app speaks has a recorded clip (run scripts/make-audio.mjs)', () => {
  const missing = Object.entries(spoken).flatMap(([who, lines]) => lines.filter(t => !existsSync('.' + clipsMod.clipPath(t, who))).map(t => `${who}:${t}`));
  assert.ok(!missing.length, `${missing.length} lines have no clip, e.g. ${missing.slice(0, 5).join(' | ')}`);
  const want = new Set(Object.entries(spoken).flatMap(([who, lines]) => lines.map(t => clipsMod.clipPath(t, who))));
  const orphans = ['n', 'm', 'f'].flatMap(who => existsSync('audio/' + who) ? readdirSync('audio/' + who).map(f => `/audio/${who}/${f}`) : []).filter(p => !want.has(p));
  assert.ok(!orphans.length, `${orphans.length} clips for lines that no longer exist`);
  assert.ok(existsSync('audio/silence.m4a'));
  assert.equal(clipsMod.clipPath('おはようございます。'), clipsMod.clipPath(' おはようございます。 '), 'clip names ignore surrounding spaces');
  assert.equal(clipsMod.clipPath('私[は]学生です。'), clipsMod.clipPath('私は学生です。'), 'clip names ignore grammar brackets');
});
const idx = await (await import('./units-index.mjs')).buildIndex();
if (readFileSync('js/units-index.js', 'utf8') !== idx) fail('js/units-index.js is out of date: run node scripts/units-index.mjs');
test('text colours meet WCAG AA contrast (4.5:1) in light and dark themes', () => {
  const css = readFileSync('css/app.css', 'utf8');
  const vars = block => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9A-Fa-f]{6})/g)].map(m => [m[1], m[2]]));
  const light = vars(css.slice(css.indexOf(':root {'), css.indexOf('}', css.indexOf(':root {'))));
  const darkStart = css.indexOf(':root {', css.indexOf('prefers-color-scheme: dark'));
  const dark = { ...light, ...vars(css.slice(darkStart, css.indexOf('}', darkStart))) };
  const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  // Coloured text also sits on its own soft tint (pills, notes) and on surface-2 (inputs, chips): tested too (v5.13).
  const pairs = [['ink', 'bg'], ['ink', 'surface'], ['ink', 'surface-2'], ['muted', 'bg'], ['muted', 'surface'], ['muted', 'surface-2'], ['accent', 'bg'], ['accent', 'surface'],
    ['accent', 'surface-2'], ['accent', 'accent-soft'], ['accent-ink', 'accent-btn'], ['ok-ink', 'ok'], ['ok', 'surface'], ['ok', 'ok-soft'], ['bad', 'surface'], ['bad', 'bad-soft'],
    ['warn', 'surface'], ['casual', 'surface'], ['casual', 'casual-soft'], ['you-ink', 'you']];
  for (const [name, t] of [['light', light], ['dark', dark]]) for (const [f, b] of pairs) {
    const r = ratio(t[f], t[b]);
    assert.ok(r >= 4.5, `${name}: --${f} on --${b} is ${r.toFixed(2)}:1`);
  }
});
if (readFileSync('js/module-deps.js', 'utf8') !== (await import('./module-deps.mjs')).buildDeps()) fail('js/module-deps.js is out of date: run node scripts/module-deps.mjs');
const KANA_MOD = await import('../js/kana-data.js');
test('every kanji and basic kana has stroke-order data with only drawing commands (run scripts/strokes.mjs)', () => {
  const { strokeFile } = strokeMod;
  const chars = [...KANJI_LIST.map(k => k.ch), ...KANA_MOD.BASIC_HIRA, ...KANA_MOD.BASIC_KATA];
  assert.equal(KANA_MOD.BASIC_HIRA.length, 46, '46 basic hiragana');
  for (const ch of chars) {
    const f = strokeFile(ch);
    assert.ok(existsSync(f), `no stroke data for ${ch}`);
    const d = JSON.parse(readFileSync(f, 'utf8'));
    assert.ok(d.p.length > 0 && d.p.every(p => /^[MmCcSsLlHhVvZz0-9.,\s-]+$/.test(p)), `bad stroke data for ${ch}`);
  }
  assert.equal(readdirSync('strokes').length, chars.length, 'stroke files for characters the app no longer has');
});
const ORIGIN_MOD = await import('../js/kanji-origin.js');
const { RADICAL_OF } = await import('../js/kanji-radicals.js');
test('every kanji has a radical and a "how it\'s built" line (js/kanji-origin.js, scripts/kanji-radicals.mjs)', () => {
  const { ORIGIN, RADICALS, KINDS, radicalInfo } = ORIGIN_MOD;
  const chars = KANJI_LIST.map(k => k.ch);
  for (const ch of chars) {
    const o = ORIGIN[ch];
    assert.ok(o, `${ch}: no origin line`);
    assert.ok(KINDS[o.kind], `${ch}: unknown kind ${o.kind}`);
    assert.ok(o.why.length >= 20 && o.why.length <= 170, `${ch}: why line should be 20–170 characters`);
    assert.ok(!/[\u0900-\u097F]/.test(o.why), `${ch}: Devanagari in the why line`);
    assert.ok(RADICAL_OF[ch], `${ch}: no radical (run scripts/kanji-radicals.mjs)`);
    const [num, shape] = RADICAL_OF[ch];
    const r = RADICALS[num];
    assert.ok(r, `${ch}: radical ${num} missing from RADICALS`);
    assert.ok(shape === r[0] || r[3]?.[shape], `${ch}: radical shape ${shape} is not ${r[0]} or a known variant of it`);
    const info = radicalInfo(num, shape);
    assert.ok(/^[ぁ-ゖー・]+$/.test(info.name) && info.en, `${ch}: radical ${shape} needs a kana name and a meaning`);
  }
  assert.deepEqual(Object.keys(ORIGIN).filter(c => !chars.includes(c)), [], 'origin lines for kanji the app no longer has');
  assert.deepEqual(Object.keys(RADICAL_OF).filter(c => !chars.includes(c)), [], 'radicals for kanji the app no longer has');
});
test('every kanji\'s parts cover each stroke exactly once, with a meaning and a known role (PARTS in js/kanji-origin.js)', () => {
  const { PARTS, ROLES } = ORIGIN_MOD;
  const chars = KANJI_LIST.map(k => k.ch);
  for (const ch of chars) {
    const parts = PARTS[ch];
    assert.ok(parts?.length, `${ch}: no parts`);
    const n = JSON.parse(readFileSync(strokeMod.strokeFile(ch), 'utf8')).p.length;
    const all = parts.flatMap(p => p.strokes).sort((a, b) => a - b);
    assert.deepEqual(all, Array.from({ length: n }, (_, i) => i + 1), `${ch}: parts must cover strokes 1–${n} once each (KanjiVG order)`);
    for (const p of parts) {
      assert.ok(p.role in ROLES, `${ch}: unknown role ${p.role}`);
      assert.ok(p.en && !/[\u0900-\u097F]/.test(p.en), `${ch}: part needs an English meaning`);
      assert.ok(!p.shape || !/[A-Za-z]/.test(p.shape), `${ch}: part shape ${p.shape} should be the written shape`);
    }
  }
  assert.deepEqual(Object.keys(PARTS).filter(c => !chars.includes(c)), [], 'parts for kanji the app no longer has');
});
const MEMORY_MOD = await import('../js/kanji-memory.js');
test('every kanji has a memory story; look-alike groups and sound families hold up (js/kanji-memory.js)', () => {
  const { STORY, LOOKALIKES, soundFamilies } = MEMORY_MOD;
  const chars = KANJI_LIST.map(k => k.ch);
  for (const ch of chars) {
    const t = STORY[ch];
    assert.ok(t && t.length >= 15 && t.length <= 170, `${ch}: story should be 15–170 characters`);
    assert.ok(!/[\u0900-\u097F]/.test(t), `${ch}: Devanagari in the story`);
  }
  assert.deepEqual(Object.keys(STORY).filter(c => !chars.includes(c)), [], 'stories for kanji the app no longer has');
  for (const g of LOOKALIKES) {
    assert.ok(g.set.length >= 2 && new Set(g.set).size === g.set.length, `look-alike group ${g.set.join('')} needs 2+ different kanji`);
    assert.ok(g.set.some(c => chars.includes(c)), `look-alike group ${g.set.join('')} has no app kanji`); // parts like 士 may join, shown unlinked
    for (const c of g.set) assert.ok(g.tip.includes(c), `look-alike tip for ${g.set.join('')} should mention ${c}`);
  }
  const fam = soundFamilies(KANJI_LIST, ORIGIN_MOD.PARTS);
  assert.deepEqual(fam['寺'].sort(), ['待', '持', '時', '特'].sort(), '寺 family');
  assert.ok(!fam['日'], 'leftover shapes (書\'s 日 is what is left of 者) are not sound families');
});
// Crossword (v6.9): the generator must always give a real crossword: connected, no words touching side-on, every
// square's kana agreeing with each word through it, and a keypad holding every kana the answers need.
{
  const G = await import('../js/crossword-gen.js');
  const { WORDS } = await import('../js/vocab-data.js');
  test('crossword puzzles are valid for N5 and N4 (js/crossword-gen.js)', () => {
    for (const lv of ['n5', 'n4']) {
      const P = G.pool(WORDS, lv);
      assert.ok(P.length > 500, `${lv}: crossword pool too small`);
      const H = G.pool(WORDS, lv, 'hira'), KT = G.pool(WORDS, lv, 'kata');
      assert.ok(H.every(w => !/[ァ-ヺ]/.test(w.kana)) && KT.every(w => /^[ァ-ヺー]+$/.test(w.kana)), `${lv}: script pools`);
      assert.ok(P.length - H.length - KT.length <= 3, `${lv}: only a few mixed-script words (けしゴム) fall outside both pools`);
      for (let seed = 1; seed <= 60; seed++) {
        const k = G.makePuzzle(KT, G.rng(seed));
        assert.ok(k && k.entries.length >= G.MIN_WORDS, `${lv} seed ${seed}: katakana puzzle too small`);
        assert.ok([...k.answer.values()].every(ch => /[ァ-ヺー]/.test(ch)), `${lv} seed ${seed}: katakana puzzle has hiragana`);
      }
      assert.equal(new Set(P.map(w => w.kana)).size, P.length, `${lv}: one entry per spelling`);
      for (const k of ['すし', 'きもの', 'まんが']) assert.ok(!P.some(w => w.kana === k), `${lv}: ${k}'s clue spells the answer, so it is left out`);
      if (lv === 'n5') assert.ok(P.some(w => w.kana === 'バナナ'), 'katakana loanwords stay (writing them is the practice)');
      for (let seed = 1; seed <= 150; seed++) {
        const p = G.makePuzzle(seed % 2 ? H : P, G.rng(seed));
        assert.ok(p, `${lv} seed ${seed}: no puzzle`);
        assert.ok(p.entries.length >= G.MIN_WORDS && p.rows <= G.MAX && p.cols <= G.MAX, `${lv} seed ${seed}: size`);
        assert.equal(new Set(p.entries.map(e => e.w.kana)).size, p.entries.length, `${lv} seed ${seed}: repeated answer`);
        const owner = new Map();
        for (const e of p.entries) e.cells.forEach(([r, c], i) => {
          assert.equal(p.answer.get(`${r},${c}`), e.w.kana[i], `${lv} seed ${seed}: crossing disagrees`);
          (owner.get(`${r},${c}`) || owner.set(`${r},${c}`, new Set()).get(`${r},${c}`)).add(e);
        });
        // Two filled squares side by side must belong to one word, or the grid would spell a non-word.
        for (const k of p.answer.keys()) {
          const [r, c] = k.split(',').map(Number);
          for (const n of [`${r},${c + 1}`, `${r + 1},${c}`]) if (p.answer.has(n)) assert.ok([...owner.get(k)].some(e => owner.get(n).has(e)), `${lv} seed ${seed}: ${k} touches ${n}`);
        }
        // Connected: every word reachable from the first through shared squares.
        const seen = new Set([p.entries[0]]), stack = [p.entries[0]];
        while (stack.length) for (const [r, c] of stack.pop().cells) for (const e of owner.get(`${r},${c}`)) if (!seen.has(e)) { seen.add(e); stack.push(e); }
        assert.equal(seen.size, p.entries.length, `${lv} seed ${seed}: not connected`);
        const keys = new Set(G.keypad(p));
        for (const ch of p.answer.values()) assert.ok(keys.has(ch), `${lv} seed ${seed}: keypad lacks ${ch}`);
        const nums = p.entries.map(e => e.num);
        assert.ok(Math.max(...nums) <= p.entries.length && Math.min(...nums) === 1, `${lv} seed ${seed}: clue numbers`);
      }
    }
    assert.ok(!/localStorage|sessionStorage|indexedDB|fetch\(/.test(read('js/crossword.js') + read('js/crossword-gen.js')), 'crossword saves nothing and calls no server');
  });
}
// "More ways to say it": tracks done so far (all will be covered when the batches finish).
const WAYS_TRACKS = ['n5', 'office', 'corp'];
const DLG_TRACKS = ['n5', 'office', 'corp']; // role-play lines done so far
const GRAMMAR_WAYS = ['n5', 'n4']; // grammar levels done so far
test('every phrase has a business version and 2–3 other ways, with correct readings', () => {
  const WAYS = WAYS_ALL;
  const P = { name: 'スミス', nameRo: 'Sumisu', country: 'インド', countryKana: 'インド', countryRo: 'Indo', countryEn: 'India', countryHi: 'Bharat' };
  const f = t => core.fill(t, P);
  const norm = t => f(t).replace(/[、。！？!?…\s]/g, '');
  // Role-play lines use ids dlg:<unit>:<line index>.
  const DLG = new Map(UNITS.flatMap(u => (u.dialogue || []).map((l, i) => [`dlg:${u.id}:${i}`, { jp: l[1], unit: u.id }])));
  // Q&A answers use ids qa:<question>:<answer>; every answer is covered.
  const QAW = new Map(SP.QA.flatMap((q, i) => q.a.map((x, j) => [`qa:${i}:${j}`, { jp: x[0] }])));
  // Particle examples: pt:<particle id>:<example>; the main line's [brackets] are dropped for comparison.
  const PTW = new Map(PARTICLES.flatMap(p => p.examples.map((x, j) => [`pt:${p.id}:${j}`, { jp: x[0].replace(/[[\]]/g, '') }])));
  // Grammar examples: g5:/g4:<grammar id>:<example>.
  const GRW = new Map(J.GRAMMAR.filter(g => GRAMMAR_WAYS.includes(g.level)).flatMap(g => g.ex.map((x, j) => [`g${g.level[1]}:${g.id}:${j}`, { jp: x[0].replace(/[[\]]/g, ''), g, keep: /\[(.+?)\]/.exec(x[0])[1] }])));
  for (const [id, w] of WAYS) {
    const c = CARDS.find(x => x.id === id) || DLG.get(id) || QAW.get(id) || PTW.get(id) || GRW.get(id);
    assert.ok(c, `ways for unknown phrase, role-play line or Q&A answer ${id}`);
    assert.ok(w.biz, `${id}: no business version (use b= if it's already right for work)`);
    assert.ok(w.alt.length >= 2 && w.alt.length <= 3, `${id}: ${w.alt.length} other ways (want 2–3)`);
    const lines = [...(w.biz === 'same' ? [] : [w.biz]), ...w.alt];
    const seen = new Set([norm(c.jp), ...(c.casual ? [norm(c.casual.jp)] : [])]);
    for (const l of lines) {
      assert.ok(!seen.has(norm(l.jp)), `${id}: "${l.jp}" repeats the phrase or another way`);
      seen.add(norm(l.jp));
      assert.match(l.kana.replace(/\{\w+\}/g, ''), /^[ぁ-ゖァ-ヺー・、。！？「」…〜\s!?.]+$/, `${id}: reading must be kana: ${l.kana}`);
      assert.ok(!/[ऀ-ॿ]/.test(l.hi), `${id}: Hinglish must be Roman letters`);
      assert.ok(!/[ぁ-ゖァ-ヺ一-龯]/.test(l.ro + l.en), `${id}: romaji/English contain Japanese`);
      if (/[一-龯々]/.test(f(l.jp))) assert.ok(furiMod.furigana(f(l.jp), f(l.kana), s => s), `${id}: reading doesn't line up with the kanji: ${l.jp} / ${l.kana}`);
    }
  }
  const missing = CARDS.filter(c => WAYS_TRACKS.includes(UNITS.find(u => u.id === c.unit).track) && !WAYS.has(c.id)).map(c => c.id);
  assert.ok(!missing.length, `phrases without other ways: ${missing.join(', ')}`);
  const missingDlg = [...DLG].filter(([id, l]) => DLG_TRACKS.includes(UNITS.find(u => u.id === l.unit).track) && !WAYS.has(id)).map(([id]) => id);
  assert.ok(!missingDlg.length, `role-play lines without other ways: ${missingDlg.join(', ')}`);
  const missingQa = [...QAW.keys()].filter(id => !WAYS.has(id));
  assert.ok(!missingQa.length, `Q&A answers without other ways: ${missingQa.join(', ')}`);
  const missingPt = [...PTW.keys()].filter(id => !WAYS.has(id));
  assert.ok(!missingPt.length, `particle examples without other ways: ${missingPt.join(', ')}`);
  const missingGr = [...GRW.keys()].filter(id => !WAYS.has(id));
  assert.ok(!missingGr.length, `grammar examples without other ways: ${missingGr.slice(0, 10).join(', ')}`);
  // Grammar versions keep the pattern being taught: the [bracketed] words, or for points whose brackets hold
  // ordinary words (an adjective, a noun), a check of the pattern itself.
  const PATTERN = {
    iadj: /い(です|ね|よ)|かった|くない/, naadj: /な[一-龯ぁ-ゖァ-ヺ]|じゃない|ではありません|じゃなかった/, adjnoun: /[いな]([一-龯ァ-ヺ]|かばん)/,
    relative: /(る|た|だ|ている|ない)[一-龯ァ-ヺ]|いる方|る方/, plain: /[うくぐすつぬぶむるだいた][？。]$/, 'no-one': /いのを|いのは/, momo: /も.*も/,
    naru: /[くに]なり/, nisuru: /にし|にいたし/, kute: /くて|で[一-龯ぁ-ゖ]/, kata: /方/, chuu: /中/, tachi: /たち/,
    counters: /何[人名枚本個台回階時冊杯匹]/, waga: /は.*が/, freq: /に.*回/, 'ka-or': /か/, formalneg: /くありません|ではありません/,
    kosoado: /[こそあど](れ|の|こ|ちら)/, donna: /どんな|どう|いかが/, adverb: /く[^な]|に/, kusuru: /[くに]し/, why: /どうして|なぜ/,
    nanika: /(何|どこ|誰)か/, nanimo: /(何|誰|どこ|どなた)(へ|に)?も/, desu: /です|でございます|じゃない|ではありません/,
    deshita: /でした|じゃなかった|ではありませんでした/, tai: /たい/, teiru: /[てで](います|おります)/, temoii: /[てで]も(いい|よろしい)/, aru: /あります|います|ございます/, tari: /[たど]り/, ikaga: /(いかが|どう)ですか/,
    // N4
    potential: /(られ|[えけせてねべめれげ])(ます|ません|る|ない)|でき(ます|る)/, takotogaaru: /[ただ]ことが(あり|ござい)/, nakereba: /なければ|なきゃ/,
    teshimau: /[てで]しま|ちゃ|じゃっ/, teoku: /[てで]おき/, temiru: /[てで]み/, giving: /くれ|もら|あげ|いただ|くださ/,
    passive: /れ(ました|ます|た)/, causative: /せて/, ndesu: /んです|のです/, volitional: /[おこそとのほもろよ]うと思/,
    mitai: /みたい|よう/, sa: /[一-龯]さ[はがにをで]/, causpass: /され|させられ/, okininaru: /お[一-龯]+[ぁ-ゖ]*になり|ご覧になり/,
    osuru: /[おご][一-龯]+[ぁ-ゖ]*(し|いたし)ます/, sonkeigo: /いらっしゃ|召し上が|おっしゃ|ご覧|お待ちになって/, kenjougo: /伺|拝見|参り|存じ/,
    sasete: /せて(ください|いただ)/, 'rareru-respect': /(られ|[かさたなまらわがば]れ)(ます|ました)/,
    imperative: /([えけせてねべめれげ]|ろ|い)！/, hajimeru: /始め|終わ/, tsuzukeru: /続け/, garu: /がって/, teikukuru: /[てで](き|い|まいり)/,
    tearu: /[てで](あり|ござい)/, darou: /だろう|でしょう/, 'mo-emph': /[一二三四五六七八九十百千]\S{0,4}も/, tokoro: /ところ/,
    itteita: /と(言って|おっしゃって)/, kamawanai: /もかまいません/, toomou: /と思/, 'na-prohib': /[うくぐすつぬぶむる]な[！。]/,
    'to-cond': /[うくぐすつぬぶむる]と、/, tara: /[ただ]ら/, ba: /ば/, nominal: /(の|こと)[がはで]|ことです/,
    tehoshii: /ほしい|いただきたい/, embedq: /か、/, youniiu: /ように/, taradou: /[ただ]ら(どう|いかが)/, dekiru: /こと(が|は)でき/, nakutemo: /なくても/, sugiru: /すぎ/, yotei: /予定/,
    younisuru: /ように(し|いたし)/, wokudasai: /ください|お願いします/, jidoushi: /[がを].*(開|閉|始|消|付|止|入)/, gari: /がり/,
    okudasai: /[おご][一-龯]+[ぁ-ゖ]*ください/, teita: /[てで](いました|おりました|いた)/, nimieru: /見え/, teyaru: /[てで]?やり/,
    youna: /ような|みたいな/, janaika: /じゃない(ですか|か)|ではない(でしょうか|か)/, hitsuyou: /必要/, tte: /って|とは|だそう/,
    teyokatta: /[てで]よかった/, tesumimasen: /[てで](すみません|申し訳)/, taraiidesuka: /[ただ]ら(いい|よろしい)/, toka: /とか.*とか/,
    tokiita: /と(聞き|伺い)/, karatsukuru: /(から|で)作/, sonnani: /そんなに|それほど/, nikigatsuku: /に気がつき/, hazuganai: /はずが(ない|ありません|ございません)/, kotonisuru: /ことに(し|いたし)/, temo: /[てで]も/, niyoruto: /によると|によりますと|によれば/, kotogaaru: /ことが(あり|ござい)/, hoshii: /がほしい/, takunai: /たくない/, suki: /が(お)?(好き|上手)/,
  };
  const BIZ_FREE = new Set(['plain']); // the point is the casual form, so the business version can't keep it
  const lost = [];
  for (const [id, c] of GRW) {
    const w = WAYS.get(id);
    const lines = [...(w.biz === 'same' || BIZ_FREE.has(c.g.id) ? [] : [w.biz]), ...w.alt];
    for (const l of lines) if (!(PATTERN[c.g.id] ? PATTERN[c.g.id].test(l.jp) : l.jp.includes(c.keep))) lost.push(`${id}: "${l.jp}" (${PATTERN[c.g.id] || c.keep})`);
  }
  assert.ok(!lost.length, `${lost.length} grammar versions don't keep the pattern:\n  ${lost.join('\n  ')}`);
  // Particle alternatives keep the particle being taught, so each is another example of it.
  for (const p of PARTICLES) for (let j = 0; j < p.examples.length; j++) {
    const w = WAYS.get(`pt:${p.id}:${j}`);
    for (const l of [...(w.biz === 'same' ? [] : [w.biz]), ...w.alt]) assert.ok(l.jp.includes(p.p), `pt:${p.id}:${j}: "${l.jp}" doesn't use ${p.p}`);
  }
});
test('furigana lines readings up with kanji', () => {
  const F = furiMod.furigana, e = s => s;
  assert.equal(F('日本に来て、まだ半年です。', 'にほんにきて、まだはんとしです。', e), '<ruby>日<rt>に</rt></ruby><ruby>本<rt>ほん</rt></ruby>に<ruby>来<rt>き</rt></ruby>て、まだ<ruby>半<rt>はん</rt></ruby><ruby>年<rt>とし</rt></ruby>です。');
  assert.equal(F('何にしますか。', 'なににしますか。', e), '<ruby>何<rt>なに</rt></ruby>にしますか。');
  assert.equal(F('私[は]学生です。', 'わたし[は]がくせいです。', e, furiMod.markBrackets(e)), '<ruby>私<rt>わたし</rt></ruby><mark>は</mark><ruby>学<rt>がく</rt></ruby><ruby>生<rt>せい</rt></ruby>です。');
  assert.equal(F('こんにちは。', 'こんにちは。', e), null, 'no kanji, no ruby');
  assert.equal(F('日本です。', 'にほんだ。', e), null, 'mismatch falls back');
  // Readings go over each kanji where the split is certain; words read as a whole keep one grouped reading.
  assert.equal(F('日本', 'にほん', e), '<ruby>日<rt>に</rt></ruby><ruby>本<rt>ほん</rt></ruby>');
  assert.equal(F('時々', 'ときどき', e), '<ruby>時<rt>とき</rt></ruby><ruby>々<rt>どき</rt></ruby>');
  assert.equal(F('誕生日', 'たんじょうび', e), '<ruby>誕<rt>たん</rt></ruby><ruby>生<rt>じょう</rt></ruby><ruby>日<rt>び</rt></ruby>');
  assert.equal(F('受付', 'うけつけ', e), '<ruby>受<rt>うけ</rt></ruby><ruby>付<rt>つけ</rt></ruby>');
  assert.equal(F('今日', 'きょう', e), '<ruby class="grp">今日<rt>きょう</rt></ruby>');
  assert.equal(F('大人', 'おとな', e), '<ruby class="grp">大人<rt>おとな</rt></ruby>');
  const used = new Set(JSON.stringify([CARDS, V.WORDS, J.GRAMMAR]).match(/\p{Script=Han}/gu));
  const missing = [...used].filter(ch => !readingsMod.READINGS[ch]);
  assert.ok(missing.length < 20, `kanji without readings (re-run scripts/kanji-readings.mjs): ${missing.join('')}`);
  // Every phrase, dialogue line, word and example either aligns or falls back; nearly all should align.
  const pairs = [...CARDS.map(c => [c.jp, c.kana]), ...V.WORDS.map(w => [w.jp, w.kana]), ...J.GRAMMAR.flatMap(g => g.ex.map(x => [x[0], x[1]]))]
    .filter(([a, b]) => a !== b && !/[{]/.test(a));
  const ok = pairs.filter(([a, b]) => F(a, b, e)).length;
  assert.ok(ok / pairs.length > 0.98, `only ${ok}/${pairs.length} lines get furigana`);
});
test('fill replaces placeholders', () => {
  const p = { name: 'スミス', nameRo: 'Sumisu', country: '中国', countryKana: 'ちゅうごく', countryRo: 'Chūgoku', countryEn: 'China', countryHi: 'China' };
  assert.equal(core.fill('Main {countryHi} se hoon', p), 'Main China se hoon');
  assert.equal(core.fill('{name}です。{country}から', p), 'スミスです。中国から');
  assert.equal(core.fill('{countryKana}から {nameRo}', p), 'ちゅうごくから Sumisu');
});
test('quiz options with the same meaning count as clashing', () => {
  assert.ok(core.sameMeaning('rice / meal', 'rice (uncooked)'));
  assert.ok(core.sameMeaning('clock / watch', 'see / watch'));
  assert.ok(!core.sameMeaning('hot (weather)', 'cold (weather)'));
});
test('words taught with two readings are spoken from their kana', () => {
  // One clip per written line, so a word with two readings (十分 じゅうぶん / じゅっぷん) must be in TWO_READINGS.
  const seen = new Map(), two = new Set();
  for (const [jp, kana] of [...V.WORDS.map(w => [w.jp, w.kana]), ...KANJI_LIST.flatMap(k => k.ex.map(e => [e[0], e[1]]))]) {
    if (seen.has(jp) && seen.get(jp) !== kana) two.add(jp);
    seen.set(jp, kana);
  }
  assert.deepEqual([...two].sort(), [...core.TWO_READINGS].sort());
});
test('speech matching accepts kanji, kana, katakana and digits', () => {
  assert.ok(core.matchScore(['おはようございます'], 'おはようございます。', 'おはようございます。') === 1);
  assert.ok(core.matchScore(['9時です'], '九時です。', 'くじです。') >= core.PASS);
  assert.ok(core.matchScore(['えきはどこですか'], '駅はどこですか。', 'えきはどこですか。') >= core.PASS);
  assert.ok(core.matchScore(['トイレはどこですか'], 'トイレはどこですか。', 'トイレはどこですか。') === 1);
  assert.ok(core.matchScore(['こんばんは'], 'おはようございます。', 'おはようございます。') < core.PASS);
  assert.equal(core.matchScore([], '駅', 'えき'), 0);
  assert.equal(core.matchScore(['ありがとう'], 'ありがとうございます。', 'ありがとうございます。', ['ありがとう。']), 1);
  // Compared as sounds: the recogniser's own kanji are read back, and long vowels / っ / small ゃゅょ count.
  core.useReadings(KR.READINGS);
  assert.ok(core.matchScore(['お願いします'], 'おねがいします。', 'おねがいします。') >= core.PASS);
  assert.ok(core.matchScore(['今日は暑いですね'], 'きょうはあついですね。', 'きょうはあついですね。') >= core.PASS);
  assert.ok(core.matchScore(['コーヒーをください'], 'こおひいをください', 'こおひいをください') === 1);
  assert.ok(core.matchScore(['おばさん'], 'おばあさん', 'おばあさん') < core.PASS);
  assert.ok(core.matchScore(['美容院'], '病院', 'びょういん') < core.PASS);
  assert.ok(core.matchScore(['切手'], '来て', 'きて') < core.PASS);
  for (const g of SP.PRONUNCIATION) for (const pair of g.pairs) for (const [a, b] of [[0, 1], [1, 0]]) {
    assert.ok(core.matchScore([pair[a][0]], pair[b][0], pair[b][0]) < core.PASS, `minimal pair ${pair[a][0]} must not pass as ${pair[b][0]}`);
  }
});

test('conjugates group 1 verbs', () => {
  const c = conjugate({ jp: '飲む', kana: 'のむ', group: 1 });
  assert.deepEqual([c.masu[0], c.te[0], c.nai[0], c.ta[0], c.tai[0], c.mashou[1]], ['飲みます', '飲んで', '飲まない', '飲んだ', '飲みたいです', 'のみましょう']);
  const k = conjugate({ jp: '書く', kana: 'かく', group: 1 });
  assert.deepEqual([k.te[0], k.ta[0]], ['書いて', '書いた']);
  assert.deepEqual([conjugate({ jp: '急ぐ', kana: 'いそぐ', group: 1 }).te[0], conjugate({ jp: '話す', kana: 'はなす', group: 1 }).te[0]], ['急いで', '話して']);
  assert.deepEqual([conjugate({ jp: '会う', kana: 'あう', group: 1 }).nai[0], conjugate({ jp: '待つ', kana: 'まつ', group: 1 }).te[0]], ['会わない', '待って']);
  assert.deepEqual([conjugate({ jp: '帰る', kana: 'かえる', group: 1 }).masu[0], conjugate({ jp: '遊ぶ', kana: 'あそぶ', group: 1 }).te[0]], ['帰ります', '遊んで']);
});
test('conjugates the exceptions: 行く, ある, する, 来る', () => {
  const iku = conjugate({ jp: '行く', kana: 'いく', group: 1 });
  assert.deepEqual([iku.te[0], iku.ta[0], iku.masu[0]], ['行って', '行った', '行きます']);
  assert.equal(conjugate({ jp: 'ある', kana: 'ある', group: 1 }).nai[0], 'ない');
  const kuru = conjugate({ jp: '来る', kana: 'くる', group: 3 });
  assert.deepEqual([kuru.masu, kuru.nai, kuru.te], [['来ます', 'きます'], ['来ない', 'こない'], ['来て', 'きて']]);
  const benkyo = conjugate({ jp: '勉強する', kana: 'べんきょうする', group: 3 });
  assert.deepEqual([benkyo.masu[0], benkyo.te[1], benkyo.nai[0]], ['勉強します', 'べんきょうして', '勉強しない']);
});
test('conjugates group 2 verbs', () => {
  const c = conjugate({ jp: '食べる', kana: 'たべる', group: 2 });
  assert.deepEqual([c.masu[0], c.te[0], c.nai[0], c.ta[0], c.masen[0]], ['食べます', '食べて', '食べない', '食べた', '食べません']);
});
test('kana to romaji', () => {
  assert.equal(toRomaji('べんきょうします'), 'benkyōshimasu');
  assert.equal(toRomaji('のみましょう'), 'nomimashō');
  assert.equal(toRomaji('いって'), 'itte');
  assert.equal(toRomaji('まって'), 'matte');
  assert.equal(toRomaji('しゅうまつ'), 'shūmatsu');
  assert.equal(toRomaji('おおきい'), 'ōkii');
  assert.equal(toRomaji('こんいん'), "kon'in");
  assert.equal(toRomaji('おもう', { keepFinalU: true }), 'omou');
  assert.equal(toRomaji('コーヒー'), 'kōhī');
  assert.equal(toRomaji('ちゃ'), 'cha');
});

test('sentence chunks split at particles but keep words whole', () => {
  const { chunk, ALL_KANA } = JL;
  assert.deepEqual(chunk('日本で働く[ために]、日本語を勉強しています。'), ['日本で', '働くために、', '日本語を', '勉強しています。']);
  assert.deepEqual(chunk('はい、もう食べました。'), ['はい、', 'もう食べました。']);
  assert.ok(ALL_KANA.includes('きゃ') && ALL_KANA.includes('ん') && !ALL_KANA.includes('・'));
});

test('mock scoring matches JLPT pass rules', () => {
  const mk = (sec, n, ok) => Array.from({ length: n }, (_, i) => ({ section: sec, ok: i < ok }));
  const all = [...mk('vocab', 10, 10), ...mk('grammar', 10, 10), ...mk('reading', 4, 4), ...mk('listening', 4, 4)];
  const perfect = EX.scoreMock(all, 'n5');
  assert.deepEqual([perfect.langReading, perfect.listening, perfect.total, perfect.passed], [120, 60, 180, true]);
  const lowListening = EX.scoreMock([...mk('vocab', 10, 10), ...mk('grammar', 10, 10), ...mk('reading', 4, 4), ...mk('listening', 4, 1)], 'n5');
  assert.equal(lowListening.listening, 15); assert.equal(lowListening.passed, false); // 135 total but listening under 19
  const n4 = EX.scoreMock([...mk('vocab', 10, 5), ...mk('grammar', 10, 5), ...mk('reading', 4, 2), ...mk('listening', 4, 2)], 'n4');
  assert.deepEqual([n4.total, n4.passed], [90, true]);
});

// ---------- Lessons tab ----------
{
  const LS = { ...(await import('../js/lessons-data.js')) };
  LS.PAGES = await LS.allPages();
  {
    const idx = await (await import('./lessons-index.mjs')).buildLessonsIndex();
    if (readFileSync('js/lessons-index.js', 'utf8') !== idx) fail('js/lessons-index.js is out of date: run node scripts/lessons-index.mjs');
    const files = readdirSync('js').filter(f => /^lessons-.+\.js$/.test(f) && !['lessons-data.js', 'lessons-kit.js', 'lessons-index.js', 'lessons-pics.js'].includes(f));
    const listed = new Set(LS.LESSONS_INDEX.map(p => `lessons-${p.id}.js`));
    for (const f of files) if (!listed.has(f)) fail(`js/${f} is not in the Lessons contents (scripts/lessons-index.mjs ORDER)`);
  }
  test('listening answers match the original answer key (pp.186–191)', () => {
    // Unit → answers to Q1–Q4, as numbered in the original (1–3).
    const KEY = { u1: [1, 3, 1, 3], u2: [1, 2, 1, 2], u3: [3, 2, 2, 1], u4: [3, 1, 1, 2], u5: [1, 3, 2, 2], u6: [1, 3, 1, 2],
      u7: [2, 2, 3, 2], u8: [3, 1, 1, 2], u9: [1, 2, 3, 1], u10: [3, 2, 3, 2], u11: [3, 1, 1, 2], u12: [2, 1, 2, 3] };
    for (const [id, want] of Object.entries(KEY)) {
      const qs = LS.PAGES.find(p => p.id === id).sections.flatMap(s => s.blocks).filter(b => b.t === 'listen');
      assert.deepEqual(qs.map(q => q.answer + 1), want, `${id} listening answers`);
    }
  });
  // The end-of-page check (js/lesson-test.js) builds its questions from the page, so a page edit can silently
  // break it; this runs the generator over every page, many times, with a repeatable random source.
  await atest('lesson tests: every page but kana gets 15 sound multiple-choice questions', async () => {
    const { lessonPool, makeTest, TEST_LEN, MIN_POOL } = await import('../js/lesson-test.js');
    let seed = 1;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const key = en => en.toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
    for (const p of LS.PAGES) {
      const pool = lessonPool(p);
      if (p.id === 'kana') { assert.deepEqual(makeTest(pool, TEST_LEN, rnd), [], 'the kana page has nothing to test'); continue; }
      assert.ok(pool.length >= TEST_LEN, `${p.id}: only ${pool.length} usable lines, too few for a full test`);
      for (const x of pool) {
        assert.ok(/[ぁ-ゖァ-ヺ一-龯々]/.test(x.jp) && !/[〈〉<>*＊＿〜～…]|\(\d\)/.test(x.jp), `${p.id}: textbook marks left in “${x.jp}”`);
        assert.ok(x.en && x.en.length <= 70 && !/[ぁ-ゖァ-ヺ一-龯]|→|\*/.test(x.en), `${p.id}: bad meaning for ${x.jp}: “${x.en}”`);
        assert.ok(!/[<>*]/.test(x.ro), `${p.id}: marks left in romaji “${x.ro}”`);
      }
      for (let run = 0; run < 40; run++) {
        const qs = makeTest(pool, TEST_LEN, rnd);
        assert.equal(qs.length, TEST_LEN, `${p.id}: test length`);
        assert.equal(new Set(qs.map(q => q.item.jp)).size, TEST_LEN, `${p.id}: a line is asked twice in one test`);
        for (const q of qs) {
          assert.ok(q.options.length === 4 && q.options[q.right] === q.item, `${p.id}: ${q.item.jp} needs 4 options with the answer among them`);
          // Two options that read the same in either language would both be right.
          assert.equal(new Set(q.options.map(o => o.jp)).size, 4, `${p.id}: repeated Japanese option for ${q.item.jp}`);
          assert.equal(new Set(q.options.map(o => key(o.en))).size, 4, `${p.id}: same-meaning options for ${q.item.jp}: ${q.options.map(o => o.en).join(' | ')}`);
        }
        assert.ok(qs.some(q => q.dir === 'jp') && qs.some(q => q.dir === 'en'), `${p.id}: both directions are asked`);
      }
    }
    assert.deepEqual(makeTest(lessonPool(LS.PAGES.find(p => p.id === 'u1')).slice(0, MIN_POOL - 1)), [], 'too few lines: no test');
  });
  test('lesson tests keep no result: nothing stored, nothing sent', () => {
    const gen = read('js/lesson-test.js'), ui = read('js/lessons.js');
    assert.ok(!/localStorage|sessionStorage|indexedDB|fetch\(|document|window/.test(gen), 'js/lesson-test.js stays pure');
    // markPage is the only thing lessons.js may send to the account; the test screens must not call it.
    const screens = ui.slice(ui.indexOf('async function test('), ui.indexOf('// A picture on a lesson page'));
    assert.ok(screens.length > 500 && !/markPage|syncProgress|fetch\(|Storage/.test(screens), 'the test screens report nothing');
    assert.match(ui, /data-act="ls-test"[\s\S]{0,200}\$\{doneButton\(id\)\}/, 'the test is offered beside, not instead of, “Mark this page done”');
  });
  const JPC = /[ぁ-ゖァ-ヺ一-龯々]/;
  test('lesson pages are well-formed', () => {
    const ids = LS.PAGES.map(p => p.id);
    assert.equal(new Set(ids).size, ids.length, 'duplicate page ids');
    for (const p of LS.PAGES) {
      assert.ok(p.title && p.sections.length, `${p.id}: missing title or sections`);
      if (p.n) assert.ok(p.jp && p.ro && p.topic && p.goals.length >= 2, `unit ${p.n}: needs jp, romaji, topic and its goals`);
      for (const s of p.sections) for (const b of s.blocks) {
        const at = `${p.id} / ${s.h} / ${b.t}`;
        if (b.t === 'words' || b.t === 'lines') for (const w of b.items) assert.ok(w.length >= 3 && w.every(x => typeof x === 'string' && x), `${at}: word needs jp, romaji, english`);
        if (b.t === 'talk' || b.t === 'listen') for (const l of b.lines || b.script) {
          assert.ok(l.length === 4 && JPC.test(l[1]) && l[2] && l[3], `${at}: line needs speaker, japanese, romaji, english: ${l[1]}`);
          assert.ok(!/[ぁ-ゖ一-龯]/.test(l[2]) && !/[ぁ-ゖ一-龯]/.test(l[3]), `${at}: romaji/english column has Japanese: ${l[1]}`);
        }
        if (b.t === 'listen') assert.ok(b.options.length === 3 && b.answer >= 0 && b.answer < 3, `${at}: needs 3 options and a valid answer`);
        if (b.t === 'role') assert.ok(b.a && b.b, `${at}: role needs A and B`);
      }
    }
  });
  {
    const { PIC_SIZE } = await import('../js/lessons-pics.js');
    const { picSizes } = await import('./lessons-images.mjs');
    test('lesson pictures exist, are sized and stay small', () => {
      assert.equal(readFileSync('js/lessons-pics.js', 'utf8'), picSizes(), 'js/lessons-pics.js is out of date: run scripts/lessons-images.mjs');
      const want = [...Object.values(LS.FOOD_PIC).map(f => `food/${f}`)];
      for (const p of LS.PAGES) for (const s of p.sections) for (const b of s.blocks) {
        if (b.t === 'img') want.push(b.file);
        if (b.t === 'scenes') b.items.forEach((_, i) => want.push(`${b.unit}/remember-${i + 1}`));
      }
      // Pictures not cropped yet show a placeholder; food photos must all be there.
      const missing = want.filter(f => f.startsWith('food/') && !PIC_SIZE[f]);
      assert.ok(!missing.length, `food pictures missing: ${missing.join(', ')}`);
      // Maps and menus are opened full size, so they may be bigger than the rest.
      const big = Object.keys(PIC_SIZE).filter(f => statSync(`img/lessons/${f}.jpg`).size > (/(map|menu|seasons|weather|material)$/.test(f) ? 240 : 80) * 1024);
      assert.ok(!big.length, `pictures too big: ${big.join(', ')}`);
      const sw = readFileSync('sw.js', 'utf8');
      assert.ok(!/'\/img\//.test(sw.match(/const SHELL = \[([\s\S]*?)\];/)[1]), 'pictures must not be precached');
    });
  }
  test('lesson speech text drops marks and skips blanks', () => {
    assert.equal(LS.spoken('〈ジョン〉さん、(1)お国は？'), 'ジョンさん、お国は？');
    assert.equal(LS.spoken('はい、＿＿と＿＿がいます。'), null);
    assert.equal(LS.spoken('茶色／ブラウン'), '茶色、ブラウン');
    assert.equal(LS.spoken('私も好きです。／私はあまり好きじゃありません。'), '私も好きです。私はあまり好きじゃありません。');
    assert.equal(LS.spoken('(お*)仕事'), 'お仕事');
  });
}

// ---------- Paths: levels and coverage (no level tests since v6.0) ----------
const PATHMOD = await import('../js/path.js');
{
  const KG = (await import('../js/kanji-data.js')).ALL_KANJI_GROUPS;
  const { UNIT_INDEX: UI } = await import('../js/units-index.js');
  const QA_LIST = (await import('../js/speaking-data.js')).QA;
  const allJs = readdirSync('js').filter(f => f.endsWith('.js')).map(f => readFileSync('js/' + f, 'utf8')).join('\n');
  const ACTIONS = new Set([...allJs.matchAll(/^\s+'?([a-z][a-z0-9-]*)'?: (?:\([^)]*\)|[a-z]+) =>/gm)].map(m => m[1]));
  const HASH = /^#(unit\/[\w-]+|particles?(\/\w+)?|verbs|counters|kanji(\/(n4|hira|kata))?|study|speak(\/\w+)?|jlpt(\/(kana|grammar\/n[45]|vocab\/(n5|n4|life)|reading\/n[45]|listening\/n[45]|mock\/n[45]))?|path\/\w+)$/;
  const JP = /[ぁ-ゖァ-ヺ一-龯々]/, NOJP = /^[^ぁ-ゖァ-ヺ一-龯々]*$/;
  const KANA = /^[ぁ-ゖァ-ヺー、。！？「」・\[\] 　]+$/;
  for (const [pid, P] of Object.entries(PATHMOD.PATHS)) {
    const seen = { particles: new Map(), grammar: new Map(), kanji: new Map(), vocab: new Map(), units: new Map(), qa: new Map() };
    if (new Set(P.levels.map(l => l.id)).size !== P.levels.length) fail(`path ${pid}: duplicate level ids`);
    if (!LATIN.test(P.intro.hg)) fail(`path ${pid}: intro Hinglish`);
    for (const l of P.levels) {
      const at = `path ${pid}/${l.id}`;
      for (const k of ['title', 'part', 'time', 'goal', 'tip']) if (!l[k]) fail(`${at}: missing ${k}`);
      for (const k of ['goalHg', 'tipHg']) if (!LATIN.test(l[k] || '')) fail(`${at}: ${k} must be Roman-letter Hinglish`);
      if (l.steps.length < 3 || l.daily.length < 3) fail(`${at}: needs 3+ steps and 3+ daily items`);
      for (const [title, how, t, extra] of l.steps) {
        if (!title || !how || extra !== undefined) fail(`${at}: step needs [title, how, target]`);
        if (t && !(t.startsWith('#') ? HASH.test(t) : ACTIONS.has(t.split(':')[0]))) fail(`${at}: step target ${t} doesn't exist`);
        if (t?.startsWith('#unit/') && !UI.some(u => u.id === t.slice(6))) fail(`${at}: no unit ${t}`);
      }
      for (const [kind, ids] of Object.entries(l.study || {})) {
        if (kind === 'qa') continue; // checked below
        const exists = { particles: id => PARTICLES.some(x => x.id === id), grammar: id => J.GRAMMAR.some(g => g.id === id),
          kanji: id => KG.some(g => g.id === id), vocab: id => V.VOCAB.some(t => t.id === id), units: id => UI.some(u => u.id === id) }[kind];
        if (!exists) { fail(`${at}: unknown study kind ${kind}`); continue; }
        for (const id of ids) {
          if (!exists(id)) fail(`${at}: ${kind} ${id} doesn't exist`);
          if (seen[kind].has(id)) fail(`${at}: ${kind} ${id} is already in ${seen[kind].get(id)}`);
          seen[kind].set(id, l.id);
        }
      }
      for (const k of PATHMOD.parseKit(l.kit)) {
        if (!JP.test(k.jp) || !KANA.test(k.kana.replace(/[〜～…]/g, '')) || !k.ro || !k.en || !LATIN.test(k.hg || '')) fail(`${at}: key phrase "${k.jp}" needs jp|kana|romaji|English|Hinglish`);
      }
      for (const m of l.missions || []) if (!m.trim()) fail(`${at}: empty mission`);
      for (const d of l.drill || []) if (d.length !== 3 || !LATIN.test(d[1]) || !JP.test(d[2])) fail(`${at}: drill topic needs [English, Hinglish, Japanese hints]`);
      for (const n of l.study?.qa || []) if (!QA_LIST[n]) fail(`${at}: no QA ${n}`); else if (seen.qa.has(n)) fail(`${at}: QA ${n} already in ${seen.qa.get(n)}`); else seen.qa.set(n, l.id);
      if ('test' in l) fail(`${at}: level tests were removed in v6.0; levels are marked complete by hand`);
      if (l.mock && !['n5', 'n4'].includes(l.mock)) fail(`${at}: bad mock`);
    }
    if (pid === 'jlpt') {
      const need = { particles: PARTICLES.map(x => x.id), grammar: J.GRAMMAR.map(g => g.id), kanji: KG.map(g => g.id),
        vocab: V.VOCAB.filter(t => t.level !== 'life').map(t => t.id) };
      for (const [kind, ids] of Object.entries(need)) {
        const missing = ids.filter(id => !seen[kind].has(id));
        if (missing.length) fail(`path jlpt: ${missing.length} ${kind} not in any level: ${missing.slice(0, 8).join(', ')}`);
      }
      for (const lv of ['n5', 'n4']) if (!P.levels.some(l => l.mock === lv)) fail(`path jlpt: no level points to the ${lv} mock`);
    }
    if (pid === 'talk') {
      const missingU = UI.map(u => u.id).filter(id => !seen.units.has(id));
      if (missingU.length) fail(`path talk: units not in any level: ${missingU.join(', ')}`);
      const missingQ = QA_LIST.map((_, n) => n).filter(n => !seen.qa.has(n));
      if (missingQ.length) fail(`path talk: Q&A questions not in any level: ${missingQ.join(', ')}`);
    }
  }
}

// v6.1 (the user's request, 2026-10-25): no emoji anywhere in the interface; buttons, notes and headings use the
// Lucide icons in js/icons.js. Emoji are allowed only in content: word, kanji, grammar and counter pictures, the
// pronunciation pairs, the exam data and the lesson pages.
test('no emoji in the interface', () => {
  const CONTENT = /^(vocab-|kanji-|grammar-n|counters-data|exam-(data|more|listen)|jlpt-data|speaking-data|lessons-(u\d+|wb-|grammar|kana|pictures|musts)|icons\.js)/;
  const EMOJI = /\p{Extended_Pictographic}/u;
  const files = [...readdirSync('js').filter(f => f.endsWith('.js') && !CONTENT.test(f)).map(f => 'js/' + f), 'index.html', 'login.html', 'css/app.css'];
  for (const f of files) read(f).split('\n').forEach((l, i) => {
    if (!/^\s*(\/\/|\/\*|\*)/.test(l) && EMOJI.test(l.replace(/[©®™]/g, ''))) fail(`${f}:${i + 1} has an emoji: ${l.trim().slice(0, 80)}`);
  });
  // Content files may keep their pictures, but not the old decorative fields.
  for (const f of readdirSync('js').filter(f => f.endsWith('.js'))) assert.ok(!/\bicon: '/.test(read('js/' + f)), `js/${f} still has an emoji icon field`);
  assert.ok(SP.QA.every(q => !q.pic), 'Speak questions have no decorative picture');
  assert.ok(J.EXAM_TIPS.every(t => t.length === 2 && !EMOJI.test(t[0])), 'exam tips have no emoji marker');
});

// v6.3 brought back one check on purpose: the optional, unsaved "Test yourself" at the end of a Lessons page
// (data-act ls-test, tested above). Everything listed here stays gone.
test('no tests are left but the full mocks and the lesson check: no quiz screens or level tests in the app', () => {
  const gone = /data-act="(quiz|gquiz|order|kana-quiz|vocab-quiz|pquiz|vquiz|kquiz|cquiz|sound-test|path-test|path-speak)"/;
  for (const f of readdirSync('js').filter(f => f.endsWith('.js'))) assert.ok(!gone.test(read('js/' + f)), `js/${f} still offers a quiz or test`);
  const exam = read('js/exam.js');
  assert.match(exam, /if \(s\.passed && full\) ctx\.mockPassed\(lv\)/, 'exam.js reports a passed full mock (for the board)');
  assert.match(exam, /full = st\.mode !== 'quick'/, 'quick mocks never count');
});

await atest('a level is marked complete by hand, in any order, and can be undone', async () => {
  const done = { jlpt: new Set([0]) }, calls = [];
  let html = '';
  globalThis.location = { hash: '#path/jlpt/j3' };
  globalThis.document = { getElementById: () => ({ disabled: false, set outerHTML(v) { html = v; } }) };
  const mod = PATHMOD.initPath({ S: () => ({ settings: {} }), esc: x => x, render: h => { html = h; }, back: () => '',
    go() {}, clearSess() {}, run() {}, done: p => done[p] || new Set(),
    markLevel: async (p, i, on) => { calls.push([p, i, on]); if (on) done[p].add(i); else done[p].delete(i); return true; },
    resetPath: async () => true });
  mod.route('path/jlpt/j3');
  assert.match(html, /Mark level complete/, 'an unticked level, even one ahead of the current, offers the button');
  assert.ok(!/level test|speaking test/i.test(html), 'no level test on the page');
  await mod.actions['path-complete']('jlpt.j3.1');
  assert.deepEqual(calls, [['jlpt', 2, true]]);
  assert.match(html, /Complete · tap to undo/);
  await mod.actions['path-complete']('jlpt.j3.0');
  assert.deepEqual(calls.at(-1), ['jlpt', 2, false]);
  mod.actions['path-complete']('evil.j3.1'); mod.actions['path-complete']('jlpt.nope.1');
  assert.equal(calls.length, 2, 'unknown paths and levels are ignored');
  mod.route('path/jlpt/j8');
  assert.match(html, /data-act="ex-mock" data-arg="n5"/, 'the N5 exam level links to the full mock');
  delete globalThis.location; delete globalThis.document;
});

const SEARCH = await import('../js/search.js');
test('search finds things by Japanese, kana, romaji (with or without long-vowel marks), English and Hinglish', () => {
  const has = (q, kind, pred) => assert.ok(SEARCH.search(q, 50)[kind].some(pred), `“${q}” should find a ${kind}`);
  has('arigatou', 'phrase', e => e.title === 'ありがとうございます。');
  has('ありがとう', 'phrase', e => e.title === 'ありがとうございます。');
  has('アリガトウ', 'phrase', e => e.title === 'ありがとうございます。');
  has('eki', 'word', e => e.title === '駅');
  has('station', 'word', e => e.title === '駅');
  has('paani', 'word', e => e.title === '水');
  has('日', 'kanji', e => e.title === '日');
  has('てください', 'grammar', e => e.go === 'jlpt/g/tekudasai');
  has('wa', 'particle', e => e.title === 'は');
  has('本', 'counter', e => e.title === '本');
  has('greetings', 'unit', e => e.go === 'unit/greet');
  const top = SEARCH.search('water').word[0];
  assert.equal(top.title, '水', 'exact English match ranks first');
  assert.equal(SEARCH.search('zzqxv').total, 0);
  assert.equal(SEARCH.search('   ').total, undefined, 'empty query searches nothing');
});

// 7. Login wall (middleware.js, api/). Runs the real code against an in-memory database, so no Upstash is needed.
{
  const session = await import('../api/_session.js');
  const { memoryStore, useStore } = await import('../api/_store.js');
  const { handle } = await import('../api/auth.js');
  const account = await import('../api/_account.js');
  const env = { SESSION_SECRET: 's'.repeat(40), INVITE_CODE: 'sakura-2026' };
  const db = memoryStore();
  useStore(db);
  const post = (body, headers = {}) => handle(new Request('https://hanasu.test/api/auth', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'x-forwarded-for': '1.2.3.4', ...headers }, body: JSON.stringify(body),
  }), env);
  const cookieOf = res => (res.headers.get('set-cookie') || '').split(';')[0];
  const me = cookie => handle(new Request('https://hanasu.test/api/auth', { headers: { cookie } }), env);

  await atest('session cookies: valid, tampered, expired, wrong secret', async () => {
    const t = await session.sign('kartik', env);
    assert.equal(await session.verify(t, env), 'kartik');
    const [body, sig] = t.split('.');
    const forged = Buffer.from(JSON.stringify({ u: 'friend', exp: 9e9 })).toString('base64url');
    assert.equal(await session.verify(`${forged}.${sig}`, env), null, 'a changed name must not verify');
    assert.equal(await session.verify(`${body}.${sig.slice(0, -2)}AA`, env), null, 'a changed signature must not verify');
    assert.equal(await session.verify(t, { SESSION_SECRET: 't'.repeat(40) }), null, 'another secret must not verify');
    assert.equal(await session.verify(t, env, Date.now() + (session.DAYS + 1) * 86400e3), null, 'expired');
    assert.equal(await session.verify(t, { SESSION_SECRET: 'short' }), null, 'a too-short secret locks everyone out');
    for (const junk of ['', 'a.b', 'a.b.c', null, undefined]) assert.equal(await session.verify(junk, env), null);
  });

  await atest('names are unique ignoring case, spaces and full-width letters', async () => {
    assert.equal(account.nameKey('  Kartik  '), 'kartik');
    assert.equal(account.nameKey('ＫＡＲＴＩＫ'), 'kartik');
    assert.equal(account.displayName('Ravi   Kumar'), 'Ravi Kumar');
    for (const bad of ['', 'a', ' ', '😀😀', 'x'.repeat(21), '-kartik', 'kar<b>tik']) assert.ok(account.nameProblem(bad), `${JSON.stringify(bad)} should be refused`);
    for (const ok of ['Kartik', 'Ravi Kumar', 'ラビ', 'k.d_09']) assert.equal(account.nameProblem(ok), null, `${ok} should be allowed`);
  });

  await atest('passwords are hashed with scrypt and checked', async () => {
    const h = await account.hashPassword('correct horse');
    assert.match(h, /^scrypt\$16384\$8\$1\$[0-9a-f]{32}\$[0-9a-f]{128}$/);
    assert.notEqual(h, await account.hashPassword('correct horse'), 'salted: same password, different hash');
    assert.ok(await account.checkPassword('correct horse', h));
    assert.ok(!await account.checkPassword('correct horsf', h));
  });

  await atest('sign up needs the invite code and a free name', async () => {
    assert.equal((await post({ action: 'signup', name: 'Kartik', password: 'password1', invite: 'wrong' })).status, 403);
    assert.equal((await post({ action: 'signup', name: 'Kartik', password: 'password1', invite: '' })).status, 403);
    // Closed sign-up (INVITE_CODE set): the login page is told to show the code field.
    assert.equal((await (await me('')).json()).invite, true);
    assert.equal((await post({ action: 'signup', name: 'K', password: 'password1', invite: 'sakura-2026' })).status, 400, 'name too short');
    assert.equal((await post({ action: 'signup', name: 'Kartik', password: 'short', invite: 'sakura-2026' })).status, 400, 'password too short');
    const ok = await post({ action: 'signup', name: ' Kartik ', password: 'password1', invite: ' sakura-2026 ' });
    assert.equal(ok.status, 200);
    assert.deepEqual(await ok.json(), { name: 'Kartik' });
    assert.match(ok.headers.get('set-cookie'), /^hanasu_session=[^;]+; Path=\/; Max-Age=7776000; HttpOnly; Secure; SameSite=Lax$/);
    assert.ok(!JSON.stringify([...db.users.values()]).includes('password1'), 'the password itself is never stored');
    for (const same of ['kartik', 'KARTIK', 'ＫＡＲＴＩＫ', '  Kartik'])
      assert.equal((await post({ action: 'signup', name: same, password: 'password2', invite: 'sakura-2026' })).status, 409, `${same} is the same name`);
    assert.ok(await account.checkPassword('password1', db.users.get('kartik').hash), 'a refused sign-up never overwrites the owner');
  });

  await atest('open sign-up when no INVITE_CODE is set (the default)', async () => {
    const open = { SESSION_SECRET: env.SESSION_SECRET };
    const call = (init = {}) => handle(new Request('https://hanasu.test/api/auth', { headers: { 'x-forwarded-for': '5.5.5.5' }, ...init }), open);
    assert.equal((await (await call()).json()).invite, false, 'the login page hides the code field');
    const ok = await call({ method: 'POST', body: JSON.stringify({ action: 'signup', name: 'Ravi', password: 'password1' }) });
    assert.equal(ok.status, 200, 'anyone with the link can create an account');
    const again = await call({ method: 'POST', body: JSON.stringify({ action: 'signup', name: 'RAVI', password: 'password2' }) });
    assert.equal(again.status, 409, 'names stay unique with open sign-up');
  });

  await atest('log in, who-am-I, log out', async () => {
    assert.equal((await post({ action: 'login', name: 'kartik', password: 'nope-nope' })).status, 401);
    const wrongName = await post({ action: 'login', name: 'nobody', password: 'password1' });
    assert.equal(wrongName.status, 401);
    assert.equal((await wrongName.json()).error, 'Name or password is wrong.', 'same message for a wrong name and a wrong password');
    const ok = await post({ action: 'login', name: 'KARTIK', password: 'password1' });
    assert.equal(ok.status, 200);
    const who = await me(cookieOf(ok));
    assert.equal(who.status, 200);
    assert.deepEqual(await who.json(), { name: 'Kartik' });
    assert.equal((await me('')).status, 401);
    const out = await post({ action: 'logout' });
    assert.match(out.headers.get('set-cookie'), /^hanasu_session=; .*Max-Age=0/);
    db.users.delete('kartik');
    assert.equal((await me(cookieOf(ok))).status, 401, 'a deleted account is logged out');
    assert.equal((await post({ action: 'login', name: 'x', password: 'y' }, { origin: 'https://evil.example' })).status, 403, 'other sites cannot post');
  });

  await atest('repeated guessing is blocked', async () => {
    const fresh = memoryStore();
    useStore(fresh);
    let last;
    for (let i = 0; i < 11; i++) last = await post({ action: 'login', name: 'friend', password: 'guess' + i }, { 'x-forwarded-for': '9.9.9.' + i });
    assert.equal(last.status, 429, 'per-name limit');
    for (let i = 0; i < 21; i++) last = await post({ action: 'login', name: 'n' + i, password: 'guess' }, { 'x-forwarded-for': '8.8.8.8' });
    assert.equal(last.status, 429, 'per-address limit');
    useStore(db);
  });

  await atest('middleware lets in only logged-in users and the login page', async () => {
    const { default: mw, PUBLIC } = await import('../middleware.js');
    const saved = process.env.SESSION_SECRET;
    process.env.SESSION_SECRET = env.SESSION_SECRET;
    try {
      const req = (path, headers = {}) => mw(new Request('https://hanasu.test' + path, { headers }));
      const passes = r => r.headers.get('x-middleware-next') === '1';
      for (const p of ['/login.html', '/js/login.js', '/css/app.css', '/sw.js', '/manifest.webmanifest', '/icon.svg', '/icon-192.png', '/robots.txt', '/api/auth'])
        assert.ok(passes(await req(p)), `${p} must be public`);
      for (const p of ['/', '/index.html', '/js/app.js', '/js/lessons-u1.js', '/js/login.js.map', '/audio/silence.m4a', '/img/lessons/food/aburaage.jpg', '/strokes/065e5.json', '/login.html.bak', '/css/app.css/x'])
        assert.ok(!PUBLIC.test(p), `${p} must need a login`);
      const page = await req('/js/lessons-u1.js?x=1', { accept: 'text/html' });
      assert.equal(page.status, 302);
      assert.equal(page.headers.get('location'), '/login.html?next=%2Fjs%2Flessons-u1.js%3Fx%3D1');
      assert.equal((await req('/', { 'sec-fetch-mode': 'navigate' })).headers.get('location'), '/login.html');
      assert.equal((await req('/js/app.js')).status, 401, 'files get a bare 401, never the login page');
      const cookie = `${session.COOKIE}=${await session.sign('kartik', env)}`;
      assert.ok(passes(await req('/js/lessons-u1.js', { cookie })), 'a logged-in user gets everything');
      assert.equal((await req('/js/app.js', { cookie: `${session.COOKIE}=forged.token` })).status, 401);
      delete process.env.SESSION_SECRET;
      assert.equal((await req('/js/app.js', { cookie })).status, 401, 'no SESSION_SECRET in Vercel = locked, not open');
    } finally { if (saved === undefined) delete process.env.SESSION_SECRET; else process.env.SESSION_SECRET = saved; }
  });

  test('login page: only safe redirects after logging in', () => {
    const src = read('js/login.js');
    const rule = new RegExp(src.match(/return \/(.+)\/\.test\(next\)/)[1]);
    for (const ok of ['/', '/#lessons', '/js/x.js?a=1']) assert.ok(rule.test(ok), ok);
    for (const bad of ['//evil.com', '/\\evil.com', 'https://evil.com', 'javascript:alert(1)', '']) assert.ok(!rule.test(bad), bad);
  });

  test('service worker never caches the login wall', () => {
    const sw = read('sw.js');
    assert.match(sw, /url\.pathname === '\/login\.html' \|\| url\.pathname\.startsWith\('\/api\/'\)\) return;/);
    assert.match(sw, /res\.ok && !res\.redirected/);
    // Devices with a copy from before the wall: logged out, the new worker must take over and wipe every cache.
    assert.match(sw, /if \(on === false\) return self\.skipWaiting\(\);/);
    assert.match(sw, /keys\.filter\(k => out \|\|/);
    assert.match(sw, /c\.navigate\('\/login\.html'\)/);
    const vc = JSON.parse(read('vercel.json'));
    const audioCache = vc.headers.find(h => h.source === '/audio/(.*)').headers.find(h => h.key === 'Cache-Control').value;
    assert.match(audioCache, /^private/, 'clips must not sit in shared caches where a logged-out visitor could get them');
  });
}

// 7b. Interface icons (js/icons.js): every icon the code asks for exists, and the static copies in index.html (tab
// bar, header) are identical to the generated ones, so a re-generation can't leave them behind.
{
  const { ICONS, icon } = await import('../js/icons.js');
  test('interface icons exist and index.html matches js/icons.js', () => {
    const used = new Set();
    for (const f of readdirSync('js').filter(f => f.endsWith('.js'))) for (const [, n] of read('js/' + f).matchAll(/\bicon\('([a-z-]+)'\)/g)) used.add(n);
    for (const p of ['jlpt', 'talk']) used.add('path-' + p); // icon('path-' + p)
    for (const n of used) assert.ok(ICONS[n], `icon "${n}" is used but not in js/icons.js (add it to NAMES in scripts/icons.mjs)`);
    const inline = [...html.matchAll(/<svg class="ic" data-icon="([a-z-]+)" viewBox="0 0 24 24" aria-hidden="true" focusable="false">(.*?)<\/svg>/g)];
    assert.equal(inline.length, 10, 'tab bar (7: the N5·N4 path moved into JLPT in v6.2, Puzzle added in v6.9) + header (3)');
    // The tab bar sizes its columns from the tabs themselves; a fixed count goes stale when a tab is added or removed.
    const tabsRule = read('css/app.css').match(/^\.tabs \{[^}]*\}/m)?.[0] || '';
    assert.ok(/grid-auto-columns: 1fr/.test(tabsRule) && !/grid-template-columns/.test(tabsRule), '.tabs must use grid-auto-columns, not a fixed column count');
    for (const [, n, body] of inline) assert.equal(body, ICONS[n], `index.html icon "${n}" differs from js/icons.js`);
    assert.match(icon('home'), /^<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path /);
    assert.ok(!/[<>"](?:script|on\w+=)/i.test(JSON.stringify(ICONS)), 'icons are plain shapes');
    for (const [k, v] of Object.entries(ICONS)) assert.match(v, /^(<(path|circle|rect|line|polyline|polygon|ellipse)( [a-z0-9-]+="[^"]*")+\/>)+$/, `icon ${k}: only simple shapes`);
  });
}

// 8. Progress board (api/board.js, js/board.js), against the in-memory database.
{
  const session = await import('../api/_session.js');
  const { memoryStore, useStore } = await import('../api/_store.js');
  const board = await import('../api/board.js');
  const { PATH_JLPT } = await import('../js/path-jlpt.js');
  const { PATH_TALK } = await import('../js/path-talk.js');
  const env = { SESSION_SECRET: 's'.repeat(40) };
  const db = memoryStore();
  useStore(db);
  for (const [key, name] of [['kartik', 'Kartik'], ['ravi', 'Ravi']]) await db.createUser(env, key, { name, hash: 'x', created: '' });
  const as = async key => `${session.COOKIE}=${await session.sign(key, env)}`;
  const call = async (key, body) => board.handle(new Request('https://hanasu.test/api/board', body === undefined
    ? { headers: { cookie: key ? await as(key) : '' } }
    : { method: 'POST', headers: { cookie: await as(key), 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), env);

  await atest('path summary is up to date (run node scripts/path-summary.mjs)', async () => {
    assert.equal(read('js/path-summary.js'), await (await import('./path-summary.mjs')).buildSummary());
  });

  test('board level counts match the paths', () => {
    assert.deepEqual(board.MAX, { jlpt: PATH_JLPT.length, talk: PATH_TALK.length }, 'update MAX in api/board.js');
  });

  test('merge: levels are ticked and unticked one at a time, old records carry over, junk is ignored', () => {
    const now = new Date('2026-10-25T09:00:00Z');
    // A new account starts from what the device had: a pre-v6.0 level number (3 = levels 1–3) or a list.
    const first = board.merge(null, { path: { jlpt: 3, talk: [1, 1, 0] } }, now);
    assert.deepEqual(first.next.done, { jlpt: [0, 1, 2], talk: [0, 1] });
    assert.deepEqual(first.events.map(e => e.kind), ['joined']);
    // Last seen was removed from the board: an old record's `active` is dropped, not kept or refreshed.
    assert.ok(!('active' in board.merge({ ...first.next, active: '2026-10-01T00:00:00Z' }, {}, now).next), 'no last-seen time is stored');
    // A record saved before v6.0 ({jlpt: 2}) becomes a list, and the old fields are dropped.
    const old = board.merge({ jlpt: 2, talk: 0, mocks: {}, lessons: [] }, {}, now).next;
    assert.deepEqual(old.done, { jlpt: [0, 1], talk: [] }); assert.ok(!('jlpt' in old) && !('talk' in old));
    // After the first sync the device's list is never merged in: an old offline copy can't undo or redo anything.
    assert.deepEqual(board.merge(first.next, { path: { jlpt: [], talk: [5, 6, 7] } }, now).next.done, first.next.done);
    const tick = board.merge(first.next, { level: { path: 'jlpt', i: 9, done: true } }, now);
    assert.deepEqual(tick.next.done.jlpt, [0, 1, 2, 9], 'any level, in any order');
    assert.deepEqual(tick.events.map(e => [e.kind, e.path, e.i]), [['done', 'jlpt', 9]]);
    assert.deepEqual(board.merge(tick.next, { level: { path: 'jlpt', i: 9, done: true } }, now).events, [], 'a level counts once');
    const untick = board.merge(tick.next, { level: { path: 'jlpt', i: 1, done: false } }, now);
    assert.deepEqual(untick.next.done.jlpt, [0, 2, 9]); assert.deepEqual(untick.events, [], 'un-ticking is quiet');
    const reset = board.merge(tick.next, { reset: 'jlpt' }, now);
    assert.deepEqual(reset.next.done.jlpt, []); assert.deepEqual(reset.events.map(e => e.kind), ['reset']);
    for (const junk of [13, -1, 2.5, '7', null, { x: 1 }]) assert.deepEqual(board.merge(first.next, { level: { path: 'jlpt', i: junk, done: true } }, now).next.done.jlpt, [0, 1, 2], `ignores level ${JSON.stringify(junk)}`);
    assert.deepEqual(board.merge(first.next, { level: { path: 'jlpt', i: 12, done: true } }, now).next.done.jlpt, [0, 1, 2, 12], 'the last level is allowed');
    assert.deepEqual(board.merge(first.next, { level: { path: 'evil', i: 1, done: true } }, now).events, [], 'unknown path ignored');
    assert.deepEqual(board.merge(first.next, { level: { path: 'jlpt', i: 5, done: 'yes' } }, now).next.done.jlpt, [0, 1, 2], 'done must be true or false');
    assert.deepEqual(board.merge(null, { path: { jlpt: [99, -1, 'x', 2] } }, now).next.done.jlpt, [2], 'a junk starting list is cleaned');
    const mock = board.merge(first.next, { mock: 'n5' }, now);
    assert.equal(mock.next.mocks.n5, now.toISOString());
    assert.deepEqual(board.merge(mock.next, { mock: 'n5' }, now).events, [], 'a mock counts once');
    assert.deepEqual(board.merge(null, { mock: 'n3', reset: 'evil' }, now).events.map(e => e.kind), ['joined'], 'unknown mock/path ignored');
    const read = board.merge(first.next, { lessons: { page: 'u3', done: true } }, now);
    assert.deepEqual(read.next.lessons, ['u3']);
    assert.deepEqual(read.events, [{ kind: 'lessons', page: 'u3', at: now.toISOString() }]);
    assert.deepEqual(board.merge(read.next, { lessons: { page: 'u3', done: true } }, now).events, [], 'a page counts once');
    const undo = board.merge(read.next, { lessons: { page: 'u3', done: false } }, now);
    assert.deepEqual([undo.next.lessons, undo.events], [[], []], 'un-ticking removes the page quietly');
    for (const bad of ['U3', '../x', '', 'x'.repeat(25), 7, null]) assert.deepEqual(board.merge(null, { lessons: { page: bad, done: true } }, now).next.lessons, [], `ignores page ${JSON.stringify(bad)}`);
    assert.equal(board.merge(first.next, { lessons: { page: 'u4', done: 'yes' } }, now).next.lessons.length, 0, 'done must be true or false');
    // Saved or sent under the pre-v6.2 name: read as lessons, saved back under the new name only.
    const legacy = board.merge({ done: { jlpt: [], talk: [] }, mocks: {}, book: ['u1'] }, { book: { page: 'u2', done: true } }, now);
    assert.deepEqual([legacy.next.lessons, 'book' in legacy.next], [['u1', 'u2'], false], 'old records and old copies of the app carry over');
  });

  await atest('board API: logged-in only, sync, board view, feed', async () => {
    assert.equal((await call(null)).status, 401, 'no cookie, no board');
    const r1 = await call('kartik', { path: { jlpt: 3, talk: 1 } });
    assert.deepEqual(await r1.json(), { done: { jlpt: [0, 1, 2], talk: [0] }, lessons: [], book: [] });
    await call('ravi', { path: { jlpt: [], talk: [] } });
    await call('ravi', { level: { path: 'jlpt', i: 4, done: true }, mock: 'n5' });
    const r2 = await call('kartik', { path: { jlpt: [], talk: [] } });
    assert.deepEqual(await r2.json(), { done: { jlpt: [0, 1, 2], talk: [0] }, lessons: [], book: [] }, 'a second device takes the account’s levels');
    const view = await (await call('ravi')).json();
    assert.deepEqual(view.max, board.MAX);
    const k = view.people.find(p => p.name === 'Kartik'), r = view.people.find(p => p.name === 'Ravi');
    assert.deepEqual(k.done.jlpt, [0, 1, 2]); assert.equal(k.jlpt, 3, 'counts for older copies of the app');
    assert.equal(k.me, false); assert.equal(r.me, true); assert.ok(r.mocks.n5);
    assert.ok(!JSON.stringify(view).includes('"hash"') && !JSON.stringify(view).includes('"who"'), 'no hashes or name keys leave the server');
    assert.ok(view.people.every(p => !('active' in p)) && view.feed.every(e => !('at' in e)), 'no last-seen time (or event time) leaves the server');
    // Newest first; within one sync the order is level, then mock, so the mock lands on top.
    assert.deepEqual(view.feed.map(e => `${e.name}:${e.kind}`), ['Ravi:mock', 'Ravi:done', 'Ravi:joined', 'Kartik:joined']);
    await call('ravi', { level: { path: 'jlpt', i: 4, done: false } });
    const unticked = await (await call('kartik')).json();
    assert.ok(!unticked.feed.some(e => e.kind === 'done'), 'an un-ticked level leaves the feed');
    await call('ravi', { lessons: { page: 'u1', done: true } });
    await call('ravi', { lessons: { page: 'u2', done: true } });
    await call('ravi', { lessons: { page: 'u2', done: false } });
    const pages = await (await call('kartik')).json();
    assert.deepEqual(pages.people.find(p => p.name === 'Ravi').lessons, ['u1']);
    assert.deepEqual(pages.feed.filter(e => e.kind === 'lessons').map(e => e.page), ['u1'], 'an un-ticked page leaves the feed');
    // A feed event logged before v6.2 shows under the new name.
    await db.saveProgress({}, 'ravi', await db.getProgress({}, 'ravi'), [{ who: 'ravi', kind: 'book', page: 'u1', at: new Date().toISOString() }]);
    assert.equal((await (await call('kartik')).json()).feed[0].kind, 'lessons', 'old feed events are renamed');
    db.users.delete('ravi');
    const after = await (await call('kartik')).json();
    assert.deepEqual(after.people.map(p => p.name), ['Kartik'], 'a deleted account leaves the board');
    assert.ok(after.feed.every(e => e.name === 'Kartik'), "and its events leave the feed");
  });

  test('board screen escapes names and is reachable', () => {
    const src = read('js/board.js');
    assert.match(src, /\$\{esc\(p\.name\)\}/);
    assert.match(src, /esc\(e\.name\)/);
    assert.match(html, /href="#board"/);
  });
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log(`✓ All checks passed (${UNITS.length} units, ${CARDS.length} phrases, ${PARTICLES.length} particles, ${VERBS.length} verbs, ${KANJI_LIST.length} kanji, ${J.GRAMMAR.length} grammar points, ${V.WORDS.length} words)`);
