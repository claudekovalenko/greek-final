// Sample final 2 — all new questions, same layout and points as sample final 1.
(window.EXAMS ??= {})[2] = {
  title: "GREK 6003: Final Exam — Practice 2", sub: "Second sample exam · ch. 7–10 up front, with review of ch. 2–6 and 12",
  store: "sample-final-2:v2", pdf: "print/Practice_Final_2_Exam.pdf", keyPdf: "print/Practice_Final_2_Answer_Key.pdf",
  build(add, u) {
    // ── 1. Vocabulary ──
    [["ἁγιάζω", "I sanctify, make holy, reverence", ["sanctif*", "holy", "consecrat*", "reverenc*", "hallow*"]],
     ["ἐκλέγομαι", "I choose, elect", ["choose*", "chose*", "elect*", "select*", "pick*"]],
     ["θεάομαι", "I see, look at, behold", ["see*", "look*", "behold*", "watch*", "view*", "gaze*"]],
     ["κατοικέω", "I live, dwell, reside", ["live*", "dwell*", "reside*", "inhabit*", "settle*"]],
     ["τελειόω", "I complete, make perfect", ["complet*", "perfect*", "finish*", "accomplish*", "mature*"]],
     ["μετανοέω", "I repent", ["repent*", "change mind", "turn"]],
     ["ἀποκαλύπτω", "I reveal, uncover", ["reveal*", "uncover*", "disclos*", "unveil*"]],
     ["χαρίζομαι", "I give freely, graciously give; forgive", ["give*", "gave", "grant*", "forgiv*", "gracious*", "free*"]],
     ["χωρίς (+ gen.)", "without, apart from (review)", ["without", "apart", "separate*", "besides"]],
     ["πειράζω", "I test, tempt (review)", ["test*", "tempt*", "try", "tri*"]]]
      .forEach(([g, key, terms], i) => add(1, { id: `1.1.${i + 1}`, type: "vocab", g, key, rub: [terms] }));
    [["κοιμάω", "5"], ["κατηγορέω", "1"], ["μνημονεύω", "2"], ["ταράσσω", "4"], ["περιτέμνω", "3"]]
      .forEach(([g, n], i) => add(1, { id: `1.2.${i + 1}`, type: "match", g, key: n }));
    const MATCH_OPTS = ["1. I accuse", "2. I remember", "3. I circumcise", "4. I stir up, disturb, trouble", "5. I fall asleep, die"];
    [["σήμερον means tomorrow", "FALSE", "σήμερον = today. Tomorrow is αὔριον / ἐπαύριον."], ["ἰχθύς means fish", "TRUE", ""],
     ["κενός means full", "FALSE", "κενός = empty, vain. Full is πλήρης."], ["τίκτω means I give birth to", "TRUE", ""],
     ["δικαιόω means I justify, declare righteous (review)", "TRUE", ""]]
      .forEach(([g, key, note], i) => add(1, { id: `1.3.${i + 1}`, type: "tf", g, key, note }));
    [["γενεά", ["Generation", "Gate", "Gift", "Grave"], "Generation"], ["ξύλον", ["Stone", "Wood", "Water", "Wine"], "Wood"],
     ["τρέχω", ["I run", "I weep", "I hide", "I wash"], "I run"], ["ἀναχωρέω", ["I approach", "I withdraw", "I remain", "I enter"], "I withdraw"],
     ["σεαυτοῦ (review)", ["Yourself", "Himself", "Myself", "Ourselves"], "Yourself"]]
      .forEach(([g, opts, key], i) => add(1, { id: `1.4.${i + 1}`, type: "mc", g, opts, key }));

    // ── 2. Categories ──
    add(2, { id: "2.1", pts: 6, q: "Name the six categories of the perfect tense.", key: "Intensive · Consummative · Dramatic · Present State · Gnomic · Iterative",
      rub: [["intensive"], ["consummative", "extensive"], ["dramatic"], ["present state", "state"], ["gnomic"], ["iterative"]], clue: "Result · Deed · Vivid · Know · Always · Again." });
    add(2, { id: "2.2", pts: 3, q: "Name the three uses of the middle voice. (review, ch. 6)", key: "Reflexive Middle · Middle of Special Interest · Permissive Middle",
      rub: [["reflexive"], ["interest", "special", "indirect"], ["permissive"]], clue: "To me · For me · Let me — the middle always has the subject in it." });
    add(2, { id: "2.3", pts: 5, q: "Name the five uses of the present that are NOT about ongoing action now.", key: "Instantaneous · Historical · Tendential · Futuristic · Perfective",
      rub: [["instantaneous", "aoristic"], ["historical", "historic"], ["tendential", "conative"], ["futuristic"], ["perfective"]], clue: "Said · Then · Trying · Will · Have — the present “lent out”." });
    add(2, { id: "2.4", pts: 4, q: "Name the four uses of the aorist that are not about the past.", key: "Gnomic · Epistolary · Futuristic · Dramatic",
      rub: [["gnomic"], ["epistolary"], ["futuristic", "proleptic"], ["dramatic"]], clue: "Always · Letter · Not yet · Just now — the aorist without a date on it." });
    add(2, { id: "2.5", pts: 6, q: "Name the three kinds of factors for interpreting an imperative, and the two options under each.",
      key: "Lexical — determination · influence\nGrammatical — specific occasion (aorist) · general behaviour (present)\nContextual — prayers & narratives (aorist) · epistles (present)",
      rub: [["lexical"], ["grammatical"], ["contextual", "context"], ["determination", "determin*"], ["influence"], ["specific", "occasion"], ["general", "behavio*"], ["prayer*", "narrative*"], ["epistle*", "letter*"]], need: 6,
      clue: "Lexical: Locked · Leaning. Grammatical: Once · Always. Contextual: prayers and stories go aorist, letters go present." });
    add(2, { id: "2.6", pts: 3, q: "Name the three things a prepositional phrase can do. (review, ch. 12)", key: "Adverbial · Adjectival · Substantival",
      rub: [["adverbial", "adverb"], ["adjectival", "adjective"], ["substantival", "substantive", "noun"]], clue: "How · Which · What — hangs on a verb, hangs on a noun, or is the noun." });
    add(2, { id: "2.7", pts: 8, q: "Name the eight kinds of adverbial participles.", key: "Temporal · Manner · Means · Cause · Condition · Concession · Purpose · Result",
      rub: [["temporal", "time"], ["manner"], ["means"], ["cause", "causal"], ["condition", "conditional"], ["concession", "concessive"], ["purpose"], ["result"]],
      clue: "Eight questions about the main verb: when · how · by what · why · if · although · in order to · with what result." });

    // ── 3. Translation & Parsing ──
    add(3, { id: "3.1", pts: 12, g: "Καὶ ὁ λόγος σὰρξ ἐγένετο καὶ ἐσκήνωσεν ἐν ἡμῖν, καὶ ἐθεασάμεθα τὴν δόξαν αὐτοῦ, δόξαν ὡς μονογενοῦς παρὰ πατρός, πλήρης χάριτος καὶ ἀληθείας.", q: "Translate.",
      key: "And the Word became flesh and dwelt among us, and we beheld his glory, glory as of the only Son from the Father, full of grace and truth. (John 1:14)",
      rub: [["word"], ["flesh"], ["became", "become"], ["dwelt", "dwell*", "lived", "tabernacl*", "tented", "pitched"], ["us"], ["beheld", "behold", "saw", "seen", "looked", "gazed", "watched"], ["glory"], ["only", "unique", "begotten"], ["father"], ["full"], ["grace"], ["truth"]],
      clue: "Three main verbs joined by καί: ἐγένετο, ἐσκήνωσεν, ἐθεασάμεθα. σάρξ is a predicate nominative (ὁ λόγος has the article → subject). μονογενοῦς and πλήρης describe the Word." });
    add(3, { id: "3.2", pts: 5, g: "Πεπλήρωται ὁ καιρὸς καὶ ἤγγικεν ἡ βασιλεία τοῦ θεοῦ· μετανοεῖτε καὶ πιστεύετε ἐν τῷ εὐαγγελίῳ.", q: "Translate.",
      key: "The time has been fulfilled and the kingdom of God has come near; repent and believe in the gospel. (Mark 1:15)",
      rub: [["fulfilled", "fulfil*", "complete*", "full"], ["time"], ["near", "close", "hand", "approached", "come"], ["kingdom", "reign"], ["repent*"], ["believe*"], ["gospel", "good news"]],
      clue: "Two perfects (πεπλήρωται, ἤγγικεν — “has been / has come”) then two present imperatives (μετανοεῖτε, πιστεύετε)." });
    add(3, { id: "3.3", pts: 5, g: "καὶ πρωῒ ἔννυχα λίαν ἀναστὰς ἐξῆλθεν καὶ ἀπῆλθεν εἰς ἔρημον τόπον κἀκεῖ προσηύχετο.", q: "Translate.",
      key: "And very early in the morning, while it was still dark, he got up, went out and went away to a deserted place, and there he was praying. (Mark 1:35)",
      rub: [["early", "morning"], ["dark", "night"], ["rose", "arose", "got up", "getting up", "rising", "risen", "having risen", "stood"], ["went out", "came out", "left", "departed", "went"], ["deserted", "desert", "lonely", "solitary", "wilderness", "isolated", "remote"], ["place"], ["pray*"]],
      clue: "ἀναστάς is an aorist participle before aorist main verbs (“he got up and …”). κἀκεῖ = καὶ ἐκεῖ. προσηύχετο is an imperfect: “he was praying.”" });
    add(3, { id: "3.4", pts: 5, g: "πεπλήρωται (in 3.2)", q: "Parse.", key: "Perfect passive (middle/passive) indicative, 3rd singular, from πληρόω — “has been fulfilled.”",
      rub: [["perfect", "perf"], ["passive", "pass", "middle"], ["indicative", "ind"], ["third", "3rd", "3", "3s", "3sg"], ["singular", "sg", "3s", "3sg"], ["πληροω", "fulfil*", "fill*"]],
      clue: "Reduplication πε- + no κ + ending -ται = perfect middle/passive 3rd singular. The stem πληρο- is πληρόω, “I fill, fulfil.”" });
    add(3, { id: "3.5", pts: 5, g: "ἀναστάς (in 3.3)", q: "Parse.", key: "Aorist active participle, nominative singular masculine, from ἀνίστημι — “having gotten up.”",
      rub: [["aorist", "aor"], ["active", "act"], ["participle", "ptc", "part"], ["nominative", "nom"], ["singular", "sg"], ["masculine", "masc"], ["ανιστημι", "rise", "arise", "stand", "get up"]],
      clue: "-στάς is the 2nd aorist participle of ἵστημι (like στάς). ἀνα- + ἵστημι = ἀνίστημι, “I rise.” It agrees with the subject “he” → nominative masculine singular." });

    // ── 4. Classification ──
    const TR4 = ["Our lamps are going out.", "Look, for three years I have been coming looking for fruit on this fig tree.", "Child, your sins are forgiven.", "For which of these works are you trying to stone me?", "And they kept coming to him from everywhere.", "For God so loved the world that he gave his only Son.", "She will give birth to a son.", "Let us love one another.", "This temple was built in forty-six years.", "The grass withers and the flower falls.", "whom I am sending to you for this very purpose", "that you love one another as I have loved you", "For Jesus knew from the beginning who they were who did not believe.", "And when he got out, he saw a great crowd.", "She brought her owners much profit by fortune-telling.", "Although he was a Son, he learned obedience from what he suffered.", "And as they were going out from Jericho, a great crowd followed him.", "I do not stop giving thanks for you.", "He came to him by night.", "On the third day he will be raised."];
    const CID4 = ["pres-progressive", "pres-durative", "pres-instantaneous", "pres-tendential", "impf-iterative", "conj-result", "fut-predictive", "mood-subj-hortatory", "aor-constative", "aor-gnomic", "aor-epistolary", "pron-reciprocal", "plupf-past-state", "p:temporal", "p:means", "p:concession", "p:genitive absolute", "p:complementary", "genitive-time-place", "dative-time"];
    [["αἱ λαμπάδες ἡμῶν *σβέννυνται*", "Progressive present — “are going out” right now. (Matt 25:8)", [["progressive", "descriptive"]], "Happening as they speak — the lamps are going out now → progressive."],
     ["ἰδοὺ τρία ἔτη ἀφ᾽ οὗ *ἔρχομαι* ζητῶν καρπόν", "Durative present — began in the past and is still going: “I have been coming.” (Luke 13:7)", [["durative", "extending"]], "“For three years … up to now”: a present reaching back into the past → durative. English needs “have been …”."],
     ["τέκνον, *ἀφίενταί* σου αἱ ἁμαρτίαι", "Instantaneous present — done in the moment of saying it. (Mark 2:5)", [["instantaneous", "aoristic", "performative"]], "Jesus forgives by saying the words — the act and the speech are one moment → instantaneous."],
     ["διὰ ποῖον αὐτῶν ἔργον ἐμὲ *λιθάζετε*;", "Tendential present — “are you trying to stone me?” (John 10:32)", [["tendential", "conative", "trying", "attempt*"]], "They have not stoned him — they are trying to → tendential."],
     ["καὶ *ἤρχοντο* πρὸς αὐτὸν πάντοθεν", "Iterative imperfect — they kept coming. (Mark 1:45)", [["iterative", "customary", "repeated", "kept"]], "People arriving again and again “from everywhere” → repeated → iterative."],
     ["οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον, *ὥστε* τὸν υἱὸν τὸν μονογενῆ ἔδωκεν (review)", "Result conjunction — “so that” he gave his Son. (John 3:16)", [["result"]], "ὥστε + what followed from the love → result. (ἵνα would be purpose.)"],
     ["*τέξεται* δὲ υἱόν", "Predictive future — “she will give birth to a son.” (Matt 1:21)", [["predictive"]], "The angel tells what will happen → predictive."],
     ["*ἀγαπῶμεν* ἀλλήλους (review)", "Hortatory subjunctive — “let us love.” (1 John 4:7)", [["hortatory", "exhortation", "let us"]], "First person plural subjunctive, no ἵνα in sight → “let us …” → hortatory."],
     ["τεσσεράκοντα καὶ ἓξ ἔτεσιν *οἰκοδομήθη* ὁ ναὸς οὗτος", "Constative aorist — 46 years of building told as one whole. (John 2:20)", [["constative", "global", "complexive", "whole"]], "A long process summed up in a single word → constative."],
     ["*ἐξηράνθη* ὁ χόρτος καὶ τὸ ἄνθος ἐξέπεσεν", "Gnomic aorist — a timeless truth: “the grass withers.” (1 Pet 1:24)", [["gnomic", "timeless", "universal"]], "Grass always withers — a proverb, not a past event → gnomic."],
     ["ὃν *ἔπεμψα* πρὸς ὑμᾶς εἰς αὐτὸ τοῦτο", "Epistolary aorist — “whom I am sending.” (Eph 6:22)", [["epistolary"]], "Paul writes from the reader's point of view: by the time they read it, he “sent” Tychicus → epistolary."],
     ["ἵνα ἀγαπᾶτε *ἀλλήλους* καθὼς ἠγάπησα ὑμᾶς (review)", "Reciprocal pronoun — “one another.” (John 15:12)", [["reciprocal"]], "ἀλλήλων / ἀλλήλοις / ἀλλήλους = each other → reciprocal."],
     ["*ᾔδει* γὰρ ἐξ ἀρχῆς ὁ Ἰησοῦς τίνες εἰσὶν οἱ μὴ πιστεύοντες", "Past state pluperfect — ᾔδει, “he knew.” (John 6:64)", [["past state", "state", "past"]], "The pluperfect of οἶδα — the knowing stood in the past → past state."],
     ["καὶ *ἐξελθὼν* εἶδεν πολὺν ὄχλον", "Adverbial — temporal: WHEN / after he got out. (Mark 6:34)", [["temporal", "time", "when", "after"]], "Ask “when did he see the crowd?” — when he got out of the boat → temporal. Aorist participle before the main verb = “after”."],
     ["ἐργασίαν πολλὴν παρεῖχεν τοῖς κυρίοις αὐτῆς *μαντευομένη*", "Adverbial — means: BY fortune-telling. (Acts 16:16)", [["means", "by"]], "How did she make the money? BY fortune-telling → means."],
     ["καίπερ *ὢν* υἱός, ἔμαθεν ἀφ᾽ ὧν ἔπαθεν τὴν ὑπακοήν", "Adverbial — concession: ALTHOUGH he was a Son. (Heb 5:8)", [["concession", "concessive", "although"]], "καίπερ = “although” — the giveaway for concession."],
     ["Καὶ *ἐκπορευομένων* αὐτῶν ἀπὸ Ἰεριχὼ ἠκολούθησεν αὐτῷ ὄχλος πολύς", "Genitive absolute — “as they were going out from Jericho.” (Matt 20:29)", [["genitive absolute", "absolute"]], "Genitive participle + genitive pronoun (αὐτῶν) at the start, with a different subject (the crowd) from the main verb → genitive absolute."],
     ["οὐ παύομαι *εὐχαριστῶν* ὑπὲρ ὑμῶν", "Complementary — completes παύομαι: “I do not stop giving thanks.” (Eph 1:16)", [["complementary", "complement*"]], "After a verb of stopping / finishing / continuing, the participle finishes the thought → complementary."],
     ["οὗτος ἦλθεν πρὸς αὐτὸν *νυκτός* (review)", "Genitive of time — “by night,” the kind of time. (John 3:2)", [["time"]], "A genitive answering “when?” → genitive of time (kind of time: at night, not during the day)."],
     ["*τῇ τρίτῃ ἡμέρᾳ* ἐγερθήσεται (review)", "Dative of time — “on the third day,” a point in time. (Matt 17:23)", [["time"]], "A dative answering “when?” → dative of time (a point: on that day)."]]
      .forEach(([g, key, rub, clue], i) => add(4, { id: `4.${i + 1}`, g: u(g), q: "Classify the underlined word.", key, rub, clue, tr: TR4[i], cid: CID4[i] }));

    // ── 5. Diagram ──
    add(5, { id: "5", pts: 10, g: "πορευθέντες οὖν μαθητεύσατε πάντα τὰ ἔθνη, βαπτίζοντες αὐτοὺς εἰς τὸ ὄνομα τοῦ πατρὸς καὶ τοῦ υἱοῦ καὶ τοῦ ἁγίου πνεύματος", q: "Sentence diagram the following. (Matt 28:19)", diag: true,
      key: "(you) | μαθητεύσατε | ἔθνη        subject (implied) | verb | direct object\n   οὖν                         inferential conjunction\n   πορευθέντες                 attendant circumstance → μαθητεύσατε\n   πάντα                       adjective → ἔθνη\n   βαπτίζοντες                 participle (means / manner) → μαθητεύσατε\n      αὐτούς                   direct object → βαπτίζοντες\n      εἰς τὸ ὄνομα             prep phrase → βαπτίζοντες\n         τοῦ πατρὸς            genitive → ὄνομα\n         καὶ τοῦ υἱοῦ          genitive → ὄνομα\n         καὶ τοῦ … πνεύματος   genitive → ὄνομα\n            ἁγίου              adjective → πνεύματος",
      rub: [["μαθητευσατε"], ["εθνη"], ["πορευθεντεσ"], ["παντα"], ["βαπτιζοντεσ"], ["αυτουσ"], ["ονομα"], ["πατροσ"], ["υιου", "πνευματοσ"], ["object", "participle", "subject", "attendant"]],
      clue: "One main verb, an imperative (μαθητεύσατε), subject “you” understood. πορευθέντες and βαπτίζοντες hang under it. The three genitives hang under ὄνομα. The auto-grade only checks that each word is placed and labelled — compare your structure with the key." });

    // ── 6. Chapter 10 items ──
    add(6, { id: "6.1", pts: 3, q: "What is a genitive absolute?", key: "A participle and a noun or pronoun, both genitive, that form a clause not tied grammatically to the main sentence — its subject differs from the main verb's. Usually temporal: Τελευτήσαντος δὲ τοῦ Ἡρῴδου, “when Herod had died.”",
      rub: [["genitive"], ["participle", "ptc"], ["noun", "pronoun", "subject"], ["not tied", "independent", "separate", "unconnected", "different", "absolute", "temporal", "when", "not connected"]], clue: "Picture Matt 2:19: Τελευτήσαντος δὲ τοῦ Ἡρῴδου — two genitives at the front, a new subject after." });
    add(6, { id: "6.2", pts: 3, q: "What is an adverbial (circumstantial) participle?", key: "An anarthrous participle that modifies the main verb, telling when, how, by what means, why, under what condition, in spite of what, for what purpose or with what result.",
      rub: [["verb"], ["anarthrous", "article", "modif*", "circumstan*"], ["when", "time", "how", "why", "means", "cause", "manner", "condition", "concession", "purpose", "result"]], clue: "It works like an adverb: it hangs on the main verb and answers a question about it." });
    add(6, { id: "6.3", pts: 3, q: "What is the difference between an attributive and a substantival participle?", key: "Attributive: it describes a noun, like an adjective — τὸ ὕδωρ τὸ ζῶν, “the living water.” Substantival: it stands in for the noun itself — ὁ πιστεύων, “the one who believes.”",
      rub: [["describ*", "modif*", "adjective", "qualif*"], ["noun"], ["stand*", "itself", "as a noun", "replace*", "functions", "one who", "acts as", "instead"]], clue: "Attributive = with a noun. Substantival = no noun; it IS the noun." });

    // ── 7. Further classification ──
    const PASS = "*ἀποκριθεὶς* δὲ ὁ ἄγγελος εἶπεν ταῖς γυναιξίν· μὴ φοβεῖσθε ὑμεῖς, *οἶδα* γὰρ ὅτι Ἰησοῦν τὸν ἐσταυρωμένον *ζητεῖτε*· οὐκ ἔστιν ὧδε, ἠγέρθη γὰρ καθὼς εἶπεν· δεῦτε ἴδετε τὸν τόπον ὅπου *ἔκειτο*. καὶ ταχὺ *πορευθεῖσαι* *εἴπατε* τοῖς μαθηταῖς αὐτοῦ ὅτι ἠγέρθη ἀπὸ τῶν νεκρῶν.";
    const CID7 = ["p:redundant", "perf-present-state", "pres-progressive", "impf-progressive", "p:attendant", "impv-specific"];
    [["ἀποκριθεὶς", "Aorist participle · perfective · redundant (pleonastic): “answering, he said” = “he answered”", [["aorist"], ["perfective"], ["redundant", "pleonastic"]], "ἀποκριθείς + εἶπεν: two verbs of speaking for one act → redundant."],
     ["οἶδα", "Perfect · stative · present state perfect (“I know”)", [["perfect"], ["stative"], ["present state", "state"]], "οἶδα is perfect in form, present in meaning → present state."],
     ["ζητεῖτε", "Present · imperfective · progressive present (“you are looking for”)", [["present"], ["imperfective"], ["progressive", "descriptive"]], "The women are looking right now as the angel speaks → progressive."],
     ["ἔκειτο", "Imperfect · imperfective · progressive imperfect (“where he was lying”)", [["imperfect"], ["imperfective"], ["progressive", "descriptive"]], "A state in progress in the past — “was lying” → progressive."],
     ["πορευθεῖσαι", "Aorist participle · perfective · attendant circumstance (“go and tell”)", [["aorist"], ["perfective"], ["attendant", "circumstance"]], "Aorist participle before an aorist imperative (εἴπατε) → it takes the command: “GO and tell.”"],
     ["εἴπατε", "Aorist imperative · perfective · specific occasion (tell them now, once)", [["aorist"], ["perfective"], ["specific", "occasion", "command", "imperative"]], "One message to give on one occasion → aorist imperative, specific occasion."]]
      .forEach(([w, key, rub, clue], i) => add(7, { id: `7.${i + 1}`, pts: 3, w, cid: CID7[i], g: u(PASS.replace(/\*/g, "").replace(w, `*${w}*`)), q: `${w}: tense · aspect · category`, key, rub, clue }));

    // ── Extra credit ──
    add(8, { id: "E.1", q: "What does “gnomic” mean when applied to tenses?", key: "Timeless, universal, generally true — a proverb-like statement.", rub: [["timeless", "universal", "general*", "always", "proverb*", "truth"]], clue: "Gnome = a maxim, a proverb." });
    add(8, { id: "E.2", pts: 2, q: "Why would an author use a futuristic aorist?", key: "To describe an event that has not yet happened as if it already had — it stresses that it is certain.",
      rub: [["future", "not yet", "yet to", "hasn"], ["certain*", "sure", "already", "done", "guarantee*"]], clue: "Jude 14: the Lord “came” — told as done because it is sure." });
    add(8, { id: "E.3", pts: 2, q: "What's the difference between an inceptive imperfect and a tendential imperfect?", key: "Inceptive: the beginning — “began to …”. Tendential: attempted but not completed — “tried to …”.",
      rub: [["begin*", "began", "start*"], ["tried", "try", "attempt*", "not complet*", "incomplete"]], clue: "Began vs. tried." });
    add(8, { id: "E.4", q: "A question with μήτι expects what answer?", key: "No — a negative answer.", rub: [["no", "negative", "not"]], clue: "μή / μήτι → “…, is it?” expecting no. οὐ expects yes." });
    add(8, { id: "E.5", pts: 2, q: "Telic vs. atelic: give one example verb of each.", key: "Telic (built-in end): performance — οἰκοδομέω, “build”; punctual — ἅπτομαι, “touch.”\nAtelic (no built-in end): stative — εἰμί; activity — περιπατέω, “walk.”",
      rub: [["telic", "build", "touch", "οικοδομεω", "απτομαι"], ["atelic", "walk", "be", "ειμι", "περιπατεω", "live"]], clue: "Build · Touch are telic; Be · Walk are atelic." });
    add(8, { id: "E.6", g: "ὁ πατὴρ ὁ <u>πέμψας</u> με", q: "Classify the underlined word.", key: "Attributive participle — “the Father who sent me.” (John 6:44)", rub: [["attributive", "adjectival"]], clue: "Article + participle right after a noun it describes → attributive." });
    add(8, { id: "E.7", g: "σκηνή", q: "σκηνή means…?", key: "tent, tabernacle, dwelling", rub: [["tent*", "tabernacle*", "dwelling", "booth"]], clue: "Think scene — a stage was once a tent. ἐσκήνωσεν in John 1:14 = “pitched his tent.”" });
    add(8, { id: "E.8", pts: 3, q: "Name the six uses of the imperative. (+.5 each)", key: "Request · Greeting · Permission · Prohibition · Conditional · Command",
      rub: [["request"], ["greeting"], ["permission"], ["prohibition"], ["conditional", "condition"], ["command"]], clue: "P-H-O-N-I-C — six things you say out loud." });
    add(8, { id: "E.9", q: "Explain Colwell's rule. (review)", key: "A definite predicate nominative that comes BEFORE the verb usually has no article (καὶ θεὸς ἦν ὁ λόγος).", rub: [["predicate"], ["before", "preced*", "front", "first"], ["article", "anarthrous"]], clue: "John 1:1c — θεός comes first and has no article, yet it is definite in meaning." });
    add(8, { id: "E.10", pts: 2, q: "What is the difference between a subjective and an objective genitive? (review)", key: "Subjective: the genitive noun DOES the action of the head noun (“Christ's love for us”). Objective: it RECEIVES the action (“faith in God”).",
      rub: [["subject*", "does", "doer", "produc*", "performs"], ["object*", "receiv*"]], clue: "Turn the head noun into a verb: is the genitive the subject or the object of it?" });

    return { matchOpts: MATCH_OPTS, passage: PASS, passageRef: "Matt 28:5–7" };
  },
};
