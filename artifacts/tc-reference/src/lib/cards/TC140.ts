import type { CardData } from "../card-types";

export const TC140: CardData = {
  id: "TC140",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC140/TC140_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC140/TC140_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC140/TC140_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC140/TC140_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC140/TC140_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Archer & Coyne (2005), Integrated review of indirect, relational, and social aggression (PSPR / PubMed)",
      url: "https://pubmed.ncbi.nlm.nih.gov/16083361/",
    },
    {
      label:
        "Brown & Levinson (1987), Politeness: Some Universals in Language Usage (Cambridge UP)",
      url: "https://doi.org/10.1017/CBO9780511813085",
    },
  ],
  whyItWorks:
    "Indirect or passive-aggressive remarks rely on plausible deniability ('I was just asking!' or 'I said it was fine!'), as Archer and Coyne (2005) describe in indirect social aggression. Guessing their hidden motive or snapping back hands them the excuse to act offended. Responding calmly to the literal surface words starves a throwaway bait, while asking one flat, curious clarifying question brings the real issue into the open without picking a fight.",
  whatItIsNot: [
    "Not saying 'You're being passive-aggressive right now.'",
    "Not firing back an equally snide remark.",
    "Not pretending you didn't feel the sting when a pattern repeats.",
    "Not chasing a confession when someone denies the subtext.",
    "Not agreeing with the dig just to keep the peace.",
  ],
  overview: {
    coreFormula: [
      "Pause one beat, drop your shoulders, and check whether the dig is worth engaging.",
      'Either take the literal words cleanly ("Thanks, I\'ll take it from here.") or ask plainly:',
      '"I\'m not sure how to read that. What did you mean?"',
      "\"If something isn't working for you, I'd rather hear it straight.\"",
    ],
    minimumViableMove:
      "Respond to the literal words with calm curiosity, and invite the real issue plainly.",
    impact: "High",
    difficulty: "Hard",
    misuse:
      "Using 'What did you mean by that?' in a sharp, loaded tone turns the move into a counter-snark duel. If you are too heated to sound genuinely neutral, step back or use BIFF (TC066) in writing.",
    bestFor: [
      "Backhanded compliments or snide remarks about your hours or effort",
      "A cold 'Sure, whatever works for you' when something is clearly wrong",
      "Passive-aggressive emails or Slack messages with pointed CCs",
      "Subtle digs in front of a group where snapping would make you look rattled",
      "Inviting someone who drops hints to put the real issue on the table",
      "Replying to a pointed group-chat message without answering in kind",
    ],
  },
  notFor: [
    "One-off clumsy phrasing from someone who is simply tired or stressed",
    "Harassment or formal misconduct that needs written documentation",
    "Moments where you are too heated to keep a calm, flat tone",
    "A friendly tease between mates who both enjoy the banter (use TC138).",
    "Someone who has already told you plainly what's wrong and needs a real answer, not more questions.",
    "A group setting where a quiet private word later would land better than a public question.",
  ],
  phraseBank: [
    {
      id: "literal_deadpan",
      label: "Literal deadpan",
      tag: "Starve a throwaway dig",
      tone: "Quick",
      phrases: [
        "Thanks, I'll take it from here.",
        "Got it, appreciate the update.",
        "Sounds good, let's stick to Friday then.",
        "Fair enough, I'll check the notes.",
        "Cheers, all sorted.",
        "Good to know, thanks.",
        "Noted, thanks. I'll sort it this arvo.",
        "No worries, I'll keep that in mind.",
      ],
    },
    {
      id: "calm_clarify",
      label: "Calm clarifiers",
      tag: "Surface the subtext",
      tone: "Direct",
      phrases: [
        "I'm not sure how to read that. What did you mean?",
        "Hang on, did that sound like a dig, or did I mishear?",
        "You said 'fine', though it sounds like it isn't. What's up?",
        "Just checking, is there something about the handover bothering you?",
        "You said 'whatever works', though it feels like something's off. What's the real snag?",
        "Hold on, what did you mean by that?",
        "That one could go a couple of ways. What were you getting at?",
        "Can you give me the plain version of that?",
      ],
    },
    {
      id: "invite_directness",
      label: "Invite straight talk",
      tag: "Lower tension, open truth",
      tone: "Warm",
      phrases: [
        "If something isn't working for you, I'd rather hear it straight.",
        "Happy to talk it through properly if something landed badly.",
        "Let's skip the hints and put it on the table. What needs changing?",
        "No need to sugar-coat it. Tell me what's frustrating you.",
        "Sounds like something's bothering you. Want to talk about it?",
        "I'm open to sorting it out if something from earlier annoyed you.",
        "I'd much rather hear the real thing than guess at it.",
        "You can tell me straight, I won't take it badly.",
      ],
    },
    {
      id: "work_written",
      label: "Work and messages",
      tag: "Slack, email, meetings",
      tone: "Professional",
      phrases: [
        "Happy to sort this out directly. What specific change do you need on the draft?",
        "I'd rather address this on a quick call than trade comments on the thread.",
        "Just checking we're on the same page: is the Friday deadline still workable for you?",
        "If there's a snag with my part, flag it straight to me so I can fix it.",
        "Thanks for the note. Here's the updated timeline.",
        "Happy to jump on a quick call if that's easier than going back and forth here.",
        "Could you tell me which part of the report needs changing so I can sort it today?",
      ],
    },
    {
      id: "pattern_boundary",
      label: "Repeated sniping",
      tag: "Set a firm line",
      tone: "High-stakes",
      phrases: [
        "I keep catching side comments about the roster. If there's an issue, bring it straight to me.",
        "I'm happy to talk through real concerns, not side digs.",
        "If something's off, tell me plainly. Otherwise let's move on with the plan.",
        "We'll get further talking directly than through hints.",
        "That's the third comment like that this week. Can we talk about what's behind it?",
      ],
    },
    {
      id: "repair",
      label: "If you got prickly",
      tag: "Reset to calm curiosity",
      tone: "Repair",
      phrases: [
        "Sorry, I jumped straight to defensive there. What were you actually trying to flag?",
        "Let's reset. Is something still annoying about yesterday?",
        "Sorry, I got prickly there. Is there something from earlier we should sort out?",
        "I might have misread your tone just then. What did you mean?",
        "I took that the wrong way earlier. Can we start that chat again?",
      ],
    },
    {
      id: "home_and_friends",
      label: "With family and friends",
      tag: "Cold shoulders and hints at home",
      tone: "Warm",
      phrases: [
        "You've gone a bit quiet since dinner. Anything you want to get off your chest?",
        "That sounded like there's more to it. I've got time if you want to tell me.",
        "If I've done something that bugged you, I'd rather know than guess.",
        "No pressure, though I'm happy to listen whenever you feel like saying it plainly.",
        "I'll take fine at face value if you like, but I'm here if it's not.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Small drive-by dig from someone you barely see",
      action: "Take the literal words at face value and move on cleanly.",
      phrase: "Thanks, I'll take it from here.",
    },
    {
      condition:
        "Colleague or partner keeps dropping hints or backhanded praise",
      action: "Ask one flat, non-angry clarifying question.",
      phrase: "I'm not sure how to read that. What did you mean?",
    },
    {
      condition: "Cold 'fine' or icy sigh at home or in a close team",
      action: "Invite directness warmly without diagnosing them.",
      phrase:
        "If something isn't working for you, I'd rather hear it straight.",
    },
    {
      condition: "They deny it ('Relax, I was just joking!')",
      action: "Drop the mind-reading and return to the practical plan.",
      phrase: "Okay, good to know. Either way, let's sort the plan.",
    },
    {
      condition: "Sniping keeps repeating after you invited straight talk",
      action: "Set a clear boundary on direct communication.",
      phrase:
        "I keep catching side comments about the roster. If there's an issue, bring it straight to me.",
    },
    {
      condition: "The dig lands in a group chat with an audience",
      action:
        "Reply once to the practical content only, and take the rest to a private message.",
      phrase:
        "Thanks for flagging that. I'll message you directly so we can sort it.",
    },
  ],
  ladder: [
    {
      weak: '"Stop being so passive-aggressive!"',
      better: '"Wait, what\'s that supposed to mean?"',
      best: "\"You said 'whatever works', though it feels like something's off. What's the real snag?\"",
    },
    {
      weak: '"Must be nice to do nothing all day too!" (snapping back)',
      better: '"I\'ve been busy too, you know."',
      best: '"I\'m not sure how to read that. What did you mean?"',
    },
    {
      weak: '"Fine! Be grumpy then!"',
      better: '"Are you mad at me?"',
      best: "\"If something isn't working for you, I'd rather hear it straight.\"",
    },
    {
      weak: '"Oh, so now you\'re keeping score of when I leave, are you?"',
      better: '"That seemed like a bit of a dig."',
      best: '"Sounds like the early finish bothered you. Is there something you need covered?"',
    },
  ],
  scenarios: [
    {
      situation: "Colleague says 'Must be nice leaving on time for once'",
      move: "Either take it literally and leave, or ask one flat clarifier.",
      phrase: "I'm not sure how to read that. What did you mean?",
    },
    {
      situation: "Partner says 'Sure, do whatever you want' in an icy tone",
      move: "Invite straight talk calmly without picking a fight over tone.",
      phrase:
        "If something isn't working for you, I'd rather hear it straight.",
    },
    {
      situation: "Snarky reply in a group chat or work thread",
      move: "Starve the bait with a literal deadpan reply.",
      phrase: "Thanks, I'll take it from here.",
    },
    {
      situation: "Backhanded compliment ('Actually pretty good, for you')",
      move: "Pause, look steadily, and ask plainly without heat.",
      phrase: "Hold on, what did you mean by that?",
    },
    {
      situation: "Repeated side comments about how you run things",
      move: "Name the pattern once and redirect to direct conversation.",
      phrase:
        "I keep catching side comments about the roster. If there's an issue, bring it straight to me.",
    },
    {
      situation:
        "Sibling says 'Thanks for finally turning up' when you arrive late to a family lunch",
      move: "Take it lightly, own the lateness and ask if something else is behind it.",
      phrase:
        "Sorry I'm late, the traffic was slow. Did something need a hand before I got here?",
    },
  ],
  calibration: {
    working: [
      "The snark stops immediately because it gets no oxygen.",
      "They drop the mask and tell you the real issue.",
      "The temperature stays low instead of turning into a screaming match.",
      "Others in the room see you staying steady and adult.",
      "You move straight back to sorting the actual plan.",
      "You walk away feeling steady rather than rattled for the rest of the day.",
    ],
    adjust: [
      "They double down on denial ('I didn't say anything!'): stop chasing an admission and switch to BIFF (TC066) or broken record (TC107).",
      "Your voice crept sharp on 'What did you mean?': drop pitch and slow down.",
      "It turns out they were just tired and clumsy: accept the clarification and move on.",
      "The pattern is formal bullying or sabotage: document the facts instead of sparring.",
      "They roll their eyes and go cold: leave a gap, then offer the straight talk again later (TC146).",
      "You answered the surface words and the real issue still sits there: ask one clarifying question next time (TC069).",
      "You find yourself asking 'what did you mean' every time: pick your moments and let the small ones go.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot the bait",
      task: "Notice indirect jabs (icy 'fine', sighs, backhanded praise) without reacting for two seconds.",
    },
    {
      day: "Day 2",
      title: "Practise literal deadpan",
      task: 'Say "Thanks, I\'ll take it from here" in a completely neutral, polite voice for throwaway remarks.',
    },
    {
      day: "Day 3",
      title: "Flat curiosity check",
      task: 'Practise "I\'m not sure how to read that. What did you mean?" until there is zero sarcasm or anger in your tone.',
    },
    {
      day: "Day 4",
      title: "Invite straight talk",
      task: "Rehearse \"If something isn't working for you, I'd rather hear it straight\" for someone close.",
    },
    {
      day: "Day 5",
      title: "Handle 'just joking'",
      task: 'Practise letting go when they deny it ("Okay, good to know. Either way, let\'s sort the plan") instead of chasing a confession.',
    },
    {
      day: "Day 6",
      title: "Written thread check",
      task: "If you get a pointed message or email, draft a plain literal reply with zero edge before hitting send.",
    },
    {
      day: "Day 7",
      title: "Real-world test and review",
      task: "Use either literal deadpan or calm curiosity on one subtle dig, and note how fast the air cleared.",
    },
  ],
  checklist: [
    "Did I avoid labelling them 'passive-aggressive' out loud?",
    "Did I keep my voice flat and unhurried?",
    "Did I starve throwaway snark or invite the real issue plainly?",
    "Did I avoid counter-sarcasm?",
    "Did I drop mind-reading if they denied the subtext?",
    "Did I decide whether this dig was worth a reply before I opened my mouth?",
  ],
  example: {
    without: [
      'Colleague: "Nice of you to finally send those notes, some of us actually check our emails."',
      'You: "Why are you always so passive-aggressive? I\'ve been flat out!"',
      'Colleague: "Whoa, relax, I literally just said thanks!"',
      "Why it fails: diagnosing their motive lets them play innocent while you look defensive.",
    ],
    with: [
      'Colleague: "Nice of you to finally send those notes, some of us actually check our emails."',
      "You: \"I'm not sure how to read that. Did Tuesday's delay cause a problem on your end?\"",
      'Colleague: "Yeah, I got caught short in the client call."',
      'You: "Fair enough, I get why that was annoying. Going forward I\'ll ping you if notes slip past noon."',
      "Why it works: skipping the label and asking plainly surfaces the real problem so you can sort it.",
    ],
    note: "Never diagnose the tactic out loud. Calling someone passive-aggressive gives them an instant excuse to fight about the label instead of the problem.",
  },
  influencePayoff: {
    feeling: '"I can\'t rattle them, and I actually have to say what I mean."',
    principle:
      "Indirect aggression survives on ambiguity and hot reactions. Calm literalness or plain curiosity removes the cover without escalating.",
    gains: [
      "Stops indirect digs from hijacking your mood",
      "Forces hidden gripes into clear, solvable problems",
      "Denies baiters the dramatic reaction they look for",
      "Protects your standing in meetings and group chats",
      "Keeps close relationships honest rather than simmering",
    ],
    whyMostFail: [
      "They call the person 'passive-aggressive', triggering an argument about the label.",
      "They fire back sarcasm, turning it into a sniping match.",
      "They chase a confession ('Admit you're mad!') after the person says 'just joking'.",
      "They swallow repeated digs until they explode weeks later.",
    ],
  },
  fieldTip: {
    headline: "Never diagnose the tactic out loud.",
    body: "Calling someone passive-aggressive hands them an easy escape ('I was just asking!'). Either answer the literal words politely to starve the bait, or ask calmly what they meant and invite the straight version.",
    example: '"I\'m not sure how to read that. What did you mean?"',
    dont: '"Stop being so passive-aggressive!"',
    do: "\"If something isn't working for you, I'd rather hear it straight.\"",
  },
  method: [
    {
      step: "1",
      title: "Pause one beat",
      body: "Notice the sting in your chest and take one calm breath before replying. Speed is what makes you bite the bait.",
    },
    {
      step: "2",
      title: "Decide whether to engage",
      body: "If it is a passing acquaintance or trivial snark, starve it with a polite literal reply and move on.",
      examples: [
        {
          label: "Literal bypass",
          text: '"Thanks, I\'ll take it from here."',
        },
      ],
    },
    {
      step: "3",
      title: "Ask one flat, curious clarifier",
      body: "If the relationship or work matters, ask cleanly what they meant with zero sarcasm in your voice.",
      examples: [
        {
          label: "Clarify",
          text: '"I\'m not sure how to read that. What did you mean?"',
        },
      ],
    },
    {
      step: "4",
      title: "Invite straight talk",
      body: "Make it safe and clear that you prefer directness over hints.",
      examples: [
        {
          label: "Invite",
          text: "\"If something isn't working for you, I'd rather hear it straight.\"",
        },
      ],
    },
    {
      step: "5",
      title: "Don't chase denial",
      body: "If they say 'just joking', let it go and pivot straight to the practical next step or boundary.",
    },
  ],
  liveThreadClues: [
    "'Must be nice to leave on time'",
    "'No, it's totally fine' in a flat icy voice",
    "Backhanded praise ('Actually pretty good, for you')",
    "CC'ing managers instead of talking to you",
    "Sighing loudly without speaking",
    "A 'no worries' message that arrives hours late with no greeting",
  ],
  depthDial: [
    {
      depth: "Literal bypass",
      useWhen: "minor passing snark you don't want to feed",
      phrase: "Thanks, I'll take it from here.",
    },
    {
      depth: "Curious check",
      useWhen: "a subtle backhanded compliment or dig",
      phrase: "I'm not sure how to read that. What did you mean?",
    },
    {
      depth: "Open door",
      useWhen: "a cold 'fine' or sulk from someone close",
      phrase:
        "If something isn't working for you, I'd rather hear it straight.",
    },
    {
      depth: "Pattern boundary",
      useWhen: "repeated sniping keeps happening",
      phrase:
        "I keep catching side comments about the roster. If there's an issue, bring it straight to me.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Using the label 'passive-aggressive'",
      soundsLike: '"Stop being so passive-aggressive!"',
      better: "\"Sounds like something's off. What's bugging you?\"",
    },
    {
      mistake: "Chasing a confession",
      soundsLike: '"Come on, admit you were having a go at me!"',
      better: '"Okay, good to know. Either way, let\'s sort the plan."',
    },
    {
      mistake: "Matching their sarcasm",
      soundsLike: '"Oh yeah, because you\'re always early!"',
      better: '"Thanks, I\'ll take it from here."',
    },
    {
      mistake: "Asking in an angry tone",
      soundsLike: '"WHAT is THAT supposed to mean?!"',
      better: '"Hold on, what did you mean by that?" (quiet and flat)',
    },
    {
      mistake: "Giving the silent treatment back",
      soundsLike:
        "Going cold and answering in one word for the rest of the day.",
      better: '"I\'m not sure how to read that. What did you mean?"',
    },
    {
      mistake: "Asking in front of an audience",
      soundsLike:
        '"Everyone heard that. What exactly are you saying about me?"',
      better: '"Can I grab you for two minutes after this?"',
    },
    {
      mistake: "Defending yourself at length",
      soundsLike: "A five-minute explanation of why you left at four.",
      better: '"Happy to run through what\'s done. What do you need from me?"',
    },
  ],
  recoveryPhrases: [
    "Sorry, I jumped straight to defensive there. What were you actually trying to flag?",
    "Let's reset. Is something still annoying about yesterday?",
    "Sorry, I got prickly there. Is there something from earlier we should sort out?",
    "I might have misread your tone just then. What did you mean?",
    "I think I took that the wrong way. Can we go back to what you were saying?",
    "That came out sharper than I meant. What were you trying to flag?",
    "Sorry, I answered the tone instead of the point. What's the actual problem?",
  ],
  bestRecoveryLine:
    "Sorry, I got prickly there. Is there something from earlier we should sort out?",
  chains: [
    {
      label: "Defuse dig then clarify objection",
      sequence:
        "Defusing passive-aggression (TC140), then clarify objection (TC069)",
      example: [
        "\"If something isn't working for you, I'd rather hear it straight.\"",
        '"What part of the schedule is the main concern?"',
      ],
    },
    {
      label: "Defuse dig then playful banter",
      sequence:
        "Defusing passive-aggression (TC140), then playful banter deflection (TC138)",
      example: [
        '"Thanks, I\'ll take it from here."',
        '"Fair call, I definitely earned that one."',
      ],
    },
    {
      label: "Written hostility to BIFF",
      sequence: "Defusing passive-aggression (TC140), then BIFF (TC066)",
      example: [
        '"Got it, appreciate the update."',
        '"Here are the Friday times, and let me know by three if Thursday suits better."',
      ],
    },
    {
      label: "Defuse dig then positive assumption",
      sequence:
        "Defusing passive-aggression (TC140), then positive assumption (TC060)",
      example: [
        '"Hold on, what did you mean by that?"',
        "\"I'm guessing you were frustrated about the late notes, and I'd like to fix that.\"",
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC138",
      reason:
        "Playful banter deflection: use when the jab is genuine harmless play rather than covert hostility.",
    },
    {
      id: "TC060",
      reason:
        "Positive assumption: check benign intent first before assuming a clumsy line was a dig.",
    },
    {
      id: "TC107",
      reason:
        "Fogging and broken record: hold a calm limit if digs keep coming.",
    },
    {
      id: "TC066",
      reason:
        "BIFF: keep written replies brief, informative, friendly, and firm when messages turn hostile.",
    },
    {
      id: "TC069",
      reason:
        "Clarify objection: ask what the real concern is once the hint is out in the open.",
    },
    {
      id: "TC092",
      reason:
        "Face-saving disagreement: raise the issue in a way that lets them keep their dignity.",
    },
  ],
};
