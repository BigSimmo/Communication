import type { CardData } from "../card-types";

export const TC141: CardData = {
  id: "TC141",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC141/TC141_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC141/TC141_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC141/TC141_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC141/TC141_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC141/TC141_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Aronson, Willerman & Floyd (1966), Effect of a pratfall on attractiveness (Psychon Sci)",
      url: "https://doi.org/10.3758/BF03342263",
    },
    {
      label:
        "Gilovich, Medvec & Savitsky (2000), The spotlight effect in social judgment (JPSP)",
      url: "https://doi.org/10.1037/0022-3514.78.2.211",
    },
  ],
  whyItWorks:
    "The spotlight effect makes us feel everyone is replaying our minor slip, even though listeners barely notice or forget within seconds (Gilovich, Medvec & Savitsky, 2000). Aronson, Willerman and Floyd (1966) found that a small blunder can even humanise a prepared, competent speaker, though in low-trust or unprepared settings self-mockery can backfire, so keeping the reset brief and moving straight back to substance works best. Forgetting a name or stumbling on a line only becomes awkward when you spiral into five apologies.",
  whatItIsNot: [
    "Not brushing off a slip that actually hurt or inconvenienced someone (that needs TC101).",
    "Not laughing maniacally or putting yourself down to cover embarrassment.",
    "Not bringing up the stumble twenty minutes later to apologise again.",
    "Not ignoring a real spill or mess you need to help clean up.",
    "Not fishing for reassurance with 'Was that terrible?'",
  ],
  overview: {
    coreFormula: [
      "Exhale, smile lightly, name it in five words or less, and pick the thread right back up.",
      '"Take two on that sentence. What I meant was the roster needs shifting."',
      '"My mind just blanked on your name, sorry, remind me?"',
      "Skip any follow-up apology and put focus straight back on the other person.",
    ],
    minimumViableMove:
      "Acknowledge a small slip lightly in one beat, skip the apology spiral, and carry on.",
    impact: "Medium",
    difficulty: "Easy-Medium",
    misuse:
      "Trying to laugh off a slip that genuinely hurt, broke trust, or wrecked someone's belongings (that needs a real apology under TC101). Also don't turn a small stumble into a long self-deprecating comedy routine when people expect preparation.",
    bestFor: [
      "Forgetting someone's name five minutes after meeting them",
      "Tripping over a sentence during a toast or meeting",
      "Spilling a bit of water or knocking a glass on a table",
      "Waving back at someone who was waving behind you",
      "Recovering cleanly without cringing for the rest of the night",
      "Fumbling a word on a call and recovering without fuss",
    ],
  },
  notFor: [
    "Genuine mistakes causing real harm or broken trust (use TC101)",
    "Offensive remarks that need real accountability",
    "Safety or clinical errors",
    "Someone who has asked you to take a mistake seriously, like a missed pickup or a lost key.",
    "Formal speeches where a clear corrected line matters more than a quip.",
    "A slip that touched on something personal about the other person, which calls for a proper sorry (TC101).",
  ],
  phraseBank: [
    {
      id: "name_blank",
      label: "Name blanks",
      tag: "Warm and easy reset",
      tone: "Warm",
      phrases: [
        "My mind just blanked on your name, sorry, remind me?",
        "I'm terrible on first passes, say your name one more time?",
        "I know we met at Sam's, refresh my memory on your name?",
        "I've got your face, lost your name for a second, remind me?",
        "Say your name once more so I lock it in properly?",
        "Sorry, your name's gone clean out of my head. Remind me?",
        "I'm usually better with names than this. What was it again?",
      ],
    },
    {
      id: "verbal_stumble",
      label: "Verbal stumbles",
      tag: "Clean sentence reset",
      tone: "Quick",
      phrases: [
        "Let me try that sentence in English.",
        "Take two on that sentence. What I meant was the roster needs shifting.",
        "Brain's a step behind my mouth today. What I meant was let's meet Thursday.",
        "Words went sideways there. Basically, I'd hold off until Friday.",
        "Sorry, Thursday, not Tuesday. So how did the call go?",
        "Take two on that line.",
        "That came out in the wrong order. Let me run it again.",
        "I tripped over my own tongue there. Where was I?",
      ],
    },
    {
      id: "physical_awkwardness",
      label: "Physical slips",
      tag: "Spills, trips, misread waves",
      tone: "Warm",
      phrases: [
        "Smooth as ever. Right, where were we?",
        "Well, that woke everyone up. Anyway, how's your week looking?",
        "I'll grab a napkin in a sec. You were telling me about the trip?",
        "Just testing gravity. Carry on.",
        "Thought they were waving at me, clearly my ego talking. How've you been?",
        "That was graceful. Anyway, you were saying?",
        "I've got it, one sec. Keep going, I'm listening.",
        "Oops, the table moved. Anyway, how did the interview go?",
      ],
    },
    {
      id: "work_room",
      label: "In front of a room",
      tag: "Presentations and meetings",
      tone: "Professional",
      phrases: [
        "Brain went blank for a second there. Let's pick up at step two.",
        "Skip that clunky phrasing, the real point is the budget stays flat.",
        "Wrong slide for a moment, here's the numbers page we want.",
        "Lost my thread for half a beat. The main takeaway is Friday's timeline.",
        "Let me say that more cleanly: we're recommending the two-week trial.",
        "Apologies, I've lost my place. Give me a second to find it.",
        "Let me rephrase that so it's clearer.",
      ],
    },
    {
      id: "direct_breeze",
      label: "Direct breeze-past",
      tag: "Minimal fuss",
      tone: "Direct",
      phrases: [
        "Wrong word, I meant Wednesday.",
        "Ignore that slip, back to the budget.",
        "Scratch that last bit, here's the plan.",
        "That didn't come out right, let's stick with the earlier option.",
        "My mistake, I meant Friday.",
      ],
    },
    {
      id: "repair",
      label: "Stopping an apology spiral",
      tag: "Catching yourself over-apologising",
      tone: "Repair",
      phrases: [
        "Alright, I'm making a bigger deal of that than you are. Moving on.",
        "Ignore the clumsy start, tell me how your week's been.",
        "Alright, I'm dwelling on that more than you are. Back to your story.",
        "Enough about my clumsy hands, how did your weekend go?",
        "I'll stop going on about that. Tell me about your day.",
      ],
    },
    {
      id: "high_stakes",
      label: "When it's a bigger room",
      tag: "Composure under eyes",
      tone: "High-stakes",
      phrases: [
        "Take a breath with me for a second, let me restate that cleanly.",
        "Let me check my notes for one beat so I give you the exact figure.",
        "That sentence got tangled. Here is the clear answer.",
        "Let me pause there and restate that properly.",
      ],
    },
    {
      id: "messages_calls",
      label: "Messages and calls",
      tag: "Typos, mute fails and wrong chats",
      tone: "Quick",
      phrases: [
        "Typo, I meant Thursday!",
        "Autocorrect strikes again. I meant to say see you at six.",
        "Sorry, wrong chat. Anyway, are you free Saturday?",
        "Mute fail, I was talking to myself for a minute there. Can you hear me now?",
        "Sorry, I talked over you then. Go ahead.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Tiny verbal typo or mispronunciation",
      action:
        "Correct it calmly and keep moving without stopping to apologise.",
      phrase: "Sorry, Thursday, not Tuesday. So how did the call go?",
    },
    {
      condition: "Visible fumble, spill, or name blank",
      action: "Name it lightly once, then put attention straight back on them.",
      phrase: "My mind just blanked on your name, sorry, remind me?",
    },
    {
      condition: "You realise you are spiralling into extra apologies",
      action: "Cut yourself off lightly and return to the conversation.",
      phrase:
        "Alright, I'm dwelling on that more than you are. Back to your story.",
    },
    {
      condition: "You actually bumped, hurt, or cost someone",
      action:
        "Drop banter immediately and make a clean apology plus fix (TC101).",
      phrase:
        "I'm sorry, that was on me. Let me grab some cloths and clean that up.",
    },
    {
      condition: "A slip happens on a call or in a message thread",
      action: "Correct it in one short line and carry on with the content.",
      phrase: "Typo, I meant Thursday. See you then.",
    },
    {
      condition: "Someone kindly says don't worry about it",
      action: "Take them at their word, say thanks and move on.",
      phrase: "Thanks, appreciate that. So, how's the new place?",
    },
  ],
  ladder: [
    {
      weak: "\"Oh god I'm so sorry, I'm such an idiot, why did I say that...\"",
      better: '"Sorry, let me start again."',
      best: '"Take two on that sentence. What I meant was the roster needs shifting."',
    },
    {
      weak: '"I\'m so terrible with names, I literally always forget, I feel awful!"',
      better: '"Sorry, what was your name again?"',
      best: '"My mind just blanked on your name, sorry, remind me?"',
    },
    {
      weak: "(Freezes red-faced after knocking over an empty glass)",
      better: '"Whoops, sorry about that."',
      best: '"Smooth as ever. Right, where were we?"',
    },
    {
      weak: "\"I can't believe I just did that, this is so embarrassing, I'm going to go and hide.\"",
      better: '"Oops, sorry about that."',
      best: '"Well, that\'s my party trick for the night. Now, what were you saying about the trip?"',
    },
  ],
  scenarios: [
    {
      situation: "Forgetting someone's name five minutes into a party",
      move: "Ask directly with a warm grin, no grovelling.",
      phrase: "My mind just blanked on your name, sorry, remind me?",
    },
    {
      situation: "Stumbling over a sentence in a team meeting",
      move: "Reset in four words and land the clean point.",
      phrase:
        "Words went sideways there. Basically, I'd hold off until Friday.",
    },
    {
      situation: "Knocking a glass of water at lunch",
      move: "Grab napkins casually while keeping the conversation rolling.",
      phrase:
        "I'll grab a napkin in a sec. You were telling me about the trip?",
    },
    {
      situation: "Waving at someone across a cafe who was waving behind you",
      move: "Laugh lightly and turn it into an ordinary moment.",
      phrase:
        "Thought they were waving at me, clearly my ego talking. How've you been?",
    },
    {
      situation: "Losing your place briefly during a presentation",
      move: "Exhale, name the pause calmly, and pick up cleanly.",
      phrase: "Brain went blank for a second there. Let's pick up at step two.",
    },
    {
      situation: "Calling a colleague by the wrong name in a meeting",
      move: "Correct it once in a light tone and carry on.",
      phrase:
        "Wrong name, sorry about that. Right, what I wanted to ask you was about Friday.",
    },
  ],
  calibration: {
    working: [
      "The other person smiles and forgets it within seconds.",
      "The conversation picks right back up without awkwardness.",
      "Your heart rate settles instead of spiralling.",
      "Nobody has to spend energy reassuring or comforting you.",
      "You feel the heat in your face fade within a few seconds.",
      "People respond to what you say next, not to the slip.",
    ],
    adjust: [
      "They look annoyed or inconvenienced (e.g. spilled drink on their shirt): stop joking and offer real help (TC101).",
      "You catch yourself bringing up the slip ten minutes later: stop, it's already over.",
      "You're putting yourself down ('I'm so hopeless'): swap self-insult for a neutral reset.",
      "The room goes quiet and stays quiet: ask a plain question to get things moving again.",
      "You laughed too loudly and it came across as nervous: aim for a small smile and a normal voice.",
      "You keep replaying it later: it was a tiny moment, so let it go (TC121 for nerves).",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot the spotlight effect",
      task: "Write down one minor social slip someone else made this week. Notice how little you actually cared about it.",
    },
    {
      day: "Day 2",
      title: "Zero double-apology day",
      task: "For any tiny bump or slip today, allow at most one brief 'sorry' or light remark, never two.",
    },
    {
      day: "Day 3",
      title: "Name-blank script",
      task: 'Rehearse "My mind just blanked on your name, sorry, remind me?" until it sounds completely casual.',
    },
    {
      day: "Day 4",
      title: "Sentence reset",
      task: 'Next time words tangle mid-sentence, use "Take two on that line" and deliver the point smoothly.',
    },
    {
      day: "Day 5",
      title: "Cut self-insults",
      task: "Catch phrases like 'I'm such an idiot' or 'I'm so awkward' and swap them for 'Smooth as ever' or 'Right, where were we?'",
    },
    {
      day: "Day 6",
      title: "Check real vs trivial harm",
      task: "Practise deciding in one second: trivial slip (one-beat brush-off) vs real inconvenience (TC101 clean fix).",
    },
    {
      day: "Day 7",
      title: "Live test and review",
      task: "Handle one awkward slip in real life without spiralling, and note how quickly the room moved on.",
    },
  ],
  checklist: [
    "Did I acknowledge the slip once without spiralling?",
    "Did I skip putting myself down ('I'm so awkward')?",
    "Did I keep the focus on the other person within five seconds?",
    "If someone was actually inconvenienced, did I switch to a real fix?",
    "Did I keep my voice at its normal pace and volume?",
    "Did I let it go afterwards instead of bringing it up again later?",
  ],
  example: {
    without: [
      "You: \"Hey... oh no, I'm so sorry, I'm literally the worst with names, I always do this, I feel terrible...\"",
      'Them: "Oh, no worries, really, it happens to everyone!"',
      "Why it fails: five apologies force the other person to comfort you for a tiny memory blip.",
    ],
    with: [
      'You: "My mind just blanked on your name, sorry, remind me?"',
      'Them: "Mia."',
      'You: "Mia, thank you. Good to see you again. How did that move end up going?"',
      "Why it works: one light beat clears the air and gets you both straight into a real chat.",
    ],
    note: "People take their emotional cue from your face after a slip. If you don't make it a crisis, neither will they.",
  },
  influencePayoff: {
    feeling: '"They\'re completely comfortable in their own skin."',
    principle:
      "Minor slips only become awkward when you treat them like emergencies. A calm one-beat reset turns potential cringe into instant ease.",
    gains: [
      "Saves the other person from having to rescue or reassure you",
      "Cuts hours of post-event cringing over tiny blips",
      "Makes speakers seem warmer and more grounded",
      "Gets conversations back on track in under five seconds",
    ],
    whyMostFail: [
      "They spiral into three apologies in a row.",
      "They insult themselves loudly, fishing for comfort.",
      "They freeze in panicked silence.",
      "They bring the slip back up twenty minutes later.",
    ],
  },
  fieldTip: {
    headline: "People take their emotional cue from your face after a slip.",
    body: "Exhale, smile lightly, name a small stumble in five words or less, and move straight on. If you don't turn it into a crisis, everyone else forgets it in three seconds.",
    example:
      '"Take two on that line." / "My mind just blanked on your name, remind me?"',
    dont: "\"Oh god I'm so sorry, I'm always so awkward!\"",
    do: '"Smooth as ever. Right, where were we?"',
  },
  method: [
    {
      step: "1",
      title: "Drop shoulders and breathe out",
      body: "Catch the sudden heat in your face and exhale once so your posture stays relaxed.",
    },
    {
      step: "2",
      title: "Acknowledge once in five words or less",
      body: "Use a light, ordinary reset rather than a dramatic speech.",
      examples: [
        {
          label: "Verbal",
          text: '"Let me try that sentence in English."',
        },
        {
          label: "Physical",
          text: '"Smooth as ever. Right, where were we?"',
        },
      ],
    },
    {
      step: "3",
      title: "Skip the apology spiral",
      body: "Never follow a light acknowledgement with 'I'm such an idiot' or a second 'I'm so sorry'.",
    },
    {
      step: "4",
      title: "Return focus straight away",
      body: "Ask a question or pick up the exact thread so attention moves off the slip immediately.",
    },
    {
      step: "5",
      title: "Switch to repair if harm was real",
      body: "If you actually spilled coffee on someone's laptop or hurt feelings, drop the joke and fix it properly (TC101).",
    },
  ],
  liveThreadClues: [
    "Calling someone the wrong name",
    "Tripping on words in an intro or toast",
    "Spilling coffee or knocking a glass",
    "Waving at someone waving behind you",
    "Cringing hours later about a minor blip",
    "The urge to explain the slip to everyone who saw it",
  ],
  depthDial: [
    {
      depth: "Silent breeze-past",
      useWhen: "tiny mispronunciation or small word typo",
      phrase: "Wrong word, I meant Wednesday.",
    },
    {
      depth: "One-beat wink",
      useWhen: "dropped glass, tripped, or tongue-tied",
      phrase: "Smooth as ever. Right, where were we?",
    },
    {
      depth: "Direct reset",
      useWhen: "you forgot someone's name",
      phrase: "My mind just blanked on your name, sorry, remind me?",
    },
    {
      depth: "Light self-own",
      useWhen: "you lost your thread in front of a room",
      phrase: "Brain went blank for a second there. Let's pick up at step two.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Spiral-apologising",
      soundsLike: "\"I'm so sorry, I'm so awkward, I'm hopeless!\"",
      better: '"My mind just blanked on your name, sorry, remind me?"',
    },
    {
      mistake: "Freezing in tense silence",
      soundsLike: "Staring silently while everyone waits awkwardly",
      better: '"Take two on that line."',
    },
    {
      mistake: "Self-loathing as a shield",
      soundsLike: '"Why am I always like this, I\'m an idiot!"',
      better:
        '"Words went sideways there. Basically, I\'d hold off until Friday."',
    },
    {
      mistake: "Joking when someone was actually hurt",
      soundsLike: '"Haha, testing gravity!" after ruining their shirt',
      better:
        '"I\'m sorry, that was on me. Let me grab some cloths and sort that."',
    },
    {
      mistake: "Overexplaining the slip",
      soundsLike:
        '"I\'d only had one coffee and I was thinking about the other thing and then I said it."',
      better: '"Take two on that line."',
    },
    {
      mistake: "Fishing for reassurance",
      soundsLike: '"Was that awful? Tell me that wasn\'t awful."',
      better: '"Right, where were we?"',
    },
    {
      mistake: "Loud, nervous laughing",
      soundsLike: "Cackling for ten seconds while everyone waits.",
      better: '"Anyway, back to the budget."',
    },
  ],
  recoveryPhrases: [
    "Alright, I'm making a bigger deal of that than you are. Moving on.",
    "Ignore the clumsy start, tell me how your week's been.",
    "Alright, I'm dwelling on that more than you are. Back to your story.",
    "Enough about my clumsy hands, how did your weekend go?",
    "Sorry, I keep going on about that. Back to you.",
    "I made that bigger than it was. Let's carry on.",
    "Ignore my fumbling, I'd love to hear the rest of your story.",
  ],
  bestRecoveryLine:
    "Alright, I'm dwelling on that more than you are. Back to your story.",
  chains: [
    {
      label: "Slip into contextual opener",
      sequence:
        "Shaking off a social slip (TC141), then contextual opener (TC036)",
      example: [
        '"My mind just blanked on your name, sorry, remind me?"',
        '"Looks like we both picked the busy time at the coffee bar."',
      ],
    },
    {
      label: "Slip while presenting",
      sequence:
        "Shaking off a social slip (TC141), then owning nerves lightly (TC121)",
      example: [
        '"Brain went blank for a second there. Let\'s pick up at step two."',
        '"Big crowd today, give me one breath and we\'ll dive right in."',
      ],
    },
    {
      label: "Slip into comment-before-question",
      sequence:
        "Shaking off a social slip (TC141), then comment-before-question (TC003)",
      example: [
        '"Smooth as ever. Right, where were we?"',
        '"That coffee smells amazing. Is it from the new place on the corner?"',
      ],
    },
    {
      label: "Slip into specific appreciation",
      sequence:
        "Shaking off a social slip (TC141), then specific appreciation (TC018)",
      example: [
        '"My mind just blanked on your name, sorry, remind me?"',
        '"Thanks for waiting. I really appreciated you saving me a seat."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC121",
      reason:
        "Owning nerves lightly: use when presenting or speaking under adrenaline; use TC141 for sudden everyday blunders.",
    },
    {
      id: "TC101",
      reason:
        "Effective apology: switch here whenever a slip caused real harm, hurt, or inconvenience.",
    },
    {
      id: "TC114",
      reason:
        "Calm stillness: staying physically unhurried stops a tiny slip from looking like panic.",
    },
    {
      id: "TC138",
      reason:
        "Playful banter deflection: handle mates' ribbing if they tease you about the slip.",
    },
    {
      id: "TC003",
      reason:
        "Comment-before-question: after the reset, a quick comment moves the chat on naturally.",
    },
    {
      id: "TC116",
      reason:
        "Clean silent beat: a calm pause beats filler words when you stumble.",
    },
  ],
};
