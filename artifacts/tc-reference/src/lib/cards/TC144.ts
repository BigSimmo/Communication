import type { CardData } from "../card-types";

export const TC144: CardData = {
  id: "TC144",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC144/TC144_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC144/TC144_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC144/TC144_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC144/TC144_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC144/TC144_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Lieberman et al. (2007), Putting feelings into words (Psychol Sci / PubMed)",
      url: "https://pubmed.ncbi.nlm.nih.gov/17576282/",
    },
    {
      label:
        "Gross (1998), Emerging field of emotion regulation (Rev Gen Psychol)",
      url: "https://doi.org/10.1037/1089-2680.2.3.271",
    },
  ],
  whyItWorks:
    "Unfair blame triggers an instant fight-or-fawn jolt: either exploding back (looking defensive or escalating) or over-apologising just to stop the heat (accepting false guilt). Emotion-regulation and affect-labelling research (Gross, 1998; Lieberman et al., 2007) shows that pausing briefly and naming the situation calmly dampens reactive heat so you can think clearly. Stating verifiable facts in a flat, unhurried voice lets you acknowledge real frustration without wearing blame that isn't yours.",
  whatItIsNot: [
    "Not dodging real mistakes you actually made (use TC101 when it's on you).",
    "Not counter-attacking ('Well you forgot last week!').",
    "Not apologising just to keep the peace when the facts aren't yours.",
    "Not dumping ten defensive screenshots in a panic.",
    "Not going silent and letting the blame stand.",
  ],
  overview: {
    coreFormula: [
      "Exhale slowly, keep your voice low and even, and pause two seconds before replying.",
      "Acknowledge real frustration if appropriate, without accepting false fault.",
      "\"I get why that's frustrating. Looking at the notes, I didn't sign off on that change.\"",
      "\"I'm happy to help fix it, though I want to be clear that wasn't my call.\"",
    ],
    minimumViableMove:
      "Drop your pace, separate facts from blame, and state clearly what is and isn't yours.",
    impact: "High",
    difficulty: "Hard",
    misuse:
      "Never use 'that wasn't mine' to dodge a real mistake you contributed to, or to throw a junior teammate under the bus publicly when a calm private fact-check would sort it.",
    bestFor: [
      "Being blamed in a meeting for another team's slip or change",
      "A stressed partner or relative blaming you for ruined plans",
      "Receiving a heated email pinning someone else's miss on you",
      "Mixed-fault situations where you own 10% and they claim 100%",
      "Resisting the urge to say 'sorry' just to make conflict stop",
      "A group chat where someone names you for a missed task that was never yours",
    ],
  },
  notFor: [
    "Moments where you actually did drop the ball (use TC101)",
    "Physical or verbal abuse where leaving or getting help is required",
    "High-stakes formal disputes needing written records rather than live debate",
    "When you're not sure what happened: check the facts first before you say anything.",
    "A friendly joke about a small slip, where laughing along is the better move.",
    "Feedback you asked for, where listening comes first (TC103).",
  ],
  phraseBank: [
    {
      id: "calm_fact_check",
      label: "Calm fact checks",
      tag: "Verify before arguing",
      tone: "Professional",
      phrases: [
        "Let's check the timeline before jumping to who's at fault.",
        "I hear that it's a mess. That part wasn't in my notes though.",
        "Just to keep the facts straight, I sent the update on Tuesday.",
        "Happy to help sort it, though I didn't change those numbers.",
        "Just so we're working off the same facts, I sent the draft on Monday and flagged the missing sign-off.",
        "Looking at the email, I flagged that risk on Tuesday.",
        "Can we pull up the email thread and check who sent what?",
        "Let's look at the dates so we're all working from the same page.",
      ],
    },
    {
      id: "quick_mixup",
      label: "Quick mix-up clears",
      tag: "Honest confusion",
      tone: "Quick",
      phrases: [
        "Wait, I think wires got crossed, I wasn't on that thread.",
        "I think there's a mix-up, I wasn't copied in.",
        "Just checking, that one wasn't with me.",
        "Hold on, let's look at what actually happened.",
        "I think that one landed with someone else. Let me check.",
        "That wasn't on my list. Who had it?",
      ],
    },
    {
      id: "acknowledge_without_confessing",
      label: "Acknowledge without false sorry",
      tag: "Empathy minus false guilt",
      tone: "Warm",
      phrases: [
        "I get why you're stressed about the deadline. That mistake wasn't mine, though let's fix it.",
        "Makes sense you're annoyed it slipped. Let's look at what actually happened.",
        "I'm not brushing off the problem, I just don't own that piece.",
        "I understand why the delay is annoying. Let's sort the next step calmly.",
        "I can see why you're frustrated. Let's work out what happened.",
        "That sounds like a stressful week, and I want to help fix it.",
      ],
    },
    {
      id: "own_small_part_only",
      label: "Own your small slice only",
      tag: "Partial fault split",
      tone: "Repair",
      phrases: [
        "My bit was being slow to follow up, and I own that. The approval itself sat elsewhere.",
        "I could have flagged it earlier, fair point, though I didn't make the call.",
        "I'll take the communication gap, not the budget error.",
        "Fair point that I replied late. The pricing change itself wasn't mine.",
        "I should have checked in sooner, and I'll own that bit.",
      ],
    },
    {
      id: "direct_steady",
      label: "Direct steadiness",
      tag: "Hold the line plainly",
      tone: "Direct",
      phrases: [
        "I'm happy to help fix it, though I want to be clear that wasn't my call.",
        "Let's separate sorting the fix from blaming the wrong person.",
        "That piece sat outside my remit, let's check who signed it off.",
        "I didn't make that call. Here's what I can help with today.",
        "That decision wasn't mine, so I can't answer for it. I can help work out who can.",
        "I'm not the right person to blame for that, though I'm happy to help fix it.",
      ],
    },
    {
      id: "firm_boundary",
      label: "Repeated scapegoating",
      tag: "Refuse unfair blame",
      tone: "High-stakes",
      phrases: [
        "I'm happy to help solve this, not to wear blame for a decision I wasn't part of.",
        "I'm not going to accept responsibility for something I didn't touch.",
        "Let's take twenty minutes if this is getting heated, then look at the timeline calmly.",
        "I'll keep helping, though I won't accept the blame for something I wasn't part of.",
      ],
    },
    {
      id: "repair",
      label: "If you snapped or faked a sorry",
      tag: "Walk back false defence",
      tone: "Repair",
      phrases: [
        "I got defensive because that felt unfair. Let's look at the facts calmly.",
        "Wait, I just apologised to end the row, though that actually wasn't my piece.",
        "I got defensive because that landed unfairly. Let's check what actually happened.",
        "I raised my voice there and I'm sorry. Let's go back to the facts.",
      ],
    },
    {
      id: "home_and_friends",
      label: "At home and with friends",
      tag: "Plans that went wrong and who gets the blame",
      tone: "Warm",
      phrases: [
        "I know the weekend didn't go to plan. Let's work out what happened without pointing fingers.",
        "I didn't book that one, but I can see it's annoying. What would help now?",
        "I'm happy to sort it out, I just want us to agree on who did what first.",
        "You sound really stressed. Can we take a breath and go through it together?",
        "I'll apologise for the bit that was mine. The rest I'd like us to check.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "It is an honest mix-up over who owned the task",
      action: "Correct the facts calmly without heat.",
      phrase: "I think there's a mix-up, I wasn't copied in.",
    },
    {
      condition: "Heated accusation in front of a group or manager",
      action:
        "Slow down, acknowledge frustration, and point to verifiable facts.",
      phrase:
        "I hear the frustration. Looking at the email, I flagged that risk on Tuesday.",
    },
    {
      condition: "You share 10% of the gap, not 100% of the mistake",
      action: "Own your exact slice cleanly and separate the rest.",
      phrase:
        "Fair point that I replied late. The pricing change itself wasn't mine.",
    },
    {
      condition: "They keep pushing blame after the facts are clear",
      action: "Hold a steady limit (TC107) or call a brief pause (TC105).",
      phrase:
        "I'm happy to help solve this, not to wear blame for a decision I wasn't part of.",
    },
    {
      condition:
        "You instinctively said 'sorry' out of panic for something you didn't do",
      action: "Walk back the false confession cleanly in one beat.",
      phrase:
        "Wait, I just apologised to end the row, though that actually wasn't my piece.",
    },
    {
      condition: "The blame arrives in writing with several people copied in",
      action:
        "Reply with dated facts only, short and neutral, and offer a quick call.",
      phrase:
        "Thanks for raising this. For the record, I sent the draft on Monday, and I'm happy to jump on a call to sort the next step.",
    },
  ],
  ladder: [
    {
      weak: '"Are you serious?! That was totally Sam\'s fault, not mine!"',
      better: '"Sorry! I didn\'t mean for that to happen..." (false blame)',
      best: "\"I get why that's frustrating. Just to be clear on the facts, I didn't make that change, though I'm happy to help sort it.\"",
    },
    {
      weak: '"You never check your own inbox, don\'t blame me!"',
      better: '"Wait, check your email, I sent it."',
      best: '"Just to keep the facts straight, I sent the update on Tuesday."',
    },
    {
      weak: '"Fine, whatever, blame me for everything like always."',
      better: "\"I don't think that's fair.\"",
      best: "\"I'm happy to help solve this, not to wear blame for a decision I wasn't part of.\"",
    },
    {
      weak: '"It\'s not my fault, it was obviously someone else, go and ask them!"',
      better: '"That wasn\'t me, to be honest."',
      best: "\"I can see why you're frustrated. I didn't make that call, so let's find out who did and fix it.\"",
    },
  ],
  scenarios: [
    {
      situation: "Colleague blames you in a meeting for a missed client reply",
      move: "Drop pace, stay even, and point to the timeline cleanly.",
      phrase:
        "Just so we're working off the same facts, I sent the draft on Monday and flagged the missing sign-off.",
    },
    {
      situation:
        "Relative blames you for a botched booking someone else changed",
      move: "Acknowledge annoyance without taking false blame or attacking back.",
      phrase:
        "Makes sense you're annoyed it slipped. Let's look at what actually happened.",
    },
    {
      situation:
        "You replied slowly once, and someone blames you for the whole delay",
      move: "Own your real slice cleanly and fence off the rest.",
      phrase:
        "My bit was being slow to follow up, and I own that. The approval itself sat elsewhere.",
    },
    {
      situation: "Someone keeps pinning repeat team errors on you",
      move: "Set a firm boundary while staying helpful on solutions.",
      phrase:
        "I'm happy to help solve this, not to wear blame for a decision I wasn't part of.",
    },
    {
      situation: "You notice you blurted 'sorry' just to stop someone yelling",
      move: "Correct it calmly before the false guilt sticks.",
      phrase:
        "Wait, I just apologised to end the row, though that actually wasn't my piece.",
    },
    {
      situation:
        "A family member blames you for arriving late when someone else changed the plan",
      move: "Stay calm, lay out the sequence and offer to help with what's next.",
      phrase:
        "I know it's frustrating. The time changed after I'd left, so let's work out how to make up the delay.",
    },
  ],
  calibration: {
    working: [
      "Your voice stays lower and slower than the accusation.",
      "Volume in the room drops and focus shifts to facts or fixes.",
      "Others check the timeline instead of piling on.",
      "You didn't swallow false blame or turn it into a finger-pointing brawl.",
      "The accuser slows down and starts checking the facts with you.",
      "You feel steady afterwards rather than shaky or guilty.",
    ],
    adjust: [
      "They escalate into personal attacks: call a break (TC105) or switch to written BIFF (TC066).",
      "You actually DID make a real mistake: stop defending and use TC101.",
      "You feel your speed rising: force a two-second exhale before answering.",
      "They talk over you: wait for a breath and repeat the one fact calmly.",
      "You over-explained with a long list: choose one fact and stop.",
      "You were partly responsible and skipped over it: own that bit first (TC101).",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot the false-sorry reflex",
      task: "Notice moments today where you feel the urge to say 'sorry' just to stop tension, even when you didn't cause the issue.",
    },
    {
      day: "Day 2",
      title: "Two-second exhale",
      task: "Before answering any sharp accusation or complaint, exhale slowly for two seconds so your pitch drops instead of spiking.",
    },
    {
      day: "Day 3",
      title: "Flat fact line",
      task: 'Practise saying "Just to keep the facts straight, I sent the update on Tuesday" in a calm, boringly neutral voice.',
    },
    {
      day: "Day 4",
      title: "Separate the 10% from 90%",
      task: "Take a past mixed-fault row and write one sentence owning only your real slice and fencing off the rest.",
    },
    {
      day: "Day 5",
      title: "Empathy without confession",
      task: "Rehearse \"I get why you're stressed about the deadline. That mistake wasn't mine, though let's fix it.\"",
    },
    {
      day: "Day 6",
      title: "Group composure",
      task: "Imagine being blamed unfairly in front of a boss; rehearse keeping posture calm and pointing to verifiable facts without pointing fingers.",
    },
    {
      day: "Day 7",
      title: "Live check and review",
      task: "Use steady fact-separation once when blamed unfairly (or in a tough thread), and note how staying unhurried changed the room.",
    },
  ],
  checklist: [
    "Did I pause and slow my pace before speaking?",
    "Did I avoid counter-attacking or finger-pointing?",
    "Did I avoid falsely apologising just to end the tension?",
    "Did I stick to verifiable facts (dates, notes, emails)?",
    "Did I own any genuine small slice that actually was mine?",
    "Did I offer to help fix the problem, not only defend myself?",
  ],
  example: {
    without: [
      'Colleague: "Thanks to you, we missed the client deadline again!"',
      "You: \"That's completely unfair, you never check your own inbox! Don't pin this on me!\"",
      'Colleague: "You\'re always making excuses!"',
      "Why it fails: shouting back turns a factual mix-up into a noisy character fight where nobody checks the timeline.",
    ],
    with: [
      'Colleague: "Thanks to you, we missed the client deadline again!"',
      "You: \"I understand why the delay is annoying. Just so we're working off the same facts, I sent the draft on Monday and flagged the missing sign-off. Let's check who had the final approval.\"",
      'Colleague: "Oh... wait, let me check my sent folder."',
      "Why it works: acknowledging annoyance while calmly laying down facts forces reality onto the table without a brawl.",
    ],
    note: "Never say 'sorry' just to make unfair heat stop. An unearned apology sounds like a confession and locks the blame onto you.",
  },
  influencePayoff: {
    feeling:
      "\"They don't crumble or snap under heat, they just stick to what's true.\"",
    principle:
      "Composure under false accusation signals integrity and steadiness, letting facts speak louder than whoever shouts first.",
    gains: [
      "Stops false blame from sticking to your reputation",
      "Prevents pointless shouting matches or defensive panic",
      "Moves groups straight from scapegoating to fixing the problem",
      "Breaks the people-pleasing habit of apologising for others' errors",
    ],
    whyMostFail: [
      "They blurt 'sorry' just to make an uncomfortable moment stop.",
      "They explode back angrily, making bystanders think both sides are at fault.",
      "They flood the room with ten frantic excuses at once.",
      "They stay silent in the meeting and seethe afterwards.",
    ],
  },
  fieldTip: {
    headline: "Never say 'sorry' just to stop unfair heat.",
    body: "An unearned apology sounds like a confession. Exhale for two seconds, acknowledge that the mess is frustrating if real, then state calmly what is yours and what isn't using plain facts.",
    example:
      '"I understand why the delay is annoying. Just so we\'re working off the same facts, I sent the draft on Monday."',
    dont: "\"I'm so sorry, maybe I messed it up...\" (when you didn't)",
    do: "\"I hear that it's a mess. That part wasn't in my notes though.\"",
  },
  method: [
    {
      step: "1",
      title: "Exhale and wait two seconds",
      body: "Use the acute pace brake (TC031) so adrenaline doesn't hijack your voice.",
    },
    {
      step: "2",
      title: "Check if any slice is yours",
      body: "Be honest with yourself: if 10% really was your miss, own that slice cleanly; if 0% is yours, own 0%.",
    },
    {
      step: "3",
      title: "State facts in a flat, unhurried tone",
      body: "Use dates, messages, or actions rather than character labels or finger-pointing.",
      examples: [
        {
          label: "Facts",
          text: '"Just to keep the facts straight, I sent the update on Tuesday."',
        },
      ],
    },
    {
      step: "4",
      title: "Pivot to solving or hold a boundary",
      body: "Offer to help fix what needs fixing without accepting false guilt, or cap repeated scapegoating firmly.",
    },
    {
      step: "5",
      title: "Close the loop on the fix",
      body: "Once the heat drops, agree who will do what by when so the problem gets fixed and the blame doesn't come back.",
      examples: [
        {
          label: "Say",
          text: "\"Let's confirm who's checking the figures and have an answer by Thursday.\"",
        },
      ],
    },
  ],
  liveThreadClues: [
    "'You always drop the ball on this'",
    "Being blamed in front of a group or manager",
    "Urge to say sorry just to end the tension",
    "Spike in heart rate and urge to point fingers back",
    "A message that starts with 'Why didn't you' and copies in other people",
    "Someone saying 'again' about something that was never yours",
  ],
  depthDial: [
    {
      depth: "Neutral check",
      useWhen: "honest mix-up over who owned a step",
      phrase: "Wait, I think wires got crossed, I wasn't on that thread.",
    },
    {
      depth: "Calm separation",
      useWhen: "blamed unfairly in front of others",
      phrase:
        "Just to keep the facts straight, I handed that piece off on Monday.",
    },
    {
      depth: "Partial own + limit",
      useWhen: "you share a small slice, not the whole mistake",
      phrase:
        "Fair point that I replied late. The pricing change itself wasn't mine.",
    },
    {
      depth: "Firm boundary",
      useWhen: "someone keeps scapegoating you",
      phrase:
        "I'm happy to help solve this, not to wear blame for a decision I wasn't part of.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Fake-apologising to soothe them",
      soundsLike: '"Sorry! My bad, I must have missed it!" (when you didn\'t)',
      better: '"Wait, I think wires got crossed, I wasn\'t on that thread."',
    },
    {
      mistake: "Shouting back",
      soundsLike: '"That\'s completely your fault, you never read anything!"',
      better:
        '"Just to keep the facts straight, I sent the update on Tuesday."',
    },
    {
      mistake: "Unloading ten defensive excuses at once",
      soundsLike: "A rapid-fire monologue of screenshots and caveats",
      better: "State one verifiable fact and pause.",
    },
    {
      mistake: "Dodging real blame when you did mess up",
      soundsLike: '"Technically nobody told me..." when it was your job',
      better: "Switch to TC101 and own it cleanly.",
    },
    {
      mistake: "Accepting the blame to end the row",
      soundsLike: '"Fine, it was me, can we just move on?"',
      better: "\"I'll own my part. The rest I'd like us to check.\"",
    },
    {
      mistake: "Going quiet and sulking",
      soundsLike: "Saying nothing and letting the blame sit.",
      better: "\"I'd like to check the timeline so we're clear.\"",
    },
    {
      mistake: "Making it personal",
      soundsLike: '"You\'re always blaming everyone else."',
      better: '"Let\'s focus on what happened with this one."',
    },
  ],
  recoveryPhrases: [
    "I got defensive because that felt unfair. Let's look at the facts calmly.",
    "Wait, I just apologised to end the row, though that actually wasn't my piece.",
    "I got defensive because that landed unfairly. Let's check what actually happened.",
    "I snapped there and that wasn't helpful. Let's look at the dates together.",
    "I apologised too quickly before. Let me explain what actually happened.",
    "Sorry for the sharp tone. I do want to help sort this out.",
    "I got a bit defensive then. Can we go through the email thread together?",
  ],
  bestRecoveryLine:
    "I got defensive because that landed unfairly. Let's check what actually happened.",
  chains: [
    {
      label: "Slow down first then state facts",
      sequence:
        "Slow down under pressure (TC031), then steadiness under unfair blame (TC144)",
      example: [
        '"Give me one beat. Let\'s check what actually happened."',
        '"Just to keep the facts straight, I sent the update on Tuesday."',
      ],
    },
    {
      label: "Broken record if scapegoating repeats",
      sequence:
        "Steadiness under unfair blame (TC144), then fogging and broken record (TC107)",
      example: [
        "\"I hear that it's frustrating. I didn't make that change.\"",
        "\"I'm happy to help fix it, and I'm not wearing blame for a call I didn't make.\"",
      ],
    },
    {
      label: "Steadiness then clarify the objection",
      sequence:
        "Steadiness under unfair blame (TC144), then clarify objection (TC069)",
      example: [
        '"I can see this has caused a real headache."',
        '"Which part of the delay is the biggest problem for you right now?"',
      ],
    },
    {
      label: "Steadiness then own your slice",
      sequence:
        "Steadiness under unfair blame (TC144), then effective apology (TC101)",
      example: [
        '"Just to keep the facts straight, I didn\'t change those numbers."',
        '"I did reply late, and I\'m sorry for that part."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC031",
      reason:
        "Slow down under pressure: your two-second brake before answering unfair heat.",
    },
    {
      id: "TC107",
      reason:
        "Fogging and broken record: repeat your calm limit when someone refuses to drop false blame.",
    },
    {
      id: "TC092",
      reason:
        "Face-saving disagreement: differ on what happened without starting a status brawl.",
    },
    {
      id: "TC101",
      reason: "Effective apology: use whenever the mistake actually IS yours.",
    },
    {
      id: "TC060",
      reason:
        "Positive assumption: check for an honest mix-up before you assume bad intent.",
    },
    {
      id: "TC014",
      reason:
        "Validate the concern: acknowledge their stress without accepting their version of events.",
    },
  ],
};
