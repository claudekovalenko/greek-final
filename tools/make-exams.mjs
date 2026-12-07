// Builds sample finals 3–10 (exams/final-N.js) from bank.js, in the same layout and points as
// sample finals 1–2. Weighting: ch. 7–10 (quizzes 7–10) up front, ~10% ch. 12, the rest ch. 2–6.
// Seeded, so the same exams come out every run. Run after tools/build.mjs:  node tools/make-exams.mjs
import fs from 'node:fs';
import vm from 'node:vm';

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync('bank.js', 'utf8'), ctx);
const B = ctx.window.BANK;

// ── helpers ──
const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
let R = rng(1);
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const is12 = (x) => x.ch === 12 || x.from === 'Q6' || x.from === 'ch. 12';
const used = new Set(); // across finals 3–6, so they don't repeat each other
const keyOf = (k, x) => k + '|' + (x.g || x.p || '') + '|' + (x.a || '').slice(0, 30);
function take(k, pool, n, { reuse = false } = {}) {
  const fresh = shuffle(pool.filter((x) => !used.has(keyOf(k, x))));
  const out = fresh.slice(0, n);
  if (out.length < n && reuse) out.push(...shuffle(pool.filter((x) => !out.includes(x))).slice(0, n - out.length));
  out.forEach((x) => used.add(keyOf(k, x)));
  return out;
}
const mix = (k, pool, n, recent, c12) => {
  const a = take(k, pool.filter((x) => x.recent), recent);
  const b = take(k, pool.filter((x) => !x.recent && is12(x)), c12);
  const c = take(k, pool.filter((x) => !x.recent && !is12(x)), n - a.length - b.length);
  const d = take(k, pool, n - a.length - b.length - c.length, { reuse: true }); // top up if a group ran dry
  return [...a, ...b, ...c, ...d];
};
const STOP = new Set('the a an of to in and or with is it its as by for from on that this be are was were what which who whom his her him their them your you our not but into than then when also one two any some has have had will would can'.split(' '));
const norm = (t) => String(t || '').replace(/<[^>]+>/g, ' ').normalize('NFD').replace(/[̀-ͯͅ]/g, '').replace(/ς/g, 'σ').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
const sig = (t) => { const all = norm(t).split(' ').filter(Boolean), w = all.filter((x) => x.length > 2 && !STOP.has(x)); return w.length ? w : all; };
const head = (a) => a.split(/ — |\n| \(/)[0];
const short = (a) => a.split(/[,;]/).slice(0, 2).join(',').trim();
const plain = (g) => String(g || '').replace(/<\/?u>/g, '');
const refOf = (s) => (String(s).match(/\(([^()]*\d[^()]*)\)\s*$/) || [])[1] || '';
const noRef = (s) => String(s).replace(/\s*\([^()]*\d[^()]*\)\s*$/, '');
const GENERIC = ['genitive', 'dative', 'accusative', 'nominative', 'vocative', 'article', 'present', 'imperfect', 'future', 'aorist', 'perfect', 'pluperfect', 'participle'];
const ptcKey = (ex) => ex && Object.keys(B.ptcExpl).find((k) => B.ptcExpl[k].name === ex.name);
const isVerb = (a) => /^I /.test(a);
const others = (v, n) => shuffle(B.vocab.filter((w) => w.g !== v.g && isVerb(w.a) === isVerb(v.a) && short(w.a) !== short(v.a))).slice(0, n).map((w) => short(w.a));
const cap = (s) => s[0].toUpperCase() + s.slice(1);

// Category lists: one entry per prompt (some prompts are split in the bank).
const CATS = Object.values(B.cats.reduce((m, c) => {
  const k = c.p; if (m[k]) m[k].a += ' · ' + c.a; else m[k] = { ...c }; return m;
}, {})).map((c) => ({ ...c, items: c.a.split('·').map((x) => x.trim()).filter(Boolean) }));

const DIAGRAMS = [
  ...B.diagram.filter((d) => !/Mark 1:4/.test(d.ref)).map((d) => ({ g: noRef(d.g), ref: d.ref, key: d.a, note: d.note })),
  { g: 'οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον, ὥστε τὸν υἱὸν τὸν μονογενῆ ἔδωκεν, ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν μὴ ἀπόληται ἀλλ᾽ ἔχῃ ζωὴν αἰώνιον.', ref: 'John 3:16',
    key: 'ὁ θεὸς | ἠγάπησεν | τὸν κόσμον — subject | verb | direct object\n   οὕτως — adverb (manner) → ἠγάπησεν\n   γάρ — explanatory conjunction\n   ὥστε … ἔδωκεν — result clause → ἠγάπησεν\n      (he) | ἔδωκεν | τὸν υἱόν — subject | verb | direct object\n         τὸν μονογενῆ — attributive adjective → υἱόν\n      ἵνα … — purpose clause → ἔδωκεν\n         πᾶς ὁ πιστεύων | μὴ ἀπόληται — subject | verb\n            εἰς αὐτόν — prep phrase → πιστεύων\n         ἀλλ᾽ (πᾶς …) | ἔχῃ | ζωήν — subject | verb | direct object\n            αἰώνιον — adjective → ζωήν',
    note: 'One main clause (ὁ θεὸς ἠγάπησεν τὸν κόσμον). ὥστε starts a result clause hanging on ἠγάπησεν; ἵνα starts a purpose clause hanging on ἔδωκεν. ὁ πιστεύων is a substantival participle, the subject of both subjunctives.' },
  { g: 'τῇ γὰρ χάριτί ἐστε σεσῳσμένοι διὰ πίστεως· καὶ τοῦτο οὐκ ἐξ ὑμῶν, θεοῦ τὸ δῶρον·', ref: 'Eph 2:8',
    key: '(you) | ἐστε σεσῳσμένοι — subject (implied) | verb (periphrastic perfect)\n   τῇ χάριτι — dative of means → ἐστε σεσῳσμένοι\n   γάρ — explanatory conjunction\n   διὰ πίστεως — prep phrase (means) → ἐστε σεσῳσμένοι\nκαί — joins the clauses\nτοῦτο | (ἐστιν) | οὐκ ἐξ ὑμῶν — subject | implied verb | predicate (source)\nτὸ δῶρον | (ἐστιν) | θεοῦ — subject | implied verb | predicate genitive',
    note: 'ἐστε + σεσῳσμένοι is a periphrastic perfect: one verb, “you have been saved.” τῇ χάριτι and διὰ πίστεως both hang on it. The last two clauses have no verb — supply ἐστιν.' },
];

function vocabItems() {
  const V = mix('v', B.vocab, 25, 20, 2);
  const [w, m, t, c] = [V.slice(0, 10), V.slice(10, 15), V.slice(15, 20), V.slice(20, 25)].map(shuffle);
  const items = [];
  w.forEach((v, i) => items.push([1, { id: `1.1.${i + 1}`, type: 'vocab', g: v.g, key: v.a + (v.recent ? '' : ' (review)'), rub: [v.a.split(/[,;]/).flatMap((x) => sig(x.replace(/^I /, '')))] }]));
  const order = shuffle(m.map((v, i) => i));
  const matchOpts = order.map((i, k) => `${k + 1}. ${cap(short(m[i].a))}`);
  m.forEach((v, i) => items.push([1, { id: `1.2.${i + 1}`, type: 'match', g: v.g, key: String(order.indexOf(i) + 1) }]));
  t.forEach((v, i) => {
    const truth = R() < 0.5, claim = truth ? short(v.a) : others(v, 1)[0];
    items.push([1, { id: `1.3.${i + 1}`, type: 'tf', g: `${v.g} means ${claim}`, key: truth ? 'TRUE' : 'FALSE', note: truth ? '' : `${v.g} = ${v.a}.` }]);
  });
  c.forEach((v, i) => { const ans = cap(short(v.a)); items.push([1, { id: `1.4.${i + 1}`, type: 'mc', g: v.g, opts: shuffle([ans, ...others(v, 3).map(cap)]), key: ans }]); });
  return { items, matchOpts };
}

function catItems() {
  // 35 points: one ch. 12 list, one ch. 2–6 list (≤ 5 items each), the rest ch. 7–10.
  const pick12 = shuffle(CATS.filter((c) => c.ch === 12 && c.items.length <= 5 && c.items.length >= 2))[0];
  const pickOld = shuffle(CATS.filter((c) => !c.recent && c.ch !== 12 && c.ch >= 2 && c.items.length <= 5 && c.items.length >= 2))[0];
  const lists = [], seen = new Set();
  let left = 35 - pick12.items.length - pickOld.items.length;
  for (const c of shuffle(CATS.filter((c) => c.recent && c.items.length >= 3))) {
    if (left <= 0 || lists.length >= 5) break;
    if (seen.has(c.p)) continue; seen.add(c.p);
    const pts = Math.min(c.items.length, left); left -= pts; lists.push({ ...c, pts });
  }
  if (left > 0) lists[lists.length - 1].pts += 0; // keep keys exact; any shortfall goes to the review lists
  const all = shuffle([...lists, { ...pick12, pts: pick12.items.length, review: 'ch. 12' }, { ...pickOld, pts: pickOld.items.length, review: `ch. ${pickOld.ch}` }]);
  let total = all.reduce((s, c) => s + c.pts, 0);
  // top up to exactly 35 with one more recent list if needed
  for (const c of shuffle(CATS.filter((c) => c.recent && !seen.has(c.p)))) { if (total >= 35) break; const pts = Math.min(c.items.length, 35 - total); all.push({ ...c, pts }); total += pts; seen.add(c.p); }
  return all.map((c, i) => {
    const n = c.items.length, title = c.p.replace(/: name them\.$|\?$/, '');
    const q = (c.pts < n ? `${title} — name any ${c.pts} of the ${n}.` : `${title} — name all ${n}.`) + (c.review ? ` (review, ${c.review})` : '');
    const rub = c.items.map((it) => { const w = sig(it.replace(/\(.*?\)/g, '')).filter((x) => !['present', 'imperfect', 'future', 'aorist', 'perfect', 'pluperfect', 'conjunction', 'pronoun', 'adverb', 'particle', 'prepositional', 'phrase', 'voice', 'active', 'middle', 'passive', 'mood', 'aspect'].includes(x) || sig(it).length === 1); return [w.find((x) => x.length > 4) || w[0] || norm(it)]; });
    return [2, { id: `2.${i + 1}`, pts: c.pts, q, key: c.a, rub, need: c.pts, clue: c.note || '' }];
  });
}

function rough(a, need = 0.6) { const w = [...new Set(sig(noRef(head(a) || a)))].slice(0, 14); return { rub: w.map((x) => [x]), need: Math.max(1, Math.ceil(w.length * need)) }; }

function transItems(n) {
  const recent = take('t', B.translate.filter((t) => t.recent && !/John 1:15|^ἔδωκεν|ἔλαβον αὐτόν/.test(t.g + t.a)), 1);
  const long = recent[0] || take('t', B.translate.filter((t) => t.g.length > 80 && t.g.length < 260), 1)[0];
  const rest = take('t', B.translate.filter((t) => !t.recent && t.g.length < 140 && t !== long), 2);
  const items = [long, ...rest].sort((x, y) => y.g.length - x.g.length).map((t, i) => { const r = rough(t.a); return [3, { id: `3.${i + 1}`, pts: i ? 5 : 12, g: plain(t.g), q: 'Translate.', key: t.a, ...r, clue: 'Find the main verb, then its subject and objects; hang the rest on those. The auto-grade checks key words only — compare with the answer and fix the mark if needed.' }]; });
  const P = take('p', B.parse.filter((x) => x.ptc || /aor|perf/.test(x.tense)), 2);
  P.forEach((x, i) => {
    const lex = (x.a.match(/from (\S+)/) || [])[1] || '', words = head(x.a).split(' ');
    const ALIAS = { '3rd': ['third', '3'], '2nd': ['second', '2'], '1st': ['first', '1'], singular: ['sg'], plural: ['pl'], participle: ['ptc', 'part'], 'middle/passive': ['middle', 'passive', 'mp'] };
    const rub = words.map((w) => ALIAS[w] ? [norm(w), ...ALIAS[w]].flatMap((y) => norm(y).split(' ')) : [norm(w)]).filter((g) => g[0]);
    if (lex) rub.push([norm(lex), ...sig((x.a.match(/“([^”]+)”/) || [])[1] || '')]);
    items.push([3, { id: `3.${i + 4}`, pts: 5, g: `${x.g} <span style="font-size:14px">(${x.ctx})</span>`, q: 'Parse.', key: cap(x.a) + '.', rub, need: rub.length,
      clue: x.ptc ? 'Participle: tense · voice · participle · case · number · gender · lexical form.' : 'Finite verb: tense · voice · mood · person · number · lexical form.' }]);
  });
  return items;
}

function classifyItems() {
  const pool = B.classify.filter((x) => x.tr && (x.cid || ptcKey(x.ex)));
  const C = [...take('c', pool.filter((x) => x.book && x.ch !== 12), 8), ...take('c', pool.filter((x) => x.book && x.ch === 12), 3), ...mix('c', pool.filter((x) => !x.book), 9, 6, 0)];
  if (C.length < 20) C.push(...shuffle(pool.filter((x) => !C.includes(x))).slice(0, 20 - C.length)); // later finals: the pool has run dry, so repeat
  return shuffle(C).map((x, i) => {
    if (x.book) {
      if (!x.parse) { const g = sig(x.use.replace(/\(.*?\)/g, '')).filter((w) => !['used', 'particle'].includes(w));
        return [4, { id: `4.${i + 1}`, g: x.g + ' (ch. 12)', q: 'Identify the underlined word or phrase and its specific use. (textbook ch. 12)', key: x.use, rub: g.map((w) => [w]), need: g.length, clue: x.note, tr: x.tr, cid: 'p:' + ptcKey(x.ex) }]; }
      const g = sig(x.use.replace(/\(.*?\)/g, '')).filter((w) => !GENERIC.includes(w) && w !== 'adverbial'), t = x.parse.split(' ')[0];
      return [4, { id: `4.${i + 1}`, g: x.g, q: 'Parse the underlined word briefly (tense is enough) and give its specific use. (textbook exercise)', key: `${x.use} — ${x.parse}`,
        rub: [...g.map((w) => [w]), [t]], need: g.length + 1, clue: x.note, tr: x.tr, cid: 'p:' + ptcKey(x.ex) }];
    }
    const all = sig(head(x.a)), g = all.filter((w) => !GENERIC.includes(w)).length ? all.filter((w) => !GENERIC.includes(w)) : all;
    const note = x.note && x.note.startsWith(x.tr) ? x.note.slice(x.tr.length).replace(/^ · /, '') : x.note || '';
    const k = ptcKey(x.ex);
    return [4, { id: `4.${i + 1}`, g: x.g + (x.recent ? '' : ' (review)'), q: x.p || 'Classify the underlined word.', key: x.a, rub: g.map((w) => [w]), need: Math.min(g.length, 2), clue: note, tr: x.tr, cid: x.cid || (k ? 'p:' + k : undefined) }];
  });
}

function furtherItems() {
  const ok = B.further.filter((x) => !/^future/.test(x.a) && !/<u>(ἦν|ἦσαν|εἰμί|εἰμι|ἐστίν|ἐστιν|εἶ|ἐσμέν|ἐστέ|εἰσίν|ἔσται|ἔσεσθε)<\/u>/.test(x.g) && !/εἰμί/.test(x.note || ''));
  const F = [...take('f', ok.filter((x) => x.book), 4), ...take('f', ok.filter((x) => !x.book), 2)];
  return F.map((x, i) => {
    const [tense] = x.a.split(' →'), aspect = (x.a.match(/→ (\w+)/) || [])[1], nonfin = /non-finite|infinite/.test(x.a);
    return [7, { id: `7.${i + 1}`, pts: 3, w: (x.g.match(/<u>(.*?)<\/u>/) || [])[1] || '', g: x.g, q: 'Tense · aspect · finite or non-finite?', key: cap(x.a) + (x.note ? `\n${x.note}` : ''),
      rub: [[tense], [aspect], nonfin ? ['non', 'nonfinite', 'infinite', 'participle', 'infinitive'] : ['finite', 'indicative', 'imperative', 'subjunctive']],
      clue: 'Tense-form → aspect: present/imperfect = imperfective · aorist = perfective · perfect/pluperfect = stative. Finite = it has a person (indicative, imperative, subjunctive); participles and infinitives are non-finite.' }];
  });
}

function defItems() {
  const D = [...take('d', B.defs.filter((d) => /^Book/.test(d.from || '')), 2, { reuse: true }), ...take('d', B.defs.filter((d) => !/^Book/.test(d.from || '') && !/attendant|periphrastic|^What is a participle/.test(d.p)), 1, { reuse: true })];
  return D.map((d, i) => [6, { id: `6.${i + 1}`, pts: 3, q: d.p, key: d.a, ...rough(d.a, 0.5), clue: 'Say WHAT it is in one line, then give an example. The auto-grade checks key words only.' }]);
}

function ecItems() {
  const E = mix('e', B.ec, 8, 3, 1);
  return E.map((x, i) => {
    const isV = /means…$/.test(x.p || '');
    const r = isV ? { rub: [x.a.split(/[,;]/).flatMap((y) => sig(y.replace(/^I /, '')))], need: 1 } : /^Classify/.test(x.p || '') ? (() => { const all = sig(head(x.a)), g = all.filter((w) => !GENERIC.includes(w)); const gg = g.length ? g : all; return { rub: gg.map((w) => [w]), need: Math.min(gg.length, 2) }; })() : rough(x.a, 0.5);
    return [8, { id: `E.${i + 1}`, pts: 1, q: (x.p || '') + (x.recent ? '' : ' (review)'), g: isV ? undefined : x.g, key: x.a, ...r, clue: x.note || '' }];
  });
}

for (const n of [3, 4, 5, 6, 7, 8, 9, 10]) {
  R = rng(n * 7919);
  const { items: vocab, matchOpts } = vocabItems();
  const d = DIAGRAMS[(n - 3) % DIAGRAMS.length];
  const dw = [...new Set(sig(d.g))].filter((w) => w.length > 3).slice(0, 9);
  const items = [...vocab, ...catItems(), ...transItems(), ...classifyItems(),
    [5, { id: '5', pts: 10, g: d.g, q: `Sentence diagram the following. (${d.ref})`, diag: true, key: d.key, rub: [...dw.map((w) => [w]), ['subject', 'object', 'participle', 'verb']], clue: (d.note ? d.note + ' ' : '') + 'The auto-grade only checks that each word is placed and labelled — compare your structure with the key and fix the mark if needed.' }],
    ...defItems(), ...furtherItems(), ...ecItems()];
  const src = `// Sample final ${n} — generated by tools/make-exams.mjs from bank.js. Edit the generator, not this file.
(window.EXAMS ??= {})[${n}] = {
  title: "GREK 6003: Final Exam — Practice ${n}", sub: "Sample exam ${n} · textbook exercises + quizzes 7–10 up front, with review of ch. 2–6 and 12",
  store: "sample-final-${n}:v3", pdf: "print/Practice_Final_${n}_Exam.pdf", keyPdf: "print/Practice_Final_${n}_Answer_Key.pdf",
  build(add) {
    for (const [part, item] of ${JSON.stringify(items)}) add(part, item);
    return { matchOpts: ${JSON.stringify(matchOpts)}, passage: null, passageRef: "" };
  },
};
`;
  fs.writeFileSync(`exams/final-${n}.js`, src);
  const pts = items.filter(([p]) => p !== 8).reduce((s, [, it]) => s + (it.pts ?? 1), 0);
  console.log(`final ${n}: ${items.length} items, ${pts} pts`);
}
