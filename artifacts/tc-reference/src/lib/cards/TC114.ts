import type { CardData } from "../card-types";

export const TC114: CardData = {
  id: "TC114",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC114/TC114_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC114/TC114_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC114/TC114_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC114/TC114_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC114/TC114_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Burgoon & Le Poire (1999), Nonverbal cues and interpersonal judgments of composure (Commun Monogr)",
      url: "https://doi.org/10.1080/03637759909376467",
    },
    {
      label:
        "Harrigan et al. (1996), Detecting anxiety and defensiveness from visual and auditory cues (J Pers)",
      url: "https://doi.org/10.1111/j.1467-6494.1996.tb00526.x",
    },
  ],
  whyItWorks:
    "Restless self-touching and fidgeting—pen clicking, ring twisting, knee bouncing, or rapid bobble-head nodding—signal nervousness or impatience to observers (Harrigan et al., 1996), whereas relaxed postural steadiness strongly increases perceived composure and credibility (Burgoon & Le Poire, 1999). Calm stillness is relaxed poise, not freezing like a statue or holding your breath. And it should never be used to police natural neurodivergent movement or stimming: aim simply for quiet, comfortable grounding when restless habits are pulling focus away from your words.",
  whatItIsNot: [
    "It is not sitting rigidly at military attention or locking every muscle.",
    "It is not holding your breath or turning stone-faced while listening.",
    "It is not policing subtle neurodivergent movement that helps you focus quietly.",
    "It is not banning expressive hand gestures when you are actually explaining something (use TC119 Natural open gestures for that).",
    "It is not hiding your feelings, since you can still look interested and warm.",
  ],
  overview: {
    coreFormula: [
      "Plant both feet evenly + let hands rest softly on table, lap, or loosely by your sides + breathe normally + slow rapid nodding to one unhurried nod.",
      'Listening: "Take your time, I\'m not rushing off." (pen down, quiet hands)',
      'Landing a point: "No, I can\'t sign off on that as it sits." (feet still, hands resting)',
      'Repair: "Sorry for clicking that pen, carry on."',
    ],
    minimumViableMove:
      "Quiet your hands, feet, and head nods while listening or landing an important point.",
    impact: "Medium",
    difficulty: "Medium",
    misuse:
      "Freezing so stiffly that you stop blinking or nodding altogether, which makes you look tense or judgemental instead of calm.",
    bestFor: [
      "Listening to hard feedback or criticism without fidgeting defensively.",
      "Holding steady while someone tries to rattle or rush you.",
      "Replacing rapid 'yep-yep-yep' head nodding with calm attention.",
      "Standing to make a short point or toast without swaying side to side.",
      "Staying grounded during banter, teasing, or an indirect dig.",
      "Sitting through a long meeting or family dinner without fidgeting.",
    ],
  },
  notFor: [
    "Expressive storytelling or explaining spatial ideas where natural gestures help clarity (TC119).",
    "Casual banter where a stiff, motionless posture makes you look tense.",
    "Long meetings where discreet quiet movement (shifting weight or holding a pen calmly) keeps you comfortable.",
    "Any moment where forced stillness makes you hold your breath.",
    "A long flight or train seat where shifting around is simply needed to stay comfortable.",
    "Dancing, sport or any activity where movement is the point.",
  ],
  phraseBank: [
    {
      id: "quick",
      label: "Quick",
      tag: "Calm listening cues",
      tone: "Quick",
      phrases: [
        "Right, I'm with you.",
        "Keep going, I'm listening.",
        "Yep, got it.",
        "Makes sense, carry on.",
        "Okay, I follow.",
        "Go ahead.",
        "Mm, I hear you.",
        "Fair enough, go on.",
      ],
    },
    {
      id: "warm",
      label: "Warm",
      tag: "Putting restless habits aside",
      tone: "Warm",
      phrases: [
        "Take your time, I'm not rushing off.",
        "Let me just put my pen down so I'm listening properly.",
        "That makes sense.",
        "I'm glad you brought this up, go ahead.",
        "No rush, I'm right here.",
        "Tell me the rest of how that played out.",
        "Take as long as you need.",
        "I'm happy to sit with this for a bit.",
      ],
    },
    {
      id: "professional",
      label: "Professional",
      tag: "Meetings, reviews, and numbers",
      tone: "Professional",
      phrases: [
        "Let's look at the numbers calmly.",
        "My read is straightforward.",
        "I hear the concern, let's check the timeline.",
        "Thanks for telling me straight. Give me an example so I've got it right.",
        "Let's take a steady look at the options.",
        "I appreciate the honest read on this.",
        "Let's walk through it step by step.",
        "Thanks, I'd like to take that in before I respond.",
      ],
    },
    {
      id: "direct",
      label: "Direct",
      tag: "Holding ground steadily",
      tone: "Direct",
      phrases: [
        "No, I can't sign off on that as it sits.",
        "Here's where I stand.",
        "Let's keep this simple and clear.",
        "That's not a change we can make today.",
        "I hear you, and my answer stays no.",
        "I'm not changing the plan today.",
        "That's a firm no from me, but I'm happy to explain.",
      ],
    },
    {
      id: "repair",
      label: "Repair",
      tag: "Owning a noisy fidget lightly",
      tone: "Repair",
      phrases: [
        "I'm fidgeting because I've had too much coffee, not because I'm rushing you.",
        "Sorry for clicking that pen, carry on.",
        "Didn't mean to look impatient there, I'm listening.",
        "Sorry, was tapping my foot out of habit. Keep going.",
        "Let me put my mug down so I'm not fiddling while you talk.",
        "Sorry, I was bouncing my leg, I'll stop.",
        "Apologies for the tapping, carry on.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes",
      tag: "Tough feedback and heat",
      tone: "High-stakes",
      phrases: [
        "I'm listening. Tell me which part missed the mark.",
        "I don't need to jump in yet, finish your point.",
        "Let's stay steady and sort out the facts first.",
        "I'm not going anywhere, let's talk it through.",
        "Give me one beat to take that in cleanly.",
        "I want to take this in properly before I answer.",
        "Let me think about that for a moment.",
      ],
    },
    {
      id: "anchored",
      label: "Anchored / standing",
      tag: "Toasts, updates, and groups",
      tone: "Professional",
      phrases: [
        "Thanks everyone for coming tonight.",
        "Quick update from our side before we wrap up.",
        "One thing I want to leave with the room.",
        "Really appreciate the work everyone put into this.",
        "Let's keep the focus on Friday's deadline.",
        "Thanks, everyone, I'll keep this brief.",
        "Here's what I'd like us to do next.",
      ],
    },
    {
      id: "family-friends",
      label: "With family",
      tag: "Settled and unhurried at home",
      tone: "Warm",
      phrases: [
        "Come and sit down, Dad, I'm not going anywhere.",
        "Take your time, love, there's no hurry.",
        "I'll put the phone away and just listen.",
        "Let's sit on the couch and have a proper chat.",
        "Okay, tell me the whole story.",
      ],
    },
  ],
  decisionTree: [
    {
      condition:
        "You notice your fingers clicking a pen or twisting a ring while listening",
      action:
        "Put the pen down gently and rest your hands open on the table or lap.",
      phrase: "Let me just put my pen down so I'm listening properly.",
    },
    {
      condition: "You realise you are nodding rapidly like a bobble-head",
      action:
        "Pause your head movement, breathe normally, and give one calm nod every few lines.",
      phrase: "Keep going, I'm listening.",
    },
    {
      condition:
        "You catch yourself swaying or shifting weight while standing to speak",
      action:
        "Plant both feet flat shoulder-width apart with knees soft and finish your sentence.",
      phrase: "One thing I want to leave with the room.",
    },
    {
      condition: "Someone notices your fidgeting or asks if you're in a hurry",
      action: "Stop the habit straight away and reassure them lightly.",
      phrase:
        "I'm fidgeting because I've had too much coffee, not because I'm rushing you.",
    },
    {
      condition: "You feel your leg bouncing under the table",
      action: "Press both feet flat on the floor and let your knees soften.",
      phrase: "Sorry, I was bouncing my leg, I'll stop.",
    },
    {
      condition: "Someone makes a sharp remark and your hands tighten",
      action:
        "Open your hands, take one breath, and answer at your normal pace.",
      phrase: "Let me think about that for a moment.",
    },
  ],
  ladder: [
    {
      weak: "Twisting watch strap, bouncing knee, rapid nodding 'yep yep yep' while receiving feedback.",
      better: "Stops bouncing knee, though still clicks pen.",
      best: '"Thanks for telling me straight. Give me an example so I\'ve got it right."',
    },
    {
      weak: "Swaying back and forth while delivering a boundary.",
      better: "Stands still briefly, then crosses arms tightly.",
      best: '"No, I can\'t sign off on that as it sits."',
    },
    {
      weak: "Frozen upright like a statue without breathing or blinking.",
      better: "Relaxed posture with occasional quiet fidget.",
      best: '"Take your time, I\'m not rushing off."',
    },
    {
      weak: "Rocks from heel to toe while giving an update.",
      better: '"Sorry, I\'m restless today." (still rocking)',
      best: "\"Here's what I'd like us to do next.\"",
    },
  ],
  scenarios: [
    {
      situation: "Receiving critical feedback from a colleague or partner",
      move: "Plant both feet, rest your hands lightly on the table, breathe normally, and hold rapid nodding back.",
      phrase:
        "Thanks for telling me straight. Give me an example so I've got it right.",
    },
    {
      situation: "Saying no in a tense meeting",
      move: "Keep hands quiet on the last sentence so physical fidgeting doesn't undermine your calm.",
      phrase: "No, I can't sign off on that as it sits.",
    },
    {
      situation: "Standing to give a short update or toast",
      move: "Balance evenly on both feet with soft knees instead of rocking heel to toe.",
      phrase: "Quick update from our side before we wrap up.",
    },
    {
      situation: "Handling a subtle dig or sharp remark",
      move: "Stay physically still for one breath before answering so you don't flinch or rush.",
      phrase: "I'm not sure how to read that. What did you mean?",
    },
    {
      situation: "Catching yourself clicking a pen in a quiet room",
      move: "Set the pen down cleanly and own it in five words if anyone glanced.",
      phrase: "Sorry for clicking that pen, carry on.",
    },
    {
      situation: "Waiting in a lobby before a meeting",
      move: "Keep your hands resting and your feet planted instead of pacing or checking your phone over and over.",
      phrase: "Thanks, I'm happy to wait.",
    },
  ],
  calibration: {
    working: [
      "The other person slows down and feels less rushed to finish.",
      "Your voice sounds steadier because your breathing isn't jangled by restless movement.",
      "Hard points land with calm weight without needing louder volume.",
      "People finish their whole sentence without you jumping in.",
      "You feel less jumpy inside, because slower movement settles your breathing.",
      "Colleagues bring you harder topics because you look steady.",
    ],
    adjust: [
      "You feel locked up or rigid: drop your shoulders on an exhale and soften your knees.",
      "The other person looks unsure if you're taking it in: add one slow nod or 'Yeah, got it.'",
      "You are explaining a spatial or two-part idea: bring in natural open gestures (TC119) while you speak, then rest again.",
      "You feel stiff after a long meeting: shift your weight gently every few minutes rather than freezing.",
      "People think you're not interested: add a slow nod and a small murmur like mm (TC033).",
      "Your hands go to your pockets or crossed arms and look closed: rest them on the table or let them hang loosely.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot your personal fidget",
      task: "Notice your main nervous tell today: pen clicking, leg bouncing, ring twisting, face touching, or fast nodding.",
    },
    {
      day: "Day 2",
      title: "Put the prop down",
      task: "In two meetings or catch-ups, put pens and phones onto the table out of your hands while listening.",
    },
    {
      day: "Day 3",
      title: "Slow the nod",
      task: "In one conversation today, trade rapid nodding for one unhurried nod and a calm 'Yeah, makes sense.'",
    },
    {
      day: "Day 4",
      title: "Standing anchor",
      task: "While waiting in a line or standing in a chat, notice your weight and plant it evenly across both feet with relaxed knees.",
    },
    {
      day: "Day 5",
      title: "Stillness on the key line",
      task: "Land one clear decision or limit today with quiet hands and a relaxed exhale.",
    },
    {
      day: "Day 6",
      title: "Stillness while receiving",
      task: "When someone gives you pushback or critique today, keep hands resting softly for the first 10 seconds before replying.",
    },
    {
      day: "Day 7",
      title: "Relaxed vs stiff check",
      task: "Review the week: check that your stillness felt comfortable and breathing stayed easy, never statue-stiff.",
    },
  ],
  checklist: [
    "Were my hands resting easily instead of clicking, picking, or bouncing?",
    "Did I keep my breathing relaxed so stillness didn't turn rigid?",
    "Did I slow rapid nodding down to calm, attentive nods?",
    "Did I let natural gestures return when explaining ideas, then rest when listening?",
    "Did I allow small natural movements, like a blink, a breath or one slow nod?",
    "Did I notice my main fidget early and set it down?",
  ],
  example: {
    without: [
      "(Someone gives you tricky feedback while you twist your watch strap, bounce your knee, and nod rapidly: 'yep yep yep'.)",
      'Colleague: "Look, forget it if you\'re in a rush."',
      "Why it's weak: restless motion reads as rattled impatience, making the speaker feel unwanted.",
    ],
    with: [
      "(Hands resting quietly on the table, feet flat, steady breathing, one calm nod.)",
      'You: "Thanks for telling me straight. Give me an example so I\'ve got it right."',
      'Colleague: "Sure, it was mainly the Tuesday handover email."',
      "Why this works: physical steadiness shows you can hear honest input without flapping or rushing them out the door.",
    ],
    note: "Calm stillness is simply taking the distracting background static out of your body language.",
  },
  influencePayoff: {
    feeling: '"They weren\'t rattled at all, they just listened cleanly."',
    principle:
      "Quiet, relaxed posture signals composure and emotional steadiness, letting both listening and firm statements carry more weight.",
    gains: [
      "Makes you look composed during tough feedback or banter.",
      "Prevents fidgets from making calm people think you're impatient.",
      "Pairs directly with pauses and downward inflection to give boundaries weight.",
    ],
    whyMostFail: [
      "They try to freeze completely and end up holding their breath.",
      "They forget to put clicky pens or phones down before a tough chat.",
      "They suppress natural expressive gestures while talking instead of only resting between points.",
    ],
  },
  fieldTip: {
    headline: "Quiet the noise, keep the breath.",
    body: "You don't need to sit like a statue. Just put the pen down, plant both feet, slow your nodding, and let your hands rest comfortably when you're listening or landing a key point.",
    example:
      '"Thanks for telling me straight. Give me an example so I\'ve got it right." (hands resting softly on table)',
    dont: "Don't lock your knees or stop breathing to look calm.",
    do: "Rest your hands lightly and breathe normally.",
  },
  method: [
    {
      step: "1",
      title: "Park distracting props",
      body: "Set pens, coffee stirrers, or phones down on the table before a serious chat so your fingers aren't tempted.",
    },
    {
      step: "2",
      title: "Plant feet and rest hands",
      body: "Rest both feet evenly on the floor and place your hands softly on the table, lap, or loosely at your sides.",
    },
    {
      step: "3",
      title: "Trade rapid nodding for one unhurried nod",
      body: "Keep breathing steadily and acknowledge with one slow nod every few sentences rather than rapid bobbing.",
      examples: [
        {
          label: "Steady cue",
          text: '"Keep going, I\'m listening."',
        },
      ],
    },
    {
      step: "4",
      title: "Hold quiet on your key sentence",
      body: "Keep hands calm on the main decision or boundary, then resume natural movement once the exchange flows again.",
    },
    {
      step: "5",
      title: "Release gently after the moment",
      body: "Once the tough moment passes, let your shoulders and hands loosen so that stillness doesn't turn into tension.",
    },
  ],
  liveThreadClues: [
    "You catch yourself clicking a pen or tapping a foot in a meeting.",
    "Someone is giving you hard feedback or complaining.",
    "You are nodding very fast while waiting for your turn to talk.",
    "You are standing to speak and feel yourself swaying side to side.",
    "Banter or a sharp comment comes your way and you want to stay unflustered.",
    "You feel your face and shoulders tightening as someone speaks bluntly.",
  ],
  depthDial: [
    {
      depth: "Hands quiet",
      useWhen: "Seated catch-up, interview, or listening to feedback",
      phrase: '"Let me just put my pen down so I\'m listening properly."',
    },
    {
      depth: "Slow nod",
      useWhen: "Someone stressed is venting or explaining something tricky",
      phrase: '"Take your time, I\'m not rushing off."',
    },
    {
      depth: "Anchored delivery",
      useWhen: "Making a firm boundary or hard call",
      phrase: '"No, I can\'t sign off on that as it sits."',
    },
    {
      depth: "Standing and speaking",
      useWhen: "A short speech or update on your feet",
      phrase: '"Thanks, everyone, I\'ll keep this brief."',
    },
  ],
  commonMistakes: [
    {
      mistake: "Statue stiffness",
      soundsLike: "Locked shoulders, frozen face, holding breath.",
      better: "Keep breathing normally and let your face stay warm.",
    },
    {
      mistake: "Killing expressive gestures",
      soundsLike:
        "Keeping hands pinned stiffly down while telling a lively story.",
      better:
        "Use natural open gestures (TC119) while illustrating points, rest when listening.",
    },
    {
      mistake: "Machine-gun nodding",
      soundsLike: "Fast repeated nods that read as 'hurry up and finish'.",
      better: "One unhurried nod with calm eye contact.",
    },
    {
      mistake: "Holding props while stressed",
      soundsLike: "Twisting paperclips, snapping pens, spinning rings.",
      better: "Leave props on the table and rest hands openly.",
    },
    {
      mistake: "Folded arms as a stillness shortcut",
      soundsLike: "Crossing your arms tightly to stop your hands moving.",
      better: "Rest your hands on the table or loosely at your sides.",
    },
    {
      mistake: "Frozen face",
      soundsLike:
        "No blinking or expression while someone shares something tricky.",
      better: "Keep your face soft and let small expressions through.",
    },
    {
      mistake: "Fidgeting with your phone instead",
      soundsLike: "Spinning your phone or checking it under the table.",
      better:
        "Place it face down and out of reach before the conversation starts.",
    },
  ],
  recoveryPhrases: [
    "I'm fidgeting because I've had too much coffee, not because I'm rushing you.",
    "Sorry for clicking that pen, carry on.",
    "Didn't mean to look impatient there, I'm listening.",
    "Sorry, was tapping my foot out of habit. Keep going.",
    "Let me put my mug down so I'm not fiddling while you talk.",
    "That was my restless leg, nothing to do with you. Keep going.",
    "I'm just shifting my chair, and I'm listening to every word.",
  ],
  bestRecoveryLine: "Sorry for clicking that pen, carry on.",
  chains: [
    {
      label: "Receiving hard feedback",
      sequence:
        "Calm stillness, grounded posture reset, then receive feedback well",
      example: [
        '"Thanks for telling me straight. Give me an example so I\'ve got it right."',
        '"Okay, let me make sure I\'ve got the main part."',
      ],
    },
    {
      label: "Handling banter",
      sequence: "Calm stillness, then playful banter deflection",
      example: [
        '"Fair call, I definitely earned that one."',
        '"Anyway, back to Friday\'s plan."',
      ],
    },
    {
      label: "Calm under a dig",
      sequence: "Calm stillness, then fogging",
      example: [
        '"That\'s fair, I can see why it looks that way."',
        '"Anyway, what do we still need to sort for Friday?"',
      ],
    },
    {
      label: "Standing to speak",
      sequence:
        "Grounded posture reset, calm stillness, then downward inflection",
      example: [
        '"Thanks, everyone, I\'ll keep this brief."',
        '"The deadline is the end of the month."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC123",
      reason:
        "TC123 Grounded posture reset aligns your feet and shoulders on an exhale; TC114 keeps nervous fidgets quiet while listening or landing a point.",
    },
    {
      id: "TC119",
      reason:
        "TC119 Natural open gestures brings purposeful hand movement in when explaining ideas; TC114 is the calm rest between gestures.",
    },
    {
      id: "TC031",
      reason:
        "TC031 Slow down under pressure steadies your speech pace under heat; TC114 steadies your hands and body at the same time.",
    },
    {
      id: "TC103",
      reason:
        "TC103 Receive feedback well benefits hugely from TC114 because quiet hands keep defensiveness out of your body language.",
    },
    {
      id: "TC033",
      reason:
        "TC033 Minimal encouragers give you a small sound to use instead of rapid nodding.",
    },
    {
      id: "TC107",
      reason:
        "TC107 Fogging and broken record gives your steady body a calm line to match when someone pushes.",
    },
  ],
};
