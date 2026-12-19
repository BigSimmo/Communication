import type { CardData } from "../card-types";

export const TC122: CardData = {
  id: "TC122",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC122/TC122_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC122/TC122_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC122/TC122_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC122/TC122_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC122/TC122_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label: "Van Zant & Berger (2020), How the voice persuades (JPSP)",
      url: "https://doi.org/10.1037/pspi0000193",
    },
    {
      label: "Scherer (2003), Vocal communication of emotion (Speech Commun)",
      url: "https://doi.org/10.1016/S0167-6393(02)00084-5",
    },
    {
      label:
        "Jiang & Pell (2017), The sound of confidence and doubt (Speech Commun)",
      url: "https://doi.org/10.1016/j.specom.2017.01.011",
    },
  ],
  whyItWorks:
    "Steady vocal volume and crisp articulation are core signals of confidence and persuasiveness (Van Zant & Berger, 2020; Jiang & Pell, 2017; Scherer, 2003). In noisy pubs, long boardrooms, or busy workplaces, people often get talked over not because others are dismissive, but because quiet or trailing-off speech fails to register as an active bid for the floor. True projection is breath-supported forward clarity, not shouting from your throat—pushing volume without breath support raises pitch and turns shrill, while booming loudly in a small quiet room feels domineering. Aim your voice toward the person furthest from you and finish the last word at full strength.",
  whatItIsNot: [
    "It is not yelling, barking, or aggressively talking over people.",
    "It is not booming at pub volume inside a quiet café or small meeting room.",
    "It is not squeezing your throat louder without taking a proper breath.",
    "It is not forcing lower warmth without audibility (TC118 covers timbre; TC122 covers reach).",
    "It is not speaking at the same loud level to every person in every room.",
  ],
  overview: {
    coreFormula: [
      "Sit or stand tall enough for a full breath + look toward the person furthest away + articulate consonants cleanly + hold volume right through the final syllable.",
      'Across a table: "Can you hear me alright down that end?"',
      'Room check: "I want to make sure everyone caught that last decision."',
      'Repair if too quiet: "Bit quiet over here, let me say that again clearly."',
    ],
    minimumViableMove:
      "Support your breath and aim your voice clearly to the back of the table without shouting.",
    impact: "Medium",
    difficulty: "Easy-Medium",
    misuse:
      "Over-projecting in small quiet rooms so you dominate the air, or straining your throat by trying to shout on empty lungs.",
    bestFor: [
      "Stopping your voice fading out on the last three words of every sentence.",
      "Holding the floor across a noisy Friday pub table or long dinner.",
      "Speaking clearly across a boardroom, classroom, or open-plan office.",
      "Being heard cleanly when wearing a mask or speaking outdoors.",
      "Asking for someone's attention in a busy room without sounding frantic.",
      "Getting your answer heard at a family lunch with the telly on in the background.",
    ],
  },
  notFor: [
    "Quiet one-on-one chats in intimate cafés or libraries where softer volume fits.",
    "Confidential or sensitive conversations where nearby people shouldn't overhear.",
    "When you already have a sore or strained vocal cord (get closer or use a mic instead).",
    "A room where someone is concentrating or resting and quiet voices are the polite choice.",
    "Phone calls on a good line, where a normal conversational voice already carries.",
    "Moments when moving closer to the person would solve the problem more simply.",
  ],
  phraseBank: [
    {
      id: "quick",
      label: "Quick",
      tag: "Clear bids for the room",
      tone: "Quick",
      phrases: [
        "Hey everyone, quick heads-up.",
        "Can you hear me alright down that end?",
        "Just jumping in on that point.",
        "Quick check down the back.",
        "Right, let's get started.",
        "Hold on, one quick detail.",
        "One sec, can everyone hear me back there?",
      ],
    },
    {
      id: "warm",
      label: "Warm",
      tag: "Crowded tables and lively gatherings",
      tone: "Warm",
      phrases: [
        "Loud spot tonight, let's pull chairs in a bit closer.",
        "Pass the chips down if you can hear me!",
        "Good to see everyone, grab a seat.",
        "Cheers everyone, glad you could make it tonight.",
        "Actually, we tried that last month and it saved us half a day.",
        "Let's pull up another chair at this end so we can all hear.",
        "Lean in, mate, it's louder than I expected in here.",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Boardrooms and workshops",
      tone: "Professional",
      phrases: [
        "Quick check before we move on.",
        "I want to make sure everyone caught that last decision.",
        "Two options from our team.",
        "Can the people at the far end see that slide alright?",
        "Let's pause for thirty seconds and make sure everyone's on the same page.",
        "Here is the main call from this morning's review.",
        "I'll repeat that for the back of the room so nobody misses it.",
      ],
    },
    {
      id: "direct",
      label: "Direct",
      tag: "Clear, steady floor-holding",
      tone: "Direct",
      phrases: [
        "Hold on, let me finish that thought.",
        "Worth making sure the back row heard that.",
        "Let's take one voice at a time so everyone catches it.",
        "Hang on a sec, I wasn't quite done with that point.",
        "Stop there for a second, this part affects Tuesday's roster.",
        "Let me say that again so the whole table catches it.",
      ],
    },
    {
      id: "repair",
      label: "Repair",
      tag: "Adjusting volume up or down cleanly",
      tone: "Repair",
      phrases: [
        "Bit quiet over here, let me say that again clearly.",
        "Whoa, came out way louder than I meant in this quiet room.",
        "Mumbled the end of that sentence, Thursday at ten.",
        "Loud room tonight, let me repeat the address.",
        "Sorry, forgot my voice carries in small rooms, let me dial it down.",
        "I dropped off at the end there, the time is half past two.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes",
      tag: "Holding big rooms and toasts",
      tone: "High-stakes",
      phrases: [
        "Thank you all for coming together tonight.",
        "Before we wrap up, there is one important decision to confirm.",
        "Listen up for thirty seconds, we need everyone clear on tomorrow's start.",
        "I'd like to raise a quick toast to Sam and Priya.",
        "This change matters for everyone on shift tomorrow.",
        "I'd like everyone to hear this part, so I'll take it slowly.",
      ],
    },
    {
      id: "mask-outdoor",
      label: "Noisy / outdoor",
      tag: "Masks, wind, and busy sites",
      tone: "Quick",
      phrases: [
        "Let's step out of the wind for two seconds so we can hear.",
        "Say that again, the tram just drowned it out.",
        "Everyone gather in a little closer so I don't have to shout.",
        "Meeting at the front gate at four sharp.",
        "Grab your gear, we're moving to the sheltered bay.",
        "Stand a bit closer, the wind keeps taking my words.",
      ],
    },
    {
      id: "family-home",
      label: "Family / home",
      tag: "Big tables, busy kitchens and the telly on",
      tone: "Warm",
      phrases: [
        "Dinner's ready, everyone to the table!",
        "Can someone turn the telly down a bit so we can hear Nan?",
        "Righto, listen up, who's picking up the kids on Thursday?",
        "I'll say it again so everyone gets it, the party starts at six.",
        "Come into the kitchen, it's too noisy out the back for me to explain.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "People repeatedly ask 'Sorry, what was that?'",
      action:
        "Sit up straight enough to take a full breath, look at the far corner, and articulate the ending cleanly.",
      phrase: "Bit quiet over here, let me say that again clearly.",
    },
    {
      condition:
        "You realise you fade out on the last two words of every sentence",
      action:
        "Keep steady breath support all the way through the final word and finish downward (TC110).",
      phrase: "Mumbled the end of that sentence, Thursday at ten.",
    },
    {
      condition:
        "A pub or venue is simply too loud for clear voice without straining",
      action:
        "Pull chairs closer or step out of the noise instead of shredding your throat.",
      phrase: "Loud spot tonight, let's pull chairs in a bit closer.",
    },
    {
      condition: "You realise you are speaking way too loudly for a quiet room",
      action: "Drop volume down immediately with a light self-correction.",
      phrase: "Whoa, came out way louder than I meant in this quiet room.",
    },
    {
      condition:
        "You are speaking to a group in a hall or large meeting room with no microphone",
      action:
        "Stand where most people can see you, aim at the person in the back row, and slow your pace slightly.",
      phrase: "Can everyone in the back row hear me alright?",
    },
    {
      condition: "Your voice is already tired from a long day of talking",
      action:
        "Move closer to people, ask for a quieter spot, or use a short written note instead of pushing harder.",
      phrase: "Let's move over here, it's easier to talk without shouting.",
    },
  ],
  ladder: [
    {
      weak: "Looks down at plate across a noisy 8-person table, trails off by word five and gets talked over.",
      better: "Repeats the idea slightly louder in a higher strained pitch.",
      best: '"Actually, we tried that last month and it saved us half a day."',
    },
    {
      weak: "Starts strong, drops volume to a mumble on the key date at the end.",
      better: "Says the whole sentence quietly.",
      best: '"I want to make sure everyone caught that last decision."',
    },
    {
      weak: "Shouts harshly from a tight throat to cut through noise.",
      better: "Speaks fast and high to be heard.",
      best: '"Quick check before we move on."',
    },
    {
      weak: "Speaks quietly to the middle of the table, then repeats the same words louder and angrier when nobody responds.",
      better: "Raises their volume but keeps staring at the plate.",
      best: '"Can I just say one thing about Saturday? Everyone\'s at the barbecue from midday."',
    },
  ],
  scenarios: [
    {
      situation: "Speaking across a busy 8-person dinner or pub table",
      move: "Sit tall, look across to the far side of the table, take an easy breath, and hold volume through the final word.",
      phrase: "Actually, we tried that last month and it saved us half a day.",
    },
    {
      situation: "Running a briefing in a large room without a microphone",
      move: "Aim your gaze and voice toward the back corner and keep consonants crisp rather than speaking faster.",
      phrase: "Can you hear me alright down that end?",
    },
    {
      situation:
        "Catching yourself mumbling sentence endings in a quiet 1-on-1",
      move: "Keep steady breath behind the final two syllables so numbers and dates don't vanish.",
      phrase: "Mumbled the end of that sentence, Thursday at ten.",
    },
    {
      situation:
        "Giving an outdoor briefing on a windy sports sideline or site",
      move: "Bring the group three steps closer rather than yelling against the wind.",
      phrase: "Everyone gather in a little closer so I don't have to shout.",
    },
    {
      situation:
        "Realising you walked out of a noisy venue still talking at pub volume",
      move: "Drop down immediately with a quick grin.",
      phrase: "Whoa, came out way louder than I meant in this quiet room.",
    },
    {
      situation:
        "Giving directions to a group at a busy car park before a bushwalk",
      move: "Step onto the kerb so people can see you, aim your voice at the back of the group, and keep the instructions short.",
      phrase: "Meet at the red gate at nine, and bring a hat.",
    },
  ],
  calibration: {
    working: [
      "People at the far end of the table respond straight away without squinting or leaning forward.",
      "Nobody asks 'Sorry, missed that last word?'",
      "Your throat feels relaxed rather than scratchy after an evening out.",
      "People at the far end start answering your question without asking you to repeat it.",
      "You finish a long day of talking with your voice still comfortable.",
      "Your last words of each sentence are as clear as your first.",
    ],
    adjust: [
      "Your voice sounds sharp or high: lower your pitch back to normal and support from a deeper breath instead of squeezing your throat.",
      "People nearby pull back slightly: check whether the room got quiet and dial your reach down a notch.",
      "Your voice gets hoarse quickly: reduce background noise or gather people closer rather than shouting over a speaker.",
      "People keep leaning in even though you feel loud: check you are not racing, then slow down a little (TC115).",
      "Your voice cracks near the end of long sentences: break them into two shorter ones and take an easy breath between.",
      "The room feels tense when you speak: soften your face and tone, so the volume reads as friendly (TC118).",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Notice where your voice fades",
      task: "Pay attention today to whether people ever ask you to repeat the last two words of a sentence, or talk over your quiet starts.",
    },
    {
      day: "Day 2",
      title: "Finish the final word",
      task: "In three conversations today, keep steady breath right through the very last syllable of a date, name, or decision.",
    },
    {
      day: "Day 3",
      title: "Look at the far person",
      task: "At a group table or meeting today, make eye contact with the person sitting furthest from you when speaking to the group.",
    },
    {
      day: "Day 4",
      title: "Sit up before speaking",
      task: "Uncurl from your laptop or chair back before speaking in one meeting so your lungs actually have room for air.",
    },
    {
      day: "Day 5",
      title: "No-strain consonants",
      task: "In a noisy café or street today, sharpen your consonants slightly instead of raising your vocal pitch.",
    },
    {
      day: "Day 6",
      title: "Adjust the space too",
      task: "If a spot is too loud, practise inviting people two steps closer or to a quieter edge rather than shouting.",
    },
    {
      day: "Day 7",
      title: "Room-size calibration",
      task: "Check how naturally you scaled your reach up for a big table and back down for a quiet hallway.",
    },
  ],
  checklist: [
    "Did I sit or stand tall enough to take an easy breath before speaking?",
    "Did I aim my voice toward the person furthest away rather than down at my plate?",
    "Did I keep steady clarity right through the final word of the sentence?",
    "Did I match the room size rather than booming in a quiet space or straining in a loud pub?",
    "Did I take a breath before long sentences, rather than pushing on empty?",
    "Did I check with one quick glance that the people at the far end were following?",
  ],
  example: {
    without: [
      '(Slumped looking at your plate across a noisy 8-person table): "Actually, we tried that last month and it... saved us..." (fades out, and two other conversations roll straight over you).',
      "Why it's weak: staring down at the table and dropping breath halfway through guarantees the group won't register you are speaking.",
    ],
    with: [
      "(You sit up cleanly, look toward the far corner of the table, take an easy breath, and finish cleanly.)",
      'You: "Actually, we tried that last month and it saved us half a day."',
      'Person at far end: "Wait really? How did you set that up?"',
      "Why this works: lifting your gaze, supporting the breath, and finishing the last word cleanly carries right across the table with zero shouting.",
    ],
    note: "Most people don't get talked over because others are rude—they get talked over because they aimed their voice at their own fork.",
  },
  influencePayoff: {
    feeling:
      '"Everyone at the table heard them clearly, and they didn\'t even have to shout."',
    principle:
      "Breath-supported clarity aimed to the far edge of a group lets your point register naturally without throat strain or aggression.",
    gains: [
      "Stops you getting accidentally talked over at busy dinners and meetings.",
      "Keeps dates, numbers, and names crystal clear right to the final syllable.",
      "Protects your voice from hoarseness in noisy venues.",
    ],
    whyMostFail: [
      "They try to shout from a tight throat, turning loud and shrill.",
      "They drop their eyes to their plate or laptop while speaking to a table.",
      "They run out of air on word six and mumble the crucial ending.",
    ],
  },
  fieldTip: {
    headline: "Aim for the far chair, finish the last word.",
    body: "Lift your head from the table, take an easy breath, and speak clearly toward the person sitting furthest from you—keeping steady breath all the way through the last syllable.",
    example:
      '"Actually, we tried that last month and it saved us half a day." (eyes up, steady clarity right to "day")',
    dont: "Don't shout from a tight throat or trail off on the final three words.",
    do: "Use easy posture, clean consonants, and full-sentence breath support.",
  },
  method: [
    {
      step: "1",
      title: "Open your ribs before speaking",
      body: "Sit or stand tall enough for a full breath rather than speaking hunched over a plate or desk.",
    },
    {
      step: "2",
      title: "Look toward the far corner",
      body: "Your voice naturally follows your eyes; aim at someone across the room or far end of the table.",
      examples: [
        {
          label: "Room check",
          text: '"Can you hear me alright down that end?"',
        },
      ],
    },
    {
      step: "3",
      title: "Crisp endings, zero shouting",
      body: "Articulate consonants cleanly and carry breath right through the final word without pushing pitch up.",
    },
    {
      step: "4",
      title: "Check who caught it",
      body: "Watch the far end of the table for a nod, a reply or a blank look. If you see a blank look, repeat the key detail once, a little slower, instead of louder.",
      examples: [
        {
          label: "Check",
          text: '"Did everyone catch the time?"',
        },
      ],
    },
    {
      step: "5",
      title: "Change the setting if you can",
      body: "If you are straining, fix the room rather than your throat by moving people closer, turning the music down or stepping somewhere quieter.",
      examples: [
        {
          label: "Reset",
          text: "\"Let's step outside for a sec so I don't have to shout.\"",
        },
      ],
    },
  ],
  liveThreadClues: [
    "People keep asking 'Sorry, what was that?'",
    "You get talked over at a noisy pub table or long boardroom table.",
    "Your volume fades away on the last three words of every sentence.",
    "You are speaking through a mask, outdoors, or across an open room.",
    "People at the end of the table keep cupping an ear or leaning forward.",
    "You notice your voice feels raspy halfway through a noisy evening.",
  ],
  depthDial: [
    {
      depth: "Finish the word",
      useWhen: "Quiet 1-on-1 where you tend to mumble sentence endings",
      phrase: '"Mumbled the end of that sentence, Thursday at ten."',
    },
    {
      depth: "Table reach",
      useWhen: "Dinner table or team meeting across a wide room",
      phrase: '"I want to make sure everyone caught that last decision."',
    },
    {
      depth: "Noisy room / large space",
      useWhen: "Busy pub, outdoor briefing, or large hall",
      phrase: '"Can you hear me alright down that end?"',
    },
    {
      depth: "Whole-room call",
      useWhen:
        "You need an entire hall or sports club to hear one short message",
      phrase: '"Righto everyone, quick announcement, the raffle is at seven."',
    },
  ],
  commonMistakes: [
    {
      mistake: "Trailing off on the last word",
      soundsLike:
        '"The meeting moved to... Thursday..." (inaudible by Thursday)',
      better: "Keep breath steady right through 'Thursday'.",
    },
    {
      mistake: "Shouting with a tight throat",
      soundsLike:
        "High, strained volume that wears your voice out in ten minutes.",
      better:
        "Relax jaw/throat (TC118), take a fuller breath, and sharpen consonants.",
    },
    {
      mistake: "Pub volume in a small office",
      soundsLike: "Booming loudly two metres from someone in a quiet room.",
      better:
        "Match volume to the furthest listener you actually need to reach.",
    },
    {
      mistake: "Pushing volume instead of moving closer",
      soundsLike: "Shouting across a loud pub at someone two metres away.",
      better:
        "Step in a little, speak clearly at normal strength and save your voice.",
    },
    {
      mistake: "Rushing to be heard",
      soundsLike: "Talking faster and higher because the room is noisy.",
      better: "Slow down slightly and let each word land.",
    },
    {
      mistake: "Speaking to your phone or laptop",
      soundsLike:
        "Reading out the agenda with your head down, so the room hears half of it.",
      better: "Look up every sentence or two and aim at the furthest person.",
    },
    {
      mistake: "Only fixing the first sentence",
      soundsLike: "A strong opening that fades away by the third line.",
      better:
        "Keep your breath support steady through the whole answer, especially the ending.",
    },
  ],
  recoveryPhrases: [
    "Bit quiet over here, let me say that again clearly.",
    "Whoa, came out way louder than I meant in this quiet room.",
    "Mumbled the end of that sentence, Thursday at ten.",
    "Loud room tonight, let me repeat the address.",
    "Sorry, forgot my voice carries in small rooms, let me dial it down.",
    "Sorry, let me say that again so it carries.",
    "That came out too loud for this room, I'll bring it down.",
  ],
  bestRecoveryLine: "Bit quiet over here, let me say that again clearly.",
  chains: [
    {
      label: "Holding the table",
      sequence:
        "Grounded posture reset, steady voice projection, then downward inflection",
      example: [
        '"Quick check before we move on."',
        '"I want to make sure everyone caught that last decision."',
      ],
    },
    {
      label: "Warm room reach",
      sequence:
        "Warm vocal resonance, steady voice projection, then graceful floor reclaim",
      example: [
        '"Hold on, let me finish that thought."',
        '"Actually, we tried that last month and it saved us half a day."',
      ],
    },
    {
      label: "Cutting through a noisy room",
      sequence: "Steady voice projection, strategic pause, then BLUF",
      example: [
        '"Can I get everyone\'s attention for ten seconds?"',
        '"The start time has moved to nine, please let your team know."',
      ],
    },
    {
      label: "Fixing a mumble",
      sequence:
        "Grounded posture reset, steady voice projection, then looping for understanding",
      example: [
        '"Let me say that again, clearly this time."',
        '"So the order is cut off at four, does that work for you?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC118",
      reason:
        "TC118 Warm vocal resonance relaxes jaw and throat tightness; TC122 adds breath-supported reach across a table or room without losing that warmth.",
    },
    {
      id: "TC139",
      reason:
        "TC139 Graceful floor reclaim recovers your turn when cut off; TC122 stops quiet starts from inviting accidental interruptions in the first place.",
    },
    {
      id: "TC110",
      reason:
        "TC110 Downward inflection keeps sentence endings crisp and settled rather than fading up or mumbling out.",
    },
    {
      id: "TC123",
      reason:
        "TC123 Grounded posture reset opens your ribcage so you have enough air to project cleanly.",
    },
    {
      id: "TC115",
      reason:
        "TC115 Vocal pace and contrast keeps your reach from turning into rushing or one flat volume.",
    },
    {
      id: "TC029",
      reason:
        "TC029 Strategic silence gives a noisy room a moment to settle before your key line.",
    },
  ],
};
