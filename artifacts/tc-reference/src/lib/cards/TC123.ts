import type { CardData } from "../card-types";

export const TC123: CardData = {
  id: "TC123",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC123/TC123_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC123/TC123_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC123/TC123_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC123/TC123_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC123/TC123_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Nair et al. (2015), Do slumped and upright postures affect stress responses? (Health Psychol)",
      url: "https://doi.org/10.1037/hea0000146",
    },
    {
      label:
        "Körner, Röseler, Schütz & Bushman (2022), Meta-analysis of expansive body positions (Psychol Bull)",
      url: "https://doi.org/10.1037/bul0000356",
    },
    {
      label:
        "Ranehill et al. (2015), Assessing the robustness of power posing (Psychol Sci)",
      url: "https://doi.org/10.1177/0956797614553946",
    },
  ],
  whyItWorks:
    "In a randomised social-stress trial, Nair et al. (2015) found that upright posture preserved better mood, steadier self-esteem, and more positive speech tone than slumped posture, and Körner et al.'s (2022) meta-analysis confirms modest gains in felt confidence and mood from shifting out of collapsed positions. Reject the viral '2-minute power pose boosts testosterone and drops cortisol' myth—large-sample replications showed no reliable hormone shifts (Ranehill et al., 2015). Think of a grounded posture reset as physical housekeeping mid-conversation: planting both feet, giving your lungs space to breathe, and dropping shoulder tension on an exhale.",
  whatItIsNot: [
    "It is not puffing your chest out like a bouncer or doing superhero hands-on-hips poses in a corridor.",
    "It is not chasing hormone hacks.",
    "It is not locking your lower back into rigid stiffness.",
    "It is not a threshold arrival ritual (TC111 covers doorway entry; TC123 resets you mid-conversation).",
  ],
  overview: {
    coreFormula: [
      "Uncross twisted legs or ankles + plant both feet evenly + lengthen quietly through the crown + drop shoulders down on one slow exhale.",
      'Quick reset: "Give me one sec, let me sit up for this."',
      'Under pushback: "That\'s a fair pick-up. Which part caused the biggest hassle?"',
      'Repair: "Felt myself getting tense there, give me a breath to reset."',
    ],
    minimumViableMove:
      "Plant both feet, lift your ribs lightly, and drop your shoulders on an exhale to reset.",
    impact: "Medium",
    difficulty: "Easy",
    misuse:
      "Over-arching into a stiff military brace or glaring chest-out during disagreement so you look combative instead of grounded.",
    bestFor: [
      "Realising mid-meeting you are curled over your laptop while being challenged.",
      "Unwinding shallow chest-breathing right before delivering a tricky point.",
      "Resetting quietly after hard feedback or an unfair dig.",
      "Standing steadily at drinks or a presentation instead of locking one hip.",
      "Dropping neck and shoulder tension before a big phone call.",
    ],
  },
  notFor: [
    "Forcing an upright posture that hurts your back or ignores physical comfort needs.",
    "Performing dominance over someone who is upset or sitting down.",
    "Standing stiffly when leaning in warmly at a café table feels far more natural.",
  ],
  phraseBank: [
    {
      id: "quick",
      label: "Quick",
      tag: "Brief resets before replying",
      tone: "Quick",
      phrases: [
        "Give me one sec, let me sit up for this.",
        "Right, let's take a look.",
        "Good, I'm ready.",
        "Okay, let's go.",
        "All set, fire away.",
        "Right, I'm with you.",
      ],
    },
    {
      id: "warm",
      label: "Warm",
      tag: "Unwinding screen slump with ease",
      tone: "Warm",
      phrases: [
        "Been hunched over a screen all morning, nice to stretch out and chat.",
        "Pull up a chair, let's talk properly.",
        "That's a fair pick-up. Which part caused the biggest hassle?",
        "Glad we stood up for a walk, needed the fresh air.",
        "Take a seat, no rush at all.",
        "Good to take a breath and talk this through nicely.",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Steady poise in meetings and reviews",
      tone: "Professional",
      phrases: [
        "Let's take these one by one.",
        "Here's where I stand on the timeline.",
        "Thanks for laying that out cleanly.",
        "Let me make sure I've got the numbers straight.",
        "Appreciate the pushback, let's check the second option.",
        "Let's reset and look at what is actually workable.",
      ],
    },
    {
      id: "direct",
      label: "Direct",
      tag: "Firm calm under pressure",
      tone: "Direct",
      phrases: [
        "Hold on, let's slow down and look at the facts.",
        "I hear you, and my answer stays no.",
        "Let's deal with one problem at a time.",
        "Here's what I can commit to by Friday.",
        "That's not accurate, let's check the actual date.",
      ],
    },
    {
      id: "repair",
      label: "Repair",
      tag: "Naming tension honestly when resetting",
      tone: "Repair",
      phrases: [
        "Felt myself getting tense there, give me a breath to reset.",
        "Sorry, stretched my back for a sec, keep going.",
        "Realised I was hunched and sounding short there, let's start again.",
        "Need a quick stand and stretch before the next item, carry on.",
        "Sorry, shoulders up around my ears today, nothing to do with you.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes",
      tag: "Staying grounded under tough scrutiny",
      tone: "High-stakes",
      phrases: [
        "I want to answer that clearly rather than rush.",
        "Let's stay calm and look at what actually happened.",
        "Here is my part of it, and here is what needs fixing.",
        "I hear how frustrating that was. Let's map out the fix.",
        "Let's take two seconds so we handle this properly.",
      ],
    },
    {
      id: "pre-chat",
      label: "Pre-call / standing",
      tag: "Before stepping into a tricky room",
      tone: "Professional",
      phrases: [
        "Thanks for stepping aside for a minute.",
        "Got two minutes? Wanted to check one thing calmly.",
        "Good to catch you face to face.",
        "Let's grab the quiet table out back.",
        "Ready whenever you are.",
      ],
    },
  ],
  decisionTree: [
    {
      condition:
        "You realise mid-meeting you're slumped low over your desk while criticised",
      action:
        "Plant both feet flat silently, slide hips back, lift ribs lightly, and exhale shoulders down.",
      phrase: "That's a fair pick-up. Which part caused the biggest hassle?",
    },
    {
      condition:
        "You catch your knees locked or weight slumped on one hip while standing",
      action:
        "Soften your knees and balance evenly across both feet before your next sentence.",
      phrase: "Here's where I stand on the timeline.",
    },
    {
      condition:
        "Your chest feels tight right before a tricky phone call or talk",
      action:
        "Stand for ten seconds, roll shoulders back once, exhale slowly, then dial.",
      phrase: "Good, I'm ready.",
    },
    {
      condition: "Someone notices you shifting posture abruptly",
      action: "Own it plainly in one casual line so it never looks dramatic.",
      phrase:
        "Been hunched over a screen all morning, nice to stretch out and chat.",
    },
  ],
  ladder: [
    {
      weak: "Collapsed low in chair with arms tightly folded, breathing shallowly, pinched defensive reply.",
      better: "Sits up stiffly with tense raised shoulders.",
      best: '"That\'s a fair pick-up. Which part caused the biggest hassle?"',
    },
    {
      weak: "Locked into one hip leaning sideways against a doorframe looking checked out.",
      better: "Stands straight, though feet remain twisted.",
      best: '"Thanks for laying that out cleanly."',
    },
    {
      weak: "Puffed-out chest and stiff chin-up glare.",
      better: "Relaxed torso, though keeps tapping one heel.",
      best: '"Hold on, let\'s slow down and look at the facts."',
    },
  ],
  scenarios: [
    {
      situation: "Receiving tough critique while seated at your desk",
      move: "Quietly plant both feet flat, lengthen your spine on an exhale, and let shoulders drop before replying.",
      phrase: "That's a fair pick-up. Which part caused the biggest hassle?",
    },
    {
      situation:
        "Before walking into a stressful negotiation or performance review",
      move: "Take ten seconds to stand evenly, lift your ribs gently, and take two slow exhales.",
      phrase: "Thanks for laying that out cleanly.",
    },
    {
      situation: "Feeling breathless mid-pitch while standing",
      move: "Even your weight across both feet, soften knees, drop shoulders, and finish cleanly.",
      phrase: "Here's where I stand on the timeline.",
    },
    {
      situation:
        "Catching yourself curled over a phone before answering a call",
      move: "Scoot back in your chair, plant both feet, exhale, and let your voice carry from an open chest.",
      phrase: "Good, I'm ready.",
    },
    {
      situation: "Resetting openly when tension spiked",
      move: "Name the tension simply in one line as you exhale and drop your shoulders.",
      phrase: "Felt myself getting tense there, give me a breath to reset.",
    },
  ],
  calibration: {
    working: [
      "Your next breath comes deeper and slower without forcing it.",
      "Your voice sounds steadier and less pinched immediately.",
      "You feel grounded enough to stay curious instead of snapping back defensively.",
    ],
    adjust: [
      "Your lower back feels pinched or stiff: soften your ribcage slightly and don't over-arch.",
      "You look rigid or guarded: drop your shoulders on an exhale and soften your face.",
      "You kept forgetting mid-chat: tie the reset to a concrete trigger like touching a pen or hearing pushback.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot your stress slump",
      task: "Notice today how your body folds under stress or fatigue: curled over a laptop, crossed ankles, or shoulders creeping upward.",
    },
    {
      day: "Day 2",
      title: "Seated invisible reset",
      task: "Twice during meetings today, plant both feet flat, scoot back slightly, and drop your shoulders on a silent exhale.",
    },
    {
      day: "Day 3",
      title: "Standing even balance",
      task: "While waiting for coffee or talking in a corridor, check that your weight rests evenly across both feet with soft knees.",
    },
    {
      day: "Day 4",
      title: "Pre-call 10-second reset",
      task: "Before two important calls today, stand up or sit tall for ten seconds and exhale slowly before speaking.",
    },
    {
      day: "Day 5",
      title: "Reset under pushback",
      task: "When someone disagrees or criticises today, do the quiet foot-and-exhale reset before your first word back.",
    },
    {
      day: "Day 6",
      title: "Pair with calm voice",
      task: "Notice how dropping your shoulders on an exhale instantly deepens your vocal ease (TC118) and steadies pace (TC031).",
    },
    {
      day: "Day 7",
      title: "Comfort vs stiffness check",
      task: "Check that every reset felt loose and breathable, never rigid or chest-puffed.",
    },
  ],
  checklist: [
    "Did I uncross twisted ankles and plant both feet evenly?",
    "Did I lift my ribs lightly enough to give my lungs room without arching stiffly?",
    "Did I drop shoulder tension on an exhale before speaking?",
    "Did the reset look invisible, relaxed, and natural rather than theatrical?",
  ],
  example: {
    without: [
      "(Slumped low in your chair with arms tightly folded, breathing shallowly while a colleague points out an error.)",
      'You (pinched, defensive): "Well, nobody told me the specs changed, so I couldn\'t really help it."',
      "Why it's weak: collapsed posture restricts breath and keeps your body braced for a fight.",
    ],
    with: [
      "(Quietly plant both feet, lengthen your spine on an exhale, relax shoulders down.)",
      'You (even, steady): "That\'s a fair pick-up. Which part caused the biggest hassle?"',
      'Colleague: "Mainly the date mismatch on page two, easy enough to fix."',
      "Why this works: thirty seconds of invisible physical grounding gives you the breath and poise to respond curiously rather than defensively.",
    ],
    note: "A grounded posture reset doesn't change your hormones—it gives your lungs air and drops physical tension so your calm response actually comes out calm.",
  },
  influencePayoff: {
    feeling:
      '"They stayed completely steady and grounded even when things got tricky."',
    principle:
      "Shifting out of a collapsed or braced posture opens breathing space, lowers physical tension, and supports steadier mood and voice under stress.",
    gains: [
      "Gives instant physical composure during criticism or surprise challenges.",
      "Unlocks easier breath support for vocal resonance (TC118) and projection (TC122).",
      "Works invisibly in any meeting without drawing attention.",
    ],
    whyMostFail: [
      "They chase fake 'power pose' chest-puffing instead of relaxed grounding.",
      "They try to hold stiff military posture all afternoon and tire out.",
      "They forget to exhale and drop shoulder tension after sitting up.",
    ],
  },
  fieldTip: {
    headline: "Feet flat, ribs lifted, shoulders down on the exhale.",
    body: "You don't need superhero poses in a corridor. Just uncross twisted legs, plant both feet evenly, lengthen lightly upward, and drop your shoulders as you breathe out.",
    example:
      'Plant feet + exhale shoulders down, then: "That\'s a fair pick-up. Which part caused the biggest hassle?"',
    dont: "Don't puff out your chest or lock your lower back rigidly.",
    do: "Give your lungs room and release shoulder tension on an exhale.",
  },
  method: [
    {
      step: "1",
      title: "Plant both feet",
      body: "Uncross tight ankles or knees and set both feet evenly on the floor.",
    },
    {
      step: "2",
      title: "Lengthen lightly through the ribs",
      body: "Sit or stand tall enough for a full easy breath without arching your back.",
    },
    {
      step: "3",
      title: "Exhale shoulders down",
      body: "Breathe out gently and let your neck and shoulders soften before saying your next sentence.",
      examples: [
        {
          label: "Grounded reply",
          text: '"That\'s a fair pick-up. Which part caused the biggest hassle?"',
        },
      ],
    },
  ],
  liveThreadClues: [
    "You realise mid-meeting you are collapsed over your laptop during pushback.",
    "You are standing awkwardly with all your weight locked on one hip.",
    "Shallow chest breathing kicks in right before you need to speak.",
    "Your shoulders creep toward your ears during a tense phone call.",
  ],
  depthDial: [
    {
      depth: "Invisible seated reset",
      useWhen: "Mid-meeting, video call, or phone chat",
      phrase: '"Give me one sec, let me sit up for this."',
    },
    {
      depth: "Standing balance",
      useWhen: "Mingling, presenting, or standing huddles",
      phrase: '"Here\'s where I stand on the timeline."',
    },
    {
      depth: "Pre-conversation reset",
      useWhen: "10 seconds before walking into a tough chat",
      phrase: '"Good, I\'m ready."',
    },
  ],
  commonMistakes: [
    {
      mistake: "Chest-puffed dominance pose",
      soundsLike: "Rigid shoulders, thrust chest, chin up.",
      better: "Balanced feet, relaxed soft shoulders, warm face.",
    },
    {
      mistake: "Forgetting the exhale",
      soundsLike:
        "Sitting up straight while still holding breath in the upper chest.",
      better:
        "Always pair sitting up with one quiet exhale that drops the shoulders.",
    },
    {
      mistake: "Treating it as a hormone trick",
      soundsLike:
        "Holding a two-minute superhero pose expecting magic confidence.",
      better:
        "Use a three-second physical reset for breathing ease and composure.",
    },
  ],
  recoveryPhrases: [
    "Felt myself getting tense there, give me a breath to reset.",
    "Sorry, stretched my back for a sec, keep going.",
    "Realised I was hunched and sounding short there, let's start again.",
    "Need a quick stand and stretch before the next item, carry on.",
    "Sorry, shoulders up around my ears today, nothing to do with you.",
  ],
  bestRecoveryLine:
    "Felt myself getting tense there, give me a breath to reset.",
  chains: [
    {
      label: "Steadying under heat",
      sequence:
        "Grounded posture reset, slow down under pressure, then steady voice projection",
      example: [
        '"Hold on, let\'s slow down and look at the facts."',
        '"Here\'s what I can commit to by Friday."',
      ],
    },
    {
      label: "Resetting after a slip",
      sequence:
        "Grounded posture reset, shaking off a social slip, then warm vocal baseline",
      example: [
        '"Felt myself getting tense there, give me a breath to reset."',
        '"Anyway, here\'s the main bit I wanted to cover."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC111",
      reason:
        "TC111 Arrival presence settles your rush at a doorway before entering; TC123 resets your posture mid-conversation whenever you catch yourself slumping or bracing.",
    },
    {
      id: "TC114",
      reason:
        "TC114 Calm stillness quiets fidgeting hands and feet while listening; TC123 aligns your base and breath first.",
    },
    {
      id: "TC118",
      reason:
        "TC118 Warm vocal resonance relies on the open ribcage and dropped shoulders that TC123 creates.",
    },
    {
      id: "TC031",
      reason:
        "TC031 Slow down under pressure steadies your speaking speed when adrenaline hits; TC123 anchors your body underneath it.",
    },
  ],
};
