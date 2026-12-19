import type { CardData } from "../card-types";

export const TC148: CardData = {
  id: "TC148",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC148/TC148_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC148/TC148_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC148/TC148_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC148/TC148_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC148/TC148_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Oppenheimer (2006), Consequences of erudite vernacular (Appl Cogn Psychol)",
      url: "https://doi.org/10.1002/acp.1178",
    },
    {
      label:
        "Shulman, Markowitz & Rogers (2024), Reading dies in complexity (Science Advances)",
      url: "https://doi.org/10.1126/sciadv.adn2555",
    },
    {
      label:
        "Stoll et al. (2022), Plain language summaries: Systematic review (PLOS ONE)",
      url: "https://doi.org/10.1371/journal.pone.0268789",
    },
  ],
  whyItWorks:
    "Many speakers reach for big abstract nouns, insider acronyms, and corporate buzzwords to sound credible, yet it backfires. Oppenheimer (2006) showed that needlessly complex wording lowers how intelligent and trustworthy readers rate the author because it makes ideas harder to process. Shulman, Markowitz and Rogers (2024) found that complex jargon cuts engagement and comprehension, while Stoll et al. (2022) showed plain-language summaries measurably improve understanding across general readers. Swapping fog for concrete verbs and everyday nouns lets people grasp what actually happens on the first listen.",
  whatItIsNot: [
    "Not talking down to people or dumbing down an important distinction.",
    "Not cutting out an accurate technical word when a specialist genuinely needs it.",
    "Not just making a message shorter while keeping the same foggy nouns.",
    "Not mocking someone who just used jargon in a meeting.",
    "Not skipping consent or real trade-offs for the sake of a catchy slogan.",
  ],
  overview: {
    coreFormula: [
      "Catch the foggy word, acronym, or abstract noun ('optimise', 'resourcing constraint', 'sub-optimal').",
      "Ask yourself: what would a person actually see or have to do tomorrow?",
      "Say that in concrete verbs and everyday nouns: 'In plain terms, the bill goes up twenty bucks a month.'",
    ],
    minimumViableMove:
      "Swap insider jargon for plain everyday words that say what actually happens.",
    impact: "High",
    difficulty: "Easy-Medium",
    misuse:
      "Stripping out necessary precision in legal, medical, or safety contexts, or translating someone else's words in a condescending tone that makes them look silly in front of a group.",
    bestFor: [
      "Explaining work, tech, money, or trades quotes to friends or family",
      "Translating acronyms and buzzwords in mixed meetings without embarrassing anyone",
      "Rewriting stiff emails, notices, or club rules before hitting send",
      "Checking whether everyone in the room actually agrees on the same action",
      "Turning vague complaints into concrete everyday speech",
    ],
  },
  notFor: [
    "Two specialists talking quickly in precise shorthand they both share.",
    "Legal, safety, or clinical terms where exact wording is required (use the exact term and add a plain explanation beside it).",
    "Moments where the other person needs empathy before any explanation.",
    "A group of experts working through a technical decision where the exact term matters.",
    "Quoting a rule or a contract clause, where you should read it out exactly and then explain it.",
    "Moments when your words are being minuted and the original wording is needed.",
  ],
  phraseBank: [
    {
      id: "everyday-translations",
      label: "Everyday translations",
      tag: "Putting fog into kitchen-table English",
      tone: "Quick",
      phrases: [
        "To put that in normal English, we can't move in until next Friday.",
        "What that means for you is you won't need to fill in the second form.",
        "In plain terms, the bill goes up twenty bucks a month.",
        "Here's the kitchen-table version: save half, spend half.",
        "Basically, the part's out of stock, so the car won't be ready till Thursday.",
        "In everyday terms, it means you pay once and it's yours.",
        "The simple version is the delivery comes Tuesday, not Monday.",
      ],
    },
    {
      id: "warm-group-bridge",
      label: "Warm translation in a group",
      tag: "Helping the whole room without shaming anyone",
      tone: "Warm",
      phrases: [
        "Just to make sure I'm following, does that mean we're waiting on Friday's numbers?",
        "I always mix up those acronyms. Are we talking about the main roster or the weekend one?",
        "For anyone new to this, that just means we send the form before midday.",
        "Let me say that back in plain words to check I've got the real trade-off.",
        "I love how simple that actually is once you strip the buzzwords: call them first, book second.",
        "Can I check I've got this right? So we're choosing between the cheaper plan and the faster one?",
        "I'm not sure everyone knows that term, so I'll explain it as we go.",
      ],
    },
    {
      id: "work-clarifiers",
      label: "Meetings & work clarity",
      tag: "Cutting through corporate fog",
      tone: "Professional",
      phrases: [
        "Skip the jargon for a sec: are we basically saying it'll take twice as long?",
        "When we say 'prioritise', which job are we dropping this week?",
        "In practice, who actually clicks send on Tuesday?",
        "Put plainly, we have enough money for the roof or the deck, not both.",
        "Instead of 'explore options', can we name the two prices we're comparing?",
        "What would that look like on a normal Tuesday?",
        "When you say scope, do you mean which jobs we do and which we leave?",
      ],
    },
    {
      id: "direct-plain",
      label: "Direct & crystal clear",
      tag: "Saying what actually happens",
      tone: "Direct",
      phrases: [
        "Short answer: yes, it's covered, with a hundred-dollar excess.",
        "Nothing changes for Tuesday. Only Thursday's slot is moving.",
        "Two things happen if we skip this step: it costs more later, and we lose a week.",
        "If we don't pay by Friday, the booking drops off the list.",
        "I don't know what 'streamline' means here. Which step are we cutting?",
        "Here's what changes: the meeting moves to nine. Everything else stays the same.",
        "You have two choices. Pay now and save fifty dollars, or pay on the day.",
      ],
    },
    {
      id: "repair-jargon",
      label: "Catching yourself in jargon",
      tag: "Self-correcting mid-sentence",
      tone: "Repair",
      phrases: [
        "Sorry, that sounded like a policy manual. What I actually mean is we need two volunteers by five.",
        "Let me say that again without the work-speak: the plumber can't come till Monday.",
        "I just used three buzzwords in a row. Plainly, it'll cost forty dollars more.",
        "Scrap that phrasing. In real life, it means we leave an hour earlier.",
        "I'm waffling, so let me start again. We need the form signed by Friday.",
      ],
    },
    {
      id: "high-stakes",
      label: "Clear stakes without fog",
      tag: "Contracts, money, health, or rules",
      tone: "High-stakes",
      phrases: [
        "I want to be completely clear on the catch: if you cancel after Monday, you lose the deposit.",
        "In everyday words, signing this means you're locked in for twelve months.",
        "Before we agree, let's check what happens in real life if it rains on Saturday.",
        "The official name is a holding fee, and in plain terms it means forty bucks isn't refunded.",
        "Before you sign, let me say in plain words what you're agreeing to: you pay monthly for two years.",
      ],
    },
    {
      id: "written-plain",
      label: "Messages and emails",
      tag: "Plain words in writing",
      tone: "Professional",
      phrases: [
        "Please send the signed form back by Friday, or the booking will be released.",
        "Quick update: the part has arrived, and we'll fit it on Wednesday morning.",
        "To keep this short: we can offer the earlier date, though it costs fifty dollars more.",
        "If you could reply with a yes or no by Thursday, I can lock in the venue.",
      ],
    },
  ],
  decisionTree: [
    {
      condition:
        "Someone in the room drops an acronym or buzzword you don't fully buy",
      action: "Own the question lightly so nobody feels tested.",
      phrase:
        "Just to make sure I'm following, does that mean we're waiting on Friday's numbers?",
    },
    {
      condition:
        "You hear yourself using abstract nouns ('alignment', 'optimise')",
      action: "Swap to a concrete verb and who does what.",
      phrase:
        "Sorry, let me say that in plain words: we need two volunteers by five.",
    },
    {
      condition: "A technical or legal term genuinely matters for accuracy",
      action: "Keep the exact term, then immediately translate what it does.",
      phrase:
        "The official name is a holding fee, and in plain terms it means forty bucks isn't refunded.",
    },
    {
      condition: "You're writing a message people will skim on their phone",
      action:
        "Read each sentence aloud and replace any word you wouldn't say at dinner.",
      phrase: "If we don't pay by Friday, the booking drops off the list.",
    },
    {
      condition: "Someone asks you to explain a term you used",
      action: "Thank them for asking and give the plain version straight away.",
      phrase:
        "Good question. It just means the money comes out of your account on the first of each month.",
    },
    {
      condition:
        "You're explaining something to a mixed group where knowledge varies",
      action:
        "Start with what changes for them, then add detail for anyone who wants it.",
      phrase:
        "The short version is nothing changes for you on Monday. I'm happy to go into detail afterwards.",
    },
  ],
  ladder: [
    {
      weak: '"We need to leverage our existing synergies to optimise the onboarding workflow before quarter-end."',
      better:
        '"We need to improve how we bring new members onto the team before next month."',
      best: '"Right now new starters wait three days for a login. Let\'s set up accounts on Friday so they can start Monday morning."',
    },
    {
      weak: '"Due to resourcing constraints, the timeline has experienced some slippage."',
      better: '"Because we\'re short-staffed, the job will be delayed."',
      best: '"Two of our builders are off sick, so the deck won\'t be finished until next Thursday."',
    },
    {
      weak: '"There\'s a non-refundable administrative disbursement if cancellation occurs inside 48 hours."',
      better: '"There\'s an admin fee if you cancel within two days."',
      best: '"If you cancel after Thursday at noon, you still pay the fifty-dollar booking fee."',
    },
    {
      weak: '"The aforementioned remittance must be actioned prior to the commencement of proceedings."',
      better: '"The payment needs to be made before we start."',
      best: '"Please pay the deposit by Friday so we can book the builders for Monday."',
    },
  ],
  scenarios: [
    {
      situation: "Explaining a quote or contract to a relative",
      move: "Translate fine-print nouns into exact dates and dollar outcomes.",
      phrase:
        "In plain terms, signing this means you're locked in for twelve months, and cancelling early costs two hundred bucks.",
    },
    {
      situation: "Untangling a buzzword-heavy meeting",
      move: "Ask a mild clarifying question framed around concrete action.",
      phrase:
        "Skip the jargon for a sec: are we basically saying it'll take twice as long?",
    },
    {
      situation: "Explaining your job or hobby to a friend",
      move: "Trade insider acronyms for what problem you actually solve.",
      phrase:
        "Basically, I check hospital rosters so nurses aren't booked on back-to-back night shifts.",
    },
    {
      situation: "Catching yourself mid-email",
      move: "Delete nominalisations and write what you'd say across a kitchen table.",
      phrase:
        "To put that in normal English, we can't move in until next Friday.",
    },
    {
      situation: "Clarifying vague feedback or advice",
      move: "Ask what the abstract label looks like in real behaviour.",
      phrase:
        "When we say 'be more proactive', what's one thing you'd like me to do differently this week?",
    },
    {
      situation: "Writing a note to the neighbours about roadworks",
      move: "Say what happens, where and when, in words they'd use themselves.",
      phrase:
        "The road will be closed from Monday to Wednesday, so please park in the side street.",
    },
  ],
  calibration: {
    working: [
      "Shoulders drop and people nod right away instead of squinting.",
      "People reply with real decisions instead of asking what you meant.",
      "Someone says 'oh, got it, that makes total sense.'",
      "A meeting moves from vague debate to actual choices.",
      "Everyone in the room could repeat the same next step.",
      "People start answering with specific dates and choices rather than general comments.",
    ],
    adjust: [
      "Someone looks annoyed or corrected: frame your translation as checking your own understanding, not lecturing them.",
      "A technical detail got lost: keep the exact term and put the plain translation beside it.",
      "You still hear vague nouns like 'things', 'stuff', or 'issues': name the exact object and action.",
      "People still hesitate to answer: check whether there's a hidden catch they're worried about.",
      "People think you're talking down to them: ask them to correct you and treat it as a check (TC045).",
      "The plain version left out an important condition: add the key catch in one extra sentence.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot the fog words",
      task: "Circle five stiff or abstract words in emails or messages you read today (like 'facilitate', 'prioritise', 'actionable', 'utilise').",
    },
    {
      day: "Day 2",
      title: "Kitchen-table rewrite",
      task: "Take one jargon-heavy paragraph from work or a newsletter and rewrite it as two sentences you'd say to a neighbour over the fence.",
    },
    {
      day: "Day 3",
      title: "Find the hidden actor",
      task: "Take three passive sentences ('A decision was made', 'Errors occurred') and put a real person and verb at the front.",
    },
    {
      day: "Day 4",
      title: "Numbers over adjectives",
      task: "Swap vague size words ('significant delay', 'modest fee') for real figures ('three extra days', 'twenty bucks').",
    },
    {
      day: "Day 5",
      title: "Acronym check",
      task: "Practise one warm, zero-shame way to decode someone else's acronym out loud, like 'Just checking, does that mean...'",
    },
    {
      day: "Day 6",
      title: "Read-aloud email test",
      task: "Before sending one real message today, read it out loud. Rewrite any phrase that makes you stumble or sound like a brochure.",
    },
    {
      day: "Day 7",
      title: "Live translation",
      task: "In one real conversation, catch yourself or the group drifting into fog and translate it cleanly into who does what by when.",
    },
  ],
  checklist: [
    "Would a smart friend outside my field follow this on the first read?",
    "Did I replace abstract nouns with concrete verbs and real actors?",
    "Did I translate acronyms or technical terms instead of hiding behind them?",
    "Did I keep any required technical precision accurate while explaining it plainly?",
    "Does the tone sound warm and respectful, never condescending?",
    "Did I say who does what and by when?",
  ],
  example: {
    without: [
      "A: When will the renovation be done?",
      "B: We're currently experiencing some supply-chain friction on key fixtures, so we're re-sequencing deliverables to optimise completion timelines.",
      "A: Okay... so are we moving in next week or not?",
    ],
    with: [
      "A: When will the renovation be done?",
      "B: In plain terms, the shower screen is stuck at the port, so we can't finish the bathroom until next Thursday. Everything else will be ready Monday.",
      "A: Got it. Thanks for being straight with me.",
    ],
    note: "Jargon sounds evasive even when nothing is being hidden. Naming the shower screen and Thursday builds instant trust.",
  },
  influencePayoff: {
    feeling: '"Finally, someone just says what they actually mean."',
    principle:
      "Processing fluency drives credibility: people trust and act on messages they can picture immediately, whereas needless complexity signals either confusion or dodge.",
    gains: [
      "Higher perceived competence and warmth",
      "Fewer costly misunderstandings over vague words",
      "Faster decisions in mixed-background groups",
      "Messages that people actually finish reading",
    ],
    whyMostFail: [
      "They use big nouns to sound impressive, which studies show has the opposite effect.",
      "They shorten sentences without replacing the abstract buzzwords inside them.",
      "They 'translate' other people's words sarcastically instead of kindly.",
      "They hide bad news inside bureaucratic phrasing instead of being straight.",
    ],
  },
  fieldTip: {
    headline: "Say what a camera would see, not what a brochure would print.",
    body: "Whenever you catch a puffy noun ending in -tion or -ment ('implementation', 'alignment', 'disbursement'), turn it into a verb and a real person. If you wouldn't say the sentence over coffee, rewrite it before it leaves your mouth.",
    example:
      "\"Instead of 're-sequencing deliverables', say 'the shower screen is late, so we're tiling the hallway first.'\"",
    dont: '"We need to action a prioritisation review across key verticals."',
    do: '"We need to pick which two jobs we\'re finishing before Friday."',
  },
  method: [
    {
      step: "1",
      title: "Spot the fog",
      body: "Notice acronyms, passive voice, nominalisations ('utilisation', 'facilitation'), and words you never use outside an office.",
    },
    {
      step: "2",
      title: "Ask what actually happens",
      body: "Picture the real-world event: who does what, when, and what changes for the listener?",
      examples: [
        {
          label: "Fog",
          text: '"Budgetary constraints apply."',
        },
        {
          label: "Real life",
          text: '"We only have fifty bucks left for snacks."',
        },
      ],
    },
    {
      step: "3",
      title: "Use concrete verbs and numbers",
      body: "Replace vague adjectives ('soon', 'significant', 'various') with plain verbs and real amounts.",
    },
    {
      step: "4",
      title: "Pair technical terms with plain English",
      body: "If a medical, legal, or trade word is genuinely needed, keep it and put the everyday meaning straight after it.",
      examples: [
        {
          label: "Paired",
          text: "\"It's a holding fee, which means forty bucks isn't refunded if you pull out.\"",
        },
      ],
    },
    {
      step: "5",
      title: "Do the coffee test",
      body: "Say the line aloud. If it sounds stiff, cut the starch until it sounds like you.",
    },
  ],
  liveThreadClues: [
    "Listeners squint, go quiet, or say 'Right, okay...' without committing",
    "Two people nod at the same buzzword while clearly picturing different actions",
    "You hear acronyms flying around a room where someone is new",
    "You catch yourself typing '-tion' nouns or passive voice in a text",
    "Someone replies to your email asking 'So what do you actually need me to do?'",
    "You catch yourself saying 'going forward' or 'in terms of' three times in one minute",
  ],
  depthDial: [
    {
      depth: "Quick swap",
      useWhen: "catching a single buzzword in casual chat",
      phrase: "In plain terms, the bill goes up twenty bucks a month.",
    },
    {
      depth: "Group check",
      useWhen: "translating meeting jargon without embarrassing anyone",
      phrase:
        "Just to make sure I'm following, does that mean we're waiting on Friday's numbers before we book?",
    },
    {
      depth: "Precision + plain",
      useWhen: "explaining a contract, medical, or policy term accurately",
      phrase:
        "The official name is a holding fee, and in plain terms it means if you cancel after Thursday noon you lose the fifty-dollar deposit.",
    },
    {
      depth: "Written rewrite",
      useWhen: "you're sending a message or notice that many people will skim",
      phrase:
        "Please bring your ID to the front desk on Tuesday, or we can't hand over the keys.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Condescending tone",
      soundsLike: '"Let me dumb that down for everyone."',
      better: '"Let me say that in plain words so I know I\'ve got it right."',
    },
    {
      mistake: "Cutting length without cutting fog",
      soundsLike: '"Optimise Q3 deliverables." (short, still vague)',
      better: '"Finish the two safety reports by Friday."',
    },
    {
      mistake: "Losing an essential distinction",
      soundsLike: "Dropping the legal or medical condition completely.",
      better:
        "Name the exact term, then explain what it changes in daily life.",
    },
    {
      mistake: "Hiding behind passive voice",
      soundsLike: '"The booking was inadvertently omitted."',
      better: '"I forgot to send the booking email, and I\'ve sent it now."',
    },
    {
      mistake: "Using a metaphor that adds a new puzzle",
      soundsLike: '"It\'s basically a Trojan horse for fees."',
      better:
        "\"There's a monthly fee that isn't mentioned on the front page.\"",
    },
    {
      mistake: "Translating without checking",
      soundsLike:
        "Explaining for five minutes and never asking if it made sense.",
      better: '"Does that match what you expected?"',
    },
    {
      mistake: "Swapping one buzzword for another",
      soundsLike: '"We need to action this going forward."',
      better: '"I\'ll send it on Wednesday."',
    },
  ],
  recoveryPhrases: [
    "Sorry, that sounded like a policy manual. What I actually mean is we need two volunteers by five.",
    "Let me say that again without the work-speak: the plumber can't come till Monday.",
    "I just used three buzzwords in a row. Plainly, it'll cost forty dollars more.",
    "Scrap that phrasing. In real life, it means we leave an hour earlier.",
    "Let me put that back in normal English so we're on the same page.",
    "Sorry, I used too many buzzwords. Here's the simple version.",
    "That sounded complicated. All it means is you pay on Friday.",
  ],
  bestRecoveryLine:
    "Let me say that again without the work-speak: the plumber can't come till Monday.",
  chains: [
    {
      label: "Bottom line, then plain English",
      sequence: "TC044 BLUF, then TC148 Plain-English translation",
      example: [
        '"The short answer is no, we can\'t move in on Monday."',
        '"In plain terms, the shower screen is stuck at the port, so the bathroom finishes Thursday."',
      ],
    },
    {
      label: "Plain English, then ask-tell-ask",
      sequence: "TC148 Plain-English translation, then TC045 Ask-tell-ask",
      example: [
        '"What have you heard so far about the quote?"',
        '"In plain words, the base price covers the roof only, not the gutters. Does that match what you expected?"',
      ],
    },
    {
      label: "Plain English, then clean request",
      sequence: "TC148 Plain-English translation, then TC013 Clean request",
      example: [
        '"Right now new starters wait three days for a login."',
        '"Could you send me their names by Thursday noon so I can set them up Friday?"',
      ],
    },
    {
      label: "Plain English, then bounded request",
      sequence: "TC148 Plain-English translation, then TC094 Bounded request",
      example: [
        '"In plain terms, we\'re short two people on Saturday."',
        '"Could you cover a two-hour shift between nine and eleven?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC044",
      reason:
        "BLUF fixes message order by putting the conclusion first. Plain-English translation fixes word choice so the conclusion makes instant sense.",
    },
    {
      id: "TC088",
      reason:
        "One-screen message shapes layout and reply paths for digital messages. Pair it with plain language so readers act on line one.",
    },
    {
      id: "TC127",
      reason:
        "Everyday analogy compares an unfamiliar system to something familiar. Plain-English translation swaps jargon directly for concrete actions.",
    },
    {
      id: "TC045",
      reason:
        "Ask-tell-ask checks what someone knows before and after explaining. Use plain English inside the 'tell' step.",
    },
    {
      id: "TC149",
      reason:
        "Light signposting maps the shape of your next 30 seconds before you translate the details.",
    },
    {
      id: "TC094",
      reason:
        "Bounded request: pair plain words with a request that has a clear size and end point.",
    },
  ],
};
