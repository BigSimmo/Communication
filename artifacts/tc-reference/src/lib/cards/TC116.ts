import type { CardData } from "../card-types";

export const TC116: CardData = {
  id: "TC116",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC116/TC116_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC116/TC116_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC116/TC116_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC116/TC116_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC116/TC116_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Clark & Fox Tree (2002), Using uh and um in spontaneous speaking (Cognition)",
      url: "https://doi.org/10.1016/S0010-0277(02)00017-3",
    },
    {
      label:
        "Corley & Stewart (2008), Hesitation disfluencies: The meaning of um (Lang Linguist Compass)",
      url: "https://doi.org/10.1111/j.1749-818X.2008.00068.x",
    },
    {
      label:
        "Koudenburg, Postmes & Gordijn (2011), Brief silences in conversation (JESP)",
      url: "https://doi.org/10.1016/j.jesp.2010.12.006",
    },
  ],
  whyItWorks:
    "The pop-psych claim that 'every um destroys your credibility' is false. Linguistic research shows occasional filled pauses are normal signals of real-time speech planning and can even help listeners anticipate a trickier upcoming phrase (Clark & Fox Tree, 2002; Corley & Stewart, 2008). The real drag comes from habitual filler loops ('so, um, yeah, like, basically') used when speakers fear half a second of quiet—clutter that buries your main sentence. Closing your mouth for a sub-second clean beat (while holding easy eye contact or posture so the room stays warm; Koudenburg et al., 2011) keeps the conversational floor without vocal static. Unlike TC035 (1 to 3 second punctuation around whole points) or TC029 (3 to 8 second listening floor), TC116 is a sub-second mid-clause swap.",
  whatItIsNot: [
    "It is not policing yourself into robotic zero-filler perfection or apologising whenever one 'um' slips out.",
    "It is not a 3-second dramatic pause before a simple word (that is TC035 Strategic pause).",
    "It is not handing the listening floor over for 3 to 8 seconds (that is TC029 Strategic silence).",
    "It is not holding your breath awkwardly while hunting for a word.",
    "It is not a rule against pausing to think, since a quiet beat is part of natural speech.",
  ],
  overview: {
    coreFormula: [
      "Feel the word-search coming + close your lips gently for half a second instead of vocalising 'uhh' + say the next crisp word.",
      'Opener trim: "Tuesday works for me." (skipping "So, um, yeah")',
      'Mid-thought swap: "Three things stood out from the review." (half-second breath between clauses)',
      'Honest word search: "Hold on, the name\'s on the tip of my tongue."',
    ],
    minimumViableMove:
      "When you catch an 'um' or 'like' rising mid-sentence, close your mouth for half a second.",
    impact: "Medium",
    difficulty: "Medium",
    misuse:
      "Obsessing over every stray filler mid-conversation so you lose your train of thought and sound stiff instead of natural.",
    bestFor: [
      "Cutting 'So, um, yeah' throat-clearing at the start of an answer.",
      "Replacing 'and uhh' bridges between sentences in meetings or interviews.",
      "Leaving voice notes that sound crisp instead of cluttered with 'like, basically'.",
      "Buying half a second smoothly when hunting for a name or figure.",
      "Giving a toast or talk where steady phrasing keeps the room engaged.",
      "Answering a quick question on a call without opening with well, um.",
    ],
  },
  notFor: [
    "Casual chats with close mates where obsessing over normal 'ums' makes you tense.",
    "Long voice-search pauses over two seconds where staying silent looks frozen (say 'Give me a sec' instead).",
    "People already feeling anxious about speaking: work on one opener trim first, not every syllable.",
    "Noisy rooms or interruptions where a tiny 'hold on' keeps someone from cutting across you.",
    "Brainstorming with friends where fast, overlapping chatter is half the fun.",
    "Reading aloud from a script, where your eyes carry the pacing instead of your lips.",
  ],
  phraseBank: [
    {
      id: "quick",
      label: "Quick",
      tag: "Clean starts with zero throat-clearing",
      tone: "Quick",
      phrases: [
        "Short answer: yes.",
        "Tuesday works for me.",
        "Here's the catch.",
        "Count me in for Saturday.",
        "My pick is the second one.",
        "Fair point, let's switch.",
        "Yes, Friday suits me.",
        "I'm in, what time?",
      ],
    },
    {
      id: "warm",
      label: "Warm",
      tag: "Natural human word-searches",
      tone: "Warm",
      phrases: [
        "Good question. I'd go with the second one.",
        "Hold on, the name's on the tip of my tongue.",
        "Let me think of a better word for that.",
        "Give me one second, it'll come back to me.",
        "Great pick-up, here's how I see it.",
        "Bear with me half a tick, just checking the date.",
        "Let me think, it was somewhere near the river.",
        "That's a great question, give me a moment.",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Meetings, panels, and reviews",
      tone: "Professional",
      phrases: [
        "Three things stood out from the review.",
        "The main risk is timing.",
        "My recommendation is to wait.",
        "Two options look realistic from here.",
        "The next step is confirming the Thursday booking.",
        "Here's what changed since Tuesday.",
        "The first item is the budget.",
        "I'll confirm the details by close of business.",
      ],
    },
    {
      id: "direct",
      label: "Direct",
      tag: "Crisp standalone statements",
      tone: "Direct",
      phrases: [
        "No, we shouldn't ship that yet.",
        "The deadline is Friday afternoon.",
        "That estimate is too low.",
        "We need two extra days on testing.",
        "Let's drop the extra step and keep it simple.",
        "We need a decision by Wednesday.",
        "The answer is no for this quarter.",
      ],
    },
    {
      id: "repair",
      label: "Repair",
      tag: "When words tangle or blank mid-flight",
      tone: "Repair",
      phrases: [
        "Words escaped me for a sec there, what I mean is the roster needs changing.",
        "Lost my thread for a moment, back on track now.",
        "That sentence went sideways. Simply put, we need more time.",
        "Brain stalled on the suburb name, it was Fremantle.",
        "Let me start that sentence again cleanly.",
        "Sorry, I rambled there. The short version is yes.",
        "Let me try that again in one sentence.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes",
      tag: "Interviews, toasts, and big answers",
      tone: "High-stakes",
      phrases: [
        "The clearest example from last year was the clinic move.",
        "My first priority would be cutting double-handling.",
        "Two things made the biggest difference there.",
        "I wouldn't rush that decision before Friday.",
        "Here's why I'd take the safer route.",
        "My strongest example is the move we ran last spring.",
        "I'd approach it in two steps.",
      ],
    },
    {
      id: "voice-note",
      label: "Voice notes",
      tag: "Short, clutter-free audio messages",
      tone: "Quick",
      phrases: [
        "Hey, quick update on Thursday: we're locked in for three.",
        "Good news on the booking, they squeezed us in.",
        "Running ten minutes behind, grab a table and I'll shout coffees.",
        "Just saw your text, yes to Friday night.",
        "Quick question before you leave: do we need extra chairs?",
        "Hi, it's me, dinner's at seven.",
        "Just confirming, I'll collect the keys at noon.",
      ],
    },
    {
      id: "casual-everyday",
      label: "Casual chats",
      tag: "Clean and relaxed with friends",
      tone: "Warm",
      phrases: [
        "Honestly, I loved the whole trip.",
        "We should do it again soon.",
        "I'll have the fish, thanks.",
        "That sounds like a great plan.",
        "Can't wait to see you all on Saturday.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "You hear yourself starting every turn with 'So, um, yeah'",
      action:
        "Take one quiet nose breath before opening your mouth and start on the real first word.",
      phrase: "Tuesday works for me.",
    },
    {
      condition: "You hit a word gap mid-sentence and feel 'uhh' rising",
      action:
        "Close your lips gently for half a second, exhale softly, and say the next clear word.",
      phrase: "The main risk is timing.",
    },
    {
      condition:
        "The word search lasts longer than a second and people look expectant",
      action: "Name the tiny search warmly instead of going stone-silent.",
      phrase: "Hold on, the name's on the tip of my tongue.",
    },
    {
      condition:
        "You notice a tangle of 'like, basically, sort of' already came out",
      action: "Stop, drop a half-second beat, and give the one clean sentence.",
      phrase: "Let me start that sentence again cleanly.",
    },
    {
      condition: "You pause for a word and feel yourself reaching for like",
      action:
        "Close your lips lightly, breathe out through your nose, and pick the next plain word.",
      phrase: "We need two options by Friday.",
    },
    {
      condition:
        "Someone asks a question and you feel pushed to answer instantly",
      action:
        "Take a quiet half-second beat, then answer in one clean sentence.",
      phrase: "Good question. I'd go with the second one.",
    },
    {
      condition: "A filler slips out halfway through a long sentence",
      action:
        "Finish the sentence without comment, then trim the opener of the next one.",
      phrase: "Here's what changed since Tuesday.",
    },
  ],
  ladder: [
    {
      weak: '"So, um, yeah, basically I think, like, we should probably, uh, push the meeting back a bit?"',
      better: '"So, yeah, I think we should push the meeting back a bit."',
      best: '"I think we should push the meeting back a day."',
    },
    {
      weak: '"Yeah no, um, the main thing is, like, timing, you know?"',
      better: '"The main thing is, um, timing."',
      best: '"The main risk is timing."',
    },
    {
      weak: '"Uhh, three things, uhh, stood out from, like, the review."',
      better: '"Three things stood out from, uh, the review."',
      best: '"Three things stood out from the review."',
    },
    {
      weak: '"So, like, I was thinking, uh, maybe we could, um, do lunch or something?"',
      better: '"I was thinking we could do lunch."',
      best: '"Let\'s do lunch on Thursday."',
    },
  ],
  scenarios: [
    {
      situation: "Answering a direct question in a job interview",
      move: "Close your lips for half a second while picking your first sentence instead of starting with 'Yeah, so, um'.",
      phrase: "The clearest example from last year was the clinic move.",
    },
    {
      situation: "Leaving a 15-second voice note",
      move: "Take half a second to picture your first sentence before pressing record.",
      phrase: "Hey, quick update on Thursday: we're locked in for three.",
    },
    {
      situation: "Bridging between points in a team update",
      move: "Finish one sentence downwards, take a silent half-second breath, then begin the next.",
      phrase: "Three things stood out from the review.",
    },
    {
      situation: "Forgetting a person's name or suburb mid-story",
      move: "Hold half a second quietly; if it stays stuck beyond one second, name it lightly.",
      phrase: "Hold on, the name's on the tip of my tongue.",
    },
    {
      situation: "Speaking up on a group video call",
      move: "Unmute, hold half a beat quietly rather than 'uhh, yeah, hi', and land your first phrase cleanly.",
      phrase: "Two options look realistic from here.",
    },
    {
      situation: "Ordering at a busy counter",
      move: "Choose your order before you reach the front, then say it without any um.",
      phrase: "Could I get a flat white and a ham and cheese toastie, thanks.",
    },
  ],
  calibration: {
    working: [
      "Your sentences start crisply without 'So, um, yeah' padding.",
      "Listeners stay locked onto your point through short transitions.",
      "You finish voice notes in half the time without sounding rushed.",
      "You finish answers in fewer words without feeling rushed.",
      "People nod along instead of glancing at their phones during your updates.",
      "You catch your own habit quickly, because the quiet beat makes it obvious.",
    ],
    adjust: [
      "You catch yourself freezing silently for 2 to 3 seconds mid-clause: say 'Hold on, word's escaping me' so it stays warm.",
      "You're so focused on catching 'um' that you lose your thread: only trim the opening word and the bridge between sentences.",
      "Someone tries to interrupt during your half-second beat: raise a light relaxed finger or finish on a steady breath.",
      "Your half-second beat feels huge to you: it sounds much smaller to listeners, so keep it.",
      "You swap um for ah or you know: close your lips instead of finding another sound.",
      "Your sentences sound clipped and robotic: keep your normal warm tone and only trim the clutter.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Find your pet filler",
      task: "Record one 45-second voice note or recall your usual verbal crutch ('um', 'like', 'basically', 'yeah no'). Just spot where it lives.",
    },
    {
      day: "Day 2",
      title: "Trim the opener",
      task: "In five conversations today, breathe quietly first and drop 'So, um' before your very first word.",
    },
    {
      day: "Day 3",
      title: "Full stop instead of 'and uhh'",
      task: "In one update or story, trade 'and uhh' links between ideas for a clean full stop and half-second breath.",
    },
    {
      day: "Day 4",
      title: "Clean voice notes",
      task: "Send two short voice notes today after taking one second to know your first five words.",
    },
    {
      day: "Day 5",
      title: "No self-punishment check",
      task: "Notice when one casual 'um' still happens today and let it pass calmly with zero self-criticism.",
    },
    {
      day: "Day 6",
      title: "Use one warm word-search line",
      task: "If you blank on a name or detail for over a second, drop in 'Hold on, the name's on the tip of my tongue' smoothly.",
    },
    {
      day: "Day 7",
      title: "Replay and compare",
      task: "Record another 45-second summary on your phone and compare how clean the openings and transitions sound vs Day 1.",
    },
  ],
  checklist: [
    "Did I drop habitual 'So, um, yeah' throat-clearing at the start of my turn?",
    "Did I swap 'and uhh' bridges for a brief silent breath and full stop?",
    "Did I keep my gaze/posture steady during the half-second beat so I held the floor?",
    "Did I stay relaxed if an occasional natural 'um' still occurred?",
    "Did I choose my first real word before I started speaking?",
    "Did I name a longer word search warmly instead of going blank?",
  ],
  example: {
    without: [
      'You: "So, um, yeah, basically I think, like, we should probably, uh, push the meeting back a bit?"',
      'Colleague: "Wait, are you asking or suggesting?"',
      "Why it's weak: stacked fillers blur a simple call and make a clear view sound uncertain.",
    ],
    with: [
      "(Half-second quiet breath before speaking.)",
      'You: "I think we should push the meeting back a day."',
      'Colleague: "Fair call, Thursday works better for me too."',
      "Why this works: half a second of quiet at the start strips away four fillers and lets the plain sentence do the work.",
    ],
    note: "You don't need perfect zero-filler speech; trimming opener clutter and 'and uhh' bridges delivers almost all the clarity.",
  },
  influencePayoff: {
    feeling: '"They spoke cleanly and didn\'t waste a word."',
    principle:
      "Trading habitual vocal clutter for sub-second quiet beats boosts fluency and clarity without turning natural speech robotic.",
    gains: [
      "Makes short answers, interviews, and voice notes sound noticeably sharper.",
      "Stops listeners having to filter out 'like, basically, yeah no' padding.",
      "Gives your brain half a second to pick the exact right word cleanly.",
    ],
    whyMostFail: [
      "They try to eliminate every single 'um' and freeze up mid-sentence.",
      "They hold silent mid-clause gaps for 3 seconds without looking engaged, losing the floor.",
      "They never listen to a 30-second recording of themselves to hear where their pet filler sits.",
    ],
  },
  fieldTip: {
    headline: "Close your lips for half a second instead of filling the air.",
    body: "An occasional 'um' is completely normal when thinking on your feet. Only target the habitual loops ('so, um, yeah, like') at the start of answers and between sentences by closing your mouth for half a beat.",
    example:
      '"Tuesday works for me." (with half a quiet second before starting, instead of "So, um, yeah, Tuesday works for me.")',
    dont: "Don't freeze for three seconds mid-sentence or beat yourself up over a stray 'um'.",
    do: "Trim the opener and trade 'and uhh' links for a clean breath.",
  },
  method: [
    {
      step: "1",
      title: "Spot your two high-traffic spots",
      body: "Most filler clutter happens in two places: the first word of an answer, and the bridge between two sentences.",
    },
    {
      step: "2",
      title: "Take one quiet breath before starting",
      body: "Let your first syllable be a real word instead of 'So, um, yeah'.",
      examples: [
        {
          label: "Clean start",
          text: '"Short answer: yes."',
        },
      ],
    },
    {
      step: "3",
      title: "Close your lips lightly mid-clause",
      body: "When a word takes half a second to land, close your mouth gently and keep relaxed eye contact so you hold your turn.",
    },
    {
      step: "4",
      title: "Name longer gaps lightly",
      body: "If a name or figure takes longer than a second to retrieve, drop in a brief warm line rather than staring blankly.",
      examples: [
        {
          label: "Warm hold",
          text: '"Hold on, the name\'s on the tip of my tongue."',
        },
      ],
    },
    {
      step: "5",
      title: "Review and repeat",
      body: "Record one short voice note a week. Count the fillers in the first sentence only, and aim for one fewer each time.",
    },
  ],
  liveThreadClues: [
    "You hear yourself starting answers with 'Yeah, no, um, so'.",
    "You bridge every sentence with 'and uhh' in a meeting or interview.",
    "Your voice notes keep stretching out because of 'like, basically'.",
    "You feel rushed to make noise the millisecond a question ends.",
    "You are about to answer a question in front of other people.",
    "You notice like and sort of piling up in your voice notes.",
  ],
  depthDial: [
    {
      depth: "Starter trim",
      useWhen: "Voice notes, meetings, and everyday openings",
      phrase: '"Tuesday works for me."',
    },
    {
      depth: "Mid-thought swap",
      useWhen: "Explaining a sequence or giving an update at work",
      phrase: '"Three things stood out from the review."',
    },
    {
      depth: "High-stakes polish",
      useWhen: "Interviews, panels, or key talks",
      phrase: '"The clearest example from last year was the clinic move."',
    },
    {
      depth: "Casual chat",
      useWhen: "With friends, where only the heaviest clutter needs trimming",
      phrase: '"I\'m in, what time?"',
    },
  ],
  commonMistakes: [
    {
      mistake: "Self-policing every syllable",
      soundsLike: "Stiff, anxious pacing after a single normal 'um' slips out.",
      better: "Aim to cut 70% of clutter, not achieve robotic perfection.",
    },
    {
      mistake: "Three-second mid-clause vacuum",
      soundsLike:
        "Stopping dead in the middle of a phrase so people think you finished.",
      better: "Keep the beat under one second, or say 'Give me a tick.'",
    },
    {
      mistake: "Apologising for fillers",
      soundsLike: '"Sorry, I keep saying um, sorry."',
      better: "Skip the apology and just deliver the next clean sentence.",
    },
    {
      mistake: "Swapping one filler for another",
      soundsLike: '"Ah, so, you know, I reckon we should wait."',
      better:
        "Close your lips for half a second instead of finding a new sound.",
    },
    {
      mistake: "Holding your breath during the beat",
      soundsLike:
        "Tense shoulders and a stiff face while you hunt for the word.",
      better: "Breathe out softly through your nose while you search.",
    },
    {
      mistake: "Looking away in the beat",
      soundsLike:
        "Staring at the floor mid-pause, so listeners think you have lost the thread.",
      better: "Keep soft eye contact so the beat reads as thinking.",
    },
    {
      mistake: "Rushing in to fill every gap",
      soundsLike: "Starting your answer before the question has finished.",
      better: "Wait for the full question, then take the quiet beat.",
    },
  ],
  recoveryPhrases: [
    "Words escaped me for a sec there, what I mean is the roster needs changing.",
    "Lost my thread for a moment, back on track now.",
    "That sentence went sideways. Simply put, we need more time.",
    "Brain stalled on the suburb name, it was Fremantle.",
    "Let me start that sentence again cleanly.",
    "Let me say that without the padding: we need Thursday.",
    "I got tangled there, so the short version is yes.",
  ],
  bestRecoveryLine: "Let me start that sentence again cleanly.",
  chains: [
    {
      label: "Crisp answer",
      sequence: "Clean silent beat, downward inflection, then strategic pause",
      example: [
        '"The main risk is timing."',
        '"I\'d hold off until Thursday."',
      ],
    },
    {
      label: "Recovering cleanly",
      sequence: "Clean silent beat, then no-overexplaining discipline",
      example: [
        '"No, we shouldn\'t ship that yet."',
        '"The deadline is Friday afternoon."',
      ],
    },
    {
      label: "Interview answer",
      sequence: "Clean silent beat, then STAR structure",
      example: [
        '"The clearest example from last year was the move we ran."',
        '"I led the plan, and we finished a week early."',
      ],
    },
    {
      label: "Voice note ask",
      sequence: "Clean silent beat, downward inflection, then specific ask",
      example: [
        "\"Hi, it's me, dinner's at seven.\"",
        '"Can you bring the salad?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC035",
      reason:
        "TC035 Strategic pause places 1 to 3 second punctuation before or after whole key lines; TC116 is a sub-second quiet beat swapping out mid-clause fillers.",
    },
    {
      id: "TC029",
      reason:
        "TC029 Strategic silence hands the listening floor over for 3 to 8 seconds; TC116 holds your own turn cleanly for half a second.",
    },
    {
      id: "TC115",
      reason:
        "TC115 Vocal pace and contrast uses rhythm between setup and crux; TC116 keeps 'um' clutter out of those transitions.",
    },
    {
      id: "TC110",
      reason:
        "TC110 Downward inflection closes sentences decisively so you don't trail off into 'um, yeah, so'.",
    },
    {
      id: "TC047",
      reason:
        "TC047 STAR gives you a clean structure, so you always know your next real word.",
    },
    {
      id: "TC044",
      reason:
        "TC044 BLUF puts the answer first, which removes the warm-up filler at the start.",
    },
  ],
};
