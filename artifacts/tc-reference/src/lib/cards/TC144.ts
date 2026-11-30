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
    ],
  },
  notFor: [
    "Moments where you actually did drop the ball (use TC101)",
    "Physical or verbal abuse where leaving or getting help is required",
    "High-stakes formal disputes needing written records rather than live debate",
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
  ],
  calibration: {
    working: [
      "Your voice stays lower and slower than the accusation.",
      "Volume in the room drops and focus shifts to facts or fixes.",
      "Others check the timeline instead of piling on.",
      "You didn't swallow false blame or turn it into a finger-pointing brawl.",
    ],
    adjust: [
      "They escalate into personal attacks: call a break (TC105) or switch to written BIFF (TC066).",
      "You actually DID make a real mistake: stop defending and use TC101.",
      "You feel your speed rising: force a two-second exhale before answering.",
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
  ],
  liveThreadClues: [
    "'You always drop the ball on this'",
    "Being blamed in front of a group or manager",
    "Urge to say sorry just to end the tension",
    "Spike in heart rate and urge to point fingers back",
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
  ],
  recoveryPhrases: [
    "I got defensive because that felt unfair. Let's look at the facts calmly.",
    "Wait, I just apologised to end the row, though that actually wasn't my piece.",
    "I got defensive because that landed unfairly. Let's check what actually happened.",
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
  ],
};
