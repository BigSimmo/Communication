import type { CardData } from "../card-types";

export const TC119: CardData = {
  id: "TC119",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC119/TC119_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC119/TC119_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC119/TC119_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC119/TC119_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC119/TC119_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Hostetter (2011), When do gestures communicate? A meta-analysis (Psychol Bull)",
      url: "https://doi.org/10.1037/a0022128",
    },
    {
      label:
        "Maricchiolo et al. (2009), Effects of hand gestures in persuasive speech (Lang Cogn Process)",
      url: "https://doi.org/10.1080/01690960802159929",
    },
    {
      label:
        "Hall, Horgan & Murphy (2019), Nonverbal communication (Annu Rev Psychol)",
      url: "https://doi.org/10.1146/annurev-psych-010418-103145",
    },
  ],
  whyItWorks:
    "Hostetter's (2011) meta-analysis found that hand gestures genuinely improve listener comprehension, especially for spatial, relational, or step-by-step ideas, and Maricchiolo et al. (2009) showed that illustrative gestures increase perceived competence and persuasiveness compared with locked-down hands or nervous self-touching. Reject pop-psych myths about secret 'open-palm compliance tricks' or 'crossed arms always signal hostility' (Hall et al., 2019; people often cross arms simply when chilly or comfortable). Keep your hands visible and relaxed, gesture naturally when illustrating counts, contrasts, or sizes, and let them rest cleanly when you listen (TC114).",
  whatItIsNot: [
    "It is not rehearsed 'power-steepling' or politician thumb-chopping.",
    "It is not endless windmill arm-waving when nothing spatial is being explained.",
    "It is not pointing fingers at people's faces.",
    "It is not banning crossed arms when you are cold or comfortable listening.",
    "It is not a requirement for people who naturally gesture less, since visible and relaxed hands are the goal.",
  ],
  overview: {
    coreFormula: [
      "Bring hands out of pockets or behind your back + gesture lightly in the mid-torso zone when counting, comparing, or showing scale + let hands rest quietly when finished.",
      "Contrast: \"So on one hand it's great, on the other it's a lot of travel.\"",
      'Steps: "Step one is sorting access, step two is testing."',
      'Repair: "Talking with my hands here, nearly knocked my mug over."',
    ],
    minimumViableMove:
      "Keep your hands visible and uncrossed, moving naturally with your points as you speak.",
    impact: "Medium",
    difficulty: "Easy",
    misuse:
      "Performing rehearsed robotic gestures that don't match your words, or waving arms so broadly you crowd nearby people or knock drinks over.",
    bestFor: [
      "Explaining two options, timelines, or pros and cons clearly.",
      "Telling a lively story where movement brings the scene to life.",
      "Speaking on video calls (keeping gestures high enough to sit naturally in frame).",
      "Breaking the habit of stuffing hands deep into pockets when nervous.",
      "Making directions, layouts, or sizes immediately easy to picture.",
      "Describing a room layout or a route to a friend.",
    ],
  },
  notFor: [
    "Listening to someone share tough feedback or emotional news (rest in TC114 Calm stillness).",
    "Tightly packed tables or narrow lifts where wide arm movements bump neighbours.",
    "Using forced palm-up 'tricks' while trying to look open when you actually disagree.",
    "Delivering a quiet one-word answer where gestures would look theatrical.",
    "Holding a baby, a tray or a hot drink, where your hands are already busy.",
    "Quiet, heavy topics where large gestures would feel out of place.",
  ],
  phraseBank: [
    {
      id: "quick",
      label: "Quick",
      tag: "Short everyday pointers",
      tone: "Quick",
      phrases: [
        "There's two quick bits to it.",
        "Roughly this big, give or take.",
        "Put it this way.",
        "Three quick things.",
        "Picture it like this.",
        "Right down that end.",
        "About this much.",
        "Two ways to do it.",
      ],
    },
    {
      id: "warm",
      label: "Warm",
      tag: "Stories, directions, and contrasts",
      tone: "Warm",
      phrases: [
        "So on one hand it's great, on the other it's a lot of travel.",
        "Picture the corner right near the station.",
        "That whole stretch from here to the river.",
        "Wait till you see how wide that room actually is.",
        "One side was sunny, the other side was blowing a gale.",
        "First we tried the back gate, then walked right around.",
        "It was a long, winding road.",
        "Imagine the table stretching right across the room.",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Options, steps, and timelines",
      tone: "Professional",
      phrases: [
        "We have two main options on the table.",
        "Step one is sorting access, step two is testing.",
        "Here's where the two timelines split.",
        "The first bit covers the budget, the second covers staffing.",
        "From here to Thursday, this is all we need to finish.",
        "Those two pieces fit together like this.",
        "Let's compare the two proposals side by side.",
        "We're here now, and the goal is over there.",
      ],
    },
    {
      id: "direct",
      label: "Direct",
      tag: "Separating clear points",
      tone: "Direct",
      phrases: [
        "Let's keep those two decisions separate.",
        "First thing first.",
        "Here is the gap between the two quotes.",
        "This side is fixed, that side has room to move.",
        "One priority today, then everything else waits.",
        "Pick one: this or that.",
        "This part is done, and this part isn't.",
      ],
    },
    {
      id: "repair",
      label: "Repair",
      tag: "Laughing off an over-enthusiastic wave",
      tone: "Repair",
      phrases: [
        "Talking with my hands here, nearly knocked my mug over.",
        "Let me draw it out quickly, easier than waving my hands around.",
        "Sorry, nearly took out your water glass there.",
        "Getting animated about traffic again, let me slow down.",
        "Hard to explain without a whiteboard, here's the simple version.",
        "I'm all over the place with my hands today.",
        "Sorry, I got carried away with the gestures.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes",
      tag: "Clear framing in talks and pitches",
      tone: "High-stakes",
      phrases: [
        "Everything sits on two clear pillars.",
        "Here is the exact trade-off we are choosing between.",
        "On the left is the safe path, on the right is the fast path.",
        "Three results matter most from this trial.",
        "We can close that gap in two straightforward steps.",
        "Everything we've built leads to this decision.",
        "Let me show you how the three pieces connect.",
      ],
    },
    {
      id: "video-table",
      label: "Video / seated",
      tag: "In-frame and across-the-table clarity",
      tone: "Professional",
      phrases: [
        "Hold up, let me show you the rough layout.",
        "Two quick checks before we finish the call.",
        "Half the crew is over here, half is on site.",
        "Put both dates side by side and it's obvious.",
        "Here's how the weekend roster lines up.",
        "I'll hold it up so you can see the size.",
        "Three things on my list, counting them off now.",
      ],
    },
    {
      id: "directions",
      label: "Directions and layouts",
      tag: "Showing space with your hands",
      tone: "Quick",
      phrases: [
        "Go straight down here and turn left at the lights.",
        "The car park is just around the back.",
        "It's about two metres wide.",
        "Put the couch against that wall.",
        "The kitchen is on the left and the bathroom is on the right.",
      ],
    },
  ],
  decisionTree: [
    {
      condition:
        "You realise your hands are shoved in pockets or gripped behind your back",
      action:
        "Bring one or both hands out naturally while illustrating your next contrast or count.",
      phrase: "We have two main options on the table.",
    },
    {
      condition: "You are on a video call and gesturing below the camera frame",
      action:
        "Sit back slightly or lift hands naturally near chest height so movements don't look like hidden fidgeting.",
      phrase: "Step one is sorting access, step two is testing.",
    },
    {
      condition:
        "You finish making your point and the other person starts talking",
      action: "Let your hands drop easily to rest on the table or lap (TC114).",
      phrase: "What's your take on those two?",
    },
    {
      condition: "An enthusiastic gesture nearly clips a glass or napkin",
      action:
        "Smile lightly, move the cup an inch aside, and carry straight on.",
      phrase: "Talking with my hands here, nearly knocked my mug over.",
    },
    {
      condition:
        "You are describing something big or small and can't find the words for the size",
      action: "Show the size with your hands, then say it in a few words.",
      phrase: "Roughly this big, give or take.",
    },
    {
      condition: "You catch your arms crossed while you explain something",
      action:
        "Uncross, let your hands settle at waist height, and start with a count.",
      phrase: "Three quick things.",
    },
  ],
  ladder: [
    {
      weak: "Standing stiffly with hands jammed deep in trouser pockets, rocking slightly while explaining two options.",
      better: "Takes one hand out briefly, then puts it straight back in.",
      best: '"We have two main options on the table."',
    },
    {
      weak: "Forced politician thumb-jabbing on every single syllable.",
      better: "Hands moving constantly with no link to words.",
      best: '"Step one is sorting access, step two is testing."',
    },
    {
      weak: "Locked-off arms while describing directions or sizes.",
      better: "Tiny twitch of a finger under the table.",
      best: '"Picture the corner right near the station."',
    },
    {
      weak: "Describes a layout with hands flat on the table the whole time.",
      better: '"The kitchen is on the left."',
      best: '"The kitchen is on the left and the bathroom is on the right."',
    },
  ],
  scenarios: [
    {
      situation: "Explaining two competing options at a work table",
      move: "Place one open hand lightly left, the other right as you separate the choices, then rest.",
      phrase: "So on one hand it's great, on the other it's a lot of travel.",
    },
    {
      situation: "Giving walking directions or describing a venue",
      move: "Keep hands at mid-torso height and sketch the corner and layout cleanly.",
      phrase: "Picture the corner right near the station.",
    },
    {
      situation: "Standing up to give a short update without a lectern",
      move: "Keep hands out of pockets at waist-to-chest height, moving naturally only on counts and contrasts.",
      phrase: "We have two main options on the table.",
    },
    {
      situation: "Presenting on a video call",
      move: "Angle your laptop slightly further back so natural chest-level gestures fit cleanly inside the frame.",
      phrase: "Step one is sorting access, step two is testing.",
    },
    {
      situation: "Nearly knocking a drink while animated",
      move: "Acknowledge with light ease and stay relaxed.",
      phrase: "Talking with my hands here, nearly knocked my mug over.",
    },
    {
      situation: "Telling a story about a big fish or a place you visited",
      move: "Let your hands show the size and the movement while your voice stays steady.",
      phrase: "Wait till you hear how big it was.",
    },
  ],
  calibration: {
    working: [
      "Listeners follow two-part contrasts and steps on the first pass.",
      "Your hands feel natural and unforced, resting easily whenever you stop talking.",
      "People nod along visually when you show scale or separation.",
      "People ask fewer which-one-do-you-mean questions.",
      "Your own thinking feels clearer when your hands lay out the pieces.",
      "You feel less stiff when you speak, whether standing or sitting.",
    ],
    adjust: [
      "You catch yourself gesturing nonstop on filler words: keep hands still until a real count, contrast, or size comes up.",
      "Your gestures feel tiny and cramped near your stomach: give yourself a little more room in the mid-torso zone.",
      "You're gesturing near someone's face across a tiny café table: keep movements compact and open.",
      "Your hands flap on every word: pick two or three key moments a minute and leave the rest still (TC114).",
      "Your gestures vanish on video: raise them to chest height inside the frame and sit slightly back.",
      "You repeat the same gesture every time: let your hands follow the idea, such as wide for big and tight for small.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Notice where your hands hide",
      task: "Pay attention today to whether your hands go into pockets, behind your back, or under the desk whenever you speak.",
    },
    {
      day: "Day 2",
      title: "Hold a cup lightly or keep hands free",
      task: "In one standing chat today, leave pockets empty so one hand is free to gesture easily as you talk.",
    },
    {
      day: "Day 3",
      title: "Gesture on 'one vs two'",
      task: "Use a simple left-hand / right-hand split once today while explaining two options or pros and cons.",
    },
    {
      day: "Day 4",
      title: "Camera frame check",
      task: "Sit back a few centimetres on one video call so natural chest-height gestures are gently visible.",
    },
    {
      day: "Day 5",
      title: "Story scale rep",
      task: "Describe a place, size, or route to a friend using natural hand movements instead of keeping arms pinned.",
    },
    {
      day: "Day 6",
      title: "Rest when done",
      task: "Notice your hands dropping smoothly back onto the table as soon as you finish your sentence (pairing with TC114).",
    },
    {
      day: "Day 7",
      title: "Natural vs rehearsed check",
      task: "Check that every gesture felt linked to actual meaning rather than memorised hand poses.",
    },
  ],
  checklist: [
    "Were my hands out of pockets and visible rather than hidden away?",
    "Did my gestures match actual ideas (counts, contrasts, sizes) rather than random flapping?",
    "Did I avoid finger-pointing or rehearsed 'steeple' poses?",
    "Did my hands rest quietly once I handed the turn back?",
    "Did my hands stay at roughly waist to chest height rather than up near my face?",
    "Did I let my gestures follow the idea instead of a script?",
  ],
  example: {
    without: [
      '(Standing stiffly with both hands jammed deep in pockets, rocking slightly): "So the back room splits into two bits, one is storage and the other is desks, or maybe we swap them."',
      'Colleague: "Wait, which side has the window again?"',
      "Why it's weak: hiding hands stiffens your whole delivery and forces the listener to picture layout purely from words.",
    ],
    with: [
      "(Hands free at waist level, gesturing naturally left and right to separate the two spaces, then letting hands drop when finished.)",
      'You: "Step one is sorting access, step two is testing. Here\'s where the two timelines split."',
      'Colleague: "Got it, that makes way more sense."',
      "Why this works: simple, uncluttered gestures show structure visually, boosting comprehension with zero extra words.",
    ],
    note: "Good gestures are just thinking out loud with your hands, then letting them rest.",
  },
  influencePayoff: {
    feeling: '"I could picture exactly what they meant straight away."',
    principle:
      "Illustrative hand gestures off-load spatial and structural meaning, helping listeners grasp ideas faster while reading you as engaged and confident.",
    gains: [
      "Makes complex comparisons, layouts, and sequences effortless to follow.",
      "Breaks stiff 'hands-in-pockets' or 'locked behind the desk' habits.",
      "Lifts energy naturally on video calls and standing updates.",
    ],
    whyMostFail: [
      "They try memorised 'power gestures' like finger-steepling that look contrived.",
      "They wave constantly on every syllable instead of highlighting key structure.",
      "They sit too close to a webcam so only their floating head appears.",
    ],
  },
  fieldTip: {
    headline: "Gesture on meaning, rest on silence.",
    body: "Keep hands out of pockets and let them illustrate real counts, sizes, and contrasts in the mid-torso zone. As soon as you finish speaking, let them rest quietly.",
    example:
      "\"On one hand it's great, on the other it's a lot of travel.\" (hands naturally separate the two options, then rest)",
    dont: "Don't point fingers at faces or memorise politician poses.",
    do: "Let natural hand movement reinforce structure, then return to calm stillness.",
  },
  method: [
    {
      step: "1",
      title: "Free your hands",
      body: "Keep hands out of tight pockets or clasped behind your back when standing to speak.",
    },
    {
      step: "2",
      title: "Tie movement to meaning",
      body: "Gesture naturally in the mid-torso zone when counting (1-2-3), separating options, or showing scale.",
      examples: [
        {
          label: "Contrast",
          text: '"We have two main options on the table."',
        },
      ],
    },
    {
      step: "3",
      title: "Drop back to rest",
      body: "Let your hands return smoothly to your lap, table, or sides when listening (TC114).",
    },
    {
      step: "4",
      title: "Match the size to the room",
      body: "Use smaller gestures at a café table or on video, and slightly wider ones in a larger room.",
    },
    {
      step: "5",
      title: "Check how it lands",
      body: "Watch whether people follow your layout or your count without asking you to repeat it. If they look puzzled, add one clearer gesture.",
    },
  ],
  liveThreadClues: [
    "Your hands are jammed in your pockets while explaining an idea.",
    "You are describing two options, a timeline, or a physical layout.",
    "Only your disembodied head is visible on a video call.",
    "You feel stiff standing up to tell a story or give an update.",
    "You are about to describe a size, a route or a place.",
    "You catch yourself counting points on your fingers under the desk.",
  ],
  depthDial: [
    {
      depth: "Uncross & visible",
      useWhen: "Casual seated chat or holding a drink lightly at waist height",
      phrase: '"There\'s two quick bits to it."',
    },
    {
      depth: "Illustrative beat",
      useWhen: "Explaining two options, steps, or contrasts",
      phrase: '"Step one is sorting access, step two is testing."',
    },
    {
      depth: "Open room reach",
      useWhen: "Group story, workshop, or presentation",
      phrase: '"Here\'s where the two timelines split."',
    },
    {
      depth: "Seated and small",
      useWhen: "At a café table or on video, with small hand movements",
      phrase: '"Roughly this big, give or take."',
    },
  ],
  commonMistakes: [
    {
      mistake: "Memorised 'steeple' poses",
      soundsLike: "Fingertips pressed together like a cartoon villain.",
      better:
        "Keep fingers relaxed and only gesture when illustrating a point.",
    },
    {
      mistake: "Finger pointing",
      soundsLike: "Jabbing an index finger toward someone during disagreement.",
      better: "Use a relaxed open hand toward the table or whiteboard instead.",
    },
    {
      mistake: "Constant windmill waving",
      soundsLike: "Hands flying nonstop on filler words.",
      better: "Save gestures for counts, contrasts, and space, then rest.",
    },
    {
      mistake: "Gesturing above the shoulders",
      soundsLike: "Arms flying up near your face while you talk.",
      better: "Keep movement between waist and chest.",
    },
    {
      mistake: "Pointing at your audience",
      soundsLike: "A finger aimed at one person while you make a point.",
      better: "Use an open palm instead.",
    },
    {
      mistake: "Hands too tiny to see",
      soundsLike: "Twitching fingers near your stomach that nobody can read.",
      better: "Give the gesture a little more room in the mid-torso zone.",
    },
    {
      mistake: "Gesturing at the wrong moment",
      soundsLike: "A big wave on a throwaway word like anyway.",
      better: "Save the gesture for the count, contrast or size.",
    },
  ],
  recoveryPhrases: [
    "Talking with my hands here, nearly knocked my mug over.",
    "Let me draw it out quickly, easier than waving my hands around.",
    "Sorry, nearly took out your water glass there.",
    "Getting animated about traffic again, let me slow down.",
    "Hard to explain without a whiteboard, here's the simple version.",
    "Let me put my hands down and say that more simply.",
    "I'm waving my hands about, sorry, so the short version is two options.",
  ],
  bestRecoveryLine: "Talking with my hands here, nearly knocked my mug over.",
  chains: [
    {
      label: "Clear explanation",
      sequence:
        "Natural open gestures, plain-English translation, then vocal pace and contrast",
      example: [
        '"We have two main options on the table."',
        '"Step one is sorting access, step two is testing."',
      ],
    },
    {
      label: "Speak then listen",
      sequence:
        "Natural open gestures, downward inflection, then calm stillness",
      example: [
        '"Let\'s keep those two decisions separate."',
        '"What\'s your read on the first one?"',
      ],
    },
    {
      label: "Story with scale",
      sequence:
        "Natural open gestures, micro-story framing, then vocal pace and contrast",
      example: [
        '"So the fish was about this long."',
        '"Then it jumped right off the line."',
      ],
    },
    {
      label: "Meeting comparison",
      sequence:
        "Natural open gestures, side-by-side problem framing, then summary check",
      example: [
        '"Here are the two options side by side."',
        '"So we\'re choosing between speed and cost, have I got that right?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC114",
      reason:
        "TC114 Calm stillness quiets distracting fidgets while listening; TC119 brings purposeful hand movement back in while explaining.",
    },
    {
      id: "TC120",
      reason:
        "TC120 Open group stance opens your torso and feet to welcome newcomers; TC119 keeps your hands equally open and clear.",
    },
    {
      id: "TC115",
      reason:
        "TC115 Vocal pace and contrast pairs naturally with visual gestures to separate context from your main point.",
    },
    {
      id: "TC148",
      reason:
        "TC148 Plain-English translation simplifies technical wording while TC119 illustrates the shape visually.",
    },
    {
      id: "TC126",
      reason:
        "TC126 Micro-story framing gives your gestures a scene to show instead of random movement.",
    },
    {
      id: "TC129",
      reason:
        "TC129 Side-by-side problem framing is a natural fit for left-and-right hand placement.",
    },
  ],
};
