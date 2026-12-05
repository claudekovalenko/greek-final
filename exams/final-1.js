// Sample final 1 — the questions. The page (sample-final.html) does the layout, grading and walkthrough.
(window.EXAMS ??= {})[1] = {
  title: "GREK 6003: Final Exam — Practice", sub: "Sample exam in the midterm's format · ch. 7–10 up front, with review of ch. 2–6 and 12",
  store: "sample-final:v3", pdf: "print/Practice_Final_Exam.pdf", keyPdf: "print/Practice_Final_Answer_Key.pdf",
  build(add, u) {
    [["δοκιμάζω", "I examine, test, prove", ["examine", "test*", "prove", "approve"]], ["κωλύω", "I hinder, prevent", ["hinder*", "prevent*", "forbid*", "stop*"]],
     ["ῥύομαι", "I rescue, deliver", ["rescue*", "deliver*", "save*"]], ["πειρασμός, ὁ", "temptation, trial, test", ["tempt*", "trial*", "test*"]],
     ["κληρονομέω", "I inherit, obtain", ["inherit*", "obtain*"]], ["μεριμνάω", "I am anxious, worry", ["anxi*", "worr*", "care*"]],
     ["ἀρέσκω", "I please", ["pleas*"]], ["κρύπτω", "I hide, conceal", ["hide*", "hid", "conceal*", "cover*"]],
     ["θλῖψις, -εως, ἡ", "tribulation, affliction (review)", ["tribulation*", "affliction*", "oppression*", "distress*", "trouble*", "persecution*"]],
     ["ἱκανός", "sufficient, able, worthy (review)", ["sufficient", "able", "worthy", "enough", "capable", "fit"]]]
      .forEach(([g, key, terms], i) => add(1, { id: `1.1.${i + 1}`, type: "vocab", g, key, rub: [terms] }));
    [["παράπτωμα, τό", "2"], ["κατακρίνω", "4"], ["καταλύω", "5"], ["κατέχω", "1"], ["κατεργάζομαι", "3"]]
      .forEach(([g, n], i) => add(1, { id: `1.2.${i + 1}`, type: "match", g, key: n }));
    const TR4 = ["God loves a cheerful giver.", "He often falls into the fire.", "And he comes to the disciples.", "After three days I will rise.", "He stood and began to walk.", "I was persecuting the church of God and trying to destroy it.", "All things came into being through him.", "For your sake he became poor, though he was rich.", "For I have learned to be content in whatever circumstances I am.", "Look, the Lord has come with his holy myriads.", "I have fought the good fight.", "And immediately, coming up out of the water, he saw …", "Go therefore and make disciples of all the nations.", "For he was teaching them.", "The one who believes in him is not condemned.", "Joseph, because he was righteous and did not want to disgrace her …", "A certain lawyer stood up to test him.", "His name was John (lit. “a name to him: John”).", "a baptism of repentance", "for forty days"];
    const CID4 = ["pres-gnomic", "pres-iterative", "pres-historical", "pres-futuristic", "impf-inceptive", "impf-tendential", "prep-adverbial", "aor-inceptive", "aor-culminative", "aor-futuristic", "perf-consummative", "adv-time", "p:attendant", "p:periphrastic", "p:substantival", "p:cause", "p:purpose", "dative-possession", "genitive-description", "accusative-measure"], CID7 = ["p:genitive absolute", "pres-historical", "impv-specific", "impv-determination", "perf-intensive", "aor-constative"];
    const MATCH_OPTS = ["1. I hold back, hold fast", "2. Transgression, trespass", "3. I accomplish, achieve", "4. I condemn", "5. I throw down, destroy"];
    [["ὑψόω means I exalt, lift up", "TRUE", ""], ["παλαιός means new", "FALSE", "παλαιός = old, former. New is καινός or νέος."],
     ["πάσχω means I rejoice", "FALSE", "πάσχω = I suffer (think passion). Rejoice is χαίρω."], ["θησαυρός means treasure", "TRUE", ""],
     ["ἐπαύριον means yesterday", "FALSE", "ἐπαύριον = tomorrow, the next day."]]
      .forEach(([g, key, note], i) => add(1, { id: `1.3.${i + 1}`, type: "tf", g, key, note }));
    [["πόλεμος", ["Harbor", "War", "City", "Wall"], "War"], ["ποιμήν", ["Shepherd", "Fisherman", "Servant", "Priest"], "Shepherd"],
     ["γρηγορέω", ["I sleep", "I am watchful", "I pray", "I wander"], "I am watchful"], ["κλαίω", ["I laugh", "I weep", "I call", "I shout"], "I weep"],
     ["δῶρον", ["Gift", "Door", "Word", "Law"], "Gift"]]
      .forEach(([g, opts, key], i) => add(1, { id: `1.4.${i + 1}`, type: "mc", g, opts, key }));

    add(2, { id: "2.1", pts: 6, q: "Name the three verbal aspects AND the tense-forms that go with each.", key: "Imperfective — present, imperfect\nPerfective — aorist\nStative — perfect, pluperfect",
      rub: [["imperfective"], ["perfective"], ["stative"], ["present"], ["imperfect"], ["aorist"], ["perfect"], ["pluperfect"]], clue: "Film · Photo · Footprint: film = in progress (present, imperfect), photo = the whole (aorist), footprint = the state left behind (perfect, pluperfect)." });
    add(2, { id: "2.2", pts: 4, q: "Name the four types of verbs, and say which are telic and which are atelic.", key: "Telic: Performance · Punctual (prefer the aorist)\nAtelic: Stative · Activity (prefer the present/imperfect)",
      rub: [["performance"], ["punctual"], ["stative", "state*"], ["activity", "activities"], ["telic"], ["atelic"]], clue: "Telic = has a built-in end (τέλος = end). Performances and punctual acts end; states and activities don't." });
    add(2, { id: "2.3", pts: 5, q: "Name five categories of the present tense.", key: "Any five: Progressive · Durative · Iterative · Gnomic · Instantaneous · Historical · Tendential · Futuristic · Perfective",
      rub: [["progressive"], ["durative"], ["iterative"], ["gnomic"], ["instantaneous", "aoristic"], ["historical"], ["tendential", "conative"], ["futuristic"], ["perfective"]], need: 5, clue: "Nine to choose from: four “live” ones (progressive, durative, iterative, gnomic) and five special ones (instantaneous, historical, tendential, futuristic, perfective)." });
    add(2, { id: "2.4", pts: 4, q: "What are the four uses of the imperfect?", key: "Progressive · Inceptive · Iterative · Tendential",
      rub: [["progressive"], ["inceptive", "ingressive"], ["iterative", "customary"], ["tendential", "conative"]], clue: "Was doing · began doing · kept doing · tried doing." });
    add(2, { id: "2.5", pts: 5, q: "What are the five uses of the future?", key: "Predictive · Imperatival · Deliberative · Gnomic · Progressive",
      rub: [["predictive"], ["imperatival", "imperative", "command"], ["deliberative"], ["gnomic"], ["progressive"]], clue: "Will · Shall · How? · Always · Still." });
    add(2, { id: "2.6", pts: 5, q: "Name five categories of the aorist.", key: "Any five: Constative · Inceptive · Culminative · Gnomic · Epistolary · Futuristic · Dramatic",
      rub: [["constative"], ["inceptive", "ingressive"], ["culminative", "culminate"], ["gnomic"], ["epistolary"], ["futuristic", "proleptic"], ["dramatic"]], need: 5, clue: "Three about the event (whole · beginning · end) and four that aren't really past (gnomic · epistolary · futuristic · dramatic)." });
    add(2, { id: "2.7", pts: 6, q: "What are the 2 main categories of participles? AND list four types of adverbial participles.", key: "Adjectival · Verbal\nAdverbial (any four): Temporal · Manner · Means · Cause · Condition · Concession · Purpose · Result",
      rub: [["adjectival"], ["verbal"], ["temporal", "time"], ["manner"], ["means"], ["cause", "causal"], ["condition", "conditional"], ["concession", "concessive"], ["purpose"], ["result"]], need: 6, clue: "Adverbial participles answer a question about the main verb: when · how · by what · why · if · although · in order to · with what result." });

    add(3, { id: "3.1", pts: 12, g: "ὅσοι δὲ ἔλαβον αὐτόν, ἔδωκεν αὐτοῖς ἐξουσίαν τέκνα θεοῦ γενέσθαι, τοῖς πιστεύουσιν εἰς τὸ ὄνομα αὐτοῦ", q: "Translate.",
      key: "But as many as received him, he gave them authority to become children of God — to those who believe in his name. (John 1:12)",
      rub: [["as many", "whoever", "all who", "those who", "everyone who", "who"], ["received", "receive*", "accepted", "accept*", "took"], ["gave", "give*", "granted"], ["authority", "right", "power"], ["become", "be"], ["children", "child"], ["god"], ["believe*"], ["name"]],
      clue: "Main verb: ἔδωκεν (he gave). ὅσοι … ἔλαβον is a relative clause put first. γενέσθαι completes ἐξουσίαν (“authority to become”). τοῖς πιστεύουσιν restates αὐτοῖς." });
    add(3, { id: "3.2", pts: 5, g: "Ἐγερθεὶς παράλαβε τὸ παιδίον καὶ τὴν μητέρα αὐτοῦ καὶ πορεύου εἰς γῆν Ἰσραήλ", q: "Translate.",
      key: "Get up, take the child and his mother, and go into the land of Israel. (Matt 2:20)",
      rub: [["get up", "rise", "arise", "risen", "raised", "wake", "awake"], ["take", "taking"], ["child"], ["mother"], ["go", "travel", "proceed", "journey"], ["israel"]],
      clue: "Two imperatives (παράλαβε, πορεύου). Ἐγερθείς is an aorist participle before an aorist imperative → attendant circumstance: translate it as a command too — “Get up.”" });
    add(3, { id: "3.3", pts: 5, g: "μαρτυρεῖ περὶ αὐτοῦ καὶ κέκραγεν λέγων", q: "Translate.",
      key: "He testifies about him and has cried out (cries out), saying … (John 1:15)",
      rub: [["testif*", "witness*"], ["about", "concerning", "of"], ["cried", "cries", "cry", "shouted", "shouts", "called"], ["saying", "said", "says"]],
      clue: "κέκραγεν is a perfect of κράζω with present force: “cries out.”" });
    add(3, { id: "3.4", pts: 5, g: "τεθνήκασιν", q: "Parse.", key: "Perfect active indicative, 3rd plural, from θνῄσκω — “they have died” (are dead).",
      rub: [["perfect", "perf"], ["active", "act"], ["indicative", "ind"], ["third", "3rd", "3", "3p", "3pl"], ["plural", "pl", "3p", "3pl"], ["θνησκω", "die", "died", "dead"]],
      clue: "Reduplication (τε-) + κ + -ασι(ν) = perfect active 3rd plural. The stem θνη- is θνῄσκω, “I die.”" });
    add(3, { id: "3.5", pts: 5, g: "πιστεύουσιν (in 3.1)", q: "Parse.", key: "Present active participle, dative plural masculine, from πιστεύω — “to those who believe.”",
      rub: [["present", "pres"], ["active", "act"], ["participle", "ptc", "part"], ["dative", "dat"], ["plural", "pl"], ["masculine", "masc"], ["πιστευω", "believe*"]],
      clue: "Trap: πιστεύουσιν can also be present indicative 3rd plural (“they believe”). The article τοῖς in front makes it a dative plural participle." });

    [["ἱλαρὸν δότην *ἀγαπᾷ* ὁ θεός", "Gnomic present — a timeless truth. (2 Cor 9:7)", [["gnomic", "timeless", "universal"]], "A general truth about God, tied to no moment → gnomic."],
     ["πολλάκις *πίπτει* εἰς τὸ πῦρ", "Iterative present — he often falls. (Matt 17:15)", [["iterative", "customary", "repeated", "repetitive"]], "πολλάκις, “often,” flags repetition → iterative."],
     ["καὶ *ἔρχεται* πρὸς τοὺς μαθητάς", "Historical present — a past event told in the present. (Matt 26:40)", [["historical", "historic"]], "Present form in the middle of a past-tense story (Gethsemane) → historical."],
     ["μετὰ τρεῖς ἡμέρας *ἐγείρομαι*", "Futuristic present — “I will rise.” (Matt 27:63)", [["futuristic", "future"]], "“After three days” points ahead, but the form is present → futuristic."],
     ["ἔστη καὶ *περιεπάτει*", "Inceptive imperfect — he began to walk. (Acts 3:8)", [["inceptive", "ingressive", "began", "begin"]], "He stood (aorist), and then the walking STARTED → inceptive."],
     ["ἐδίωκον τὴν ἐκκλησίαν τοῦ θεοῦ καὶ *ἐπόρθουν* αὐτήν", "Tendential imperfect — tried to destroy it. (Gal 1:13)", [["tendential", "conative", "tried", "attempt*"]], "Paul did not succeed in destroying the church → attempted, not completed → tendential."],
     ["πάντα *δι᾽ αὐτοῦ* ἐγένετο (review)", "Adverbial prepositional phrase — hangs on ἐγένετο: “through him.” (John 1:3)", [["adverbial", "agency", "agent", "intermediate"]], "The phrase tells HOW all things came to be, so it hangs on the verb → adverbial. (διά + genitive = through, intermediate agent.)"],
     ["δι᾿ ὑμᾶς *ἐπτώχευσεν* πλούσιος ὤν", "Inceptive aorist — he became poor. (2 Cor 8:9)", [["inceptive", "ingressive", "became", "become"]], "He WAS rich; he ENTERED a new state, poverty → beginning of a state → inceptive."],
     ["ἐγὼ γὰρ *ἔμαθον* ἐν οἷς εἰμι αὐτάρκης εἶναι", "Culminative aorist — I have (finally) learned. (Phil 4:11)", [["culminative", "culminate"]], "The end point of a long process — the learning arrived at → culminative."],
     ["ἰδοὺ *ἦλθεν* κύριος ἐν ἁγίαις μυριάσιν αὐτοῦ", "Futuristic aorist — the coming is future, told as done. (Jude 14)", [["futuristic", "proleptic", "future"]], "The Lord's coming hasn't happened yet; the aorist makes it certain → futuristic."],
     ["τὸν καλὸν ἀγῶνα *ἠγώνισμαι*", "Consummative perfect — stresses the finished action. (2 Tim 4:7)", [["consummative", "extensive", "completed", "complete"]], "Paul looks back on the fight he finished — focus on the completed ACTION → consummative."],
     ["καὶ *εὐθὺς* ἀναβαίνων ἐκ τοῦ ὕδατος εἶδεν (review)", "Adverb of time — “immediately.” (Mark 1:10)", [["time", "temporal"]], "εὐθύς answers “when?” → adverb of time. Mark’s favourite word."],
     ["*πορευθέντες* οὖν μαθητεύσατε πάντα τὰ ἔθνη", "Attendant circumstance — GO and make disciples. (Matt 28:19)", [["attendant", "circumstance"]], "Aorist participle before an aorist imperative → it borrows the command: “go and …”."],
     ["ἦν γὰρ *διδάσκων* αὐτούς", "Periphrastic — ἦν + participle. (Mark 1:22)", [["periphrastic"]], "εἰμί + participle working as one verb → periphrastic."],
     ["*ὁ πιστεύων* εἰς αὐτὸν οὐ κρίνεται", "Substantival — the one who believes. (John 3:18)", [["substantival", "substantive", "noun"]], "Article + participle, no noun for it to describe → it IS the noun → substantival."],
     ["Ἰωσὴφ … δίκαιος *ὢν* καὶ μὴ θέλων αὐτὴν δειγματίσαι", "Adverbial — cause: because he was righteous. (Matt 1:19)", [["cause", "causal", "because"]], "Ask: why didn't he shame her? BECAUSE he was righteous → cause."],
     ["νομικός τις ἀνέστη *ἐκπειράζων* αὐτόν", "Adverbial — purpose: stood up to test him. (Luke 10:25)", [["purpose", "in order"]], "Ask: why did he stand up? IN ORDER TO test him → purpose. A present participle after the main verb is a common purpose pattern."],
     ["ὄνομα *αὐτῷ* Ἰωάννης (review)", "Dative of possession — his name. (John 1:6)", [["possession", "possessive"]], "“A name to him” = he has the name → possession."],
     ["βάπτισμα *μετανοίας* (review)", "Genitive of description — a repentance baptism. (Mark 1:4)", [["description", "descriptive", "quality"]], "The genitive tells what KIND of baptism → description."],
     ["*τεσσεράκοντα ἡμέρας* (review)", "Accusative of measure (extent of time) — for forty days. (Mark 1:13)", [["measure", "extent"]], "An accusative giving HOW LONG → measure / extent of time."]]
      .forEach(([g, key, rub, clue], i) => add(4, { id: `4.${i + 1}`, g: u(g), q: "Classify the underlined word.", key, rub, clue, tr: TR4[i], cid: CID4[i] }));

    add(5, { id: "5", pts: 10, g: "ἐγένετο Ἰωάννης [ὁ] βαπτίζων ἐν τῇ ἐρήμῳ καὶ κηρύσσων βάπτισμα μετανοίας εἰς ἄφεσιν ἁμαρτιῶν", q: "Sentence diagram the following.", diag: true,
      key: "Ἰωάννης | ἐγένετο            subject | verb\n   [ὁ] βαπτίζων               participle → Ἰωάννης\n      ἐν τῇ ἐρήμῳ             where → βαπτίζων\n   καὶ                        joins the two participles\n   κηρύσσων                   participle → Ἰωάννης\n      βάπτισμα                direct object\n         μετανοίας            genitive (description)\n         εἰς ἄφεσιν           purpose\n            ἁμαρτιῶν          genitive (objective)",
      rub: [["ιωαννησ"], ["εγενετο"], ["βαπτιζων"], ["ερημω"], ["κηρυσσων"], ["βαπτισμα"], ["μετανοιασ"], ["αφεσιν"], ["αμαρτιων"], ["subject", "object", "participle"]],
      clue: "One main verb (ἐγένετο), one subject (Ἰωάννης). The two participles hang under Ἰωάννης, joined by καί; everything else hangs under the participles. The auto-grade only checks that each word is placed and labelled — compare your structure with the key and correct the mark if needed." });

    add(6, { id: "6.1", pts: 3, q: "What is a participle?", key: "A verbal adjective: like a verb it has tense (aspect) and voice and can take objects; like an adjective it has gender, case and number and can modify or stand in for a noun.",
      rub: [["verb*"], ["adjective*"], ["tense", "aspect", "voice", "object*"], ["gender", "case", "number", "noun*", "modif*"]], clue: "Two words carry it: VERBAL ADJECTIVE. Then one verb feature and one adjective feature." });
    add(6, { id: "6.2", pts: 3, q: "What is an attendant circumstance participle?", key: "A participle that tells an action alongside the main verb and takes on its mood — translate as a finite verb + “and” (πορευθέντες μαθητεύσατε, “go and make disciples”). Usually an aorist participle before an aorist main verb.",
      rub: [["main verb", "leading verb", "finite verb", "main"], ["and", "alongside", "coordinate", "mood", "same"], ["aorist", "go", "πορευθεντεσ", "command", "imperative"]], clue: "Picture Matt 28:19: “GO and make disciples.” Aorist participle + aorist main verb, translated like a second main verb." });
    add(6, { id: "6.3", pts: 3, q: "What is a periphrastic participle?", key: "An anarthrous participle with a form of εἰμί; the two together make one verb idea (ἦν διδάσκων, “he was teaching”).",
      rub: [["ειμι", "eimi", "to be", "be", "ην", "being"], ["participle", "ptc"], ["together", "one verb", "combine*", "finite", "form", "with"]], clue: "εἰμί + participle = one verb: ἦν διδάσκων, “he was teaching.”" });

    const MATT = "*Τελευτήσαντος* δὲ τοῦ Ἡρῴδου ἰδοὺ ἄγγελος κυρίου *φαίνεται* κατ᾽ ὄναρ τῷ Ἰωσὴφ ἐν Αἰγύπτῳ λέγων, Ἐγερθεὶς *παράλαβε* τὸ παιδίον καὶ τὴν μητέρα αὐτοῦ καὶ *πορεύου* εἰς γῆν Ἰσραήλ· *τεθνήκασιν* γὰρ οἱ ζητοῦντες τὴν ψυχὴν τοῦ παιδίου. ὁ δὲ ἐγερθεὶς παρέλαβεν τὸ παιδίον καὶ τὴν μητέρα αὐτοῦ καὶ *εἰσῆλθεν* εἰς γῆν Ἰσραήλ.";
    [["Τελευτήσαντος", "Aorist participle · perfective · genitive absolute (“when Herod had died”)", [["aorist"], ["perfective"], ["genitive absolute", "absolute"]], "Genitive participle + genitive noun (τοῦ Ἡρῴδου) at the start, not tied to the main clause → genitive absolute."],
     ["φαίνεται", "Present · imperfective · historical present", [["present"], ["imperfective"], ["historical", "historic"]], "A present form inside a past narrative → historical present."],
     ["παράλαβε", "Aorist imperative · perfective · specific command (one occasion)", [["aorist"], ["perfective"], ["specific", "occasion", "command", "imperative"]], "Aorist imperative = a command for one specific occasion (take the child now)."],
     ["πορεύου", "Present imperative · imperfective · lexical determination (verbs of motion come in the present)", [["present"], ["imperfective"], ["motion", "lexical", "general"]], "Why present and not aorist? Verbs of motion are almost always present imperatives → lexical determination."],
     ["τεθνήκασιν", "Perfect · stative · intensive perfect (they are dead now)", [["perfect"], ["stative"], ["intensive", "state", "result*"]], "The point is the present state — they are dead, so it's safe to go back → intensive."],
     ["εἰσῆλθεν", "Aorist · perfective · constative (the entering told as a whole)", [["aorist"], ["perfective"], ["constative", "whole", "complete*", "simple"]], "Plain narrative aorist, the event as a whole → constative."]]
      .forEach(([w, key, rub, clue], i) => add(7, { id: `7.${i + 1}`, pts: 3, w, cid: CID7[i], g: u(MATT.replace(/\*/g, "").replace(w, `*${w}*`)), q: `${w}: tense · aspect · category`, key, rub, clue }));

    add(8, { id: "E.1", pts: 2, q: "Describe the difference between telic and atelic verbs.", key: "Telic: built-in end point (performance, punctual) — prefer the aorist.\nAtelic: no built-in end point (stative, activity) — prefer the present/imperfect.",
      rub: [["telic"], ["atelic"], ["end", "ends", "endpoint", "bound*", "limit*", "termin*", "goal", "finish*"]], clue: "τέλος = end. Telic verbs have one built in." });
    add(8, { id: "E.2", q: "What does the perfect tense normally emphasize: the action or the result?", key: "The result — the present state.", rub: [["result*", "state"]], clue: "Footprint: you see what the step left, not the step." });
    add(8, { id: "E.3", pts: 2, q: "What's the difference between an inceptive aorist and a culminative aorist?", key: "Inceptive: the beginning (“became, began to”). Culminative: the end/cessation (“finally”).",
      rub: [["begin*", "began", "start*", "onset", "became", "entr*"], ["end*", "cessation", "conclu*", "finish*", "final*", "stop*", "result*"]], clue: "Inceptive = the start line. Culminative = the finish line." });
    add(8, { id: "E.4", pts: 2, q: "Give two reasons an author would use the historical present.", key: "Vividness · literary prominence (to highlight a part of the story).", rub: [["vivid*", "lively", "dramatic"], ["prominen*", "highlight*", "emphas*", "new", "important", "spotlight*"]], clue: "It makes the scene vivid, and it makes a part stand out." });
    add(8, { id: "E.5", pts: 2, q: "What's the difference between the perfect and the pluperfect?", key: "Both stative. Perfect: the resulting state stands now. Pluperfect: it stood in the past (“had …”).", rub: [["now", "present"], ["past", "had", "before"]], clue: "Same footprint; the perfect sees it now, the pluperfect saw it then." });
    add(8, { id: "E.6", g: "<u>ἀποκριθεὶς</u> δὲ ὁ Πέτρος εἶπεν αὐτῷ", q: "Classify the underlined word.", key: "Redundant (pleonastic) participle.", rub: [["redundant", "pleonastic"]], clue: "“Answering, he said” — the participle adds nothing a single verb wouldn't." });
    add(8, { id: "E.7", g: "κοινωνία", q: "κοινωνία means…?", key: "fellowship, participation, sharing", rub: [["fellowship", "participation", "sharing", "share", "communion", "partnership", "common"]], clue: "Koine = common; κοινωνία = what we have in common: fellowship." });
    add(8, { id: "E.8", pts: 3.5, q: "List as many “other verbal participles” as you can. (+.5 each)", key: "Attendant circumstance · Periphrastic · Redundant · Imperatival · Indirect discourse · Complementary · Genitive absolute",
      rub: [["attendant"], ["periphrastic"], ["redundant", "pleonastic"], ["imperatival", "imperative"], ["indirect"], ["complementary"], ["absolute"]], clue: "Seven of them: attendant · periphrastic · redundant · imperatival · indirect discourse · complementary · genitive absolute." });
    add(8, { id: "E.9", q: "Explain the Granville Sharp rule. (review)", key: "One article + two singular, personal, non-proper nouns in the same case joined by καί → the same person.", rub: [["article"], ["και", "kai", "and"], ["same", "one person"]], clue: "τοῦ μεγάλου θεοῦ καὶ σωτῆρος ἡμῶν — one article, two titles, one person." });
    add(8, { id: "E.10", pts: 2, q: "What is the difference between agency and means? (review)", key: "Agency: a person does it. Means: an impersonal instrument is used.", rub: [["person*", "personal", "who", "someone"], ["impersonal", "instrument*", "thing", "object", "tool", "what"]], clue: "Agency = WHO did it; means = WHAT it was done with." });
    return { matchOpts: MATCH_OPTS, passage: MATT, passageRef: "Matt 2:19–21" };
  },
};
