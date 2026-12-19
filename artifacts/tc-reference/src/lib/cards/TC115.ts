import type { CardData } from "../card-types";

export const TC115: CardData = {
  id: "TC115",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC115/TC115_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC115/TC115_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC115/TC115_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC115/TC115_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC115/TC115_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Guyer, Fabrigar & Vaughan-Johnston (2019), Speech rate, intonation, and pitch (PSPB)",
      url: "https://doi.org/10.1177/0146167218787805",
    },
    {
      label: "Van Zant & Berger (2020), How the voice persuades (JPSP)",
      url: "https://doi.org/10.1037/pspi0000193",
    },
    {
      label: "Schroeder & Epley (2015), The Sound of Intellect (Psychol Sci)",
      url: "https://doi.org/10.1177/0956797615572906",
    },
  ],
  whyItWorks:
    "Listeners judge speakers with dynamic tempo and pitch variation as significantly more engaging, thoughtful, and persuasive than monotone speakers (Schroeder & Epley, 2015; Van Zant & Berger, 2020). Contrary to the blanket rule to 'always speak slowly', Guyer et al. (2019) showed a moderately brisk pace often conveys energy and confidence. The real leverage is contrast: moving briskly through light background setup, then noticeably slowing and articulating the sentence that carries the twist, punchline, or call. Unlike TC031 (an emergency adrenaline brake under attack), vocal pace contrast is expressive rhythm for everyday stories and updates.",
  whatItIsNot: [
    "It is not speaking at one dreary crawl from start to finish.",
    "It is not an emergency brake when you're flustered under attack (that is TC031 Slow down under pressure).",
    "It is not theatrical keynote drama at a Friday pub table.",
    "It is not racing through everything at double speed so nobody catches the takeaway.",
    "It is not talking down to anyone, since the slow part is for emphasis, not for people who can't follow.",
  ],
  overview: {
    coreFormula: [
      "Breeze cleanly through light setup + brief beat + slow and articulate the crux + return to easy tempo.",
      'Dinner story: "Long story short, we missed the ferry by two minutes." (lively setup, clear landing)',
      'Work update: "Background is simple, we ran two trials. The surprise was cost dropped by a third."',
      'Direct crux: "Skip the preamble, here\'s the crux."',
    ],
    minimumViableMove:
      "Move briskly through light context, then slow and clear on the sentence that matters.",
    impact: "Medium",
    difficulty: "Medium",
    misuse:
      "Dragging out the background in heavy detail and then rushing past the actual point, or using fake stage-actor cadence in normal chat.",
    bestFor: [
      "Telling a funny or surprising story over dinner without losing the table halfway.",
      "Giving a two-minute work update where the decision shouldn't get buried.",
      "Waking up a flat meeting by signalling clearly what is context vs what matters.",
      "Leaving voice notes that people actually finish listening to.",
      "Explaining trade-offs cleanly in a pitch or presentation.",
      "Briefing a team before a busy shift or event.",
    ],
  },
  notFor: [
    "Acute conflict or adrenaline spikes where you need to brake your first sentence immediately (use TC031).",
    "Delivering urgent safety instructions where every word must be crisp and unhurried.",
    "Someone is distressed and needs quiet presence rather than lively storytelling.",
    "You haven't worked out what the one main takeaway actually is.",
    "A quick yes or no that needs no setup.",
    "Very short exchanges at a counter where speed is part of the courtesy.",
  ],
  phraseBank: [
    {
      id: "quick",
      label: "Quick",
      tag: "Lively context markers",
      tone: "Quick",
      phrases: [
        "Long story short, we missed the ferry by two minutes.",
        "Quick context first, then the bit that matters.",
        "Anyway, here's the funny part.",
        "The short of it is the train stopped twice.",
        "Wait till you hear the ending.",
        "Two-second backdrop, then the real news.",
        "Here's the quick version.",
        "Right, so here's what happened.",
      ],
    },
    {
      id: "warm",
      label: "Warm",
      tag: "Stories, twists, and dinner chat",
      tone: "Warm",
      phrases: [
        "The bit that actually surprised me was what she said next.",
        "So we're standing in the rain, and out walks my old neighbour.",
        "Spent all morning chasing invoices, typical Monday. Then the supplier offered to halve the fee.",
        "Best part of the whole weekend was Sunday arvo.",
        "I thought the trip was cooked, until we found that little bakery.",
        "Honestly, that's the part I didn't see coming.",
        "I'll skip the boring part and get to the good bit.",
        "You'll love what happened next.",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Updates, trials, and takeaways",
      tone: "Professional",
      phrases: [
        "Background is simple, we ran two trials. The surprise was cost dropped by a third.",
        "Two quick updates, and one decision we need today.",
        "The setup took three weeks. The real lesson only took ten minutes.",
        "Most of the report looks normal. One line jumps out.",
        "We tried both routes, and option B saved half a day.",
        "Let me give you the quick context, then the exact call.",
        "I'll keep the background brief, then spend our time on the decision.",
        "Three points, and the second one is the big one.",
      ],
    },
    {
      id: "direct",
      label: "Direct",
      tag: "Cutting straight to the crux",
      tone: "Direct",
      phrases: [
        "Skip the preamble, here's the crux.",
        "Lots of noise in the report, one number actually matters.",
        "Forget the rest for a second, this is the key bit.",
        "Here's the part we can't afford to miss.",
        "Plain takeaway: we need another week.",
        "Bottom line first, details after.",
        "One thing matters here, and it's the date.",
      ],
    },
    {
      id: "repair",
      label: "Repair",
      tag: "Catching yourself rambling at one speed",
      tone: "Repair",
      phrases: [
        "I'm rattling through the details there. The main bit is this.",
        "Let me rewind and slow down on the actual point.",
        "Got bogged down in the backstory there. Here's the punchline.",
        "That all sounded the same level, let me flag the one bit that counts.",
        "Sorry, sped right past the important number. It was fourteen percent.",
        "I've been going too fast, let me slow down for the important part.",
        "Sorry, I buried the main point. It's this.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes",
      tag: "Landing key decisions in a room",
      tone: "High-stakes",
      phrases: [
        "Everything else is detail. This is the decision in front of us.",
        "The numbers look close, yet the risk sits entirely on Friday.",
        "We have two roads here, and only one keeps us under budget.",
        "Let me say this next sentence plainly because it changes the plan.",
        "Before we vote, look closely at the second line.",
        "Let me pause on this one, because it affects everyone.",
        "If you remember one thing from today, make it this.",
      ],
    },
    {
      id: "voice-note",
      label: "Voice note / briefing",
      tag: "Holding ears on audio",
      tone: "Quick",
      phrases: [
        "Quick voice note, skip to the end if you're busy: Thursday works.",
        "Won't bore you with the whole email chain, here's what changed.",
        "Ten seconds of context, then the ask.",
        "Rough morning sorting deliveries, good news is the order's on the truck.",
        "Give me thirty seconds, the key bit's at the end.",
        "Hey, quick one, the time's at the end.",
        "I'll be brief, the bit you need is coming up.",
      ],
    },
    {
      id: "family-stories",
      label: "Family and friends",
      tag: "Telling a story at the table",
      tone: "Warm",
      phrases: [
        "Mum, you'll never guess who I ran into at the shops.",
        "So the kids are in the back seat, and suddenly it goes quiet.",
        "We nearly gave up, and then the door opened.",
        "Anyway, the best bit was the dog.",
        "And here's the funny part, it was the wrong house.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "You notice listeners glazing over during background detail",
      action:
        "Speed smoothly past the rest of the setup, pause half a beat, and drop into the crux slowly.",
      phrase: "Anyway, here's the funny part.",
    },
    {
      condition:
        "You realise you rattled straight through your main point at top speed",
      action: "Stop, smile lightly, and repeat just the takeaway slower.",
      phrase: "I'm rattling through the details there. The main bit is this.",
    },
    {
      condition: "The room is already tense or adversarial",
      action:
        "Skip playful tempo swings and use TC031 (steady slow brake) instead.",
      phrase: "The main issue is the Thursday cut-off.",
    },
    {
      condition: "You are sharing two options and people look confused",
      action:
        "Breeze the minor one, then slow down sharply on the real distinction.",
      phrase: "We have two roads here, and only one keeps us under budget.",
    },
    {
      condition:
        "You are about to tell a long story and can't see where it is going",
      action: "Pick the punchline first, then trim the setup to two sentences.",
      phrase: "Long story short, we got there in the end.",
    },
    {
      condition: "Someone interrupts during your setup",
      action:
        "Let them in, then return to your point and slow down for the crux.",
      phrase: "Good question, and that leads to the main point.",
    },
  ],
  ladder: [
    {
      weak: "Reads the whole weekend or project update in one flat monotone speed.",
      better: "Adds a pause before the ending, though still sounds flat.",
      best: '"Background is simple, we ran two trials. The surprise was cost dropped by a third."',
    },
    {
      weak: "Spends four slow minutes on train times, then rushes the punchline in half a second.",
      better: "Trims the train story slightly.",
      best: '"Long story short, we missed the ferry by two minutes."',
    },
    {
      weak: "Rattles through numbers without marking which one matters.",
      better:
        "Says 'This number is important' while keeping the same fast pace.",
      best: '"Lots of noise in the report, one number actually matters."',
    },
    {
      weak: "Slows right down for the weather and the traffic, then speeds past the invitation.",
      better: '"Sorry, let me go back to the invitation."',
      best: "\"We're having a barbecue on Saturday at two, and I'd love you to come.\"",
    },
  ],
  scenarios: [
    {
      situation: "Telling a Monday morning story to colleagues",
      move: "Breeze lightly through the routine morning, pause half a beat, then slow down warmly on the twist.",
      phrase:
        "Spent all morning chasing invoices, typical Monday. Then the supplier offered to halve the fee.",
    },
    {
      situation: "Giving a 90-second project update",
      move: "Keep the setup crisp and moderately brisk, then articulate the decision clearly and slowly.",
      phrase: "Two quick updates, and one decision we need today.",
    },
    {
      situation: "Pitching an idea in a busy meeting",
      move: "Move cleanly through what everyone already knows, then drop speed for the one new insight.",
      phrase: "Most of the report looks normal. One line jumps out.",
    },
    {
      situation: "Leaving a voice note for a friend",
      move: "Keep the first sentence lively, slow down on the actual invitation or time.",
      phrase: "Ten seconds of context, then the ask.",
    },
    {
      situation: "Correcting yourself after rushing past a key figure",
      move: "Acknowledge lightly, then restate just the number slowly.",
      phrase:
        "Sorry, sped right past the important number. It was fourteen percent.",
    },
    {
      situation: "Explaining a change to the team in a short stand-up",
      move: "Name the old plan quickly, then slow down on what is different.",
      phrase: "Most of this stays the same, and one thing is different.",
    },
  ],
  calibration: {
    working: [
      "People look up and lean in right when you slow down for the key line.",
      "Listeners repeat back or laugh at the exact line you slowed down for.",
      "Stories feel tighter because you naturally skate over boring setup.",
      "People ask follow-up questions about the exact point you slowed down on.",
      "You feel less rushed, because you only have to slow down once or twice in a story.",
      "Your voice notes get replies like got it instead of what was the question?",
    ],
    adjust: [
      "It sounds like a dramatic TED talk: keep the slower bit subtle, just 15 to 20 percent slower.",
      "You forgot where the key line was and slowed down randomly: decide the crux before you start.",
      "People seem rattled or hurried: cut the brisk setup shorter and get straight to the main point.",
      "The slow part sounds like a lecture: shorten it to the key phrase only, a handful of words.",
      "People can't tell when you've finished the setup: add a half-beat pause before the slow line.",
      "You speed up again halfway through the crux: breathe before the sentence and finish the last word cleanly.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot the flat update",
      task: "Listen to one voice note you send or one update you give today and notice if setup and takeaway sound the exact same speed.",
    },
    {
      day: "Day 2",
      title: "Separate setup from crux",
      task: "Before telling one story today, name in your head the 5-word setup and the 1-line punchline.",
    },
    {
      day: "Day 3",
      title: "Speed up the boring bit",
      task: "Deliver background context lightly and briskly in one conversation, saving your slowness for the turning point.",
    },
    {
      day: "Day 4",
      title: "Work spotlight",
      task: 'Try "Two quick updates, and one decision we need today" in a stand-up or call, slowing on the decision.',
    },
    {
      day: "Day 5",
      title: "Audio playback check",
      task: "Record a 30-second story on your phone and listen back: check you can hear a clear shift between setup and takeaway.",
    },
    {
      day: "Day 6",
      title: "Recover a ramble",
      task: 'If you catch yourself burying a detail at one speed, use "Let me rewind and slow down on the actual point."',
    },
    {
      day: "Day 7",
      title: "Contrast vs brake check",
      task: "Notice the difference between playful pace contrast in normal chats and TC031's steady brake under pressure.",
    },
  ],
  checklist: [
    "Did I skate lightly through routine background instead of dragging it out?",
    "Did I pause briefly and slow down noticeably on the sentence that mattered?",
    "Did the shift sound natural and conversational rather than theatrical?",
    "Did I return to a comfortable pace once the key line landed?",
    "Did I choose the key line before I started speaking?",
    "Did I keep the slow section short enough that it didn't turn into a lecture?",
  ],
  example: {
    without: [
      'You (steady flat speed throughout): "So I was chasing invoices all morning and emailed three people and then checked the portal and finally the supplier called back and said they\'d halve the fee and then I sorted the docket."',
      'Friend: "Oh, nice." (barely registered the good news)',
      "Why it's weak: when every detail gets the exact same pace, the big twist vanishes into the laundry list.",
    ],
    with: [
      'You (light, brisk setup): "Spent all morning chasing invoices, typical Monday." (half-beat pause, slower and warmer) "Then out of nowhere, the supplier offered to halve the fee."',
      'Friend: "Wait, what? Why did they do that?!"',
      "Why this works: contrast tells the listener's ear which sentence is the jewel and which sentences are just scaffolding.",
    ],
    note: "People don't get bored by long stories; they get bored when every sentence sounds equally important.",
  },
  influencePayoff: {
    feeling:
      '"I followed every beat of that, and the main point jumped right out."',
    principle:
      "Acoustic contrast marks hierarchy in speech: speed signals 'this is just context', while a sudden slow, clear phrase signals 'catch this'.",
    gains: [
      "Makes everyday stories far livelier without inventing dramatic events.",
      "Keeps work updates short while making decisions impossible to miss.",
      "Holds attention in group settings and voice notes.",
    ],
    whyMostFail: [
      "They try to fix monotone delivery by speaking slowly the entire time, making it worse.",
      "They slow down on the boring setup and sprint past the punchline.",
      "They crank up volume or pitch artificially instead of simply varying tempo.",
    ],
  },
  fieldTip: {
    headline: "Breeze the setup, land the crux.",
    body: "Give background details a light, brisk tempo, take a tiny breath, and slow down by twenty percent on the single sentence you actually want remembered.",
    example:
      '"Quick context first, then the bit that matters." (brisk) followed by "Cost dropped by a third." (slow, clear)',
    dont: "Don't give every background detail the same weighty slow pace.",
    do: "Contrast light speed on scaffolding with unhurried clarity on the takeaway.",
  },
  method: [
    {
      step: "1",
      title: "Pick the one sentence that matters",
      body: "Decide whether it is a funny twist, a surprising number, or the call you need made.",
    },
    {
      step: "2",
      title: "Move briskly through the context",
      body: "Keep routine setup light and conversational so listeners know you aren't stalling.",
      examples: [
        {
          label: "Light setup",
          text: '"Background is simple, we ran two trials."',
        },
      ],
    },
    {
      step: "3",
      title: "Drop a tiny beat, then slow the crux",
      body: "Pause for half a second and articulate the main sentence clearly and slightly slower.",
      examples: [
        {
          label: "Clear crux",
          text: '"The surprise was cost dropped by a third."',
        },
      ],
    },
    {
      step: "4",
      title: "Return to normal speed",
      body: "Resume an easy everyday pace straight after so it stays conversational.",
    },
    {
      step: "5",
      title: "Check it with your ear",
      body: "Record a short clip and listen back. If the key line stands out even when you aren't paying attention, the contrast is working.",
    },
  ],
  liveThreadClues: [
    "You are telling a story at dinner and feel people's attention drifting.",
    "You have a three-minute work update with one key decision buried inside.",
    "You notice your voice sounding flat or samey across a long explanation.",
    "You are about to record a voice note or pitch an idea.",
    "You are about to say a number or date that people need to remember.",
    "Someone asks what the main thing was after you have been talking for a while.",
  ],
  depthDial: [
    {
      depth: "Everyday contrast",
      useWhen: "Dinner story, weekend recap, or casual catch-up",
      phrase: '"Anyway, here\'s the funny part."',
    },
    {
      depth: "Meeting spotlight",
      useWhen: "Work update or standing call",
      phrase: '"Two quick updates, and one decision we need today."',
    },
    {
      depth: "Present / pitch",
      useWhen: "Group talk, proposal, or structured walkthrough",
      phrase: '"Lots of noise in the report, one number actually matters."',
    },
    {
      depth: "Voice note",
      useWhen: "Audio where the listener can't ask questions",
      phrase: '"Hey, quick one, the time\'s at the end."',
    },
  ],
  commonMistakes: [
    {
      mistake: "One-speed monotone",
      soundsLike:
        "Giving background trivia and the big decision at the same flat tempo.",
      better: "Speed through trivia, slow cleanly on the decision.",
    },
    {
      mistake: "Backwards contrast",
      soundsLike:
        "Slow, heavy backstory followed by a rushed mumbled takeaway.",
      better: "Flip it: light setup, unhurried ending.",
    },
    {
      mistake: "Stage-actor melodrama",
      soundsLike:
        "Whispering or pausing three seconds before ordinary updates.",
      better: "Keep the shift modest and natural.",
    },
    {
      mistake: "Slowing the wrong line",
      soundsLike: "Dragging out the street name and rushing the date.",
      better: "Decide the crux first, then slow down only on that.",
    },
    {
      mistake: "Speeding up with nerves",
      soundsLike:
        "Tripping over words because the pace climbs through the whole talk.",
      better: "Take one breath before the crux and settle your pace.",
    },
    {
      mistake: "Dropping volume on the key line",
      soundsLike: "The important sentence fades into a mumble.",
      better: "Keep your volume steady and slow the pace instead.",
    },
    {
      mistake: "Over-explaining the slow line",
      soundsLike: "Repeating the key sentence three times in different words.",
      better: "Say it once, pause, and let it land.",
    },
  ],
  recoveryPhrases: [
    "I'm rattling through the details there. The main bit is this.",
    "Let me rewind and slow down on the actual point.",
    "Got bogged down in the backstory there. Here's the punchline.",
    "That all sounded the same level, let me flag the one bit that counts.",
    "Sorry, sped right past the important number. It was fourteen percent.",
    "Let me say that bit again, because it's the important one.",
    "I zipped past the date, so here it is again: the twelfth.",
  ],
  bestRecoveryLine:
    "I'm rattling through the details there. The main bit is this.",
  chains: [
    {
      label: "Story that lands",
      sequence:
        "Drop-in story hook, vocal pace and contrast, then landing the plane",
      example: [
        '"So we\'re standing in the rain, and out walks my old neighbour."',
        "\"Honestly, that's the part I didn't see coming.\"",
      ],
    },
    {
      label: "Crisp briefing",
      sequence:
        "Light signposting, vocal pace and contrast, then strategic pause",
      example: [
        '"Two quick updates, and one decision we need today."',
        '"The surprise was cost dropped by a third."',
      ],
    },
    {
      label: "Voice note",
      sequence: "Vocal pace and contrast, then a clean silent beat",
      example: [
        '"Quick one, the time\'s at the end."',
        '"Thursday, ten o\'clock, out the front."',
      ],
    },
    {
      label: "Pitch to a group",
      sequence: "Vocal pace and contrast, then future pacing",
      example: [
        '"The old way took three weeks, and this takes one."',
        '"By Christmas, we could have it running smoothly."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC031",
      reason:
        "TC031 Slow down under pressure is an emergency brake when adrenaline makes you rush under attack. TC115 is expressive fast-then-slow rhythm in calm talk.",
    },
    {
      id: "TC035",
      reason:
        "TC035 Strategic pause adds a 1 to 3 second silent frame around the slow crux line so it lands even harder.",
    },
    {
      id: "TC116",
      reason:
        "TC116 Clean silent beat clears 'um' and 'like' clutter out of the transitions between your fast setup and slow crux.",
    },
    {
      id: "TC130",
      reason:
        "TC130 Spoken rhythm and contrast shapes the wording of your key sentence to match the vocal contrast of TC115.",
    },
    {
      id: "TC110",
      reason:
        "TC110 Downward inflection settles the last two words of your slow crux so it sounds decided.",
    },
    {
      id: "TC126",
      reason:
        "TC126 Micro-story framing gives your fast setup and slow crux a story shape to sit in.",
    },
  ],
};
