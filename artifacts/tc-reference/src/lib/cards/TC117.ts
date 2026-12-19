import type { CardData } from "../card-types";

export const TC117: CardData = {
  id: "TC117",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC117/TC117_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC117/TC117_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC117/TC117_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC117/TC117_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC117/TC117_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Soliz & Giles (2014), Communication Accommodation Theory meta-analysis (Annals of the ICA)",
      url: "https://doi.org/10.1080/23808985.2014.11679160",
    },
    {
      label: "Chartrand & Bargh (1999), The chameleon effect (JPSP)",
      url: "https://doi.org/10.1037/0022-3514.76.6.893",
    },
    {
      label:
        "Hatfield, Cacioppo & Rapson (1993), Emotional contagion (Curr Dir Psychol Sci)",
      url: "https://doi.org/10.1111/1467-8721.ep10770953",
    },
  ],
  whyItWorks:
    "Communication Accommodation Theory shows that tuning your pace and vocal energy closer to your partner's builds trust and social connection (Soliz & Giles, 2014), while subtle matching supports rapport (Chartrand & Bargh, 1999) and emotional states readily spread between speakers (Hatfield et al., 1993). Reject the mechanical 'mirror every hand twitch' coaching myth, since obvious mimicry feels bizarre and fake. Instead, meet their pace and mood within roughly twenty percent on your first sentence so they feel understood, then gently lead one notch calmer, clearer, or warmer on the next.",
  whatItIsNot: [
    "It is not creepy NLP posture mimicking or copying their hand gestures like a mime.",
    "It is not matching shouting with shouting, panic with panic, or sarcasm with sarcasm.",
    "It is not blasting high-energy 'HIIII!' cheer at someone who is visibly exhausted or flat.",
    "It is not faking excitement you don't feel.",
    "It is not a way to hide your own mood, since you can still be honest about how you feel.",
  ],
  overview: {
    coreFormula: [
      "Read their tempo and mood + meet within twenty percent on line one (never matching hostility or panic) + nudge one notch calmer or warmer on line two.",
      'Tired friend: "Rough arvo? Grab a seat, no rush." (quiet match first, warm ease second)',
      'Panicked call: "I hear how urgent this is, let\'s sort the first step now." (crisp seriousness first, steady steering second)',
      'Flat room: "Quiet room today, let\'s kick off with the quick wins."',
    ],
    minimumViableMove:
      "Meet their pace and mood on the first line, then gently steer the energy where it helps.",
    impact: "High",
    difficulty: "Medium",
    misuse:
      "Over-matching anger or frantic panic, or trying to yank an exhausted room straight to hype on sentence one.",
    bestFor: [
      "Greeting a flat, tired, or shy friend without bowling them over.",
      "Picking up a stressed or rushed phone call and steering it calm.",
      "Waking up a sluggish Monday-morning meeting gently.",
      "Joining an excited friend's good news without sounding deadpan.",
      "Resetting when you realise you walked into a room way too loud or too flat.",
      "Settling a tense family dinner by meeting each person's mood first.",
    ],
  },
  notFor: [
    "Immediate physical danger where crisp, urgent direction is required regardless of mood.",
    "Someone yelling abusively: hold steady calm rather than matching their volume.",
    "Manipulating someone's mood while hiding a bad-faith agenda.",
    "Copying someone's accent, slang, or posture habits artificially.",
    "A group where one loud voice is dominating and matching them would drown out everyone else.",
    "Someone who has asked you for some space and quiet.",
  ],
  phraseBank: [
    {
      id: "quick",
      label: "Quick",
      tag: "Reading the room on line one",
      tone: "Quick",
      phrases: [
        "Hey, long day?",
        "Got it, sounds full-on.",
        "Morning, slow start today?",
        "Sounds like a big morning.",
        "Busy one out there?",
        "Flat out today?",
        "Sounds like a tough one.",
        "Big day ahead?",
      ],
    },
    {
      id: "warm",
      label: "Warm",
      tag: "Meeting tired or upbeat mates cleanly",
      tone: "Warm",
      phrases: [
        "Rough arvo? Grab a seat, no rush.",
        "You sound stoked, tell me everything.",
        "Sounds like a flat week, how are you holding up?",
        "Come sit down, I'll grab you a drink and we can take it easy.",
        "Love seeing you this fired up, what happened?",
        "Long shift? Let's keep tonight easy.",
        "Tell me everything, I'm all ears.",
        "You look like you need a cuppa.",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Urgent calls and quiet rooms",
      tone: "Professional",
      phrases: [
        "I hear how urgent this is, let's sort the first step now.",
        "Quiet room today, let's kick off with the quick wins.",
        "Good energy in here, let's channel it into the timeline.",
        "Got it, this needs sorting today. Here's where we start.",
        "Heavy agenda this morning, let's clear the easy items first.",
        "I see why everyone's keen to get moving, let's lock the order.",
        "Let's start with what's most pressing.",
        "Good to see the energy, let's use it well.",
      ],
    },
    {
      id: "direct",
      label: "Direct",
      tag: "Meeting heat without matching hostility",
      tone: "Direct",
      phrases: [
        "I get why you're fired up. Here's what we can actually fix today.",
        "Sounds full-on, let's narrow it to one decision.",
        "You're right to flag this fast. Let's look at the numbers.",
        "I hear the urgency, let's take the biggest risk first.",
        "Okay, straight to business: what do you need from us?",
        "Let's slow it down and take one thing at a time.",
        "I'm following, what's the first thing you need?",
      ],
    },
    {
      id: "repair",
      label: "Repair",
      tag: "When you misread the room",
      tone: "Repair",
      phrases: [
        "Came in way too bouncy there, didn't read the room. How's things actually going?",
        "Sorry, matched your rush instead of slowing us down.",
        "I sounded flat a second ago, I actually think that's huge news.",
        "Bit too loud for a quiet morning, let me dial it back.",
        "Sorry, let's drop the tempo a notch and look at this calmly.",
        "Sorry, I was miles too chirpy for this. How are you really?",
        "I read that wrong, let me start again.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes",
      tag: "Steadying high-heat moments",
      tone: "High-stakes",
      phrases: [
        "I know this can't wait until Monday. Let's get the facts straight first.",
        "I can hear how much is riding on this. Let's map out the next hour.",
        "We both want this sorted quickly. Here's the calmest path.",
        "Let's not talk past each other, tell me the urgent piece first.",
        "I'm taking this seriously, let's take one step at a time.",
        "I can tell this matters, so let's take it carefully.",
        "Let's keep our voices steady and sort it out.",
      ],
    },
    {
      id: "lifting-quiet",
      label: "Shy / quiet company",
      tag: "Gentle warmth without overwhelming",
      tone: "Warm",
      phrases: [
        "Pretty lively in here, isn't it?",
        "Good to grab a quiet corner away from the noise.",
        "No need to shout over the band, how's your week been?",
        "First time at one of these? Same here.",
        "Easy pace tonight suits me fine.",
        "No rush at all, we can take it slowly.",
        "I'm a bit quiet today too, so we'll be fine.",
      ],
    },
    {
      id: "family-friends",
      label: "Family and friends",
      tag: "Meeting a mood at home",
      tone: "Warm",
      phrases: [
        "You've had a big day, haven't you? Come and sit down.",
        "Wow, that's brilliant news, I'm so happy for you.",
        "Come on in, the kettle's just boiled.",
        "Take a breath, then tell me what happened.",
        "I'll keep the music low, no need to chat.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "They arrive knackered, flat, or low-key",
      action:
        "Drop your volume and tempo to match theirs softly on line one, then bring warm ease.",
      phrase: "Long shift? Let's keep tonight easy.",
    },
    {
      condition: "They call panicked or rushed about a real problem",
      action:
        "Match their seriousness and crisp focus first (not panic), then steer calmer on line two.",
      phrase: "I hear how urgent this is, let's sort the first step now.",
    },
    {
      condition: "They are buzzing with good news",
      action:
        "Lift your tone warmly to meet them so you don't accidentally rain on their parade.",
      phrase: "You sound stoked, tell me everything.",
    },
    {
      condition:
        "You realise you barged in way too loud or cheerful for their mood",
      action:
        "Catch it straight away with light humour and settle to their speed.",
      phrase:
        "Came in way too bouncy there, didn't read the room. How's things actually going?",
    },
    {
      condition: "They are angry and raising their voice",
      action:
        "Acknowledge the seriousness firmly without matching volume, then use TC031.",
      phrase:
        "I get why you're fired up. Here's what we can actually fix today.",
    },
    {
      condition: "They are short with you after a long day",
      action:
        "Keep your voice low and brief, offer something small, and don't push chatter.",
      phrase: "Long day? I'll put the kettle on.",
    },
    {
      condition: "The room is buzzing and you feel flat",
      action:
        "Lift a notch to meet them, share one genuine comment, then settle into your own pace.",
      phrase: "Love the energy in here, what's the news?",
    },
  ],
  ladder: [
    {
      weak: '"HEYYY! Mate, awesome Friday, what\'s the plan tonight?!" (at an exhausted friend)',
      better: '"Hey! Tough day? Anyway, ready for a drink?"',
      best: '"Rough arvo? Grab a seat, no rush."',
    },
    {
      weak: '"Calm down, relax, it\'s not that big a deal." (dismissing an urgent caller)',
      better: '"Okay, slow down and tell me what happened."',
      best: '"I hear how urgent this is, let\'s sort the first step now."',
    },
    {
      weak: "Mimicking every arm cross and head tilt visibly.",
      better: "Matching tempo naturally while keeping own posture.",
      best: '"Quiet room today, let\'s kick off with the quick wins."',
    },
    {
      weak: '"Cheer up, it\'s Friday!" (to someone who looks flat)',
      better: '"Hey, you okay? It\'s been a long week."',
      best: '"Long week? Let\'s keep tonight low-key."',
    },
  ],
  scenarios: [
    {
      situation: "A mate walks in wrecked after a hard shift",
      move: "Lower your volume and pace to match their tiredness on line one, then offer easy comfort.",
      phrase: "Come sit down, I'll grab you a drink and we can take it easy.",
    },
    {
      situation: "A colleague rings in a flap about an urgent snag",
      move: "Match their crisp focus on the first line so they feel heard, then steady the rhythm on the next.",
      phrase: "I hear how urgent this is, let's sort the first step now.",
    },
    {
      situation: "Opening a flat 9am Monday meeting",
      move: "Acknowledge the quiet energy lightly without fake rah-rah cheer, then gently build momentum.",
      phrase: "Quiet room today, let's kick off with the quick wins.",
    },
    {
      situation: "Chatting to someone quiet and shy at a gathering",
      move: "Keep your voice gentle and unhurried instead of bombarding them with party volume.",
      phrase: "Good to grab a quiet corner away from the noise.",
    },
    {
      situation: "Realising you walked in way too loud for the room",
      move: "Drop your shoulders, grin lightly, and reset to their level.",
      phrase:
        "Came in way too bouncy there, didn't read the room. How's things actually going?",
    },
    {
      situation: "Meeting a friend who has just got great news",
      move: "Lift your pace and warmth to match theirs on line one, then let them tell the story.",
      phrase: "That's brilliant, tell me everything.",
    },
  ],
  calibration: {
    working: [
      "The other person relaxes visibly on your second sentence instead of bracing.",
      "Stressed callers slow down to match your steadier second line.",
      "Quiet people talk more because you didn't overwhelm them on entry.",
      "The other person's pace slows or lifts to meet yours on the next sentence.",
      "Conversations reach the real topic in fewer lines because nobody is bracing.",
      "Friends say you always seem to know what sort of day they've had.",
    ],
    adjust: [
      "They pull back when you match: you overshot or looked like you were mimicking gestures.",
      "You got pulled into their panic and both started rushing: reset with TC031 on line two.",
      "You stayed flat too long and never led upward: bring a touch of clarity or warmth once rapport lands.",
      "They don't lighten up after your second line: stay with their level a little longer before steering.",
      "You feel like you're acting: match only the tempo and warmth, not every mannerism.",
      "A big group has many moods: match the person you're speaking to, then ease the whole table with a calm, warm tone.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Rate the room first",
      task: "In three conversations today, notice the other person's speed and mood on a 1 to 10 scale before speaking your first sentence.",
    },
    {
      day: "Day 2",
      title: "Dial down for tired company",
      task: "Meet one tired or flat person at their softer tempo first instead of hitting them with bright morning energy.",
    },
    {
      day: "Day 3",
      title: "Meet urgency, then steady",
      task: "If someone brings an urgent problem today, match crispness on line one ('Got it, urgent') and steer calmer on line two.",
    },
    {
      day: "Day 4",
      title: "Lift a flat group gently",
      task: "In a sluggish meeting or dinner, start grounded and add one notch of clarity and warmth on your second line.",
    },
    {
      day: "Day 5",
      title: "Match enthusiasm without faking",
      task: "When someone shares a win today, let your tone lift genuinely to meet theirs instead of replying flatly.",
    },
    {
      day: "Day 6",
      title: "Catch a misread",
      task: "Notice one moment where your energy clashed with the room and adjust smoothly on the very next turn.",
    },
    {
      day: "Day 7",
      title: "Two-step check",
      task: "Review the week: did meeting first make leading easier than trying to drag someone to your mood straight away?",
    },
  ],
  checklist: [
    "Did I read their pace and mood before opening at my default speed?",
    "Did I match their vocal tempo and seriousness rather than copying body movements mechanically?",
    "Did I avoid matching anger or panic?",
    "Did I gently lead the energy where it actually helped once rapport landed?",
    "Did I match the person in front of me rather than the loudest person in the room?",
    "Did I stop matching and start leading once they relaxed?",
  ],
  example: {
    without: [
      "(Friend walks through the door wrecked after a double shift.)",
      'You (volume 10): "HEYYY! Mate, awesome Friday, what\'s the plan tonight?!"',
      'Friend: "Honestly I just want to go home to bed."',
      "Why it's weak: mismatched hype makes an exhausted person feel completely unread.",
    ],
    with: [
      'You (quiet, easy pace): "Long shift? You look wrecked."',
      'Friend: "Yeah, absolute slog since six this morning."',
      'You (gentle lift): "Come sit down, I\'ll grab you a drink and we can take it easy."',
      "Why this works: meeting them where they are earns trust in five seconds, making the gentle shift toward relaxing together effortless.",
    ],
    note: "Trying to yank someone from level 2 to level 9 in one sentence creates friction; meeting at level 3 and walking to 5 feels natural.",
  },
  influencePayoff: {
    feeling:
      '"They just got what kind of day I was having without me explaining."',
    principle:
      "Meeting a partner's pace and tone first signals attunement, which gives you credibility to gently steady or lift the room next.",
    gains: [
      "Prevents accidental mismatches that make friends or colleagues shut down.",
      "Calms panicked callers faster than saying 'Calm down.'",
      "Lifts quiet rooms without looking like a forced cheerleader.",
    ],
    whyMostFail: [
      "They use one static personality setting regardless of who walks in.",
      "They tell stressed people to 'calm down' instead of matching seriousness first.",
      "They try literal gesture mirroring and look awkward.",
    ],
  },
  fieldTip: {
    headline: "Meet their gear first, then shift one notch.",
    body: "Match their tempo and mood within twenty percent on your very first line (never matching anger or panic), then steer one notch calmer, clearer, or warmer on the next.",
    example:
      'Line 1 (match): "I hear how urgent this is." Line 2 (lead): "Let\'s sort the first step now."',
    dont: "Don't mimic postures like a robot or yell back at an angry speaker.",
    do: "Tune vocal speed and mood on line one, then lead gently on line two.",
  },
  method: [
    {
      step: "1",
      title: "Notice their pace and mood",
      body: "Spend one second observing whether they are rushed, flat, excited, shy, or stressed.",
    },
    {
      step: "2",
      title: "Meet within twenty percent on line one",
      body: "Adjust your vocal pace and warmth to acknowledge where they are, while keeping hostility or panic out.",
      examples: [
        {
          label: "Match tired",
          text: '"Rough arvo? Grab a seat, no rush."',
        },
        {
          label: "Match urgent",
          text: '"I hear how urgent this is."',
        },
      ],
    },
    {
      step: "3",
      title: "Steer one notch where it helps",
      body: "Once they feel heard, shift gently calmer, warmer, or more focused on your second and third lines.",
      examples: [
        {
          label: "Lead calm",
          text: '"Let\'s sort the first step now."',
        },
      ],
    },
    {
      step: "4",
      title: "Check how they respond",
      body: "Notice whether their pace, shoulders and answers ease. If they tense, drop back and match them for another sentence.",
    },
    {
      step: "5",
      title: "Hold the lead lightly",
      body: "Once they have relaxed, keep your own energy steady and let them set the pace for the rest of the chat.",
    },
  ],
  liveThreadClues: [
    "A tired or flat friend walks in while you are buzzing with energy.",
    "Someone calls you breathless and stressed about an urgent snag.",
    "A Monday-morning room feels flat and sluggish.",
    "You realise you came in way too loud for a quiet space.",
    "Your friend's replies are one word and quiet while you are in a chatty mood.",
    "You have just joined a lively table and feel a step behind the mood.",
  ],
  depthDial: [
    {
      depth: "Dial down to meet",
      useWhen: "They are tired, flat, shy, or subdued",
      phrase: '"Rough arvo? Grab a seat, no rush."',
    },
    {
      depth: "Meet urgency, steer calm",
      useWhen: "They are stressed, rushed, or wound up",
      phrase: '"I hear how urgent this is, let\'s sort the first step now."',
    },
    {
      depth: "Lift gently",
      useWhen: "Flat meeting or quiet dinner table",
      phrase: '"Quiet room today, let\'s kick off with the quick wins."',
    },
    {
      depth: "Match and share joy",
      useWhen: "Good news, celebrations or shared excitement",
      phrase: '"That\'s brilliant, tell me everything."',
    },
  ],
  commonMistakes: [
    {
      mistake: "Mechanical posture mimicry",
      soundsLike: "Copying every arm fold and head tilt like a shadow.",
      better: "Match vocal tempo and emotional weight, not body poses.",
    },
    {
      mistake: "Matching anger or panic",
      soundsLike: "Raising your voice because they raised theirs.",
      better: "Match seriousness and focus, never hostility.",
    },
    {
      mistake: "Hype clash",
      soundsLike: "Shouting 'HAPPY FRIDAY!' at someone who barely slept.",
      better: "Meet quietly first, then bring gentle ease.",
    },
    {
      mistake: "Fake enthusiasm",
      soundsLike:
        "A bright, over-the-top that's amazing when you actually feel flat.",
      better: "Use a warmer but honest tone, such as that's great to hear.",
    },
    {
      mistake: "Matching and never leading",
      soundsLike: "Sinking into their gloom for the whole chat.",
      better: "Meet them first, then nudge one step calmer or warmer.",
    },
    {
      mistake: "Missing a mood shift",
      soundsLike: "Carrying on at the same pace after they have gone quiet.",
      better: "Notice the change and soften your pace.",
    },
    {
      mistake: "Comparing your day to theirs",
      soundsLike: '"You think that\'s bad? You should have seen mine."',
      better: "Meet their mood first, then ask about their day.",
    },
  ],
  recoveryPhrases: [
    "Came in way too bouncy there, didn't read the room. How's things actually going?",
    "Sorry, matched your rush instead of slowing us down.",
    "I sounded flat a second ago, I actually think that's huge news.",
    "Bit too loud for a quiet morning, let me dial it back.",
    "Sorry, let's drop the tempo a notch and look at this calmly.",
    "Let me turn the volume down, I can tell it's been a big one.",
    "I got ahead of you there, and I'm happy to slow down.",
  ],
  bestRecoveryLine:
    "Came in way too bouncy there, didn't read the room. How's things actually going?",
  chains: [
    {
      label: "Calming an urgent call",
      sequence:
        "Match then lead energy, slow down under pressure, then summary check",
      example: [
        '"I hear how urgent this is, let\'s sort the first step now."',
        '"So the main blocker is the Thursday delivery, got that right?"',
      ],
    },
    {
      label: "Welcoming a tired friend",
      sequence: "Warm eye contact, match then lead energy, then warm presence",
      example: [
        '"Rough arvo? Grab a seat, no rush."',
        '"Come sit down, I\'ll grab you a drink and we can take it easy."',
      ],
    },
    {
      label: "Sharing good news",
      sequence: "Match then lead energy, then active-constructive responding",
      example: [
        '"That\'s brilliant, tell me everything."',
        '"What was the best part of it?"',
      ],
    },
    {
      label: "Quiet colleague",
      sequence: "Match then lead energy, then low-pressure invitation",
      example: [
        '"Quiet one this morning, I\'m easing in too."',
        '"Fancy a coffee walk after lunch, no pressure?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC028",
      reason:
        "TC028 Warm vocal baseline is your steady default tone; TC117 adjusts your entry energy up or down to meet the other person first.",
    },
    {
      id: "TC031",
      reason:
        "TC031 Slow down under pressure helps you steer an urgent or heated call calm once you've matched their seriousness on line one.",
    },
    {
      id: "TC010",
      reason:
        "TC010 Warm presence holds unhurried ease underneath when someone needs space to settle.",
    },
    {
      id: "TC158",
      reason:
        "TC158 Lively everyday openers works well when you're gently lifting a flat room after meeting their energy.",
    },
    {
      id: "TC016",
      reason:
        "TC016 Active-constructive responding is the natural next step when you have matched someone's good news.",
    },
    {
      id: "TC072",
      reason:
        "TC072 Low-pressure invitation gives a flat or quiet person an easy way to join in.",
    },
  ],
};
