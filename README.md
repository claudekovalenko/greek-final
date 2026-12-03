# Greek Final Practice

Intermediate Greek final drill. Open `index.html`.

- **Practice final** — a new ~70-question exam each time, laid out like the midterm:
  1. Vocabulary — 10 write-in, matching, 5 true/false, 5 multiple choice
  2. Categories — 7 "name them" lists
  3. Translation & Parsing — 3 translations, 2 parses
  4. Classification — 20 underlined words
  5. Sentence diagram
  6. Chapter 7–10 items — 3 definitions
  7. Further classification — tense and aspect of 6 underlined verbs
  8. Extra credit — 8

  About ¾ comes from ch. 6–10 (quizzes 7–10), ¼ from before the midterm. Missed items come back more often; scores per part are shown and kept.
- **Sample final** (`sample-final.html`) — one fixed exam in the midterm format. Fill it in on the phone (answers save as you go); Grade shows the key and scores the matching, true/false and multiple choice. Printable copies in `print/`.
- **Quizzes** — quizzes 1–10 and the midterm, word for word.
- **Study all** — all of those shuffled; quizzes 7–10 three times as often.

## Install

It is a PWA: open it in Safari → Share → Add to Home Screen. It works offline after that. Bump `CACHE` in `sw.js` on every change.

## Data

- `early.js` — quizzes 1–6 and the midterm passages (from greek-midterm-review-2026).
- `midterm.js` — the midterm with an answer key.
- `recent.js` — quizzes 7–10.
- `bank.js`, `hooks.js` — **generated** from the vocab, concepts and greek-tests apps plus the files above: `node tools/build.mjs`.
