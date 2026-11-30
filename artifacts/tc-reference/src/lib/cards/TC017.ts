import type { CardData } from "../card-types";

export const TC017: CardData = {
  pdfUrl: "cards/TC017/TC017_TwoCard_Combined.pdf",
  resources: [
    {
      label: "Two-card (combined)",
      description:
        "Front and back study cards on one sheet: the designed visual card.",
      href: "cards/TC017/TC017_TwoCard_Combined.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "One-card summary",
      description: "The whole technique on a single designed card.",
      href: "cards/TC017/TC017_OneCard.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC017/TC017_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC017/TC017_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC017/TC017_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC017/TC017_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC017/TC017_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Feinberg & Willer (2015), From Gulf to Bridge: Moral Reframing (PSPB)",
      url: "https://doi.org/10.1177/0146167215607842",
    },
    {
      label: "Ryan & Deci (2000), Self-Determination Theory (Am Psychol)",
      url: "https://doi.org/10.1037/0003-066X.55.1.68",
    },
    {
      label:
        "Hettema, Steele & Miller (2005), Motivational Interviewing (Annu Rev Clin Psychol)",
      url: "https://doi.org/10.1146/annurev.clinpsy.1.102803.143833",
    },
  ],
  id: "TC017",
  whyItWorks:
    "Values-based framing connects a choice, request or interpretation to a value the person has already shown or stated, so the frame feels self-consistent rather than imposed. Research on moral reframing (Feinberg & Willer, 2015), self-determination theory (Ryan & Deci, 2000) and motivational interviewing (Hettema et al., 2005) shows people lean towards a decision far more readily when it fits what they genuinely care about and leaves choice in their hands. The rule that keeps it honest is simple: work only with values the person owns, and never lecture them or lend them a value for your convenience.",
  whatItIsNot: [
    "It is not projecting values onto someone, moralising, or reaching for buzzwords to sound principled.",
    'It is not "as someone who cares about loyalty..." when loyalty has not actually been shown or stated.',
    "It is not a dominance move, a diagnostic label, or a way to manipulate someone's sense of identity.",
    "It is not a shortcut around consent and context, or a script to force closeness that has not been earned.",
  ],
  overview: {
    coreFormula: [
      "Listen for a value they already hold, name it tentatively, connect it to the choice, then leave the decision with them.",
      "Because fairness matters to you, how we run this might matter just as much as the result.",
      "You've said quality matters more than speed here. Does that change the call?",
      "If trust is the main thing, people probably need to see how we got to the call.",
      "I know you like having a say in how things run, so I'm putting this as an option, not a rule.",
    ],
    minimumViableMove:
      "Name one value the person has actually stated, link it to the choice in a single plain sentence, and leave the decision with them.",
    impact: "Medium",
    difficulty: "Hard",
    misuse:
      "It fails when you lend someone a value they never claimed, or deliver the frame so mechanically that it reads as a tactic: moralising or pressure dressed up as clarity, used to push your own agenda rather than to help them see the choice.",
    bestFor: [
      "Framing a decision so it fits what the person already cares about",
      "Motivating action when facts alone are not enough",
      "Clarifying trade-offs between competing priorities",
      "Making a request feel consistent rather than imposed",
      "Leadership conversations about why a choice matters",
      "Helping someone see their own values in a hard call",
    ],
  },
  notFor: [
    "You do not actually know their values",
    "The value is sensitive, contested or still raw",
    "Urgency requires direct action, not framing",
    "The frame would shame, corner or expose them",
    "You would be lending them a value for your own convenience",
    "Physical safety or an emergency takes priority",
  ],
  phraseBank: [
    {
      id: "quick-starters",
      label: "Quick starters",
      tag: "Short openers",
      tone: "Quick",
      phrases: [
        "You care about getting this right. Does that point one way?",
        "Sounds like fairness matters most here.",
        "If reliability is the priority, one option fits better.",
        "That reads like a trust question to me.",
        "Feels like this comes down to what you value most.",
        "You've said quality matters. Does that settle it?",
        "Given what matters to you, which way feels more like you?",
        "Is this really about speed, or about doing it properly?",
      ],
    },
    {
      id: "warm-naming",
      label: "Warm / tentative naming",
      tag: "Naming the value gently",
      tone: "Warm",
      phrases: [
        "The thing I keep hearing you value is fairness, am I reading that right?",
        "It sounds like being honest with them matters to you a lot.",
        "You seem to care most about not letting people down.",
        "I might be wrong, but loyalty seems to be doing a lot of the work here.",
        "What I'm picking up is that you'd rather be straight than smooth.",
        "It feels like protecting the relationship matters more than winning the point.",
        "You've mentioned trust a few times. It clearly means something to you.",
      ],
    },
    {
      id: "professional-decisions",
      label: "Work / decisions",
      tag: "Meeting, client, decision",
      tone: "Professional",
      phrases: [
        "You've said reliability comes first. Option B holds up better on that.",
        "If quality matters more than speed here, the timeline might need to move.",
        "Because the team hates being kept in the dark, sharing how we got there probably matters as much as the call itself.",
        "You said the client relationship comes first. Does that change which we choose?",
        "If protecting trust is the goal, people probably need to see the next step clearly.",
        "If we want this to feel fair to everyone, how we run it matters just as much.",
        "You've said backing people to grow matters to you. This call could show that.",
      ],
    },
    {
      id: "direct-ask",
      label: "Framing the ask",
      tag: "Requests, trade-offs",
      tone: "Direct",
      phrases: [
        "I know you like having a say in how things run, so I'm putting this as an option, not a rule.",
        "You care about doing it once and doing it well. Can we build in the extra day?",
        "Because fairness matters to you, would you be up for hearing both sides first?",
        "If consistency is what you value, could we apply the same rule here?",
        "You've said clarity matters. Can I check I've understood before I ask?",
        "Since you hate wasting people's time, shall we keep this to one call?",
      ],
    },
    {
      id: "repair-stepping-back",
      label: "Softening / stepping back",
      tag: "Releasing the pressure",
      tone: "Repair",
      phrases: [
        "I may have read your values wrong there. Put me straight.",
        "Let me say that more plainly, without the frame.",
        "I don't want to put words in your mouth about what matters to you.",
        "Forget how I framed it. What actually matters to you here?",
        "No need to make this about principles if it's not helpful.",
        "I jumped ahead by naming a value you hadn't. My mistake.",
        "That came out more loaded than I meant. Let me try again.",
      ],
    },
    {
      id: "high-stakes-pressure",
      label: "Conflict / pressure",
      tag: "Contested or guarded",
      tone: "High-stakes",
      phrases: [
        "I'm not lecturing you on what should matter. I'm checking if this fits what you already care about.",
        "You care about fairness, and so do I. Can we start from there?",
        "If we both value getting this right, the disagreement is about how, not whether.",
        "I know trust matters to you here, which is exactly why I want to be careful with it.",
        "This is your call. I'm only pointing out where it lines up with what you've said matters.",
        "If I've misjudged what's important to you, tell me and I'll drop it.",
      ],
    },
    {
      id: "digital-written",
      label: "Digital / text",
      tag: "One clean line",
      tone: "Quick",
      phrases: [
        "To make sure I'm framing this right, is trust the thing that matters most here?",
        "Quick check: is this a fairness question or a speed question for you?",
        "Before I reply properly, which value should this decision protect?",
        "Want me to say what I think matters most here, or is it better if you lay it out?",
        "One line: does this fit what you said you cared about, or not quite?",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "The person is still speaking",
      action: "Hold off. Don't interrupt to name a value.",
      phrase: "Go on.",
    },
    {
      condition: "You are not sure what they value",
      action: "Check tentatively before you frame anything.",
      phrase: "What matters most to you in this one?",
    },
    {
      condition: "They are resisting",
      action: "Acknowledge the concern before you offer a frame.",
      phrase: "That's fair. What feels off about it?",
    },
    {
      condition: "You have not earned the value yet",
      action: "Ask, do not assert. Let them name it.",
      phrase: "Would you say fairness is the priority here, or something else?",
    },
    {
      condition: "The frame increased ease",
      action: "Continue, and connect it to the next step.",
      phrase:
        "If that's the priority, the next step might be showing people how we decided.",
    },
    {
      condition: "The frame reduced ease",
      action: "Repair or release straight away.",
      phrase: "I may have read that wrong. Let me put it more simply.",
    },
  ],
  ladder: [
    {
      weak: "If you were a good leader, you'd do this.",
      better:
        "You've said trust matters here, so a visible follow-up may matter.",
      best: "Because trust is the big thing for you here, showing the team how we made the call probably matters as much as the call itself.",
    },
    {
      weak: "Just pick the fast option, obviously.",
      better:
        "You care about quality, so the quick option might cost you later.",
      best: "You've said quality matters more than speed here. Does the fast option actually serve that, or just feel like progress?",
    },
    {
      weak: "Be fair and say yes.",
      better:
        "You value fairness, so it might be worth hearing them out first.",
      best: "Since fairness matters a lot to you, would it feel right to hear both sides before you decide?",
    },
  ],
  scenarios: [
    {
      situation: "Social conversation",
      move: "Keep it warm and brief. Name the value lightly and let them run with it.",
      phrase:
        "Sounds like doing right by your mates matters more than being liked here.",
    },
    {
      situation: "Professional discussion",
      move: "Name the action or concern clearly and tie the value to the decision at hand.",
      phrase:
        "You've said reliability comes first. Option B holds up better on that.",
    },
    {
      situation: "Digital message",
      move: "Write one clean sentence. Do not overexplain or stack the frame with reasons.",
      phrase: "Quick check. Is this a fairness call or a speed call for you?",
    },
    {
      situation: "Conflict or objection",
      move: "Acknowledge or summarise the concern before you offer any values frame.",
      phrase:
        "I get why that lands badly. We both want this to be fair. Can we start there?",
    },
    {
      situation: "High-status or guarded person",
      move: "Make the move optional and low-pressure. Offer the value as a question, not a claim.",
      phrase: "If I've got what matters to you wrong, say so and I'll drop it.",
    },
    {
      situation: "Close relationship",
      move: "Avoid sounding like a technique. Use ordinary language and no polished framing.",
      phrase:
        "You've always cared about being straight with people. Does waiting sit right with you?",
    },
  ],
  calibration: {
    working: [
      "They give more detail or start thinking out loud.",
      "They relax and slow down.",
      "They correct your naming easily, without tension.",
      'They say "yes, that\'s it" or "exactly".',
      "They offer a next step themselves.",
      "They stay with the frame rather than deflecting it.",
    ],
    adjust: [
      "Answers get shorter.",
      "You see visible tension or a stiffening.",
      "They correct you but do not re-engage.",
      "They change the topic.",
      "Sarcasm creeps in.",
      "It starts to feel like the move is about your performance, not their decision.",
      "Fix: drop the frame, address their worry, or switch to plain language.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot the value",
      task: "In three conversations today, notice one value each person actually states or shows. Write each one down. Frame nothing yet, just catch the cue.",
    },
    {
      day: "Day 2",
      title: "Name it tentatively",
      task: 'Take yesterday\'s cues and write a one-line tentative naming for each, like "It sounds like fairness matters to you." No decision attached, no verdict.',
    },
    {
      day: "Day 3",
      title: "Connect to a choice",
      task: "Take five real conversations from last week. For each, write the cue you missed and the one-sentence values-frame you could have used.",
    },
    {
      day: "Day 4",
      title: "Add the autonomy tail",
      task: 'Rewrite each of yesterday\'s lines so it hands the decision back at the end, like "It\'s your call either way" or "Does that fit, or not quite?"',
    },
    {
      day: "Day 5",
      title: "Say it plainly",
      task: "Read each line aloud until it stops sounding scripted. Cut anything that sounds like a buzzword or a moral lecture.",
    },
    {
      day: "Day 6",
      title: "Practise the repair",
      task: "Deliberately over-frame one line so it lends a value, then practise a recovery line that names the miss and releases the pressure.",
    },
    {
      day: "Day 7",
      title: "Live field test",
      task: "Use the move once in a real conversation. Watch the calibration cue and note whether it increased or reduced ease.",
    },
  ],
  checklist: [
    "Did I name a value the person actually owns, not one I lent them?",
    "Did I keep the move short and plain?",
    "Did I leave the decision with them?",
    "Did I check rather than assume what mattered?",
    "Did I watch their response instead of pushing on?",
    "Did I repair quickly when it missed?",
  ],
  example: {
    without: [
      "Colleague: I'm not sure whether to tell the team now or wait.",
      "You: If you care about honesty, you obviously tell them now.",
      "Colleague: That sounds a bit loaded.",
      "Why it's weak:",
      'lends them a value ("honesty") as a lever, not something they named',
      "turns a frame into a moral verdict",
      "leaves no room to disagree, so it invites pushback",
    ],
    with: [
      "Colleague: I'm not sure whether to tell the team now or wait.",
      "You: You've mentioned trust a few times. Does telling them earlier fit that better, or is there a reason to wait?",
      "Colleague: Earlier probably fits better, though I need to be careful.",
      "You: The value I keep hearing is trust, and I don't want to oversimplify it. If trust is the main thing, maybe the question is what they need to know now versus what would be premature.",
      "Colleague: Yes, that's the balance.",
      "Why this works:",
      "names a value they actually stated (trust)",
      "offers it tentatively and leaves the decision open",
      "connects the value to the real trade-off instead of forcing a verdict",
    ],
    note: "The poor version lends a value as a lever. The strong version returns a value the person already owns and keeps the choice theirs.",
  },
  influencePayoff: {
    feeling:
      '"They understood what actually matters to me, and left the choice with me."',
    principle:
      "People move towards a decision more readily when it fits who they already are than when it is pushed on them from outside.",
    gains: [
      "They feel understood at the level of what matters, not just the facts",
      "Less pushback, because the frame is theirs rather than yours",
      "The next step feels earned rather than imposed",
      "Less guessing about what you understood or want",
      "Decisions that hold, because they fit the person",
      "Trust that you are framing, not manipulating",
    ],
    whyMostFail: [
      "They lend the person a value they never claimed.",
      "They deliver the frame mechanically, so it reads as a tactic.",
      "They use it to push their own agenda instead of clarifying.",
      "They keep talking instead of watching whether it landed.",
      "They reach for polished, principled language where plain words would land better.",
    ],
  },
  fieldTip: {
    headline: "Use values they own, not values you lend.",
    body: "The move only works when the value is one the person has actually shown or stated. Borrow a value to win a point and it becomes a lever: people feel it, and they push back. Return a value they already hold and the frame feels like recognition, not pressure.",
    example:
      '"You\'ve said fairness matters to you. Does the quick option actually serve that?"',
    dont: "As someone who cares about the team, you'd stay late.",
    do: "You've said the team matters to you. Would staying help, or just look like it?",
  },
  method: [
    {
      step: "1",
      title: "Notice the cue",
      body: 'Listen for a value the person actually states or shows, not one you would like them to hold.\nValue cues sound like:\n"what matters to me is..."\n"I really care about..."\n"it wouldn\'t be fair to..."\n"the important thing is..."\n"I\'ve always believed..."\nThe cue is the value word they load with weight.',
      examples: [
        {
          label: "They said",
          text: '"I just don\'t want to let anyone down."',
        },
        {
          label: "The value",
          text: "Not letting people down (loyalty, reliability)",
        },
      ],
    },
    {
      step: "2",
      title: "Pause before the reflex",
      body: 'The reflexive version reaches for a value to win the point. Pause long enough to check: is this value theirs, or one I am about to lend them?\nReflexive:\n"If you cared about honesty, you\'d tell them."\nConsidered:\n"You\'ve said trust matters. Does telling them fit that?"\nThe pause is what keeps the move honest.',
    },
    {
      step: "3",
      title: "Name it tentatively",
      body: 'Offer the value as a question or a maybe, not a verdict. Tentative naming leaves room to be corrected.\nToo certain:\n"Fairness is clearly your priority."\nTentative:\n"It sounds like fairness matters most here. Am I reading that right?"\nIf they correct you, that is the move working, not failing.',
    },
    {
      step: "4",
      title: "Connect it to the choice",
      body: 'Link the value to the decision or request in one plain sentence, without stacking reasons.\nExamples:\n"If reliability comes first, the second option holds up better."\n"If trust is the priority, people probably need to see how we made the call."\nOne clean connection lands better than three.',
    },
    {
      step: "5",
      title: "Leave autonomy intact",
      body: 'Hand the decision back. The frame is an observation, not an instruction.\nExamples:\n"It\'s your call either way."\n"Does that change the call, or not really?"\n"I might be reading it wrong."\nThis is what separates framing from pressure.',
    },
    {
      step: "6",
      title: "Watch, continue or repair",
      body: 'Read the response. If ease rose (more detail, a relaxed tone, an easy correction), continue and connect to the next step. If ease fell (shorter answers, tension, a topic change), repair or release.\nRepair:\n"I may have read that wrong. Let me put it more simply."',
    },
  ],
  liveThreadClues: [
    '"what matters to me is..."',
    '"I really care about..."',
    '"it wouldn\'t be fair to..."',
    '"I\'d never want to..."',
    '"the important thing is..."',
    '"on principle..."',
    '"I\'ve always believed..."',
    '"that\'s not who we are"',
  ],
  depthDial: [
    {
      depth: "Light",
      useWhen: "early or low trust",
      phrase: "What matters most to you here?",
    },
    {
      depth: "Tentative",
      useWhen: "value hinted but not stated",
      phrase: "It sounds like fairness matters, am I reading that right?",
    },
    {
      depth: "Named",
      useWhen: "value clearly stated",
      phrase:
        "You've said trust is the priority, so the more transparent option may fit better.",
    },
    {
      depth: "Connected",
      useWhen: "value owned and decision live",
      phrase:
        "If trust is the main thing, the question is what they need to know now versus later.",
    },
    {
      depth: "Full frame",
      useWhen: "strong trust, high stakes",
      phrase:
        "Because trust is the big thing for you here, showing how we made the call probably matters just as much as the call itself.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Making the move too long",
      soundsLike: "A principled monologue about what really matters",
      better: '"You value quality. Does the fast option serve that?"',
    },
    {
      mistake: "Lending a value they never claimed",
      soundsLike: '"As someone who cares about the team..."',
      better: '"You\'ve said the team matters. Does this fit that?"',
    },
    {
      mistake: "Using it as a lever",
      soundsLike: '"If you really valued fairness, you\'d agree."',
      better: '"You value fairness. Does this option fit that, or not?"',
    },
    {
      mistake: "Repeating it mechanically",
      soundsLike: "Naming a value every single turn",
      better: "Use it once, then let it breathe.",
    },
    {
      mistake: "Ignoring the correction",
      soundsLike: '"But I still think it\'s about trust."',
      better: '"Fair enough. What would you call it?"',
    },
    {
      mistake: "Over-polished language",
      soundsLike: '"This aligns with your core principles."',
      better: '"This fits what you said mattered."',
    },
    {
      mistake: "Missing the context",
      soundsLike: "Framing values mid-emergency or when they're exhausted",
      better: "Handle the urgent thing first. Frame later.",
    },
  ],
  recoveryPhrases: [
    "I may have read that wrong.",
    "Let me put that more simply.",
    "No need to go there if it's not useful.",
    "I jumped ahead. That's on me.",
    "What would be the more accurate way to say it?",
    "We can leave that and come back if it helps.",
    "I don't want to put a value in your mouth.",
    "Forget the framing. What actually matters to you here?",
  ],
  bestRecoveryLine:
    "I may have read that wrong. What would be the more accurate way to say it?",
  chains: [
    {
      label: "Understand then frame",
      sequence:
        "TC012 Full-attention signal, TC017 Values-based framing, then TC011 Summary check",
      example: [
        "Give them your full attention while they lay out the problem.",
        '"The value I keep hearing is trust. Does the earlier option fit that better?"',
        '"So the main thing is trust, and the question is timing. Have I got that right?"',
      ],
    },
    {
      label: "Reflect then advise",
      sequence:
        "TC004 Reflective listening, TC017 Values-based framing, then TC027 Permission-based advice",
      example: [
        '"So you\'re torn between telling them now and waiting."',
        '"You\'ve said being straight with people matters to you. Does that lean you one way?"',
        '"Want a thought on how to say it, or would you rather work it out yourself?"',
      ],
    },
    {
      label: "Frame without pressure",
      sequence: "TC017 Values-based framing, then TC021 Autonomy release",
      example: [
        '"If fairness is the priority, hearing both sides first probably fits."',
        "\"But it's genuinely your call. I'm only naming what you said mattered.\"",
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC084",
      reason:
        "TC084 Listen for values is the upstream skill: hearing the value in the first place. Use TC017 once you have heard it and want to connect it to a choice.",
    },
    {
      id: "TC134",
      reason:
        "TC134 Discover their criteria first surfaces what makes a good outcome before you propose anything. Pair it with TC017 when priorities sit in values rather than logistics.",
    },
    {
      id: "TC132",
      reason:
        "TC132 High-road reframing steps up above petty friction to a shared bigger goal, whereas TC017 links a specific decision to a value they already hold.",
    },
    {
      id: "TC021",
      reason:
        "TC021 Autonomy release removes pressure from an option. Pair it with TC017 to keep a values frame from tipping into coercion.",
    },
    {
      id: "TC005",
      reason:
        "TC005 Validation without agreement acknowledges without endorsing. Use TC005 first when the person needs to feel heard before any values frame.",
    },
    {
      id: "TC027",
      reason:
        "TC027 Permission-based advice asks before advising. Follow a values frame with TC027 so the next step is invited, not pushed.",
    },
  ],
};
