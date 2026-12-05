// Questions from the textbook, by chapter (sent as photos of the pages).
// The answers are mine, not the book's. *word* = underlined in the book.
// Each verb: tense, aspect, fin (finite?), and for type B also telic + def (is the tense-form the default?).
// tools/build.mjs turns these into practice cards (Quizzes → Book ch. N) and Part 6/7 questions.
(() => {
const HOW = {
  A: "For each underlined verb:\n1. Tense-form (present, imperfect, aorist, perfect …).\n2. Aspect: present/imperfect = imperfective · aorist = perfective · perfect/pluperfect = stative.\n3. Say what that aspect does HERE: imperfective = in process / ongoing / vivid; perfective = the event as a whole; stative = the state left behind.",
  B: "For each underlined verb:\n1. Aspect and tense-form.\n2. Telic or atelic: does the action have a built-in end? (performance, punctual = telic; stative, activity = atelic).\n3. Default? Telic → aorist, atelic → present. Then check: lexical (is the verb locked to one form, like ἴδε, φέρε, or a verb of motion?) and context (prayers and narratives → aorist; epistles → present).",
};
const BOOK = [
  // ── Chapter 7: Verbal aspect ──
  { ch: 7, n: 1, type: "A", ref: "Mark 3:20", g: "καὶ *ἔρχεται* εἰς οἶκον· καὶ *συνέρχεται* πάλιν [ὁ] ὄχλος",
    tr: "And he comes home, and the crowd gathers again.",
    verbs: [
      { w: "ἔρχεται", tense: "present", aspect: "imperfective", fin: true, note: "A present in a past story (historical present): the scene is told as if in process before our eyes. Verb of motion, which favours the present." },
      { w: "συνέρχεται", tense: "present", aspect: "imperfective", fin: true, note: "Also a historical present: the crowd's gathering is pictured as happening now — vivid, and it opens a new scene." }] },
  { ch: 7, n: 2, type: "A", ref: "John 1:37", g: "καὶ *ἤκουσαν* οἱ δύο μαθηταὶ αὐτοῦ *λαλοῦντος* καὶ *ἠκολούθησαν* τῷ Ἰησοῦ",
    tr: "And the two disciples heard him speaking, and they followed Jesus.",
    verbs: [
      { w: "ἤκουσαν", tense: "aorist", aspect: "perfective", fin: true, note: "The hearing told as a whole event." },
      { w: "λαλοῦντος", tense: "present (participle)", aspect: "imperfective", fin: false, note: "John's speaking pictured in process — they heard him WHILE he was speaking." },
      { w: "ἠκολούθησαν", tense: "aorist", aspect: "perfective", fin: true, note: "The following told as a whole: the result of hearing. Two aorists move the story on; the participle fills in the background." }] },
  { ch: 7, n: 3, type: "A", ref: "John 3:32", g: "ὃ *ἑώρακεν* καὶ *ἤκουσεν* τοῦτο *μαρτυρεῖ*, καὶ τὴν μαρτυρίαν αὐτοῦ οὐδεὶς *λαμβάνει*",
    tr: "What he has seen and heard, to this he testifies, and no one receives his testimony.",
    verbs: [
      { w: "ἑώρακεν", tense: "perfect", aspect: "stative", fin: true, note: "The state left by seeing: he stands as an eyewitness." },
      { w: "ἤκουσεν", tense: "aorist", aspect: "perfective", fin: true, note: "The hearing as a whole. Next to ἑώρακεν it shows the author choosing aspect, not time — both happened in the past." },
      { w: "μαρτυρεῖ", tense: "present", aspect: "imperfective", fin: true, note: "His testifying is ongoing — what he keeps doing." },
      { w: "λαμβάνει", tense: "present", aspect: "imperfective", fin: true, note: "The ongoing (general) response: no one is accepting it." }] },
  { ch: 7, n: 4, type: "A", ref: "Matt 8:15", g: "καὶ *ἥψατο* τῆς χειρὸς αὐτῆς, καὶ *ἀφῆκεν* αὐτὴν ὁ πυρετός, καὶ *ἠγέρθη* καὶ *διηκόνει* αὐτῷ",
    tr: "And he touched her hand, and the fever left her, and she got up and began to serve him.",
    verbs: [
      { w: "ἥψατο", tense: "aorist", aspect: "perfective", fin: true, note: "A whole event — and a punctual (telic) verb, so the aorist is its natural home." },
      { w: "ἀφῆκεν", tense: "aorist", aspect: "perfective", fin: true, note: "The fever leaving, told as a whole." },
      { w: "ἠγέρθη", tense: "aorist", aspect: "perfective", fin: true, note: "Her getting up, told as a whole. Three aorists move the story quickly along." },
      { w: "διηκόνει", tense: "imperfect", aspect: "imperfective", fin: true, note: "The switch to the imperfect pictures her serving as ongoing (or beginning — “began to serve”): the story ends on the continuing result of the healing." }] },
  { ch: 7, n: 5, type: "A", ref: "Matt 3:5–6", g: "*ἐξεπορεύετο* πρὸς αὐτὸν Ἱεροσόλυμα καὶ πᾶσα ἡ Ἰουδαία … καὶ *ἐβαπτίζοντο* ἐν τῷ Ἰορδάνῃ ποταμῷ ὑπ᾽ αὐτοῦ *ἐξομολογούμενοι* τὰς ἁμαρτίας αὐτῶν",
    tr: "Jerusalem and all Judea were going out to him … and they were being baptized by him in the Jordan River, confessing their sins.",
    verbs: [
      { w: "ἐξεπορεύετο", tense: "imperfect", aspect: "imperfective", fin: true, note: "Crowds going out over a period of time — in process, repeated." },
      { w: "ἐβαπτίζοντο", tense: "imperfect", aspect: "imperfective", fin: true, note: "One after another they were being baptized — ongoing, repeated." },
      { w: "ἐξομολογούμενοι", tense: "present (participle)", aspect: "imperfective", fin: false, note: "The confessing goes on at the same time as the baptizing." }] },
  { ch: 7, n: 6, type: "B", ref: "Matt 2:13", g: "*παράλαβε* (aor act impv) τὸ παιδίον καὶ τὴν μητέρα αὐτοῦ καὶ *φεῦγε* (pres act impv) εἰς Αἴγυπτον",
    tr: "Take the child and his mother and flee to Egypt.",
    verbs: [
      { w: "παράλαβε", tense: "aorist (imperative)", aspect: "perfective", fin: true, telic: "telic", def: "yes", note: "Taking the child is a bounded action on one occasion → aorist is the default." },
      { w: "φεῦγε", tense: "present (imperative)", aspect: "imperfective", fin: true, telic: "atelic (activity — a verb of motion)", def: "yes", note: "Verbs of motion come in the present imperative (lexical determination), so the present is the default here even though it is one occasion." }] },
  { ch: 7, n: 7, type: "B", ref: "John 20:27", g: "*ἴδε* (aor mid impv) τὰς χεῖράς μου καὶ *φέρε* (pres mid impv) τὴν χεῖρά σου καὶ *βάλε* (aor mid impv) εἰς τὴν πλευράν μου",
    tr: "See my hands, and bring your hand and put it into my side.",
    verbs: [
      { w: "ἴδε", tense: "aorist (imperative)", aspect: "perfective", fin: true, telic: "not meaningful — the form is fixed", def: "yes", note: "ἴδε only comes in the aorist (lexical determination), so its tense-form tells you nothing." },
      { w: "φέρε", tense: "present (imperative)", aspect: "imperfective", fin: true, telic: "atelic (motion)", def: "yes", note: "φέρε is the usual imperative of φέρω, a verb of motion → present by lexical determination. Not stressing “keep bringing”." },
      { w: "βάλε", tense: "aorist (imperative)", aspect: "perfective", fin: true, telic: "telic", def: "yes", note: "Putting the hand in is a bounded act on one occasion → aorist, the default." }] },
  { ch: 7, n: 8, type: "B", ref: "John 19:15", g: "*ἐκραύγασαν* οὖν ἐκεῖνοι· *ἆρον* (aor act impv 2nd sg αἴρω) *ἆρον*, *σταύρωσον* (aor act impv 2nd sg σταυρόω) αὐτόν",
    tr: "So they shouted, “Take him away, take him away! Crucify him!”",
    verbs: [
      { w: "ἐκραύγασαν", tense: "aorist", aspect: "perfective", fin: true, telic: "telic (punctual — a shout)", def: "yes", note: "A narrative aorist: the shouting as a whole." },
      { w: "ἆρον", tense: "aorist (imperative)", aspect: "perfective", fin: true, telic: "telic", def: "yes", note: "A specific demand for one occasion → aorist, the default. Repeated for emphasis." },
      { w: "σταύρωσον", tense: "aorist (imperative)", aspect: "perfective", fin: true, telic: "telic (performance)", def: "yes", note: "A bounded act demanded once → aorist, the default." }] },
  { ch: 7, n: 9, type: "B", ref: "Col 3:12–13", g: "*ἐνδύσασθε* (aor mid impv) οὖν … σπλάγχνα οἰκτιρμοῦ χρηστότητα ταπεινοφροσύνην … *ἀνεχόμενοι* (pres mid ptc) ἀλλήλων καὶ *χαριζόμενοι* (pres mid ptc) ἑαυτοῖς",
    tr: "Put on, then, … a heart of compassion, kindness, humility … bearing with one another and forgiving each other.",
    verbs: [
      { w: "ἐνδύσασθε", tense: "aorist (imperative)", aspect: "perfective", fin: true, telic: "telic (performance — putting on clothes)", def: "yes for the verb; marked for the context", note: "A telic verb takes the aorist, so it is the default for the verb — though letters usually prefer the present, so it stands out a little here." },
      { w: "ἀνεχόμενοι", tense: "present (participle)", aspect: "imperfective", fin: false, telic: "atelic (activity)", def: "yes", note: "Bearing with one another is ongoing general behaviour → present, the default." },
      { w: "χαριζόμενοι", tense: "present (participle)", aspect: "imperfective", fin: false, telic: "atelic here (a way of life)", def: "yes", note: "Forgiving as a habit, not one act → present, the default for general behaviour in a letter." }] },
  { ch: 7, n: 10, type: "B", ref: "Phlm 22", g: "*ἑτοίμαζέ* (pres act impv) μοι ξενίαν",
    tr: "Prepare a guest room for me.",
    verbs: [
      { w: "ἑτοίμαζε", tense: "present (imperative)", aspect: "imperfective", fin: true, telic: "telic (performance — getting a room ready)", def: "no — by the verb; yes — by the context", note: "A telic, one-occasion command would normally be aorist. The present fits the contextual factor: epistles prefer the present imperative." }] },
];
// Short-answer questions from the chapter summary tables.
const DEFS = [
  { ch: 7, p: "Define the three aspects and name the tense-forms of each. (book summary)", a: "Imperfective — action viewed as in process, ongoing: present, imperfect.\nPerfective — action viewed as complete, as a whole: aorist.\nStative — a state of affairs resulting from a previous action: perfect, pluperfect." },
  { ch: 7, p: "Define the four verb types: performance, punctual, stative, activity. (book summary)", a: "Performance — bounded actions with perceived duration (telic).\nPunctual — bounded actions with little perceived duration (telic).\nStative — states and relationships (atelic).\nActivity — actions with no inherent termination (atelic).\nTelic verbs prefer the aorist; atelic verbs prefer the present/imperfect." },
  { ch: 7, p: "What is the difference between lexical determination and lexical influence? (book summary)", a: "Determination — the verb is limited to one tense-form (εἰμί, οἶδα = present; ἴδε, ἰδού = aorist) or almost always found in one (verbs of motion in the present).\nInfluence — the verb's meaning tilts its tense-form: verbs of specific commands prefer the aorist, verbs of general instruction prefer the present." },
  { ch: 7, p: "What are the grammatical and contextual factors for interpreting imperatives? (book summary)", a: "Grammatical — telic verbs (aorist) command or forbid an action on a specific occasion; atelic verbs (present) command or forbid a general behaviour.\nContextual — aorist imperatives are preferred in prayers and historical narratives; present imperatives in epistles (except 1 Peter)." },
  { ch: 7, p: "In ἐλύσαμεν, λελύκαμεν and λύομεν, which parts show time and which show aspect? (book summary)", a: "Time: the past-time indicator ε- (augment).\nAspect: the aspect prefix (reduplication λε-) and the aspect suffix (σ for perfective, κ for stative); no prefix or suffix = imperfective." },
];
window.BOOK = { HOW, ITEMS: BOOK, DEFS, INSTR: {
  A: "Identify the aspect and tense-form of the underlined verbs and comment on their interpretive significance.",
  B: "(1) Identify the aspect and tense-form, (2) telic or atelic (if possible), and (3) is the tense-form the default?",
} };
})();
