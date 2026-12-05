// Questions from the textbook, by chapter (sent as photos of the pages).
// The answers are mine, not the book's. *word* = underlined in the book.
// Each verb: tense, aspect, fin (finite?), and for type B also telic + def (is the tense-form the default?).
// tools/build.mjs turns these into practice cards (Quizzes → Book ch. N) and Part 6/7 questions.
(() => {
// Uses of the tense-forms, from the ch. 8–9 summary tables (book definitions; “spot it” tips are mine).
const USES = {
  "pres-progressive": { name: "Progressive present", eli5: "An action that is in progress or ongoing.", spotIt: "Translate “is …-ing”: ἀπολλύμεθα “we are perishing” (Matt 8:25)." },
  "pres-durative": { name: "Durative present", eli5: "An action that began in the past and continues into the present.", spotIt: "A time phrase reaching back (“from the beginning”, “three days already”); translate “has been …-ing” (1 John 3:8)." },
  "pres-iterative": { name: "Iterative present", eli5: "An action performed repeatedly, regularly, or customarily.", spotIt: "Words like πολλάκις, “often”, “every …”: πολλάκις πίπτει (Matt 17:15)." },
  "pres-gnomic": { name: "Gnomic present", eli5: "A statement that is timeless, universal, or generally true.", spotIt: "Proverb or rule about God / people in general: ἱλαρὸν δότην ἀγαπᾷ ὁ θεός (2 Cor 9:7)." },
  "pres-instantaneous": { name: "Instantaneous present", eli5: "An action done instantaneously, usually by the very fact that it is spoken.", spotIt: "Saying it does it: Καίσαρα ἐπικαλοῦμαι “I appeal to Caesar” (Acts 25:11)." },
  "pres-historical": { name: "Historical present", eli5: "A past event told with a present for vividness or to give it literary prominence.", spotIt: "A present verb in the middle of a past narrative (often λέγει, ἔρχεται); translate as past." },
  "pres-tendential": { name: "Tendential present", eli5: "An action begun, attempted, or proposed, but not completed.", spotIt: "Translate “trying to”: δικαιοῦσθε “you who are trying to be justified” (Gal 5:4)." },
  "pres-futuristic": { name: "Futuristic present", eli5: "An action that will occur in the future (often adds vividness or certainty).", spotIt: "A present for something clearly still to come: μετὰ τρεῖς ἡμέρας ἐγείρομαι (Matt 27:63)." },
  "pres-perfective": { name: "Perfective present", eli5: "Emphasizes the present state of a past action.", spotIt: "Verbs like ἀπέχω, ἥκω: ἀπέχουσιν τὸν μισθόν “they have received their reward” (Matt 6:2)." },
  "impf-progressive": { name: "Progressive imperfect", eli5: "An action in the past that is in progress from the author’s point of view.", spotIt: "Translate “was …-ing”: ἔβαλλον “were putting in” (Mark 12:41)." },
  "impf-inceptive": { name: "Inceptive imperfect", eli5: "Emphasizes the beginning of an action (or state).", spotIt: "Translate “began to”: περιεπάτει “began to walk” (Acts 3:8)." },
  "impf-iterative": { name: "Iterative imperfect", eli5: "Repeated or customary action in the past.", spotIt: "Translate “kept …-ing / used to”: ἐδίδου “kept giving” (Mark 6:41)." },
  "impf-tendential": { name: "Tendential imperfect", eli5: "An action begun, attempted, or proposed, but not completed.", spotIt: "Translate “tried to”: ἐπόρθουν “tried to destroy it” (Gal 1:13)." },
  "fut-predictive": { name: "Predictive future", eli5: "A future event is predicted.", spotIt: "Plain “will”: βαπτίσει “he will baptize” (Mark 1:8)." },
  "fut-imperatival": { name: "Imperatival future", eli5: "The future expresses a command.", spotIt: "“You shall …”: ἅγιοι ἔσεσθε (1 Pet 1:16)." },
  "fut-deliberative": { name: "Deliberative future", eli5: "A question (real or rhetorical) is asked.", spotIt: "Future in a question: πῶς ἔτι ζήσομεν ἐν αὐτῇ; (Rom 6:2)." },
  "fut-gnomic": { name: "Gnomic future", eli5: "Expresses a timeless truth.", spotIt: "General rule in the future: μόλις … τις ἀποθανεῖται (Rom 5:7)." },
  "fut-progressive": { name: "Progressive future", eli5: "An action already being done will continue into the future.", spotIt: "Often the same verb first in the present, then the future: χαίρω … χαρήσομαι (Phil 1:18)." },
  "aor-constative": { name: "Constative aorist", eli5: "An action portrayed in its entirety, without regard to its beginning or end or how long it took.", spotIt: "The default aorist — even long or repeated actions summed up: ἐβασίλευσεν ὁ θάνατος (Rom 5:14)." },
  "aor-inceptive": { name: "Inceptive aorist", eli5: "Emphasizes the beginning of an action or a state.", spotIt: "Translate “began to / became / came to”: ἐπτώχευσεν “he became poor” (2 Cor 8:9)." },
  "aor-culminative": { name: "Culminative aorist", eli5: "Emphasizes the cessation (end) of an action or state.", spotIt: "Verbs of effort or process; often English “have …”: ἔμαθον “I have learned” (Phil 4:11)." },
  "aor-gnomic": { name: "Gnomic aorist", eli5: "A statement that is timeless, universal, or generally true.", spotIt: "A proverb; translate with an English present: ἐδικαιώθη ἡ σοφία “wisdom is vindicated” (Luke 7:35)." },
  "aor-epistolary": { name: "Epistolary aorist", eli5: "The letter-writer writes from the readers’ point of view, so uses the aorist instead of the expected present.", spotIt: "“I wrote / I sent” in a letter about this letter or its carrier: ἔγραψα (Phlm 19), ἔπεμψα (Eph 6:22)." },
  "aor-futuristic": { name: "Futuristic aorist", eli5: "An event not yet taken place described as if it had already occurred (stresses certainty).", spotIt: "Aorist in the “then” part of a condition or a promise: ἦλθεν κύριος “the Lord comes” (Jude 14)." },
  "aor-dramatic": { name: "Dramatic aorist", eli5: "Refers to an event that has just occurred, with present consequences.", spotIt: "Look for ἄρτι / νῦν: ἄρτι ἐτελεύτησεν “has just died” (Matt 9:18)." },
  "perf-intensive": { name: "Intensive perfect", eli5: "Emphasizes the present state brought about by a past action.", spotIt: "Translate with an English present: ἀφέωνται “your sins are forgiven” (Luke 5:20)." },
  "perf-consummative": { name: "Consummative perfect", eli5: "Emphasizes the completed action that brought about the resulting state.", spotIt: "Often transitive; translate “have …”: ἠγώνισμαι “I have fought” (2 Tim 4:7)." },
  "perf-dramatic": { name: "Dramatic perfect", eli5: "Vividly portrays a past event or state of affairs (like a historical present).", spotIt: "Perfect in narrative; translate as simple past: πέπρακεν “he sold” (Matt 13:46)." },
  "perf-present-state": { name: "Present state perfect", eli5: "Certain verbs lost their perfect sense and convey a present meaning.", spotIt: "οἶδα, ἕστηκα, πέποιθα, μέμνημαι: οἶδας “you know” (Luke 18:20)." },
  "perf-gnomic": { name: "Gnomic perfect", eli5: "Communicates a customary or general truth.", spotIt: "General rule: ὁ μὴ πιστεύων ἤδη κέκριται (John 3:18)." },
  "perf-iterative": { name: "Iterative perfect", eli5: "The action of the verb occurred at intervals.", spotIt: "Often with πώποτε, mostly in John: θεὸν οὐδεὶς ἑώρακεν πώποτε (John 1:18)." },
  "plpf-intensive": { name: "Intensive pluperfect", eli5: "Emphasizes the (past) results brought about by a past action.", spotIt: "Translate as simple past state: πεπιστεύκεισαν “they had believed” (Acts 14:23)." },
  "plpf-consummative": { name: "Consummative pluperfect", eli5: "Emphasizes the completion of a past action.", spotIt: "Translate “had …”: ἀπεληλύθεισαν “had gone” (John 4:8)." },
  "plpf-past-state": { name: "Past state pluperfect", eli5: "Certain verbs that convey a past state with no antecedent action.", spotIt: "οἶδα, ἵστημι, εἴωθα, πείθω, παρίστημι: ᾔδεισαν “they knew” (Mark 1:34)." },
};
const HOW = {
  A: "For each underlined verb:\n1. Tense-form (present, imperfect, aorist, perfect …).\n2. Aspect: present/imperfect = imperfective · aorist = perfective · perfect/pluperfect = stative.\n3. Say what that aspect does HERE: imperfective = in process / ongoing / vivid; perfective = the event as a whole; stative = the state left behind.",
  C: "For each underlined verb:\n1. Parse it: tense · voice · mood · person · number · lexical form.\n2. The tense-form gives the menu of uses (see the summary tables).\n3. Pick the use from the clues: past story told in the present → historical present · πολλάκις / habit → iterative · “tried to” → tendential · “began to / became” → inceptive · a question in the future → deliberative · future used as a command → imperatival · a proverb or always-true statement → gnomic · ἄρτι / νῦν with an aorist → dramatic · a letter-writer’s “I wrote / I sent” → epistolary · aorist in a “then” clause about the future → futuristic · οἶδα, ἕστηκα, πέποιθα → present (or past) state · perfect stressing the state now → intensive, stressing the deed done → consummative.",
  P: "For each underlined participle:\n1. Parse it: tense · voice · participle · case · number · gender · lexical form.\n2. Article in front? → adjectival: with a noun = attributive (“that / who …”), no noun = substantival (“the one who …”).\n3. No article → adverbial. Try the little words: when / while / after (temporal) · how — attitude (manner) · by (means) · because (cause) · if (condition) · although (concession) · in order to (purpose — present or future ptc after the verb) · with the result that (result — present ptc after the verb).\n4. Special ones: genitive noun + genitive ptc, usually first = genitive absolute · aorist ptc before an aorist main verb = attendant circumstance (“go and …”) · ἀποκριθείς / λέγων with a verb of saying = pleonastic · εἰμί + ptc = periphrastic · after παύομαι / τελέω = complementary · accusative ptc after a verb of seeing / hearing = indirect discourse · a ptc standing alone as a command = imperatival.",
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
  // ── Chapter 8: Present, imperfect, future indicative ──
  { ch: 8, n: 1, type: "C", ref: "Matt 26:63", g: "ὁ δὲ Ἰησοῦς *ἐσιώπα*", tr: "But Jesus kept silent.",
    verbs: [{ w: "ἐσιώπα", parse: "imperfect active indicative 3rd singular, from σιωπάω", tense: "imperfect", use: "Progressive imperfect", k: "impf-progressive", note: "His silence is pictured as going on while the questions keep coming: “was keeping silent”." }] },
  { ch: 8, n: 2, type: "C", ref: "Mark 1:12", g: "καὶ εὐθὺς τὸ πνεῦμα αὐτὸν *ἐκβάλλει* εἰς τὴν ἔρημον", tr: "And immediately the Spirit drove him out into the wilderness.",
    verbs: [{ w: "ἐκβάλλει", parse: "present active indicative 3rd singular, from ἐκβάλλω", tense: "present", use: "Historical present", k: "pres-historical", note: "A past event in a story told with a present: vivid, and it opens a new scene. Translate as past: “drove him out”." }] },
  { ch: 8, n: 3, type: "C", ref: "Mark 14:35", g: "καὶ προελθὼν μικρὸν ἔπιπτεν ἐπὶ τῆς γῆς καὶ *προσηύχετο*", tr: "And going a little farther, he fell on the ground and began to pray.",
    verbs: [{ w: "προσηύχετο", parse: "imperfect middle indicative 3rd singular, from προσεύχομαι", tense: "imperfect", use: "Inceptive imperfect", k: "impf-inceptive", note: "He falls down and starts praying — the start of an action that goes on (v. 36 gives the prayer). Progressive (“was praying”) is also defensible." }] },
  { ch: 8, n: 4, type: "C", ref: "John 14:18", g: "οὐκ *ἀφήσω* ὑμᾶς ὀρφανούς, *ἔρχομαι* πρὸς ὑμᾶς", tr: "I will not leave you as orphans; I am coming to you.",
    verbs: [
      { w: "ἀφήσω", parse: "future active indicative 1st singular, from ἀφίημι", tense: "future", use: "Predictive future", k: "fut-predictive", note: "A plain prediction / promise about the future." },
      { w: "ἔρχομαι", parse: "present middle indicative 1st singular, from ἔρχομαι", tense: "present", use: "Futuristic present", k: "pres-futuristic", note: "Present form, future event (his return) — the present makes it vivid and certain: “I will come”." }] },
  { ch: 8, n: 5, type: "C", ref: "Rom 3:6", g: "πῶς *κρινεῖ* ὁ θεὸς τὸν κόσμον;", tr: "How will God judge the world?",
    verbs: [{ w: "κρινεῖ", parse: "future active indicative 3rd singular, from κρίνω", tense: "future", use: "Deliberative future", k: "fut-deliberative", note: "A (rhetorical) question asked with a future: “how could God judge …?”" }] },
  { ch: 8, n: 6, type: "C", ref: "Matt 3:13–14", g: "*παραγίνεται* ὁ Ἰησοῦς … πρὸς τὸν Ἰωάννην τοῦ βαπτισθῆναι ὑπ᾽ αὐτοῦ. ὁ δὲ Ἰωάννης *διεκώλυεν* αὐτόν", tr: "Jesus came … to John to be baptized by him. But John tried to prevent him.",
    verbs: [
      { w: "παραγίνεται", parse: "present middle indicative 3rd singular, from παραγίνομαι", tense: "present", use: "Historical present", k: "pres-historical", note: "Past event told in the present to open the scene: “Jesus came”." },
      { w: "διεκώλυεν", parse: "imperfect active indicative 3rd singular, from διακωλύω", tense: "imperfect", use: "Tendential imperfect", k: "impf-tendential", note: "John tried to stop him but did not succeed (v. 15): “was trying to prevent”." }] },
  { ch: 8, n: 7, type: "C", ref: "Jas 1:13", g: "ὁ γὰρ θεὸς ἀπείραστός *ἐστιν* κακῶν, *πειράζει* δὲ αὐτὸς οὐδένα", tr: "For God cannot be tempted by evil, and he himself tempts no one.",
    verbs: [
      { w: "ἐστιν", parse: "present active indicative 3rd singular, from εἰμί", tense: "present", use: "Gnomic present", k: "pres-gnomic", note: "A timeless truth about God." },
      { w: "πειράζει", parse: "present active indicative 3rd singular, from πειράζω", tense: "present", use: "Gnomic present", k: "pres-gnomic", note: "Also always true: God never tempts anyone." }] },
  { ch: 8, n: 8, type: "C", ref: "Matt 5:48", g: "*ἔσεσθε* οὖν ὑμεῖς τέλειοι ὡς ὁ πατὴρ ὑμῶν ὁ οὐράνιος τέλειός ἐστιν", tr: "You therefore must be perfect, as your heavenly Father is perfect.",
    verbs: [{ w: "ἔσεσθε", parse: "future middle indicative 2nd plural, from εἰμί", tense: "future", use: "Imperatival future", k: "fut-imperatival", note: "A future used as a command: “you shall be / be perfect”." }] },
  { ch: 8, n: 9, type: "C", ref: "Mark 4:33", g: "καὶ τοιαύταις παραβολαῖς πολλαῖς *ἐλάλει* αὐτοῖς τὸν λόγον", tr: "With many such parables he used to speak the word to them.",
    verbs: [{ w: "ἐλάλει", parse: "imperfect active indicative 3rd singular, from λαλέω", tense: "imperfect", use: "Iterative (customary) imperfect", k: "impf-iterative", note: "“Many parables”: his habit, repeated many times — “he used to speak”." }] },
  { ch: 8, n: 10, type: "C", ref: "Mark 8:2", g: "*σπλαγχνίζομαι* ἐπὶ τὸν ὄχλον, ὅτι ἤδη ἡμέραι τρεῖς *προσμένουσιν* μοι καὶ οὐκ *ἔχουσιν* τί φάγωσιν", tr: "I have compassion on the crowd, because they have been with me now three days and have nothing to eat.",
    verbs: [
      { w: "σπλαγχνίζομαι", parse: "present middle indicative 1st singular, from σπλαγχνίζομαι", tense: "present", use: "Progressive present", k: "pres-progressive", note: "What he feels right now, in progress." },
      { w: "προσμένουσιν", parse: "present active indicative 3rd plural, from προσμένω", tense: "present", use: "Durative present", k: "pres-durative", note: "“Already three days”: began in the past and is still going on — translate “have been with me”." },
      { w: "ἔχουσιν", parse: "present active indicative 3rd plural, from ἔχω", tense: "present", use: "Progressive present", k: "pres-progressive", note: "Their present situation: they have nothing to eat now." }] },

  // ── Chapter 9: Aorist, perfect, pluperfect indicative ──
  { ch: 9, n: 1, type: "C", ref: "John 15:6, 8", g: "ἐὰν μή τις μένῃ ἐν ἐμοί, *ἐβλήθη* ἔξω … ἐν τούτῳ *ἐδοξάσθη* ὁ πατήρ μου", tr: "If anyone does not remain in me, he is thrown out … By this my Father is glorified.",
    verbs: [
      { w: "ἐβλήθη", parse: "aorist passive indicative 3rd singular, from βάλλω", tense: "aorist", use: "Futuristic aorist", k: "aor-futuristic", note: "In the “then” part of a condition, so it has not happened yet; the aorist pictures it as already certain." },
      { w: "ἐδοξάσθη", parse: "aorist passive indicative 3rd singular, from δοξάζω", tense: "aorist", use: "Futuristic aorist", k: "aor-futuristic", note: "Points ahead to “that you bear much fruit”: “my Father will be glorified”." }] },
  { ch: 9, n: 2, type: "C", ref: "Acts 4:10", g: "Ἰησοῦ Χριστοῦ … ὃν ὁ θεὸς ἤγειρεν ἐκ νεκρῶν, ἐν τούτῳ οὗτος *παρέστηκεν* ἐνώπιον ὑμῶν ὑγιής", tr: "Jesus Christ … whom God raised from the dead — by him this man stands before you healthy.",
    verbs: [{ w: "παρέστηκεν", parse: "perfect active indicative 3rd singular, from παρίστημι", tense: "perfect", use: "Present state perfect", k: "perf-present-state", note: "ἵστημι-family perfect = a present state with no stress on a past act: “stands”. (Intensive is also arguable.)" }] },
  { ch: 9, n: 3, type: "C", ref: "Col 4:7–8", g: "Τύχικος … ὃν *ἔπεμψα* πρὸς ὑμᾶς", tr: "Tychicus … whom I am sending to you.",
    verbs: [{ w: "ἔπεμψα", parse: "aorist active indicative 1st singular, from πέμπω", tense: "aorist", use: "Epistolary aorist", k: "aor-epistolary", note: "Tychicus carries the letter: when the Colossians read it, the sending is past. Translate “I am sending”." }] },
  { ch: 9, n: 4, type: "C", ref: "1 John 4:12", g: "θεὸν οὐδεὶς πώποτε *τεθέαται*", tr: "No one has ever seen God.",
    verbs: [{ w: "τεθέαται", parse: "perfect middle indicative 3rd singular, from θεάομαι", tense: "perfect", use: "Iterative perfect", k: "perf-iterative", note: "“Ever” (πώποτε): at no time, on any occasion — like ἑώρακεν πώποτε in John 1:18." }] },
  { ch: 9, n: 5, type: "C", ref: "Rev 20:4", g: "καὶ *ἔζησαν* καὶ *ἐβασίλευσαν* μετὰ τοῦ Χριστοῦ χίλια ἔτη", tr: "And they came to life and reigned with Christ for a thousand years.",
    verbs: [
      { w: "ἔζησαν", parse: "aorist active indicative 3rd plural, from ζάω", tense: "aorist", use: "Inceptive aorist", k: "aor-inceptive", note: "They were dead; this is the start of a new state: “came to life” (cf. Rev 2:8)." },
      { w: "ἐβασίλευσαν", parse: "aorist active indicative 3rd plural, from βασιλεύω", tense: "aorist", use: "Constative aorist", k: "aor-constative", note: "A thousand years of reigning summed up as one whole — like Rom 5:14. (Inceptive “began to reign” is possible.)" }] },
  { ch: 9, n: 6, type: "C", ref: "1 John 4:1", g: "πολλοὶ ψευδοπροφῆται *ἐξεληλύθασιν* εἰς τὸν κόσμον", tr: "Many false prophets have gone out into the world.",
    verbs: [{ w: "ἐξεληλύθασιν", parse: "perfect active indicative 3rd plural, from ἐξέρχομαι", tense: "perfect", use: "Intensive perfect", k: "perf-intensive", note: "The point is the present state: they are out there in the world now, so test the spirits." }] },
  { ch: 9, n: 7, type: "C", ref: "Matt 12:46", g: "Ἔτι αὐτοῦ λαλοῦντος τοῖς ὄχλοις ἰδοὺ ἡ μήτηρ καὶ οἱ ἀδελφοὶ αὐτοῦ *εἱστήκεισαν* ἔξω", tr: "While he was still speaking to the crowds, his mother and brothers were standing outside.",
    verbs: [{ w: "εἱστήκεισαν", parse: "pluperfect active indicative 3rd plural, from ἵστημι", tense: "pluperfect", use: "Past state pluperfect", k: "plpf-past-state", note: "ἵστημι pluperfect: just a state in the past, “were standing” — the book’s own example." }] },
  { ch: 9, n: 8, type: "C", ref: "1 Cor 7:39", g: "γυνὴ *δέδεται* ἐφ᾽ ὅσον χρόνον ζῇ ὁ ἀνὴρ αὐτῆς", tr: "A wife is bound as long as her husband lives.",
    verbs: [{ w: "δέδεται", parse: "perfect passive indicative 3rd singular, from δέω", tense: "perfect", use: "Gnomic perfect", k: "perf-gnomic", note: "A general rule true of any wife — the book’s own example." }] },
  { ch: 9, n: 9, type: "C", ref: "Luke 8:2", g: "Μαρία ἡ καλουμένη Μαγδαληνή, ἀφ᾽ ἧς δαιμόνια ἑπτὰ *ἐξεληλύθει*", tr: "Mary called Magdalene, from whom seven demons had gone out.",
    verbs: [{ w: "ἐξεληλύθει", parse: "pluperfect active indicative 3rd singular, from ἐξέρχομαι", tense: "pluperfect", use: "Consummative pluperfect", k: "plpf-consummative", note: "An event before the story’s past: the demons “had gone out”. Stresses the completed act (translate with “had”)." }] },
  { ch: 9, n: 10, type: "C", ref: "John 1:14", g: "ὁ λόγος σὰρξ *ἐγένετο* καὶ *ἐσκήνωσεν* ἐν ἡμῖν", tr: "The Word became flesh and dwelt among us.",
    verbs: [
      { w: "ἐγένετο", parse: "aorist middle indicative 3rd singular, from γίνομαι", tense: "aorist", use: "Inceptive aorist", k: "aor-inceptive", note: "Entry into a new state: “became” flesh." },
      { w: "ἐσκήνωσεν", parse: "aorist active indicative 3rd singular, from σκηνόω", tense: "aorist", use: "Constative aorist", k: "aor-constative", note: "His whole earthly life among us summed up as one event: “dwelt”." }] },

  // ── Chapter 10: Participles ──
  { ch: 10, n: 1, type: "P", ref: "Matt 14:5", g: "καὶ *θέλων* αὐτὸν ἀποκτεῖναι ἐφοβήθη τὸν ὄχλον, ὅτι ὡς προφήτην αὐτὸν εἶχον", tr: "And although he wanted to kill him, he feared the crowd, because they held him to be a prophet.",
    verbs: [{ w: "θέλων", parse: "present active participle nominative masculine singular, from θέλω", tense: "present", use: "Adverbial — concession", k: "concession", note: "He wanted to kill John, yet he held back: “although he wanted”." }] },
  { ch: 10, n: 2, type: "P", ref: "Matt 19:22", g: "*ἀκούσας* δὲ ὁ νεανίσκος τὸν λόγον ἀπῆλθεν *λυπούμενος*· ἦν γὰρ *ἔχων* κτήματα πολλά", tr: "When the young man heard this, he went away grieving, for he had many possessions.",
    verbs: [
      { w: "ἀκούσας", parse: "aorist active participle nominative masculine singular, from ἀκούω", tense: "aorist", use: "Adverbial — temporal", k: "temporal", note: "Aorist ptc before the main verb: “when / after he heard”." },
      { w: "λυπούμενος", parse: "present passive participle nominative masculine singular, from λυπέω", tense: "present", use: "Adverbial — manner", k: "manner", note: "How he went away — his emotion: “grieving” (the book’s own example)." },
      { w: "ἔχων", parse: "present active participle nominative masculine singular, from ἔχω", tense: "present", use: "Periphrastic (imperfect)", k: "periphrastic", note: "ἦν + present participle = imperfect periphrastic: “he was having / had”." }] },
  { ch: 10, n: 3, type: "P", ref: "Matt 21:23", g: "καὶ *ἐλθόντος* αὐτοῦ εἰς τὸ ἱερὸν προσῆλθον αὐτῷ *διδάσκοντι* οἱ ἀρχιερεῖς καὶ οἱ πρεσβύτεροι τοῦ λαοῦ", tr: "When he entered the temple, the chief priests and the elders of the people came to him as he was teaching.",
    verbs: [
      { w: "ἐλθόντος", parse: "aorist active participle genitive masculine singular, from ἔρχομαι", tense: "aorist", use: "Genitive absolute (temporal)", k: "genitive absolute", note: "Genitive ptc + genitive subject (αὐτοῦ) at the start, different subject from the main verb: “when he had entered”." },
      { w: "διδάσκοντι", parse: "present active participle dative masculine singular, from διδάσκω", tense: "present", use: "Adverbial — temporal", k: "temporal", note: "Agrees with αὐτῷ, no article: “while he was teaching”." }] },
  { ch: 10, n: 4, type: "P", ref: "Matt 16:16", g: "*ἀποκριθείς* δὲ Σίμων Πέτρος εἶπεν· σὺ εἶ ὁ χριστὸς ὁ υἱὸς τοῦ θεοῦ τοῦ *ζῶντος*", tr: "Simon Peter answered, “You are the Christ, the Son of the living God.”",
    verbs: [
      { w: "ἀποκριθείς", parse: "aorist passive participle nominative masculine singular, from ἀποκρίνομαι", tense: "aorist", use: "Pleonastic", k: "redundant", note: "ἀποκριθείς + εἶπεν: two words for one idea — translate once, “answered”." },
      { w: "ζῶντος", parse: "present active participle genitive masculine singular, from ζάω", tense: "present", use: "Attributive", k: "attributive", note: "τοῦ θεοῦ τοῦ ζῶντος: article + ptc agreeing with θεοῦ — “the living God / God who lives”." }] },
  { ch: 10, n: 5, type: "P", ref: "Matt 27:49", g: "οἱ δὲ λοιποὶ ἔλεγον, Ἄφες ἴδωμεν εἰ ἔρχεται Ἠλίας *σώσων* αὐτόν", tr: "But the others said, “Wait, let us see whether Elijah comes to save him.”",
    verbs: [{ w: "σώσων", parse: "future active participle nominative masculine singular, from σῴζω", tense: "future", use: "Adverbial — purpose", k: "purpose", note: "Future participle after the main verb = purpose (every future adverbial ptc is): “to save him”." }] },
  { ch: 10, n: 6, type: "P", ref: "Matt 28:19–20", g: "*πορευθέντες* οὖν μαθητεύσατε πάντα τὰ ἔθνη, *βαπτίζοντες* αὐτοὺς εἰς τὸ ὄνομα τοῦ πατρὸς καὶ τοῦ υἱοῦ καὶ τοῦ ἁγίου πνεύματος, *διδάσκοντες* αὐτοὺς τηρεῖν πάντα ὅσα ἐνετειλάμην ὑμῖν", tr: "Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, teaching them to observe all that I have commanded you.",
    verbs: [
      { w: "πορευθέντες", parse: "aorist passive participle nominative masculine plural, from πορεύομαι", tense: "aorist", use: "Attendant circumstance", k: "attendant", note: "Aorist ptc before an aorist imperative: takes on the command — “Go and …”." },
      { w: "βαπτίζοντες", parse: "present active participle nominative masculine plural, from βαπτίζω", tense: "present", use: "Adverbial — means", k: "means", note: "After the main verb, says how disciples are made: “by baptizing”. (Some call it manner.)" },
      { w: "διδάσκοντες", parse: "present active participle nominative masculine plural, from διδάσκω", tense: "present", use: "Adverbial — means", k: "means", note: "Same as βαπτίζοντες: “by teaching them”." }] },
  { ch: 10, n: 7, type: "P", ref: "Luke 9:25", g: "τί γὰρ ὠφελεῖται ἄνθρωπος *κερδήσας* τὸν κόσμον ὅλον ἑαυτὸν δὲ *ἀπολέσας* ἢ *ζημιωθείς*;", tr: "For what does it profit a man if he gains the whole world but loses or forfeits himself?",
    verbs: [
      { w: "κερδήσας", parse: "aorist active participle nominative masculine singular, from κερδαίνω", tense: "aorist", use: "Adverbial — condition", k: "condition", note: "“If he gains” — the book’s own example." },
      { w: "ἀπολέσας", parse: "aorist active participle nominative masculine singular, from ἀπόλλυμι", tense: "aorist", use: "Adverbial — condition", k: "condition", note: "Part of the same “if” clause: “but loses himself”." },
      { w: "ζημιωθείς", parse: "aorist passive participle nominative masculine singular, from ζημιόω", tense: "aorist", use: "Adverbial — condition", k: "condition", note: "“or forfeits (is penalised of) himself” — still the “if” clause." }] },
  { ch: 10, n: 8, type: "P", ref: "Rom 6:6", g: "τοῦτο *γινώσκοντες* ὅτι ὁ παλαιὸς ἡμῶν ἄνθρωπος συνεσταυρώθη", tr: "Because we know this, that our old self was crucified with him.",
    verbs: [{ w: "γινώσκοντες", parse: "present active participle nominative masculine plural, from γινώσκω", tense: "present", use: "Adverbial — cause", k: "cause", note: "Gives the grounds for not serving sin (v. 6b): “because / since we know”." }] },
  { ch: 10, n: 9, type: "P", ref: "Matt 7:13", g: "πλατεῖα ἡ πύλη καὶ εὐρύχωρος ἡ ὁδὸς ἡ *ἀπάγουσα* εἰς τὴν ἀπώλειαν καὶ πολλοί εἰσιν οἱ *εἰσερχόμενοι* δι᾽ αὐτῆς", tr: "Wide is the gate and broad is the road that leads to destruction, and many are those who enter through it.",
    verbs: [
      { w: "ἀπάγουσα", parse: "present active participle nominative feminine singular, from ἀπάγω", tense: "present", use: "Attributive", k: "attributive", note: "ἡ ὁδὸς ἡ ἀπάγουσα: article + ptc after the noun — “the road that leads”." },
      { w: "εἰσερχόμενοι", parse: "present middle participle nominative masculine plural, from εἰσέρχομαι", tense: "present", use: "Substantival", k: "substantival", note: "οἱ εἰσερχόμενοι with no noun: “those who enter”." }] },
  { ch: 10, n: 10, type: "P", ref: "Luke 4:15", g: "αὐτὸς ἐδίδασκεν ἐν ταῖς συναγωγαῖς αὐτῶν *δοξαζόμενος* ὑπὸ πάντων", tr: "He was teaching in their synagogues, being glorified by all.",
    verbs: [{ w: "δοξαζόμενος", parse: "present passive participle nominative masculine singular, from δοξάζω", tense: "present", use: "Adverbial — result", k: "result", note: "Present ptc after the main verb giving what came of his teaching: “and as a result was praised by all”. (Manner / attendant also argued.)" }] },
];
// Short-answer questions from the chapter summary tables.
const DEFS = [
  { ch: 7, p: "Define the three aspects and name the tense-forms of each. (book summary)", a: "Imperfective — action viewed as in process, ongoing: present, imperfect.\nPerfective — action viewed as complete, as a whole: aorist.\nStative — a state of affairs resulting from a previous action: perfect, pluperfect." },
  { ch: 7, p: "Define the four verb types: performance, punctual, stative, activity. (book summary)", a: "Performance — bounded actions with perceived duration (telic).\nPunctual — bounded actions with little perceived duration (telic).\nStative — states and relationships (atelic).\nActivity — actions with no inherent termination (atelic).\nTelic verbs prefer the aorist; atelic verbs prefer the present/imperfect." },
  { ch: 7, p: "What is the difference between lexical determination and lexical influence? (book summary)", a: "Determination — the verb is limited to one tense-form (εἰμί, οἶδα = present; ἴδε, ἰδού = aorist) or almost always found in one (verbs of motion in the present).\nInfluence — the verb's meaning tilts its tense-form: verbs of specific commands prefer the aorist, verbs of general instruction prefer the present." },
  { ch: 7, p: "What are the grammatical and contextual factors for interpreting imperatives? (book summary)", a: "Grammatical — telic verbs (aorist) command or forbid an action on a specific occasion; atelic verbs (present) command or forbid a general behaviour.\nContextual — aorist imperatives are preferred in prayers and historical narratives; present imperatives in epistles (except 1 Peter)." },
  { ch: 7, p: "In ἐλύσαμεν, λελύκαμεν and λύομεν, which parts show time and which show aspect? (book summary)", a: "Time: the past-time indicator ε- (augment).\nAspect: the aspect prefix (reduplication λε-) and the aspect suffix (σ for perfective, κ for stative); no prefix or suffix = imperfective." },
  { ch: 8, p: "List and define the uses of the present indicative. (book summary)", a: "Progressive — in progress now.\nDurative — began in the past, still going on.\nIterative — repeated / customary.\nGnomic — timeless, generally true.\nInstantaneous — done by saying it.\nHistorical — past event told in the present for vividness.\nTendential — attempted, not completed.\nFuturistic — future event (vivid / certain).\nPerfective — present state of a past action." },
  { ch: 8, p: "List and define the uses of the imperfect indicative. (book summary)", a: "Progressive — in progress in the past.\nInceptive — the beginning of an action (“began to”).\nIterative — repeated or customary in the past.\nTendential — attempted but not completed (“tried to”)." },
  { ch: 8, p: "List and define the uses of the future indicative. (book summary)", a: "Predictive — a future event is predicted.\nImperatival — expresses a command.\nDeliberative — a (real or rhetorical) question.\nGnomic — a timeless truth.\nProgressive — an action already going on will continue." },
  { ch: 9, p: "List and define the uses of the aorist indicative. (book summary)", a: "Constative — the action as a whole.\nInceptive — the beginning of an action or state.\nCulminative — the end / cessation of an action.\nGnomic — timeless truth.\nEpistolary — writer takes the readers’ viewpoint (“I wrote / sent” = I am writing / sending).\nFuturistic — future event pictured as already done.\nDramatic — something that just happened, with present results." },
  { ch: 9, p: "List and define the uses of the perfect indicative. (book summary)", a: "Intensive — the present state resulting from a past action.\nConsummative — the completed action that brought the state.\nDramatic — vividly portrays a past event.\nPresent state — verbs like οἶδα, ἕστηκα with a present meaning.\nGnomic — a general truth.\nIterative — the action occurred at intervals." },
  { ch: 9, p: "List and define the uses of the pluperfect indicative. (book summary)", a: "Intensive — the (past) results of a past action.\nConsummative — the completion of a past action.\nPast state — verbs like οἶδα, ἵστημι: a past state with no prior action." },
  { ch: 10, p: "Name and define the adjectival and adverbial uses of the participle. (book summary)", a: "Adjectival: attributive — modifies a noun, agrees with it, usually has the article; substantival — article, no noun, acts as a noun.\nAdverbial: temporal (aorist = after, present = while), means (by), manner (how — attitude), cause (because), condition (if), concession (although), purpose (in order to), result (with the result that)." },
  { ch: 10, p: "Name and define the other verbal uses of the participle. (book summary)", a: "Attendant circumstance — coordinate with the main verb, takes its mood (“go and …”).\nGenitive absolute — genitive ptc + subject giving background.\nImperatival — stands alone as a command.\nPleonastic — redundant (ἀποκριθείς, λέγων).\nComplementary — completes a verb like παύομαι, τελέω.\nIndirect discourse — accusative ptc reporting what was said / perceived." },
  { ch: 10, p: "Give the six periphrastic participle combinations and their finite equivalents. (book summary)", a: "Present εἰμί + present ptc = present.\nImperfect εἰμί + present ptc = imperfect.\nFuture εἰμί + present ptc = future.\nPresent εἰμί + perfect ptc = perfect.\nImperfect εἰμί + perfect ptc = pluperfect.\nFuture εἰμί + perfect ptc = future perfect." },
];
window.BOOK = { HOW, USES, ITEMS: BOOK, DEFS, INSTR: {
  C: "(1) Parse each underlined verb and (2) determine the specific use of the verb based on its tense-form and context.",
  P: "(1) Parse each underlined participle and (2) determine its specific use.",
  A: "Identify the aspect and tense-form of the underlined verbs and comment on their interpretive significance.",
  B: "(1) Identify the aspect and tense-form, (2) telic or atelic (if possible), and (3) is the tense-form the default?",
} };
})();
