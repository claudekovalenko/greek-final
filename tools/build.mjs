// Builds extra.js (ch. 7–10 vocab + ch. 7–9 concept cards) and hooks.js
// (memory hooks for every vocab card) from the two source apps, checked out
// next to this repo. Run from the repo root: node tools/build.mjs
import fs from 'fs'; import vm from 'vm';
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('../going-deeper-greek-vocab/js/data.js', 'utf8') + '\n;this.S=VOCAB_SETS;', ctx);
const concepts = JSON.parse(fs.readFileSync('../going-deeper-greek-concepts/data/concepts.json', 'utf8'));
const strip = (s) => s.replace(/<[^>]+>/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().split(',')[0].trim();
const cx = { window: {} }; vm.createContext(cx);
for (const f of ['early.js', 'recent.js']) vm.runInContext(fs.readFileSync(f, 'utf8'), cx);
const quizCards = [...cx.window.EARLY, ...cx.window.RECENT];
const onQuiz = new Set(quizCards.filter((c) => c.g).map((c) => strip(c.g)));

const extra = [];
// Vocab sets for ch. 7–10. (The vocab app files the list quiz 9 used under "Chapter 8".)
for (const s of ctx.S) if ([7, 8, 9, 10].includes(s.chapter))
  for (const w of s.words) if (w.tier === 'memorize' && !onQuiz.has(strip(w.g)))
    extra.push({ src: 'Vocab', sec: 'Ch. 7–10 vocab', p: 'Meaning?', g: w.g, a: w.gloss });
for (const c of concepts.cards) {
  const ch = (c.tags || []).map((t) => /^ch-(\d+)$/.exec(t)?.[1]).find(Boolean);
  if (!['7', '8', '9', '10'].includes(ch)) continue;
  extra.push({ src: 'Concepts', sec: `Ch. ${ch} · ${c.short || c.name}`, p: `What is the ${c.name.replace(/ \(.*\)$/, '')}?`, a: c.oneLine, note: c.mnemonic || '' });
}
for (const c of extra) c.id = `${c.src}|${c.sec}|${c.g || c.p}`;
fs.writeFileSync('extra.js', '// Built by tools/build.mjs — edit the source apps, not this.\nwindow.EXTRA = ' + JSON.stringify(extra, null, 1) + ';\n');

// Hooks: from the vocab app, plus the ones the midterm app already wrote by hand.
const map = {};
for (const s of ctx.S) for (const w of s.words) if (w.mn) map[strip(w.g)] ??= { mn: w.mn, icon: w.icon || '' };
const old = fs.readFileSync('../greek-midterm-review-2026/hooks.js', 'utf8');
const oldHooks = JSON.parse(old.slice(old.indexOf('{'), old.lastIndexOf('}') + 1));
for (const [g, h] of Object.entries(oldHooks)) map[strip(g)] ??= h;
const out = {}, missing = [];
for (const c of [...quizCards, ...extra]) {
  if (!c.g || !(c.sec === 'Vocab' || c.src === 'Vocab')) continue;
  const h = map[strip(c.g)]; if (h) out[c.g] = h; else missing.push(c.g);
}
fs.writeFileSync('hooks.js', '// Built by tools/build.mjs from the vocab app — edit that, not this.\nwindow.HOOKS = ' + JSON.stringify(out, null, 1) + ';\n');
console.log(extra.length, 'extra cards;', Object.keys(out).length, 'hooks; no hook:', missing.join(' | '));
