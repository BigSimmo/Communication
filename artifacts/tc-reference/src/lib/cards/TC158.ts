import type { CardData } from "../card-types";

export const TC158: CardData = {
  id: "TC158",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC158/TC158_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC158/TC158_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC158/TC158_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC158/TC158_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC158/TC158_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Kardas, Kumar & Epley (2022), Overly shallow? Miscalibrated expectations create a barrier to deeper conversation (JPSP)",
      url: "https://doi.org/10.1037/pspa0000281",
    },
    {
      label:
        "Epley & Schroeder (2014), Mistakenly seeking solitude (JEP: General)",
      url: "https://doi.org/10.1037/a0037323",
    },
  ],
  whyItWorks:
    "Lively everyday openers replace dead-end autopilot lines like 'Busy week?' or 'What do you do?' with grounded, low-pressure prompts that are actually fun to answer. Research by Epley and Schroeder (2014) and Kardas, Kumar and Epley (2022) shows that people repeatedly underestimate how pleasant ordinary social chats feel when they skip stiff small talk for real curiosity. A good everyday opener gives the other person easy grip without putting them under an exam or forcing instant intimacy.",
  whatItIsNot: [
    "Not weird interview icebreakers like 'If you were a kitchen appliance, what would you be?'",
    "Not prying straight into deep trauma or heavy personal questions at a sausage sizzle.",
    "Not mocking standard greetings. A warm hello still comes first.",
    "Not a monologue where you fire three rapid questions before they finish one answer.",
    "Not the same as TC024 (warming up before a purposeful talk) or TC036 (neutral shared-scene opener).",
  ],
  overview: {
    coreFormula: [
      "Greet warmly first with a normal hello.",
      "Trade one tired small-talk habit for a concrete, lively angle.",
      "Keep the stakes light so they can pick a tiny or big answer.",
      "Follow whatever detail lights them up rather than sticking to a script.",
    ],
    minimumViableMove:
      "Skip autopilot small talk and ask one grounded, lively question that is fun to answer.",
    impact: "High",
    difficulty: "Easy",
    misuse:
      "Using quirky gimmick questions that feel rehearsed, firing openers back-to-back without listening to the answer, or asking heavy deep-dive questions when someone only wants light social ease.",
    bestFor: [
      "Parties, barbecues, weddings, and community clubs",
      "First five minutes before a meeting starts",
      "Breaking out of 'Good thanks, busy week, you?' loops with regular acquaintances",
      "Morning coffee chats, dog-park encounters, and lift rides",
      "Recharging a familiar dinner table when everyone sounds tired",
    ],
  },
  notFor: [
    "Someone clearly signals they are rushing, stressed, or not up for chatting",
    "A serious or sad occasion where playful questions feel tone-deaf",
    "When the other person already started talking about something pressing",
    "Overcomplicating a two-second hello while passing in a corridor",
    "Treating every social moment like a podcast interview",
  ],
  phraseBank: [
    {
      id: "quick-lively",
      label: "Quick everyday swaps",
      tag: "Beat 'Busy week?'",
      tone: "Quick",
      phrases: [
        "What has been the highlight of your week so far?",
        "How do you know the hosts, or did you just follow the food?",
        "What is keeping you busy outside of work at the moment?",
        "Have you read or watched anything decent lately? I am out of ideas.",
        "Long week, or actually a decent one?",
        "Any fun plans coming up this weekend, or pure couch time?",
      ],
    },
    {
      id: "warm-social",
      label: "Warm social settings",
      tag: "Dinners, drinks, parties",
      tone: "Warm",
      phrases: [
        "What has been the best bit of your month so far?",
        "Are you local around here, or did you have to battle traffic to get in?",
        "Have you stumbled across any great cafes near here lately?",
        "What is something small that made your week unexpectedly better?",
        "If you had a totally free Saturday tomorrow, where would you head?",
        "What brought a smile to your face this week, work or otherwise?",
      ],
    },
    {
      id: "work-light",
      label: "Pre-meeting & workplace",
      tag: "Warm, grounded, professional",
      tone: "Professional",
      phrases: [
        "Before we dive into the agenda, did anyone get up to anything fun on the weekend?",
        "What is the most interesting thing sitting on your desk this week?",
        "How did that trip to Hobart go in the end?",
        "What are you looking forward to once Friday rolls around?",
        "Is this your quiet morning or straight into back-to-back calls?",
        "Have you found a good lunch spot near the new office yet?",
      ],
    },
    {
      id: "direct-curious",
      label: "Direct playful options",
      tag: "Give two easy grips",
      tone: "Direct",
      phrases: [
        "Give me one high point from the week, big or tiny.",
        "Are you here for the people or mostly the cheese board?",
        "What is everyone obsessed with at the moment that I completely missed?",
        "Did anything genuinely surprise you this week?",
        "What is your current go-to coffee or tea order when you need a reset?",
      ],
    },
    {
      id: "high-stakes-ease",
      label: "Unfamiliar rooms",
      tag: "Warm up tense networking",
      tone: "High-stakes",
      phrases: [
        "What made you decide to come along to tonight's session?",
        "I am trying to skip the usual 'what do you do' loop. What have you enjoyed working on lately?",
        "Have you met many people here yet, or are you scoping out the room like me?",
        "What is the best thing you have heard from someone here tonight?",
        "How did you first get into this area in the first place?",
      ],
    },
    {
      id: "repair-flat",
      label: "If an opener misses",
      tag: "Keep it easy and natural",
      tone: "Repair",
      phrases: [
        "Haha, ignore the random question, it has been a long afternoon. How is your day actually going?",
        "Fair enough, nothing exciting stands out some weeks. Glad you could make it tonight.",
        "Wait, let me actually pause and say hi properly. Good to see you.",
        "No need to rack your brain. How has the week treated you overall?",
        "Sorry, sounding like a game-show host there. Grabbing a drink?",
      ],
    },
  ],
  decisionTree: [
    {
      condition:
        "Someone asks 'How are you?' and you want to avoid 'Good, busy, you?'",
      action:
        "Answer warmly in one real line, then return one easy lively question.",
      phrase: "What has been the highlight of your week so far?",
    },
    {
      condition: "You are standing near someone new by the snacks at a party",
      action: "Use light shared-scene playfulness with zero pressure.",
      phrase: "How do you know the hosts, or did you just follow the food?",
    },
    {
      condition:
        "You want to ask about their life without making it a job interview",
      action: "Ask about non-work energy or hobbies warmly.",
      phrase: "What is keeping you busy outside of work at the moment?",
    },
    {
      condition:
        "A quiet person gives a brief one-word answer and looks unsure",
      action:
        "Soften to an even simpler choice or share one small recommendation first.",
      phrase:
        "Have you read or watched anything decent lately? I am out of ideas.",
    },
    {
      condition: "Your opener accidentally sounded a bit contrived",
      action: "Laugh lightly at yourself and reset back to normal.",
      phrase:
        "Sorry, sounding like a game-show host there. How has the week treated you overall?",
    },
  ],
  ladder: [
    {
      weak: '"So... what do you do?"',
      better: '"How is work going?"',
      best: '"What is keeping you busy outside of work at the moment?"',
    },
    {
      weak: '"Hey, busy week?"',
      better: '"How was your week?"',
      best: '"What has been the highlight of your week so far?"',
    },
    {
      weak: '"If you could have dinner with anyone dead or alive, who would it be?"',
      better: '"Do you know the hosts?"',
      best: '"How do you know the hosts, or did you just follow the food?"',
    },
  ],
  scenarios: [
    {
      situation: "Grabbing a drink beside someone new at a housewarming",
      move: "Lead with light warmth that invites an easy smile.",
      phrase: "How do you know the hosts, or did you just follow the food?",
    },
    {
      situation: "Waiting two minutes for people to join a video call",
      move: "Open lightly without putting anyone on the spot.",
      phrase:
        "Before we dive into the agenda, did anyone get up to anything fun on the weekend?",
    },
    {
      situation:
        "Catching up with an acquaintance outside school pick-up or gym",
      move: "Swap 'How are things?' for a question with a real anchor.",
      phrase: "Long week, or actually a decent one?",
    },
    {
      situation: "At a mixer where everyone is reciting job titles",
      move: "Invite genuine enthusiasm instead of an elevator pitch.",
      phrase:
        "I am trying to skip the usual 'what do you do' loop. What have you enjoyed working on lately?",
    },
    {
      situation: "Running out of natural topics with a friendly neighbour",
      move: "Trade practical everyday discoveries.",
      phrase:
        "Have you read or watched anything decent lately? I am out of ideas.",
    },
    {
      situation: "Friday afternoon catch-up with a tired friend",
      move: "Ask lightly about small pleasures ahead.",
      phrase: "Any fun plans coming up this weekend, or pure couch time?",
    },
  ],
  calibration: {
    working: [
      "They pause with a small smile instead of spitting out an autopilot line.",
      "Their answer gives you two or three natural follow-up threads.",
      "Both of you laugh or lean in within the first twenty seconds.",
      "They ask a genuine question back right away.",
    ],
    adjust: [
      "They look tired or blank: offer a simple two-option prompt like 'Long week, or decent one?'",
      "You hear yourself sounding overly quirky: drop back to plain everyday warmth.",
      "They give a tiny detail: follow THAT thread instead of asking another unrelated opener.",
      "They seem flat or preoccupied: skip playful prompts and offer calm warmth.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Retire 'Busy week?'",
      task: "Catch how many times 'Busy?' or 'What do you do?' pops up automatically today without changing anything yet.",
    },
    {
      day: "Day 2",
      title: "Pick three go-to lines",
      task: "Memorise three natural openers from the phrase bank that actually sound like your everyday voice.",
    },
    {
      day: "Day 3",
      title: "Use one before coffee or lunch",
      task: "Swap one greeting with a neighbour, barista, or colleague for 'Long week, or actually a decent one?'",
    },
    {
      day: "Day 4",
      title: "Follow the first detail",
      task: "Ask one lively opener, then listen closely and ask a natural follow-up on whatever they mentioned.",
    },
    {
      day: "Day 5",
      title: "Skip the job-title reflex",
      task: "Meet one new person without asking what their job is during the first three minutes.",
    },
    {
      day: "Day 6",
      title: "Use a low-stakes either-or",
      task: "Notice how giving two easy options lowers effort when someone is tired at the end of the day.",
    },
    {
      day: "Day 7",
      title: "Check how it felt",
      task: "Note whether conversations opened faster and felt less draining than polite autopilot small talk.",
    },
  ],
  checklist: [
    "Does this sound like something I would naturally say out loud?",
    "Is it easy and low-stakes for a stranger or tired friend to answer?",
    "Did I avoid weird gimmick or trivia questions?",
    "Did I actually listen and follow their answer instead of firing another opener?",
    "Did I match the mood of the moment?",
  ],
  example: {
    without: [
      'You: "Hey! Busy week?"',
      'Acquaintance: "Yeah, flat out. You?"',
      'You: "Same, crazy busy. Anyway, see you!"',
    ],
    with: [
      'You: "Long week, or actually a decent one?"',
      'Acquaintance: "Actually decent! We tried that new dumpling place on Saturday and it was great."',
      'You: "No way, which dumplings did you rate? I need dinner ideas for Friday."',
    ],
    note: "Trading one autopilot word for a two-option opener immediately hands both people something real and enjoyable to talk about.",
  },
  influencePayoff: {
    feeling: '"Talking to them felt easy and refreshing right from the start."',
    principle:
      "People light up when you give them a pleasant, concrete doorway instead of making them carry stale small talk.",
    gains: [
      "Replaces draining autopilot loops with genuine energy.",
      "Makes first impressions warm, natural, and memorable.",
      "Surfaces real shared interests within thirty seconds.",
      "Turns brief lifts, kitchen chats, and queues into small mood lifts.",
    ],
    whyMostFail: [
      "They default to 'Busy?' or 'What do you do?' out of habit.",
      "They swing to forced, weird icebreaker trivia.",
      "They do not follow up on the answer they just received.",
      "They ask heavy, intense questions before any rapport exists.",
    ],
  },
  fieldTip: {
    headline: "Ask something easy to enjoy answering.",
    body: "Great openers are not clever stunts. They simply invite a real tiny slice of life instead of a one-word status report. Pick one question you genuinely want answered and follow whatever sparks.",
    example: "What has been the highlight of your week so far?",
    dont: '"Busy week?" or "So, what do you do?" on autopilot.',
    do: "Give one grounded, friendly question with an easy grip and follow their reply.",
  },
  method: [
    {
      step: "1",
      title: "Say hello first",
      body: "Give a normal smile and greeting so the opener never lands abruptly out of nowhere.",
    },
    {
      step: "2",
      title: "Read the energy",
      body: "Choose lighter two-option phrasing if they look tired, or curious story phrasing if they seem relaxed.",
    },
    {
      step: "3",
      title: "Drop one concrete prompt",
      body: "Aim at highlights, food, weekend plans, shared surroundings, or recent recommendations.",
    },
    {
      step: "4",
      title: "Stay for the answer",
      body: "Give them room to think for one second without rushing to fill the pause.",
    },
    {
      step: "5",
      title: "Follow the bright spot",
      body: "Pick up the liveliest detail in their reply using conversational threading (TC001).",
    },
  ],
  depthDial: [
    {
      depth: "Light",
      useWhen: "Passing kitchen chat, lift ride, or tired Friday greeting",
      phrase: "Long week, or actually a decent one?",
    },
    {
      depth: "Medium",
      useWhen:
        "Party drinks, casual lunch, or breaking out of polite small talk",
      phrase: "What is keeping you busy outside of work at the moment?",
    },
    {
      depth: "Deep",
      useWhen:
        "Unfamiliar networking or relaxed one-on-one where they have time",
      phrase:
        "I am trying to skip the usual 'what do you do' loop. What have you enjoyed working on lately?",
    },
  ],
  liveThreadClues: [
    "Someone answers 'Good, busy' in flat autopilot.",
    "Two people stand silently by the drinks waiting for a topic.",
    "Every intro at an event starts with job titles and stiff nods.",
    "You realise you have had the exact same surface chat three weeks running.",
  ],
  commonMistakes: [
    {
      mistake: "Podcast-host interrogation",
      soundsLike:
        "Asking four quirky questions in a row without sharing anything yourself.",
      better: "Ask one lively question, listen, and follow their answer.",
    },
    {
      mistake: "Quirky icebreaker gimmicks",
      soundsLike: '"What spirit animal represents your Monday?"',
      better: '"What has been the highlight of your week so far?"',
    },
    {
      mistake: "Skipping the greeting",
      soundsLike:
        "Walking up and firing a random question before saying hello.",
      better: "Smile, say hi, then offer your opener naturally.",
    },
    {
      mistake: "Asking too deep too fast",
      soundsLike: '"What is your biggest fear right now?" at a drinks table.',
      better: '"How do you know the hosts, or did you just follow the food?"',
    },
    {
      mistake: "Ignoring their answer",
      soundsLike: "Waiting for your turn while they answer your question.",
      better: "Follow up on one specific word from what they just said.",
    },
  ],
  recoveryPhrases: [
    "Sorry, sounding like a game-show host there. How has the week treated you overall?",
    "Fair enough, nothing exciting stands out some weeks. Glad you could make it tonight.",
    "Haha, ignore the random question, it has been a long afternoon. How is your day actually going?",
    "No need to rack your brain. Grabbing a coffee?",
    "Wait, let me actually pause and say hi properly. Good to see you.",
  ],
  bestRecoveryLine:
    "No need to rack your brain. How has the week treated you overall?",
  chains: [
    {
      label: "Warm presence, then lively opener",
      sequence:
        "TC113 The delayed smile, then TC158 Lively everyday openers, then TC001 Conversational threading",
      example: [
        "(Pause half a second, smile warmly, make easy eye contact.)",
        '"What has been the highlight of your week so far?"',
      ],
    },
    {
      label: "Open lightly, then remember next day",
      sequence:
        "TC158 Lively everyday openers, then TC159 The effortless next-day follow-up",
      example: [
        '"Have you read or watched anything decent lately? I am out of ideas."',
        '"Great meeting you last night. Here is that book title I mentioned, no need to reply."',
      ],
    },
    {
      label: "Shared scene, then lively turn",
      sequence:
        "TC036 Shared-context opener, then TC158 Lively everyday openers",
      example: [
        '"The snack table is seriously impressive tonight."',
        '"How do you know the hosts, or did you just follow the food?"',
      ],
    },
    {
      label: "Open, then invite a story",
      sequence: "TC158 Lively everyday openers, then TC087 Story invitation",
      example: [
        '"What has been the best bit of your month so far?"',
        '"Oh nice, how did that road trip come together?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC024",
      reason:
        "TC024 warms up a purposeful conversation before a topic or ask. TC158 skips stale small talk purely to spark enjoyable everyday connection.",
    },
    {
      id: "TC036",
      reason:
        "TC036 comments lightly on what you both see right now. TC158 takes the next step with a lively question that invites a fun answer.",
    },
    {
      id: "TC001",
      reason:
        "Once your opener draws a spark, use TC001 to follow the live threads inside their reply.",
    },
    {
      id: "TC113",
      reason:
        "Pairing a warm, unhurried smile (TC113) with a lively opener makes the greeting feel genuinely welcoming.",
    },
    {
      id: "TC159",
      reason:
        "When a lively opener turns into a great chat, follow up effortlessly the next day with TC159.",
    },
  ],
};
