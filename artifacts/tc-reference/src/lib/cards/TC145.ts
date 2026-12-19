import type { CardData } from "../card-types";

export const TC145: CardData = {
  id: "TC145",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC145/TC145_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC145/TC145_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC145/TC145_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC145/TC145_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC145/TC145_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Tenney et al. (2007), Calibration trumps confidence (Psychol Sci / PubMed)",
      url: "https://pubmed.ncbi.nlm.nih.gov/17362377/",
    },
    {
      label:
        "Leary et al. (2017), Cognitive and interpersonal features of intellectual humility (PSPB)",
      url: "https://doi.org/10.1177/0146167217697695",
    },
  ],
  whyItWorks:
    "Guessing under pressure destroys credibility the moment anyone checks the facts. Tenney et al. (2007) showed that well-calibrated speakers who know what they don't know are judged more trustworthy than people who project overconfidence once accuracy is tested, and Leary et al. (2017) link intellectual humility to openness and trust. Note the honest boundary: admitting a gap boosts trust for genuinely uncertain questions, not when you skipped basic preparation you clearly owned. Pairing a clean 'I don't know' with what you do know and when you will check projects quiet authority.",
  whatItIsNot: [
    "Not bluffing, padding, or answering a different question to hide the gap.",
    "Not collapsing into 'Sorry, I'm useless, I never know anything.'",
    "Not shrugging off things that were clearly your job to prepare.",
    "Not leaving the question hanging with zero follow-through when an answer is needed.",
    "Not giving a long speech about all the reasons you don't know.",
  ],
  overview: {
    coreFormula: [
      "State 'I don't know' cleanly in a steady downward tone (TC110), share what you do know, and give the concrete next step.",
      "\"I don't know the exact figure yet. I'll check the ledger and ping you by three.\"",
      '"Not sure off the top of my head, good question. Let\'s look it up."',
      "Follow through by the time you promised.",
    ],
    minimumViableMove:
      "Say 'I don't know' plainly, share what you do know, and name how you'll find out.",
    impact: "High",
    difficulty: "Easy-Medium",
    misuse:
      "Using 'I don't know' as a lazy shrug to dodge homework you were supposed to bring, or apologising profusely until everyone loses confidence in what you DO know.",
    bestFor: [
      "Tough Q&A questions in a meeting or presentation",
      "Dinner-table or social chats when someone asks about something new",
      "Senior colleagues asking for a live metric you don't have on hand",
      "High-stakes technical, legal, or safety moments where guessing causes harm",
      "Walking back a hasty guess before it turns into misinformation",
      "Customers or clients asking something outside what you know",
    ],
  },
  notFor: [
    "Pretending not to know to dodge accountability",
    "Light casual trivia where a quick guess is obviously playful",
    "Prepared briefings where you skipped basic reading you owned",
    "A question you are expected to answer in your role, where you should prepare ahead.",
    "Moments when the other person just needs a quick rough answer and has said so.",
    "Situations where handing the question to the right person is better than answering it yourself.",
  ],
  phraseBank: [
    {
      id: "clean_direct",
      label: "Clean and direct",
      tag: "Meetings and everyday asks",
      tone: "Direct",
      phrases: [
        "I don't know off the top of my head. I'll check and tell you by two.",
        "I'm not sure on that detail, let's verify it.",
        "Good question, I don't have that number yet.",
        "Honestly, I don't know yet. Here's what I do know: the quote lands tomorrow.",
        "I know the date moved, not why.",
        "I don't have that to hand. I'll find out and get back to you this arvo.",
        "That's outside what I know, so I'd rather check than guess.",
      ],
    },
    {
      id: "casual_social",
      label: "Casual and social",
      tag: "Warm and curious",
      tone: "Warm",
      phrases: [
        "No idea, honestly, first time I've heard of it.",
        "Not sure, what's the story?",
        "You've got me there, tell me how it works.",
        "I'd be guessing, let's look it up.",
        "No idea honestly, tell me about it.",
        "I've got no idea, honestly. What do you reckon?",
        "Never heard of it, but I'd love to. What's it about?",
      ],
    },
    {
      id: "quick_shrug",
      label: "Quick plain answers",
      tag: "Zero fuss",
      tone: "Quick",
      phrases: [
        "I don't know yet, I'll check by three.",
        "Not sure, let me check.",
        "Good catch, I don't know that one.",
        "Honestly, I'd be guessing.",
        "Not sure, I'll find out.",
        "I don't know, good question.",
      ],
    },
    {
      id: "work_calibrated",
      label: "Calibrated work splits",
      tag: "Separate known from unknown",
      tone: "Professional",
      phrases: [
        "I don't have the exact figure in front of me. I'll check after this meeting and message you by three.",
        "I don't know that number yet. I'll check and send it before four.",
        "I know the draft is done, though I don't know if legal signed off yet.",
        "What I can confirm is the Friday launch date, and I'll verify the final headcount right after this.",
        "Not sure off the top of my head, good question. Let me confirm and drop it in the channel.",
        "I can tell you what happened on our side, but I don't know what the supplier did. I'll ask them.",
        "The first half I'm confident about, and the second half I need to check.",
      ],
    },
    {
      id: "high_stakes",
      label: "High-stakes refusal to guess",
      tag: "Safety, clinical, legal",
      tone: "High-stakes",
      phrases: [
        "I don't want to guess on that. Give me ten minutes to check the record.",
        "I know the timeline is tight, I don't know the cause yet. I'll update you at four.",
        "I'm about seventy percent sure it's Tuesday, let me confirm before we lock it.",
        "I won't guess on that. Let me check the chart and come straight back.",
        "I'd rather take a few minutes to confirm than give you the wrong number.",
      ],
    },
    {
      id: "repair",
      label: "Walking back a guess",
      tag: "Correcting mid-sentence",
      tone: "Repair",
      phrases: [
        "Actually, let me walk that back, I was guessing there. I'll double-check.",
        "Hold on, I'm not completely sure on that part, let me verify.",
        "Actually, let me walk that back, I'm guessing there. Let me check properly.",
        "Wait, I shouldn't guess that figure, let me confirm and ping you.",
        "I gave you a rough figure before. Let me correct that once I've checked.",
      ],
    },
    {
      id: "calls_messages",
      label: "Messages and calls",
      tag: "Written and phone answers",
      tone: "Quick",
      phrases: [
        "Don't know yet, I'll message you the answer by end of day.",
        "Good question. I'll check and reply properly in the morning.",
        "I'm not certain, so I'd rather confirm than send you a guess.",
        "Let me look into that and come back to you before lunch.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Friendly social question on something unfamiliar",
      action: "Admit it lightly with zero shame and invite them to explain.",
      phrase: "You've got me there, tell me how it works.",
    },
    {
      condition: "Work question you genuinely don't have in front of you",
      action: "Say you don't know and commit to a clear check-back time.",
      phrase:
        "I don't know that number yet. I'll check and send it before four.",
    },
    {
      condition: "You know half the answer and don't know the rest",
      action: "Separate known from unknown cleanly without padding.",
      phrase: "I know the date moved, not why.",
    },
    {
      condition: "Safety, legal, or financial accuracy matters",
      action: "Refuse to guess even under pressure to sound fast.",
      phrase:
        "I won't guess on that. Let me check the chart and come straight back.",
    },
    {
      condition: "You already started bluffing or guessing",
      action: "Stop mid-sentence, walk it back cleanly, and verify.",
      phrase:
        "Actually, let me walk that back, I'm guessing there. Let me check properly.",
    },
    {
      condition:
        "Someone asks for your opinion on a topic you know little about",
      action:
        "Say you're not the best person to ask and point them to someone who is.",
      phrase:
        "That's not my area, so I'd be guessing. Sam would know much better.",
    },
  ],
  ladder: [
    {
      weak: '"Yeah, definitely around forty grand, pretty sure anyway..." (bluffing)',
      better:
        '"Um, sorry, I\'m really bad with numbers, maybe check with Sam?"',
      best: "\"I don't have the exact figure in front of me. I'll check after this meeting and message you by three.\"",
    },
    {
      weak: '"Well, generally speaking, costs tend to vary quite widely..." (waffling)',
      better: '"I\'m not totally sure on the price."',
      best: "\"Honestly, I don't know yet. Here's what I do know: the quote lands tomorrow.\"",
    },
    {
      weak: "\"Oh god, sorry I don't know, I'm useless today!\"",
      better: '"Sorry, I forgot to check."',
      best: "\"Good question, I don't have that number yet. I'll check and tell you by two.\"",
    },
    {
      weak: '"Er, I think maybe, um, probably around that, I guess?"',
      better: '"I\'m not totally sure, sorry."',
      best: '"I don\'t know that one. Let me check and message you this afternoon."',
    },
  ],
  scenarios: [
    {
      situation: "Curveball question in a meeting Q&A",
      move: "Pause one beat, drop pitch at the end, and name when you'll check.",
      phrase:
        "I don't have the exact figure in front of me. I'll check after this meeting and message you by three.",
    },
    {
      situation: "Friend mentions a book, band, or topic you've never heard of",
      move: "Own the gap warmly and show genuine curiosity.",
      phrase: "You've got me there, tell me how it works.",
    },
    {
      situation: "Manager asks for live status when you only know part of it",
      move: "Split confirmed facts from the open gap cleanly.",
      phrase:
        "I know the draft is done, though I don't know if legal signed off yet.",
    },
    {
      situation:
        "High-stakes safety or compliance question you aren't 100% sure on",
      move: "Refuse to guess and commit to verifying immediately.",
      phrase:
        "I don't want to guess on that. Give me ten minutes to check the record.",
    },
    {
      situation: "You catch yourself starting to waffle a guess",
      move: "Pull back immediately before it lands as fact.",
      phrase:
        "Actually, let me walk that back, I'm guessing there. Let me check properly.",
    },
    {
      situation:
        "A customer asks if a product comes in another size and you aren't sure",
      move: "Say you're not certain and offer to find out right now.",
      phrase:
        "I'm not sure we stock that size. Let me check the back and come straight back to you.",
    },
  ],
  calibration: {
    working: [
      "Listeners nod and trust your next answer more.",
      "The room moves straight on without awkward questioning.",
      "You deliver the promised answer on time and build lasting credibility.",
      "People start asking your opinion more because they know you won't bluff.",
      "Your answers carry more weight because people know you don't bluff.",
      "Follow-up questions get easier because you've said where your knowledge ends.",
    ],
    adjust: [
      "You actually skipped basic prep you owned: own the miss briefly (TC101) and deliver fast.",
      "Your voice pitched up apologetically at the end: practise downward inflection (TC110).",
      "You said 'I don't know' and left a work ask hanging: always add how and when you'll check.",
      "You said I don't know and then went quiet: add what you'll do next.",
      "People look worried about the gap: share the part you do know.",
      "You keep saying it about things you could easily look up: do a quick check before the meeting.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot the bluff urge",
      task: "Notice the half-second temptation today to waffle, pad, or guess a number just to avoid saying 'I don't know'.",
    },
    {
      day: "Day 2",
      title: "Downward inflection",
      task: 'Say "I don\'t know yet" out loud five times with your pitch dropping cleanly at the end instead of rising like an apology.',
    },
    {
      day: "Day 3",
      title: "Pair with next step",
      task: "Write three work versions pairing 'I don't know' with a concrete time you'll check back.",
    },
    {
      day: "Day 4",
      title: "Known-vs-unknown split",
      task: "Practise separating what you DO know from what you DON'T in one short sentence.",
    },
    {
      day: "Day 5",
      title: "Walk back a guess",
      task: 'Rehearse "Actually, let me walk that back, I\'m guessing there" so catching yourself feels effortless.',
    },
    {
      day: "Day 6",
      title: "Social curiosity gap",
      task: "When someone mentions something unfamiliar at lunch or home, say 'No idea, tell me about it' instead of nodding along.",
    },
    {
      day: "Day 7",
      title: "Live test and follow-through",
      task: "Use a clean 'I don't know' with a check-back time in real life, and make sure you deliver the answer before that deadline.",
    },
  ],
  checklist: [
    "Did I resist bluffing, padding, or guessing?",
    "Did I keep my tone steady and un-apologetic?",
    "Did I share what I DO know accurately?",
    "Did I state how and when I'll find out (if needed)?",
    "Did I follow through on the check-back?",
    "Did I keep the gap small and specific rather than sounding like I know nothing?",
  ],
  example: {
    without: [
      'Colleague: "What\'s the exact supplier cost looking like for next month?"',
      'You: "Well, generally speaking, the cost tends to sit somewhere in the middle range depending on various seasonal factors..."',
      'Colleague: "Right, so do you actually have the number?"',
      "Why it fails: five seconds of vague waffle destroys trust far faster than admitting a gap.",
    ],
    with: [
      'Colleague: "What\'s the exact supplier cost looking like for next month?"',
      "You: \"I don't know the exact cost yet. What I do know is the supplier quote lands tomorrow morning, and I'll forward it as soon as it arrives.\"",
      'Colleague: "Perfect, thanks, tomorrow morning works."',
      "Why it works: plain honesty plus a clear time builds immediate confidence and saves everyone's time.",
    ],
    note: "When you say 'I don't know' with a downward inflection instead of an apologetic rush, people actually trust every other answer you give.",
  },
  influencePayoff: {
    feeling: '"I can trust everything they say because they never bluff."',
    principle:
      "Credibility comes from accuracy calibration, not pretending to be an encyclopedia. Admitting what you don't know makes everything else you say believable.",
    gains: [
      "People trust your 'yes' and your numbers far more",
      "Prevents small guesses from turning into expensive errors",
      "Takes the pressure off having to know everything on the spot",
      "Models honest, low-ego leadership for teams",
    ],
    whyMostFail: [
      "They waffle in vague generalities hoping nobody notices.",
      "They guess a confident number that blows up later.",
      "They apologise five times for a normal gap.",
      "They say 'I don't know' in work settings without saying when they'll check.",
    ],
  },
  fieldTip: {
    headline: "Say it with downward inflection.",
    body: "An 'I don't know' only sounds weak when your voice rises into an apology or rambles into excuses. Drop your pitch at the end, share what IS known, and name when you'll check.",
    example:
      "\"I don't know that number yet. I'll check and send it before four.\"",
    dont: '"Um, well, roughly around maybe fortyish, probably..."',
    do: "\"I don't know yet. I'll check and update you by three.\"",
  },
  method: [
    {
      step: "1",
      title: "Pause one beat instead of filling space",
      body: "Catch the panic reflex to start talking before you actually know the answer.",
    },
    {
      step: "2",
      title: "Say 'I don't know' in a downward tone",
      body: "Land the sentence firmly (TC110) rather than apologising or shrinking.",
      examples: [
        {
          label: "Steady",
          text: '"Good question, I don\'t have that number yet."',
        },
      ],
    },
    {
      step: "3",
      title: "Add what IS known",
      body: "Share the concrete part you can confirm right now.",
      examples: [
        {
          label: "Split",
          text: '"I know the draft is done, though I don\'t know if legal signed off yet."',
        },
      ],
    },
    {
      step: "4",
      title: "Name the check and follow through",
      body: "Commit to a clear time or method to find out, and actually deliver it.",
    },
    {
      step: "5",
      title: "Close the loop",
      body: "When you find out, send the answer when you said you would and mention anything that changed from your first guess.",
      examples: [
        {
          label: "Follow up",
          text: "\"Here's the figure I promised. It's a bit higher than I thought, so I've updated the sheet.\"",
        },
      ],
    },
  ],
  liveThreadClues: [
    "Caught off-guard by a curveball question",
    "Temptation to waffle or invent a number",
    "Saying 'Sorry!' five times for a normal knowledge gap",
    "Dinner-table bluffing that gets awkward later",
    "A question that starts with 'Surely you'd know'",
    "A pause where you can feel yourself reaching for a guess",
  ],
  depthDial: [
    {
      depth: "Casual shrug",
      useWhen: "everyday social chat",
      phrase: "No idea honestly, tell me about it.",
    },
    {
      depth: "Own + check",
      useWhen: "work meeting where a metric is needed",
      phrase:
        "I don't know that number yet. I'll check and send it before four.",
    },
    {
      depth: "Calibrated split",
      useWhen: "you have partial knowledge",
      phrase:
        "I know the draft is done, though I don't know if legal signed off yet.",
    },
    {
      depth: "High-stakes refusal to guess",
      useWhen: "safety, clinical, or legal accuracy is critical",
      phrase:
        "I won't guess on that. Let me check the chart and come straight back.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Waffling to sound smart",
      soundsLike:
        '"Well, broadly speaking, several variables influence that..."',
      better: "\"I don't know yet. I'll check and tell you by two.\"",
    },
    {
      mistake: "Apologising profusely",
      soundsLike: '"Oh sorry, I\'m so bad with details, sorry!"',
      better: '"Good question, I don\'t have that number yet."',
    },
    {
      mistake: "Guessing a confident number",
      soundsLike: '"Definitely 42 percent." (when unsure)',
      better: "\"I'd be guessing, let's verify it.\"",
    },
    {
      mistake: "Using it to cover skipped prep",
      soundsLike: '"No idea!" on the one metric you were asked to bring',
      better: "Own the miss cleanly (TC101) and send it straight after.",
    },
    {
      mistake: "Answering a different question",
      soundsLike: '"What I can tell you is something else entirely."',
      better: '"I don\'t know that one, though I can tell you the timing."',
    },
    {
      mistake: "Promising and not delivering",
      soundsLike: '"I\'ll check," and then never replying.',
      better: "Put a time on it and send the answer when you said you would.",
    },
    {
      mistake: "Guessing to fill a silence",
      soundsLike: '"Probably about, um, a thousand?"',
      better: '"I\'d rather check than guess."',
    },
  ],
  recoveryPhrases: [
    "Actually, let me walk that back, I was guessing there. I'll double-check.",
    "Hold on, I'm not completely sure on that part, let me verify.",
    "Actually, let me walk that back, I'm guessing there. Let me check properly.",
    "Wait, I shouldn't guess that figure, let me confirm and ping you.",
    "I said I'd get back to you by three and I'm late. Here's what I found.",
    "I guessed earlier and I got it wrong. Here's the right answer.",
    "Sorry, I should have said I wasn't sure at the start.",
  ],
  bestRecoveryLine:
    "Actually, let me walk that back, I'm guessing there. Let me check properly.",
  chains: [
    {
      label: "Downward inflection on 'I don't know'",
      sequence:
        "Confident 'I don't know' (TC145), then downward inflection (TC110)",
      example: [
        '"I don\'t have that number yet." (drop pitch at the end)',
        '"I\'ll check the sheet and ping you by three."',
      ],
    },
    {
      label: "Confirm what they need once checked",
      sequence: "Confident 'I don't know' (TC145), then summary check (TC011)",
      example: [
        '"I\'ll check the ledger this arvo."',
        '"Just the final total for March, right?"',
      ],
    },
    {
      label: "Don't know then make them the expert",
      sequence:
        "Confident 'I don't know' (TC145), then make them the expert (TC063)",
      example: [
        "\"I don't know much about that, so I'd love your take.\"",
        '"How would you approach it?"',
      ],
    },
    {
      label: "Don't know then clean request",
      sequence: "Confident 'I don't know' (TC145), then clean request (TC013)",
      example: [
        '"I don\'t have the figure yet."',
        '"Could you send me the invoice so I can confirm it by three?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC110",
      reason:
        "Downward inflection: dropping your pitch at the end keeps 'I don't know' sounding steady rather than apologetic.",
    },
    {
      id: "TC116",
      reason:
        "Clean silent beat: pause cleanly instead of filling space with 'um' while thinking.",
    },
    {
      id: "TC125",
      reason:
        "Pre-emptive self-critique: naming known limits upfront builds the same high-trust credibility.",
    },
    {
      id: "TC008",
      reason:
        "No-overexplaining discipline: say you don't know cleanly without waffling around the gap.",
    },
    {
      id: "TC063",
      reason:
        "Make them the expert: turn a gap in your knowledge into a chance to learn from them.",
    },
    {
      id: "TC013",
      reason:
        "Clean request: ask for the one thing you need to find the answer.",
    },
  ],
};
