// Builds bank.js (everything the practice final draws from) and hooks.js.
// Sources, checked out next to this repo: going-deeper-greek-vocab,
// going-deeper-greek-concepts, greek-tests (passages with parsing, diagrams),
// greek-midterm-review-2026 (hand-written hooks). Run: node tools/build.mjs
import fs from 'fs'; import vm from 'vm';
const load = (files, init = {}) => { const c = { window: {}, ...init }; vm.createContext(c); for (const f of files) vm.runInContext(fs.readFileSync(f, 'utf8'), c); return c; };
const vctx = {}; vm.createContext(vctx);
vm.runInContext(fs.readFileSync('../going-deeper-greek-vocab/js/data.js', 'utf8') + '\n;this.S=VOCAB_SETS;', vctx);
const J = JSON.parse(fs.readFileSync('../going-deeper-greek-concepts/data/concepts.json', 'utf8'));
const M = load(['../greek-tests/js/midterm.js']).window.MIDTERM;
const local = load(['early.js', 'recent.js', 'midterm.js']).window;
const QUIZ = [...local.EARLY, ...local.RECENT, ...local.MID];
const RECENT = (src) => /^Q(7|8|9|10)$/.test(src);
const strip = (s) => s.replace(/<[^>]+>/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().split(',')[0].trim();
const chOf = (c) => +((c.tags || []).map((t) => /^ch-(\d+)$/.exec(t)?.[1]).find(Boolean) || 0);
const isNew = (ch) => ch >= 7 && ch <= 10; // the front-loaded chapters (quizzes 7–10); ch. 2–6 and 12 are review

// ── Vocab ──
const vocab = [], seen = new Set();
const addV = (g, a, recent, from) => { const k = strip(g); if (!a || seen.has(k)) return; seen.add(k); vocab.push({ g, a, recent, from }); };
for (const c of QUIZ) if (c.sec === 'Vocab' && c.g && !c.opts && !c.match) addV(c.g, c.a, RECENT(c.src), c.src);
for (const c of QUIZ) if (c.opts && c.sec === 'Vocab' && c.opts.length > 2) addV(c.g, c.a, RECENT(c.src), c.src);
for (const s of vctx.S) for (const w of s.words) if (w.tier === 'memorize') addV(w.g, w.gloss, s.chapter >= 7 && s.chapter <= 10, `ch. ${s.chapter}`);

// ── Category lists ──
const cats = [];
for (const s of J.sets) {
  const ch = chOf(J.cards.find((c) => c.set === s.id) || {});
  for (const g of s.groups || []) {
    const names = J.cards.filter((c) => c.group === g.id).map((c) => c.name);
    if (names.length < 2) continue;
    cats.push({ p: `${s.name} — ${g.name.split(' — ')[0]}: name them.`, a: names.join(' · '), note: g.mnemonic || '', recent: isNew(ch), ch });
  }
}
cats.push(
  { p: 'Participles — the 2 main (overarching) categories?', a: 'Adjectival · Verbal', recent: true, ch: 10 },
  { p: 'Participles — adjectival: name them.', a: 'Attributive · Substantival', recent: true, ch: 10 },
  { p: 'Participles — adverbial (circumstantial): name them.', a: 'Temporal · Manner · Means · Cause · Condition · Concession · Purpose · Result', recent: true, ch: 10 },
  { p: 'Participles — “other verbal participles”: name them.', a: 'Attendant circumstance · Periphrastic · Redundant (pleonastic) · Imperatival · Indirect discourse · Complementary · Genitive absolute', recent: true, ch: 10 },
  { p: 'Interpreting imperatives — the three kinds of factors?', a: 'Lexical · Grammatical · Contextual', recent: true, ch: 7 },
);

// ── Classification (underlined word → category) ──
const classify = [];
const { TR, plainGreek } = await import('./translations.mjs');
for (const c of J.cards) for (const e of c.examples || []) {
  if (!/\*[^*]+\*/.test(e.greek) || e.ref === 'The paradigm') continue;
  const ch = chOf(c);
  classify.push({ g: e.greek.replace(/\*([^*]+)\*/g, '<u>$1</u>') + (e.ref ? ` (${e.ref})` : ''), a: `${c.name} — ${c.oneLine}`, note: [e.english?.replace(/\*/g, ''), e.note].filter(Boolean).join(' · '), cid: c.id, tr: e.english?.replace(/\*/g, ''), recent: isNew(ch), ch, set: c.set });
}
const PTC = [
  ['καὶ νηστεύσας ἡμέρας τεσσεράκοντα … ὕστερον <u>ἐπείνασεν</u>', null],
  ['καὶ <u>νηστεύσας</u> ἡμέρας τεσσεράκοντα … ὕστερον ἐπείνασεν (Matt 4:2)', 'Adverbial — temporal: “AFTER he had fasted forty days, he was hungry.”'],
  ['οἱ μὲν οὖν ἐπορεύοντο <u>χαίροντες</u> ἀπὸ προσώπου τοῦ συνεδρίου (Acts 5:41)', 'Adverbial — manner: they went REJOICING.'],
  ['τίς δὲ ἐξ ὑμῶν <u>μεριμνῶν</u> δύναται προσθεῖναι ἐπὶ τὴν ἡλικίαν αὐτοῦ πῆχυν ἕνα; (Matt 6:27)', 'Adverbial — means: BY worrying.'],
  ['Ἰωσὴφ δὲ ὁ ἀνὴρ αὐτῆς, δίκαιος <u>ὢν</u> καὶ μὴ θέλων αὐτὴν δειγματίσαι (Matt 1:19)', 'Adverbial — cause: BECAUSE he was righteous.'],
  ['καιρῷ γὰρ ἰδίῳ θερίσομεν μὴ <u>ἐκλυόμενοι</u> (Gal 6:9)', 'Adverbial — condition: we will reap IF we do not give up.'],
  ['διότι <u>γνόντες</u> τὸν θεὸν οὐχ ὡς θεὸν ἐδόξασαν (Rom 1:21)', 'Adverbial — concession: ALTHOUGH they knew God.'],
  ['νομικός τις ἀνέστη <u>ἐκπειράζων</u> αὐτόν (Luke 10:25)', 'Adverbial — purpose: stood up TO TEST him.'],
  ['ἵνα τοὺς δύο κτίσῃ ἐν αὐτῷ εἰς ἕνα καινὸν ἄνθρωπον <u>ποιῶν</u> εἰρήνην (Eph 2:15)', 'Adverbial — result: SO making peace.'],
  ['<u>πορευθέντες</u> οὖν μαθητεύσατε πάντα τὰ ἔθνη (Matt 28:19)', 'Attendant circumstance — GO and make disciples.'],
  ['ἦν γὰρ <u>διδάσκων</u> αὐτοὺς ὡς ἐξουσίαν ἔχων (Mark 1:22)', 'Periphrastic — ἦν + participle = “he was teaching.”'],
  ['<u>ἀποκριθεὶς</u> δὲ ὁ Ἰησοῦς εἶπεν αὐτοῖς (Matt 21:24)', 'Redundant (pleonastic) — “answering, Jesus said” = Jesus answered.'],
  ['<u>Τελευτήσαντος</u> δὲ τοῦ Ἡρῴδου (Matt 2:19)', 'Genitive absolute — participle + genitive noun, not tied to the main clause: “when Herod died.”'],
  ['<u>ἀποστυγοῦντες</u> τὸ πονηρόν, κολλώμενοι τῷ ἀγαθῷ (Rom 12:9)', 'Imperatival — “ABHOR what is evil.”'],
  ['πᾶν πνεῦμα ὃ ὁμολογεῖ Ἰησοῦν Χριστὸν ἐν σαρκὶ <u>ἐληλυθότα</u> (1 John 4:2)', 'Indirect discourse — confesses THAT Jesus Christ HAS COME in the flesh.'],
  ['ὅτε ἐτέλεσεν ὁ Ἰησοῦς <u>διατάσσων</u> τοῖς δώδεκα μαθηταῖς αὐτοῦ (Matt 11:1)', 'Complementary — completes ἐτέλεσεν: “finished INSTRUCTING.”'],
  ['πόθεν οὖν ἔχεις τὸ ὕδωρ τὸ <u>ζῶν</u>; (John 4:11)', 'Attributive — “the LIVING water.”'],
  ['<u>ὁ πιστεύων</u> εἰς αὐτὸν οὐ κρίνεται (John 3:18)', 'Substantival — “THE ONE WHO BELIEVES in him.”'],
].filter(([, a]) => a);
for (const [g, a] of PTC) classify.push({ g, a, tr: TR[plainGreek(g)], recent: true, ch: 10, set: 'participle' });
for (const c of QUIZ) if (/Classify|Aspect/.test(c.sec) || /^2\.4[a-f]$/.test(c.n)) classify.push({ g: c.g, p: c.p, a: c.a, note: c.note, tr: TR[plainGreek(c.g)], recent: RECENT(c.src), from: c.src });
// Link every quiz/participle item to its concept card (or a ch. 10 participle explanation).
const { PTC_EXPL } = await import('./explain.mjs');
const nw = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z ]/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !['the', 'of', 'as', 'a', 'an', 'with', 'to'].includes(w));
const MANUAL = { 'nominative subject': 'subject', 'redundant pleonastic': null, 'genitive source possession': 'genitive-source', 'dative place locative': 'dative-place', 'dative means': 'dative-means', 'dative agency': 'dative-agency', 'dative sphere': 'dative-sphere', 'predicate nominative': 'predicate-nominative', 'nominative apposition paulos': 'nominative-apposition', 'nominative apposition': 'nominative-apposition', 'adverbial': null, 'accusative direct object': 'direct-object', 'dative indirect object': 'dative-indirect-object', 'nominative in apposition': 'nominative-apposition',
  'dative of place locative': 'dative-place', 'monadic': 'article-monadic', 'article par excellence': 'article-par-excellence', 'article with an abstract noun': 'article-abstract',
  'article as a personal pronoun': 'article-pron-personal', 'article as personal pronoun': 'article-pron-personal', 'attributive first attributive position': 'adj-attributive',
  'attributive second attributive position': 'adj-attributive', 'predicate': 'adj-predicate', 'substantival': 'adj-substantival', 'attributive': 'adj-attributive', 'imperfective': 'aspect-imperfective',
  'perfective': 'aspect-perfective', 'stative': 'aspect-stative', 'genitive of source possession': 'genitive-source', 'separation apart from': 'genitive-separation' };
const head = (a) => a.split(/ — |: | \(|\./)[0].trim();
for (const x of classify) {
  if (x.cid) continue;
  const h = head(x.a), key = nw(h).join(' ');
  if (x.set === 'participle' || (x.from === 'Q10' && !/^(Imperfective|Perfective|Stative|Infinite|Finite)/.test(x.a))) {
    const sub = (x.a.match(/^Adverbial — (\w+)/) || [])[1];
    const k = sub || Object.keys(PTC_EXPL).find((k) => key.startsWith(k.split(' ')[0]));
    if (k && PTC_EXPL[k]) { x.ex = PTC_EXPL[k]; continue; }
  }
  if (/^Infinite|^Finite/.test(x.a)) { const f = /^Finite/.test(x.a); x.ex = { name: f ? 'Finite verb' : 'Non-finite (infinite) verb', eli5: f ? 'A finite verb has a person and number — someone is doing it: “he entered.”' : 'Participles and infinitives have no person — no one is “doing” them on their own.', spotIt: 'Has a personal ending (-ω, -εις, -ει, -ομεν …, -εν, -ον)? Finite. Participle or infinitive ending? Non-finite.' }; continue; }
  const full = nw(x.a.split(/\.|\(|:/)[0]).join(' ');
  let id = MANUAL[full] || MANUAL[key];
  if (!id) {
    const cas = /genitive/i.test(x.a) || x.from === 'Q3' ? 'genitive-' : /dative/i.test(x.a) || x.from === 'Q4' ? 'dative-' : /nominative/i.test(x.a) ? '' : null;
    const kw = nw(h).filter((w) => !['genitive', 'dative'].includes(w)); let best = null, bs = 0;
    for (const c of J.cards) { if (cas && !c.id.startsWith(cas)) continue; const cw = nw(c.name); const sc = kw.filter((w) => cw.includes(w)).length / Math.max(cw.length, kw.length); if (sc > bs) { bs = sc; best = c; } }
    if (bs >= 0.5) id = best.id;
  }
  if (id) x.cid = id; else if (x.set !== 'participle') console.warn('no concept for:', h);
}
for (const x of classify) if (x.set === 'participle' && !x.ex) { const k = Object.keys(PTC_EXPL).find((k) => nw(head(x.a)).join(' ').startsWith(k)); if (k) x.ex = PTC_EXPL[k]; }
const usedIds = new Set(classify.map((x) => x.cid).filter(Boolean));
const concepts = Object.fromEntries(J.cards.filter((c) => usedIds.has(c.id)).map((c) => [c.id, { name: c.name, eli5: c.eli5, spotIt: c.spotIt, mnemonic: c.mnemonic }]));
console.log('classify linked:', classify.filter((x) => x.cid).length, '· own explanation:', classify.filter((x) => x.ex).length, '· none:', classify.filter((x) => !x.cid && !x.ex).map((x) => head(x.a)));
const noTr = classify.filter((x) => !x.tr); if (noTr.length) console.warn('classify without a translation:', noTr.map((x) => plainGreek(x.g)));

// ── Passages: parsing, translation, verb aspect ──
const ASPECT = { pres: 'imperfective', impf: 'imperfective', aor: 'perfective', perf: 'stative', plpf: 'stative', fut: 'future (aspect debated)' };
const T = { pres: 'present', impf: 'imperfect', aor: 'aorist', perf: 'perfect', plpf: 'pluperfect', fut: 'future', act: 'active', 'mid/pass': 'middle/passive', mid: 'middle', pass: 'passive',
  ind: 'indicative', ptc: 'participle', inf: 'infinitive', subj: 'subjunctive', impv: 'imperative', nom: 'nom.', gen: 'gen.', dat: 'dat.', acc: 'acc.', sg: 'sg.', pl: 'pl.', masc: 'masc.', fem: 'fem.', neut: 'neut.' };
const say = (tag) => tag.replace(/(\d)([sp])\b/, (_, n, x) => `${n}${n === '1' ? 'st' : n === '2' ? 'nd' : 'rd'} ${x === 's' ? 'singular' : 'plural'}`).split(' ').map((w) => T[w] || w).join(' ');
const parse = [], translate = [], further = [];
for (const p of M.passages) for (const v of p.verses) {
  const words = v.w.map((x) => x.split('|'));
  const text = words.map((w) => w[0]).join(' ');
  const ref = `${p.ref.split(' ')[0]} ${p.ref.split(' ')[1].split(':')[0]}:${v.v}`;
  translate.push({ g: text, a: `${v.en} (${ref})`, recent: false });
  words.forEach(([form, lex, gloss, tag], i) => {
    const m = /^(pres|impf|aor|perf|plpf|fut) /.exec(tag);
    if (!m) return;
    const clean = form.replace(/[\[\].,;·:“”’]/g, '');
    const ptc = / ptc | inf /.test(` ${tag} `);
    parse.push({ g: clean, ctx: words.map((w, j) => j === i ? `<u>${w[0]}</u>` : w[0]).join(' ') + ` (${ref})`, a: `${say(tag)} — from ${lex}, “${gloss}”`, ptc, tense: m[1] });
    further.push({ g: words.map((w, j) => j === i ? `<u>${w[0]}</u>` : w[0]).join(' ') + ` (${ref})`,
      a: `${say(tag.split(' ')[0])} → ${ASPECT[m[1]]} aspect · ${ptc ? 'non-finite (' + (/ptc/.test(tag) ? 'participle' : 'infinitive') + ')' : 'finite'}`, note: `${clean} = ${say(tag)} of ${lex}` });
  });
}
for (const c of QUIZ) if (/Translation/.test(c.sec) && c.g) translate.push({ g: c.g, a: c.a, recent: RECENT(c.src) || c.src === 'Mid', from: c.src });

// ── Diagrams, definition questions, extra credit ──
const diagram = M.diagrams.map((d) => ({ g: d.greek, a: d.lines.map(([n, w, why]) => `${'   '.repeat(n)}${w} — ${why}`).join('\n'), note: (d.notes || []).join(' '), ref: d.ref }));
const defs = QUIZ.filter((c) => RECENT(c.src) && !c.g && !/Extra/.test(c.sec) && /^What is|^What's|^What does|^Define|^Why/.test(c.p)).map((c) => ({ p: c.p, a: c.a, note: c.note, from: c.src }));
const ec = QUIZ.filter((c) => /Extra/.test(c.sec)).map((c) => ({ p: c.p, g: c.g, a: c.a, note: c.note, recent: RECENT(c.src), from: c.src }));

const ptcExpl = { ...PTC_EXPL, ...load(['book.js']).window.BOOK.USES };
// ── Textbook exercises (book.js) ──
const BOOK = load(['book.js']).window.BOOK;
const ASP = { present: 'imperfective', imperfect: 'imperfective', aorist: 'perfective', perfect: 'stative', pluperfect: 'stative', future: 'future' };
const only = (g, w) => g.replace(`<u>${w}</u>`, '§').replace(/<u>(.*?)<\/u>/g, '$1').replace('§', `<u>${w}</u>`);
for (const ex of BOOK.ITEMS) for (const v of ex.verbs) {
  const g = ex.g.replace(/\*([^*]+)\*/g, '<u>$1</u>');
  if (!v.tense) { classify.push({ g: only(g, v.w) + ` (${ex.ref})`, p: 'Identify the underlined word and its specific use.', a: v.use, note: v.note, tr: ex.tr, ex: BOOK.USES[v.k], recent: false, ch: ex.ch, from: `Book ch. ${ex.ch}`, book: true, use: v.use }); continue; }
  const t = v.tense.split(' ')[0], aspect = v.aspect || ASP[t], fin = v.fin ?? ex.type === 'C';
  further.push({ g: only(g, v.w) + ` (${ex.ref})`, a: `${t} → ${aspect} aspect · ${fin ? 'finite' : 'non-finite'}`,
    note: [v.telic ? `${v.telic}; default form: ${v.def}` : '', v.use ? `${v.use}.` : '', v.note].filter(Boolean).join(' — '), recent: ex.ch >= 7 && ex.ch <= 10, from: `Book ch. ${ex.ch}`, book: true });
  if (v.use) classify.push({ g: only(g, v.w) + ` (${ex.ref})`, p: 'Parse the underlined word and give its specific use.', a: `${v.use} — ${v.parse}`, note: v.note, tr: ex.tr,
    ex: BOOK.USES[v.k] || PTC_EXPL[v.k], recent: true, ch: ex.ch, from: `Book ch. ${ex.ch}`, book: true, use: v.use, parse: v.parse });
}
for (const d of BOOK.DEFS) defs.push({ p: d.p, a: d.a, from: `Book ch. ${d.ch}`, recent: d.ch >= 7 && d.ch <= 10 });
// ── Memory: each concept's peg word, its hook, and the list it belongs to (from the Concepts app) ──
const ALIAS = { 'plpf-intensive': 'plupf-intensive', 'plpf-consummative': 'plupf-consummative', 'plpf-past-state': 'plupf-past-state',
  'pron-near-dem': 'pron-demonstrative', 'pron-far-dem': 'pron-demonstrative', 'pp-adverbial': 'prep-adverbial', 'pp-adjectival': 'prep-adjectival',
  'pp-substantival': 'prep-substantival', 'adv-noun-adj': 'adv-as-noun', 'part-negation': 'particle-negation', 'part-mood': 'particle-mood',
  'part-connection': 'particle-connection', 'part-intensification': 'particle-intensification', 'part-attention': 'particle-attention',
  temporal: 'ptc-temporal', manner: 'ptc-manner', means: 'ptc-means', cause: 'ptc-cause', condition: 'ptc-condition', concession: 'ptc-concession',
  purpose: 'ptc-purpose', result: 'ptc-result', attendant: 'ptc-attendant', redundant: 'ptc-pleonastic', 'genitive absolute': 'ptc-gen-absolute',
  imperatival: 'ptc-imperatival', 'indirect discourse': 'ptc-indirect-discourse', complementary: 'ptc-complementary', attributive: 'ptc-attributive',
  substantival: 'ptc-substantival', adverbial: 'set:ptc-adverbial', periphrastic: 'set:periphrastic' };
const CARD = Object.fromEntries(J.cards.map((c) => [c.id, c]));
const mem = {};
const setMem = (st) => ({ setName: st.name, master: st.masterMnemonic || '', masterWhy: st.masterMnemonicWhy || '', acro: st.acronym || '', acroExp: st.acronymExpand || '',
  groups: (st.groups || []).map((g) => ({ name: g.name, key: g.key || '', tiles: J.cards.filter((c) => c.group === g.id && c.tile && c.type !== 'rule').map((c) => [c.tile, c.short || c.name]) })) });
for (const st of J.sets) mem['set:' + st.id] = { set: st.id, ...setMem(st) };
for (const c of J.cards) if (c.tile && c.type !== 'rule') mem[c.id] = { set: c.set, tile: c.tile, mn: c.mnemonic || '', why: c.mnemonicWhy || '' };
const midOf = (k) => { const m = ALIAS[k] || k; return mem[m] ? m : null; };
for (const [k, e] of Object.entries(ptcExpl)) { const m = midOf(k); if (m) e.mid = m; }
for (const [k, e] of Object.entries(concepts)) if (mem[k]) e.mid = k;
const byName = Object.fromEntries(Object.values(ptcExpl).map((e) => [e.name, e.mid]));
for (const x of classify) if (x.ex && !x.ex.mid && byName[x.ex.name]) x.ex = { ...x.ex, mid: byName[x.ex.name] };
const usedSets = new Set(); for (const e of [...Object.values(ptcExpl), ...Object.values(concepts)]) if (e.mid) usedSets.add(mem[e.mid].set);
for (const k of Object.keys(mem)) if (!usedSets.has(mem[k].set)) delete mem[k];
console.log('memory:', Object.keys(mem).length, '· explanations without a peg:', [...Object.entries(ptcExpl), ...Object.entries(concepts)].filter(([, e]) => !e.mid).map(([k]) => k).join(' ') || 'none');
const BANK = { vocab, cats, classify, concepts, ptcExpl, parse, translate, further, diagram, defs, ec, mem };
fs.writeFileSync('bank.js', '// Built by tools/build.mjs — edit the sources, not this.\nwindow.BANK = ' + JSON.stringify(BANK) + ';\n');
console.log(Object.entries(BANK).filter(([, v]) => Array.isArray(v)).map(([k, v]) => `${k} ${v.length} (${v.filter((x) => x.recent).length} recent)`).join(' · '));

// ── Hooks ──
const map = {};
for (const s of vctx.S) for (const w of s.words) if (w.mn) map[strip(w.g)] ??= { mn: w.mn, icon: w.icon || '' };
const old = fs.readFileSync('../greek-midterm-review-2026/hooks.js', 'utf8');
for (const [g, h] of Object.entries(JSON.parse(old.slice(old.indexOf('{'), old.lastIndexOf('}') + 1)))) map[strip(g)] ??= h;
const out = {};
for (const g of [...vocab.map((v) => v.g), ...QUIZ.filter((c) => c.g).map((c) => c.g)]) { const h = map[strip(g)]; if (h) out[g] = h; }
fs.writeFileSync('hooks.js', '// Built by tools/build.mjs from the vocab app — edit that, not this.\nwindow.HOOKS = ' + JSON.stringify(out) + ';\nwindow.HOOKS_BY = ' + JSON.stringify(map) + ';\n');
