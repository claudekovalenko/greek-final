// Quizzes 7–10 (ch. 7–10), word for word off the quiz papers. These are the
// "recent" quizzes the practice final leans on. No graded copy yet, so no
// "mine"/ok fields. opts = the choices on a circle-the-answer question.
(() => {
const V = (src, n, g, a) => ({ src, sec: "Vocab", n, p: "Meaning?", g, a });
const C = (src, n, g, opts, a) => ({ src, sec: "Vocab", n, p: "Circle the correct answer.", g, opts, a });
const Q = (src, sec, n, p, a, more = {}) => ({ src, sec, n, p, a, ...more });

const MATT = "Τελευτήσαντος δὲ τοῦ Ἡρῴδου ἰδοὺ ἄγγελος κυρίου φαίνεται κατ᾽ ὄναρ τῷ Ἰωσὴφ ἐν Αἰγύπτῳ λέγων, Ἐγερθεὶς παράλαβε τὸ παιδίον καὶ τὴν μητέρα αὐτοῦ καὶ πορεύου εἰς γῆν Ἰσραήλ· τεθνήκασιν γὰρ οἱ ζητοῦντες τὴν ψυχὴν τοῦ παιδίου. ὁ δὲ ἐγερθεὶς παρέλαβεν τὸ παιδίον καὶ τὴν μητέρα αὐτοῦ καὶ εἰσῆλθεν εἰς γῆν Ἰσραήλ.";
const mark = (text, w) => text.replace(w, `<u>${w}</u>`);
const JOHN112 = "εἰς τὰ ἴδια ἦλθεν, καὶ οἱ ἴδιοι αὐτὸν οὐ παρέλαβον. ὅσοι δὲ ἔλαβον αὐτόν, ἔδωκεν αὐτοῖς ἐξουσίαν τέκνα θεοῦ γενέσθαι, τοῖς πιστεύουσιν εἰς τὸ ὄνομα αὐτοῦ, οἳ οὐκ ἐξ αἱμάτων οὐδὲ ἐκ θελήματος σαρκὸς οὐδὲ ἐκ θελήματος ἀνδρὸς ἀλλʼ ἐκ θεοῦ ἐγεννήθησαν.";

const ASPECTS = "Imperfective — action viewed as in process, ongoing (from the inside).\nPerfective — action viewed as complete, as a whole (from the outside).\nStative — a state of affairs resulting from a previous action.";

window.RECENT = [
  // ── Quiz 7 · ch. 7 verbal aspect ─────────────────────────────────
  V("Q7", 1, "ἁγιάζω", "I sanctify, make holy, reverence"),
  V("Q7", 2, "ἀντί", "instead of, for, on behalf of"),
  V("Q7", 3, "βασιλεύω", "I reign, rule"),
  V("Q7", 4, "ἐκλέγομαι", "I choose, elect"),
  V("Q7", 5, "θεάομαι", "I see, look at, behold"),
  V("Q7", 6, "Ἰουδαία, ἡ", "Judea"),
  V("Q7", 7, "καθεύδω", "I sleep"),
  V("Q7", 8, "κατοικέω", "I live, dwell, reside"),
  V("Q7", 9, "μέρος, -ους, τό", "part, share, district"),
  V("Q7", 10, "τελειόω", "I complete, make perfect"),
  C("Q7", 11, "χαρίζομαι", ["I give freely", "I take away", "I am glad"], "I give freely"),
  C("Q7", 12, "σήμερον", ["Sign", "Vessel", "Today"], "Today"),
  C("Q7", 13, "πεινάω", ["I thirst", "I hunger", "I lay down"], "I hunger"),
  C("Q7", 14, "κοιλία, ἡ", ["Cup", "Candle", "Belly"], "Belly"),
  C("Q7", 15, "κατηγορέω", ["I work", "I accuse", "I discern"], "I accuse"),
  Q("Q7", "Verbs", "2.1", "Define verbal aspect.", "The author's subjective portrayal of an action — HOW the action is viewed (in process, as a whole, or as a resulting state), not WHEN it happens."),
  Q("Q7", "Verbs", "2.2", "Write the aspects in one column and the matching tenses in the other.", "Imperfective — present, imperfect\nPerfective — aorist\nStative — perfect, pluperfect", { note: "The future sits outside the three (its aspect is debated)." }),
  Q("Q7", "Verbs", "2.3", "Write down the three aspects and define each of them.", ASPECTS),
  Q("Q7", "Verbs", "2.4a", "Give the verbal aspect of the underlined verb.", "Imperfective — present tense-form (a historical present: “appears”).", { g: mark(MATT, "φαίνεται") }),
  Q("Q7", "Verbs", "2.4b", "Give the verbal aspect of the underlined verb.", "Stative — perfect tense-form: “those seeking the child's life have died” (and are dead).", { g: mark(MATT, "τεθνήκασιν") }),
  Q("Q7", "Verbs", "2.4c", "Give the verbal aspect of the underlined verb.", "Perfective — aorist tense-form: “he took.”", { g: mark(MATT, "παρέλαβεν") }),
  Q("Q7", "Verbs", "2.4d", "Finite or infinite (non-finite)?", "Infinite — a participle (aorist, genitive absolute: “when Herod had died”). Participles and infinitives have no person, so they are not finite.", { g: mark(MATT, "Τελευτήσαντος") }),
  Q("Q7", "Verbs", "2.4e", "Finite or infinite (non-finite)?", "Infinite — a participle (aorist passive: “having risen”).", { g: mark(MATT, "Ἐγερθεὶς") }),
  Q("Q7", "Verbs", "2.4f", "Finite or infinite (non-finite)?", "Finite — aorist indicative, 3rd singular: “he entered.” It has person and number.", { g: mark(MATT, "εἰσῆλθεν") }),
  Q("Q7", "Extra credit", "3.1", "Describe the difference between atelic and telic verbs.", "Telic — the action has a built-in end point (bounded): performance and punctual verbs. Prefer the aorist.\nAtelic — no built-in end point: stative and activity verbs. Prefer the present/imperfect."),

  // ── Quiz 8 · ch. 8 present, imperfect, future ───────────────────
  V("Q8", 1, "ἅπας", "all, every, whole"),
  V("Q8", 2, "γενεά, ἡ", "generation, family, age"),
  V("Q8", 3, "διδαχή, ἡ", "teaching, instruction"),
  V("Q8", 4, "ἐφίστημι", "I stand by, come upon, approach"),
  V("Q8", 5, "ἰχθύς, -ύος, ὁ", "fish"),
  V("Q8", 6, "καθίστημι", "I appoint, put in charge, make"),
  V("Q8", 7, "λατρεύω", "I serve, worship"),
  V("Q8", 8, "μετανοέω", "I repent"),
  V("Q8", 9, "συνέδριον, τό", "council, Sanhedrin"),
  V("Q8", 10, "χρεία, ἡ", "need, necessity"),
  C("Q8", 11, "τρέχω", ["I walk", "I run", "I go"], "I run"),
  C("Q8", 12, "ξύλον, τό", ["Animal", "Vessel", "Wood"], "Wood"),
  C("Q8", 13, "μνημονεύω", ["I repent", "I remember", "I return"], "I remember"),
  C("Q8", 14, "σοφός", ["Wise", "Foolish", "Intelligent"], "Wise"),
  C("Q8", 15, "σκηνή, ἡ", ["Trumpet", "Tent", "Cup"], "Tent"),
  Q("Q8", "Verbs", "2.1", "What is the verbal aspect of the imperfect and present tense?", "Imperfective — the action viewed as in process, ongoing."),
  Q("Q8", "Verbs", "2.2", "Match: Iterative · Historical · Progressive Present.\n1 = in progress, not instantaneous\n2 = describes a past event\n3 = repeated, regular, customary", "Iterative → 3\nHistorical → 2\nProgressive → 1"),
  Q("Q8", "Verbs", "2.3", "Why would an author use the historical present? Two reasons.", "1. Vividness — the past event is told as if it is happening before the reader.\n2. Literary prominence — it highlights a part of the story (often a new scene, a new character, or what comes next)."),
  Q("Q8", "Verbs", "2.4", "What is a gnomic present?", "A statement that is timeless, universal, or generally true — “God loves a cheerful giver.”"),
  Q("Q8", "Verbs", "2.5", "What's the difference between an inceptive imperfect and a tendential imperfect?", "Inceptive — stresses the BEGINNING of an action: “began to …”.\nTendential — an action begun, attempted, or proposed but NOT completed: “tried to …”."),
  Q("Q8", "Verbs", "2.6", "Name at least two categories of the future tense.", "Any of: Predictive · Imperatival · Deliberative · Gnomic · Progressive", { note: "+1 per extra correct one, −1 per wrong one — so list all five only if sure." }),
  Q("Q8", "Translation", 3, "Translate the underlined part.", "But as many as received him, he gave to them authority (the right) to become children of God. (John 1:12)", { g: JOHN112.replace("ἔλαβον αὐτόν, ἔδωκεν αὐτοῖς ἐξουσίαν τέκνα θεοῦ γενέσθαι", "<u>ἔλαβον αὐτόν, ἔδωκεν αὐτοῖς ἐξουσίαν τέκνα θεοῦ γενέσθαι</u>") }),
  Q("Q8", "Aspect", "3a", "Note the aspect of the underlined word.", "Perfective — aorist: “he came.”", { g: mark(JOHN112, "ἦλθεν") }),
  Q("Q8", "Aspect", "3b", "Note the aspect of the underlined word.", "Perfective — aorist: “did not receive.”", { g: mark(JOHN112, "παρέλαβον") }),
  Q("Q8", "Aspect", "3c", "Note the aspect of the underlined word.", "Imperfective — present participle: “those who believe” (ongoing).", { g: mark(JOHN112, "πιστεύουσιν") }),
  Q("Q8", "Aspect", "3d", "Note the aspect of the underlined word.", "Perfective — aorist passive: “were born.”", { g: mark(JOHN112, "ἐγεννήθησαν") }),
  Q("Q8", "Extra credit", "4.1", "List and describe each type of verbal aspect.", ASPECTS),
  V("Q8", "4.2", "κοινωνία, ἡ", "fellowship, participation, sharing"),

  // ── Quiz 9 · ch. 9 aorist, perfect, pluperfect ──────────────────
  V("Q9", 1, "ἀδελφή, ἡ", "sister"),
  V("Q9", 2, "ἀποκάλυψις, -εως, ἡ", "revelation"),
  V("Q9", 3, "βλασφημία, ἡ", "blasphemy, slander"),
  V("Q9", 4, "ἐπαίρω", "I lift up"),
  V("Q9", 5, "εὐχαριστέω", "I give thanks, am thankful"),
  V("Q9", 6, "κλαίω", "I weep, cry"),
  V("Q9", 7, "φιλέω", "I love, like, kiss"),
  V("Q9", 8, "μαρτύριον, τό", "testimony, witness, proof"),
  V("Q9", 9, "πάντοτε", "always"),
  V("Q9", 10, "οὔπω", "not yet"),
  Q("Q9", "Tenses", "2.1", "Give the aspect and a description for: Aorist · Perfect · Pluperfect.", "Aorist — Perfective — the action viewed as a whole.\nPerfect — Stative — a present state resulting from a past action.\nPluperfect — Stative — a past state resulting from an earlier action."),
  Q("Q9", "Tenses", "2.2", "What does the aorist tense generally communicate?", "The action viewed as a whole, complete — a summary of the event without looking inside it. In the indicative, usually past time.", { note: "Not “once for all” or “instant” — 46 years of temple building is aorist (John 2:20)." }),
  Q("Q9", "Tenses", "2.3", "What's the difference between perfect and pluperfect?", "Both are stative. Perfect — the resulting state stands NOW (present).\nPluperfect — the resulting state stood THEN (in the past): “had …”."),
  Q("Q9", "Tenses", "2.4", "Why would an author use a futuristic aorist?", "To describe an event that has not yet happened as if it already had — it stresses that it is certain."),
  Q("Q9", "Tenses", "2.5", "What's the difference between an inceptive aorist and a culminative aorist?", "Inceptive — stresses the BEGINNING of an action or state: “became, began to …”.\nCulminative — stresses the END (cessation) of an action or state: “finally …”."),
  Q("Q9", "Translation", 3, "Translate.", "He testifies about him and has cried out (cries out), saying … (John 1:15)", { g: "μαρτυρεῖ περὶ αὐτοῦ καὶ κέκραγεν λέγων", note: "κέκραγεν is perfect with present force (κράζω)." }),
  Q("Q9", "Extra credit", "4.1", "What does the perfect tense normally emphasize: the action or the result?", "The result — the present state (intensive perfect)."),
  Q("Q9", "Extra credit", "4.2", "What does “gnomic” mean when applied to tenses?", "Timeless, universal, generally true — a proverb-like statement."),

  // ── Quiz 10 · ch. 10 participles ────────────────────────────────
  V("Q10", 1, "ἀποκαλύπτω", "I reveal, uncover"),
  V("Q10", 2, "γρηγορέω", "I am awake, alert, watchful"),
  V("Q10", 3, "διάβολος, ὁ", "devil, accuser; slanderous"),
  V("Q10", 4, "ὀλίγος", "little, few"),
  V("Q10", 5, "ὁμοίως", "likewise, similarly"),
  V("Q10", 6, "πάσχω", "I suffer"),
  V("Q10", 7, "ποιμήν, -ένος, ὁ", "shepherd"),
  V("Q10", 8, "τίκτω", "I bear, give birth to"),
  V("Q10", 9, "ὑποτάσσω", "I subject, put in subjection"),
  V("Q10", 10, "φανερός", "manifest, visible, clear"),
  Q("Q10", "Participles", "2.1", "What is a participle?", "A verbal adjective — like a verb it has tense (aspect) and voice and can take objects; like an adjective it has gender, case and number and can modify or stand in for a noun."),
  Q("Q10", "Participles", "2.2", "What are the 2 main (overarching) categories of participles?", "Adjectival and Verbal."),
  Q("Q10", "Participles", "2.3", "What is a substantival participle?", "A participle that works as a noun, usually with the article: ὁ πιστεύων “the one who believes.”"),
  Q("Q10", "Participles", "2.4", "List at least 5 types of adverbial participles.", "Temporal · Manner · Means · Cause · Condition · Concession · Purpose · Result", { note: "+1 per extra correct one, −1 per wrong one." }),
  Q("Q10", "Participles", "2.5", "What is an attendant circumstance participle?", "A participle that tells an action alongside the main verb, taking on its mood — translate it as a finite verb + “and”: πορευθέντες μαθητεύσατε “GO and make disciples.” Usually aorist participle before an aorist main verb."),
  Q("Q10", "Participles", "2.6", "What is a periphrastic participle?", "An anarthrous participle with a form of εἰμί, the two together making one verb idea: ἦν διδάσκων “he was teaching.”"),
  Q("Q10", "Translation", 3, "Translate.", "He gave them authority to become children of God — to those who believe in his name. (John 1:12)", { g: "ἔδωκεν αὐτοῖς ἐξουσίαν τέκνα θεοῦ γενέσθαι, τοῖς πιστεύουσιν εἰς τὸ ὄνομα αὐτοῦ" }),
  Q("Q10", "Classify", "4.1", "Classify the underlined participle.", "Adverbial — concession: “ALTHOUGH he existed in the form of God.”", { g: "ὃς ἐν μορφῇ θεοῦ <u>ὑπάρχων</u> οὐχ ἁρπαγμὸν ἡγήσατο τὸ εἶναι ἴσα θεῷ (Phil 2:6)" }),
  Q("Q10", "Classify", "4.2", "Classify the underlined participle.", "Adverbial — means: “he emptied himself BY TAKING the form of a servant.”", { g: "ἀλλὰ ἑαυτὸν ἐκένωσεν μορφὴν δούλου <u>λαβών</u> (Phil 2:7)" }),
  Q("Q10", "Classify", "4.3", "Classify the underlined participle.", "Redundant (pleonastic) — “answering, Peter said” = “Peter answered.”", { g: "<u>ἀποκριθεὶς</u> δὲ ὁ Πέτρος εἶπεν αὐτῷ" }),
  Q("Q10", "Classify", "4.4", "Classify the underlined participle.", "Substantival — “the one who conquers will inherit these things.”", { g: "ὁ <u>νικῶν</u> κληρονομήσει ταῦτα" }),
  Q("Q10", "Extra credit", 1, "List as many “other verbal participles” categories as you can.", "Attendant circumstance · Periphrastic · Redundant (pleonastic) · Imperatival · Indirect discourse · Complementary · Genitive absolute"),
].map((c) => ({ ...c, id: `${c.src}|${c.sec}|${c.n ?? ""}|${c.g || c.p}` }));
})();
