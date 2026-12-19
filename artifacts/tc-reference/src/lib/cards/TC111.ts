import type { CardData } from "../card-types";

export const TC111: CardData = {
  id: "TC111",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC111/TC111_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC111/TC111_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC111/TC111_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC111/TC111_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC111/TC111_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Ambady & Rosenthal (1992), Thin slices of expressive behavior: A meta-analysis (Psychol Bull)",
      url: "https://doi.org/10.1037/0033-2909.111.2.256",
    },
    {
      label:
        "Willis & Todorov (2006), First impressions after a 100-ms exposure (Psychol Sci)",
      url: "https://doi.org/10.1111/j.1467-9280.2006.01750.x",
    },
    {
      label:
        "Thoresen, Vuong & Atkinson (2012), Gait cues drive reliable trait judgements (Cognition)",
      url: "https://doi.org/10.1016/j.cognition.2012.05.018",
    },
  ],
  whyItWorks:
    "People form rapid baseline impressions of approachability and composure from posture, gait, and facial ease within fractions of a second to half a minute (Willis & Todorov, 2006; Ambady & Rosenthal, 1992; Thoresen et al., 2012). Those thin-slice reads are quick social heuristics, not accurate judgements of character, yet they colour the opening 30 seconds of a conversation. Pausing for two seconds at a doorway or before unmuting stops you dragging hallway rush, phone distraction, or shallow breathing into the room, so you arrive composed and genuinely noticing the people already there.",
  whatItIsNot: [
    "It is not stopping in a doorway to make everyone stare at you or staging a grand entrance.",
    "It is not puffing out your chest or putting on fake dominance.",
    "It is not silently rehearsing a speech while ignoring the person standing right in front of you.",
    "It is not a slow-motion walk when someone is waiting on you urgently.",
    "It is not an excuse to turn up late on purpose.",
  ],
  overview: {
    coreFormula: [
      "Pause two seconds outside or just inside the threshold + pocket your phone + drop shoulders on one exhale + look up and greet calmly.",
      'Casual arrival: "Hey everyone, good to see you." (phone away, even pace)',
      'Meeting entry: "Morning all, ready when you are." (exhale before sitting)',
      'Late arrival: "Sorry I\'m late, straight into it." (short, unhurried, zero flustered monologue)',
    ],
    minimumViableMove:
      "Pause for two seconds at the threshold, exhale, and look up before you speak.",
    impact: "High",
    difficulty: "Easy",
    misuse:
      "Turning a brief mental settle into theatrical stalling in the doorway or a stiff, guarded posture that makes you look tense.",
    bestFor: [
      "Walking into a café, pub, or dinner to meet friends or a date.",
      "Stepping into a meeting room, interview, or client office.",
      "Arriving at a party or networking event where you don't know many faces.",
      "Clicking 'Join' on a video call right after a hectic task.",
      "Arriving a few minutes late without bringing frantic energy into the room.",
    ],
  },
  notFor: [
    "An emergency or urgent safety situation where immediate movement matters.",
    "Blocking a narrow doorway or lift exit while people are trying to get past.",
    "A quick dash back into a room to grab keys you forgot two seconds ago.",
    "Using an arrival pause to look aloof or make people wait on you.",
    "A crowded lift or train door where you would be the one holding everyone up.",
    "You are so late that a quick apology and getting seated matter more than any pause.",
  ],
  phraseBank: [
    {
      id: "quick",
      label: "Quick",
      tag: "Easy arrivals",
      tone: "Quick",
      phrases: [
        "Hey everyone, good to see you.",
        "Morning, how's the room looking?",
        "Hey, thanks for waiting.",
        "Afternoon, good to catch you.",
        "Hey, I'm here.",
        "Morning, hope I didn't miss much.",
        "G'day all.",
        "Hey, hope I'm not holding you up.",
      ],
    },
    {
      id: "warm",
      label: "Warm",
      tag: "Friendly social entries",
      tone: "Warm",
      phrases: [
        "Good to finally be here, how's your day going?",
        "Hey, lovely spot you've picked.",
        "Nice to put a face to the name.",
        "Great turnout tonight, how's your week been?",
        "Hey, good to see you. Grabbed a decent table.",
        "Thanks for saving me a seat.",
        "Hey, you look well, how's the family?",
        "Great to be here, thanks for having me.",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Meetings, interviews, and calls",
      tone: "Professional",
      phrases: [
        "Morning all, ready when you are.",
        "Thanks for making time today.",
        "Good to see everyone, where are we up to?",
        "Thanks for jumping on, can everyone hear me alright?",
        "Good to meet you properly, thanks for having me in.",
        "Happy to kick off whenever suits.",
        "Good morning, I've got the agenda here whenever you're ready.",
        "Thanks for waiting, shall we begin?",
      ],
    },
    {
      id: "direct",
      label: "Direct",
      tag: "Crisp check-ins and late entries",
      tone: "Direct",
      phrases: [
        "Sorry I'm late, straight into it.",
        "Hi, I'm here to see Alex.",
        "Ready to start when you are.",
        "Let's jump into the first item.",
        "Hi, I'm Sam, booked for the two o'clock slot.",
        "Hi, I'm here for the ten o'clock.",
        "I'm a few minutes behind, so I'll catch up as we go.",
      ],
    },
    {
      id: "repair",
      label: "Repair",
      tag: "When you came in hot or flustered",
      tone: "Repair",
      phrases: [
        "Came in a bit hot from the train, give me two seconds to catch my breath.",
        "Sorry for the rushed entrance, good to see you properly now.",
        "Just came straight out of another call, give me one sec to switch gears.",
        "Sorry, left my brain on the bus. How are you going?",
        "Had a hectic run getting here, glad to sit down now.",
        "Sorry, I came in at a hundred miles an hour. Hello properly.",
        "Give me a moment, I'm still in transit mode.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes",
      tag: "Interviews, panels, and big rooms",
      tone: "High-stakes",
      phrases: [
        "Thanks for having me in today.",
        "Good afternoon everyone, appreciate your time.",
        "Good to meet you all, looking forward to this.",
        "Thanks for fitting this in, let's get straight to the main issue.",
        "Appreciate you making the time to talk this through.",
        "Good morning, thank you for seeing me today.",
        "Hello everyone, I'm Sam and I'm glad to be here.",
      ],
    },
    {
      id: "video-call",
      label: "Video / phone",
      tag: "Before unmuting on a call",
      tone: "Quick",
      phrases: [
        "Hey everyone, good morning.",
        "Loud and clear from my end, how's your day looking?",
        "Hi, it's Sam here, good to catch you.",
        "Thanks for waiting a tick, I'm all set now.",
        "Good to see you on screen, how's things this week?",
        "Can everyone see and hear me okay?",
        "Hi folks, I'll stay on mute until we start.",
      ],
    },
    {
      id: "family-neighbours",
      label: "Family and neighbours",
      tag: "Walking into someone's home or backyard",
      tone: "Warm",
      phrases: [
        "Hi Mum, I'm here, where do you want me?",
        "Hey mate, sorry for the wait, just parked.",
        "Morning, thought I'd pop in and say g'day.",
        "Hello everyone, I brought a plate.",
        "G'day, am I right to come through?",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "You realise your phone is still in your hand as you walk up",
      action:
        "Pocket it before you reach the table, exhale, and look at faces first.",
      phrase: "Hey, good to see you.",
    },
    {
      condition: "You arrive a few minutes late and feel flustered",
      action:
        "Settle at the door for two seconds, give one brief apology, and sit cleanly.",
      phrase: "Sorry I'm late, straight into it.",
    },
    {
      condition: "You enter a room full of strangers",
      action:
        "Pause just inside the doorway to scan the room and pick an easy spot to join.",
      phrase: "Hey, mind if I join this corner?",
    },
    {
      condition: "You came in rushing and rambling",
      action: "Stop mid-spiral, take one breath, and reset warmly.",
      phrase:
        "Came in a bit hot from the train, give me two seconds to catch my breath.",
    },
    {
      condition: "You are about to click Join on a video call",
      action: "Sit upright, exhale once, look at the camera lens, then unmute.",
      phrase: "Morning all, ready when you are.",
    },
    {
      condition:
        "You reach the door with your heart still racing from the walk",
      action: "Step to one side, take a slow exhale, then go in.",
      phrase: "Hey everyone, good to see you.",
    },
    {
      condition: "You walk in and everyone is already deep in conversation",
      action:
        "Pause near the edge, wait for a natural gap, then greet the nearest person quietly.",
      phrase: "Morning, don't let me interrupt, I'll just slip in here.",
    },
  ],
  ladder: [
    {
      weak: '"Oh god sorry traffic was cooked, wait where\'s the menu, hey how are you?" (phone in hand, breathless)',
      better: '"Hey, sorry I rushed in, traffic was crazy. How are you?"',
      best: '"Hey, good to see you. Grabbed a decent table."',
    },
    {
      weak: "Walks into meeting staring at laptop, sits down silently without looking up.",
      better: '"Morning everyone." (while still unpacking bag)',
      best: '"Morning all, ready when you are."',
    },
    {
      weak: "Clicks Join while still typing, starts speaking half-muted with camera tilted.",
      better: '"Sorry, was on mute, morning everyone."',
      best: '"Hey everyone, good morning."',
    },
    {
      weak: "Bursts in mid-sentence, still telling the room about a parking drama.",
      better: '"Sorry, parking was a nightmare. Morning everyone."',
      best: '"Morning, good to be here. Where would you like me?"',
    },
  ],
  scenarios: [
    {
      situation: "Meeting a friend or date at a café",
      move: "Pocket your phone outside the door, exhale once, walk over evenly and look up.",
      phrase: "Hey, good to see you. Lovely spot you've picked.",
    },
    {
      situation: "Walking into a job interview or client meeting",
      move: "Pause two seconds outside reception, drop your shoulders, then enter unhurried.",
      phrase: "Good afternoon everyone, thanks for having me in today.",
    },
    {
      situation: "Arriving five minutes late to a team meeting",
      move: "Take one calm breath at the door so you don't bring chaos inside, apologise once, sit down.",
      phrase: "Sorry I'm late, straight into it.",
    },
    {
      situation: "Stepping into a party or drinks where you know nobody",
      move: "Pause just inside the threshold to orient yourself, grab a drink or spot an open group.",
      phrase: "Hey, looks like we both picked the busy time.",
    },
    {
      situation: "Joining a tense video call",
      move: "Pause two seconds before clicking Join, plant feet, exhale, and look near the lens.",
      phrase: "Thanks for making time today. Where are we up to?",
    },
    {
      situation: "Arriving at a family barbecue or a mate's place",
      move: "Keep your phone in your pocket, exhale at the gate, and greet the host before the food.",
      phrase: "Hey, thanks for having us. What can I carry in?",
    },
  ],
  calibration: {
    working: [
      "People look up and greet you easily instead of bracing against your rush.",
      "You spot who is in the room and where an open space is within two seconds.",
      "Your first greeting comes out clear and unhurried rather than breathless.",
      "You drop straight into the conversation instead of spending two minutes explaining traffic.",
      "You notice your own breathing has slowed within a few seconds of walking in.",
      "The first few minutes of the meeting feel calmer for everyone, not just you.",
    ],
    adjust: [
      "You are blocking a doorway or hallway: step two paces inside to a quiet edge before pausing.",
      "You feel stiff or self-conscious standing at the door: keep the pause to one natural breath while looking relaxed.",
      "People look puzzled why you stopped: smile lightly and walk smoothly toward the nearest person.",
      "Your mind is still on the last task: take the exhale and name one thing you can see in the room.",
      "You feel awkward arriving first: settle near a seat and ask the host where to put things instead of hovering.",
      "Your shoulders stay up around your ears: drop them on the exhale and unclench your jaw (TC123).",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot rushed entries",
      task: "Notice how often today you walk into a room or call still checking your phone or rushing mid-breath.",
    },
    {
      day: "Day 2",
      title: "Phone in pocket first",
      task: "Before entering any room, café, or home today, put your phone away three metres before the door.",
    },
    {
      day: "Day 3",
      title: "Two-second threshold exhale",
      task: "At three doorways today, pause for one clean exhale, drop your shoulders, and look up before greeting.",
    },
    {
      day: "Day 4",
      title: "Video call pre-join",
      task: "Before clicking Join on two calls, wait two seconds, plant both feet, and look at the camera before unmuting.",
    },
    {
      day: "Day 5",
      title: "Clean late entry",
      task: "Rehearse a calm one-line entry if you ever run behind, dropping any flustered traffic story.",
    },
    {
      day: "Day 6",
      title: "Scan the room first",
      task: "Walking into one shared space or café, take two seconds inside the door to orient calmly before heading to your seat.",
    },
    {
      day: "Day 7",
      title: "Check the difference",
      task: "Note how much calmer your first 30 seconds felt when you left the rush outside the door.",
    },
  ],
  checklist: [
    "Did I put my phone away before crossing the threshold?",
    "Did I take one clean exhale and drop my shoulders before greeting?",
    "Did I look up at faces before speaking?",
    "Did I avoid bringing a flustered commute story into the first 10 seconds?",
    "Did I avoid blocking a busy doorway while pausing?",
    "Did I greet someone with eye contact within the first few seconds?",
  ],
  example: {
    without: [
      'You (bursting through the café door checking messages, dropping bag loudly): "Oh god sorry traffic was cooked, wait where\'s the menu, hey how are you?"',
      'Friend: "Whoa, breathe! Sit down, I\'ve already ordered a water for you."',
      "Why it's weak: hallway stress lands on the table before you even greet your friend.",
    ],
    with: [
      "(You pocket your phone outside the café door, exhale once, and walk over at an even pace.)",
      'You: "Hey, good to see you. Lovely spot you\'ve picked."',
      'Friend: "Hey! Glad you made it, how was your morning?"',
      "Why this works: two seconds at the door leaves the rush outside and makes your greeting feel genuinely aimed at them.",
    ],
    note: "Arrival presence is just giving yourself a two-second buffer between transit mode and people mode.",
  },
  influencePayoff: {
    feeling: '"They walked in completely calm and glad to be here."',
    principle:
      "First impressions form fast from gait, face, and pace; leaving hurry outside the door sets the tone before you say word one.",
    gains: [
      "Makes the opening 30 seconds feel easy instead of scattered.",
      "Stops hallway stress or phone distraction leaking onto the people you're meeting.",
      "Gives you a quick scan of the room so you enter smoothly.",
      "Makes a delayed smile (TC113) and warm greeting effortless.",
    ],
    whyMostFail: [
      "They try to reply to one last message while walking through the door.",
      "They rush in apologising loudly when two minutes late instead of settling first.",
      "They pause awkwardly in the middle of a busy walkway instead of one step aside.",
    ],
  },
  fieldTip: {
    headline: "Leave the hallway outside the door.",
    body: "The two seconds before you cross a doorway or unmute a call decide what energy you carry in. Pocket the phone, drop your shoulders on one exhale, and look up at the room before you say hello.",
    example:
      'Phone away outside, one quiet breath, then: "Hey, good to see you."',
    dont: "Don't burst in talking about traffic while digging in your bag.",
    do: "Settle for two seconds at the threshold, then greet at an easy pace.",
  },
  method: [
    {
      step: "1",
      title: "Clear your hands before the door",
      body: "Put your phone in your pocket or bag a few paces before entering so your attention is free.",
    },
    {
      step: "2",
      title: "Take one threshold breath",
      body: "Pause for two seconds just outside the door, at the edge of the room, or before clicking Join. Let your shoulders drop on an exhale.",
    },
    {
      step: "3",
      title: "Look up and take in the room",
      body: "Lift your gaze from the floor or your notes and notice who is already there.",
      examples: [
        {
          label: "Greeting",
          text: '"Hey everyone, good to see you."',
        },
      ],
    },
    {
      step: "4",
      title: "Walk and speak at an even pace",
      body: "Move smoothly to your seat or group, and deliver one relaxed opener before checking logistics.",
    },
    {
      step: "5",
      title: "Check how the room lands",
      body: "Notice whether people look up and respond easily. If you still feel rushed, take one more slow breath as you settle into your seat.",
    },
  ],
  liveThreadClues: [
    "Your hand is on a meeting room door handle.",
    "You are stepping into a café, pub, or dinner to meet people.",
    "You are about to click 'Join' on a video call.",
    "You are arriving a couple of minutes late and feel rushed.",
    "You are still looking at your phone as you walk up to a group.",
    "You have just come off a stressful drive, train ride or run of back-to-back calls.",
  ],
  depthDial: [
    {
      depth: "Quick doorway settle",
      useWhen: "Casual café catch-up or walking up to a colleague's desk",
      phrase: '"Hey, good to see you."',
    },
    {
      depth: "Room entry",
      useWhen: "Dinner party, networking room, or group meeting",
      phrase: '"Good to see everyone, where are we up to?"',
    },
    {
      depth: "High-stakes or late arrival",
      useWhen: "Job interview, tough room, or arriving a few minutes behind",
      phrase: '"Sorry I\'m late, straight into it."',
    },
    {
      depth: "Call or video join",
      useWhen: "Joining straight after other work",
      phrase: '"Morning everyone, thanks for waiting."',
    },
  ],
  commonMistakes: [
    {
      mistake: "Blocking the doorway",
      soundsLike:
        "Stopping dead in a narrow entry while people queue behind you.",
      better:
        "Take your two-second breath outside the door or one step to the side.",
    },
    {
      mistake: "Phone-in-hand entry",
      soundsLike: "Saying hi while still scrolling or locking your screen.",
      better: "Pocket the phone before you reach the room.",
    },
    {
      mistake: "Flustered commute monologue",
      soundsLike: '"Oh my god, the train stopped and then it rained and..."',
      better: '"Sorry I\'m late, straight into it."',
    },
    {
      mistake: "Stiff theatrical entrance",
      soundsLike: "Standing at attention scanning the room like a bouncer.",
      better: "Soften your face, exhale, and smile lightly as you walk in.",
    },
    {
      mistake: "Over-apologising on arrival",
      soundsLike:
        '"Sorry, so sorry, I\'m the worst, the train was late and then the lift broke."',
      better: "Apologise once in a few words and move on.",
    },
    {
      mistake: "Scanning past the person greeting you",
      soundsLike: "Looking over their shoulder to see who else is in the room.",
      better: "Greet the person in front of you first, then take in the room.",
    },
    {
      mistake: "Unloading gear before saying hello",
      soundsLike: "Dumping bags and coats on the table while you greet people.",
      better: "Say a quick hello first, then set your things down.",
    },
  ],
  recoveryPhrases: [
    "Came in a bit hot from the train, give me two seconds to catch my breath.",
    "Sorry for the rushed entrance, good to see you properly now.",
    "Just came straight out of another call, give me one sec to switch gears.",
    "Sorry, left my brain on the bus. How are you going?",
    "Had a hectic run getting here, glad to sit down now.",
    "Sorry, I'm still half on the way here. Give me a moment to land.",
    "Let me start again, hello everyone, good to see you.",
  ],
  bestRecoveryLine:
    "Sorry for the rushed entrance, good to see you properly now.",
  chains: [
    {
      label: "Warm entry",
      sequence:
        "Arrival presence, warm eye contact, delayed smile, then contextual opener",
      example: [
        '"Hey, good to see you. Lovely spot you\'ve picked."',
        '"Have you been waiting long?"',
      ],
    },
    {
      label: "Meeting start",
      sequence:
        "Arrival presence, grounded posture reset, then light signposting",
      example: [
        '"Morning all, ready when you are."',
        '"I\'ve got two quick updates and one call we need to make today."',
      ],
    },
    {
      label: "Thanks for waiting",
      sequence: "Arrival presence, then specific appreciation",
      example: [
        '"Morning all, thanks for waiting."',
        '"I appreciate you holding the start for me."',
      ],
    },
    {
      label: "Call opener",
      sequence: "Arrival presence, warm vocal baseline, then contextual opener",
      example: [
        '"Morning all, thanks for waiting a tick."',
        '"How was the long weekend for everyone?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC123",
      reason:
        "TC123 Grounded posture reset resets your stance mid-conversation when you catch yourself slumping. TC111 sets that ease before you enter.",
    },
    {
      id: "TC113",
      reason:
        "TC113 The delayed smile pairs directly with arrival presence so your first greeting looks genuinely meant for the person you spot.",
    },
    {
      id: "TC120",
      reason:
        "TC120 Open group stance welcomes others once you are standing in a circle; TC111 gets you into the room cleanly first.",
    },
    {
      id: "TC024",
      reason:
        "TC024 Warm opening gives you natural first lines right after your threshold pause.",
    },
    {
      id: "TC112",
      reason:
        "TC112 Warm eye contact is how you take in faces once you have looked up.",
    },
    {
      id: "TC114",
      reason:
        "TC114 Calm stillness keeps your body quiet after you sit, so the settled arrival lasts.",
    },
  ],
};
