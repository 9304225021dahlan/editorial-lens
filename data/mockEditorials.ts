import { DailyEdition } from "@/types/editorial";

export const MOCK_EDITION: DailyEdition = {
  date: "2026-10-24",
  displayDate: "October 24, 2026",
  status: "published",
  metadata: {
    totalArticles: 5,
    generatedAt: "2026-10-24T04:00:00Z",
    modelUsed: "gemini-2.5-flash"
  },
  vocabularyIndex: [],
  articles: [
    {
      id: "monetary-policy-dilemma",
      title: "Navigating the Tightrope: On RBI's Monetary Policy Dilemma",
      originalHeadline: "Balancing growth and stability: On the Reserve Bank of India’s ongoing interest rate conundrum",
      sourceUrl: "https://www.thehindu.com/opinion/editorial/monetary-policy-dilemma",
      publishedAt: "2026-10-24",
      author: "The Hindu Editorial Board",
      topicTag: "Monetary Policy",
      summaryHook: "Amid persistent core inflation stickiness and volatile global commodity prices, the Reserve Bank of India faces a formidable balancing act between supporting nascent private investment and anchoring price stability.",
      difficulty: "Advanced",
      tone: "Analytical & Cautiously Optimistic",
      estimatedReadTime: "4 min read",
      paragraphs: [
        {
          index: 1,
          originalText: "Amid persisting core inflation stickiness and volatile global commodity prices, the Reserve Bank of India (RBI) has maintained a notably hawkish posture, rebuffing calls from industry captains for an immediate rate cut.",
          simplifiedText: "Even though business leaders want lower interest rates to boost the economy, the RBI is keeping rates high because prices for everyday goods remain stubbornly elevated.",
          realWorldAnalogy: "Imagine driving a car down a steep hill; even though passengers want you to step on the gas, you keep your foot hovering over the brake to prevent losing control.",
          keyTakeaway: "The RBI is prioritizing long-term price stability over short-term growth stimulus.",
          highlightTokens: ["hawkish", "rebuffing", "stickiness"]
        },
        {
          index: 2,
          originalText: "Simultaneously, high-frequency economic indicators present a variegated picture of domestic demand. While urban consumption remains robust, underpinned by services and discretionary spending, rural demand exhibits a more subdued recovery trajectory.",
          simplifiedText: "Economic data shows a split reality: city residents are spending freely on travel and services, while rural households are still cautious with their budgets.",
          realWorldAnalogy: "Like a doctor trying to prescribe a single pill to two patients in the same room—one has a high fever while the other is shivering with a chill.",
          keyTakeaway: "Uneven recovery between urban and rural sectors complicates monetary policy decisions.",
          highlightTokens: ["variegated", "underpinned", "subdued"]
        },
        {
          index: 3,
          originalText: "Furthermore, external headwinds complicate the central bank’s calculus. Divergent monetary trajectories among major Western central banks risk triggering capital outflows and accentuating exchange rate volatility if domestic rates are prematurely lowered.",
          simplifiedText: "Global factors add more pressure. If the RBI cuts rates too early while foreign banks like the US Fed keep theirs high, international investors may pull money out of India and weaken the Rupee.",
          realWorldAnalogy: "Think of two adjacent swimming pools connected by a channel: if you drain water from one while the other stays full, water naturally rushes toward the higher level.",
          keyTakeaway: "Premature rate cuts could destabilize the Rupee by widening interest rate differentials with Western economies.",
          highlightTokens: ["headwinds", "calculus", "accentuating"]
        },
        {
          index: 4,
          originalText: "Consequently, the Monetary Policy Committee must eschew dogmatic rigidity in favor of calibrated liquidity management, ensuring that credit continues to flow to productive enterprises without jeopardizing the hard-won disinflationary momentum.",
          simplifiedText: "Therefore, policymakers should avoid being overly rigid and instead carefully manage cash supply in the banking system—helping genuine businesses borrow while keeping inflation on a downward path.",
          realWorldAnalogy: "Like a skilled chef adjusting the flame under a simmering pot: enough heat to cook the stew, but never so high that it boils over.",
          keyTakeaway: "Calibrated liquidity management and flexibility are essential to sustain disinflation without choking credit.",
          highlightTokens: ["eschew", "calibrated", "disinflationary"]
        }
      ],
      vocabulary: [
        {
          word: "hawkish",
          phonetic: "/ˈhɔː.kɪʃ/",
          partOfSpeech: "adjective",
          contextualMeaning: "Favoring relatively high interest rates to keep inflation under control, even at the cost of slower economic growth.",
          generalMeaning: "Advocating an aggressive, strict, or hardline approach, especially in foreign or economic policy.",
          synonyms: ["stringent", "tight", "conservative"],
          antonyms: ["dovish", "accommodative", "lenient"],
          exampleSentence: "The central bank adopted a hawkish tone after monthly consumer prices rose faster than expected."
        },
        {
          word: "variegated",
          phonetic: "/ˈveə.rɪ.ɡeɪ.tɪd/",
          partOfSpeech: "adjective",
          contextualMeaning: "Showing diverse, uneven, or mixed patterns across different economic sectors.",
          generalMeaning: "Exhibiting different colors or varied characteristics.",
          synonyms: ["diverse", "mixed", "heterogeneous"],
          antonyms: ["uniform", "homogeneous", "monolithic"],
          exampleSentence: "Quarterly earnings revealed a variegated landscape across manufacturing and retail."
        }
      ],
      quiz: [
        {
          id: "mpd-q1",
          questionNumber: 1,
          questionType: "Main Idea",
          question: "What is the central thesis of the editorial regarding the Reserve Bank of India's current monetary stance?",
          options: [
            "The RBI should immediately slash interest rates to stimulate lagging rural manufacturing.",
            "The RBI faces a delicate balancing act between anchoring persistent inflation and supporting uneven economic growth.",
            "Monetary policy is entirely ineffective against external oil price shocks.",
            "Urban consumption has collapsed, requiring emergency fiscal stimulus."
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraphs 1 and 4 highlight the RBI's need to balance disinflationary control against supporting productive credit and uneven growth.",
          relatedParagraphIndex: 1
        },
        {
          id: "mpd-q2",
          questionNumber: 2,
          questionType: "Vocabulary in Context",
          question: "In Paragraph 1, what does the phrase 'hawkish posture' imply about the RBI?",
          options: [
            "A willingness to print excess currency to fund public infrastructure.",
            "A preference for maintaining higher interest rates to curb inflation.",
            "An aggressive deregulation of commercial banking licenses.",
            "A plan to subsidize industrial borrowing directly."
          ],
          correctAnswerIndex: 1,
          explanation: "In monetary economics, a hawkish posture signifies prioritizing inflation control via tighter interest rates over rapid rate cuts.",
          relatedParagraphIndex: 1
        },
        {
          id: "mpd-q3",
          questionNumber: 3,
          questionType: "Factual / Logical",
          question: "According to Paragraph 2, how do urban and rural demand currently compare?",
          options: [
            "Rural demand is outpacing urban discretionary spending.",
            "Both urban and rural sectors are experiencing severe contraction.",
            "Urban consumption remains resilient while rural demand shows a slower recovery.",
            "Rural demand is driven solely by luxury service industries."
          ],
          correctAnswerIndex: 2,
          explanation: "Paragraph 2 contrasts robust urban consumption in services/discretionary spending with a more subdued rural recovery trajectory.",
          relatedParagraphIndex: 2
        },
        {
          id: "mpd-q4",
          questionNumber: 4,
          questionType: "Inference",
          question: "What risk does the editorial identify in Paragraph 3 if India lowers interest rates prematurely?",
          options: [
            "An immediate surge in rural agricultural exports.",
            "Capital outflows and increased exchange rate volatility for the Rupee.",
            "Complete alignment with Western central bank tightening cycles.",
            "Deflation in domestic real estate markets."
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraph 3 explains that cutting rates before Western central banks do risks triggering capital outflows and exchange rate volatility.",
          relatedParagraphIndex: 3
        }
        ,
        {
          id: "mpd-q5",
          questionNumber: 5,
          questionType: "Vocabulary in Context",
          question: "What does 'eschew' mean in the context of Paragraph 4?",
          options: [
            "Embrace wholeheartedly",
            "Deliberately avoid or abstain from",
            "Analyze statistically",
            "Postpone indefinitely"
          ],
          correctAnswerIndex: 1,
          explanation: "In Paragraph 4, 'eschew dogmatic rigidity' means the committee should deliberately avoid inflexible policies.",
          relatedParagraphIndex: 4
        },
        {
          id: "mpd-q6",
          questionNumber: 6,
          questionType: "Tone & Stance",
          question: "How would you best characterize the author's tone toward the RBI's policy approach?",
          options: [
            "Dismissive and hostile",
            "Pragmatic and cautiously analytical",
            "Indifferent and detached",
            "Unquestioningly celebratory"
          ],
          correctAnswerIndex: 1,
          explanation: "The author acknowledges the RBI's rationale against premature cuts while urging calibrated flexibility.",
          relatedParagraphIndex: 4
        },
        {
          id: "mpd-q7",
          questionNumber: 7,
          questionType: "Factual / Logical",
          question: "Which group is described in Paragraph 1 as urging the RBI for an immediate rate cut?",
          options: [
            "Western central bankers",
            "Rural agricultural cooperatives",
            "Industry captains",
            "Foreign institutional investors"
          ],
          correctAnswerIndex: 2,
          explanation: "Paragraph 1 explicitly states that the RBI has rebuffed calls from industry captains for an immediate rate cut.",
          relatedParagraphIndex: 1
        },
        {
          id: "mpd-q8",
          questionNumber: 8,
          questionType: "Inference",
          question: "What policy instrument does the editorial recommend in Paragraph 4 as an alternative to rigid rate stances?",
          options: [
            "Calibrated liquidity management",
            "Fixed currency pegging",
            "Mandatory price ceilings on commodities",
            "Abolishing the Monetary Policy Committee"
          ],
          correctAnswerIndex: 0,
          explanation: "Paragraph 4 explicitly recommends 'calibrated liquidity management' to support productive credit without hurting disinflation.",
          relatedParagraphIndex: 4
        }
      ]
    }
    ,
    {
      id: "federalism-governance-tussle",
      title: "Cooperative Federalism Under Strain: On Governor-State Friction",
      originalHeadline: "Checks and balances or political overreach: On the recurring friction between State governments and Governors",
      sourceUrl: "https://www.thehindu.com/opinion/editorial/federalism-governance-tussle",
      publishedAt: "2026-10-24",
      author: "The Hindu Editorial Board",
      topicTag: "Federalism",
      summaryHook: "The constitutional office of the Governor is increasingly becoming a flashpoint in Indian federalism, as prolonged delays in granting assent to State bills threaten democratic accountability.",
      difficulty: "Intermediate",
      tone: "Critical & Constitutional",
      estimatedReadTime: "4 min read",
      paragraphs: [
        {
          index: 1,
          originalText: "The framers of the Indian Constitution envisioned the Governor as a sagacious constitutional anchor—a neutral referee tasked with ensuring that State administrations function within fundamental law rather than acting as an instrument of partisan attrition.",
          simplifiedText: "The creators of India's Constitution intended Governors to be wise, neutral umpires who ensure state governments follow the law—not political tools used to wear down opposition-run states.",
          realWorldAnalogy: "Like a cricket umpire whose sole job is to enforce the rulebook fairly, regardless of which team happens to be batting.",
          keyTakeaway: "The Governor's office was designed to be neutral and non-partisan, not politically confrontational.",
          highlightTokens: ["sagacious", "partisan", "attrition"]
        },
        {
          index: 2,
          originalText: "Yet, in recent years, Raj Bhavans across several non-BJP-ruled States have become arenas of protracted confrontation, particularly through the indefinite withholding of assent to legislation duly enacted by elected Assemblies.",
          simplifiedText: "Recently, however, Governors' offices in several states have sparked long disputes by sitting indefinitely on bills that elected state lawmakers have already passed.",
          realWorldAnalogy: "Imagine a city council voting unanimously to repair a bridge, only for the administrative clerk to lock the paperwork in a drawer without saying yes or no.",
          keyTakeaway: "Sitting indefinitely on passed bills stalls democratic governance and creates institutional deadlock.",
          highlightTokens: ["protracted", "assent", "enacted"]
        },
        {
          index: 3,
          originalText: "Article 200 clearly delineates limited options: a Governor may grant assent, withhold it, return a non-money bill for reconsideration, or reserve it for presidential consideration. Using constitutional silence regarding timelines as a pocket veto subverts the mandate of the legislature.",
          simplifiedText: "Article 200 gives Governors strict choices—approve a bill, send it back once for review, or forward it to the President. Exploiting the lack of a strict deadline to freeze bills indefinitely undermines the voters' mandate.",
          realWorldAnalogy: "It is like exploiting a loophole in a board game where there is no turn timer, simply refusing to roll the dice so the other players can never move.",
          keyTakeaway: "Lack of an explicit deadline in Article 200 should not be abused as an indefinite pocket veto.",
          highlightTokens: ["delineates", "subverts", "mandate"]
        },
        {
          index: 4,
          originalText: "Recent Supreme Court admonitions reaffirming that Governors must act 'as soon as possible' provide welcome clarity. True cooperative federalism requires mutual institutional restraint and unwavering adherence to constitutional morality.",
          simplifiedText: "The Supreme Court's recent reminders that Governors must act promptly bring needed clarity. Healthy federalism depends on institutions respecting boundaries and following the spirit of the Constitution.",
          realWorldAnalogy: "Just as neighbors share a communal fence, peaceful coexistence relies on respecting property lines rather than constantly testing legal technicalities.",
          keyTakeaway: "Judicial clarity and constitutional morality are vital to restore trust between States and Governors.",
          highlightTokens: ["admonitions", "restraint", "morality"]
        }
      ],
      vocabulary: [
        {
          word: "sagacious",
          phonetic: "/səˈɡeɪ.ʃəs/",
          partOfSpeech: "adjective",
          contextualMeaning: "Demonstrating keen constitutional wisdom, sound judgment, and foresight.",
          generalMeaning: "Having or showing acute mental discernment and sound judgment.",
          synonyms: ["wise", "judicious", "perspicacious"],
          antonyms: ["foolish", "imprudent", "shortsighted"],
          exampleSentence: "The bench relied on sagacious precedent to resolve the jurisdictional dispute."
        },
        {
          word: "subverts",
          phonetic: "/səbˈvɜːts/",
          partOfSpeech: "verb",
          contextualMeaning: "Undermines the authority and democratic intent of the elected state legislature.",
          generalMeaning: "To undermine the power and authority of an established system or institution.",
          synonyms: ["undermines", "erodes", "destabilizes"],
          antonyms: ["upholds", "strengthens", "reinforces"],
          exampleSentence: "Arbitrary delays in public appointments can subvert institutional credibility."
        }
      ],
      quiz: [
        {
          id: "fgt-q1",
          questionNumber: 1,
          questionType: "Main Idea",
          question: "What is the primary concern raised in the editorial regarding the office of the Governor?",
          options: [
            "Governors lack sufficient administrative staff to process legislative documents.",
            "Indefinite withholding of assent to state bills threatens democratic accountability and federalism.",
            "State assemblies pass too many money bills without consulting the Union cabinet.",
            "The Supreme Court has overstepped its jurisdiction by interpreting Article 200."
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraphs 2 and 3 emphasize how indefinitely withholding assent subverts the legislature's democratic mandate.",
          relatedParagraphIndex: 2
        },
        {
          id: "fgt-q2",
          questionNumber: 2,
          questionType: "Vocabulary in Context",
          question: "In Paragraph 1, what does 'partisan attrition' suggest about how Governors should NOT act?",
          options: [
            "Neutral arbitrators of constitutional norms",
            "Political agents slowly wearing down elected state governments",
            "Financial auditors of municipal budgets",
            "Ceremonial hosts at national festivals"
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraph 1 contrasts a 'neutral referee' with 'an instrument of partisan attrition,' referring to politically motivated friction.",
          relatedParagraphIndex: 1
        },
        {
          id: "fgt-q3",
          questionNumber: 3,
          questionType: "Factual / Logical",
          question: "Which constitutional provision is cited in Paragraph 3 regarding a Governor's options on bills?",
          options: [
            "Article 356",
            "Article 200",
            "Article 370",
            "Article 124"
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraph 3 explicitly cites Article 200 as delineating the options available to a Governor regarding state legislation.",
          relatedParagraphIndex: 3
        },
        {
          id: "fgt-q4",
          questionNumber: 4,
          questionType: "Inference",
          question: "What does the phrase 'pocket veto' in Paragraph 3 refer to?",
          options: [
            "Signing a bill silently during an emergency session",
            "Exploiting the absence of a fixed constitutional deadline to keep a bill pending indefinitely",
            "Rejecting a bill on financial grounds during budget debates",
            "Delegating legislative approval to municipal corporations"
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraph 3 explains that using 'constitutional silence regarding timelines' to freeze bills acts as a pocket veto.",
          relatedParagraphIndex: 3
        }
        ,
        {
          id: "fgt-q5",
          questionNumber: 5,
          questionType: "Vocabulary in Context",
          question: "In Paragraph 4, 'admonitions' most closely means:",
          options: [
            "Warm endorsements",
            "Firm warnings or reprimands",
            "Financial penalties",
            "Secret negotiations"
          ],
          correctAnswerIndex: 1,
          explanation: "Supreme Court admonitions refer to firm judicial reminders or warnings to Governors to act promptly.",
          relatedParagraphIndex: 4
        },
        {
          id: "fgt-q6",
          questionNumber: 6,
          questionType: "Tone & Stance",
          question: "What is the editorial's stance on the Supreme Court's recent interventions?",
          options: [
            "Supportive, viewing them as bringing welcome constitutional clarity",
            "Skeptical, arguing that courts should avoid political disputes",
            "Critical, claiming the rulings expand executive overreach",
            "Dismissive, calling the rulings unenforceable"
          ],
          correctAnswerIndex: 0,
          explanation: "Paragraph 4 describes the Supreme Court's admonitions as providing 'welcome clarity.'",
          relatedParagraphIndex: 4
        },
        {
          id: "fgt-q7",
          questionNumber: 7,
          questionType: "Factual / Logical",
          question: "According to Paragraph 3, which action can a Governor NOT take with a Money Bill?",
          options: [
            "Grant assent",
            "Return it for legislative reconsideration",
            "Reserve it for the President",
            "Acknowledge its passage"
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraph 3 specifies that a Governor may return a 'non-money bill' for reconsideration, implying money bills cannot be returned this way.",
          relatedParagraphIndex: 3
        },
        {
          id: "fgt-q8",
          questionNumber: 8,
          questionType: "Main Idea",
          question: "What does Paragraph 4 conclude is required for true cooperative federalism?",
          options: [
            "Eliminating the post of Governor altogether",
            "Mutual institutional restraint and adherence to constitutional morality",
            "Granting Governors veto power over municipal taxes",
            "Replacing state assemblies with parliamentary committees"
          ],
          correctAnswerIndex: 1,
          explanation: "The concluding sentence states that true cooperative federalism requires mutual institutional restraint and constitutional morality.",
          relatedParagraphIndex: 4
        }
      ]
    }
    ,
    {
      id: "international-relations-quad",
      title: "Strategic Autonomy in a Multipolar Order: India's Global Balancing Act",
      originalHeadline: "Walking the diplomatic tightrope: Navigating middle-power diplomacy amid heightened global rivalries",
      sourceUrl: "https://www.thehindu.com/opinion/editorial/international-relations-quad",
      publishedAt: "2026-10-24",
      author: "The Hindu Editorial Board",
      topicTag: "Geopolitics",
      summaryHook: "As geopolitical fault lines harden between major power blocs, New Delhi's doctrine of strategic autonomy faces an acute test in balancing security partnerships with Global South solidarity.",
      difficulty: "Advanced",
      tone: "Strategic & Nuanced",
      estimatedReadTime: "4.5 min read",
      paragraphs: [
        {
          index: 1,
          originalText: "In an increasingly fractured international order marked by escalating great-power competition, India’s foreign policy continues to be anchored in the doctrine of strategic autonomy—engaging simultaneously with groupings as disparate as the Quad and BRICS.",
          simplifiedText: "As global superpowers clash, India continues to keep its diplomatic independence, maintaining partnerships with rival blocs such as the US-led Quad and the BRICS coalition at the same time.",
          realWorldAnalogy: "Like a seasoned merchant who keeps strong business ties with competing neighborhoods instead of locking into an exclusive contract with just one.",
          keyTakeaway: "Strategic autonomy enables India to engage across rival geopolitical blocs simultaneously.",
          highlightTokens: ["fractured", "doctrine", "disparate"]
        },
        {
          index: 2,
          originalText: "Critics in Western capitals frequently mischaracterize this calibrated non-alignment as fence-sitting. However, New Delhi’s pragmatic approach prioritizes tangible national interests: securing energy resilience, diversifying defense procurement, and fortifying critical technology supply chains.",
          simplifiedText: "Some Western observers accuse India of avoiding taking sides, but India's practical goal is protecting its own core needs—affordable energy, varied defense suppliers, and reliable tech supply chains.",
          realWorldAnalogy: "Buying ingredients from multiple farms isn't indecisiveness; it ensures your kitchen stays open even if one supplier faces a drought.",
          keyTakeaway: "Multi-alignment serves pragmatic economic, energy, and technological resilience rather than indecision.",
          highlightTokens: ["calibrated", "pragmatic", "fortifying"]
        },
        {
          index: 3,
          originalText: "Simultaneously, India has sought to position itself as a credible interlocutor for the Global South, championing debt restructuring, equitable climate financing, and reforms of archaic multilateral institutions like the United Nations Security Council.",
          simplifiedText: "At the same time, India has stepped up as a voice for developing countries—pushing for fairer debt relief, climate funding, and long-overdue updates to institutions like the UN Security Council.",
          realWorldAnalogy: "Acting as the spokesperson for smaller tenants in a housing association so the board updates outdated rules written decades ago.",
          keyTakeaway: "Championing Global South concerns bolsters India's diplomatic leadership beyond bilateral ties.",
          highlightTokens: ["interlocutor", "equitable", "archaic"]
        },
        {
          index: 4,
          originalText: "Nevertheless, sustaining this delicate equilibrium will demand deft statecraft. As regional flashpoints intensify and trade protectionism resurges, India must ensure that tactical flexibility does not inadvertently alienate indispensable security partners.",
          simplifiedText: "Maintaining this careful balance won't be easy. With rising global conflicts and trade barriers, India must handle its flexible diplomacy carefully so key defense allies don't lose trust.",
          realWorldAnalogy: "Juggling multiple glass spheres requires agility—focusing too heavily on catching one can cause another to slip.",
          keyTakeaway: "Deft diplomacy is required to prevent tactical flexibility from eroding trust with vital allies.",
          highlightTokens: ["equilibrium", "deft", "indispensable"]
        }
      ],
      vocabulary: [
        {
          word: "disparate",
          phonetic: "/ˈdɪs.pər.ət/",
          partOfSpeech: "adjective",
          contextualMeaning: "Fundamentally different or contrasting in political alignment and membership.",
          generalMeaning: "Essentially different in kind; not allowing comparison.",
          synonyms: ["contrasting", "divergent", "distinct"],
          antonyms: ["similar", "homogeneous", "aligned"],
          exampleSentence: "The summit brought together disparate stakeholders from labor unions and tech conglomerates."
        },
        {
          word: "interlocutor",
          phonetic: "/ˌɪn.təˈlɒk.jʊ.tər/",
          partOfSpeech: "noun",
          contextualMeaning: "A diplomatic intermediary or spokesperson representing shared interests in global dialogue.",
          generalMeaning: "A person who takes part in a dialogue or conversation.",
          synonyms: ["mediator", "spokesperson", "envoy"],
          antonyms: ["bystander", "adversary"],
          exampleSentence: "The envoy served as a trusted interlocutor during the protracted peace talks."
        }
      ],
      quiz: [
        {
          id: "irq-q1",
          questionNumber: 1,
          questionType: "Main Idea",
          question: "What core foreign policy principle is examined throughout this editorial?",
          options: [
            "Complete diplomatic isolation from multilateral blocs",
            "Strategic autonomy in balancing diverse international partnerships",
            "Forming an exclusive military alliance with BRICS nations",
            "Abandoning the Global South to focus solely on European trade"
          ],
          correctAnswerIndex: 1,
          explanation: "The editorial centers on India's doctrine of strategic autonomy—engaging with disparate blocs like the Quad and BRICS.",
          relatedParagraphIndex: 1
        },
        {
          id: "irq-q2",
          questionNumber: 2,
          questionType: "Inference",
          question: "How does the editorial counter Western criticism that India is 'fence-sitting'?",
          options: [
            "By arguing India plans to join NATO next year",
            "By showing India's approach pragmatically secures energy, defense, and tech interests",
            "By claiming India refuses to trade with Western nations",
            "By noting that multilateral groupings have no real influence"
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraph 2 explains that India's pragmatic stance prioritizes energy resilience, diversified defense procurement, and supply chains.",
          relatedParagraphIndex: 2
        },
        {
          id: "irq-q3",
          questionNumber: 3,
          questionType: "Vocabulary in Context",
          question: "What does 'archaic' mean in the context of Paragraph 3?",
          options: [
            "Recently established and experimental",
            "Outdated and no longer suited to modern realities",
            "Financially bankrupt",
            "Highly secretive"
          ],
          correctAnswerIndex: 1,
          explanation: "Calling the UN Security Council 'archaic' suggests its structure is outdated and requires reform to reflect contemporary geopolitics.",
          relatedParagraphIndex: 3
        },
        {
          id: "irq-q4",
          questionNumber: 4,
          questionType: "Factual / Logical",
          question: "Which of the following is NOT listed in Paragraph 3 as a Global South priority India champions?",
          options: [
            "Debt restructuring",
            "Equitable climate financing",
            "UN Security Council reforms",
            "Tariff wars against developing nations"
          ],
          correctAnswerIndex: 3,
          explanation: "Paragraph 3 lists debt restructuring, equitable climate financing, and multilateral institutional reforms.",
          relatedParagraphIndex: 3
        }
        ,
        {
          id: "irq-q5",
          questionNumber: 5,
          questionType: "Vocabulary in Context",
          question: "In Paragraph 4, 'deft statecraft' refers to:",
          options: [
            "Military aggression",
            "Skillful and nimble diplomatic management",
            "Rigid ideological stubbornness",
            "Domestic tax collection"
          ],
          correctAnswerIndex: 1,
          explanation: "'Deft' means skillful and quick; combined with statecraft, it refers to nimble, nuanced diplomacy.",
          relatedParagraphIndex: 4
        },
        {
          id: "irq-q6",
          questionNumber: 6,
          questionType: "Tone & Stance",
          question: "What cautionary note does the editorial strike in Paragraph 4?",
          options: [
            "India should cease all diplomatic dialogues immediately.",
            "Tactical flexibility must be managed carefully so essential security allies are not alienated.",
            "Trade protectionism will permanently eliminate international trade.",
            "BRICS and the Quad will soon merge into a single organization."
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraph 4 warns that tactical flexibility must not inadvertently alienate indispensable security partners.",
          relatedParagraphIndex: 4
        },
        {
          id: "irq-q7",
          questionNumber: 7,
          questionType: "Factual / Logical",
          question: "Which two contrasting groupings are explicitly mentioned in Paragraph 1?",
          options: [
            "ASEAN and OPEC",
            "The Quad and BRICS",
            "G7 and Mercosur",
            "SAARC and NATO"
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraph 1 specifically mentions India engaging simultaneously with 'the Quad and BRICS.'",
          relatedParagraphIndex: 1
        },
        {
          id: "irq-q8",
          questionNumber: 8,
          questionType: "Inference",
          question: "Why does the author mention 'diversifying defense procurement' in Paragraph 2?",
          options: [
            "To demonstrate how multi-alignment reduces over-reliance on any single geopolitical supplier",
            "To critique domestic defense manufacturing",
            "To argue that India should stop buying military equipment",
            "To support higher tariffs on imported consumer electronics"
          ],
          correctAnswerIndex: 0,
          explanation: "Diversifying defense procurement illustrates how engaging multiple partners protects national security resilience.",
          relatedParagraphIndex: 2
        }
      ]
    }
    ,
    {
      id: "climate-action-cop",
      title: "Bridging the Climate Finance Gap: On Energy Transition Mandates",
      originalHeadline: "Fairness in decarbonization: Fulfilling renewable targets while ensuring equitable energy access",
      sourceUrl: "https://www.thehindu.com/opinion/editorial/climate-action-cop",
      publishedAt: "2026-10-24",
      author: "The Hindu Editorial Board",
      topicTag: "Climate Change",
      summaryHook: "Meeting ambitious net-zero targets requires more than domestic renewable expansion; it demands binding climate finance commitments from historically high-emitting nations and resilient grid infrastructure.",
      difficulty: "Intermediate",
      tone: "Urgent & Equity-Focused",
      estimatedReadTime: "4 min read",
      paragraphs: [
        {
          index: 1,
          originalText: "As extreme weather events inflict unprecedented devastation across South Asia, the imperative for rapid decarbonization has moved from abstract policy projection to immediate existential necessity.",
          simplifiedText: "With severe floods, heatwaves, and storms causing massive damage across South Asia, cutting carbon emissions is no longer a distant goal—it is an urgent necessity for survival.",
          realWorldAnalogy: "Like noticing smoke in the hallway: fire safety stops being a routine drill and becomes an immediate emergency.",
          keyTakeaway: "Escalating climate disasters make rapid decarbonization an urgent priority.",
          highlightTokens: ["unprecedented", "imperative", "decarbonization"]
        },
        {
          index: 2,
          originalText: "However, the clean energy transition in developing economies remains severely constrained by a chronic deficit in concessional climate finance and sluggish technology transfer from industrialized nations that bear historical responsibility for cumulative emissions.",
          simplifiedText: "Still, poorer and developing countries struggle to switch to green energy because wealthy nations—who caused most historical pollution—haven't delivered enough low-cost funding or shared clean technology.",
          realWorldAnalogy: "Asking a runner to finish a marathon faster without providing proper shoes, while wealthier runners hold onto the gear.",
          keyTakeaway: "Lack of affordable climate finance and tech transfer slows green transitions in developing nations.",
          highlightTokens: ["concessional", "sluggish", "cumulative"]
        },
        {
          index: 3,
          originalText: "Domestically, India's rapid strides in solar capacity and green hydrogen initiatives are commendable, yet intermittent renewable generation underscores the pressing need to modernize transmission grids and scale battery storage.",
          simplifiedText: "Inside India, solar power and green hydrogen are growing impressively. But because the sun doesn't shine 24/7, upgrading power grids and building large batteries is critical.",
          realWorldAnalogy: "Installing giant rainwater harvesting tanks on your roof only works well if you also build sturdy pipes and storage barrels to hold the water for dry days.",
          keyTakeaway: "Grid modernization and energy storage must keep pace with solar and wind expansion.",
          highlightTokens: ["commendable", "intermittent", "underscores"]
        },
        {
          index: 4,
          originalText: "Ultimately, climate justice hinges on aligning emission reduction pathways with poverty alleviation, ensuring that vulnerable communities do not bear punitive energy costs during the transition away from fossil fuels.",
          simplifiedText: "True climate fairness means reducing pollution without making energy unaffordable for low-income families, protecting vulnerable citizens as the world shifts away from coal and oil.",
          realWorldAnalogy: "Renovating a public transit system shouldn't mean raising ticket prices so high that daily commuters can no longer afford to get to work.",
          keyTakeaway: "An equitable transition must protect vulnerable households from punitive energy costs.",
          highlightTokens: ["alleviation", "punitive", "vulnerable"]
        }
      ],
      vocabulary: [
        {
          word: "concessional",
          phonetic: "/kənˈseʃ.ən.əl/",
          partOfSpeech: "adjective",
          contextualMeaning: "Offered on below-market, favorable financial terms such as very low interest rates or long repayment periods.",
          generalMeaning: "Granted as a concession or privilege; offered on more favorable terms than standard market rates.",
          synonyms: ["subsidized", "favorable", "preferential"],
          antonyms: ["commercial", "market-rate", "punitive"],
          exampleSentence: "Multilateral banks pledged concessional loans to finance coastal flood defenses."
        },
        {
          word: "intermittent",
          phonetic: "/ˌɪn.təˈmɪt.ənt/",
          partOfSpeech: "adjective",
          contextualMeaning: "Occurring at irregular intervals rather than continuously, as with weather-dependent solar or wind power.",
          generalMeaning: "Occurring at irregular intervals; not continuous or steady.",
          synonyms: ["sporadic", "periodic", "fluctuating"],
          antonyms: ["continuous", "constant", "uninterrupted"],
          exampleSentence: "Grid operators rely on utility-scale batteries to smooth out intermittent wind power generation."
        }
      ],
      quiz: [
        {
          id: "cac-q1",
          questionNumber: 1,
          questionType: "Main Idea",
          question: "What central challenge does the editorial highlight regarding the global energy transition?",
          options: [
            "Solar technology is fundamentally incapable of generating electricity at scale.",
            "Achieving rapid decarbonization requires bridging climate finance gaps and safeguarding equity.",
            "Developing nations are completely unwilling to invest in green hydrogen.",
            "Extreme weather events have no connection to cumulative emissions."
          ],
          correctAnswerIndex: 1,
          explanation: "The editorial stresses the urgency of decarbonization alongside concessional climate finance, grid upgrades, and climate justice.",
          relatedParagraphIndex: 2
        },
        {
          id: "cac-q2",
          questionNumber: 2,
          questionType: "Factual / Logical",
          question: "According to Paragraph 2, why do industrialized nations hold special responsibility in climate action?",
          options: [
            "They produce the world's cheapest solar panels.",
            "They bear historical responsibility for cumulative emissions.",
            "They suffer zero impacts from climate change.",
            "They control all global fossil fuel reserves."
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraph 2 notes that industrialized nations 'bear historical responsibility for cumulative emissions.'",
          relatedParagraphIndex: 2
        },
        {
          id: "cac-q3",
          questionNumber: 3,
          questionType: "Vocabulary in Context",
          question: "In Paragraph 3, why does the author describe renewable generation as 'intermittent'?",
          options: [
            "Because solar and wind energy output fluctuates based on weather and time of day",
            "Because renewable plants are regularly shut down by labor strikes",
            "Because green hydrogen cannot be transported via pipelines",
            "Because government subsidies expire every six months"
          ],
          correctAnswerIndex: 0,
          explanation: "Intermittent renewable generation fluctuates naturally, underscoring the need for transmission grids and battery storage.",
          relatedParagraphIndex: 3
        },
        {
          id: "cac-q4",
          questionNumber: 4,
          questionType: "Inference",
          question: "What technical investments does Paragraph 3 identify as essential for supporting India's solar expansion?",
          options: [
            "Building more coal-fired thermal plants in coastal zones",
            "Modernizing transmission grids and scaling battery storage",
            "Eliminating residential rooftop solar installations",
            "Importing liquefied natural gas exclusively"
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraph 3 states that intermittent generation underscores 'the pressing need to modernize transmission grids and scale battery storage.'",
          relatedParagraphIndex: 3
        }
        ,
        {
          id: "cac-q5",
          questionNumber: 5,
          questionType: "Vocabulary in Context",
          question: "In Paragraph 4, 'punitive energy costs' refers to energy prices that are:",
          options: [
            "Subsidized by international grants",
            "Severely burdensome or punishing for ordinary households",
            "Fixed by municipal courts as legal fines",
            "Negligible for industrial manufacturers"
          ],
          correctAnswerIndex: 1,
          explanation: "'Punitive' describes costs so high that they severely burden vulnerable communities during the green transition.",
          relatedParagraphIndex: 4
        },
        {
          id: "cac-q6",
          questionNumber: 6,
          questionType: "Tone & Stance",
          question: "How does the editorial evaluate India's domestic renewable capacity progress in Paragraph 3?",
          options: [
            "As commendable, though requiring complementary grid and storage infrastructure",
            "As a total failure compared to global averages",
            "As unnecessary given recent weather patterns",
            "As overly focused on nuclear power"
          ],
          correctAnswerIndex: 0,
          explanation: "Paragraph 3 explicitly calls India's strides in solar and green hydrogen 'commendable' while highlighting grid/storage needs.",
          relatedParagraphIndex: 3
        },
        {
          id: "cac-q7",
          questionNumber: 7,
          questionType: "Main Idea",
          question: "According to Paragraph 4, what does 'climate justice' fundamentally depend upon?",
          options: [
            "Aligning emission cuts with poverty alleviation so vulnerable communities are protected",
            "Halting all economic growth in South Asia until 2050",
            "Privatizing all rural electricity boards immediately",
            "Removing environmental standards for heavy industry"
          ],
          correctAnswerIndex: 0,
          explanation: "Paragraph 4 states climate justice hinges on aligning emission reduction with poverty alleviation and avoiding punitive costs for the vulnerable.",
          relatedParagraphIndex: 4
        },
        {
          id: "cac-q8",
          questionNumber: 8,
          questionType: "Factual / Logical",
          question: "What two external barriers in Paragraph 2 constrain developing nations' clean energy transition?",
          options: [
            "Lack of sunlight and lack of skilled engineers",
            "A deficit in concessional climate finance and sluggish technology transfer",
            "Excess battery supply and low electricity demand",
            "Over-regulation of coal exports and high tariffs"
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraph 2 points to 'a chronic deficit in concessional climate finance and sluggish technology transfer.'",
          relatedParagraphIndex: 2
        }
      ]
    }
    ,
    {
      id: "ai-governance-ethics",
      title: "Guardrails for AI Innovation: On Regulating Synthetic Intelligence",
      originalHeadline: "Code and accountability: Fostering technological innovation while mitigating algorithmic risks",
      sourceUrl: "https://www.thehindu.com/opinion/editorial/ai-governance-ethics",
      publishedAt: "2026-10-24",
      author: "The Hindu Editorial Board",
      topicTag: "Science & Tech",
      summaryHook: "As generative AI proliferates across public services and media ecosystems, India must craft a balanced regulatory architecture that curbs algorithmic bias and deepfakes without stifling startup innovation.",
      difficulty: "Intermediate",
      tone: "Balanced & Forward-Looking",
      estimatedReadTime: "4 min read",
      paragraphs: [
        {
          index: 1,
          originalText: "The rapid proliferation of generative artificial intelligence has unlocked transformative productivity gains, yet it has simultaneously magnified systemic risks ranging from entrenched algorithmic bias to the erosion of informational trust.",
          simplifiedText: "Generative AI tools are spreading rapidly and making work much faster, but they also bring serious dangers—such as repeating unfair human prejudices and making it harder to tell what news is real.",
          realWorldAnalogy: "Like the arrival of high-speed highways: commuters travel much faster, yet without lane markings and speed limits, accidents become far more severe.",
          keyTakeaway: "Generative AI delivers huge productivity benefits alongside major algorithmic and trust risks.",
          highlightTokens: ["proliferation", "entrenched", "erosion"]
        },
        {
          index: 2,
          originalText: "Particularly alarming is the weaponization of synthetic media and hyper-realistic deepfakes during electoral cycles, alongside unresolved disputes over copyright infringement in datasets scraped indiscriminately from creators.",
          simplifiedText: "Especially troubling is how fake AI videos and audio are used to mislead voters during elections, as well as fierce legal battles over AI models training on artists' and writers' work without permission.",
          realWorldAnalogy: "Imagine someone secretly photocopying thousands of authors' books to open a competing bookstore while using forged videos to impersonate local officials.",
          keyTakeaway: "Electoral deepfakes and unauthorized data scraping demand clear legal guardrails.",
          highlightTokens: ["weaponization", "infringement", "indiscriminately"]
        },
        {
          index: 3,
          originalText: "Globally, regulatory philosophies diverge sharply: while the European Union has enacted a comprehensive, risk-tiered statutory framework, other jurisdictions favor nimble, sector-specific guidelines to avoid chilling nascent domestic startups.",
          simplifiedText: "Around the world, governments disagree on how to regulate AI. Europe passed strict, sweeping laws categorizing risks, while other nations prefer lighter, flexible rules so young tech startups aren't crushed by red tape.",
          realWorldAnalogy: "One school enforces a strict universal dress code and rulebook for every club, while another sets basic safety rules and lets each club adapt as it grows.",
          keyTakeaway: "Regulatory approaches range from strict statutory frameworks like the EU AI Act to flexible sector-specific rules.",
          highlightTokens: ["diverge", "statutory", "nascent"]
        },
        {
          index: 4,
          originalText: "For India, the optimal trajectory lies in a sovereign, pro-innovation governance model—mandating transparent watermarking, rigorous algorithmic audits for high-stakes public deployments, and equitable access to public compute infrastructure.",
          simplifiedText: "India's best path is a homegrown framework that encourages innovation while requiring clear AI labels (watermarks), strict fairness checks for sensitive public tools, and shared computing resources for startups.",
          realWorldAnalogy: "Building a well-lit public research park: anyone can enter and invent, provided every vehicle has headlights, safety brakes, and clear license plates.",
          keyTakeaway: "India needs transparent watermarking, high-stakes audits, and accessible public compute to govern AI responsibly.",
          highlightTokens: ["sovereign", "audits", "equitable"]
        }
      ],
      vocabulary: [
        {
          word: "proliferation",
          phonetic: "/prəˌlɪf.ərˈeɪ.ʃən/",
          partOfSpeech: "noun",
          contextualMeaning: "Rapid multiplication and widespread adoption of generative AI systems.",
          generalMeaning: "Rapid increase in the numbers or amount of something.",
          synonyms: ["expansion", "surge", "multiplication"],
          antonyms: ["decline", "contraction", "scarcity"],
          exampleSentence: "The proliferation of mobile payment apps transformed small-scale retail across the country."
        },
        {
          word: "statutory",
          phonetic: "/ˈstætʃ.ə.tər.i/",
          partOfSpeech: "adjective",
          contextualMeaning: "Enacted and legally enforced through formal parliamentary legislation rather than voluntary guidelines.",
          generalMeaning: "Required, permitted, or enacted by statute (written law).",
          synonyms: ["legislative", "mandated", "codified"],
          antonyms: ["voluntary", "discretionary", "informal"],
          exampleSentence: "The agency was granted statutory authority to penalize deceptive data practices."
        }
      ],
      quiz: [
        {
          id: "aig-q1",
          questionNumber: 1,
          questionType: "Main Idea",
          question: "What balanced goal does the editorial advocate for AI governance in India?",
          options: [
            "Banning generative AI models entirely until 2030",
            "Crafting guardrails against algorithmic harms and deepfakes without stifling innovation",
            "Allowing unchecked data scraping with zero copyright protections",
            "Copying the European Union's legislation word for word"
          ],
          correctAnswerIndex: 1,
          explanation: "The summary and Paragraph 4 argue for a pro-innovation framework paired with watermarking, audits, and safety guardrails.",
          relatedParagraphIndex: 4
        },
        {
          id: "aig-q2",
          questionNumber: 2,
          questionType: "Factual / Logical",
          question: "Which two immediate concerns are highlighted in Paragraph 2?",
          options: [
            "Semiconductor shortages and rising electricity tariffs",
            "Electoral deepfakes and unauthorized copyright data scraping",
            "Hardware export bans and underwater cable damage",
            "Lack of programming talent and slow internet speeds"
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraph 2 points to synthetic media/deepfakes during elections and copyright infringement from indiscriminate scraping.",
          relatedParagraphIndex: 2
        },
        {
          id: "aig-q3",
          questionNumber: 3,
          questionType: "Vocabulary in Context",
          question: "In Paragraph 1, what does 'erosion of informational trust' mean?",
          options: [
            "Physical damage to fiber-optic internet cables",
            "Gradual weakening of public confidence in what information is authentic",
            "Faster indexing of academic libraries",
            "Increased transparency in public broadcasting"
          ],
          correctAnswerIndex: 1,
          explanation: "Erosion of informational trust refers to declining public confidence in authentic news/media due to synthetic misinformation.",
          relatedParagraphIndex: 1
        },
        {
          id: "aig-q4",
          questionNumber: 4,
          questionType: "Inference",
          question: "Why do some jurisdictions prefer nimble, sector-specific guidelines over strict statutory laws (Paragraph 3)?",
          options: [
            "To completely eliminate consumer privacy rights",
            "To avoid chilling or overburdening emerging domestic startups",
            "Because courts lack jurisdiction over software companies",
            "Because AI models cannot be audited technically"
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraph 3 notes that some jurisdictions favor nimble guidelines 'to avoid chilling nascent domestic startups.'",
          relatedParagraphIndex: 3
        }
        ,
        {
          id: "aig-q5",
          questionNumber: 5,
          questionType: "Vocabulary in Context",
          question: "What does 'nascent' mean in Paragraph 3?",
          options: [
            "Long-established and monopolistic",
            "Just beginning to develop and showing future potential",
            "Legally bankrupt",
            "State-owned"
          ],
          correctAnswerIndex: 1,
          explanation: "'Nascent domestic startups' refers to newly emerging, early-stage startup companies.",
          relatedParagraphIndex: 3
        },
        {
          id: "aig-q6",
          questionNumber: 6,
          questionType: "Factual / Logical",
          question: "Which three pillars does Paragraph 4 recommend for India's sovereign AI governance model?",
          options: [
            "Total censorship, hardware tariffs, and private monopolies",
            "Transparent watermarking, algorithmic audits for high-stakes deployments, and equitable public compute access",
            "Eliminating startup grants, banning open-source code, and taxing cloud storage",
            "Mandatory biometric logins, international arbitration, and zero regulation"
          ],
          correctAnswerIndex: 1,
          explanation: "Paragraph 4 specifically recommends transparent watermarking, rigorous algorithmic audits, and equitable access to public compute.",
          relatedParagraphIndex: 4
        },
        {
          id: "aig-q7",
          questionNumber: 7,
          questionType: "Tone & Stance",
          question: "How would you describe the editorial's attitude toward generative AI technology?",
          options: [
            "Luddite and completely hostile to technological progress",
            "Constructive—recognizing transformative productivity benefits while insisting on accountability",
            "Complacent—assuming markets will self-correct every risk automatically",
            "Sarcastic and dismissive"
          ],
          correctAnswerIndex: 1,
          explanation: "The editorial acknowledges transformative productivity gains while advocating pragmatic guardrails.",
          relatedParagraphIndex: 1
        },
        {
          id: "aig-q8",
          questionNumber: 8,
          questionType: "Inference",
          question: "Why does Paragraph 4 highlight 'high-stakes public deployments' for algorithmic audits?",
          options: [
            "Because errors in critical public tools (like healthcare, welfare, or policing) carry severe societal consequences",
            "Because entertainment apps require government licensing",
            "Because public deployments never use private datasets",
            "Because watermarking only works on government servers"
          ],
          correctAnswerIndex: 0,
          explanation: "High-stakes public deployments directly impact citizens' rights and welfare, making fairness and accuracy audits critical.",
          relatedParagraphIndex: 4
        }
      ]
    }
  ]
};
