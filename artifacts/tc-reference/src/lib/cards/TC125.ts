import type { CardData } from "../card-types";

export const TC125: CardData = {
  id: "TC125",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC125/TC125_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC125/TC125_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC125/TC125_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC125/TC125_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC125/TC125_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Banas & Rains (2010), Meta-Analysis of Inoculation Theory (Commun Monogr)",
      url: "https://doi.org/10.1080/03637751003758193",
    },
    {
      label:
        "O'Keefe (1999), One-Sided vs Two-Sided Persuasive Messages (Commun Yearb)",
      url: "https://doi.org/10.1080/23808985.1999.11678963",
    },
    {
      label:
        "Williams, Bourgeois & Croyle (1993), Effects of stealing thunder (Law Hum Behav)",
      url: "https://doi.org/10.1007/BF01044684",
    },
    {
      label:
        "Aronson, Willerman & Floyd (1966), The pratfall effect (Psychon Sci)",
      url: "https://doi.org/10.3758/BF03342263",
    },
  ],
  whyItWorks:
    "Naming a real weak spot in your own proposal upfront ('stealing thunder', Williams et al., 1993; inoculation theory, Banas & Rains, 2010) signals candour and removes the sting of someone else catching it. O'Keefe's (1999) meta-analysis sets a critical boundary condition: two-sided messages raise both credibility and persuasion ONLY when they are refutational—meaning you name the real catch and explain how you handle it or why the idea still holds. Simply listing flaws without addressing them (nonrefutational self-critique) weakens your case. Also remember Aronson et al.'s (1966) competence limit: owning a small limitation humanises a well-prepared speaker, while flagging gaps in a sloppy plan just confirms it isn't ready.",
  whatItIsNot: [
    "Not fake humblebragging ('My only flaw is I care too much').",
    "Not a ten-minute apology that talks everyone out of a solid plan.",
    "Not hiding a major problem behind a tiny throwaway flaw.",
    "Not dodging real accountability when you've made a mistake.",
    "Not a way to fish for reassurance, as in \"I'm probably wrong, aren't I?\"",
  ],
  overview: {
    coreFormula: [
      "State the idea clearly.",
      "Name the real downside or catch in one short sentence.",
      "Say how you'll cover the catch or why the upside still wins.",
      "Invite their reaction without overselling.",
    ],
    minimumViableMove:
      "Name the obvious flaw in your own idea briefly before anyone else has to.",
    impact: "Medium",
    difficulty: "Medium",
    misuse:
      "Listing several downsides without showing how any of them are managed, or using a minor confession to distract from a major undisclosed risk.",
    bestFor: [
      "Pitching a plan, venue or trade-off with an obvious snag",
      "Sceptical rooms where people are waiting to poke holes",
      "Inviting friends or family to something with a known hassle (drive, cost, timing)",
      "Sharing a rough early draft so people critique the right part",
      "Building credibility when you are clearly biased towards your own idea",
      "Asking a mate or neighbour for help with a job that you know is a bit of a slog.",
    ],
  },
  notFor: [
    "You haven't thought through how to manage the flaw yet.",
    "You caused real harm and owe a straight apology (TC101).",
    "The catch is a minor detail nobody cares about and raising it only wastes time.",
    "Your idea genuinely has a fatal flaw that needs fixing before you pitch it.",
    "You're already feeling shaky and talking yourself down out of habit.",
    "You're talking to someone who is already fed up and a long list of snags would only add to it.",
  ],
  phraseBank: [
    {
      id: "quick-flags",
      label: "Quick flags",
      tag: "Short catch plus upside",
      tone: "Quick",
      phrases: [
        "The catch is it takes an extra day, though it saves a rework.",
        "Fair warning, it's not the cheapest option, though it lasts twice as long.",
        "It's a bit rough around the edges yet, still worth a look for the main idea.",
        "The downside is the drive, though the spot itself is great.",
        "I know this asks a bit of extra prep upfront so the rest of the week runs smoothly.",
        "It won't win any beauty awards, though it solves the mess tonight.",
        "It takes ten minutes longer to set up, then saves an hour every Friday.",
        "Heads up, it's a bit fiddly to set up, though it only takes one go.",
      ],
    },
    {
      id: "social-everyday",
      label: "Social and everyday",
      tag: "Mates, family and outings",
      tone: "Warm",
      phrases: [
        "Look, the place is noisy, though the food is unreal.",
        "Full disclosure, I'm hopeless at organising big groups, so keep it simple with me.",
        "The drive out there is a trek, though once we're there it's dead easy.",
        "I know I'm asking late in the week, totally fine if you're cooked.",
        "Parking around there is average, though we can take one car and split a taxi home.",
        "It's a bit early on a Sunday, though we'll be done by eleven.",
        "The walk up is steep, though the view at the top makes up for it.",
        "It's a bit of a squeeze for six of us, though the courtyard is lovely.",
      ],
    },
    {
      id: "work-pitches",
      label: "At work",
      tag: "Plans, proposals and trade-offs",
      tone: "Professional",
      phrases: [
        "The weak spot in this plan is week one will be busy, though after that it runs itself.",
        "This won't fix the old billing bug, it just stops new errors landing.",
        "It costs slightly more upfront, which pays back if we avoid a second round.",
        "The risk is two teams needing the same room on Tuesday, so I've flagged a backup.",
        "The draft is light on final numbers, though the structure is ready to test.",
        "This takes two extra hours on Thursday so nobody's scrambling on Friday.",
        "The limit here is budget, so I've kept it to the essentials.",
      ],
    },
    {
      id: "straight-tradeoffs",
      label: "Direct trade-offs",
      tag: "Candid and clear-eyed",
      tone: "Direct",
      phrases: [
        "Here's the catch before you say yes. It takes twenty minutes, not five.",
        "I'm biased because I built the draft, so tell me where it drags.",
        "This solves speed, not polish, which is fine for an internal test.",
        "The trade-off is less choice on dates, in exchange for locking it in early.",
        "You'll lose a bit of flexibility here, in return for half the admin.",
        "The snag is we need an answer by noon, otherwise we wait a month.",
        "This is quicker, not cheaper, so it suits the tight deadline.",
      ],
    },
    {
      id: "over-did-it",
      label: "Repair if you undersold",
      tag: "Pulling back from talking it down",
      tone: "Repair",
      phrases: [
        "I probably undersold my own idea there. Here's why I still think it works.",
        "Sorry, I listed the catches and forgot the upside.",
        "Let me be clearer. There's one real snag, and here's how we cover it.",
        "I sounded like I was talking us out of it. The catch is small compared to what it saves.",
        "Hold on, I made that sound worse than it is. Here's how we keep the risk small.",
        "I'm making it sound worse than it is, the catch is small and I can cover it.",
      ],
    },
    {
      id: "tough-room",
      label: "Tough room",
      tag: "High-stakes scepticism",
      tone: "High-stakes",
      phrases: [
        "You'll probably spot that our numbers for March are thin. Here's why the rest still holds.",
        "The obvious objection is cost, so let's put that on the table first and look at payback.",
        "If I were on your side of the call, I'd worry about turnaround time too, so we built in a buffer.",
        "The elephant in the room is last quarter's delay, and here's what we changed so it doesn't repeat.",
        "I won't pretend this works for every edge case, though it handles ninety percent cleanly.",
        "I know the last rollout dragged on, so I've built in a week of slack this time.",
      ],
    },
    {
      id: "home-neighbours",
      label: "Home and neighbours",
      tag: "Renovations, rosters and favours",
      tone: "Warm",
      phrases: [
        "The catch with the new roster is Wednesdays are tighter, though the weekends get easier.",
        "Fair warning, the fence job will be noisy for a day, then it's done.",
        "I know it's a Saturday morning ask, so say no if it doesn't suit.",
        "The downside of the earlier pickup is a rushed breakfast, though we're home by three.",
        "It's not a fancy plan, though it keeps the cost under what we spent last year.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "You're about to pitch something with an obvious snag",
      action: "Name the snag early and pair it with your mitigation.",
      phrase:
        "The main catch is the upfront hour, though it saves us chasing it all month.",
    },
    {
      condition: "They bring up a different objection",
      action: "Acknowledge it cleanly without defending.",
      phrase:
        "Good catch, I hadn't weighed that part enough. How big a blocker is it?",
    },
    {
      condition: "You notice yourself rambling about flaws",
      action: "Stop apologising and restate why the plan still stacks up.",
      phrase:
        "Sorry, I listed the snags and skipped the upside. Here's why it's still worth it.",
    },
    {
      condition: "They look relieved you brought it up",
      action: "Keep going calmly and ask what else worries them.",
      phrase: "That's the main catch I can see. What else looks shaky to you?",
    },
    {
      condition: "You're not sure the flaw is big enough to mention",
      action:
        "Ask yourself if they would be annoyed to find it out later. If yes, name it now.",
      phrase:
        "One thing worth knowing before you decide, it runs a bit over budget.",
    },
    {
      condition:
        "They look sceptical before you have said any of the downsides",
      action:
        "Name the likely objection yourself in one sentence, then give your answer to it.",
      phrase:
        "You're probably thinking it's too pricey, so here's why the numbers still work.",
    },
  ],
  ladder: [
    {
      weak: "It's completely seamless, zero downsides.",
      better: "There might be a few issues with timing.",
      best: "The catch is Tuesday will feel tight, though getting sign-off early saves us Friday's scramble.",
    },
    {
      weak: "This place is terrible for parking, really loud, pricey too, maybe we shouldn't go.",
      better: "Parking can be tricky around there.",
      best: "Parking's tight out front, though there's a free lot one street back and the food's worth it.",
    },
    {
      weak: "I'm terrible at this, it's probably rubbish, sorry.",
      better: "It's still a rough draft.",
      best: "It's a first pass so the wording's plain, though the numbers are checked.",
    },
    {
      weak: "It's perfect, you'll love it, and there's honestly nothing to worry about.",
      better: "There are one or two small things, but nothing major.",
      best: '"The only real catch is the early start, though it means we beat the traffic both ways."',
    },
  ],
  scenarios: [
    {
      situation: "Inviting mates to a noisy or far-away restaurant",
      move: "Flag the hassle early and show the easy workaround.",
      phrase:
        "The drive out there is twenty minutes, though parking's dead easy and the laksa's worth it.",
    },
    {
      situation: "Presenting a plan with a higher upfront cost",
      move: "Name the cost before someone interrupts with it, and show payback.",
      phrase:
        "It costs more upfront, which pays back the moment we avoid a second round of fixes.",
    },
    {
      situation: "Sending an early draft for feedback",
      move: "Name what isn't finished so people focus on what matters.",
      phrase:
        "The formatting's still rough, though I'd love your read on whether the order makes sense.",
    },
    {
      situation: "Asking a friend for a last-minute favour",
      move: "Own the awkward timing and leave a genuine out.",
      phrase:
        "I know I'm asking late in the week, totally fine if you're flat out.",
    },
    {
      situation: "Facing a sceptical group after a past miss",
      move: "Name the elephant in the room and what changed.",
      phrase:
        "You'll remember last month's mix-up. Here's the check we added so it doesn't happen again.",
    },
    {
      situation:
        "Asking a flatmate to swap the bathroom clean for a different day",
      move: "Name the inconvenience for them and offer something in return.",
      phrase:
        "I know swapping to Sunday cuts into your morning, so I'll do the bins next week to even it out.",
    },
  ],
  calibration: {
    working: [
      "Sceptical faces relax because they don't have to fight you to be heard.",
      "People jump straight into solving the real trade-off with you.",
      "They say 'Fair enough' or 'Yeah, that was my main worry.'",
      "The room spends less time poking holes in minor details.",
      "They trust your upside claims more because you didn't hide the cost.",
      'They ask a practical follow-up like "How would that work?" and not "Why would we do that?"',
    ],
    adjust: [
      "They say 'Well if it has all those problems, why do it?': you named flaws without mitigation (O'Keefe 1999 failure mode).",
      "You hear yourself apologising for the whole idea: cut back to one catch and one fix.",
      "They look alarmed by a flaw you thought was small: pause and ask what worries them most.",
      "It sounded like a humblebrag: swap it for a real trade-off.",
      "You keep naming the same flaw in every pitch: save it for the times it's actually the main snag.",
      "They seem more worried afterwards: shrink the flaw to its real size and say what you've already done about it.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot the obvious snag",
      task: "Think of one suggestion or invite you'll make this week. Write down the honest catch someone else will notice in ten seconds.",
    },
    {
      day: "Day 2",
      title: "Pair catch with cover",
      task: "Write one sentence naming that catch plus how it's handled or why the trade-off still stacks up.",
    },
    {
      day: "Day 3",
      title: "Trim the apology",
      task: "Cut any self-deprecating fluff ('sorry it's terrible') from yesterday's line until it sounds calm and matter-of-fact.",
    },
    {
      day: "Day 4",
      title: "Test on a low-stakes invite",
      task: "Use one light flag on an everyday plan, like warning a mate about parking or a noisy room plus the easy fix.",
    },
    {
      day: "Day 5",
      title: "Use it in a work chat",
      task: "Share one draft, idea or timeline with the honest trade-off named upfront.",
    },
    {
      day: "Day 6",
      title: "Catch non-refutational drift",
      task: "Notice if you ever list two or three flaws without answering them, and practise snapping back to the upside.",
    },
    {
      day: "Day 7",
      title: "Review reactions",
      task: "Note how people responded when you named the snag first compared with when you tried to polish over it.",
    },
  ],
  checklist: [
    "Was the flaw I named real, not a fake humblebrag?",
    "Did I pair the catch with how we handle it or why the upside still holds?",
    "Did I keep it to one short line instead of talking myself out of it?",
    "Did I invite their view afterwards without getting defensive?",
    "Did the idea actually deserve pitching, flaws and all?",
    "Did I say the downside once, then move on to the fix?",
  ],
  example: {
    without: [
      "You: We should move the catch-up to the new place on Friday. It'll be awesome.",
      "Mate: Isn't parking a nightmare there on Fridays?",
      "You: Oh, well, maybe you can just park a few streets away, it's not that bad.",
      "Mate: Sounds like a hassle honestly.",
    ],
    with: [
      "You: Reckon we try the new spot on Friday. Fair warning, street parking out front is hopeless, though there's a free car park two minutes behind it and the food's unreal.",
      "Mate: Oh nice, easy if there's parking round the back. Let's do it.",
    ],
    note: "Naming the parking catch upfront alongside the workaround stops the objection from derailing the plan.",
  },
  influencePayoff: {
    feeling: '"They\'re shooting straight with me, not trying to sell me."',
    principle:
      "Honest two-sided framing builds trust faster than a glossy pitch, provided you show how the downside is handled.",
    gains: [
      "Defuses the biggest objection before it turns into a debate.",
      "Signals fairness and preparation, raising your credibility.",
      "Saves time because you focus straight on the real trade-off.",
      "Makes people more willing to back your proposal.",
    ],
    whyMostFail: [
      "They list flaws without explaining how to manage them, weakening their own case.",
      "They hide the real catch until someone corners them with it.",
      "They turn a brief honesty check into nervous self-deprecation.",
      "They use fake flaws like 'I'm just too thorough' that sound insincere.",
    ],
  },
  fieldTip: {
    headline: "Name the catch, then show how you cover it.",
    body: "Research on two-sided persuasion is clear: flagging a real downside boosts trust ONLY when you pair it with a fix or why the upside still wins. Never list flaws and walk away.",
    example:
      '"The catch is week one will be busy, though after that it runs itself."',
    dont: "\"This is probably a terrible idea, and it's expensive, and the timing's bad.\"",
    do: '"It costs slightly more upfront, which pays back if we avoid a second round."',
  },
  method: [
    {
      step: "1",
      title: "Spot the catch they'll see anyway",
      body: "Pick the single real downside a sharp listener will notice first (cost, timing, effort, rough edges).",
      examples: [
        {
          label: "Cost",
          text: '"It costs a bit more upfront."',
        },
        {
          label: "Timing",
          text: '"Week one will feel busy."',
        },
      ],
    },
    {
      step: "2",
      title: "Name it in one plain sentence",
      body: "Say it early and without nervous apology, as a normal trade-off.",
    },
    {
      step: "3",
      title: "Refute or contain it",
      body: "Explain either how you'll limit the snag or why the net upside still beats doing nothing.",
      examples: [
        {
          label: "Mitigate",
          text: '"...so I\'ve booked a backup room on Tuesday."',
        },
        {
          label: "Outweigh",
          text: '"...though it saves two hours of rework every week."',
        },
      ],
    },
    {
      step: "4",
      title: "Check what else they spot",
      body: "Hand the room a calm opening to raise any other concern.",
    },
    {
      step: "5",
      title: "Follow through on the fix",
      body: "If you said you'd cover the catch, do it and mention it afterwards, so the next pitch is believed more easily.",
      examples: [
        {
          label: "Follow-up",
          text: '"Quick update, the backup room is booked, so Tuesday is sorted."',
        },
      ],
    },
  ],
  liveThreadClues: [
    "You are about to pitch an idea with an obvious snag.",
    "People look sceptical before you finish.",
    "You catch yourself polishing over a real cost.",
    "Someone is leaning back waiting to poke a hole.",
    "You're asking a favour you know is slightly inconvenient.",
    "You can already picture the question they're about to ask.",
  ],
  depthDial: [
    {
      depth: "Light",
      useWhen: "small everyday inconvenience",
      phrase: "Only catch is the parking's tight.",
    },
    {
      depth: "Balanced",
      useWhen: "trade-off with a clear payback",
      phrase:
        "The downside is the upfront hour, though it saves us chasing it all month.",
    },
    {
      depth: "High-stakes",
      useWhen: "past history or scepticism in the room",
      phrase:
        "The elephant in the room is last quarter's delay, so here's what we changed so it doesn't repeat.",
    },
    {
      depth: "Invitation",
      useWhen: "inviting their reaction after naming the snag",
      phrase: "That's the main catch I can see. What else worries you?",
    },
  ],
  commonMistakes: [
    {
      mistake: "Listing flaws without mitigation",
      soundsLike: '"It\'s late, messy and expensive." (and stops there)',
      better:
        "Always pair the catch with how you handle it or why the upside still wins.",
    },
    {
      mistake: "Fake humblebrag",
      soundsLike: '"The only problem is I care too much about quality."',
      better: "Name an actual cost, delay or limitation.",
    },
    {
      mistake: "Over-apologising",
      soundsLike: "Three minutes of saying sorry before showing a good idea.",
      better: "One crisp sentence, then move straight to substance.",
    },
    {
      mistake: "Confessing a tiny flaw to hide a huge one",
      soundsLike: "Flagging a typo while hiding that the budget doubled.",
      better: "Put the real material snag on the table.",
    },
    {
      mistake: "Using it when a real apology is owed",
      soundsLike: "Calling your own broken promise 'just a little catch'.",
      better: "If you let someone down, own it plainly with TC101.",
    },
    {
      mistake: "Naming the flaw after they've found it",
      soundsLike: '"Oh, yes, that\'s true, I should have mentioned that."',
      better:
        "Raise it first, in your own words, so it reads as honesty and not as being caught out.",
    },
    {
      mistake: "Hiding the fix",
      soundsLike: "\"There's a catch, but I'll leave it with you.\"",
      better:
        "Pair every catch with what you will do about it or why it is worth it.",
    },
  ],
  recoveryPhrases: [
    "I probably talked down my own point there. The catch is real, though here's why I still think it's worth doing.",
    "Sorry, I listed the downsides and skipped the payoff.",
    "Let me put that fairly. There's one snag, and here's how we keep it small.",
    "That sounded more doubtful than I actually am. Here's why it still holds.",
    "I glossed over the tricky part earlier, let's look at it squarely.",
    "I should have raised that earlier, here's what I'd do about it.",
    "That sounded like I was backing out, I'm still keen, the catch is just a small one.",
  ],
  bestRecoveryLine:
    "I probably talked down my own point there. The catch is real, though here's why I still think it's worth doing.",
  chains: [
    {
      label: "Criteria, self-critique, autonomy",
      sequence:
        "TC134 Discover their criteria first, TC125 Pre-emptive self-critique, then TC021 Autonomy release",
      example: [
        '"What matters most for Friday\'s setup?"',
        '"This option covers speed, and the only catch is less polish on the notes."',
        '"Still feels worth it to me, though your call."',
      ],
    },
    {
      label: "Self-critique then balanced stakes",
      sequence:
        "TC125 Pre-emptive self-critique, then TC135 Balanced stakes framing",
      example: [
        '"Week one will feel busy with the switch."',
        '"Compare that one busy week against losing two hours every Friday as things stand."',
      ],
    },
    {
      label: "Self-critique then permission",
      sequence:
        "TC125 Pre-emptive self-critique, then TC079 Permission to disagree",
      example: [
        '"I\'m biased because I built it, and the timing is tight."',
        '"Tell me honestly where you think it breaks down."',
      ],
    },
    {
      label: "Self-critique then a clean ask",
      sequence: "Pre-emptive self-critique, then clean request",
      example: [
        "\"It's a short-notice ask, and I know that's a hassle.\"",
        '"Could you cover the Thursday opening, just this once?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC106",
      reason:
        "Contrasting clears up misread personal intent between people; TC125 candidly flags the real trade-off in your own idea.",
    },
    {
      id: "TC135",
      reason:
        "Balanced stakes framing compares acting now vs staying put; TC125 focuses on the honest flaw in the option you're proposing.",
    },
    {
      id: "TC021",
      reason:
        "Autonomy release pairs naturally after flagging a downside so the listener feels zero pressure.",
    },
    {
      id: "TC079",
      reason:
        "Permission to disagree invites pushback directly after you've put the obvious objection on the table.",
    },
    {
      id: "TC077",
      reason:
        "Agreement before disagreement aligns with their point first; TC125 puts your own idea's weak spot out before they have to.",
    },
    {
      id: "TC019",
      reason:
        "TC019 Small ask works alongside TC125 when the honest catch is that you are asking for something that takes their time.",
    },
  ],
};
