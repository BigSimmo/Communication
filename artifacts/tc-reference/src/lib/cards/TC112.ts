import type { CardData } from "../card-types";

export const TC112: CardData = {
  id: "TC112",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC112/TC112_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC112/TC112_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC112/TC112_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC112/TC112_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC112/TC112_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Wohltjen & Wheatley (2021), Eye contact marks the rise and fall of shared attention (PNAS)",
      url: "https://doi.org/10.1073/pnas.2106645118",
    },
    {
      label:
        "Hietanen (2018), Affective eye contact: An integrative review (Front Psychol)",
      url: "https://doi.org/10.3389/fpsyg.2018.01587",
    },
    {
      label: "Kleinke (1986), Gaze and eye contact (Psychol Bull)",
      url: "https://doi.org/10.1037/0033-2909.100.1.78",
    },
    {
      label:
        "Akechi et al. (2013), Attention to eye contact in the West and East (PLOS ONE)",
      url: "https://doi.org/10.1371/journal.pone.0059312",
    },
  ],
  whyItWorks:
    "Eye contact signals shared attention and helps conversational partners stay in sync, yet healthy conversations naturally cycle into and out of gaze rather than locking continuously (Wohltjen & Wheatley, 2021; Kleinke, 1986). The popular claim that '100% unbroken eye contact proves confidence and honesty' is false: staring continuously triggers threat and avoidance (Hietanen, 2018), and comfortable gaze norms vary widely across cultures (Akechi et al., 2013) as well as for autistic, ADHD, or anxious speakers. Soft eye contact on greetings, listening turns, and key points, paired with natural side-glances while thinking, feels warm without interrogating.",
  whatItIsNot: [
    "It is not an unblinking stare or a dominance contest.",
    "It is not glaring stiffly at someone's forehead or nose bridge like a sales script.",
    "It is not policing neurodivergent people or different cultural gaze norms.",
    "It is not staying locked on their eyes while your mind races: looking away briefly to think is normal.",
  ],
  overview: {
    coreFormula: [
      "Meet eyes on the greeting + keep a soft, relaxed gaze while listening + glance aside naturally when thinking + return cleanly for your key point.",
      'Greeting: "Hey, good to see you." (meet eyes warmly, phone down)',
      'Listening: "I\'m listening, go on." (soft eyes, natural blinks, no darting to the doorway)',
      'If distracted: "Sorry, got distracted by the movement behind you. Say that last bit again?"',
    ],
    minimumViableMove:
      "Hold soft, easy eye contact when greeting and listening, and look away naturally to think.",
    impact: "High",
    difficulty: "Easy-Medium",
    misuse:
      "Turning eye contact into an intense, unblinking stare during silence or emotional moments so the other person feels scrutinised or cornered.",
    bestFor: [
      "Greeting someone properly so they feel noticed straight away.",
      "One-on-one catch-ups at a noisy café or pub where eyes wander easily.",
      "Video calls where looking at self-view makes you seem tuned out.",
      "Listening to someone share something personal without checking your watch.",
      "Keeping focus when someone is shy or from a lower-gaze background (softer, angled seating helps).",
    ],
  },
  notFor: [
    "Driving, operating tools, or walking on uneven ground where your eyes belong ahead.",
    "Someone clearly finds direct face-to-face gaze overwhelming: sit side-by-side or at 45 degrees instead.",
    "High conflict where squared-up staring reads as hostility.",
    "Reading notes or numbers accurately: look at the page, then look up to deliver the takeaway.",
  ],
  phraseBank: [
    {
      id: "quick",
      label: "Quick",
      tag: "Short attentive signals",
      tone: "Quick",
      phrases: [
        "I'm listening, go on.",
        "Yeah, with you.",
        "Tell me what happened.",
        "Right, I'm following.",
        "Carry on, I've got you.",
        "Yep, keep going.",
      ],
    },
    {
      id: "warm",
      label: "Warm",
      tag: "Putting screens away to connect",
      tone: "Warm",
      phrases: [
        "Good to actually look up from screens and talk.",
        "Hang on, let me put my phone away so I'm actually listening.",
        "You've got my full attention.",
        "Nice to catch up face to face for once.",
        "I'm glad we grabbed a quiet corner for this.",
        "Take your time, I'm right here.",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Meetings and video calls",
      tone: "Professional",
      phrases: [
        "Look, I want to make sure I catch this properly.",
        "Run me through that last bit again.",
        "On video I'm looking at your face on screen, so shout if it looks like I'm looking down.",
        "Let me jot this down quickly, then I'm back with you.",
        "Give me one second to check that number, then let's decide.",
        "Good point, let's hear the rest of your take.",
      ],
    },
    {
      id: "direct",
      label: "Direct",
      tag: "Giving clear undivided attention",
      tone: "Direct",
      phrases: [
        "Hold on, let me close my laptop for this.",
        "Here's where I'm at on it.",
        "Let's take a minute without phones.",
        "Say that again straight, I want to get it right.",
        "Let's pause the notes and talk this through.",
      ],
    },
    {
      id: "repair",
      label: "Repair",
      tag: "When distracted or looking away to think",
      tone: "Repair",
      phrases: [
        "Sorry, got distracted by the movement behind you. Say that last bit again?",
        "I'm looking away just because I'm thinking, I'm still right with you.",
        "Sorry, my eyes wandered to my phone there. What did you just say?",
        "Excuse me glancing at my notes, I don't want to miss a detail.",
        "Let me turn my chair properly so I'm not craning over my shoulder.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes",
      tag: "Serious talks and hard honesty",
      tone: "High-stakes",
      phrases: [
        "I hear how serious this is.",
        "Let's sit down and talk this through properly.",
        "I want to hear your side properly before I respond.",
        "I'm not brushing this off. Tell me what went wrong.",
        "This matters enough to talk about face to face.",
      ],
    },
    {
      id: "low-pressure",
      label: "Low-pressure / angled",
      tag: "Walks, drives, and gentle chats",
      tone: "Warm",
      phrases: [
        "Nice walk for a chat, how's your week been?",
        "No need to look at me, just tell me how it went.",
        "Grab a seat next to me while we sort this out.",
        "Easier talking while we walk down to grab a coffee.",
        "Take a breath, we don't have to rush this.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Your eyes keep darting to the doorway, TV, or smartwatch",
      action:
        "Turn your seat away from the distraction or take off the watch buzz, then re-engage.",
      phrase:
        "Sorry, got distracted by the movement behind you. Say that last bit again?",
    },
    {
      condition: "They seem shy, stressed, or uncomfortable with direct gaze",
      action:
        "Soften your gaze, look down slightly at your cup occasionally, or angle 45 degrees.",
      phrase: "Take your time, I'm right here.",
    },
    {
      condition: "You look away to think and worry it reads as disinterest",
      action: "Name it lightly so they know you are still locked in.",
      phrase:
        "I'm looking away just because I'm thinking, I'm still right with you.",
    },
    {
      condition:
        "You are on a video call and looking at their window instead of the lens",
      action:
        "Move their video tile near the top of your screen under the camera.",
      phrase:
        "On video I'm looking at your face on screen, so shout if it looks like I'm looking down.",
    },
    {
      condition: "You realise you are staring too hard during a quiet pause",
      action:
        "Blink normally, soften your eyebrows, or glance gently down for a beat.",
      phrase: "No rush, just letting that sink in.",
    },
  ],
  ladder: [
    {
      weak: "Eyes darting to phone and counter while saying 'Uh huh, yeah.'",
      better: "Puts phone down and looks over occasionally.",
      best: '"Hang on, let me put my phone away so I\'m actually listening."',
    },
    {
      weak: "Unblinking intense stare that makes them shift uncomfortably.",
      better: "Soft gaze with occasional natural blinks.",
      best: '"I\'m listening, go on."',
    },
    {
      weak: "Eyes glued to laptop screen throughout a 1-on-1 check-in.",
      better: "Looks up briefly at the start and end.",
      best: '"Hold on, let me close my laptop for this."',
    },
  ],
  scenarios: [
    {
      situation: "Catching up in a busy café",
      move: "Sit with your back to the busy counter so movement doesn't pull your eyes away.",
      phrase: "Good to actually look up from screens and talk.",
    },
    {
      situation: "A colleague walks up to your desk while you're mid-email",
      move: "Stop typing, turn your torso and eyes to them before replying.",
      phrase: "Hold on, let me pause this email so I'm listening properly.",
    },
    {
      situation: "Important video call",
      move: "Drag their video window close to your webcam so natural eye contact lines up.",
      phrase: "Look, I want to make sure I catch this properly.",
    },
    {
      situation: "Walking beside a friend who is opening up",
      move: "Keep the side-by-side rhythm easy and check in with gentle glances at turns.",
      phrase: "Easier talking while we walk down to grab a coffee.",
    },
    {
      situation: "Thinking through a tricky question",
      move: "Glance to the side naturally while formulating your reply, then return your eyes on the key line.",
      phrase:
        "I'm looking away just because I'm thinking, I'm still right with you.",
    },
  ],
  calibration: {
    working: [
      "The other person settles into their story instead of trailing off.",
      "Turn-taking feels smooth and unhurried.",
      "Both of you naturally glance away to think and come back smoothly without awkwardness.",
      "People rarely ask 'Are you listening?' or repeat themselves.",
    ],
    adjust: [
      "They look away sharply or shift back: soften your stare, blink naturally, or sit at a lighter angle.",
      "They trail off mid-sentence because you glanced at a screen: close the lid or put the phone face-down.",
      "You feel yourself squinting or trying too hard to hold eye contact: relax your jaw and look around the eyes gently.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Notice where your eyes go",
      task: "In three conversations today, simply notice what steals your gaze: phones, watches, passers-by, or self-view.",
    },
    {
      day: "Day 2",
      title: "Phone face-down first",
      task: "In two catch-ups today, put your phone away or face-down before the first question so your eyes stay free.",
    },
    {
      day: "Day 3",
      title: "Sit away from the doorway",
      task: "At a café or meeting table, pick a seat facing your companions rather than a busy walkway or TV screen.",
    },
    {
      day: "Day 4",
      title: "Soft listening, natural breaks",
      task: "Hold easy eye contact while a friend finishes a thought, and allow yourself to look sideways naturally when you think.",
    },
    {
      day: "Day 5",
      title: "Fix your webcam setup",
      task: "Before a video call, tuck the main speaker window right beneath your webcam lens and hide self-view if it distracts you.",
    },
    {
      day: "Day 6",
      title: "Use one honest repair",
      task: "If your eyes ever wander or you look away to think, name it warmly once instead of pretending.",
    },
    {
      day: "Day 7",
      title: "Comfort check",
      task: "Notice which angle (face-to-face vs 45 degrees vs walking side-by-side) made your best conversations easiest this week.",
    },
  ],
  checklist: [
    "Did I meet their eyes warmly on the greeting?",
    "Did I keep phones, watches, and screens out of my line of sight?",
    "Did I keep my gaze soft rather than locking into an intense stare?",
    "Did I let myself look away naturally when thinking, then return cleanly?",
    "Did I adapt the intensity (45-degree angle or walking) if direct gaze felt heavy for them?",
  ],
  example: {
    without: [
      "(Friend tells you about a tense chat with their brother while your eyes flick repeatedly to the café counter and your smartwatch.)",
      'Friend: "Anyway, never mind, it\'s probably boring."',
      "Why it's weak: darting eyes signal you are half elsewhere, so the other person edits themselves down and stops sharing.",
    ],
    with: [
      "(You put your phone in your pocket, angle your chair slightly toward them, and hold soft attentive gaze.)",
      'You: "Hang on, let me put my phone away so I\'m actually listening. What did he say next?"',
      'Friend: "Oh, good. Well, he finally admitted he was stressed about the move."',
      "Why this works: steady, relaxed gaze proves you are actually there, while natural blinks and thinking glances keep it warm rather than intense.",
    ],
    note: "Warm eye contact is mostly removing distractions and letting your eyes follow the natural rhythm of listening and thinking.",
  },
  influencePayoff: {
    feeling: '"They were actually here with me, not half on their phone."',
    principle:
      "Warm, rhythmic eye contact anchors shared attention without triggering the threat response of a fixed stare.",
    gains: [
      "Builds immediate trust in greetings and one-on-one catch-ups.",
      "Keeps people talking honestly instead of cutting their story short.",
      "Helps you catch small shifts in someone's face and mood early.",
      "Reduces missed cues on video calls.",
    ],
    whyMostFail: [
      "They believe the '100% locked eye contact' myth and turn listening into a staring match.",
      "They leave phones, smartwatches, or notifications in peripheral view.",
      "They force direct squared-up gaze when an angled or walking setup would feel far safer.",
    ],
  },
  fieldTip: {
    headline: "Soft eyes to listen, natural glances to think.",
    body: "You don't need to lock onto someone's pupils without blinking. Look softly toward their eyes when greeting and listening, look away naturally when sorting out your own words, and keep screens out of reach.",
    example: '"Hang on, let me put my phone away so I\'m actually listening."',
    dont: "Don't stare unblinkingly during emotional silences.",
    do: "Meet eyes warmly at greetings and key points, and let your gaze breathe naturally.",
  },
  method: [
    {
      step: "1",
      title: "Remove competing screens",
      body: "Put your phone away and close half-open laptop lids before important chats so your eyes aren't pulled off target.",
    },
    {
      step: "2",
      title: "Land the greeting",
      body: "Meet their eyes softly when saying hello so the opening lands personally.",
      examples: [
        {
          label: "Warm",
          text: '"Good to actually look up from screens and talk."',
        },
      ],
    },
    {
      step: "3",
      title: "Listen with relaxed focus",
      body: "Keep a gentle, blinking gaze while they speak, noticing their expression without locking your brow.",
    },
    {
      step: "4",
      title: "Break gently to think, then return",
      body: "Glance to the side naturally while forming complex thoughts, then bring your eyes back for the main point.",
    },
  ],
  liveThreadClues: [
    "You catch your eyes flicking to your phone or watch mid-story.",
    "You are greeting someone new or reconnecting after a busy day.",
    "You are on a video call and realise you've been watching self-view.",
    "Someone seems hesitant or trails off because they think you're distracted.",
    "You notice yourself staring stiffly during a quiet pause.",
  ],
  depthDial: [
    {
      depth: "Light & casual",
      useWhen: "Walking side-by-side or chatting in a busy café",
      phrase: '"Easier talking while we walk down to grab a coffee."',
    },
    {
      depth: "Warm listening",
      useWhen: "Seated 1-on-1 catch-up or important work check-in",
      phrase: '"You\'ve got my full attention."',
    },
    {
      depth: "Respectful / low-intensity",
      useWhen: "Someone is shy, distressed, or prefers gentler gaze",
      phrase: '"Take your time, I\'m right here."',
    },
  ],
  commonMistakes: [
    {
      mistake: "Unblinking stare",
      soundsLike: "Locked-on eyes that feel like an interrogation.",
      better:
        "Keep eyelids relaxed, blink normally, and angle 45 degrees if needed.",
    },
    {
      mistake: "Phone-checking glances",
      soundsLike: "Quick flicks down to a glowing screen every 20 seconds.",
      better: "Put the phone face-down in a pocket or bag.",
    },
    {
      mistake: "Nose-bridge staring hack",
      soundsLike:
        "Fixed stare between the eyebrows that looks slightly vacant.",
      better: "Look naturally at their face as a whole with relaxed warmth.",
    },
    {
      mistake: "Self-view watching on video",
      soundsLike: "Eyes anchored in the corner instead of near the camera.",
      better: "Hide self-view and place their window just under the lens.",
    },
  ],
  recoveryPhrases: [
    "Sorry, got distracted by the movement behind you. Say that last bit again?",
    "I'm looking away just because I'm thinking, I'm still right with you.",
    "Sorry, my eyes wandered to my phone there. What did you just say?",
    "Excuse me glancing at my notes, I don't want to miss a detail.",
    "Let me turn my chair properly so I'm not craning over my shoulder.",
  ],
  bestRecoveryLine:
    "Sorry, got distracted by the movement behind you. Say that last bit again?",
  chains: [
    {
      label: "Undivided listening",
      sequence:
        "Full-attention signal, warm eye contact, then strategic silence",
      example: [
        '"Hold on, let me close my laptop for this."',
        '"I\'m listening, go on."',
      ],
    },
    {
      label: "Warm welcome",
      sequence: "Arrival presence, warm eye contact, then the delayed smile",
      example: [
        '"Hey, good to see you."',
        '"Grab a seat, how\'s your week been?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC012",
      reason:
        "TC012 Full-attention signal covers closing laptops and putting phones away; TC112 covers the soft, natural rhythm of your gaze once you're present.",
    },
    {
      id: "TC113",
      reason:
        "TC113 The delayed smile relies on meeting their eyes for half a second before the smile unfolds.",
    },
    {
      id: "TC029",
      reason:
        "TC029 Strategic silence stays warm rather than cold only when paired with soft, relaxed eye contact.",
    },
    {
      id: "TC114",
      reason:
        "TC114 Calm stillness quiets distracting fidgets so your attention looks completely settled.",
    },
  ],
};
