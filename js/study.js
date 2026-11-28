// Particles, Verbs, Counters and Kanji sections (Kanji includes stroke order for kanji and kana since v6.5). Shared helpers come from app.js via ctx.
// No quizzes since v6.0 (the user's choice, 2026-10-25): explanations, examples to hear and kanji flashcards only.
import { PARTICLES, PARTICLES_INTRO } from './particles-data.js';
import { furigana, markBrackets } from './furigana.js';
import { prefetchClip } from './clips.js';
import { VERBS, GROUPS, TIPS } from './verbs-data.js';
import { KANJI, ALL_KANJI_GROUPS, KANJI_INTRO } from './kanji-data.js';
import { conjugate, toRomaji, FORMS } from './conjugate.js';
import { sayable } from './core.js';
import { COUNTERS, COUNTER_GROUPS, COUNTER_INTRO, NUMBERS, NUMBER_KANJI } from './counters-data.js';
import { icon } from './icons.js';
import { createStrokeBoard, fillMinis, KANA, scriptOf, kanaRomaji } from './strokes.js';
import { KANA_ROWS, toKata } from './kana-data.js';
import { ORIGIN, KINDS, PARTS, ROLES, radicalInfo } from './kanji-origin.js';
import { RADICAL_OF } from './kanji-radicals.js';
import { STORY, LOOKALIKES, soundFamilies } from './kanji-memory.js';

const plain = s => s.replace(/[[\]]/g, '');

export function initStudy(ctx) {
  const { esc, render, speak, shuffle, bar, back } = ctx;
  const S = () => ctx.S();
  const hg = (text, cls = 'hi') => S().settings.hindi && text ? `<div class="${cls}" lang="hi-Latn">${esc(text)}</div>` : '';
  const ro = text => S().settings.romaji ? `<div class="ro">${esc(text)}</div>` : '';
  const kanaLine = (kana, jp) => S().settings.kana && kana !== jp ? `<div class="kana" lang="ja">${esc(kana)}</div>` : '';
  let st = null; // current flashcard state for this module
  const board = createStrokeBoard(); // stroke order on kanji pages and kana stroke pages

  // Japanese with the taught particle highlighted; blank = show a gap instead.
  const mark = (s, blank) => esc(s).replace(/\[(.+?)\]/g, (_, p) => blank ? '<span class="gap">？</span>' : `<mark>${p}</mark>`);

  // wid: the id of this example's 👔 business / other ways fold, if it has one.
  function example(e, i, wid) {
    const furi = S().settings.kana ? furigana(e[0], e[1], esc, markBrackets(esc)) : null;
    return `<li class="ex" data-act="say-text" data-arg="${esc(plain(e[0]))}">
      <div class="jp" lang="ja">${furi || mark(e[0])}</div>
      ${S().settings.kana && !furi ? `<div class="kana" lang="ja">${mark(e[1])}</div>` : ''}
      ${ro(plain(e[2]))}
      <div class="en">${esc(e[3])}</div>${hg(e[4])}
      ${wid ? ctx.waysSlot(wid) : ''}
    </li>`;
  }

  // ================= Study hub: grammar, kanji and stroke order =================
  function studyHub() {
    ctx.clearSess(); st = null;
    render(`
      <h1 class="page">Study <span lang="ja">勉強</span></h1>
      <p class="muted">Not sure where to start? The <a class="inline-link" href="#path/jlpt">${icon('path-jlpt')} N5·N4 path</a> tells you what to study, in order.</p>
      <h2 class="sec">Grammar <span lang="ja">文法</span></h2>
      <div class="intro">${esc(PARTICLES_INTRO.en)}${hg(PARTICLES_INTRO.hg, 'hi intro-hg')}</div>
      <div class="speak-grid">
        <button class="scard" data-act="particles"><span lang="ja" class="pch">は</span><b>Particles</b><small>${PARTICLES.length} little words that glue sentences together: は, を, に, で…</small></button>
        <button class="scard" data-act="verbs">${icon('verbs')}<b>Verbs</b><small>${VERBS.length} verbs with every form: ます, て, ない, た…</small></button>
        <button class="scard" data-act="counters"><span lang="ja" class="pch">本</span><b>Counters</b><small>${COUNTERS.length} ways to count: 本, 枚, 人, 個… with the tricky sound changes</small></button>
        <button class="scard" data-act="jlpt-grammar" data-arg="n5">${icon('grammar')}<b>Grammar points</b><small>Every N5 and N4 pattern with examples (in the JLPT tab)</small></button>
      </div>
      <h2 class="sec">Kanji <span lang="ja">漢字</span></h2>
      <div class="speak-grid">
        <button class="scard" data-act="kanji"><span lang="ja" class="pch">漢</span><b>Kanji and stroke order</b><small>${KANJI.length} N5 and N4 kanji with readings, examples, flashcards and stroke order, plus hiragana and katakana strokes</small></button>
      </div>`);
  }

  // ================= Particles =================
  function particles() {
    ctx.clearSess(); st = null;
    render(`
      <div class="head">${back('study')}<h1>Particles <span lang="ja" class="accent">助詞</span></h1></div>
      <div class="pgrid">
        ${PARTICLES.map(p => `<button class="pcard" data-act="particle" data-arg="${p.id}">
          <span class="pch" lang="ja">${p.p}</span>
          <span class="pt"><b>${esc(p.ro)}</b> · ${esc(p.title)}${S().settings.hindi ? `<small lang="hi-Latn">${esc(p.hg)}</small>` : ''}</span>
        </button>`).join('')}
      </div>`);
  }

  function particle(id) {
    ctx.clearSess(); st = null;
    const p = PARTICLES.find(x => x.id === id);
    render(`
      <div class="head">${back('particles')}<h1><span lang="ja" class="accent">${p.p}</span> ${esc(p.ro)}</h1></div>
      <p class="muted sub">${esc(p.title)}</p>
      <div class="card left">
        <p>${esc(p.explain)}</p>
        ${S().settings.hindi ? `<div class="compare"><b>Hindi mein:</b> ${esc(p.hindi)}</div>` : ''}
        ${p.tip ? `<div class="note">${icon('tip')} ${esc(p.tip)}</div>` : ''}
      </div>
      <h2 class="sec">Examples <small class="muted">tap to hear</small></h2>
      <ul class="phrases">${p.examples.map((e, i) => example(e, i, `pt:${p.id}:${i}`)).join('')}</ul>`);
  }

  // ================= Verbs =================
  const vRomaji = (kana, form) => toRomaji(kana, { keepFinalU: form === 'dict' });

  function verbs() {
    ctx.clearSess(); st = null;
    render(`
      <div class="head">${back('study')}<h1>Verbs <span lang="ja" class="accent">動詞</span></h1></div>
      <div class="groups">${GROUPS.map(g => `<div class="card left group g${g.id}">
        <b>${esc(g.name)}</b> <span class="muted" lang="ja">${g.jp}</span>
        <p>${esc(g.how)}</p>${hg(g.hg)}</div>`).join('')}</div>
      <ul class="tips">${TIPS.map(t => `<li>${icon('tip')} ${esc(t)}</li>`).join('')}</ul>
      ${GROUPS.map(g => `
        <h2 class="sec">${esc(g.name)}</h2>
        <div class="vlist">${VERBS.map((v, i) => v.group === g.id ? `<button class="vrow" data-act="verb" data-arg="${i}">
          <span lang="ja" class="vjp">${v.jp}</span>
          <span class="vmeta">${S().settings.romaji ? `<i>${vRomaji(v.kana, 'dict')}</i> · ` : ''}${esc(v.en)}${S().settings.hindi ? ` · <span lang="hi-Latn" class="muted">${esc(v.hg)}</span>` : ''}</span>
          <span class="pill g${v.group}">${v.group}</span>
        </button>` : '').join('')}</div>`).join('')}`);
  }

  function verb(i) {
    ctx.clearSess(); st = null;
    const v = VERBS[+i];
    const c = conjugate(v);
    const g = GROUPS.find(x => x.id === v.group);
    render(`
      <div class="head">${back('verbs')}<h1><span lang="ja">${v.jp}</span></h1><span class="pill g${v.group}">Group ${v.group}</span></div>
      <p class="muted sub"><span lang="ja">${v.kana}</span> · ${vRomaji(v.kana, 'dict')} · ${esc(v.en)}${S().settings.hindi ? ` · <span lang="hi-Latn">${esc(v.hg)}</span>` : ''}</p>
      <div class="card left">
        <div><b>How to use:</b> <span lang="ja">${esc(v.use)}</span></div>
        <ul class="phrases">${example(v.ex, 0)}</ul>
        <div class="note">${icon('tip')} ${esc(g.how)}</div>
      </div>
      <h2 class="sec">All forms <small class="muted">tap to hear</small></h2>
      <div class="conj">${FORMS.map(f => `<button class="crow" data-act="say-text" data-arg="${esc(c[f.id][0])}">
        <span class="cl"><b>${esc(f.label)}</b><small>${esc(f.en)}${S().settings.hindi ? ` · <span lang="hi-Latn">${esc(f.hg)}</span>` : ''}</small></span>
        <span class="cv"><span lang="ja" class="cj">${c[f.id][0]}</span>${S().settings.kana && c[f.id][1] !== c[f.id][0] ? `<small lang="ja">${c[f.id][1]}</small>` : ''}${S().settings.romaji ? `<small class="ro">${vRomaji(c[f.id][1], f.id)}</small>` : ''}</span>
      </button>`).join('')}</div>`);
  }

  // ================= Kanji and stroke order =================
  // One screen since v6.5 (the separate Strokes screen was merged in, user's request 2026-11-28): N5 / N4 list the
  // kanji, ひらがな / カタカナ list the basic kana, and every character's page carries its stroke-order board.
  const LEVELS = ['n5', 'n4', 'hira', 'kata'];
  const LABEL = { hira: 'ひらがな', kata: 'カタカナ' };
  let kLevel = 'n5'; // chosen level, for this visit only
  const klevel = () => kLevel;
  // Flashcards only exist for kanji; on a kana level the button isn't offered, but keep this safe anyway.
  const levelKanji = () => KANJI.filter(k => k.level === (KANA[kLevel] ? 'n5' : kLevel));

  function kanji() {
    ctx.clearSess(); st = null;
    const lv = klevel();
    const seg = `<div class="seg">${LEVELS.map(l => `<button class="${l === lv ? 'on' : ''}" data-act="kanji-level" data-arg="${l}"${LABEL[l] ? ' lang="ja"' : ''}>${LABEL[l] || `${l.toUpperCase()} · ${KANJI.filter(k => k.level === l).length}`}</button>`).join('')}</div>`;
    const kana = () => `<p class="muted small">${lv === 'hira' ? 'Hiragana' : 'Katakana'}: the 46 basic shapes. Voiced sounds (が, ぱ…) are the same shapes with the two dots or the small circle added last, top right. Tap one to watch it drawn.</p>
      <div class="kchart">${KANA_ROWS.map(r => r.split('').map(ch => {
        if (ch === '・') return '<span class="kcell empty"></span>';
        const c = lv === 'kata' ? toKata(ch) : ch;
        return `<button class="kcell" data-act="kana-strokes" data-arg="${c}"><b lang="ja">${c}</b><small>${kanaRomaji(ch)}</small></button>`;
      }).join('')).join('')}</div>`;
    const kanjiList = () => `<p class="muted small">Tap a kanji for its readings, examples and stroke order.</p>
      <div class="row">
        <button class="btn primary" data-act="klearn" data-arg="">${icon('learn')} Flashcards</button>
      </div>
      ${ALL_KANJI_GROUPS.filter(g => g.level === lv).map(g => `
        <h2 class="sec">${esc(g.title)}${S().settings.hindi ? ` <small class="muted" lang="hi-Latn">${esc(g.hg)}</small>` : ''}</h2>
        <div class="kgrid">${g.kanji.map(k => `<button class="ktile" data-act="kanji-one" data-arg="${k[0]}">
          <span lang="ja">${k[0]}</span><small>${esc(k[3].split(' /')[0])}</small></button>`).join('')}</div>
        <button class="btn small ghost" data-act="klearn" data-arg="${g.id}">${icon('learn')} Learn this group</button>`).join('')}`;
    render(`
      <div class="head">${back('study')}<h1>Kanji <span lang="ja">漢字</span></h1></div>
      <details class="fold"><summary>${icon('tip')} How kanji work</summary><div class="fold-body">${esc(KANJI_INTRO.en)}${hg(KANJI_INTRO.hg, 'hi intro-hg')}
        <p>Kanji and kana are written in a fixed order: top to bottom, left to right, horizontal before vertical.</p></div></details>
      ${seg}
      ${KANA[lv] ? kana() : kanjiList()}`);
  }

  // A kana's stroke page: the board, the sound, and the neighbours in the 46.
  function kanaOne(ch) {
    ctx.clearSess(); st = null;
    const script = scriptOf(ch);
    kLevel = script; // back goes to the same chart
    const list = KANA[script], i = list.indexOf(ch);
    render(`
      <div class="head">${back('kanji')}<h1>Stroke order</h1><span class="pill" lang="ja">${LABEL[script]}</span></div>
      <div class="card stroke-card">
        <div class="kmean">${esc(kanaRomaji(ch))}</div>
        <div class="muted small" lang="ja">${script === 'hira' ? 'ひらがな · hiragana' : 'カタカナ · katakana'}</div>
        ${board.html(ch, `<button class="btn small ghost" data-act="say-text" data-arg="${esc(ch)}">${icon('play')} Hear it</button>`)}
      </div>
      <div class="row">
        <button class="btn" data-act="kana-strokes" data-arg="${list[i - 1] || ''}" ${i ? '' : 'disabled'}>‹ ${list[i - 1] || ''}</button>
        <button class="btn" data-act="kana-strokes" data-arg="${list[i + 1] || ''}" ${list[i + 1] ? '' : 'disabled'}>${list[i + 1] || ''} ›</button>
      </div>`);
    board.show(ch);
  }

  function kanjiDetail(k, cls = '') {
    return `<div class="kdetail ${cls}">
      <div class="kbig" lang="ja">${k.ch}</div>
      <div class="kmean">${esc(k.en)}${hg(k.hg)}</div>
      ${k.pic ? `<div class="khint"><span>${k.pic}</span>${esc(k.hint)}</div>` : ''}
      <div class="kread">
        ${k.on ? `<div><span class="pill">On</span> <span lang="ja">${k.on}</span>${S().settings.romaji ? ` <small class="ro">${toRomaji(k.on.replace(/[()]/g, '').replace(/・/g, ' · '))}</small>` : ''}</div>` : ''}
        ${k.kun ? `<div><span class="pill">Kun</span> <span lang="ja">${k.kun}</span>${S().settings.romaji ? ` <small class="ro">${toRomaji(k.kun.replace(/[()]/g, '').replace(/・/g, ' · '))}</small>` : ''}</div>` : ''}
      </div>
      <ul class="phrases">${k.ex.map(e => `<li class="ex" data-act="say-text" data-arg="${esc(sayable(e[0], e[1]))}">
        <div class="jp" lang="ja">${esc(e[0])} <span class="kana-inline">${esc(e[1])}</span></div>${ro(e[2])}
        <div class="en">${esc(e[3])}</div>${hg(e[4])}</li>`).join('')}</ul>
    </div>`;
  }

  // "How it's built" (v6.6, user's request 2026-11-28): the radical, the way the kanji was made, and why it looks
  // like this. Kept off the flashcards on purpose: the back of a card should stay quick to read.
  // Stroke numbers as a short label: [1,2,3,5] → "1–3, 5".
  const strokeLabel = s => s.reduce((out, n, i) => (i && n === s[i - 1] + 1 ? out[out.length - 1][1] = n : out.push([n, n]), out), [])
    .map(([a, b]) => a === b ? `${a}` : `${a}–${b}`).join(', ');

  // v6.7 (user, 2026-11-28: "what the radicals in the kanji mean and how combining gives us that kanji"): every part
  // with its meaning and a small copy of the kanji showing where it sits, written as a sum: 氵 water + 毎 (sound) = 海.
  // Picture kanji have no sum to show, so their pieces are listed as "what the strokes draw".
  function partsHtml(k) {
    const parts = PARTS[k.ch];
    if (!parts) return '';
    const picture = parts.every(p => p.role === 'p' || p.role === 'x');
    const chip = p => `<div class="kpart">
        <svg class="kmini" viewBox="0 0 109 109" aria-hidden="true" data-ch="${esc(k.ch)}" data-hl="${p.strokes.join(',')}"></svg>
        <div><b${p.shape ? ' lang="ja"' : ''}>${p.shape ? esc(p.shape) : `${p.strokes.length > 1 ? 'Strokes' : 'Stroke'} ${strokeLabel(p.strokes)}`}</b>
          <span>${esc(p.en)}</span>${ROLES[p.role] ? `<small class="krole">${ROLES[p.role]}</small>` : ''}</div>
      </div>`;
    if (picture) return `<p class="kparts-h">What the strokes draw</p><div class="kparts list">${parts.map(chip).join('')}</div>`;
    return `<p class="kparts-h">The parts and what they mean</p>
      <div class="kparts">${parts.map(chip).join('<span class="kop" aria-label="plus">+</span>')}
        <span class="kop" aria-label="makes">=</span>
        <div class="kpart result"><b lang="ja">${esc(k.ch)}</b><span>${esc(k.en)}</span></div>
      </div>`;
  }

  // Sound families from the parts data, built once: shape → kanji that share it as their sound part.
  const FAMILIES = soundFamilies(KANJI, PARTS);
  const firstOn = c => (KANJI.find(x => x.ch === c)?.on || '').split('・')[0];
  // A look-alike can be a part that has no page of its own (士): it is shown, but not as a link.
  const kanjiLink = (c, here) => c === here ? `<b class="here" lang="ja">${c}</b>`
    : !KANJI.some(x => x.ch === c) ? `<b class="part" lang="ja">${c}</b>`
    : `<button class="klink" data-act="kanji-one" data-arg="${c}" lang="ja">${c}</button>`;

  // "Remember it" (v6.8, user's request 2026-11-28: replace "How it's built" with what makes kanji easy to remember).
  // Order is by usefulness for memory: the story, the parts it uses, kanji that share a sound, look-alikes to avoid.
  // The history from v6.6 (why, kind, radical) is kept, but folded shut at the end.
  function built(ch) {
    const [num, shape] = RADICAL_OF[ch] || [];
    const r = radicalInfo(num, shape), o = ORIGIN[ch], k = KANJI.find(x => x.ch === ch);
    if (!r || !o || !k) return '';
    const [kind, kindJp, kindHow] = KINDS[o.kind];
    const fams = Object.entries(FAMILIES).filter(([, set]) => set.includes(ch));
    const looks = LOOKALIKES.filter(g => g.set.includes(ch));
    return `<h2 class="sec">Remember it <span lang="ja">覚え方</span></h2>
      <div class="card left kbuild">
        <p class="kstory">${esc(STORY[ch] || '')}</p>
        ${partsHtml(k)}
        ${fams.map(([sh, set]) => `<div class="kfam"><p class="kparts-h">Same sound part <span lang="ja">${esc(sh)}</span></p>
          <div class="krow">${set.map(c => `<span class="kmember">${kanjiLink(c, ch)}<small lang="ja">${esc(firstOn(c))}</small></span>`).join('')}</div>
          <small class="muted">Kanji with this part often share its reading. Readings drifted over the centuries, so take it as a strong hint, not a rule.</small></div>`).join('')}
        ${looks.map(g => `<div class="klook"><p class="kparts-h">Don’t mix up</p>
          <div class="krow">${g.set.map(c => kanjiLink(c, ch)).join('')}</div>
          <p>${esc(g.tip)}</p></div>`).join('')}
        <details class="fold"><summary>${icon('about')} Where it comes from <span lang="ja">成り立ち</span></summary><div class="fold-body">
          <p class="kwhy">${esc(o.why)}</p>
          <div class="kkind"><span class="tag">${esc(kind)} <span lang="ja">${kindJp}</span></span> <small class="muted">${esc(kindHow)}</small></div>
          <div class="krad">
            <span class="krad-ch" lang="ja">${esc(r.shape)}</span>
            <div><b>Radical <span lang="ja">部首</span></b>
              <div><span lang="ja">${esc(r.name)}</span>${S().settings.romaji ? ` <small class="ro">${toRomaji(r.name)}</small>` : ''} · ${esc(r.en)}</div>
              <small class="muted">${r.other ? `A squeezed form of <span lang="ja">${esc(r.base)}</span> · ` : ''}dictionaries list ${esc(ch)} under it</small></div>
          </div>
        </div></details>
      </div>`;
  }

  function kanjiOne(ch) {
    ctx.clearSess(); st = null;
    const k = KANJI.find(x => x.ch === ch);
    if (!k) return kanji();
    const list = KANJI.filter(x => x.group === k.group), i = list.indexOf(k);
    render(`
      <div class="head">${back('kanji')}<h1>${esc(ALL_KANJI_GROUPS.find(g => g.id === k.group).title)}</h1><span class="pill">${k.level.toUpperCase()}</span></div>
      <div class="card stroke-card">
        ${board.html(k.ch)}
        ${kanjiDetail(k, 'no-big no-hint')}
      </div>
      ${built(k.ch)}
      <div class="row">
        <button class="btn" data-act="kanji-one" data-arg="${list[i - 1]?.ch || ''}" ${i ? '' : 'disabled'}>‹ ${list[i - 1]?.ch || ''}</button>
        <button class="btn" data-act="kanji-one" data-arg="${list[i + 1]?.ch || ''}" ${list[i + 1] ? '' : 'disabled'}>${list[i + 1]?.ch || ''} ›</button>
      </div>`);
    // The board replaces the big static kanji: it ends fully drawn, and shows the plain character if strokes can't load.
    board.show(k.ch);
    fillMinis(); // after the board's request, so both share one fetch of the stroke file
  }

  function klearn(groupId) {
    const items = (groupId ? KANJI.filter(k => k.group === groupId) : levelKanji()).map(k => ({ ...k, id: k.ch }));
    const queue = shuffle(items).slice(0, 12);
    st = { kind: 'klearn', groupId, queue, i: 0, done: 0 };
    ctx.setSess(st);
    kcard();
  }

  function kcard() {
    const k = st.queue[st.i];
    if (!k) { return finished(`${st.done} kanji practised`, 'kanji', ''); }
    st.revealed = false;
    const ex0 = x => x?.ex?.[0] && sayable(x.ex[0][0], x.ex[0][1]);
    prefetchClip(ex0(k)); prefetchClip(ex0(st.queue[st.i + 1]));
    render(`
      <div class="head">${back('kanji')}<div class="grow">${bar(st.i, st.queue.length)}</div><span class="muted">${st.i + 1}/${st.queue.length}</span></div>
      <div class="card">
        <span class="tag alt">What does it mean?</span>
        <div id="kfront" class="kbig" lang="ja">${k.ch}</div>
        <div id="answer" hidden>${kanjiDetail(k, 'no-big')}</div>
      </div>
      <div class="actions" id="actions"><button class="btn primary big" data-act="kreveal">Show answer</button></div>`);
  }

  function kreveal() {
    if (st.revealed) return;
    st.revealed = true;
    document.getElementById('answer').hidden = false;
    document.getElementById('actions').innerHTML = `<div class="grades two">
      <button class="btn again" data-act="kgrade" data-arg="again">Again later</button>
      <button class="btn good" data-act="kgrade" data-arg="ok">Got it</button></div>`;
    speak(sayable(st.queue[st.i].ex[0][0], st.queue[st.i].ex[0][1]));
  }

  function kgrade(g) {
    const k = st.queue[st.i];
    if (g === 'again') st.queue.push(k); else st.done++; // nothing saved: “again” repeats it this session
    st.i++; kcard();
  }

  // ================= Shared =================
  // The end of a flashcard round (the quizzes that also used this are gone since v6.0).
  function finished(title, backTo, arg, onDone) {
    onDone?.();
    st = null; ctx.clearSess();
    render(`<div class="done">
      <div class="big-emoji">${icon('finish')}</div><h1>${esc(title)}</h1>
      <p class="muted">よくできました！ Bahut badhiya!</p>
      <button class="btn primary big" data-act="${backTo}" data-arg="${esc(arg)}">Back</button>
    </div>`);
  }

  // ================= Counters =================
  // Readings 1–10; a reading that isn't simply "number + counter" is a sound change, and is highlighted.
  const cNum = (c, i) => c.nums?.[i] || NUMBER_KANJI[i] + c.c;
  const irregular = (c, i) => c.n[i] !== NUMBERS[i] + c.kana;

  function counters() {
    ctx.clearSess(); st = null;
    render(`
      <div class="head">${back('study')}<h1>Counters <span lang="ja" class="accent">助数詞</span></h1></div>
      <div class="card left"><p>${esc(COUNTER_INTRO.en)}</p>${hg(COUNTER_INTRO.hg)}
        <div class="note">${icon('tip')} From 11 on: じゅう + the 1–9 reading (十一本 じゅういっぽん, 十三本 じゅうさんぼん). Ask “how many” with 何 + counter (何本 なんぼん).</div></div>
      ${COUNTER_GROUPS.map(g => `<h2 class="sec">${esc(g.title)}${S().settings.hindi ? ` <small class="muted" lang="hi-Latn">${esc(g.hg)}</small>` : ''}</h2>
        <div class="pgrid">${COUNTERS.filter(c => c.group === g.id).map(c => `<button class="pcard" data-act="counter" data-arg="${c.id}">
          <span class="pch" lang="ja">${c.c}</span>
          <span class="pt"><b>${c.pic} ${esc(c.title)}</b><small lang="ja">${c.kana} · ${c.level.toUpperCase()}</small></span>
        </button>`).join('')}</div>`).join('')}`);
  }

  function counter(id) {
    ctx.clearSess(); st = null;
    const c = COUNTERS.find(x => x.id === id);
    const cell = i => `<button class="ccell${irregular(c, i) ? ' irr' : ''}" data-act="say-text" data-arg="${c.n[i]}">
      <b lang="ja">${cNum(c, i)}</b><span lang="ja">${c.n[i]}</span>${S().settings.romaji ? `<small>${toRomaji(c.n[i])}</small>` : ''}</button>`;
    render(`
      <div class="head">${back('counters')}<h1><span lang="ja" class="accent">${c.c}</span> ${esc(c.title)}</h1></div>
      <p class="muted sub"><span lang="ja">${c.kana}</span> · ${toRomaji(c.kana)} · ${c.level.toUpperCase()}</p>
      <div class="card left">
        <p>${esc(c.use)}</p>${hg(c.useHg)}
        <div class="citems">${c.items.map(([pic, en]) => `<span class="pill">${pic} ${esc(en)}</span>`).join(' ')}</div>
        <div class="row ask"><span>How many? </span><button class="btn small" data-act="say-text" data-arg="${c.ask[1]}"><span lang="ja">${c.ask[0]}</span>${c.ask[0] !== c.ask[1] ? ` <small lang="ja">${c.ask[1]}</small>` : ''} ${icon('play')}</button></div>
      </div>
      <h2 class="sec">1 to 10 <small class="muted">tap to hear · <span class="irr-key">highlighted</span> = sound change</small></h2>
      <div class="ctable">${c.n.map((_, i) => cell(i)).join('')}</div>
      <h2 class="sec">Examples <small class="muted">tap to hear</small></h2>
      <ul class="phrases">${c.ex.map((e, i) => example(e, i)).join('')}</ul>`);
  }

  const actions = {
    grammar: () => ctx.go('study'),
    study: () => ctx.go('study'),
    particles: () => ctx.go('particles'),
    particle: id => ctx.go('particle/' + id),
    verbs: () => ctx.go('verbs'),
    verb: i => ctx.go('verb/' + i),
    kanji: () => ctx.go('kanji'),
    'kanji-one': ch => ch && ctx.go('kanji/' + encodeURIComponent(ch)),
    'kanji-level': l => { kLevel = LEVELS.includes(l) ? l : 'n5'; kanji(); },
    'kana-strokes': ch => ch && ctx.go('kanji/' + encodeURIComponent(ch)),
    ...board.actions,
    klearn: g => klearn(g),
    kreveal: () => kreveal(),
    kgrade: g => kgrade(g),
    counters: () => ctx.go('counters'),
    counter: id => ctx.go('counter/' + id),
    'say-text': t => speak(t),
  };

  // Returns true when the hash belongs to this module.
  function route(h) {
    if (h === 'study' || h === 'grammar') return studyHub(), true;
    if (h === 'particles') return particles(), true;
    if (h.startsWith('particle/') && PARTICLES.some(p => p.id === h.slice(9))) return particle(h.slice(9)), true;
    if (h === 'counters') return counters(), true;
    if (h.startsWith('counter/') && COUNTERS.some(c => c.id === h.slice(8))) return counter(h.slice(8)), true;
    if (h === 'verbs') return verbs(), true;
    if (h.startsWith('verb/') && VERBS[+h.slice(5)]) return verb(h.slice(5)), true;
    // #write… were the old Strokes screen's links (path steps, bookmarks): they now open the same place under Kanji.
    const k = h === 'write' ? 'kanji' : h.startsWith('write/') ? 'kanji/' + h.slice(6) : h;
    if (k === 'kanji') return kanji(), true;
    if (['kanji/n4', 'kanji/hira', 'kanji/kata'].includes(k)) { kLevel = k.slice(6); return kanji(), true; }
    if (k.startsWith('kanji/')) {
      let ch;
      try { ch = decodeURIComponent(k.slice(6)); } catch (_) { return kanji(), true; }
      return (scriptOf(ch) ? kanaOne(ch) : kanjiOne(ch)), true;
    }
    return false;
  }

  // Re-draw after a settings change.
  function rerender() {
    if (!st) return false;
    kcard();
    return true;
  }

  return { actions, route, rerender, clear() { st = null; board.clear(); }, keydown(e) {
    if (st?.kind !== 'klearn') return false;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!st.revealed) kreveal(); return true; }
    if (st.revealed && '12'.includes(e.key)) { kgrade(e.key === '1' ? 'again' : 'ok'); return true; }
    return false;
  } };
}
