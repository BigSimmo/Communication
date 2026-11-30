import type { CardData } from "../card-types";

export const TC029: CardData = {
  pdfUrl: "cards/TC029/TC029_TwoCard_Combined.pdf",
  resources: [
    {
      label: "Two-card (combined)",
      description:
        "Front and back study cards on one sheet: the designed visual card.",
      href: "cards/TC029/TC029_TwoCard_Combined.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "One-card summary",
      description: "The whole technique on a single designed card.",
      href: "cards/TC029/TC029_OneCard.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC029/TC029_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC029/TC029_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC029/TC029_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC029/TC029_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC029/TC029_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  id: "TC029",
  sources: [
    {
      label:
        "Koudenburg, Postmes & Gordijn (2011), Disrupting the flow: brief silences in conversation (JESP)",
      url: "https://doi.org/10.1016/j.jesp.2010.12.006",
    },
    {
      label:
        "Stivers et al. (2009), Universals and cultural variation in turn-taking (PNAS)",
      url: "https://doi.org/10.1073/pnas.0903616106",
    },
    {
      label: "Kleinke (1986), Gaze and eye contact review (Psychol Bull)",
      url: "https://doi.org/10.1037/0033-2909.100.1.78",
    },
  ],
  whyItWorks:
    "Strategic silence is a warm 3 to 8 second listening floor after you ask a meaningful question, reflect a feeling, or make a clear invitation, handing the space to the other person so they can think, feel, or go deeper. Unlike a strategic pause (TC035), which is 1 to 3 seconds of punctuation around your own speaking, strategic silence hands the floor over. Across languages, ordinary turn gaps average roughly 200 ms (Stivers et al., 2009), and brief unexplained silences can quickly feel awkward or threatening to belonging (Koudenburg et al., 2011). Keeping a relaxed face, soft gaze, and attentive posture (Kleinke, 1986) turns that gap into safe room rather than pressure, so the truer second thought can surface.",
  whatItIsNot: [
    "It is not awkward freezing, stonewalling, sulking, intimidation, or passive-aggression.",
    "It is not a trick to force a confession or compliance. If it feels cold, punishing, or superior, it damages trust.",
    "It is not making the other person guess what you want. You are clear first, then you pause.",
    "It is not short 1 to 3 second punctuation around your own line (that is TC035 Strategic pause); this hands the listening floor over.",
    "It works when the silence feels like space. It fails the moment it feels like pressure.",
  ],
  overview: {
    coreFormula: [
      "Meaningful moment + warm 3 to 8 second listening floor + one useful next move.",
      "Say the key question or reflection, hold soft attentive gaze while they think, then follow what surfaces.",
      'Say "That sounds like it mattered," pause warmly, then ask "What part is still with you?"',
      'Say "My recommendation is option B," pause warmly, then ask "What concerns would you have?"',
      'Say "I can do Friday, but not Thursday," pause warmly, then ask "Would Friday still help?"',
      'Ask "What part of this feels most unresolved?" and hold soft attention while they think.',
    ],
    minimumViableMove:
      "Say the key sentence or question, then pause warmly for one slow breath before speaking again.",
    impact: "High",
    difficulty: "Medium",
    misuse:
      "Using silence as pressure, punishment, superiority, or a way to make the other person fill the discomfort.",
    bestFor: [
      "After a meaningful question about values, feelings, trade-offs, concern, or commitment.",
      "After someone shares something vulnerable, surprising, difficult, or important.",
      "After a reflection, label, validation, or summary check.",
      "In negotiation, after a calibrated question.",
      "In conflict, when emotion needs a moment to settle.",
      "After a clear recommendation, boundary, or clean request.",
      "In social or dating conversation, when a moment has emotional weight.",
    ],
  },
  notFor: [
    "Immediate safety or operational urgency requires clear action.",
    "The person already feels abandoned, embarrassed, confused, or put on the spot.",
    "You would be using silence to punish, dominate, extract, test, or create discomfort.",
    "The relationship depth is low and the pause becomes too intense.",
    "A simple direct answer would be more respectful.",
    "You are performing calm rather than genuinely listening.",
  ],
  phraseBank: [
    {
      id: "supportive-openers",
      label: "Supportive pause openers",
      tag: "Signal you're still with them",
      tone: "Quick",
      phrases: [
        "Take your time.",
        "No rush.",
        "I'm with you.",
        "I'm just thinking for a second.",
        "You don't have to answer immediately.",
        "Let that sit for a moment.",
      ],
    },
    {
      id: "after-emotion",
      label: "After emotion",
      tag: "Let the feeling land first",
      tone: "Warm",
      phrases: [
        "That sounds like it hit hard.",
        "I don't want to rush past that.",
        "That sounds like it stayed with you.",
        "What part is still sitting with you?",
        "That makes sense that you needed a second.",
        "There's no rush to put words to it.",
      ],
    },
    {
      id: "after-a-question",
      label: "After a question",
      tag: "Ask, then hold the pause",
      tone: "Direct",
      phrases: [
        "What was the real issue there?",
        "What do you make of that?",
        "What would make this workable?",
        "What are you worried I'm not seeing?",
        "What does your instinct say?",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Work, meetings: say it, then pause",
      tone: "Professional",
      phrases: [
        "That's the main trade-off as I see it. How does it look from your side?",
        "I'll stop there so you can tell me where the gaps are.",
        "I'll stop there and hear your concern.",
        "Bottom line: I'd go with the second option.",
        "What's your reaction?",
        "Let me put the option on the table and then hear you.",
      ],
    },
    {
      id: "conflict-tension",
      label: "Conflict / tension",
      tag: "Heat, pressure: pause after the first line",
      tone: "High-stakes",
      phrases: [
        "I hear the concern.",
        "I don't want to respond too quickly and miss the point.",
        "Take a second. What feels most unresolved?",
        "I'm not ignoring you. I'm trying not to react too fast.",
        "That's a fair thing to pause on.",
        "Let's both take a breath before we carry on.",
      ],
    },
    {
      id: "high-status-busy",
      label: "High-status / busy",
      tag: "Concise: ask, then pause",
      tone: "Direct",
      phrases: [
        "That's the short version. What's your read?",
        "Your read?",
        "What would you challenge?",
        "I'll leave it there for your take.",
        "Happy to be challenged.",
      ],
    },
    {
      id: "digital-text",
      label: "Digital / text",
      tag: "Messages and email",
      tone: "Quick",
      phrases: [
        "No need to reply quickly. Worth thinking about.",
        "Leaving that with you rather than over-explaining.",
        "Take your time. A short reply is fine.",
        "I'll stop there so this doesn't become a wall of text.",
        "Happy to pause there and hear your reaction.",
      ],
    },
    {
      id: "recovery",
      label: "Recovery",
      tag: "Softening a pause that landed wrong",
      tone: "Repair",
      phrases: [
        "Sorry, I went quiet there, just thinking it through.",
        "Didn't mean to make that quiet feel heavy. Just taking it in.",
        "I didn't want to rush past that, but we can move on.",
        "I'm not trying to put you on the spot.",
        "Sorry, I left a big gap there. Didn't mean to put you on the spot.",
        "No pressure to answer quickly.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "They continue with more detail",
      action: "Stay quiet, listen, then reflect the new information back.",
      phrase:
        "So the real concern is who looks after it long term, not the task itself.",
    },
    {
      condition: "They go thoughtful and quiet",
      action: "Hold the pause a little longer, then offer a gentle prompt.",
      phrase: "What are you thinking?",
    },
    {
      condition: "They look uncomfortable or exposed",
      action: "Soften immediately and give them an exit.",
      phrase: "No pressure, we can move on.",
    },
    {
      condition: "They ask what you mean",
      action: "Clarify. The silence probably followed something too vague.",
      phrase: "Let me say that more clearly.",
    },
    {
      condition: "They become defensive",
      action: "Return to validation or autonomy release.",
      phrase: "It's completely your call. I just wanted to understand it.",
    },
    {
      condition: "They turn the question back to you",
      action: "Answer briefly, then hand the thread back to them.",
      phrase: "Short version from me, then I want your take.",
    },
  ],
  ladder: [
    {
      weak: '"My recommendation is option B, because... does that make sense? I mean, basically..." (asks, then fills the gap)',
      better: '"My recommendation is option B." (then a short pause)',
      best: '"My recommendation is option B. What concerns would you have?"',
    },
    {
      weak: "\"That's awful. Anyway, at least it's over now.\" (rushes past it)",
      better: '"That sounds hard." (a brief pause, then moves on)',
      best: '"That sounds hard. What part hit hardest?"',
    },
    {
      weak: "Fills every gap with words to kill the silence.",
      better: "Lets one pause land after the key point.",
      best: "That makes sense. Take your time.",
    },
  ],
  scenarios: [
    {
      situation: "A friend shares something painful",
      move: "Reflect briefly, pause 3 to 5 seconds with warm eyes, and let them lead.",
      phrase:
        "That sounds like it stayed with you. What part is still sitting with you?",
    },
    {
      situation: "Making a professional recommendation",
      move: "Make the recommendation once, then stop and wait for their reaction.",
      phrase:
        "My recommendation is option B because it reduces risk. What concerns would you have?",
    },
    {
      situation: "Conflict",
      move: "Acknowledge, pause for one slow breath, then clarify the real issue.",
      phrase:
        "I can see why that felt unfair. What part felt most unfair?",
    },
    {
      situation: "Negotiation",
      move: "Ask a calibrated question and let it sit.",
      phrase: "How could we make that work with the timeline?",
    },
    {
      situation: "High-status or busy person",
      move: "Be concise, name the call, and wait without over-justifying.",
      phrase: "Bottom line: I'd back the Friday deadline. Happy to hear pushback.",
    },
    {
      situation: "Shy or guarded person",
      move: "Use a shorter pause plus an easy exit.",
      phrase: "No rush. You don't have to go into it if you'd rather not.",
    },
  ],
  calibration: {
    working: [
      "They continue with more detail after the pause.",
      "Their second answer is more honest, specific, or emotionally clear.",
      "They look thoughtful rather than abandoned.",
      "The pace slows and becomes more grounded.",
      "They name the real concern.",
      'They open up with "Actually, the real issue is..." and name what matters.',
    ],
    adjust: [
      "They look confused, awkward, exposed, or pressured: soften at once.",
      'They ask "What?" or seem unsure whether you heard them: reflect to show you did.',
      'The pause starts to feel like a test. Name it: "I\'m just thinking for a second."',
      "The setting is light and the silence feels too intense: shorten it and ask something simpler.",
      "You've gone quiet because you don't know what to say. Say so rather than hide it.",
      "Move from deep or emotional back to something practical.",
      'Give an exit: "We can leave that there if you prefer."',
      "Clarify your point if the silence followed something vague.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Notice the urge",
      task: "Through the day, just notice the moments you rush to fill a silence. Change nothing yet: count how often you fill gaps.",
    },
    {
      day: "Day 2",
      title: "One slow breath",
      task: "After asking a meaningful question, count one slow breath before speaking again. Do it at least twice today.",
    },
    {
      day: "Day 3",
      title: "Recommend and stop",
      task: "In one work conversation, make your recommendation once and stop before adding extra justifications.",
    },
    {
      day: "Day 4",
      title: "Reflect, pause, wait",
      task: "In one supportive conversation, reflect once, hold soft attentive gaze, and let the person continue before asking anything else.",
    },
    {
      day: "Day 5",
      title: "Warm the pause",
      task: 'Practise keeping a soft face and open posture during a pause so it reads as space, not coldness. Add "take your time" if needed.',
    },
    {
      day: "Day 6",
      title: "Recover cleanly",
      task: 'When a pause lands awkwardly, use one recovery line ("Sorry, I went quiet there, just thinking it through") and carry on.',
    },
    {
      day: "Day 7",
      title: "Space vs pressure review",
      task: "Review the week. For each attempt, note whether the silence felt like space or pressure, and what made the difference.",
    },
  ],
  checklist: [
    "Did I pause after a moment that had weight?",
    "Did my silence feel warm rather than cold?",
    "Did I avoid rescuing the other person too quickly?",
    "Did I clarify if the pause became awkward?",
    "Did I use silence to create space, not pressure?",
    "Did the other person become more open, thoughtful, or specific?",
  ],
  example: {
    without: [
      "Person: I think I'm worried this will create more work.",
      "You: No, it will be fine. The first step is simple, and once that's done it shouldn't be hard, and honestly it saves time later.",
      "Why it's weak:",
      "fills the silence with reassurance before the concern is even understood",
      "buries the real worry under persuasion",
      "leaves the person no room to say what's actually bothering them",
    ],
    with: [
      "Person: I think I'm worried this will create more work.",
      "You: That's a fair concern.",
      "(You hold soft eye contact and wait three calm seconds.)",
      "Person: Mostly I'm worried it becomes another thing I have to manage.",
      "You: So the concern isn't the task itself. It's who carries it afterwards?",
      "Person: Yeah, I'm not sure I want to commit to that.",
      "You: That makes sense. It's not a small decision.",
      "(You pause warmly again and let them finish thinking.)",
      "Person: I think I need to know what the exit option is.",
      "You: That's the useful question. Let's agree on how we review it first.",
      "Why this works:",
      "the pause stops immediate persuasion from crowding the concern",
      "it lets the person reveal the real issue beneath the first answer",
      "the response stays warm and specific rather than defensive",
      "the next sentence is a reflection, not a lecture",
    ],
    note: 'The whole difference is one breath of restraint after "That\'s a fair concern."',
  },
  influencePayoff: {
    feeling:
      '"They gave me room to think, and they actually heard the real thing."',
    principle:
      "People reveal more in the space you leave them than in the space you fill. Restraint reads as confidence and respect.",
    gains: [
      "You seem calmer, less needy, and more present.",
      "The other person gets room to elaborate: the second answer is often more honest and useful.",
      "Important words are given time to land instead of being buried.",
      "In persuasion, the pause gives people time to process rather than defend.",
      "You overexplain less and offer premature advice less.",
      "You stop hijacking the conversation back to yourself.",
      "Trust grows because the person feels genuinely heard, not managed.",
    ],
    whyMostFail: [
      "They use silence as pressure, punishment, superiority, or a way to make the other person fill the discomfort.",
      "The pause goes cold: a blank stare with no warmth or softener.",
      "They hold it too long, so a light moment turns strange and theatrical.",
      "They pause after something vague, so the other person is left guessing rather than thinking.",
    ],
  },
  fieldTip: {
    headline: "If the moment has weight, don't fill it with words.",
    body: "The instinct after something meaningful is to fill the gap: reassure, explain, move on. Resist it for one breath while keeping a soft face. The space is doing the work. Your next sentence can wait.",
    example:
      '"That sounds like it mattered." Hold three warm seconds, then ask "What part is still with you?"',
    dont: '"No, it\'ll be fine, honestly, because we\'ve got plenty of time." Rushing to reassure.',
    do: '"That\'s a fair concern." Hold a warm pause and let them keep going.',
  },
  method: [
    {
      step: "1",
      title: "Spot the moment",
      body: "Use silence after emotion, conflict, a meaningful answer, a clear request, or a strong question. Do not scatter it randomly: silence only lands where the moment already has weight.",
    },
    {
      step: "2",
      title: "Signal presence first",
      body: "Let your face, posture, and tone say that you are with them. A soft expression and relaxed body stop the silence feeling cold or like a test.",
    },
    {
      step: "3",
      title: "Say one useful thing",
      body: "Ask a question, reflect, validate, or make the point, then stop. The pause works precisely because the sentence before it is complete.",
      examples: [
        {
          label: "Complete sentence, then stop",
          text: '"My recommendation is option B." Then nothing.',
        },
      ],
    },
    {
      step: "4",
      title: "Hold the pause",
      body: "Give three to eight seconds when the moment has real weight, watching their cues rather than staring at a clock.",
    },
    {
      step: "5",
      title: "Read the response",
      body: "If they continue, listen. If they soften, stay with it. If they look confused or pressured, support them verbally straight away.",
    },
    {
      step: "6",
      title: "Re-enter gently",
      body: "Resume with a low-pressure line, not a rush of words.",
      examples: [
        {
          label: "Low-pressure re-entry",
          text: '"Take your time." / "I\'m just thinking." / "What are you thinking?"',
        },
      ],
    },
    {
      step: "7",
      title: "Respond cleanly",
      body: "After the pause, use a reflection, a follow-up question, or a practical next step. Do not launch into a monologue that undoes the space you just made.",
    },
  ],
  liveThreadClues: [
    "They have just said something vulnerable, surprising, or difficult.",
    "You have just asked a real question about values, feelings, or trade-offs.",
    "You have just reflected, labelled, or summarised.",
    "You have just made a recommendation, set a boundary, or made a clean request.",
    "Emotion has spiked and needs a moment to settle.",
    "A negotiation point or calibrated question has just landed.",
  ],
  depthDial: [
    {
      depth: "Light",
      useWhen: "Casual chat or a busy person",
      phrase: '"Anyway, what\'s your read?"',
    },
    {
      depth: "Warm",
      useWhen: "Rapport forming, a meaningful answer",
      phrase: '"That sounds like it mattered."',
    },
    {
      depth: "Deep",
      useWhen: "Something vulnerable or a real decision",
      phrase: '"I don\'t want to rush past that."',
    },
    {
      depth: "Negotiation",
      useWhen: "After a calibrated question or recommendation",
      phrase: '"My recommendation is option B."',
    },
  ],
  commonMistakes: [
    {
      mistake: "Cold silence",
      soundsLike: "A blank stare, no warmth, no softener.",
      better: 'Keep your face receptive and add "take your time" if needed.',
    },
    {
      mistake: "Weaponised silence",
      soundsLike: "Using the pause to make them squirm or force agreement.",
      better: "Preserve their choice and accept the answer cleanly.",
    },
    {
      mistake: "Over-long pause",
      soundsLike: "A five-second silence in a light chat.",
      better: "Use one to three seconds unless the moment is genuinely deep.",
    },
    {
      mistake: "Nervous rescue",
      soundsLike: "You ask a good question, then answer it yourself.",
      better: "Ask, pause, and let them answer.",
    },
    {
      mistake: "Silence after unclear communication",
      soundsLike: "You say something vague, then wait for them to guess.",
      better: "Be clear first, then pause.",
    },
    {
      mistake: "Looking away or checking your phone",
      soundsLike: "The pause reads as disengagement.",
      better: "Stay oriented and attentive so the silence still feels present.",
    },
    {
      mistake: "Pausing after every sentence",
      soundsLike: "Theatrical, over-stylised, or manipulative.",
      better: "Use silence only where the moment actually has weight.",
    },
  ],
  recoveryPhrases: [
    "Sorry, I went quiet there, just thinking it through.",
    "Didn't mean to make that quiet feel heavy. Just taking it in.",
    "I didn't want to rush past that, but we can move on.",
    "Let me say that more clearly.",
    "I'm not trying to put you on the spot.",
    "No pressure to answer quickly.",
    "Sorry, I left a big gap there. Didn't mean to put you on the spot.",
  ],
  bestRecoveryLine: "Sorry, I went quiet there, just thinking it through.",
  chains: [
    {
      label: "Listening chain",
      sequence:
        "Reflective listening, strategic silence, summary check, then live-thread follow-up",
      example: [
        '"So the hard part was the uncertainty, not the work."',
        '"Let me check I have it: the ask is more clarity up front?"',
        '"What would make that clarity feel real to you?"',
      ],
    },
    {
      label: "Conflict chain",
      sequence:
        "Validate the concern, strategic silence, clarify the objection, then ask what would make it workable",
      example: [
        '"I can see why that felt unfair."',
        '"What part felt most unfair?"',
        '"What would make this workable from your side?"',
      ],
    },
    {
      label: "Request chain",
      sequence:
        "Clean request, autonomy release, strategic silence, then handle the response",
      example: [
        '"Could you take the Friday slot?"',
        '"It\'s genuinely your call."',
        "Then wait calmly and let them answer without filling the gap.",
      ],
    },
    {
      label: "Influence chain",
      sequence:
        "Values-based framing, concise recommendation, strategic silence, then invite concerns",
      example: [
        '"Since the priority is reducing risk, I\'d choose option B."',
        '"What concerns would you have?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC035",
      reason:
        "The closest neighbour. TC035 Strategic pause is 1 to 3 second punctuation around your own delivery. TC029 is the fuller 3 to 8 second listening floor you leave for the other person to think, feel, or continue.",
    },
    {
      id: "TC116",
      reason:
        "TC116 Clean silent beat is a sub-second quiet gap inside your own clause to swap out fillers like 'um'. TC029 hands the floor to the other person after a question or reflection.",
    },
    {
      id: "TC031",
      reason:
        "Both create space. Use TC029 to leave a warm listening gap. Use TC031 Slow down under pressure when adrenaline is speeding up your own reply.",
    },
    {
      id: "TC033",
      reason:
        'Use TC029 to give full silence. Use TC033 Minimal encouragers when a small "mm", "go on", or nod keeps them talking better than complete quiet would.',
    },
    {
      id: "TC004",
      reason:
        "Often paired. Use TC004 Reflective listening to say back what you heard. Use TC029 for the pause right after, so the reflection has room to land.",
    },
    {
      id: "TC090",
      reason:
        "Use TC090 Do-not-fix-yet discipline to resist jumping to solutions. Use TC029 as the concrete move, the pause, that holds that space open instead of filling it with advice.",
    },
  ],
};
