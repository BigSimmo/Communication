import type { CardData } from "../card-types";

export const TC151: CardData = {
  id: "TC151",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC151/TC151_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC151/TC151_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC151/TC151_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC151/TC151_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC151/TC151_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Gollwitzer (1999), Implementation intentions: Strong effects of simple plans (Am Psychol)",
      url: "https://doi.org/10.1037/0003-066X.54.7.493",
    },
    {
      label:
        "Lehmann-Willenbrock, Allen & Kauffeld (2013), Sequential analysis of procedural meeting communication (J Appl Commun Res)",
      url: "https://doi.org/10.1080/00909882.2013.844847",
    },
    {
      label:
        "Allen, Lehmann-Willenbrock & Landowski (2014), Linking pre-meeting communication to meeting effectiveness (J Manag Psychol)",
      url: "https://doi.org/10.1108/JMP-09-2012-0265",
    },
  ],
  whyItWorks:
    "Great conversations often evaporate five minutes after everyone says 'Sounds good, let's do something!' because nobody named the decision or the first real step. Gollwitzer (1999) showed that implementation intentions (naming exactly what, when, and where) sharply increase follow-through compared with vague goodwill. In group settings, Lehmann-Willenbrock, Allen and Kauffeld (2013) found that procedural closing statements that pin down who does what next turn circular talk into completed action. One warm 10-second landing prevents weeks of 'I thought you were booking that.'",
  whatItIsNot: [
    "Not bossing people around or unilaterally assigning chores they didn't agree to.",
    "Not rushing past a real objection or unresolved disagreement just to end on time.",
    "Not writing a long formal minutes document after a casual coffee.",
    "Not checking basic comprehension mid-story (that's TC011 Summary check).",
  ],
  overview: {
    coreFormula: [
      "Wait for the natural wind-down or a clear pause.",
      "Name what was decided in one plain line.",
      "Confirm who is doing the next small step and when you check back.",
    ],
    minimumViableMove:
      "Close a chat cleanly by naming the call, who is doing what, and when you check back.",
    impact: "High",
    difficulty: "Easy-Medium",
    misuse:
      "Using a tidy wrap-up to force through a decision the group hasn't actually agreed to, or piling tasks onto whoever happens to be polite instead of asking fairly.",
    bestFor: [
      "Ending a work or club meeting before everyone rushes off to the next thing",
      "Locking in dinner, trip, or weekend plans with friends",
      "Closing a family talk about chores, bills, or repairs without loose ends",
      "Stopping a good phone call from ending in 'Yeah, we should catch up sometime'",
      "Converting a warm brainstorm into one concrete first step",
    ],
  },
  notFor: [
    "Pure venting or emotional support where no action is wanted yet.",
    "A decision that hasn't actually been reached (don't fake consensus).",
    "Someone who still needs space to push back or think overnight.",
  ],
  phraseBank: [
    {
      id: "everyday-plans",
      label: "Everyday plans & home",
      tag: "Locking in trips, dinners, and chores",
      tone: "Quick",
      phrases: [
        "Good chat, let's lock in the next step before we move on.",
        "So we're going with Saturday morning. I'll book the table tonight and text you the address.",
        "Sounds like we're agreed on the cheaper flights. Want me to grab them after dinner?",
        "To wrap this up: I'll call the plumber tomorrow morning, and you're okay to meet him at ten?",
        "Awesome, so I'll grab drinks, you're on salads, and we meet at five?",
      ],
    },
    {
      id: "warm-social",
      label: "Warm & unhurried closes",
      tag: "Keeping goodwill while pinning down next steps",
      tone: "Warm",
      phrases: [
        "I loved catching up. Let's put Thursday coffee in the calendar now before we both forget.",
        "Good chat. Let's leave it there for today and check back in next Tuesday.",
        "Glad we talked that through. So we're parking the fence till spring, and I'll check the gate latch this weekend.",
        "That felt really clear. I'll message you Thursday night to confirm the lift.",
        "No rush on the rest. Let's just start with Saturday's walk and see how it feels.",
      ],
    },
    {
      id: "meetings-groups",
      label: "Meetings & group chats",
      tag: "Turning talk into clean follow-through",
      tone: "Professional",
      phrases: [
        "Before we lose the thread, what's the one thing each of us is doing before Friday?",
        "Just to land the plane: we're holding the Thursday date, Sam's sending the invite, and we'll review numbers Monday.",
        "Two minutes left, so let's lock in who's doing what before we jump off.",
        "Looks like we've landed on option B. I'll update the sheet tonight and flick it through.",
        "If nothing changes by Wednesday noon, I'll take that as green light to book.",
      ],
    },
    {
      id: "direct-check",
      label: "Direct confirmation",
      tag: "Short checks that expose loose ends",
      tone: "Direct",
      phrases: [
        "So just to be sure: I'm sending the quote, and you're checking with Pat by four?",
        "Who's taking the first step on this one, you or me?",
        "When should we check back on this so it doesn't drift?",
        "Are we actually locked on Tuesday, or still weighing Wednesday?",
        "I'll take the booking. Anything you want from me before then?",
      ],
    },
    {
      id: "repair-unagreed",
      label: "If you closed too fast",
      tag: "Re-opening when someone hesitates",
      tone: "Repair",
      phrases: [
        "Hang on, you looked unsure there. Are we actually agreed, or do we need five more minutes?",
        "Sorry, I jumped to wrapping up before you signed off on that part.",
        "Sounds like we haven't quite settled who's doing Tuesday yet. Should we split it?",
        "Let's not lock a date if Thursday's still tight. Want to sleep on it and text tomorrow?",
      ],
    },
    {
      id: "high-stakes",
      label: "High-stakes or sensitive closes",
      tag: "Leaving zero ambiguity on important calls",
      tone: "High-stakes",
      phrases: [
        "Before we finish, let me read back the three things we agreed so neither of us misremembers.",
        "To be completely clear on the handoff: I'm calling the insurer by three, and I'll text you straight after.",
        "Let's confirm in writing this arvo so nobody has to guess next week.",
        "If anything shifts before Friday morning, let's ping each other straight away.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "Everyone is nodding and starting to pack up or wrap the call",
      action: "Take ten seconds to state the call, who does what, and when.",
      phrase: "Good chat, let's lock in the next step before we move on.",
    },
    {
      condition:
        "Everyone agrees in spirit, though nobody volunteered for step one",
      action: "Ask plainly who takes the first small step.",
      phrase: "Who's taking the first step on this one, you or me?",
    },
    {
      condition: "Someone pauses or looks hesitant as you summarise",
      action: "Stop closing immediately and check the snag.",
      phrase:
        "Hang on, you looked unsure there. Are we actually agreed, or do we need five more minutes?",
    },
    {
      condition: "People need overnight to decide",
      action: "Lock in the exact check-back time instead of 'let's see.'",
      phrase:
        "Let's sleep on it, and I'll text you at ten tomorrow to lock it in.",
    },
  ],
  ladder: [
    {
      weak: '"Yeah, totally, we should definitely sort that out sometime soon! Anyway, see ya!"',
      better: '"Great, so I\'ll look into the plumber and let you know."',
      best: "\"To wrap this up: I'll call the plumber tomorrow morning, and you're okay to meet him at ten? I'll text you once he confirms.\"",
    },
    {
      weak: '"Cool, well thanks everyone, great chat!" (meeting ends with four people assuming someone else is sending the email)',
      better: '"Thanks everyone, let\'s make sure someone sends the invite."',
      best: "\"Two minutes left, so let's lock in who's doing what: I'll draft the invite tonight, Jess checks the dates tomorrow, and we review replies Thursday.\"",
    },
    {
      weak: '"We\'ll just play the weekend trip by ear."',
      better: '"Let\'s decide on the weekend trip before Friday."',
      best: "\"Sounds like we're leaning toward the coast cabin. I'll check prices tonight and drop them in the chat by eight so we can lock it in tomorrow.\"",
    },
  ],
  scenarios: [
    {
      situation: "Organising a tradesperson or home repair",
      move: "Split the two steps clearly and confirm the check-back.",
      phrase:
        "To wrap this up: I'll call the plumber tomorrow morning, and you're okay to meet him at ten?",
    },
    {
      situation: "Closing a team or club meeting",
      move: "Catch people two minutes before the hour with one crisp roll-call.",
      phrase:
        "Before we lose the thread, what's the one thing each of us is doing before Friday?",
    },
    {
      situation: "Booking a trip or dinner with friends",
      move: "Offer to take the booking step with a clear cutoff.",
      phrase:
        "Sounds like we're agreed on the cheaper flights. Want me to grab them after dinner?",
    },
    {
      situation: "After someone reclaims the floor or resolves a clash",
      move: "Pivot warmly into one concrete step before moving on.",
      phrase: "Good chat, let's lock in the next step before we move on.",
    },
    {
      situation: "Ending a coffee catch-up without vague drift",
      move: "Put the next coffee in the diary before standing up.",
      phrase:
        "I loved catching up. Let's put Thursday coffee in the calendar now before we both forget.",
    },
  ],
  calibration: {
    working: [
      "Both people nod and confirm their own piece without hesitation.",
      "Nobody has to send a 'wait, what did we decide?' text an hour later.",
      "The tone stays warm and collaborative, never bossy.",
      "Things actually happen on the day you named.",
    ],
    adjust: [
      "Someone says 'yeah, sure' flatly with zero eye contact: check whether they actually have time or secretly disagree.",
      "You're doing all the volunteering yourself: pause and ask what works from their side.",
      "It turns into another ten-minute debate: you closed too early; park the unagreed bit cleanly.",
      "Too many steps got listed: trim back to just the very next action.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot evaporated plans",
      task: "List three recent chats or meetings that ended with 'Sounds good!' and nothing happened afterwards. Note what was missing: the call, who, or when.",
    },
    {
      day: "Day 2",
      title: "Add the when",
      task: "Take three vague plans ('I'll send it soon', 'Let's catch up') and give each a concrete time and trigger.",
    },
    {
      day: "Day 3",
      title: "Ask, don't dump",
      task: "Practise phrasing step assignments as warm checks ('Are you okay to meet him at ten?' or 'Who wants to grab drinks?').",
    },
    {
      day: "Day 4",
      title: "Two-minute rule",
      task: "In any meeting or call today, leave the final two minutes strictly for landing the plane instead of cramming in new topics.",
    },
    {
      day: "Day 5",
      title: "Check-back line",
      task: "When nobody can decide yet, practise locking in the exact check-back moment ('I'll text at ten tomorrow') instead of leaving it open.",
    },
    {
      day: "Day 6",
      title: "Use it socially",
      task: "Lock in one real social plan (coffee, dinner, or lift) before you say goodbye today.",
    },
    {
      day: "Day 7",
      title: "Follow-through audit",
      task: "Check whether the actions you landed this week actually happened, and note which phrase felt most natural.",
    },
  ],
  checklist: [
    "Did we actually agree on the decision before I summarised it?",
    "Is it crystal clear who is doing the next step?",
    "Is there a concrete day or time attached, not 'soon'?",
    "Did the other person freely agree to their piece?",
    "Do we know when we're checking back if things depend on an outside reply?",
  ],
  example: {
    without: [
      "A: That was a really good brainstorm on the street party.",
      "B: Yeah, totally. Someone should check with the council and sort out the BBQ.",
      "A: For sure. Chat soon!",
      "(Two weeks later, nothing is booked and everyone thinks someone else called the council.)",
    ],
    with: [
      "A: Good chat, let's lock in the next step before we move on. So we're aiming for Sunday the 18th?",
      "B: Yep, Sunday the 18th.",
      "A: Cool. I'll email the council form tonight. Are you okay to ask Dave about the BBQ tomorrow?",
      "B: Easy. I'll text you tomorrow night once Dave replies.",
    ],
    note: "Ten seconds turns good intentions into two clear actions and a real check-back time.",
  },
  influencePayoff: {
    feeling:
      '"Great chat, and I actually know what happens next without chasing anyone."',
    principle:
      "Naming the exact decision, person, and time turns vague goodwill into an implementation intention, eliminating the 'I thought you were doing it' gap.",
    gains: [
      "Way higher follow-through on everyday and work plans",
      "Zero awkward chasing texts days later",
      "Fair sharing of tasks instead of one person quietly doing everything",
      "Clean, confident endings to chats and meetings",
    ],
    whyMostFail: [
      "They run out of time and yell 'we'll sort it on Slack!' as everyone leaves.",
      "They name what needs doing without agreeing who is doing it.",
      "They force a tidy close over unresolved disagreement.",
      "They say 'soon' or 'next week' instead of a real day.",
    ],
  },
  fieldTip: {
    headline: "Leave two minutes at the end to land the plane.",
    body: "A plan without who and when is just a wish. Two minutes before the chat ends, pause new topics and ask three quick checks: what did we pick, who takes step one, and when do we check back?",
    example:
      "\"So we're going with Saturday morning. I'll book the table tonight and text you the address.\"",
    dont: '"Great talk, let\'s definitely make this happen soon!"',
    do: '"Good chat, let\'s lock in the next step before we move on."',
  },
  method: [
    {
      step: "1",
      title: "Stop new topics two minutes early",
      body: "Protect the last minute or two of the chat so the close isn't rushed on the doorstep.",
    },
    {
      step: "2",
      title: "Name the decision plainly",
      body: "State what you actually landed on so everyone hears the same call.",
      examples: [
        {
          label: "Call",
          text: '"So we\'re going with Saturday morning."',
        },
      ],
    },
    {
      step: "3",
      title: "Confirm who does the very next step",
      body: "Keep it collaborative: volunteer your part and check whether they're happy with theirs.",
    },
    {
      step: "4",
      title: "Pin a real time and check-back",
      body: "Replace 'soon' with 'tonight', 'Thursday noon', or 'I'll text straight after.'",
    },
    {
      step: "5",
      title: "Watch for hesitation",
      body: "If anyone pauses or sounds flat, check the catch right now rather than letting it fail quietly later.",
    },
  ],
  liveThreadClues: [
    "People start saying 'Yeah, we should totally do that sometime'",
    "Two minutes left on a call and new ideas are still flying",
    "Everyone agrees a job matters, though nobody said 'I'll do it'",
    "You're standing up from coffee with a good plan still unscheduled",
    "You caught yourself thinking 'I hope they remember to book that'",
  ],
  depthDial: [
    {
      depth: "Casual social close",
      useWhen: "locking in coffee, dinner, or a lift",
      phrase:
        "So we're going with Saturday morning. I'll book the table tonight and text you the address.",
    },
    {
      depth: "Quick pivot",
      useWhen: "steering a lively chat cleanly to action",
      phrase: "Good chat, let's lock in the next step before we move on.",
    },
    {
      depth: "Full meeting landing",
      useWhen: "closing a group decision with multiple people",
      phrase:
        "Just to land the plane: we're holding the Thursday date, Sam's sending the invite tonight, and we'll review replies on Monday morning.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Ending with 'someone should'",
      soundsLike: '"Someone should definitely call the venue."',
      better: '"I can call the venue tomorrow at ten, or would you rather?"',
    },
    {
      mistake: "Faking agreement to end on time",
      soundsLike:
        '"Cool, so we\'re all agreed!" (while two people stare at their shoes)',
      better:
        "\"Sounds like we're still split on the date. Let's sleep on it and text at noon tomorrow.\"",
    },
    {
      mistake: "Using 'soon' as a deadline",
      soundsLike: '"I\'ll flick that over soon."',
      better: '"I\'ll flick that over after dinner tonight."',
    },
    {
      mistake: "Bossing volunteers around",
      soundsLike: '"Okay, Sam you do A, Jess you do B."',
      better: '"I\'ll take A. Jess, are you okay to grab B by Thursday?"',
    },
  ],
  recoveryPhrases: [
    "Hang on, you looked unsure there. Are we actually agreed, or do we need five more minutes?",
    "Sorry, I jumped to wrapping up before you signed off on that part.",
    "Sounds like we haven't quite settled who's doing Tuesday yet. Should we split it?",
    "Let's not lock a date if Thursday's still tight. Want to sleep on it and text tomorrow?",
    "Wait, before we hang up, who's actually sending that message?",
  ],
  bestRecoveryLine:
    "Wait, before we hang up, let's make sure we know who's taking step one.",
  chains: [
    {
      label: "Check understanding, then land",
      sequence: "TC011 Summary check, then TC151 Landing the plane",
      example: [
        '"So the main thing is we\'re moving to Saturday, got that right?"',
        '"Awesome. I\'ll book the table tonight and text you the address."',
      ],
    },
    {
      label: "Reclaim floor, then land",
      sequence: "TC139 Graceful floor reclaim, then TC151 Landing the plane",
      example: [
        '"Hold on one sec, let me land this point first."',
        '"Good chat, let\'s lock in the next step before we move on."',
      ],
    },
    {
      label: "Land, then warm digital follow-up",
      sequence: "TC151 Landing the plane, then TC152 Warm digital tone",
      example: [
        '"I\'ll confirm the plumber and text you at noon."',
        '"Quick note, thanks for meeting him at ten tomorrow! Plumber\'s locked in."',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC011",
      reason:
        "Summary check verifies you understood what was said. Landing the plane turns that shared understanding into who does what next.",
    },
    {
      id: "TC108",
      reason:
        "Graceful exit leaves a social chat warmly without awkward hovering. Landing the plane locks in concrete plans before you exit.",
    },
    {
      id: "TC013",
      reason:
        "Clean request asks clearly for one action. Landing the plane closes a whole conversation with agreed ownership and timing.",
    },
    {
      id: "TC139",
      reason:
        "Graceful floor reclaim keeps your turn if interrupted so you can still bring the group to a clean finish.",
    },
    {
      id: "TC150",
      reason:
        "Bringing quiet voices in checks that everyone had a fair say before you lock in the landing.",
    },
  ],
};
