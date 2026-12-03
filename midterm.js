// The midterm, word for word, with an answer key (no graded copy yet).
// Its layout is the template for the practice final.
(() => {
const V = (n, g, a) => ({ src: "Mid", sec: "Vocab", n, p: "Meaning?", g, a });
const TF = (n, g, claim, a, note) => ({ src: "Mid", sec: "Vocab", n, p: `True or false: ${g} means “${claim}”.`, g, opts: ["TRUE", "FALSE"], a, note });
const MC = (n, g, opts, a) => ({ src: "Mid", sec: "Vocab", n, p: "Circle the correct answer.", g, opts, a });
const Q = (sec, n, p, a, more = {}) => ({ src: "Mid", sec, n, p, a, ...more });
const CL = (n, g, a) => Q("Classify", n, "Classify the underlined word.", a, { g });

window.MID = [
  V("1.1a", "ἄρα", "so, then, consequently"),
  V("1.1b", "κρατέω", "I grasp, hold (fast), arrest"),
  V("1.1c", "παραλαμβάνω", "I take (along), receive"),
  V("1.1d", "ἔμπροσθεν", "in front of, before"),
  V("1.1e", "ἀγρός, ὁ", "field, country"),
  V("1.1f", "φανερόω", "I reveal, make known"),
  V("1.1g", "ἐλεέω", "I have mercy"),
  V("1.1h", "φόβος, ὁ", "fear"),
  V("1.1i", "φωνέω", "I call"),
  V("1.1j", "προφητεύω", "I prophesy"),
  { src: "Mid", sec: "Vocab", n: "1.2", p: "Match each word to its meaning.", match: [
    ["διάκονος, ὁ", "Servant, deacon"], ["ἀδικέω", "I do wrong, treat unjustly"], ["διακρίνω", "I discriminate, judge, doubt"],
    ["δικαιόω", "I justify, vindicate"], ["διακονέω", "I serve"]],
    a: "διάκονος → Servant, deacon\nἀδικέω → I do wrong, treat unjustly\nδιακρίνω → I discriminate, judge, doubt\nδικαιόω → I justify, vindicate\nδιακονέω → I serve" },
  TF("1.3a", "ἄφεσις", "forgiveness", "TRUE"),
  TF("1.3b", "καινός", "old, worn out", "FALSE", "καινός = new. Old is παλαιός."),
  TF("1.3c", "εὐθέως", "immediately", "TRUE"),
  TF("1.3d", "ἡγέομαι", "I marry", "FALSE", "ἡγέομαι = I lead; I consider, regard. Marry is γαμέω."),
  TF("1.3e", "ἥκω", "I have", "FALSE", "ἥκω = I HAVE COME. Have is ἔχω."),
  MC("1.4a", "καθαρός", ["Clean", "Unclean", "Door", "Field"], "Clean"),
  MC("1.4b", "σωτήρ", ["Salvation", "Savior", "Sovereign", "Satan"], "Savior"),
  MC("1.4c", "καταργέω", ["I reckon", "I work", "I cancel", "I repent"], "I cancel"),
  MC("1.4d", "βούλομαι", ["I detest", "I am amazed", "I boast", "I wish"], "I wish"),
  MC("1.4e", "θεραπεύω", ["I find", "I heal", "I destroy", "I seek"], "I heal"),

  Q("Categories", "2.1", "What are the three major categories for the nominative case?", "Subject · Predicate nominative · Apposition"),
  Q("Categories", "2.2", "What are the five different categories of the substantival accusative?", "Direct object · Double accusative (object–complement) · Double accusative (person–thing) · Cognate accusative · Accusative subject of the infinitive · (also: Apposition)"),
  Q("Categories", "2.3", "What are five adjectival categories of the genitive?", "Any five of: Description · Possession · Relationship · Partitive · Attributive · Material/Content · Source"),
  Q("Categories", "2.4", "What are the two verbal uses of the genitive?", "Subjective · Objective"),
  Q("Categories", "2.5", "Dative categories under Pure (4), Locative (3), Instrumental (4)?", "Pure — Indirect object · Personal interest · Reference/respect · Possession\nLocative — Place · Time · Sphere\nInstrumental — Means · Manner · Agency · Association"),
  Q("Categories", "2.6", "What are the five types of particularizing articles?", "Simple identification · Par excellence · Monadic · With abstract nouns · Anaphoric (previous reference)"),
  Q("Categories", "2.7", "What are four types of adjectives?", "Attributive · Predicate · Substantival · Adverbial"),

  Q("Translation", "3.1", "Translate.", "All things came into being through him, and apart from him not one thing came into being that has come into being. (John 1:3)", { g: "πάντα δι’ αὐτοῦ ἐγένετο, καὶ χωρὶς αὐτοῦ ἐγένετο οὐδὲ ἕν ὃ γέγονεν" }),
  Q("Translation", "3.2", "Translate.", "Apart from the law the righteousness of God has been revealed (made known). (Rom 3:21)", { g: "χωρὶς νόμου δικαιοσύνη θεοῦ πεφανέρωται" }),
  Q("Translation", "3.3", "Translate.", "And immediately the Spirit drives him out. (Mark 1:12)", { g: "Καὶ εὐθὺς τὸ πνεῦμα αὐτὸν ἐκβάλλει" }),
  Q("Parsing", "3.4", "Parse.", "Perfect active indicative, 3rd singular, from γίνομαι — “has come into being.”", { g: "γέγονεν" }),
  Q("Parsing", "3.5", "Parse.", "Perfect middle/passive indicative, 3rd singular, from φανερόω — “has been revealed.”", { g: "πεφανέρωται" }),

  CL("4.1", "<u>Ἰωάννης</u> μαρτυρεῖ περὶ αὐτοῦ", "Nominative — subject."),
  CL("4.2", "Παῦλος <u>δοῦλος</u> Χριστοῦ Ἰησοῦ", "Nominative in apposition (to Παῦλος)."),
  CL("4.3", "ὁ λόγος <u>σὰρξ</u> ἐγένετο", "Predicate nominative (λόγος has the article → subject)."),
  CL("4.4", "οὕτως γὰρ ἠγάπησεν ὁ θεὸς <u>τὸν κόσμον</u>", "Accusative — direct object."),
  CL("4.5", "ἐγένετο Ἰωάννης [ὁ] βαπτίζων ἐν τῇ <u>ἐρήμῳ</u>", "Dative of place (locative)."),
  CL("4.6", "καὶ εἰσελθόντες εἰς τὸν οἶκον <u>Φιλίππου</u>", "Genitive of possession."),
  CL("4.7", "ἐμβὰς δὲ εἰς ἓν <u>τῶν πλοίων</u>", "Partitive genitive — one OF the boats."),
  CL("4.8", "Ἰάκωβον τὸν τοῦ <u>Ζεβεδαίου</u>", "Genitive of relationship — James, the son of Zebedee."),
  CL("4.9", "ἀγνοοῦντες γὰρ τὴν <u>τοῦ θεοῦ</u> δικαιοσύνην (Rom 10:3)", "Genitive of source/possession — the righteousness that comes from (belongs to) God."),
  CL("4.10", "ἔχετε πίστιν <u>θεοῦ</u>", "Objective genitive — faith IN God."),
  CL("4.11", "μείζων ἐστὶν ὁ θεὸς τῆς <u>καρδίας</u> ἡμῶν", "Genitive of comparison — greater THAN our heart."),
  CL("4.12", "δὸς δόξαν <u>τῷ θεῷ</u>", "Dative — indirect object."),
  CL("4.13", "κατακόπτων ἑαυτὸν <u>λίθοις</u>", "Dative of means — with stones."),
  CL("4.14", "ἀναστενάξας <u>τῷ πνεύματι</u> αὐτοῦ", "Dative of sphere — sighing deeply in his spirit."),
  CL("4.15", "εἰ δὲ <u>πνεύματι</u> ἄγεσθε", "Dative of agency — led BY the Spirit (a person)."),
  CL("4.16", "<u>ὁ</u> προφήτης εἶ σύ", "Article par excellence — THE Prophet."),
  CL("4.17", "<u>οἱ</u> δὲ εἶπαν αὐτῷ", "Article as personal pronoun — “they said.”"),
  CL("4.18", "ὁ <u>ἀγαθὸς</u> ἄνθρωπος", "Attributive (first attributive position)."),
  CL("4.19", "<u>ἀγαθὸς</u> ὁ ἄνθρωπος", "Predicate — “the man is good.”"),
  CL("4.20", "ὁ ἄνθρωπος ὁ <u>ἀγαθός</u>", "Attributive (second attributive position)."),

  Q("Diagram", 5, "Sentence diagram this.", "ἐβάπτισα (I baptized) — ἐγώ subject\n  ὑμᾶς — direct object\n  ὕδατι — dative of means\nδέ — joins the two clauses\nβαπτίσει (he will baptize) — αὐτός subject\n  ὑμᾶς — direct object\n  ἐν πνεύματι — means\n    ἁγίῳ — attributive → πνεύματι", { g: "ἐγὼ ἐβάπτισα ὑμᾶς ὕδατι, αὐτὸς δὲ βαπτίσει ὑμᾶς ἐν πνεύματι ἁγίῳ" }),

  Q("Ch. 12", "6.1", "What is a pronoun? AND list 3 types of pronouns.", "A word that stands in for a noun.\nAny three: Personal · Demonstrative · Relative · Interrogative · Indefinite · Reflexive · Reciprocal"),
  Q("Ch. 12", "6.2", "What is the difference between an improper and a proper preposition?", "Proper — CAN be added to a verb to form a compound verb.\nImproper — CANNOT (χωρίς, ἐνώπιον, ὀπίσω, ἄχρι, ἕως)."),
  Q("Ch. 12", "6.3", "What can an adverb modify?", "A verb, an adjective, another adverb."),

  Q("Further classification", "7a", "Name the case and classify.", "Accusative — direct object.", { g: "ἐγὼ ἐβάπτισα <u>ὑμᾶς</u> ὕδατι" }),
  Q("Further classification", "7b", "Name the case and classify.", "Dative — means (with water).", { g: "ἐγὼ ἐβάπτισα ὑμᾶς <u>ὕδατι</u>" }),
  Q("Further classification", "7c", "Name the case and classify.", "Dative (with ἐν) — means.", { g: "αὐτὸς δὲ βαπτίσει ὑμᾶς ἐν <u>πνεύματι</u> ἁγίῳ" }),
  Q("Further classification", "7d", "Name the case and classify.", "Genitive — objective: faith IN Jesus Christ. (Some argue subjective: the faithfulness OF Jesus Christ.)", { g: "δικαιοσύνη δὲ θεοῦ διὰ πίστεως <u>Ἰησοῦ</u> Χριστοῦ" }),
  Q("Further classification", "7e", "Name the case and classify.", "Nominative — subject.", { g: "<u>πάντες</u> γὰρ ἥμαρτον καὶ ὑστεροῦνται τῆς δόξης τοῦ θεοῦ" }),
  Q("Further classification", "7f", "Name the case and classify.", "Genitive — possession (God's glory). (δόξης itself is a genitive direct object of ὑστεροῦνται.)", { g: "πάντες γὰρ ἥμαρτον καὶ ὑστεροῦνται τῆς δόξης <u>τοῦ θεοῦ</u>" }),
  Q("Further classification", "7g", "Name the case and classify.", "Dative — time.", { g: "Ἐν <u>ἀρχῇ</u> ἦν ὁ λόγος" }),
  Q("Further classification", "7h", "Name the case and classify.", "Nominative — predicate nominative (no article, put first for emphasis: qualitative).", { g: "καὶ <u>θεὸς</u> ἦν ὁ λόγος" }),
  Q("Further classification", "7i", "Name the case and classify.", "Nominative — subject (it has the article).", { g: "καὶ θεὸς ἦν <u>ὁ λόγος</u>" }),

  Q("Extra credit", "5.1", "Classify the adjective.", "Ambiguous — no article at all, so attributive (“a good man”) or predicate (“a man is good”).", { g: "ἄνθρωπος ἀγαθός" }),
  Q("Extra credit", "5.2", "Which word is the predicate nominative, and why?", "ὁ χριστός — Ἰησοῦς is a proper name, and a proper name outranks an articular noun for subject. (ὁ υἱός is in apposition.)", { g: "Ἰησοῦς ἐστιν ὁ χριστὸς ὁ υἱὸς τοῦ θεοῦ" }),
  Q("Extra credit", "5.3", "δυνατός means…?", "able, powerful, possible", { g: "δυνατός" }),
  Q("Extra credit", "5.4", "περισσεύω means…?", "I abound, overflow, have more than enough", { g: "περισσεύω" }),
  Q("Extra credit", "5.5", "How can you distinguish an attributive adjective from a predicate adjective?", "The article. Attributive: the adjective has the article (ὁ ἀγαθὸς ἄνθρωπος, ὁ ἄνθρωπος ὁ ἀγαθός). Predicate: the noun has the article and the adjective does not (ἀγαθὸς ὁ ἄνθρωπος)."),
  Q("Extra credit", "5.6", "What prefix is often used on a verb when there is a dative of association?", "σύν (συν-)"),
  Q("Extra credit", "5.7", "Classify the underlined word.", "Dative of association — buried WITH him.", { g: "συνταφέντες <u>αὐτῷ</u> ἐν τῷ βαπτισμῷ" }),
  Q("Extra credit", "5.8", "ἁμαρτάνω means?", "I sin", { g: "ἁμαρτάνω" }),
  Q("Extra credit", "5.9", "Explain the Granville Sharp rule.", "One article + two singular, personal, non-proper nouns in the same case joined by καί → both refer to the same person."),
  Q("Extra credit", "5.10", "What is the difference between agency and means?", "Agency — a PERSON does it (ὑπό + gen., διά + gen., dative of agency).\nMeans — an impersonal INSTRUMENT is used (dative, ἐν + dat.)."),
  Q("Extra credit", "5.11", "Χριστός means?", "Christ, Messiah, Anointed One", { g: "Χριστός" }),
].map((c) => ({ ...c, id: `${c.src}|${c.sec}|${c.n ?? ""}|${c.g || c.p}` }));
})();
