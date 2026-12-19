import type { CardData } from "../card-types";

export const TC153: CardData = {
  id: "TC153",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC153/TC153_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC153/TC153_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC153/TC153_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC153/TC153_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC153/TC153_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Burgoon & Le Poire (1993), Communication expectancies and expectancy disconfirmation (Hum Commun Res)",
      url: "https://doi.org/10.1111/j.1468-2958.1993.tb00316.x",
    },
    {
      label:
        "Burgoon (2015), Expectancy Violations Theory (Wiley Int Encycl Interpers Commun)",
      url: "https://doi.org/10.1002/9781118540190.wbeic102",
    },
  ],
  whyItWorks:
    "When plans slip, people often stay quiet hoping they'll magically catch up by the deadline, then turn up late or empty-handed at the last minute. Expectancy Violations Theory (Burgoon & Le Poire 1993; Burgoon 2015) shows that unexpected negative surprises break trust and feel much worse than an upfront adjustment. Flagging a shift the moment you spot it gives the other person back control of their own calendar, proves you respect their time, and stops small delays from turning into broken promises.",
  whatItIsNot: [
    "Not an apology after you've already missed the deadline (that's TC101 Effective apology).",
    "Not using 'just flagging early' as a habit for chronically over-promising and cancelling.",
    "Not giving a five-minute dramatic excuse before stating the new time.",
    "Not dumping the problem on them without a concrete new time or genuine exit.",
    "Not quietly cancelling by moving a plan back again and again until they give up.",
  ],
  overview: {
    coreFormula: [
      "Message or speak up the moment you see the plan slipping, not an hour before.",
      "State the shift plainly with one brief, real reason and no excuse spiral.",
      "Give the new realistic timing (or what you can still hit) plus a genuine way out.",
    ],
    minimumViableMove:
      "Flag a shifting plan early with the new realistic timing and a genuine way out.",
    impact: "High",
    difficulty: "Easy-Medium",
    misuse:
      "Moving the goalposts repeatedly in small slices ('just another hour' four times in a row) instead of naming one honest realistic time, or offering a fake opt-out when they're stuck.",
    bestFor: [
      "Running twenty minutes behind for coffee, dinner, or school pickup",
      "Realising mid-week that a Friday draft or quote won't make it",
      "Setting an upfront time cap before a long meeting or catch-up starts",
      "Warning a friend before they leave home if a part, booking, or host isn't ready",
      "Telling someone early when you can't reply properly tonight",
    ],
  },
  notFor: [
    "The deadline has already passed and real harm occurred: own it and repair cleanly (TC101).",
    "You haven't checked what time is actually realistic yet (don't guess twice).",
    "A safety emergency where immediate help or cancellation is needed right now.",
    "A plan that hasn't changed. Don't send a heads-up just to look organised.",
    "A message that would be better off as a phone call because the change is big for them.",
    "Moments when you don't yet know the new time. Say when you'll know instead of guessing.",
  ],
  phraseBank: [
    {
      id: "running-behind",
      label: "Running late or plans shifting",
      tag: "Coffee, pickups, visits",
      tone: "Quick",
      phrases: [
        "Quick heads-up, I'm running 20 minutes behind. Still keen if that works, or happy to reschedule.",
        "Before you make the trip over, the part hasn't arrived yet. Want to hold off until Thursday?",
        "Heads-up, I probably won't have an answer tonight, though I'll text you first thing tomorrow.",
        "Traffic's backed up on the freeway, looks like 10:20 instead of 10. Grab a coffee on me if you're already there!",
        "Quick note before you leave: dinner's going to be closer to 7:30 than 7.",
        "Just letting you know the bus is late, so I'll be about fifteen minutes behind you.",
        "Slight change, I'm still at the shops. Do you want to start without me, or wait?",
      ],
    },
    {
      id: "warm-care",
      label: "Warm & considerate resets",
      tag: "Protecting their time and plans",
      tone: "Warm",
      phrases: [
        "Didn't want you waiting around wondering, so flagging early that I'll be half an hour later.",
        "Just setting expectations before we start: I can only stay till 3 pm today.",
        "I'd rather tell you now than rush a half-baked job. Could we push to Monday morning?",
        "Totally understand if the new time throws out your afternoon. Happy to move it to next week.",
        "Thanks for being flexible. I'll send an update by four either way so you're not guessing.",
        "I know you've set aside the arvo for this, so I wanted you to hear it from me early.",
        "Better you hear it now than at the door. We'll be closer to half past six.",
      ],
    },
    {
      id: "work-deadlines",
      label: "Work timelines & quotes",
      tag: "Resetting deadlines cleanly",
      tone: "Professional",
      phrases: [
        "Flagging early: this week's blown up, so I won't have the draft until Monday morning. Does that still work?",
        "I can still get you the budget summary by Friday, though the full notes won't land till Tuesday. Does that split work?",
        "Just an early heads-up that the supplier pushed delivery to Wednesday. Should we hold Friday's install?",
        "To keep things realistic, Friday's looking tight. Monday at ten is solid, or I can pass this to Pat today.",
        "Putting a realistic cap on this: I have twenty minutes before my next call, so let's hit the big decision first.",
        "Quick flag on the report: I'm waiting on two numbers, so Thursday midday is more realistic than Wednesday.",
        "I'm happy to send what I've got today and the rest on Monday. Which would you prefer?",
      ],
    },
    {
      id: "direct-realistic",
      label: "Direct time caps & boundaries",
      tag: "Clear upfront limits",
      tone: "Direct",
      phrases: [
        "I have to duck out sharp at four today for school pickup.",
        "I won't get to this before Thursday, just so you're not waiting on me tomorrow.",
        "I can bring the first half tonight, or the whole thing by Friday noon. Which helps more?",
        "I'm going to be offline all Saturday morning, so ping me tonight if anything's urgent.",
        "I can do the first hour, but I'll have to head off after that.",
        "I won't be able to reply properly until the weekend, so here's a quick answer for now.",
      ],
    },
    {
      id: "repair-already-late",
      label: "When you flagged later than you should have",
      tag: "Owning a late heads-up without excuses",
      tone: "Repair",
      phrases: [
        "I should have told you earlier today, and that's on me. Realistically it'll be tomorrow at ten.",
        "Sorry for the late notice on this. If today doesn't suit now, I completely understand.",
        "I hoped I'd catch up and cut it too fine. Here's the honest new time: Thursday at three.",
        "No more guesswork from me: Monday noon is the real date, and I'll ping you Friday either way.",
        "I should have let you know before lunch. The new time is Friday at nine, and I'll hold to it.",
        "That's on me for not saying sooner. If you've already made plans around it, tell me and I'll fix it.",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes expectation resets",
      tag: "Protecting trust when big plans shift",
      tone: "High-stakes",
      phrases: [
        "I want to be upfront before you lock in flights: our dates might slip by two days.",
        "Flagging this as soon as we saw it: the permit won't clear by Friday, so we're looking at next Wednesday.",
        "If Monday morning breaks your timeline, let me know straight away and we'll look at a refund or backup.",
        "Here's what's still locked in, what's moved, and the exact time I'll confirm tomorrow.",
        "I'd rather tell you now than let you rely on a date I can't promise, so let's look at what we can still do.",
        "The date has moved, and I know that affects you. Here's the new one, and I'll confirm it again on Monday.",
      ],
    },
    {
      id: "home-family",
      label: "Home, family & neighbours",
      tag: "Plans that touch other people's day",
      tone: "Warm",
      phrases: [
        "Heads-up, the tradie can only come after lunch now, so could you be home from one?",
        "Dinner's going to be a bit later tonight, so grab a snack if you're hungry.",
        "Just so you know, the party's starting at three instead of two. I'll text the others now.",
        "Mum, I'm going to be an hour later than I said. Don't hold dinner for me.",
        "Quick one for the street, the working bee has moved to the following Saturday because of the forecast.",
      ],
    },
  ],
  decisionTree: [
    {
      condition:
        "You realise a plan or deadline is going to slip by more than 10 minutes",
      action: "Flag it immediately with a realistic new time and an out.",
      phrase:
        "Quick heads-up, I'm running 20 minutes behind. Still keen if that works, or happy to reschedule.",
    },
    {
      condition: "You can deliver half on time, or the full thing later",
      action: "Offer the honest split so they can choose what matters most.",
      phrase:
        "I can bring the first half tonight, or the whole thing by Friday noon. Which helps more?",
    },
    {
      condition: "You have a hard stop before a meeting or dinner begins",
      action:
        "Name the exit time in the first minute, not while grabbing your coat.",
      phrase:
        "Just setting expectations before we start: I can only stay till 3 pm today.",
    },
    {
      condition: "The deadline already passed without warning",
      action:
        "Own the late notice plainly first (TC101), then give one solid new time.",
      phrase:
        "I should have told you earlier today, and that's on me. Realistically it'll be tomorrow at ten.",
    },
    {
      condition:
        "Other people have to rearrange their day around your new time",
      action:
        "Tell them as early as you can and say what you'll confirm and when.",
      phrase:
        "Heads-up, the tradie can only come after lunch now, so could you be home from one?",
    },
    {
      condition: "You can hit part of the deadline but not all of it",
      action: "Offer to send what you have now and the rest later.",
      phrase:
        "I'm happy to send what I've got today and the rest on Monday. Which would you prefer?",
    },
  ],
  ladder: [
    {
      weak: "(Says nothing until 5:05 pm when the Friday 5 pm draft was due, then disappears until Monday.)",
      better:
        '"Sorry, super busy week, I\'ll try to get the draft to you early next week."',
      best: "\"Flagging early on Wednesday: this week's blown up, so I won't have the draft until Monday at ten. Does that still work, or do you need the rough outline Friday?\"",
    },
    {
      weak: "(Texts at 10:05 am for a 10 am coffee: 'Just leaving now!')",
      better: '"Running a bit late, see you soon!"',
      best: "\"Quick heads-up at 9:30: traffic's backed up so I'll be there around 10:20. Still good, or happy to move to tomorrow?\"",
    },
    {
      weak: "(Starts a one-hour catch-up, then abruptly says at minute 25: 'Gotta go, bye!')",
      better: '"I might need to head off a bit early today."',
      best: '"Just setting expectations before we start: I have to duck out sharp at four for pickup, so let\'s cover the trip dates first."',
    },
    {
      weak: "(Arrives forty minutes late to a lunch and says nothing about it.)",
      better: '"Sorry I\'m late, I got held up."',
      best: "\"Quick heads-up, I'm stuck at work, so I'll be there around 12:40. Order without me, or we can do tomorrow.\"",
    },
  ],
  scenarios: [
    {
      situation: "Running late for coffee or dinner",
      move: "Text as soon as you see the delay with an accurate ETA and an easy reschedule.",
      phrase:
        "Quick heads-up, I'm running 20 minutes behind. Still keen if that works, or happy to reschedule.",
    },
    {
      situation: "Work or volunteer deadline slipping",
      move: "Flag it days ahead, name one solid new time, and offer a partial fallback.",
      phrase:
        "Flagging early: this week's blown up, so I won't have the draft until Monday morning. Does that still work?",
    },
    {
      situation: "Before someone drives over for a pickup or job",
      move: "Catch them before they leave the driveway.",
      phrase:
        "Before you make the trip over, the part hasn't arrived yet. Want to hold off until Thursday?",
    },
    {
      situation: "Hard finish time on a call or visit",
      move: "Name the finish time right at the start so leaving feels planned, not abrupt.",
      phrase:
        "Just setting expectations before we start: I can only stay till 3 pm today.",
    },
    {
      situation: "Can't answer properly tonight",
      move: "Reset the reply clock before they spend the night checking their phone.",
      phrase:
        "Heads-up, I probably won't have an answer tonight, though I'll text you first thing tomorrow.",
    },
    {
      situation:
        "A tradie or delivery time moves and someone else needs to be home",
      move: "Tell them straight away and say what you'll confirm and when.",
      phrase:
        "Heads-up, the tradie can only come after lunch now, so could you be home from one?",
    },
  ],
  calibration: {
    working: [
      "They reply 'Thanks so much for the heads-up!' instead of stewing.",
      "You only have to reset once because your new time was genuinely realistic.",
      "People adjust smoothly or take your partial option with zero drama.",
      "Trust actually goes up because people know you don't leave them hanging.",
      "They answer with a new plan instead of a complaint, because you gave them time to adapt.",
      'You notice you\'re getting fewer "where are you?" messages because people already know.',
    ],
    adjust: [
      "You find yourself resetting a second time: you gave an optimistic guess instead of a real buffer. Pad your next estimate properly.",
      "They sound stressed by the shift: acknowledge the hassle directly and ask what helps most right now.",
      "You're resetting every single week with the same person: stop over-committing upfront (use TC102 or TC094).",
      "The shift already hurt their plans: skip 'just flagging' and lead with a real apology (TC101).",
      "They sound annoyed but go along with it: ask what would make the new plan easier (TC013).",
      "You've flagged four times this month: build a bigger buffer when you first say yes (TC102).",
      "Your reason keeps growing: cut it back to one clause and give the new time first.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Audit silent slips",
      task: "Notice one small commitment this week where you hoped you'd magically catch up instead of texting early.",
    },
    {
      day: "Day 2",
      title: "Add a real buffer",
      task: "When a plan shifts today, estimate the new time, then add 25% buffer so you never have to move it twice.",
    },
    {
      day: "Day 3",
      title: "Before they leave",
      task: "Practise sending an early check message ('Before you head out...') whenever traffic, weather, or a delivery looks shaky.",
    },
    {
      day: "Day 4",
      title: "Start with your exit time",
      task: "In one call or visit today, name your finish time in the first two minutes ('I can stay till 3:30').",
    },
    {
      day: "Day 5",
      title: "Offer the partial split",
      task: "Rewrite one slipping task as 'half on time, or whole thing Monday, which helps more?'",
    },
    {
      day: "Day 6",
      title: "Flag one real slip early",
      task: "The moment you spot a small delay today, send a two-line reset straight away instead of waiting.",
    },
    {
      day: "Day 7",
      title: "Review the reaction",
      task: "Notice how people responded to the early heads-up compared with late apologies.",
    },
  ],
  checklist: [
    "Did I flag the change the moment I spotted it, before they left or waited?",
    "Is my new time genuinely realistic with buffer, not wishful thinking?",
    "Did I skip the long excuse and keep the reason to one brief phrase?",
    "Did I offer a genuine way out, partial option, or reschedule?",
    "If I actually flagged too late, did I own that plainly?",
    "Did I say what I will confirm, and by when, so they aren't left guessing?",
  ],
  example: {
    without: [
      "(Tuesday 4:50 pm, ten minutes before a 5 pm deadline)",
      "A: Hey, sorry, crazy day, won't have the quote ready till maybe tomorrow afternoon?",
      "B: I've already got the client on the phone waiting for it.",
    ],
    with: [
      "(Monday 11 am, a day and a half ahead)",
      "A: Flagging early: the tiler hasn't sent his numbers yet, so I probably won't have the full quote until Wednesday noon. Happy to send the rough range today if you need something for the client call, or hold till Wednesday?",
      "B: Rough range today is heaps of help. Thanks for telling me early!",
    ],
    note: "A 30-hour heads-up turns a client disaster into a five-second adjustment.",
  },
  influencePayoff: {
    feeling:
      '"They respect my time enough to tell me early instead of letting me find out the hard way."',
    principle:
      "Unexpected negative surprises violate expectations and damage trust far more than an early, honest adjustment that leaves the other person room to plan.",
    gains: [
      "Stronger reliability reputation even when things run late",
      "Way less guilt and panic from silently falling behind",
      "Other people keep control of their calendar and choices",
      "Fewer angry surprises and rushed last-minute fixes",
    ],
    whyMostFail: [
      "They stay quiet hoping for a miracle until five minutes before the deadline.",
      "They give another unrealistic time ('just ten more mins') and break it twice.",
      "They write a three-paragraph excuse instead of the new time and options.",
      "They forget to offer a clean reschedule or partial alternative.",
    ],
  },
  fieldTip: {
    headline: "Tell them before they leave the driveway.",
    body: "Nobody remembers a small delay you flagged early; everyone remembers sitting in a cafe for twenty minutes wondering where you are. Send the reset the second you spot the snag, pad the new time so it holds, and give them an easy out.",
    example:
      '"Quick heads-up, I\'m running 20 minutes behind. Still keen if that works, or happy to reschedule."',
    dont: '"Running a tiny bit behind, be there in 5!" (when you haven\'t left home yet)',
    do: '"Before you make the trip over, the part hasn\'t arrived yet. Want to hold off until Thursday?"',
  },
  method: [
    {
      step: "1",
      title: "Catch the 'I'll magically catch up' urge",
      body: "The moment you notice a timing or plan wobble, resist hiding it until the last minute.",
    },
    {
      step: "2",
      title: "Pick one honest time with buffer",
      body: "Don't promise ten minutes when it's twenty-five. Give a time you will actually hit.",
    },
    {
      step: "3",
      title: "Lead with the change, one brief reason, and the out",
      body: "State what moved, the new time, and an option to split or reschedule.",
      examples: [
        {
          label: "Clean reset",
          text: "\"Heads-up, I probably won't have an answer tonight, though I'll text you first thing tomorrow.\"",
        },
      ],
    },
    {
      step: "4",
      title: "Keep your new promise",
      body: "Follow through at the exact time you named so your early heads-up builds rock-solid trust.",
    },
    {
      step: "5",
      title: "Close the loop",
      body: "When the new time arrives, send a short message to confirm it happened or is on track. That's what makes your next heads-up believable.",
    },
  ],
  liveThreadClues: [
    "You're telling yourself 'If everything goes right, I'll still just make it'",
    "Traffic, a supplier, or a kid delay means you'll be more than ten minutes late",
    "You have a hard stop at 3 pm that the other person doesn't know about yet",
    "Someone is about to drive over for something that isn't ready",
    "You're tempted to mute your phone for an hour rather than send a tough update",
    "Someone has told you they've cleared their afternoon for you",
  ],
  depthDial: [
    {
      depth: "Quick text",
      useWhen: "running late for coffee or a pickup",
      phrase:
        "Quick heads-up, I'm running 20 minutes behind. Still keen if that works, or happy to reschedule.",
    },
    {
      depth: "Upfront time cap",
      useWhen: "starting a meeting or visit with a hard exit",
      phrase:
        "Just setting expectations before we start: I can only stay till 3 pm today.",
    },
    {
      depth: "Deadline + fallback",
      useWhen: "a project or quote slips mid-week",
      phrase:
        "Flagging early: this week's blown up, so I won't have the draft until Monday morning. Happy to send rough notes Friday if that helps, or hold till Monday?",
    },
    {
      depth: "Household heads-up",
      useWhen: "a change affects people at home or on your street",
      phrase:
        "Dinner's going to be a bit later tonight, so grab a snack if you're hungry.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Optimistic trickle-delays",
      soundsLike: '"Be there in 5!" followed by another "5 more mins!"',
      better: "\"Traffic's heavy, realistically I'll be there at 10:25.\"",
    },
    {
      mistake: "Flagging five minutes before",
      soundsLike: '"Hey, so about that thing due at 5..." (sent at 4:55)',
      better: "Send it the previous day as soon as the snag shows up.",
    },
    {
      mistake: "Excuse essay",
      soundsLike: "Four paragraphs blaming traffic, sleep, and inbox chaos.",
      better: "One short reason plus the new time and a way out.",
    },
    {
      mistake: "No exit offered",
      soundsLike: '"Moved our catch-up to 4 pm." (assuming they\'re free)',
      better:
        '"Moved to 4 pm if that still works, or happy to pick another day."',
    },
    {
      mistake: "Telling only one person in a group",
      soundsLike:
        "Letting one friend know, then assuming the others will find out.",
      better:
        '"Posting in the group so everyone\'s got the new time: half past six."',
    },
    {
      mistake: "Skipping the new time",
      soundsLike: '"Plans have changed, I\'ll let you know."',
      better:
        '"Plans have changed. I\'ll confirm the new time by Thursday midday."',
    },
    {
      mistake: "Over-explaining the delay",
      soundsLike:
        "A long story about the car, the parking and the person at the counter.",
      better:
        '"Running late. I\'ll be there at quarter past, and happy to reschedule."',
    },
  ],
  recoveryPhrases: [
    "I should have told you earlier today, and that's on me. Realistically it'll be tomorrow at ten.",
    "Sorry for the late notice on this. If today doesn't suit now, I completely understand.",
    "I hoped I'd catch up and cut it too fine. Here's the honest new time: Thursday at three.",
    "No more guesswork from me: Monday noon is the real date, and I'll ping you Friday either way.",
    "If the new time throws out your week, sing out and we'll find another way.",
    "I should have let you know before lunch. The new time is Friday at nine, and I'll hold to it.",
    "That's on me for not saying sooner. If you've already made plans around it, tell me and I'll fix it.",
  ],
  bestRecoveryLine:
    "I should have told you earlier today, and that's on me. Realistically it'll be tomorrow at ten.",
  chains: [
    {
      label: "Early reset + warm digital tone",
      sequence: "TC153 Early expectation reset, then TC152 Warm digital tone",
      example: [
        '"Quick heads-up, I\'m running 20 minutes behind. Still keen if that works, or happy to reschedule."',
        "\"First coffee's on me if you're already there!\"",
      ],
    },
    {
      label: "Early reset + bounded request",
      sequence: "TC153 Early expectation reset, then TC094 Bounded request",
      example: [
        '"Flagging early: I won\'t have the full notes till Monday morning."',
        '"Could you let me know by three if rough bullet points on Friday would cover what you need?"',
      ],
    },
    {
      label: "Late reset -> effective apology",
      sequence: "TC153 Early expectation reset, then TC101 Effective apology",
      example: [
        '"I should have told you earlier today, and that\'s on me."',
        "\"Realistically it'll be tomorrow at ten, and I'll call straight after.\"",
      ],
    },
    {
      label: "Reset, then land the new plan",
      sequence: "TC153 Early expectation reset, then TC151 Landing the plane",
      example: [
        '"Heads-up, the tradie can only come after lunch now."',
        "\"So you'll be home from one, and I'll text you when he's on his way?\"",
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC101",
      reason:
        "Effective apology repairs trust after a mistake has already landed. Early expectation reset flags a wobble ahead of time so trust doesn't break.",
    },
    {
      id: "TC094",
      reason:
        "Bounded request scopes what you ask of others. Early expectation reset keeps promises you made to them realistic.",
    },
    {
      id: "TC152",
      reason:
        "Warm digital tone keeps short delay texts friendly and reassuring instead of abrupt.",
    },
    {
      id: "TC102",
      reason:
        "Positive no declines extra commitments upfront so you don't end up resetting three promises later.",
    },
    {
      id: "TC125",
      reason:
        "Pre-emptive self-critique names a flaw in an idea upfront; TC153 names a shifting timeline upfront.",
    },
    {
      id: "TC151",
      reason:
        "Landing the plane pins down the new time and who does what once the reset has been accepted.",
    },
  ],
};
