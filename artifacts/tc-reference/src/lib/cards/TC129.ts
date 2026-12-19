import type { CardData } from "../card-types";

export const TC129: CardData = {
  id: "TC129",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC129/TC129_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC129/TC129_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC129/TC129_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC129/TC129_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC129/TC129_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Harvard PON, Using Principled Negotiation to Resolve Disagreements",
      url: "https://www.pon.harvard.edu/daily/dispute-resolution/principled-negotiation-resolve-disagreements/",
    },
    {
      label:
        "Gaertner et al. (1993), Common Ingroup Identity Model (Eur Rev Soc Psychol)",
      url: "https://doi.org/10.1080/14792779343000004",
    },
    {
      label:
        "Pruitt & Lewis (1975), Integrative solutions in bilateral negotiation (JPSP)",
      url: "https://doi.org/10.1037/0022-3514.31.4.621",
    },
  ],
  whyItWorks:
    "Principled negotiation ('separate the people from the problem', Harvard PON) and the Common Ingroup Identity Model (Gaertner et al., 1993) show that shifting from 'me versus you' to 'both of us versus the shared constraint' lowers threat and unlocks joint problem-solving (Pruitt & Lewis, 1975). Putting the messy roster, tight budget, or clashing calendar on the table beside you lets both people look at the same object instead of attacking each other. Caveat: forced 'we' language cannot erase a real conflict of interest or skip accountability when one person caused genuine harm—apologise (TC101) or hold a clear boundary (TC102) first when needed.",
  whatItIsNot: [
    "Not using forced 'we' language to dodge your own mistake.",
    "Not pretending both sides created an unfair problem equally.",
    "Not vague corporate team-speak ('let's align on synergies').",
    "Not ignoring real feelings while jumping straight to fixing logistics.",
    "Not an excuse to avoid saying what you personally need or want.",
  ],
  overview: {
    coreFormula: [
      "Drop blame language ('you always' or 'you didn't').",
      "Name the shared external snag neutrally, as something on the table beside you.",
      "Invite both sides to tackle that constraint together.",
    ],
    minimumViableMove:
      "Put the shared snag on the table beside you both instead of facing off.",
    impact: "High",
    difficulty: "Medium",
    misuse:
      "Using 'we' to blur responsibility when you actually broke a promise, or forcing a cosy 'same team' frame when one person is being treated unfairly.",
    bestFor: [
      "Turning a finger-pointing argument into practical problem-solving",
      "Sorting clashing diaries, bills, or chores with a partner or housemate",
      "Resolving process or deadline snags between two teams at work",
      "Moving past 'who dropped it' to 'how do we fix tomorrow morning'",
      "Sitting literally or metaphorically side by side over a shared document or plan",
      "Planning a shared holiday, party or move where both people have different must-haves.",
    ],
  },
  notFor: [
    "You caused real harm and need to own your part first (TC101).",
    "A firm personal boundary or safety line is being crossed (TC102).",
    "They are deeply hurt and need their frustration heard before any solving (TC098).",
    "There is a genuine zero-sum clash where pretending 'we want the exact same thing' feels fake.",
    "They have asked for time alone and a joint sit-down would feel like pressure.",
    "One person keeps changing the rules and the other keeps absorbing it, so the load is not shared.",
  ],
  phraseBank: [
    {
      id: "reset-stance",
      label: "Quick stance shifts",
      tag: "Me vs you to us vs the snag",
      tone: "Quick",
      phrases: [
        "Okay, it's not me against you, it's both of us against Friday's deadline.",
        "Let's put the timeline on the table and look at it together.",
        "Same goal, awkward clash of dates.",
        "Forget whose fault the mix-up was, how do we fix the morning?",
        "Hold on, we're fighting each other when the schedule is the real mess.",
        "Let's pull up the list side by side and see what fits.",
        "Let's put the budget beside us and solve it together.",
        "Let's both look at the roster instead of at each other.",
      ],
    },
    {
      id: "partner-mates",
      label: "Partner and mates",
      tag: "Warm shared-side resets",
      tone: "Warm",
      phrases: [
        "I'm not grumpy at you, I'm grumpy at how little sleep we've both had.",
        "Let's sit on the same side of this bill for five minutes and sort it.",
        "Neither of us likes feeling rushed on Sundays, so let's change the morning plan.",
        "We both want a good weekend, we're just juggling two different diaries.",
        "I'm on your side here, let's just make this house run easier for both of us.",
        "We're both tired today, let's tackle the easy bit together and leave the rest.",
        "It's not you against me, we're both trying to fit too much into one Saturday.",
        "We're a good team, it's just the diary that's not cooperating.",
        "Let's swap sides for a minute and look at this from the kitchen bench together.",
      ],
    },
    {
      id: "work-snags",
      label: "At work",
      tag: "Neutral process problem-solving",
      tone: "Professional",
      phrases: [
        "This isn't a people issue, it's a scheduling snag we can patch in ten minutes.",
        "Let's look at the workload rather than who dropped what.",
        "Both teams want the Friday release clean, so let's trace the bottleneck together.",
        "Right now the process is making both our jobs harder.",
        "Let's put both sets of numbers side by side and see where they drift.",
        "How do we fix the template so neither of us has to chase this next month?",
        "Let's both look at the handover process and see where it slips.",
      ],
    },
    {
      id: "firm-shift",
      label: "Direct resets",
      tag: "Stopping tug-of-war",
      tone: "Direct",
      phrases: [
        "I don't want a tug-of-war over this. Let's look at the numbers side by side.",
        "Pause the back-and-forth for a second. What's the actual problem we're trying to solve?",
        "You're protecting quality, I'm protecting the date. How do we hit both?",
        "Let's stop arguing about Tuesday and solve what happens at nine tomorrow.",
        "Leave ego out of it for five minutes, what's the cleanest fix?",
        "Look at the constraint itself rather than who called it first.",
        "I'd rather solve the date than argue about who set it.",
      ],
    },
    {
      id: "after-defensiveness",
      label: "Repair after blame",
      tag: "Owning your part and resetting",
      tone: "Repair",
      phrases: [
        "Sorry, that turned into me blaming you. The real headache is the roster.",
        "I made that personal when it's just a tricky schedule. Let's start again.",
        "If I owe an apology for my part, I'll own that. Right now let's sort the fix.",
        "Sorry, I made that sound like you versus me. The real snag is the timing, let's look at that.",
        "I got snappy because I'm stressed at the deadline, not at you.",
        "I jumped to blaming you, and the real issue is the system we're using.",
      ],
    },
    {
      id: "tense-deadlock",
      label: "Tense deadlocks",
      tag: "High-stakes pragmatism",
      tone: "High-stakes",
      phrases: [
        "We don't have to agree on last week to solve tomorrow morning together.",
        "Even if we see how we got here differently, we're both stuck with the same constraint now.",
        "I'm not asking you to drop your concern. Let's put both concerns on the page and work around them.",
        "Neither of us wants this dragged out another month, so what gets us past this bottleneck?",
        "We can disagree on the history and still design a fair rule going forward.",
        "We don't need to agree on who was right to agree on what happens tomorrow.",
      ],
    },
    {
      id: "housemates-family",
      label: "Housemates and family",
      tag: "Chores, bills and big gatherings",
      tone: "Warm",
      phrases: [
        "Let's grab the rent sheet and look at it together instead of arguing over who owes what.",
        "Mum's birthday is the hard part here, let's work out the date that fits everyone.",
        "We both hate the Sunday scramble, so what could we change about the morning?",
        "The bathroom roster isn't working for any of us, so let's redo it as a team.",
        "I'd like us both to feel good about the holiday plan, so let's list what matters to each of us.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "A chat turns into finger-pointing",
      action: "Name the external snag neutrally and invite a shared look.",
      phrase:
        "Pause the back-and-forth for a second. It's both of us against Friday's deadline, let's look at the list.",
    },
    {
      condition: "You realise you caused part of the mess",
      action: "Own your part plainly before inviting shared problem-solving.",
      phrase:
        "I dropped my side of the booking and I'm sorry. Now let's look at how we rescue tomorrow morning.",
    },
    {
      condition: "They hold fast to 'you did this'",
      action:
        "Acknowledge the history briefly, then pivot to the live constraint.",
      phrase:
        "We don't have to agree on last week to solve tomorrow morning together.",
    },
    {
      condition: "You are literally across a desk or kitchen table",
      action: "Put the schedule or page between you and look at it together.",
      phrase: "Let's sit on the same side of this bill for five minutes.",
    },
    {
      condition: 'You notice yourself saying "you always" or "you never"',
      action:
        "Stop mid-sentence and swap it for the specific snag that is causing the problem.",
      phrase:
        "Hang on, let me say that better. The problem is the shifts overlap on Thursdays.",
    },
    {
      condition: "They agree it's a shared problem but then offer no ideas",
      action: "Offer one small suggestion yourself and ask what they'd change.",
      phrase:
        "I'm thinking we swap Tuesday and Thursday, what would you tweak?",
    },
  ],
  ladder: [
    {
      weak: "You never stick to the budget, this is your fault.",
      better: "We need to talk about the bills.",
      best: "Let's sit on the same side of this bill for five minutes and see where it blew out.",
    },
    {
      weak: "Your team keeps breaking our Friday deadline.",
      better: "We're missing deadlines between our teams.",
      best: "Both teams want Friday clean, so let's trace the bottleneck in the process together.",
    },
    {
      weak: "You're just being stubborn about quality.",
      better: "I need this done faster.",
      best: "You're protecting quality, I'm protecting the date. How do we hit both?",
    },
    {
      weak: "Why can't you ever be on time for pick-up?",
      better: "We need to sort out the pick-up times.",
      best: '"Pick-up clashes with both our meetings, so let\'s look at the diary together and find a time that works."',
    },
  ],
  scenarios: [
    {
      situation: "A couple snapping over household tiredness",
      move: "Externalise the tiredness as the common enemy.",
      phrase:
        "I'm not grumpy at you, I'm grumpy at how little sleep we've both had.",
    },
    {
      situation: "Two coworkers arguing over a missed deadline",
      move: "Shift from blame to the shared process bottleneck.",
      phrase:
        "This isn't a people issue, it's a scheduling snag we can patch in ten minutes.",
    },
    {
      situation: "Quality vs speed clash in a project",
      move: "Name both valid priorities as shared constraints to solve.",
      phrase:
        "You're protecting quality, I'm protecting the date. How do we hit both?",
    },
    {
      situation: "Deadlock after a messy past week",
      move: "Park the past dispute long enough to fix tomorrow.",
      phrase:
        "We don't have to agree on last week to solve tomorrow morning together.",
    },
    {
      situation: "Sorting a messy shared bill with housemates",
      move: "Invite everyone to look at the sheet together.",
      phrase: "Let's put the bill on the table and look at it side by side.",
    },
    {
      situation: "Two housemates disagree about whose turn it is to clean",
      move: "Put the roster on the table and ask what would make it fairer for both.",
      phrase:
        "The roster isn't working for either of us, so let's redo it together.",
    },
  ],
  calibration: {
    working: [
      "Finger-pointing stops and both people look at the calendar, page, or numbers.",
      "The other person starts suggesting ways around the snag.",
      "Body language uncrosses or voices drop back to normal volume.",
      "They say 'Yeah, okay, if we move Tuesday...'",
      'They start using "we" and "us" without you pushing it.',
      "The conversation becomes about the diary, the budget or the plan, and not about each other.",
    ],
    adjust: [
      "They snap 'No, you caused this!': stop saying 'we' and own your specific part clearly.",
      "They seem flat or cynical: check if they feel treated unfairly before solving.",
      "It sounds like corporate team-speak: drop the slogan and name the exact task.",
      "You're skipping a real emotion: listen first before putting the problem on the table.",
      "They go quiet and look wary: you may have skipped over their feelings, so ask how it's been for them.",
      "Only one person is proposing fixes: ask them what they'd change so the plan is shared.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot 'you vs me' words",
      task: "Notice three moments today (live or in texts) where frustration crept in as 'you always' or 'you didn't'.",
    },
    {
      day: "Day 2",
      title: "Name the third object",
      task: "For each of those three moments, write down the external snag (the roster, the clock, the tired week, the noisy room).",
    },
    {
      day: "Day 3",
      title: "Draft side-by-side lines",
      task: "Write one blame-free invitation for each: 'Let's look at the schedule together.'",
    },
    {
      day: "Day 4",
      title: "Check the accountability rule",
      task: "Practise saying 'I'll own my part, and now let's sort the fix' so you never hide behind 'we' when you messed up.",
    },
    {
      day: "Day 5",
      title: "Shift physically",
      task: "Next time you're sorting a snag with a partner or coworker, sit beside them looking at the same screen or list rather than across from them.",
    },
    {
      day: "Day 6",
      title: "Hold the dual interest",
      task: "Use dual-priority phrasing ('You're protecting quality, I'm protecting the date') in one real trade-off.",
    },
    {
      day: "Day 7",
      title: "Review",
      task: "Note how fast the temperature dropped when you put the problem beside both of you.",
    },
  ],
  checklist: [
    "Did I drop blame language without dodging my own responsibility?",
    "Did I name a concrete shared constraint rather than vague 'we' talk?",
    "Did I invite their view on solving it rather than imposing my fix?",
    "Did I address any hurt feelings first if the room was hot?",
    'Did I use a specific item like the calendar, the bill or the form, not a vague "we"?',
    "Did I check they were comfortable looking at it together?",
  ],
  example: {
    without: [
      "Partner: You never put your shifts in the shared calendar, so now Saturday's double-booked.",
      "You: You don't check it anyway even when I do!",
      "Partner: That's not true, you just leave everything till Friday.",
    ],
    with: [
      "Partner: You didn't put your shifts in the calendar, and now Saturday's double-booked.",
      "You: You're right, I missed Tuesday's shift and that's on me. Let's look at Saturday together on the calendar right now and work out who needs to be where.",
      "Partner: Okay, let's pull it up. If I take the morning drop-off, can you cover three o'clock?",
    ],
    note: "Owning the missed entry first stopped 'we' from sounding evasive, then putting the calendar on the table turned a fight into a ten-second fix.",
  },
  influencePayoff: {
    feeling: '"We\'re on the same side of the table sorting this out."',
    principle:
      "Turning a face-off into two people inspecting the same external constraint replaces ego defence with joint problem-solving.",
    gains: [
      "Drops defensiveness without pretending a problem doesn't exist.",
      "Helps people protect their own interest while respecting yours.",
      "Stops pointless blame loops about who started it.",
      "Gets practical fixes agreed in minutes.",
    ],
    whyMostFail: [
      "They say 'we' to dodge apologising for a mistake they clearly made.",
      "They use smug corporate lines instead of naming the actual snag.",
      "They skip validating real frustration before trying to problem-solve.",
      "They still keep blaming the other person underneath 'we' language.",
    ],
  },
  fieldTip: {
    headline: "Own your part, then put the snag beside you.",
    body: "When two people face off across a table, every sentence feels like an attack. Put the roster, bill or deadline between you as a puzzle you're both looking at. Just never use 'we' to skip owning a mistake that was yours.",
    example:
      "\"You're protecting quality, I'm protecting the date. How do we hit both?\"",
    dont: '"We all need to do better" when one person actually broke an agreement.',
    do: '"Let\'s put the timeline on the table and look at it together."',
  },
  method: [
    {
      step: "1",
      title: "Clear your own accountability first",
      body: "If you owe a brief sorry for your part, say it straight. Never smuggle your mistake under 'we'.",
    },
    {
      step: "2",
      title: "Externalise the snag",
      body: "Point to the calendar, budget, deadline, or fatigue as the shared constraint.",
      examples: [
        {
          label: "Shared snag",
          text: '"The process is making both our jobs harder."',
        },
      ],
    },
    {
      step: "3",
      title: "Name both valid priorities",
      body: "Show you respect what they're protecting as much as what you're protecting, then troubleshoot together.",
      examples: [
        {
          label: "Dual bridge",
          text: "\"You're protecting quality, I'm protecting the date. How do we hit both?\"",
        },
      ],
    },
    {
      step: "4",
      title: "Agree one change you can both live with",
      body: "Finish with a single small change that both people will do, and say it out loud so there's no confusion later.",
      examples: [
        {
          label: "Agreement",
          text: "\"So I'll book the car, and you'll check the dates. Does that work for you?\"",
        },
      ],
    },
    {
      step: "5",
      title: "Check back after a few days",
      body: "A short follow-up shows the plan is shared, and catches small snags before they turn into another argument.",
      examples: [
        {
          label: "Check-in",
          text: '"How\'s the new roster feeling after the first week?"',
        },
      ],
    },
  ],
  liveThreadClues: [
    "A conversation turns into 'you always' vs 'you never'.",
    "Two people are defending opposite sides of the same deadline or budget.",
    "Everyone is tired and snapping at each other over a logistical mess.",
    "You feel yourself building a case to prove whose fault it was.",
    "Both of you are talking louder or faster than usual about a bill or a date.",
    "You've each started listing the things the other has done in the past.",
  ],
  depthDial: [
    {
      depth: "Quick reframe",
      useWhen: "catching yourself mid-frustration",
      phrase: "Same goal, awkward clash of dates.",
    },
    {
      depth: "Shared-constraint naming",
      useWhen: "shifting a blame loop to a tangible object",
      phrase: "Let's put the timeline on the table and look at it together.",
    },
    {
      depth: "Dual-interest bridge",
      useWhen: "two valid priorities clash",
      phrase:
        "You're protecting quality, I'm protecting the date. How do we hit both?",
    },
    {
      depth: "Repair after blame",
      useWhen: "you slipped into blaming them",
      phrase:
        "Sorry, I made that sound like you versus me. The real snag is the timing, let's look at that.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Fake 'we' to dodge fault",
      soundsLike: '"Looks like we forgot to send the file" (when you forgot).',
      better: '"I forgot to send it, my mistake. Let\'s see how we catch up."',
    },
    {
      mistake: "Skipping hurt feelings",
      soundsLike: '"Forget feelings, let\'s solve the spreadsheet."',
      better:
        "Acknowledge the sting briefly, then invite joint problem-solving.",
    },
    {
      mistake: "Corporate team-speak",
      soundsLike: '"Let\'s align our synergies around the shared north star."',
      better:
        '"We both want a clean handover on Friday, let\'s trace the snag."',
    },
    {
      mistake: "Forcing 'we' on an unfair dynamic",
      soundsLike:
        "Pretending you have equal stakes when one person carries all the cost.",
      better: "Name the unequal load plainly first.",
    },
    {
      mistake: "Sitting across from each other",
      soundsLike:
        'Staring at each other over the table while talking about "the problem".',
      better: "Sit side by side, or look at the same page, screen or calendar.",
    },
    {
      mistake: "Saying 'we' while sounding cross",
      soundsLike:
        '"We really need to be more organised." (said through gritted teeth)',
      better:
        'Soften your tone and name the specific snag, like "the Thursday overlap".',
    },
    {
      mistake: "Fixing it all in one sitting",
      soundsLike:
        "Trying to sort the whole household budget in a single tense hour.",
      better: "Pick one thing to sort now and book a time for the rest.",
    },
  ],
  recoveryPhrases: [
    "Sorry, I made that sound like you versus me. The real snag is the timing, let's look at that.",
    "I slipped into blaming there. Let's own what happened and look at the fix together.",
    "I'm not trying to duck my part. Once that's owned, how do we solve tomorrow?",
    "Let's pause the scorekeeping for five minutes and look at the schedule.",
    "I'm stressed at the deadline, not at you. Let's look at it side by side.",
    "I think I made that sound like it was all on you, let's look at the plan again.",
    "Let me start over, the problem is the schedule, not either of us.",
  ],
  bestRecoveryLine:
    "Sorry, I made that sound like you versus me. The real snag is the timing, let's look at that.",
  chains: [
    {
      label: "Own it then side-by-side",
      sequence:
        "TC101 Effective apology, then TC129 Side-by-side problem framing",
      example: [
        '"I missed sending that note, that\'s on me."',
        "\"Now let's put tomorrow's schedule on the table together and patch the morning.\"",
      ],
    },
    {
      label: "Contrast then side-by-side",
      sequence:
        "TC106 Contrasting (don't/do), then TC129 Side-by-side problem framing",
      example: [
        '"I\'m not blaming you for the delay."',
        "\"It's both of us against Friday's cutoff, let's trace where it bogged down.\"",
      ],
    },
    {
      label: "Side-by-side then criteria",
      sequence:
        "TC129 Side-by-side problem framing, then TC134 Discover their criteria first",
      example: [
        '"Let\'s put the options beside us and look together."',
        '"What matters most on your end for next week?"',
      ],
    },
    {
      label: "Soft start then side-by-side",
      sequence: "Soft start-up, then side-by-side problem framing",
      example: [
        '"Can we have a quick chat about the weekend? It\'s feeling a bit squeezed."',
        '"Let\'s put both our lists next to each other and see what fits."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC106",
      reason:
        "Contrasting clears up misread personal blame; TC129 places the shared external constraint beside both of you.",
    },
    {
      id: "TC077",
      reason:
        "Agreement before disagreement aligns on part of their point; TC129 aligns on tackling the external problem together.",
    },
    {
      id: "TC132",
      reason:
        "High-road reframing steps up above petty friction to a larger goal; TC129 keeps focus on solving the concrete snag side by side.",
    },
    {
      id: "TC134",
      reason:
        "Discover their criteria first surfaces what they are protecting so both priorities can sit on the table together.",
    },
    {
      id: "TC101",
      reason:
        "Effective apology owns your mistake cleanly before you ask to solve the problem together.",
    },
    {
      id: "TC104",
      reason:
        "TC104 Soft start-up begins the conversation gently, so the side-by-side move feels like an invitation.",
    },
  ],
};
