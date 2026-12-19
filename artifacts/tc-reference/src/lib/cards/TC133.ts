import type { CardData } from "../card-types";

export const TC133: CardData = {
  id: "TC133",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC133/TC133_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC133/TC133_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC133/TC133_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC133/TC133_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC133/TC133_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Langer, Blank & Chanowitz (1978), Mindlessness of ostensibly thoughtful action (JPSP)",
      url: "https://doi.org/10.1037/0022-3514.36.6.635",
    },
  ],
  whyItWorks:
    "In Langer, Blank and Chanowitz's (1978) famous library photocopier experiment, a tiny 5-page request got 60% compliance with no reason, 94% with a real reason ('because I'm in a rush'), and 93% even with a vacuous 'placebic' reason ('because I have to make copies'). Pop-psychology summaries usually stop there—and miss the crucial boundary in the exact same study: when the researchers raised the ask to 20 pages, the empty placebic reason completely failed (24% compliance, identical to giving no reason at 24%), while only a genuine, substantive reason lifted compliance to 42%. In real life, fake 'because' fillers collapse trust the moment an ask takes real effort. Give one short, honest, plain reason—not a defensive essay—so the listener immediately sees why the ask makes sense.",
  whatItIsNot: [
    "Not using fake or empty 'because' fillers from pop-psych myths (they fail on any real request and feel dishonest).",
    "Not stacking four excuses when one plain reason is enough (see TC008).",
    "Not lying about why you need something.",
    "Not turning a simple request into a guilty apology.",
    "Not a magic phrase that works whatever you say after it.",
  ],
  overview: {
    coreFormula: [
      "Make the request or boundary in one plain sentence.",
      "Add 'because' or 'so' plus one short, real reason.",
      "Stop talking—no second or third justification.",
    ],
    minimumViableMove:
      "Add one short, real reason right after an ask so it makes instant sense.",
    impact: "Medium",
    difficulty: "Easy",
    misuse:
      "Inventing hollow reasons ('because I need this done') or piling three nervous excuses after a boundary so you sound defensive.",
    bestFor: [
      "Small everyday favours where context makes saying yes obvious",
      "Work asks where knowing WHY helps the person prioritise or format it right",
      "Setting a firm personal boundary kindly without over-explaining",
      "Requesting a specific deadline so it doesn't feel arbitrary",
      "Written messages where bare demands can sound abrupt",
      "Asking someone to change a plan or booking at short notice",
    ],
  },
  notFor: [
    "You are already over-explaining after saying no to a boundary-pusher (TC008).",
    "Your reason is weak or made-up—silence or a plain ask is more honest.",
    "A firm non-negotiable safety or policy rule shouldn't be debated with excuses.",
    "The real reason is private and sharing it puts you in an awkward spot (you don't owe anyone your private details).",
    "The request is so small and obvious that any reason sounds odd, like asking for the salt.",
    "You're asking for something big and a reason won't change whether they can say yes.",
  ],
  phraseBank: [
    {
      id: "everyday-favours",
      label: "Quick everyday",
      tag: "Small favours that make instant sense",
      tone: "Quick",
      phrases: [
        "Could you swap seats with me so I can sit next to my kid?",
        "Mind if I jump ahead with these two things because my bus leaves in five?",
        "Can we leave at eight sharp because parking fills up fast?",
        "Could you text when you're ten minutes out so I can put the kettle on?",
        "Could you hold the lift for a sec because I've got both hands full?",
        "Mind passing the big knife because I'm carving the roast?",
        "Could you flick me the address again so I head to the right door?",
        "Could you shuffle along a bit because my mate's coming to sit with us?",
        "Mind turning the music down a touch because I can't hear the phone?",
      ],
    },
    {
      id: "social-family",
      label: "Warm social and family",
      tag: "Friendly boundaries and plans",
      tone: "Warm",
      phrases: [
        "I'm heading off early tonight because I've got an early start tomorrow.",
        "Could we keep Sunday quiet because I'm pretty flat after this week?",
        "Mind giving me a hand lifting this because my back's a bit dodgy?",
        "Can I call you back after dinner so I can actually focus on what you're saying?",
        "Let's meet near your side of town so you're not driving twice.",
        "I'm keeping Saturday clear because it's the only free day we've got this month.",
        "Let's grab a table inside because the wind out here is freezing.",
        "Could we eat at six because the little ones get cranky after seven?",
        "Can we take two cars so I can leave early for the footy?",
      ],
    },
    {
      id: "work-asks",
      label: "At work",
      tag: "Deadlines and helpful context",
      tone: "Professional",
      phrases: [
        "Could you send the figures by three because I need an hour to check the totals before four?",
        "Let's keep the update to five dot points because everyone's reading this on their phones.",
        "Can we push the meeting to Thursday because Sam won't have the test results until Wednesday?",
        "I'm locking the scope today so we don't blow out Friday's release.",
        "Could you put your reply at the top because I'm pulling ten responses together before lunch?",
        "Can we book the small room so we're not shouting across an open floor?",
        "Could you cc me on the thread so I can pick it up while you're away?",
        "Can we start at nine sharp because the room's booked from ten?",
      ],
    },
    {
      id: "boundaries-limits",
      label: "Direct boundaries",
      tag: "One real reason, then stop",
      tone: "Direct",
      phrases: [
        "I can't take that extra shift on Saturday because I promised my family the weekend.",
        "I need an answer by noon because I have to confirm the booking.",
        "I'm going to pass on this project so I don't half-do the two I'm already on.",
        "I can only stay until five because I'm picking up my kid from training.",
        "I need the final number today because the supplier cutoff is four.",
        "I'm turning my phone off after eight so I actually get some sleep tonight.",
        "I won't be able to reply tonight because I'm at the kids' concert.",
        "I'm saying no to the extra stall because I want to do the first one properly.",
      ],
    },
    {
      id: "cut-overexplaining",
      label: "Repair if rambled",
      tag: "Resetting to one clear reason",
      tone: "Repair",
      phrases: [
        "Actually, you don't need my life story, the short reason is I'm double-booked.",
        "Sorry, I didn't explain why I asked, it's just so we don't both buy the same thing.",
        "Let me put that shorter: I need it by three so I have time to check it before four.",
        "I skipped the reason earlier, basically it saves us paying twice.",
        "Anyway, short version is Saturday's already locked in.",
        "Short answer: I can't make it because it clashes with work.",
        "I'll stop there, the main reason is I need Friday free.",
      ],
    },
    {
      id: "fair-transparency",
      label: "High-stakes transparency",
      tag: "Removing suspicion cleanly",
      tone: "High-stakes",
      phrases: [
        "I'm asking for that in writing just so neither of us misremembers the terms next month.",
        "I'd rather flag this today because fixing it next week affects twice as many people.",
        "I'm asking for a second pair of eyes because it's a big quote and easy to miss a digit.",
        "I want to check this before we sign because changing it after settlement is messy.",
        "Let's agree the split upfront so nobody feels stitched up at the end of the job.",
        "I'd like to confirm the price in an email so we're both working from the same number.",
      ],
    },
    {
      id: "written-asks",
      label: "Texts and emails",
      tag: "Asks that read clearly",
      tone: "Quick",
      phrases: [
        "Can you reply by Wednesday because the venue needs numbers on Thursday?",
        "Please check the attachment because the dates changed since last week.",
        "Could you use the new form because the old one's been retired?",
        "I'm sending this early so you've got the weekend to look it over.",
        "Can you confirm by five because the shop closes at six?",
        "Please call rather than text because it's easier to sort the details by voice.",
      ],
    },
    {
      id: "shops-services",
      label: "Shops and services",
      tag: "Everyday asks to strangers",
      tone: "Warm",
      phrases: [
        "Could you check the back for another one because I'm after the same size for my brother?",
        "Can I get a receipt because I might need to return it?",
        "Could we sit near the window because my dad finds the stairs tricky?",
        "Would you mind boxing half of that because I'll never finish it?",
        "Could you ring me when it's ready because I'm out in the garden and can't hear the phone?",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "You're making a specific time or format request",
      action: "Attach the single honest reason right after it.",
      phrase:
        "Could you send the figures by three because I need an hour to check the totals before four?",
    },
    {
      condition: "They look puzzled by why you're asking",
      action: "Supply the missing context in one brief clause.",
      phrase:
        "Sorry, I didn't explain why I asked, it's just so we don't both buy the same thing.",
    },
    {
      condition: "You notice yourself adding a second and third excuse",
      action: "Stop after reason one.",
      phrase:
        "Actually, you don't need my life story, the short reason is I'm double-booked.",
    },
    {
      condition: "Someone pushes back on your honest reason",
      action: "Acknowledge it calmly and hold your boundary or ask what works.",
      phrase:
        "I get that's annoying, and I still have to confirm the booking by noon. What's realistic?",
    },
    {
      condition: "You're asking a stranger for a small favour in public",
      action: "Add one short true reason so the ask feels ordinary.",
      phrase:
        "Could you shuffle along a bit because my mate's coming to sit with us?",
    },
    {
      condition: "You've asked and they're quiet or frowning",
      action: "Offer the reason you left out.",
      phrase:
        "I asked without saying why, it's just so we both finish before the shop closes.",
    },
  ],
  ladder: [
    {
      weak: "Could you send me the numbers by 3pm? Because I need them by 3pm.",
      better: "Could you send me the numbers by 3pm?",
      best: "Could you send the figures by three because I need an hour to check the totals before four?",
    },
    {
      weak: "I can't do Saturday, I'm really sorry, I've got heaps on, my car needs washing and I'm exhausted and also family stuff.",
      better: "I can't do Saturday, sorry.",
      best: "I can't take that extra shift on Saturday because I promised my family the weekend.",
    },
    {
      weak: "Put it in five bullets.",
      better: "Could you make this shorter?",
      best: "Let's keep the update to five dot points because everyone's reading this on their phones.",
    },
    {
      weak: "Just do it by Thursday.",
      better: "Please do it by Thursday.",
      best: "Could you do it by Thursday because the printer needs a day before the launch?",
    },
  ],
  scenarios: [
    {
      situation: "Setting a firm deadline with a colleague",
      move: "Share the real downstream reason so 3pm doesn't feel arbitrary.",
      phrase:
        "Could you send the figures by three because I need an hour to check the totals before four?",
    },
    {
      situation: "Asking for an agreement in writing",
      move: "Give the mutual-protection reason upfront.",
      phrase:
        "I'm asking for that in writing just so neither of us misremembers the terms next month.",
    },
    {
      situation: "Turning down a weekend shift or extra favour",
      move: "Give one honest reason and stop talking.",
      phrase:
        "I can't take that extra shift on Saturday because I promised my family the weekend.",
    },
    {
      situation: "Asking a friend to text on the way",
      move: "Add the warm practical reason.",
      phrase:
        "Could you text when you're ten minutes out so I can put the kettle on?",
    },
    {
      situation: "Asking for a short format at work",
      move: "Explain how it will actually be read.",
      phrase:
        "Let's keep the update to five dot points because everyone's reading this on their phones.",
    },
    {
      situation: "Asking the group to move dinner earlier",
      move: "Add the one practical reason and let them decide.",
      phrase:
        "Could we eat at six because the little ones get cranky after seven?",
    },
  ],
  calibration: {
    working: [
      "People nod ('Oh, fair enough, makes sense') and agree without friction.",
      "They shape their reply to fit your real constraint (e.g. putting the summary on top).",
      "Written asks get faster responses with less pushback.",
      "Your boundaries feel firm and human rather than defensive.",
      "Their follow-up questions are about how to help, not why you're asking.",
      "They offer more than you asked for, because they understand the need.",
    ],
    adjust: [
      "They start arguing with your reason ('Well, you could check totals at five'): you gave a negotiable excuse instead of your real boundary.",
      "You hear yourself stacking three reasons: stop immediately, keep only the strongest one.",
      "The reason sounded fake or circular: swap it for the honest truth or drop the 'because' entirely.",
      "They offer an alternative that suits your reason but not your ask: say which part is fixed.",
      "Your reason sounds like an excuse: make it specific, like a time or a number.",
      "You keep adding 'and also' to the reason: stop at the first one.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot bare demands",
      task: "Look at three messages or requests you sent this week that sounded abrupt because you left out the short 'why'.",
    },
    {
      day: "Day 2",
      title: "Draft one-clause reasons",
      task: "Add one real, concise 'because' or 'so' clause (under ten words) to each of those three asks.",
    },
    {
      day: "Day 3",
      title: "Catch fake reasons",
      task: "Check that none of your reasons are circular ('because I need it'). Make sure every one names a real consequence or need.",
    },
    {
      day: "Day 4",
      title: "Practise stopping at one",
      task: "Say a boundary plus one reason aloud, then close your mouth immediately—no second excuse.",
    },
    {
      day: "Day 5",
      title: "Use in a text or email",
      task: "Pair one timing or format request today with the real reason it helps.",
    },
    {
      day: "Day 6",
      title: "Use live in person",
      task: "Use one 'because' or 'so' bridge on an everyday favour or family plan.",
    },
    {
      day: "Day 7",
      title: "Audit against TC008",
      task: "Check that your 'because' bridges stayed crisp and single-reason without drifting into defensive over-explaining.",
    },
  ],
  checklist: [
    "Was the reason 100% genuine and honest?",
    "Was it short (one clean clause) rather than a long defensive story?",
    "Did I stop after one reason instead of stacking three?",
    "Did it avoid giving a boundary-pusher an excuse to debate?",
    "Did the reason explain why this matters to the request, not just to my mood?",
    "Could they check or picture the reason if they wanted to?",
  ],
  example: {
    without: [
      "Text: Hey, can you have the draft to me by 2pm sharp?",
      "Colleague: Ugh, why the sudden rush? I've got lunch at 1.",
    ],
    with: [
      "Text: Hey, could you flick me the draft by two so I have an hour to check the figures before the client call at three?",
      "Colleague: Oh gotcha, makes sense. I'll send it before I head to lunch.",
    ],
    note: "One ten-word real reason turned an annoying arbitrary deadline into obvious teamwork.",
  },
  influencePayoff: {
    feeling: '"Oh, that\'s why they need it, fair enough."',
    principle:
      "A single honest reason removes the guesswork and turns a bare demand into a sensible, cooperative ask.",
    gains: [
      "Makes deadlines and formats feel reasonable rather than bossy.",
      "Gets people to tailor their help to what you actually need.",
      "Reduces suspicion around asking for things in writing.",
      "Keeps boundaries warm without sliding into over-explaining.",
    ],
    whyMostFail: [
      "They fall for the pop-psych myth that any fake 'because' works on real asks—it fails on non-trivial requests (Langer et al., 1978) and hurts trust.",
      "They stack three or four nervous excuses that invite debate.",
      "They skip the reason completely, making a fair ask sound abrupt.",
      "They give an untrue excuse that gets caught later.",
    ],
  },
  fieldTip: {
    headline: "One real reason, then stop.",
    body: "Pop-psych versions claim any 'because' works automatically—that failed completely in Langer's own 20-page test. Give one short, genuine reason so the ask makes instant sense, and resist adding a second excuse.",
    example:
      '"Could you send the figures by three because I need an hour to check the totals before four?"',
    dont: '"Could you send it because I need to get it sent?" (empty filler) or listing four excuses.',
    do: '"I\'m asking for that in writing just so neither of us misremembers the terms next month."',
  },
  method: [
    {
      step: "1",
      title: "State the ask or limit plainly",
      body: "Say what you need or can't do in one direct sentence.",
    },
    {
      step: "2",
      title: "Add 'because' or 'so' plus one true reason",
      body: "Keep it concrete, honest, and under ten to twelve words.",
      examples: [
        {
          label: "Work",
          text: '"...so I have an hour to check totals before four."',
        },
        {
          label: "Personal",
          text: '"...because I promised my family the weekend."',
        },
      ],
    },
    {
      step: "3",
      title: "Stop talking",
      body: "Never tack on extra excuses. Let the single real reason stand.",
    },
    {
      step: "4",
      title: "Match the reason to the request",
      body: "Pick a reason about time, cost or the job itself. It should make sense to them, not just to you.",
    },
    {
      step: "5",
      title: "Check it landed",
      body: "If they say 'oh right' or start helping, you're done. If they push back, repeat the limit calmly without adding a new reason.",
    },
  ],
  liveThreadClues: [
    "You are about to send a bare deadline or format request by text.",
    "Someone looks puzzled or annoyed by why you asked for something.",
    "You're asking for confirmation in writing and want zero awkwardness.",
    "You catch yourself typing three excuses after saying 'no'.",
    "You notice you're about to type 'ASAP' with no explanation.",
    "Someone has said 'why?' or pulled a face at your last request.",
  ],
  depthDial: [
    {
      depth: "Tiny favour",
      useWhen: "everyday quick courtesy",
      phrase:
        "Could you text when you're ten minutes out so I can put the kettle on?",
    },
    {
      depth: "Logistical ask",
      useWhen: "timing or format matters at work",
      phrase:
        "Could you send the figures by three because I need an hour to check the totals before four?",
    },
    {
      depth: "Clean boundary",
      useWhen: "protecting time or energy kindly",
      phrase:
        "I can't take that extra shift on Saturday because I promised my family the weekend.",
    },
    {
      depth: "High-stakes transparency",
      useWhen: "asking for written records or extra checks",
      phrase:
        "I'm asking for that in writing just so neither of us misremembers the terms next month.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Using fake placebic reasons",
      soundsLike: '"Can I jump ahead because I need to get this done?"',
      better: "Give a real, honest reason—or just ask plainly.",
    },
    {
      mistake: "Stacking excuses",
      soundsLike:
        "\"I can't because I'm tired, and my car's in the shop, and also my aunt is visiting.\"",
      better: "Pick the single cleanest true reason and stop (TC008).",
    },
    {
      mistake: "Giving a debatable excuse for a real boundary",
      soundsLike: '"I can\'t come because I have nothing to wear."',
      better:
        "State the real limit or keep it simple without inventing excuses.",
    },
    {
      mistake: "Leaving the reason out of a prickly ask",
      soundsLike: '"Send that in writing by 2pm."',
      better:
        '"Could you send that in writing by two so neither of us misremembers next month?"',
    },
    {
      mistake: "A reason about feelings, not the job",
      soundsLike: '"Can you send it by three because I\'m stressed?"',
      better: '"Can you send it by three because I need an hour to check it?"',
    },
    {
      mistake: "A reason that opens a debate",
      soundsLike: "\"I can't come because I'm tired.\"",
      better:
        "Say what you're doing instead: \"I'm staying in tonight so I'm fresh for the early start.\"",
    },
    {
      mistake: "Burying the ask",
      soundsLike:
        '"Because the printer needs a day and the launch is Friday, so, yeah, could you maybe do it by Thursday?"',
      better: '"Could you do it by Thursday because the printer needs a day?"',
    },
  ],
  recoveryPhrases: [
    "Actually, you don't need my life story, the short reason is I'm double-booked.",
    "Sorry, I asked without saying why. It's just so we can lock the booking in before five.",
    "Let me put that shorter: I need it by three so I can check it before four.",
    "I skipped the context earlier, basically it saves us both doing the work twice.",
    "Anyway, short version is Saturday's already locked in for family.",
    "I should have said why. It's so the shop can hold the order.",
    "That sounded blunt, let me add the reason. I need it by noon because the courier leaves at one.",
  ],
  bestRecoveryLine:
    "Sorry, I asked without saying why. It's just so we can lock the booking in before five.",
  chains: [
    {
      label: "Clean request plus because bridge",
      sequence:
        "TC013 Clean request, TC133 The plain 'because' bridge, then TC021 Autonomy release",
      example: [
        '"Could you send the summary by three?"',
        '"It\'s just because I need an hour to check totals before four."',
        '"No stress if your afternoon\'s packed, just let me know by noon."',
      ],
    },
    {
      label: "Because bridge with overexplaining brake",
      sequence:
        "TC133 The plain 'because' bridge, bounded by TC008 No-overexplaining discipline (stop after one real reason, no extra excuses)",
      example: [
        "\"I can't take Saturday's shift because I promised my family the weekend.\"",
        '"Thanks for asking though, hope you find someone for it."',
      ],
    },
    {
      label: "Positive no with one real reason",
      sequence:
        "TC102 Positive no (Yes! No. Yes?), using TC133 The plain 'because' bridge",
      example: [
        '"I\'m protecting Friday afternoon so I can finish the client report."',
        '"I can\'t join the extra call, though I can send my notes by eleven."',
      ],
    },
    {
      label: "Because bridge then thanks",
      sequence:
        "TC133 The plain 'because' bridge, then TC018 Specific appreciation",
      example: [
        '"Could you send the draft by three because I need an hour to check the numbers?"',
        '"Thanks for getting it through so early, it meant I could catch the typo."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC008",
      reason:
        "No-overexplaining discipline stops defensive padding after a boundary; TC133 adds exactly one short real reason and stops.",
    },
    {
      id: "TC013",
      reason:
        "Clean request specifies the exact action and timing; TC133 supplies the brief honest reason that makes it click.",
    },
    {
      id: "TC020",
      reason:
        "Low-friction ask shrinks the effort required; TC133 shows why the ask matters.",
    },
    {
      id: "TC102",
      reason:
        "Positive no says no while protecting a genuine priority; TC133 expresses that priority in one clear clause.",
    },
    {
      id: "TC068",
      reason:
        "Specific ask pins down the exact thing and time before the reason goes on top.",
    },
    {
      id: "TC094",
      reason:
        "Bounded request keeps the size and end point clear alongside your one reason.",
    },
  ],
};
