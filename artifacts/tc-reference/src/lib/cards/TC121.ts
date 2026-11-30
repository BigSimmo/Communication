import type { CardData } from "../card-types";

export const TC121: CardData = {
  id: "TC121",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC121/TC121_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC121/TC121_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC121/TC121_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC121/TC121_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC121/TC121_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Savitsky & Gilovich (2003), The illusion of transparency and speech anxiety (JESP)",
      url: "https://doi.org/10.1016/S0022-1031(03)00056-8",
    },
    {
      label: "Bruk, Scholl & Bless (2018), Beautiful mess effect (JPSP)",
      url: "https://doi.org/10.1037/pspa0000120",
    },
    {
      label:
        "Brooks (2014), Reappraising pre-performance anxiety as excitement (JEP: General)",
      url: "https://doi.org/10.1037/a0035325",
    },
    {
      label:
        "Aronson, Willerman & Floyd (1966), The pratfall effect (Psychon Sci)",
      url: "https://doi.org/10.3758/BF03342263",
    },
  ],
  whyItWorks:
    "Speakers routinely overestimate how obvious their nerves are—the illusion of transparency (Savitsky & Gilovich, 2003)—and judge imperfection far more harshly than listeners do—the beautiful mess effect (Bruk et al., 2018). Reappraising pre-speech butterflies as readiness also improves delivery (Brooks, 2014). When a wobble genuinely shows, owning it briefly can even warm up the room—yet Aronson et al.'s (1966) pratfall effect comes with an important boundary: a small slip humanises speakers who are clearly prepared, while hurting someone who looks unprepared. Name a visible wobble in one light, matter-of-fact beat and carry straight on to your point.",
  whatItIsNot: [
    "It is not self-deprecating apology spirals ('Oh god I'm terrible at this, sorry everyone!').",
    "It is not announcing tiny internal butterflies that nobody in the room even noticed.",
    "It is not fishing for reassurance or sympathy before you start.",
    "It is not an excuse for skipping basic preparation.",
  ],
  overview: {
    coreFormula: [
      "Notice the visible wobble (dry mouth, shaky voice, blank) + drop one light, plain line + sip or breathe + move straight into substance.",
      "Tiny internal flutter: say nothing, breathe once, keep going.",
      'Visible stumble: "Brain just skipped a beat there, anyway, the main point is we need another week."',
      'Toast or interview: "Bit of adrenaline kicking in, bear with me for two seconds. Here\'s what I wanted to share."',
    ],
    minimumViableMove:
      "Name a momentary wobble with light ease instead of fighting it, then move straight on.",
    impact: "High",
    difficulty: "Easy-Medium",
    misuse:
      "Turning a quick human acknowledgement into a three-sentence apology or an excuse for not knowing your material.",
    bestFor: [
      "Voice wobbling in the first ten seconds of a wedding toast or presentation.",
      "Blanking momentarily on a name or slide when put on the spot.",
      "Dropping your notes or losing your place in an interview.",
      "Catching yourself talking faster from adrenaline and wanting one light reset.",
      "Warming up an audience who can see you're slightly keyed up because you care.",
    ],
  },
  notFor: [
    "Tiny internal nerves nobody can actually see or hear (keep it silent and carry on).",
    "Moments where you caused genuine harm or missed a real commitment (use TC101 Effective apology).",
    "Skipping preparation and trying to joke your way through blank facts (use TC145 Confident 'I don't know').",
    "Crisis or emergency instructions where calm direction is the sole focus.",
  ],
  phraseBank: [
    {
      id: "quick",
      label: "Quick",
      tag: "One-beat resets",
      tone: "Quick",
      phrases: [
        "Bear with me a sec, dry mouth.",
        "Words got ahead of me there, take two.",
        "Blanked for a moment, back with you.",
        "Give me half a tick, just catching my breath.",
        "Brain skipped a beat, here we go.",
        "Tiny sip of water, then straight into it.",
      ],
    },
    {
      id: "warm",
      label: "Warm",
      tag: "Toasts, speeches, and friendly rooms",
      tone: "Warm",
      phrases: [
        "Always get a quick rush at the start of these, nice to see friendly faces.",
        "First toast nerves kicking in, give me half a second.",
        "Bit rusty on this one, let me grab my notes.",
        "Good to see everyone, let me shake off the first-minute rush.",
        "Bit of dry mouth on the opener there. Huge thanks to everyone who pulled tonight together.",
        "Heart's racing a touch because I care about this crew, so bear with me.",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Meetings, slides, and interviews",
      tone: "Professional",
      phrases: [
        "Give me a second to find the exact figure rather than guess.",
        "Got ahead of my slides there, let me jump back one.",
        "Quick sip of water, then we're off.",
        "Bit of adrenaline on the opener, here are the three numbers that matter.",
        "Let me grab the exact wording from my notes so I get it right.",
        "Good question, let me take two seconds to pull the pieces together.",
      ],
    },
    {
      id: "direct",
      label: "Direct",
      tag: "Clean resets straight back to substance",
      tone: "Direct",
      phrases: [
        "Lost my spot for a second, here's the key point.",
        "Let me start that sentence again cleanly.",
        "Brain just skipped a beat there, anyway, the main point is we need another week.",
        "Let's rewind five seconds and say that plainly.",
        "Hold on, I mixed up the two dates. Thursday is the deadline.",
      ],
    },
    {
      id: "repair",
      label: "Repair",
      tag: "Untangling a flustered knot",
      tone: "Repair",
      phrases: [
        "Got a bit flustered there. What I actually wanted to say is this.",
        "Talked myself into a knot on that one. Simple version is we need an extra week.",
        "Came out faster than my brain could keep up. Let me slow down.",
        "Dropped my cards there, give me two seconds to stack them back up.",
        "Rushed the start of that answer, here's the short version.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes",
      tag: "Panels, pitches, and tough spotlights",
      tone: "High-stakes",
      phrases: [
        "Bit of adrenaline kicking in, bear with me for two seconds. Here's what I wanted to share.",
        "Let me take one breath and answer that cleanly.",
        "I want to give you the accurate figure, not a rushed guess.",
        "Give me one moment to check my notes, then I'll walk through the options.",
        "Let me pause for a beat so I don't rush past the main point.",
      ],
    },
    {
      id: "social-everyday",
      label: "Social / casual",
      tag: "Everyday stumbles and warm laughs",
      tone: "Warm",
      phrases: [
        "Whoa, tripped over my own tongue there.",
        "Too much coffee before this chat, let me try that word again.",
        "Name went right out of my head for a second, good to see you.",
        "First big chat all week, bear with me while the gears warm up.",
        "Funny how my brain blanks the second everyone looks up.",
      ],
    },
  ],
  decisionTree: [
    {
      condition:
        "Your heart is racing internally, though your voice sounds totally normal",
      action:
        "Keep it to yourself (illusion of transparency), breathe once, and keep speaking.",
      phrase: "Here are the three numbers that matter.",
    },
    {
      condition:
        "Your voice clearly catches, shakes, or goes dry in the opening seconds",
      action:
        "Smile lightly, name it in five words, take a tiny breath or sip, and move on.",
      phrase: "Bear with me a sec, dry mouth.",
    },
    {
      condition:
        "You notice you're about to say 'I'm so bad at this, sorry everyone!'",
      action:
        "Stop the self-putdown immediately; state only the neutral moment and return to your point.",
      phrase: "Words got ahead of me there, take two.",
    },
    {
      condition: "You blank on a fact or slide while otherwise well prepared",
      action: "Stay calm, check your note openly, and land the real point.",
      phrase: "Give me a second to find the exact figure rather than guess.",
    },
  ],
  ladder: [
    {
      weak: "\"Oh sorry everyone, I'm so nervous, I'm really terrible at public speaking, sorry!\" (looks down, spirals)",
      better: '"Sorry, bit nervous today, anyway..."',
      best: '"Bit of dry mouth on the opener there. Huge thanks to everyone who pulled tonight together."',
    },
    {
      weak: "Fights through a cracking dry throat pretending nothing happened until voice gives out.",
      better: "Coughs sharply without pausing.",
      best: '"Quick sip of water, then we\'re off."',
    },
    {
      weak: "Talks faster and faster after stumbling on one word.",
      better: "Rushes past the mistake awkwardly.",
      best: '"Words got ahead of me there, take two."',
    },
  ],
  scenarios: [
    {
      situation: "Voice wobbles on line one of a friend's wedding toast",
      move: "Smile easily, take a tiny sip of water, drop one warm short line, and roll straight into your toast.",
      phrase:
        "Bit of dry mouth on the opener there. Huge thanks to everyone who pulled tonight together.",
    },
    {
      situation: "Blanking briefly in a job interview",
      move: "Do not apologise profusely; take one breath, glance at your prep sheet if you have one, and give the structured answer.",
      phrase: "Give me a second to find the exact figure rather than guess.",
    },
    {
      situation: "Getting tongue-tied at the start of a team update",
      move: "Pause half a beat, smile lightly, and restart cleanly without dwelling on it.",
      phrase: "Words got ahead of me there, take two.",
    },
    {
      situation: "Forgetting your slide order mid-presentation",
      move: "Name the slip matter-of-factly and jump straight to the right slide.",
      phrase: "Got ahead of my slides there, let me jump back one.",
    },
    {
      situation: "Talking yourself into a knot under pressure",
      move: "Stop mid-ramble, exhale, and deliver the single clean sentence.",
      phrase:
        "Talked myself into a knot on that one. Simple version is we need an extra week.",
    },
  ],
  calibration: {
    working: [
      "The room relaxes, chuckles warmly, and leans right back in.",
      "Your own shoulders drop as soon as you stop trying to hide a normal human wobble.",
      "Listeners remember your real point rather than the half-second stumble.",
    ],
    adjust: [
      "You notice you're repeating self-deprecating disclaimers: cut it to one line max and return straight to substance.",
      "You named nerves when nobody even noticed a wobble: save the line only for visible catches or blanks.",
      "Your material feels shaky too: use TC145 ('I don't know yet') rather than joking past a real knowledge gap.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot the transparency trap",
      task: "Notice one time today when you felt nervous inside—ask yourself honestly whether anyone else could actually tell.",
    },
    {
      day: "Day 2",
      title: "Reframe as readiness",
      task: "Before a nerve-wracking call or chat today, tell yourself quietly 'Adrenaline means I care, I'm ready' instead of fighting it.",
    },
    {
      day: "Day 3",
      title: "Pick your 5-word line",
      task: "Choose one natural line from the phrase bank (like 'Words got ahead of me there, take two') so you never improvise an apology spiral.",
    },
    {
      day: "Day 4",
      title: "Water sip pause",
      task: "Keep a glass of water nearby in a meeting today; practise pausing cleanly for a sip if your throat ever tightens.",
    },
    {
      day: "Day 5",
      title: "Prepare first, own lightly",
      task: "Make sure you know your opening 15 words cold before a meeting, so if a stumble happens it clearly shows prep underneath.",
    },
    {
      day: "Day 6",
      title: "Live reset rep",
      task: "The next time you trip over a word or blank briefly, smile lightly, use your five-word reset, and carry straight on.",
    },
    {
      day: "Day 7",
      title: "One-beat limit check",
      task: "Check that any ownership stayed to one brief line—zero apology loops, zero reassurance fishing.",
    },
  ],
  checklist: [
    "Did I stay quiet about tiny internal nerves that nobody could actually notice?",
    "When a wobble was visible, did I keep ownership to one light, matter-of-fact line?",
    "Did I avoid fishing for sympathy ('I'm terrible at this')?",
    "Did I move straight back into prepared substance right after?",
  ],
  example: {
    without: [
      "(Voice shakes slightly on line one of a speech, so you panic and look down at your notes.)",
      "You: \"Oh sorry everyone, I'm so nervous, I'm really bad at public speaking, sorry...\"",
      "(The room goes tense and feels awkward for you rather than enjoying the night.)",
      "Why it's weak: fighting and apologising for a tiny shake turns a forgettable second into the main event.",
    ],
    with: [
      "(Voice catches slightly, so you smile lightly and take a tiny sip of water.)",
      'You: "Bit of dry mouth on the opener there. Anyway, big thanks to everyone who helped pull tonight together."',
      "(Guests smile warmly and settle straight in to listen.)",
      "Why this works: one light beat shows you aren't rattled and lets your preparation carry the room.",
    ],
    note: "People forgive a momentary wobble in half a second—they only feel awkward when you fight it or apologise for it.",
  },
  influencePayoff: {
    feeling:
      '"They handled that moment with real ease, totally human and steady."',
    principle:
      "When you are prepared, owning a brief visible wobble in one relaxed beat disarms tension and builds warmth instead of leaking panic.",
    gains: [
      "Breaks the cycle where worrying about sounding nervous makes you sound more nervous.",
      "Turns dry mouth, dropped notes, or stumbled words into moments of warmth.",
      "Gets you straight back to your real message in under three seconds.",
    ],
    whyMostFail: [
      "They believe everyone can hear their heartbeat (illusion of transparency).",
      "They over-apologise and tell the room they are 'terrible at this'.",
      "They try to rely on charm without knowing their key points first.",
    ],
  },
  fieldTip: {
    headline: "One light beat, then straight back to the point.",
    body: "Most nerves aren't even visible to the room. When a wobble does show—dry mouth, shaky start, or a quick blank—name it in one relaxed line without apologising for yourself, and carry straight on.",
    example:
      '"Bit of dry mouth on the opener there. Anyway, big thanks to everyone who helped pull tonight together."',
    dont: "Don't tell the room you're terrible at speaking or spiral into apologies.",
    do: "Acknowledge it in five light words and move straight into substance.",
  },
  method: [
    {
      step: "1",
      title: "Prepare your main points first",
      body: "Knowing your opening and crux lets a brief stumble read as human warmth rather than unpreparedness.",
    },
    {
      step: "2",
      title: "Skip naming invisible nerves",
      body: "If it is only fluttering in your chest and your voice is fine, just take a breath and keep going.",
    },
    {
      step: "3",
      title: "Own visible wobbles in one light line",
      body: "If your voice catches, notes scatter, or a word vanishes, drop one calm line with a relaxed smile.",
      examples: [
        { label: "Light", text: '"Words got ahead of me there, take two."' },
      ],
    },
    {
      step: "4",
      title: "Move straight back to substance",
      body: "Take one breath or sip of water and deliver your next clear sentence without lingering.",
    },
  ],
  liveThreadClues: [
    "Your voice wobbles in the first ten seconds of a speech, toast, or pitch.",
    "You drop your notes or mix up a slide mid-talk.",
    "Your face flushes when suddenly put on the spot.",
    "You feel the urge to say 'Sorry, I'm so bad at this' before you even start.",
  ],
  depthDial: [
    {
      depth: "Silent pass",
      useWhen: "Tiny internal flutter nobody else can see or hear",
      phrase: '"Here are the three numbers that matter."',
    },
    {
      depth: "One-line light nod",
      useWhen: "Noticeable stumble, dry mouth, or brief blank",
      phrase:
        '"Brain just skipped a beat there, anyway, the main point is we need another week."',
    },
    {
      depth: "Honest steadier",
      useWhen: "Big wedding toast, interview, or tough room",
      phrase:
        '"Bit of adrenaline kicking in, bear with me for two seconds. Here\'s what I wanted to share."',
    },
  ],
  commonMistakes: [
    {
      mistake: "Self-putdown spiral",
      soundsLike:
        '"Oh god I\'m awful at talks, please ignore my shaking hands."',
      better: '"Bit of dry mouth on the opener there, bear with me a sec."',
    },
    {
      mistake: "Announcing hidden nerves",
      soundsLike:
        "Telling a calm room you are terrified when you sounded fine.",
      better: "Keep private butterflies private and just start your point.",
    },
    {
      mistake: "Using nerves to excuse zero prep",
      soundsLike: '"Haha so nervous, haven\'t actually read the brief."',
      better: "Prepare the crux, and own gaps cleanly with TC145 if needed.",
    },
  ],
  recoveryPhrases: [
    "Bear with me a sec, dry mouth.",
    "Words got ahead of me there, take two.",
    "Blanked for a moment, back with you.",
    "Got a bit flustered there. What I actually wanted to say is this.",
    "Talked myself into a knot on that one. Simple version is we need an extra week.",
  ],
  bestRecoveryLine: "Words got ahead of me there, take two.",
  chains: [
    {
      label: "Toast or speech recovery",
      sequence:
        "Grounded posture reset, owning nerves lightly, then strategic pause",
      example: [
        '"Bit of dry mouth on the opener there."',
        '"Huge thanks to everyone who helped pull tonight together."',
      ],
    },
    {
      label: "Interview reset",
      sequence: "Owning nerves lightly, slow down under pressure, then PREP",
      example: [
        '"Let me take one breath and answer that cleanly."',
        '"My main pick would be the second option because of turnaround time."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC035",
      reason:
        "TC035 Strategic pause buys you two clean seconds right after a light line so your next sentence lands steadily.",
    },
    {
      id: "TC141",
      reason:
        "TC141 Shaking off a social slip handles awkward spills, wrong names, or verbal blunders; TC121 handles visible adrenaline and stage nerves.",
    },
    {
      id: "TC123",
      reason:
        "TC123 Grounded posture reset drops your shoulders and plants your feet on an exhale while your light line lands.",
    },
    {
      id: "TC155",
      reason:
        "TC155 Calibrated vulnerability shares steady honesty in 1-on-1 connection without asking others to rescue you.",
    },
  ],
};
