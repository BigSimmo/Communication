import type { CardData } from "../card-types";

export const TC113: CardData = {
  id: "TC113",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC113/TC113_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC113/TC113_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC113/TC113_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC113/TC113_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC113/TC113_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Krumhuber et al. (2007), Facial dynamics as indicators of trustworthiness (Emotion)",
      url: "https://doi.org/10.1037/1528-3542.7.4.730",
    },
    {
      label:
        "Krumhuber & Kappas (2005), Moving smiles: Dynamic components of genuineness (J Nonverbal Behav)",
      url: "https://doi.org/10.1007/s10919-004-0887-x",
    },
  ],
  whyItWorks:
    "Dynamic facial experiments by Krumhuber and Kappas (2005) and Krumhuber et al. (2007) show that the timing and natural unfolding of a smile shape how genuine and trustworthy a person appears, compared with a frozen or instantaneous grin. Taking half a second to meet someone's eyes before your smile blooms signals that the warmth is a real response to recognising them, rather than a customer-service mask worn for the furniture. Keep that beat brief—about half a second to one second—because staring blankly for three seconds reads as cold or odd.",
  whatItIsNot: [
    "It is not staring deadpan for three seconds to test someone or build drama.",
    "It is not plastering on a flight-attendant grin before you have even looked at their face.",
    "It is not smiling when someone is delivering bad news or looking upset.",
    "It is not forcing a big toothy grin when a relaxed half-smile fits better.",
    "It is not a rule that everyone should smile all the time, since some people have a quieter, more serious natural face.",
  ],
  overview: {
    coreFormula: [
      "Relaxed neutral face as you approach + meet their eyes for half a second + let a real smile unfold toward your eyes + greet warmly.",
      'Everyday: "Morning, how are you going?" (look first, then smile as you speak)',
      'Catch-up: "There you are, glad you made it." (half-second recognition, warm smile)',
      'If distracted: "Didn\'t mean to look blank, took me a sec to place where I knew you from."',
    ],
    minimumViableMove:
      "Look at them for half a second before smiling, so the warmth feels genuinely for them.",
    impact: "Medium",
    difficulty: "Easy",
    misuse:
      "Over-delaying into a stone-faced stare, or using a big polished smile to mask irritation or bad news.",
    bestFor: [
      "Greeting someone new at work, a dinner, or a networking event.",
      "Catching a friend's eye across a café or pub table.",
      "Turning your video camera on at the start of an online call.",
      "Breaking the habit of flashing a nervous automatic grin at everyone.",
      "Greeting hospitality staff, receptionists, and neighbours like real people.",
      "Opening your front door to a visitor or a delivery.",
    ],
  },
  notFor: [
    "Someone approaches you looking upset, rattled, or bearing bad news (use sober warmth instead).",
    "Crowded rush where you are squeezing past strangers and a quick nod is enough.",
    "When a delay over one second would look like you forgot who they are or are judging them.",
    "High-conflict moments where smiling reads as smug or dismissive.",
    "A formal moment where the tone is serious, such as hearing a tough decision, where a steady face fits better.",
    "A quick passing nod in a corridor, where a half-second look would feel like a stare.",
  ],
  phraseBank: [
    {
      id: "quick",
      label: "Quick",
      tag: "Brief everyday greetings",
      tone: "Quick",
      phrases: [
        "Hey, good to see you.",
        "Morning, how are you going?",
        "Nice to finally meet you.",
        "Hey, how's your morning?",
        "Good to catch you.",
        "Afternoon, how's it going?",
        "Hey you, how's the week treating you?",
        "Oh, hello, good to see you.",
      ],
    },
    {
      id: "warm",
      label: "Warm",
      tag: "Personal recognition",
      tone: "Warm",
      phrases: [
        "Oh hey, I didn't see you come in.",
        "There you are, glad you made it.",
        "Hey, how's your week been?",
        "Lovely to see you again.",
        "Look who it is, grab a seat.",
        "So good to catch up properly.",
        "Well hello, it's been ages.",
        "I was hoping you'd be here tonight.",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Clients, colleagues, and calls",
      tone: "Professional",
      phrases: [
        "Good morning, thanks for making the time.",
        "Nice to meet you properly.",
        "Thanks for hopping on the call.",
        "Good to put a face to the emails.",
        "Welcome in, thanks for coming over.",
        "Morning all, good to see everyone.",
        "Good to see you again, thanks for coming in.",
        "Welcome, please come through.",
      ],
    },
    {
      id: "direct",
      label: "Direct",
      tag: "Simple, clear introductions",
      tone: "Direct",
      phrases: [
        "Hi, I'm Sam, good to meet you.",
        "Thanks for coming over.",
        "Hey, I'm Alex, I work on the design side.",
        "Good to meet you, shall we grab that table?",
        "Hi, I'm Jordan, nice to meet you.",
        "Hi, I'm Lee, I'll be running the session.",
        "Hello, I'm from the accounts team, good to meet you.",
      ],
    },
    {
      id: "repair",
      label: "Repair",
      tag: "If your resting face looked serious or slow",
      tone: "Repair",
      phrases: [
        "Sorry, I had my serious thinking face on there.",
        "Didn't mean to look blank, took me a sec to place where I knew you from.",
        "Excuse my concentration face, good to see you.",
        "Took me a second to switch out of work brain, hey.",
        "Sorry, was miles away in thought there. How are you going?",
        "Sorry, I was somewhere else for a second. Lovely to see you.",
        "Apologies for the blank look, I was reading a message.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes",
      tag: "Interviews, panels, and introductions",
      tone: "High-stakes",
      phrases: [
        "Thank you for having me in today.",
        "Good afternoon, appreciate you making the time.",
        "Nice to meet the whole panel today.",
        "Good to see you again, thanks for setting this up.",
        "Appreciate the warm welcome.",
        "Good morning, I'm glad we could all meet.",
        "Thanks for the opportunity to be here today.",
      ],
    },
    {
      id: "service-casual",
      label: "Everyday / hospitality",
      tag: "Baristas, neighbours, and counters",
      tone: "Quick",
      phrases: [
        "Morning, how's your day shaping up?",
        "Hey, busy morning in here?",
        "Afternoon, could I grab a flat white when you're ready, thanks.",
        "Thanks very much, have a good arvo.",
        "Hey neighbour, lovely weather for it.",
        "Morning, how's the day treating you?",
        "Thanks, mate, have a good one.",
      ],
    },
    {
      id: "family-friends",
      label: "Family and friends",
      tag: "Greeting people you love",
      tone: "Warm",
      phrases: [
        "Hey Dad, look at you, come in.",
        "There's my favourite cousin.",
        "Hey, you made it, I was just about to ring.",
        "Oh, you've had a haircut, it looks great.",
        "Come here, it's been too long.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "You realise you pasted on a grin before looking at them",
      action:
        "Let your face relax for a beat, meet their eyes warmly, and greet cleanly.",
      phrase: "Good to see you properly, how's your week been?",
    },
    {
      condition: "Your neutral pause lasted a bit long and they look unsure",
      action: "Smile warmly straight away and name your distraction lightly.",
      phrase: "Sorry, I had my serious thinking face on there.",
    },
    {
      condition: "They approach looking stressed, flat, or upset",
      action: "Skip the smile completely and match with calm, sober warmth.",
      phrase: "Hey, rough morning? Come sit down.",
    },
    {
      condition: "You are stepping onto a video call",
      action:
        "Look at the camera lens for half a second as video connects, then smile.",
      phrase: "Morning, thanks for hopping on the call.",
    },
    {
      condition: "A friend you haven't seen for months walks in",
      action:
        "Let your face open as you recognise them, then step forward and greet them.",
      phrase: "There you are, it's been far too long.",
    },
    {
      condition: "You are greeting a group, not one person",
      action:
        "Meet one pair of eyes, let the smile settle, then sweep gently across the group.",
      phrase: "Morning all, good to see everyone.",
    },
  ],
  ladder: [
    {
      weak: "Fixed hospitality grin beamed identically at the doorway, coat rack, and guest.",
      better: "Quick automatic smile as you turn around.",
      best: '"Hi, I\'m Alex, good to meet you."',
    },
    {
      weak: "Walks past barista staring at phone, mumbles order without looking up.",
      better: "Quick polite nod while tapping card.",
      best: '"Morning, how\'s your day shaping up?"',
    },
    {
      weak: "Blank stare for three seconds before greeting, making them wonder if you're annoyed.",
      better: "Instant tight grin from nervousness.",
      best: '"There you are, glad you made it."',
    },
    {
      weak: "A wide smile locked on while scrolling through your phone.",
      better: '"Hi there." (smiling, glancing up)',
      best: '"Hi, good to see you again, how was the weekend?"',
    },
  ],
  scenarios: [
    {
      situation: "Meeting someone at a networking event",
      move: "Keep your face relaxed as you walk over, meet their eyes for half a second, then smile as you introduce yourself.",
      phrase: "Hi, I'm Sam, good to meet you.",
    },
    {
      situation: "Spotting a friend arriving at a café",
      move: "Look straight at them for half a beat in quiet recognition before letting the smile spread.",
      phrase: "There you are, glad you made it.",
    },
    {
      situation: "Starting a video call",
      move: "Look at the lens, pause half a beat as everyone lands, then smile and greet.",
      phrase: "Good morning, thanks for making the time.",
    },
    {
      situation: "Walking into a room while lost in thought",
      move: "If your resting face looked serious for a second, acknowledge it lightly as you smile.",
      phrase: "Sorry, I had my serious thinking face on there.",
    },
    {
      situation: "Ordering coffee on a busy morning",
      move: "Look up from your phone, meet the barista's eyes for half a beat, then smile easily.",
      phrase: "Morning, how's your day shaping up?",
    },
    {
      situation: "Passing a neighbour on the street",
      move: "Look up from your phone, hold their eyes for half a beat, then smile and say g'day.",
      phrase: "Morning, how's the garden coming along?",
    },
  ],
  calibration: {
    working: [
      "The other person's shoulders drop and they smile back genuinely.",
      "Greetings feel personal rather than brisk or transactional.",
      "You feel less need to keep grinning nervously through the whole chat.",
      "People return your smile with a real one instead of a polite flicker.",
      "Your cheeks stop aching after a long social event, because you are not holding a fixed grin.",
      "Introductions feel less rehearsed because you are reacting to the person instead of performing.",
    ],
    adjust: [
      "They look hesitant in the first second: shorten the delay to a fraction of a second.",
      "Your smile feels tight around your jaw: drop your shoulders and use a smaller, softer smile.",
      "The topic is heavy or sad: keep your face warm and steady without forcing a smile.",
      "Your face looks flat after the beat: bring the smile in a fraction earlier and let your eyebrows lift slightly.",
      "You forget to smile at all: set a simple cue, such as the moment you say their name.",
      "You are wearing a mask or glasses and the smile is hidden: let your eyes crinkle and put the smile in your voice (TC118).",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Catch the autopilot grin",
      task: "Notice three times today when you flash an automatic polite smile before you have even really looked at the person.",
    },
    {
      day: "Day 2",
      title: "Half-second at the counter",
      task: "At two cafés or shops today, look at the staff member for half a beat first, then let a real smile arrive.",
    },
    {
      day: "Day 3",
      title: "Mirror check for timing",
      task: "Practise keeping a relaxed neutral face, holding eye contact for half a second, then letting a gentle smile reach your eyes within one second.",
    },
    {
      day: "Day 4",
      title: "Name and smile",
      task: "Pair a delayed smile with your own name introduction twice today in work or social rooms.",
    },
    {
      day: "Day 5",
      title: "Video call connection",
      task: "On two calls today, look straight at the camera for half a second before smiling and greeting.",
    },
    {
      day: "Day 6",
      title: "Know when to skip it",
      task: "Notice if anyone walks up stressed or tired today; hold soft attentive eyes instead of beaming a cheerful smile.",
    },
    {
      day: "Day 7",
      title: "Review warmth vs speed",
      task: "Notice how a half-second recognition beat makes even a 10-second hallway hello feel warmer.",
    },
  ],
  checklist: [
    "Did I look at the person before smiling, rather than walking in with a pasted-on grin?",
    "Was the beat brief (around half a second) rather than an awkward cold stare?",
    "Did the smile reach my eyes naturally rather than staying tight on my mouth?",
    "Did I skip the smile when someone brought serious or bad news?",
    "Did I let the smile fade naturally instead of holding it frozen?",
    "Did I match the size of my smile to the moment?",
  ],
  example: {
    without: [
      "(You walk into a networking event with a fixed, identical grin aimed at the doorway, the coat rack, and the next person you meet.)",
      'You: "Hi! Great to meet you!"',
      "Why it's weak: the smile was already on before you saw them, so it reads like sales polish rather than genuine warmth.",
    ],
    with: [
      "(You walk up with a relaxed face, meet their eyes for half a second, then let an easy smile spread as you speak.)",
      'You: "Hi, I\'m Alex, good to meet you."',
      'Other person: "Oh hey! Nice to meet you too, have you been here long?"',
      "Why this works: the smile arrives because you saw them, making the welcome feel real and personal.",
    ],
    note: "Half a second of real recognition turns an ordinary greeting into genuine warmth.",
  },
  influencePayoff: {
    feeling: '"They lit up when they actually saw me."',
    principle:
      "A dynamically unfolding smile timed to eye contact signals genuine personal regard rather than polite autopilot.",
    gains: [
      "First greetings feel noticeably warmer without extra words.",
      "Cuts the nervous, constant customer-service grin.",
      "Works just as well with baristas and neighbours as with senior colleagues.",
    ],
    whyMostFail: [
      "They pause too long with a blank stare that reads as suspicious.",
      "They force a huge toothy grin instead of a natural relaxed smile.",
      "They smile through bad news when sober warmth fits better.",
    ],
  },
  fieldTip: {
    headline: "See them first, then smile.",
    body: "An instant grin looks like it was meant for anyone. Looking at someone for half a second before your smile arrives makes it unmistakably for them.",
    example:
      'Relaxed face -> meet eyes for half a second -> easy smile: "Hey, good to see you."',
    dont: "Don't hold a blank stare for three seconds.",
    do: "Keep the beat under one second so it feels like natural recognition.",
  },
  method: [
    {
      step: "1",
      title: "Keep your face relaxed on approach",
      body: "Drop your jaw slightly so you are not walking across the room wearing a frozen smile.",
    },
    {
      step: "2",
      title: "Meet their eyes for half a second",
      body: "Pause for a fraction of a second in quiet recognition as your eyes meet.",
      examples: [
        {
          label: "Cue",
          text: "Eye contact first, smile second.",
        },
      ],
    },
    {
      step: "3",
      title: "Let a natural smile arrive and greet",
      body: "Let the smile reach your eyes easily as you deliver a short, warm greeting.",
      examples: [
        {
          label: "Warm",
          text: '"There you are, glad you made it."',
        },
      ],
    },
    {
      step: "4",
      title: "Match the size to the moment",
      body: "Use a small smile for colleagues and a bigger one for close friends. Let it ease off as you start talking.",
    },
    {
      step: "5",
      title: "Check it landed",
      body: "Look for a returning smile or a loosening in their shoulders. If they look unsure, shorten the pause next time.",
    },
  ],
  liveThreadClues: [
    "You are walking up to greet someone new at an event or meeting.",
    "You are about to turn your camera on at the start of a video call.",
    "You catch yourself beaming a nervous grin before even making eye contact.",
    "Someone catches your eye across a dinner table or café.",
    "You are about to open the door to a visitor or a delivery.",
    "You notice you smile automatically whenever you feel nervous.",
  ],
  depthDial: [
    {
      depth: "Micro-beat (~0.5s)",
      useWhen: "Everyday hallway, barista, or colleague greeting",
      phrase: '"Morning, how are you going?"',
    },
    {
      depth: "Warm recognition (~1s)",
      useWhen:
        "Catching up with a friend or meeting someone you've been keen to talk to",
      phrase: '"There you are, glad you made it."',
    },
    {
      depth: "Sober / neutral",
      useWhen: "Someone arrives upset, flat, or with serious news",
      phrase: '"Hey, rough morning? Come sit down."',
    },
    {
      depth: "Group arrival",
      useWhen: "Greeting several people at once, such as at a team lunch",
      phrase: '"Hey everyone, glad you could make it."',
    },
  ],
  commonMistakes: [
    {
      mistake: "Too long a blank stare",
      soundsLike: "Three seconds of stone-faced looking before smiling.",
      better: "Keep the recognition beat around half a second.",
    },
    {
      mistake: "Pre-loaded hospitality grin",
      soundsLike:
        "Smiling identically before you've even looked at their face.",
      better: "Relax your mouth until your eyes meet theirs.",
    },
    {
      mistake: "Smiling during bad news",
      soundsLike: "Bright smile while someone says their week fell apart.",
      better: "Drop the smile and offer calm, sober attention.",
    },
    {
      mistake: "Smiling with only the mouth",
      soundsLike: "A tight, fixed smile while the eyes stay flat.",
      better: "Look at them first so the smile reaches your eyes.",
    },
    {
      mistake: "Holding the smile too long",
      soundsLike:
        "A frozen grin that stays on after they have finished speaking.",
      better: "Let it ease off naturally once the greeting is done.",
    },
    {
      mistake: "Skipping the beat on video",
      soundsLike: "Unmuting with a grin already on before anyone has appeared.",
      better: "Look at the lens, wait half a beat, then smile as faces appear.",
    },
    {
      mistake: "Over-smiling to cover nerves",
      soundsLike:
        "Beaming constantly and laughing at everything to fill the gap.",
      better: "Take one slow breath and use a smaller, steadier smile.",
    },
  ],
  recoveryPhrases: [
    "Sorry, I had my serious thinking face on there.",
    "Didn't mean to look blank, took me a sec to place where I knew you from.",
    "Excuse my concentration face, good to see you.",
    "Took me a second to switch out of work brain, hey.",
    "Sorry, was miles away in thought there. How are you going?",
    "Sorry, I was away with the fairies for a second. Good to see you.",
    "I'm a bit slow this morning, but lovely to see you.",
  ],
  bestRecoveryLine: "Sorry, I had my serious thinking face on there.",
  chains: [
    {
      label: "First impression",
      sequence:
        "Arrival presence, warm eye contact, delayed smile, then downward inflection",
      example: [
        '"Hi, I\'m Sam, good to meet you."',
        '"Lovely spot you\'ve picked here."',
      ],
    },
    {
      label: "Hosting a huddle",
      sequence: "Open group stance, delayed smile, then warm introduction",
      example: [
        '"There you are, come grab a spot."',
        '"Have you met Priya? She\'s just moved down from Brisbane."',
      ],
    },
    {
      label: "Warm welcome at home",
      sequence: "Delayed smile, then specific appreciation",
      example: [
        '"There you are, glad you made it."',
        '"Thanks for coming all this way."',
      ],
    },
    {
      label: "Team lunch",
      sequence: "Delayed smile, then name and detail memory",
      example: ['"Hey Sam, good to see you again."', '"How did the move go?"'],
    },
  ],
  relatedTechniques: [
    {
      id: "TC112",
      reason:
        "TC112 Warm eye contact gives the delayed smile its anchor: soft eye recognition first, then the smile.",
    },
    {
      id: "TC111",
      reason:
        "TC111 Arrival presence settles your rush at the door so your face is relaxed enough for a natural smile.",
    },
    {
      id: "TC024",
      reason:
        "TC024 Warm opening pairs naturally with a delayed smile to start conversations with low pressure.",
    },
    {
      id: "TC010",
      reason:
        "TC010 Warm presence is the full unhurried manner that carries forward once the greeting has landed.",
    },
    {
      id: "TC118",
      reason:
        "TC118 Warm vocal resonance puts the smile into your voice, so a video or phone greeting still sounds warm.",
    },
    {
      id: "TC032",
      reason:
        "TC032 Name and detail memory gives your recognition beat something specific to follow it.",
    },
  ],
};
