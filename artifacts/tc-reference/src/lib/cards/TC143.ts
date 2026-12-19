import type { CardData } from "../card-types";

export const TC143: CardData = {
  id: "TC143",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC143/TC143_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC143/TC143_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC143/TC143_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC143/TC143_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC143/TC143_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Marvel et al. (1999), Soliciting the patient's agenda (JAMA / PubMed)",
      url: "https://pubmed.ncbi.nlm.nih.gov/9918487/",
    },
    {
      label:
        "Brown & Levinson (1987), Politeness: Some Universals in Language Usage (Cambridge UP)",
      url: "https://doi.org/10.1017/CBO9780511813085",
    },
  ],
  whyItWorks:
    "People usually ramble either because they want to make sure you got why something matters, or because they are thinking out loud. Research on agenda-setting shows premature interruption cuts off real concerns (Marvel et al., 1999), yet nodding endlessly builds frustration. Waiting for a natural breath, reflecting one vivid detail to show you heard (protecting their face under Brown & Levinson, 1987), and then bridging cleanly to the focus or clock steers the chat without making them feel brushed off.",
  whatItIsNot: [
    "Not sighing, checking your watch, or snapping 'Get to the point.'",
    "Not nodding endlessly for twenty minutes until you resent them.",
    "Not cutting off someone who is sharing something emotionally heavy.",
    "Not using fake praise before abruptly shutting them down.",
    "Not finishing their sentences or taking over their story.",
  ],
  overview: {
    coreFormula: [
      "Wait for a natural breath, lean in slightly, and mirror one specific detail they said.",
      '"Got it, the supplier shift threw everything out. So what\'s our option for Monday?"',
      '"Sounds like Tuesday was chaos. Just conscious of the clock, what do we need to lock in first?"',
      "Keep your voice warm and unhurried so the redirect feels collaborative, not impatient.",
    ],
    minimumViableMove:
      "Wait for a breath, reflect one real detail to show you heard, then steer to the point.",
    impact: "High",
    difficulty: "Medium",
    misuse:
      "Interrupting with a generic 'Anyway...' without naming anything they actually said makes the speaker feel ignored, so they rewind and tell the backstory louder.",
    bestFor: [
      "Colleagues giving a ten-minute history on a two-minute decision",
      "Friends stuck in an endless loop of minor logistics",
      "Video calls running close to a hard stop",
      "Relatives or neighbours who wander through five tangents before the news",
      "Keeping warmth high while steering a meeting back onto track",
      "Moving a long group chat or call back to the agenda without sounding rude",
    ],
  },
  notFor: [
    "Distressed friends who genuinely need space to vent",
    "Early minutes of an open chat where the real issue hasn't surfaced yet",
    "Deliberate power plays where a firm turn hold (TC139) is needed",
    "Someone telling you something hard, who needs your full attention.",
    "A first conversation where you don't yet know whether the long story is the point.",
    "A mate or relative who rarely talks and has finally opened up.",
  ],
  phraseBank: [
    {
      id: "meeting_steer",
      label: "Meeting and work steers",
      tag: "From backstory to decision",
      tone: "Professional",
      phrases: [
        "Good context on the background. Let's jump to what we need to decide today.",
        "That travel piece sounds messy. Want to look at the Friday deadline from here?",
        "I've got the picture on how it started. Where do we need it to land?",
        "Helpful background, thank you. What's the one call we need in the next five minutes?",
        "Got it, the supplier shift threw everything out. So what's our option for Monday?",
        "Let's park the extra background for later and just confirm next steps now.",
        "Thanks for the full picture. What do you need from this group today?",
        "I'll stop you there for a second, because the next bit matters most. What's the decision?",
      ],
    },
    {
      id: "social_bridge",
      label: "Social and casual bridges",
      tag: "Warmly steer a story",
      tone: "Warm",
      phrases: [
        "Wait, go back a second, that bit about your sister sounded huge.",
        "Sounds like a massive week. Quick one before I grab another drink, are you around Saturday?",
        "Haha, love the detail. Did you end up taking the job?",
        "Hold on, so the main thing is you're moving next month?",
        "Sounds like a wild day. Did you end up sorting the car?",
        "I love that you're telling me all this. Quick one before I forget, are you coming Saturday?",
        "That sounds like a lot. How did it all turn out?",
      ],
    },
    {
      id: "quick_nudge",
      label: "Quick headline nudges",
      tag: "Short gentle steer",
      tone: "Quick",
      phrases: [
        "So the vendor slipped. What's plan B?",
        "Wait, so you actually moved suburbs?",
        "Got the backstory. What happened in the end?",
        "Sounds huge. What's the verdict?",
        "Catching up fast here, what did you decide?",
        "So where did it land?",
      ],
    },
    {
      id: "time_bound_nudge",
      label: "Time-bound steers",
      tag: "Hard stops and tight clocks",
      tone: "Direct",
      phrases: [
        "I'm keen to hear the rest, though I've got a hard stop in five. What's the key bit?",
        "I only have two minutes before my next call, give me the headline?",
        "Pause you there just for time, what's the bit you most need from me?",
        "I've got three minutes before the call, give me the one decision we need.",
        "Two minutes left, what's the one thing you need?",
        "I've got a meeting at two, so can I have the short version?",
      ],
    },
    {
      id: "repair",
      label: "If you cut in too fast",
      tag: "Soften and stay warm",
      tone: "Repair",
      phrases: [
        "Sorry to jump in, I didn't mean to cut you off, I just want to make sure we sort this before three.",
        "Finish that last bit, then let's look at the plan.",
        "Sorry to cut across you there, I just want to make sure we sort the plan before we run out of time.",
        "Didn't mean to rush that story, give me the quick ending!",
        "Sorry, I rushed you. Go on, finish that bit.",
      ],
    },
    {
      id: "high_stakes",
      label: "Tight high-stakes rooms",
      tag: "Keep an agenda on track",
      tone: "High-stakes",
      phrases: [
        "I want to protect time for the final decision, so let's skip straight to the options.",
        "We've got ten minutes left and two decisions to make. Where are we landing on the first one?",
        "Thank you for the full background. Let's focus strictly on the risk for Friday.",
        "Let's stay on the one decision we need today and park the rest.",
      ],
    },
    {
      id: "calls_and_messages",
      label: "Messages and calls",
      tag: "Long voice notes and walls of text",
      tone: "Quick",
      phrases: [
        "Got the backstory, thanks. What's the one thing you need from me?",
        "I'm about to board the train, so give me the headline and I'll ring you tonight.",
        "Could you put the main ask in one line so I can reply properly?",
        "Love the detail. Can we jump on a quick call to sort the rest?",
        "I've got five minutes on this call. What's the key thing?",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Social story drifting across minor tangents",
      action:
        "Catch one lively detail they mentioned and ask about it (TC001).",
      phrase:
        "Wait, go back a second, that bit about your sister sounded huge.",
    },
    {
      condition: "Work update stuck in long backstory",
      action:
        "Reflect the core snag in five words, then ask the decision question.",
      phrase: "So the vendor slipped. What's plan B?",
    },
    {
      condition: "Running short on time before a hard stop",
      action: "Name the clock warmly and ask for the single headline.",
      phrase: "Two minutes left, what's the one thing you need?",
    },
    {
      condition: "They keep looping even after your redirect",
      action: "Bookmark the rest cleanly (TC065) or wrap up warmly (TC108).",
      phrase:
        "Let's park the extra background for later and just confirm next steps now.",
    },
    {
      condition: "Your redirect sounded abrupt",
      action:
        "Own the rush warmly and give them space to finish the core point.",
      phrase:
        "Sorry to cut across you there, I just want to make sure we sort the plan before we run out of time.",
    },
    {
      condition: "The talker is a mate or relative and you actually have time",
      action:
        "Enjoy the story, then pick a good moment and ask for the ending.",
      phrase: "That's a great story. How did it end?",
    },
  ],
  ladder: [
    {
      weak: '"Okay, yeah, sure... anyway I have to go."',
      better: '"Sorry to interrupt, what\'s the main point?"',
      best: '"Sounds like Tuesday was chaos. Just conscious of the clock, what do we need to lock in first?"',
    },
    {
      weak: "(Glances impatiently at phone while nodding mechanically)",
      better: '"Can we skip ahead a bit?"',
      best: '"I\'ve got the picture on how it started. Where do we need it to land?"',
    },
    {
      weak: '"Get to the point, we don\'t have all day."',
      better: '"We only have two minutes left."',
      best: "\"I'm keen to hear the rest, though I've got a hard stop in five. What's the key bit?\"",
    },
    {
      weak: '"Can you hurry up? I\'ve got things to do."',
      better: '"We should probably get going soon."',
      best: '"Sounds like the delivery mix-up was a mess. I\'ve got ten minutes, so what do you need from me?"',
    },
  ],
  scenarios: [
    {
      situation:
        "Colleague giving ten minutes of history on a two-minute issue",
      move: "Catch a breath, reflect the main snag, and ask for the decision.",
      phrase:
        "Got it, the supplier shift threw everything out. So what's our option for Monday?",
    },
    {
      situation: "Neighbour detailing every roundabout on a weekend drive",
      move: "Reflect the gist warmly and ask for the outcome.",
      phrase: "Sounds like a massive week. Did you end up sorting the car?",
    },
    {
      situation: "Video call update drifting with three minutes left",
      move: "Name the clock kindly and ask what needs your input.",
      phrase:
        "Pause you there just for time, what's the bit you most need from me?",
    },
    {
      situation:
        "Friend telling a long story right before you need to head off",
      move: "Reflect excitement and bridge to a clean follow-up.",
      phrase:
        "Sounds like a massive week. Quick one before I grab my coat, are you around Saturday?",
    },
    {
      situation: "Teammate keeps circling the same worry in a stand-up",
      move: "Show you heard it, park extras, and lock in one action.",
      phrase:
        "Helpful background, thank you. What's the one call we need in the next five minutes?",
    },
    {
      situation:
        "Someone on a group call keeps adding extra detail to the same point",
      move: "Thank them, sum up the point and move to the decision or the next speaker.",
      phrase:
        "Thanks, that covers the main point. Let's hear from the others and come back to the decision.",
    },
  ],
  calibration: {
    working: [
      "The speaker relaxes, nods ('Yes, exactly'), and gives the headline.",
      "They stop repeating the background once they see you caught it.",
      "The conversation lands on a clear next step or shared laugh.",
      "You finish on time without looking rushed or cold.",
      "The speaker says yes, that's it, and moves to the point.",
      "The conversation ends on a friendly note and nobody feels cut off.",
    ],
    adjust: [
      "They rewind and start over: you didn't name a specific enough detail from what they just said.",
      "They look deflated: you cut in mid-emotion rather than waiting for a breath.",
      "They keep looping anyway: bookmark the side thread (TC065) or wrap up kindly (TC108).",
      "They pick up the same story again later: bookmark it with a time to continue (TC065).",
      "You keep nodding while your body says you're leaving: match your words to your posture.",
      "The group feels rushed: slow your pace and add a warm line before the next step.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot breath gaps",
      task: "In conversations today, listen for the natural half-second breath pause between clauses instead of cutting across mid-sentence.",
    },
    {
      day: "Day 2",
      title: "One-detail reflection",
      task: 'Practise mirroring one vivid word someone used ("the venue change", "the supplier shift") before asking anything else.',
    },
    {
      day: "Day 3",
      title: "Clock-frame bridge",
      task: 'Say "I\'ve got three minutes before my next call, give me the headline?" smoothly without sounding stressed.',
    },
    {
      day: "Day 4",
      title: "Social steer",
      task: "Steer one long tangent with a warm curiosity question ('Wait, so did you end up taking the job?').",
    },
    {
      day: "Day 5",
      title: "Live meeting test",
      task: "In a drifting meeting, wait for a breath, summarise the core point in six words, and ask what needs deciding.",
    },
    {
      day: "Day 6",
      title: "Practise the soft repair",
      task: 'Rehearse "Sorry to cut across you there, I just want to make sure we sort the plan before we run out of time."',
    },
    {
      day: "Day 7",
      title: "Review and refine",
      task: "Note one redirect that landed warmly this week and why the specific detail you reflected made it work.",
    },
  ],
  checklist: [
    "Did I wait for a natural breath pause instead of cutting mid-word?",
    "Did I reflect one specific detail they actually said?",
    "Did I keep my body and tone warm rather than visibly impatient?",
    "Did I offer a clear forward question or time cap?",
    "Did I avoid redirecting someone who was genuinely distressed?",
    "Did I thank them for the background before I moved us on?",
  ],
  example: {
    without: [
      'Colleague: "...and then the caterer rang on Tuesday, after Monday\'s rain, and my cousin said the marquee..."',
      'You: "Yep, okay, great, anyway we need to move on to Saturday."',
      'Colleague: "No, wait, you need to hear what the caterer said about the marquee first because..."',
      "Why it fails: skipping what they said makes them feel unheard, so they double back even longer.",
    ],
    with: [
      'Colleague: "So the caterer rang on Tuesday after Monday\'s rain, and my cousin kept going on about how the marquee setup took three hours last time."',
      'You: "Sounds like the venue change caused a heap of drama. With five minutes left, what do you need from us to lock in Saturday?"',
      'Colleague: "Right, yeah, basically just approval on the backup deposit."',
      "Why it works: naming the venue drama proves you caught the point, letting them jump straight to the ask.",
    ],
    note: "People stop rambling the moment they hear you actually caught their point. One specific keyword saves five minutes of repetition.",
  },
  influencePayoff: {
    feeling: '"They actually got what I was saying, and kept us moving."',
    principle:
      "Most rambling is driven by the fear of not being understood. A crisp one-line reflection satisfies that need so you can steer warmly.",
    gains: [
      "Saves minutes in meetings and catch-ups without bruising feelings",
      "Prevents silent resentment from nodding through endless tangents",
      "Helps scattered thinkers find their own headline",
      "Keeps hard stops polite and predictable",
    ],
    whyMostFail: [
      "They interrupt with a generic 'Anyway...' that proves they weren't listening.",
      "They check their watch or look glazed over before speaking.",
      "They nod silently for twenty minutes until they snap.",
      "They try to redirect someone who is crying or grieving instead of listening.",
    ],
  },
  fieldTip: {
    headline: "One specific keyword saves five minutes.",
    body: "Wait for a breath, reflect one real detail from their last two sentences, then ask a concrete next question. The moment they hear you caught the point, they stop repeating the backstory.",
    example:
      '"Got it, the supplier shift threw everything out. So what\'s our option for Monday?"',
    dont: '"Anyway, what\'s the bottom line?"',
    do: '"Sounds like Tuesday was chaos. What do we need to lock in first?"',
  },
  method: [
    {
      step: "1",
      title: "Spot a natural breath pause",
      body: "Wait half a beat for a breath or clause boundary rather than talking straight over their words.",
    },
    {
      step: "2",
      title: "Lean in slightly",
      body: "Small forward posture signals engagement and interest rather than boredom.",
    },
    {
      step: "3",
      title: "Mirror one vivid detail",
      body: "Name one specific thing they just mentioned so they know it landed.",
      examples: [
        {
          label: "Work",
          text: '"Got it, the supplier shift threw everything out."',
        },
        {
          label: "Social",
          text: '"Wait, that bit about your sister sounded huge."',
        },
      ],
    },
    {
      step: "4",
      title: "Bridge to the focus or clock",
      body: "Ask a crisp outcome or decision question, or name your time limit kindly.",
      examples: [
        {
          label: "Decision",
          text: '"What do we need to lock in for Monday?"',
        },
      ],
    },
    {
      step: "5",
      title: "Check they feel heard",
      body: "Watch whether their shoulders drop and they follow your steer. If not, name another detail or give them a short last word before you move on.",
      examples: [
        {
          label: "Check",
          text: '"Is there anything else I should know before we lock it in?"',
        },
      ],
    },
  ],
  liveThreadClues: [
    "Listener eyes glazing over while speaker starts a fourth backstory",
    "Three 'and then' clauses with no main point",
    "Clock ticking past the meeting finish",
    "Friend stuck in an endless loop on minor logistics",
    "You're mentally rewriting your to-do list while they talk",
    "The speaker repeats the same detail with a new example each time",
  ],
  depthDial: [
    {
      depth: "Warm anchor",
      useWhen: "mild tangent at coffee",
      phrase: "Sounds like a wild day. Did you end up sorting the car?",
    },
    {
      depth: "Reflect and bridge",
      useWhen: "long meeting preamble",
      phrase:
        "Got it, the supplier shift threw everything out. So what's our option for Monday?",
    },
    {
      depth: "Clock frame",
      useWhen: "tight deadline or hard stop",
      phrase:
        "I've got three minutes before the call, give me the one decision we need.",
    },
    {
      depth: "Clean park",
      useWhen: "chronic over-talker won't stop circling",
      phrase:
        "Let's park the extra background for later and just confirm next steps now.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Interrupting with a generic 'Anyway...'",
      soundsLike: '"Anyway, moving on..."',
      better:
        '"Helpful background, thank you. What\'s the one call we need today?"',
    },
    {
      mistake: "Looking visibly bored first",
      soundsLike: "Sighing, glancing at the clock, then cutting in",
      better: "Lean in, reflect one keyword, and steer warmly.",
    },
    {
      mistake: "Skipping the reflected detail",
      soundsLike: '"What do you want me to do?"',
      better:
        '"Sounds like the venue change caused drama. What do you need from us?"',
    },
    {
      mistake: "Steaming past real distress",
      soundsLike: '"Quick headline on why you\'re upset?"',
      better: "Drop the steer and listen (TC012 / TC098) when emotion is high.",
    },
    {
      mistake: "Cutting off mid-sentence",
      soundsLike: '"Yeah, yeah, sorry, but can we just move on?"',
      better: '"Hang on, that\'s useful. So what do you need from me?"',
    },
    {
      mistake: "Faking interest then bolting",
      soundsLike: "Saying fascinating and then walking off.",
      better: '"I want to hear the rest. Can we catch up at lunch?"',
    },
    {
      mistake: "Redirecting with no warmth",
      soundsLike: '"Right. Next topic."',
      better: '"Thanks for the background. What do we need to decide first?"',
    },
  ],
  recoveryPhrases: [
    "Sorry to jump in, I didn't mean to cut you off, I just want to make sure we sort this before three.",
    "Finish that last bit, then let's look at the plan.",
    "Sorry to cut across you there, I just want to make sure we sort the plan before we run out of time.",
    "Didn't mean to rush that story, give me the quick ending!",
    "Sorry, I jumped in too quickly. I do want to hear this.",
    "That was abrupt of me. Go on, what happened next?",
    "Let me back up. I'm interested in the story, just short on time today.",
  ],
  bestRecoveryLine:
    "Sorry to cut across you there, I just want to make sure we sort the plan before we run out of time.",
  chains: [
    {
      label: "Redirect then get bottom line",
      sequence: "Redirecting a rambler warmly (TC143), then BLUF (TC044)",
      example: [
        '"I\'ve got the picture on how it started. Where do we need it to land?"',
        '"Bottom line: we need to shift the booking to Friday."',
      ],
    },
    {
      label: "Redirect then graceful exit",
      sequence:
        "Redirecting a rambler warmly (TC143), then graceful exit (TC108)",
      example: [
        '"Sounds like a massive week. Quick one before I head off, are you around Saturday?"',
        '"Great to see you, I\'ve got to run for the train now!"',
      ],
    },
    {
      label: "Redirect then specific appreciation",
      sequence:
        "Redirecting a rambler warmly (TC143), then specific appreciation (TC018)",
      example: [
        '"Thanks for the full background, that helps."',
        '"What you said about the supplier makes the plan much clearer."',
      ],
    },
    {
      label: "Redirect then bookmark the rest",
      sequence:
        "Redirecting a rambler warmly (TC143), then conversation bookmarking (TC065)",
      example: [
        "\"I've got the picture on the first part. Let's come back to the venue stuff over coffee.\"",
        '"Can we book ten minutes tomorrow to go through it?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC038",
      reason:
        "Conversation threading: choose which branch of a chat to follow across turns.",
    },
    {
      id: "TC065",
      reason:
        "Conversation bookmarking: park a big tangent cleanly with a promise to revisit it later.",
    },
    {
      id: "TC151",
      reason:
        "Landing the plane: close out a focused exchange with one clear next step.",
    },
    {
      id: "TC108",
      reason: "Graceful exit: wrap up warmly when time really is up.",
    },
    {
      id: "TC139",
      reason:
        "Graceful floor reclaim: take the floor back when someone has held it too long.",
    },
    {
      id: "TC150",
      reason:
        "Bringing quiet voices in: after the redirect, invite others in so one person doesn't dominate.",
    },
  ],
};
