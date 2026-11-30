import type { CardData } from "../card-types";

export const TC155: CardData = {
  id: "TC155",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC155/TC155_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC155/TC155_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC155/TC155_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC155/TC155_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC155/TC155_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Bruk, Scholl & Bless (2018), Beautiful mess effect: Self-other differences in evaluation of showing vulnerability (JPSP)",
      url: "https://doi.org/10.1037/pspa0000120",
    },
    {
      label:
        "Kardas, Kumar & Epley (2022), Overly shallow? Miscalibrated expectations create a barrier to deeper conversation (JPSP)",
      url: "https://doi.org/10.1037/pspa0000281",
    },
  ],
  whyItWorks:
    "Calibrated vulnerability means sharing one honest, right-sized personal truth, such as a mild nerve, an ordinary learning curve, or an early-stage doubt, without offloading emotional weight onto the listener. Bruk, Scholl and Bless (2018) documented the Beautiful Mess Effect: we judge our own small admissions harshly as weakness, whereas listeners typically read the same openness in others as warmth and courage. Kardas, Kumar and Epley (2022) similarly found that people expect honest sharing to feel far more awkward than it actually turns out. Keep it steady, bounded, and self-contained so the other person never feels pressured to rescue you.",
  whatItIsNot: [
    "Not trauma-dumping on someone who has no room or consent for heavy material.",
    "Not fishing for compliments or waiting for them to reassure you.",
    "Not false modesty or humblebragging disguised as a flaw.",
    "Not undermining basic competence you actually owe the room.",
    "Not hijacking someone else's hard moment with a story about yours.",
  ],
  overview: {
    coreFormula: [
      "Name one plain, true thing about where you are at.",
      "Keep your voice steady rather than dramatic.",
      "Own it yourself so they never have to fix it or comfort you.",
      "Move cleanly back to the chat, the work, or an easy question.",
    ],
    minimumViableMove:
      "Share one small, steady truth about where you are at without making them rescue you.",
    impact: "Medium",
    difficulty: "Medium",
    misuse:
      "Oversharing intense personal history in a light setting, turning a small admission into an apology spiral, or using vulnerability to dodge responsibility you clearly hold.",
    bestFor: [
      "Walking into an unfamiliar room or group where everyone looks polished",
      "Taking the stiffness out of a first coffee, peer catch-up, or team session",
      "Admitting a small past misstep so someone else stops worrying about being perfect",
      "Asking an honest question in a subject outside your usual comfort zone",
      "Starting a tricky talk calmly without pretending everything is effortless",
    ],
  },
  notFor: [
    "High-stakes crises where people need calm clarity more than personal doubt",
    "When someone else just shared bad news and needs your focus on them",
    "Confessing gaps you were plainly expected to prepare beforehand",
    "Heavy personal distress with an acquaintance or stranger without consent",
    "Performative honesty designed to force closeness quickly",
  ],
  phraseBank: [
    {
      id: "quick-honesty",
      label: "Quick everyday honesty",
      tag: "Short and steady",
      tone: "Quick",
      phrases: [
        "To be honest, I am still figuring out this part myself.",
        "Honestly, I am a bit nervous about giving this talk. Glad to see a friendly face.",
        "I actually bombed my first go at that. Took me two tries to get the hang of it.",
        "First time I have been to one of these where I do not know anyone. How did you hear about it?",
        "I am still getting used to how early mornings work in this house.",
        "I am winging the cooking tonight, so wish me luck.",
      ],
    },
    {
      id: "warm-social",
      label: "Warm social settings",
      tag: "Lower stiffness cleanly",
      tone: "Warm",
      phrases: [
        "Truthfully, I nearly stayed on the couch tonight, and I am really glad I came.",
        "I always feel slightly awkward for the first five minutes at big dinners.",
        "I thought everyone else already knew each other here, which makes me feel much better.",
        "I used to overthink this stuff way too much until a friend called me out on it.",
        "I had a bumpy start to the week, so a quiet coffee is exactly what I needed.",
        "I am terrible with faces at first, so give me one pass if I double-check names tonight.",
      ],
    },
    {
      id: "work-calm",
      label: "Workplace steadiness",
      tag: "Competent and human",
      tone: "Professional",
      phrases: [
        "I am a bit out of my depth on the numbers here, so tell me if I miss something obvious.",
        "Looking back, I overcomplicated my first draft and had to strip half of it out.",
        "I have done the prep on the main section, though I am still testing whether the timing holds up.",
        "This bit took me longer than I expected to wrap my head around.",
        "I am much stronger on the layout than the budget side, so I would love a second pair of eyes.",
        "I was nervous before presenting that to the wider group, even though we had good data.",
      ],
    },
    {
      id: "direct-grounded",
      label: "Plain and direct",
      tag: "Zero drama, zero spin",
      tone: "Direct",
      phrases: [
        "I am still learning my way around this, so bear with me if a question is basic.",
        "I got that wrong last time and adjusted how I check it now.",
        "That conversation threw me a bit earlier, though I am clear on next steps now.",
        "I have never actually tried that before, so show me how you start.",
        "I am not naturally brilliant at small talk, so I usually ask about food first.",
      ],
    },
    {
      id: "high-stakes-steady",
      label: "Under pressure",
      tag: "Careful calibration",
      tone: "High-stakes",
      phrases: [
        "I want to be straight with you. That part caught me off guard too, and here is how I want to handle it.",
        "I felt a bit tense walking into this because I care about getting it right between us.",
        "I know I sounded guarded earlier. I was worried about dropping the ball.",
        "I do not have all the answers yet, and I would rather tell you plainly than bluff.",
        "To be candid, I found that feedback tough to hear at first, though it helped once I sat with it.",
      ],
    },
    {
      id: "repair-pullback",
      label: "Reset if you overshared",
      tag: "Take the weight back lightly",
      tone: "Repair",
      phrases: [
        "That sounded heavier than I meant. Anyway, I am sorting it out and wanted to hear how your week went.",
        "Sorry, do not feel like you have to fix that. I was just thinking out loud.",
        "Let me back up. The main thing is I am curious what you think of this plan.",
        "No need to reassure me, genuinely. I just wanted to be upfront about where I am at.",
        "Anyway, enough about my learning curve. How has the new project been treating you?",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Everyone is trying too hard to look effortless and stiff",
      action: "Offer one light, true admission, then pivot straight on.",
      phrase:
        "Honestly, I am a bit nervous about giving this talk. Glad to see a friendly face.",
    },
    {
      condition:
        "Someone is worried about looking foolish trying something new",
      action:
        "Share a brief past stumble of your own without stealing their moment.",
      phrase:
        "I actually bombed my first go at that. Took me two tries to get the hang of it.",
    },
    {
      condition: "You are outside your core expertise in a meeting",
      action: "Name the boundary cleanly while staying engaged and prepared.",
      phrase:
        "I am a bit out of my depth on the numbers here, so tell me if I miss something obvious.",
    },
    {
      condition: "You feel tempted to keep talking about a deep personal worry",
      action: "Stop after one sentence or ask first if they even have room.",
      phrase:
        "Anyway, enough about my learning curve. How has the new project been treating you?",
    },
    {
      condition: "They rush in with heavy reassurance you did not want",
      action: "Take the weight back lightly so the chat stays equal.",
      phrase:
        "No need to reassure me, genuinely. I just wanted to be upfront about where I am at.",
    },
  ],
  ladder: [
    {
      weak: '"I am literally the worst public speaker alive and I am going to fail today."',
      better: '"I hate speaking in front of groups."',
      best: '"Honestly, I am a bit nervous about giving this talk. Glad to see a friendly face."',
    },
    {
      weak: "Pretending you know every acronym and nodding along silently.",
      better: '"Sorry, I am stupid with finance stuff."',
      best: '"I am a bit out of my depth on the numbers here, so tell me if I miss something obvious."',
    },
    {
      weak: "Listing three deep childhood stories within five minutes of meeting someone.",
      better: '"I do not really like parties."',
      best: '"First time I have been to one of these where I do not know anyone. How did you hear about it?"',
    },
  ],
  scenarios: [
    {
      situation: "Standing near the table before you give a short talk",
      move: "Acknowledge a mild nerve warmly without fishing for comfort.",
      phrase:
        "Honestly, I am a bit nervous about giving this talk. Glad to see a friendly face.",
    },
    {
      situation: "Arriving alone at a neighbourhood dinner or meetup",
      move: "Name the shared human awkwardness and hand them an easy question.",
      phrase:
        "First time I have been to one of these where I do not know anyone. How did you hear about it?",
    },
    {
      situation: "Reviewing a spreadsheet with a finance colleague",
      move: "Own your blind spot calmly without putting yourself down.",
      phrase:
        "I am a bit out of my depth on the numbers here, so tell me if I miss something obvious.",
    },
    {
      situation: "A junior colleague looks embarrassed after a messy draft",
      move: "Normalise iteration with one quick real example, then move forward.",
      phrase:
        "Looking back, I overcomplicated my first draft and had to strip half of it out.",
    },
    {
      situation: "Checking in after a tense misunderstanding",
      move: "Share one grounded truth about your reaction, owning your part.",
      phrase:
        "I felt a bit tense walking into this because I care about getting it right between us.",
    },
    {
      situation: "Catching up with a friend after a flat week",
      move: "Answer 'How are you?' honestly in one light line.",
      phrase:
        "I had a bumpy start to the week, so a quiet coffee is exactly what I needed.",
    },
  ],
  calibration: {
    working: [
      "The other person's shoulders drop and their tone turns warmer.",
      "They reply with a real answer instead of polite autopilot.",
      "The chat stays balanced rather than turning into a rescue session.",
      "People trust your judgement more, not less.",
    ],
    adjust: [
      "They look uncomfortable or rush to soothe you: lighten up and hand the ball back.",
      "You notice you are fishing for praise: drop the flaw and say the truth plainly.",
      "You start blaming yourself harshly: state the limit neutrally without insults.",
      "Someone else is in distress: put your story away and listen to theirs.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Notice autopilot polish",
      task: "Catch three times today when you almost gave a stiff 'All great, super busy!' when a plain, honest one-liner would have been warmer.",
    },
    {
      day: "Day 2",
      title: "Cut self-put-downs",
      task: "Write three calibrated lines that own a limit cleanly without saying 'I am useless' or 'I am terrible'.",
    },
    {
      day: "Day 3",
      title: "Drop one small truth",
      task: "Use one low-stakes honest line in an ordinary catch-up, then ask a question right after so they never feel stuck comforting you.",
    },
    {
      day: "Day 4",
      title: "Practise at work",
      task: "Name one real blind spot or past revision calmly without pretending mastery you do not have.",
    },
    {
      day: "Day 5",
      title: "Watch the rescue reflex",
      task: "Say your line, pause, and make sure the wording leaves zero pressure on them to flatter or fix you.",
    },
    {
      day: "Day 6",
      title: "Keep timing sharp",
      task: "Notice one moment where someone else needed your steadiness, and hold back personal doubt appropriately.",
    },
    {
      day: "Day 7",
      title: "Compare expectations vs reality",
      task: "After one honest admission this week, note whether the response was warmer than your worry predicted.",
    },
  ],
  checklist: [
    "Is the admission actually true, rather than a humblebrag?",
    "Is it right-sized for how well we know each other?",
    "Did I state it steadily without begging for reassurance?",
    "Did I leave basic competence intact where it is expected?",
    "Did I return focus easily to them or the shared task?",
  ],
  example: {
    without: [
      'Colleague: "Are you ready for the talk?"',
      'You: "Yeah, super easy, totally fine." (Voice sounds tight and rushed.)',
      'Colleague: "Oh, cool. Good luck then."',
    ],
    with: [
      'Colleague: "Are you ready for the talk?"',
      'You: "Honestly, I am a bit nervous about giving this talk. Glad to see a friendly face."',
      'Colleague: "Ha, you will be great. I always get butterflies right before the intro too."',
      'You: "Good to know it is not just me. How has your morning been?"',
    ],
    note: "One calm, honest sentence lowers the polite wall immediately and lets both people relax.",
  },
  influencePayoff: {
    feeling:
      '"They are comfortable in their own skin and easy to be real around."',
    principle:
      "Right-sized honesty creates immediate warmth because people trust a human who does not pretend to be bulletproof.",
    gains: [
      "Breaks stiff perfectionism in new rooms and work teams.",
      "Invites genuine answers instead of polished small talk.",
      "Reduces the self-critical gap predicted by the Beautiful Mess Effect.",
      "Builds steady credibility when you know your real limits.",
    ],
    whyMostFail: [
      "They hide behind total polish and seem distant.",
      "They swing to the other extreme and dump heavy distress.",
      "They fish for reassurance with dramatic self-criticism.",
      "They confuse fake humility with real honesty.",
    ],
  },
  fieldTip: {
    headline: "Share the scar, not the open wound.",
    body: "Calibrated vulnerability works best when you already feel steady enough to carry it yourself. Say one plain truth lightly and keep moving.",
    example:
      "First time I have been to one of these where I do not know anyone. How did you hear about it?",
    dont: "Offload raw panic or beg for reassurance.",
    do: "Name one modest human truth steadily and ask an easy next question.",
  },
  method: [
    {
      step: "1",
      title: "Check your motive and size",
      body: "Ask whether sharing this helps the connection right now, and scale the depth to the actual relationship.",
    },
    {
      step: "2",
      title: "Drop the performance",
      body: "Swap dramatic self-insults or hidden bragging for one plain, matter-of-fact statement.",
    },
    {
      step: "3",
      title: "Keep the emotional weight yours",
      body: "State where you are at calmly so the listener feels invited to relate, not drafted to rescue you.",
    },
    {
      step: "4",
      title: "Follow with an easy outward turn",
      body: "Add a light question or move cleanly into the shared activity so the moment breathes.",
    },
    {
      step: "5",
      title: "Pull back if it lands heavy",
      body: "If they look unsure how to respond, reassure them in one quick beat and shift back outward.",
    },
  ],
  depthDial: [
    {
      depth: "Light",
      useWhen: "Small social awkwardness or casual everyday learning curve",
      phrase:
        "First time I have been to one of these where I do not know anyone. How did you hear about it?",
    },
    {
      depth: "Medium",
      useWhen:
        "Naming a mild nerve, limit, or past stumble with a peer or friend",
      phrase:
        "I actually bombed my first go at that. Took me two tries to get the hang of it.",
    },
    {
      depth: "Deep",
      useWhen: "Candid moment in a close relationship or tense repair",
      phrase:
        "I felt a bit tense walking into this because I care about getting it right between us.",
    },
  ],
  liveThreadClues: [
    "Everyone in the chat sounds overly polished and formal.",
    "Someone looks tense about making a beginner mistake.",
    "You catch yourself nodding along to avoid admitting a gap.",
    "A friend asks how you actually are beyond the polite greeting.",
  ],
  commonMistakes: [
    {
      mistake: "Trauma-dumping too early",
      soundsLike:
        "Unloading a severe personal crisis within ten minutes of meeting.",
      better:
        '"I had a bumpy start to the week, so a quiet coffee is exactly what I needed."',
    },
    {
      mistake: "Fishing for rescue",
      soundsLike: '"I am such an idiot, I bet you think I did badly."',
      better: '"To be honest, I am still figuring out this part myself."',
    },
    {
      mistake: "Humblebrag in disguise",
      soundsLike:
        '"Ugh, I am so terrible at saying no when people keep promoting me."',
      better:
        '"I overcomplicated my first draft and had to strip half of it out."',
    },
    {
      mistake: "Undermining real duties",
      soundsLike: '"Haha, I have zero idea what our project is even about!"',
      better:
        '"I am a bit out of my depth on the numbers here, so tell me if I miss something obvious."',
    },
    {
      mistake: "Stealing someone else's tough moment",
      soundsLike: '"Wait until you hear how anxious I was last month!"',
      better:
        "Listen to them first, and keep your own admission for another turn.",
    },
  ],
  recoveryPhrases: [
    "That sounded heavier than I meant. Anyway, I am sorting it out and wanted to hear how your week went.",
    "Sorry, do not feel like you have to fix that. I was just thinking out loud.",
    "No need to reassure me, genuinely. I just wanted to be upfront about where I am at.",
    "Anyway, enough about my learning curve. How has the new project been treating you?",
    "Let me back up. The main thing is I am curious what you think of this plan.",
    "I put that too bluntly. I just meant I am still getting used to this part.",
  ],
  bestRecoveryLine:
    "Sorry, do not feel like you have to fix that. I was just thinking out loud.",
  chains: [
    {
      label: "Own nerves, then connect",
      sequence:
        "TC121 Owning nerves lightly, then TC155 Calibrated vulnerability, then TC158 Lively everyday openers",
      example: [
        '"Honestly, I am a bit nervous about giving this talk."',
        '"First time I have been to one of these where I do not know anyone. How did you hear about it?"',
      ],
    },
    {
      label: "Admit gap cleanly, then invite input",
      sequence:
        "TC145 Confident I don't know, then TC155 Calibrated vulnerability",
      example: [
        '"I do not know the full numbers yet."',
        '"I am much stronger on the layout side, so I would love a second pair of eyes."',
      ],
    },
    {
      label: "Honesty, then stay off spotlight",
      sequence: "TC155 Calibrated vulnerability, then TC007 No one-upping",
      example: [
        '"I actually bombed my first go at that."',
        '"How did your practice run feel for you?"',
      ],
    },
    {
      label: "Candid repair open, then listen",
      sequence:
        "TC155 Calibrated vulnerability, then TC109 Looping for understanding",
      example: [
        '"I felt a bit tense walking into this because I care about getting it right between us."',
        '"Let me check I have got your side before I say mine."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC121",
      reason:
        "TC121 owns a momentary live wobble in one fast beat, while TC155 shares a calm, pre-planned human truth to build warmth.",
    },
    {
      id: "TC141",
      reason:
        "TC141 shakes off an awkward slip right after it happens, whereas TC155 volunteers honest footing upfront.",
    },
    {
      id: "TC145",
      reason:
        "TC145 handles specific factual gaps cleanly. TC155 adds personal warmth when you share how a learning curve feels.",
    },
    {
      id: "TC054",
      reason:
        "TC054 bonds over a matching experience someone else mentioned. TC155 shares an honest personal detail first to set a safe tone.",
    },
    {
      id: "TC007",
      reason:
        "Use TC007 to make sure your honest story never overshadows or competes with what the other person just shared.",
    },
  ],
};
