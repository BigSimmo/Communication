import type { CardData } from "../card-types";

export const TC137: CardData = {
  id: "TC137",
  resources: [
    {
      label: "Quick card",
      description: "One-page glance card for fast recall.",
      href: "cards/TC137/TC137_Quick_Card.pdf",
      type: "pdf",
      group: "Visual Cards",
    },
    {
      label: "Detailed guide",
      description: "The full written guide with every section.",
      href: "cards/TC137/TC137_Detailed_Guide.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Reference sheet",
      description: "Dense one-page reference of the key moves.",
      href: "cards/TC137/TC137_Reference.pdf",
      type: "pdf",
      group: "Written Guides",
    },
    {
      label: "Phrase bank (CSV)",
      description: "Every phrase, ready to import or drill.",
      href: "cards/TC137/TC137_Phrase_Bank.csv",
      type: "csv",
      group: "Practice Tools",
    },
    {
      label: "Anki flashcards",
      description: "Import into Anki for spaced-repetition practice.",
      href: "cards/TC137/TC137_Anki_Flashcards.csv",
      type: "csv",
      group: "Practice Tools",
    },
  ],
  sources: [
    {
      label:
        "Kumkale & Albarracín (2004), The Sleeper Effect in Persuasion (Psychol Bull)",
      url: "https://doi.org/10.1037/0033-2909.130.1.143",
    },
    {
      label: "Miron & Brehm (2006), Reactance Theory: 40 Years Later",
      url: "https://doi.org/10.1024/0044-3514.37.1.9",
    },
  ],
  whyItWorks:
    "Pushing for an instant 'yes' when someone is guarded or mid-habit triggers psychological reactance (Miron & Brehm, 2006)—people dig in simply to defend their pride and freedom. Research on delayed persuasion and the sleeper effect (Kumkale & Albarracín, 2004) shows that once immediate tension or defensive resistance fades, a clear, memorable point left calmly in memory can reshape thinking later on its own terms. Caveat: planting a seed is NOT sneaky manipulation or passive-aggressive hinting. It only works ethically when the thought is plain, honest, and genuinely requires zero reply or decision today.",
  whatItIsNot: [
    "Not cryptic passive-aggressive hints ('Just interesting how some people treat friends...').",
    "Not manipulative mind games or 'inception' tricks.",
    "Not dropping a grenade and walking away to dodge an honest talk that needs to happen now.",
    "Not pushing for an answer two minutes later after claiming 'no need to decide today'.",
    "Not a way of winning the argument by waiting them out.",
  ],
  overview: {
    coreFormula: [
      "Offer one calm observation or question in a single plain sentence.",
      "Explicitly remove any need to answer or decide today.",
      "Move on warmly without revisiting it in the same chat.",
    ],
    minimumViableMove:
      "Drop one calm, memorable thought now and let them sit with it later.",
    impact: "Medium",
    difficulty: "Easy-Medium",
    misuse:
      "Making cryptic passive-aggressive digs and calling it 'planting a seed', or saying 'no need to answer now' and then badgering them ten minutes later.",
    bestFor: [
      "Offering a helpful angle to someone who hates being pushed on the spot",
      "Floating an option weeks before budgets, rosters or life decisions open",
      "Helping a friend notice an option without lecturing or nagging",
      "Stepping back gracefully when you catch yourself pushing too hard today",
      "Leaving a constructive thought with someone stubborn who needs time to own it",
      "Raising an idea with someone just before a busy week",
    ],
  },
  notFor: [
    "An urgent decision actually needs to be made today.",
    "You're hinting passively about something that deserves a straight honest talk (TC140 / TC074).",
    "You can't let go of needing them to agree with you right now.",
    "They are in distress and need immediate presence, not a clever thought.",
    "A deadline lands today and a seed would only waste the chance to decide.",
    "They've asked you directly what you think, so give them a straight answer.",
  ],
  phraseBank: [
    {
      id: "light-seeds",
      label: "Quick light seeds",
      tag: "Zero-pressure thoughts for later",
      tone: "Quick",
      phrases: [
        "Just a thought for later, no need to decide today.",
        "Something to chew on over the weekend, what if we tried it smaller first?",
        "Don't answer now, just worth thinking whether you actually want the extra hours.",
        "Park that idea in the back of your head for next month.",
        "Zero rush on this, just putting it on your radar.",
        "Not for today, just something to keep up your sleeve if next week gets busy.",
        "One thought for when things quieten down, zero need to reply now.",
        "Something to mull over, no answer needed.",
        "Just leaving that thought with you, no rush.",
      ],
    },
    {
      id: "mates-family",
      label: "Mates and family",
      tag: "Warm, non-nagging",
      tone: "Warm",
      phrases: [
        "No need to reply to this now, just reckon you'd enjoy a quieter Saturday if you skipped one of those.",
        "Only floating this once so it's in the mix, you know where I am if you want a hand.",
        "Just putting it on your radar, you don't owe anyone an instant yes.",
        "Leave it with you, and if you ever want a quiet walk instead of the noisy dinner, yell out.",
        "Not trying to tell you what to do, just thought you deserved a real weekend off.",
        "Keep it in mind for next month, zero pressure either way.",
        "No reply needed, just wanted to float a quiet Sunday option whenever you're keen.",
        "Only mentioning it once, then I'll leave it alone.",
        "If you ever fancy a change, there's no pressure, I'm just saying it's there.",
      ],
    },
    {
      id: "work-seeds",
      label: "At work",
      tag: "Early options before decisions lock",
      tone: "Professional",
      phrases: [
        "Zero need to call this in today's meeting, just worth wondering if a two-week trial answers both worries.",
        "Leave that with you to mull over, happy to revisit next Tuesday.",
        "Just one angle to keep in mind when budgets open next quarter.",
        "No action needed now, just flagging that option exists if the workload spikes again.",
        "No need to decide in this thread, just wanted that option on the table before Friday.",
        "Keep a four-day trial in the back pocket in case the full rollout feels too heavy.",
        "Worth keeping in the back of your mind before the next planning round.",
        "No decision needed, I just wanted it on the radar.",
      ],
    },
    {
      id: "clean-exit",
      label: "Direct clean exit",
      tag: "Saying it once and moving on",
      tone: "Direct",
      phrases: [
        "I've said my bit, sleep on it for a couple of days and see how it feels.",
        "You don't have to agree today. Just watch how next week runs and see what you think.",
        "Let's park this for forty-eight hours and come back with fresh eyes.",
        "I'll leave that thought right there, we don't need to hash it out tonight.",
        "Take a few days with it, and if it still feels wrong on Thursday, we drop it.",
        "Nothing to fix right now, just notice how often that snag pops up this week.",
        "That's all from me on it, let's leave it there.",
        "Let's put it down for now and see how the week goes.",
      ],
    },
    {
      id: "pushed-too-hard",
      label: "Repair if pushed",
      tag: "Stepping back immediately",
      tone: "Repair",
      phrases: [
        "Actually, I'm pushing for an answer today when you don't need to decide yet. Leave it with you.",
        "Forget answering me now, chew on it and tell me next week.",
        "Actually, no need to decide this right now. Think it over for a few days and we'll pick it up later.",
        "I'm rushing you when this doesn't even start till next month. Mull it over.",
        "Sorry, I kept coming back to it. I'll leave it in your court now.",
        "I've said enough about that, so I'll let you have a think.",
      ],
    },
    {
      id: "guarded-person",
      label: "Guarded or strong views",
      tag: "High-stakes low friction",
      tone: "High-stakes",
      phrases: [
        "I know you've got strong views on this, so I'm not looking to debate it today. Just worth keeping in mind if things stall.",
        "I respect that you're keen on the current plan, and I'm just leaving this backup option on the shelf in case you ever want it.",
        "No need to respond to this angle today, just worth noting before the contract locks next month.",
        "I won't argue it now. See how the next fortnight goes and we can compare notes then.",
        "Not asking you to change course today, just flagging what I'd try if the bottleneck comes back.",
        "You know your situation better than I do, so I'll just leave that thought with you.",
      ],
    },
    {
      id: "seed-messages",
      label: "Messages and emails",
      tag: "Light seeds in writing",
      tone: "Quick",
      phrases: [
        "No need to reply to this one, just something to have in your back pocket.",
        "Don't worry about answering today, I just thought of it and wanted to pass it on.",
        "Parking this here for when you've got a spare minute, no reply needed.",
        "One idea for later, only if it's useful. Otherwise ignore it.",
        "Sending this now so you've got it, with nothing to do until next month.",
        "Not urgent at all, but when you next plan the trip you might like this one.",
      ],
    },
  ],
  decisionTree: [
    {
      condition: "They have strong views and will dig in if debated today",
      action:
        "Offer one clear thought, remove any demand to reply, and move on.",
      phrase:
        "I know you've got strong views on this, so I'm not looking to debate it today. Just worth keeping in mind if things stall.",
    },
    {
      condition:
        "You realise you're pushing for an answer that isn't needed today",
      action: "Step back and hand them a couple of days to chew on it.",
      phrase:
        "Actually, no need to decide this right now. Think it over for a few days and we'll pick it up later.",
    },
    {
      condition: "They say 'Wait, tell me what you mean by that' right away",
      action: "Explain calmly in two lines—don't play coy.",
      phrase:
        "Simply that a two-week pilot lets us test it without locking into a full year.",
    },
    {
      condition: "You've dropped the seed",
      action:
        "Switch topics warmly or wrap up the chat without asking 'So what do you think?'",
      phrase: "Anyway, how did the weekend trip go?",
    },
    {
      condition:
        "You want to float an idea in a group chat without starting a debate",
      action:
        "Say it once, say it's optional and don't reply to the reactions.",
      phrase: "Just an idea for later, no need to reply.",
    },
    {
      condition: "They answer with a quick 'No'",
      action: "Accept it easily and leave it be.",
      phrase: "All good, I'll leave it with you.",
    },
  ],
  ladder: [
    {
      weak: "You really need to agree with me right now before we hang up.",
      better: "Think about what I said and let me know.",
      best: "Zero need to call this in today's meeting, just worth wondering if a two-week trial answers both worries.",
    },
    {
      weak: "Interesting how you always say yes to everyone and burn out, just saying...",
      better: "You should take a Saturday off sometime.",
      best: "No need to reply to this now, just reckon you'd enjoy a quieter Saturday if you skipped one of those.",
    },
    {
      weak: "Are you sure? What about now? Have you changed your mind yet?",
      better: "Take a little time to decide.",
      best: "I've said my bit, sleep on it for a couple of days and see how it feels.",
    },
    {
      weak: "You should really think about taking a break, you're clearly run off your feet.",
      better: "Maybe think about having a break soon.",
      best: "Just a thought for when things ease off, a long weekend away might be nice, no need to decide now.",
    },
  ],
  scenarios: [
    {
      situation: "Floating a smaller trial to a stubborn or guarded colleague",
      move: "Remove today's debate completely and leave the thought calmly.",
      phrase:
        "Zero need to call this in today's meeting, just worth wondering if a two-week trial answers both worries.",
    },
    {
      situation:
        "Supporting an overworked friend who hates unsolicited lectures",
      move: "Say it once warmly, with zero reply owed.",
      phrase:
        "Only floating this once so it's in the mix, you know where I am if you want a hand.",
    },
    {
      situation: "Flagging a future option before budgets or planning open",
      move: "Put it on the shelf cleanly for next quarter.",
      phrase: "Just one angle to keep in mind when budgets open next quarter.",
    },
    {
      situation: "Catching yourself pushing too hard mid-conversation",
      move: "Back off on the spot and give them space.",
      phrase:
        "Actually, no need to decide this right now. Think it over for a few days and we'll pick it up later.",
    },
    {
      situation: "Ending a disagreement without forcing instant agreement",
      move: "Let real-world evidence test the idea over the coming week.",
      phrase:
        "You don't have to agree today. Just watch how next week runs and see what you think.",
    },
    {
      situation: "A flatmate who hates being told what to do about chores",
      move: "Float a small idea once and drop it.",
      phrase:
        "Just a thought, a shared list on the fridge worked well for my mate, no need to decide now.",
    },
  ],
  calibration: {
    working: [
      "They relax because the pressure to defend or decide vanishes.",
      "They say 'Yeah, fair enough, I'll think about that' instead of arguing.",
      "A few days later, they bring the idea back up themselves.",
      "They come back later and ask a question about it.",
      "The conversation carries on warmly after you've said it.",
      "They mention the idea to someone else as if it was theirs, and that's fine.",
    ],
    adjust: [
      "They look suspicious ('What are you trying to say?'): drop the hint and state your honest view plainly.",
      "You catch yourself bringing it up again five minutes later: zip it and change the subject.",
      "It was actually an urgent boundary or hurt: speak directly now rather than waiting.",
      "They take it as a hint about something else: say plainly what you meant.",
      "You feel the urge to check whether they've thought about it: wait for them to bring it up.",
      "They shrug it off completely: accept that and let it go rather than planting it again.",
    ],
  },
  drill: [
    {
      day: "Day 1",
      title: "Spot over-persuading",
      task: "Notice two times today you pushed for agreement on something that didn't even need a decision until next week.",
    },
    {
      day: "Day 2",
      title: "Draft one-sentence seeds",
      task: "Write one plain, zero-hinting sentence for an idea you want someone to mull over calmly.",
    },
    {
      day: "Day 3",
      title: "Add the exit and move-on",
      task: "Pair yesterday's sentence with 'No need to decide today' plus a natural topic change.",
    },
    {
      day: "Day 4",
      title: "Check for passive-aggression",
      task: "Read your draft aloud: would it sound warm and straight, or sly and snarky? Rewrite anything sly.",
    },
    {
      day: "Day 5",
      title: "Plant one seed live",
      task: "Float one low-stakes idea once today, remove any need for an answer, and do NOT bring it back up in that chat.",
    },
    {
      day: "Day 6",
      title: "Practise stepping back",
      task: "Use 'Actually, no need to decide this right now, think it over for a few days' if a talk gets tense.",
    },
    {
      day: "Day 7",
      title: "Notice the follow-through",
      task: "See whether giving space led to a calmer conversation days later than pushing on the spot ever did.",
    },
  ],
  checklist: [
    "Was my thought honest and plain, with zero cryptic passive-aggression?",
    "Did I explicitly remove any pressure to reply or decide today?",
    "Did I actually move on instead of nagging ten minutes later?",
    "Was this genuinely something that could wait rather than an urgent talk?",
    "Did I say it once, in a relaxed voice, and then change the subject?",
    "If they brought it up later, did I welcome it without saying 'told you so'?",
  ],
  example: {
    without: [
      "You: You really shouldn't renew that expensive contract next month, you're wasting money.",
      "Colleague: Look, I picked that supplier, we're keeping them, stop bringing it up.",
    ],
    with: [
      "You: Zero need to decide anything before next month's renewal, just worth keeping in mind that a local supplier quoted half that if the workload stays light. Anyway, how's tomorrow's prep looking?",
      "Colleague: Oh, okay, thanks for flagging. (A week later: Hey, who was that local supplier you mentioned?)",
    ],
    note: "Removing the debate and moving straight on gave them room to consider the option without losing pride.",
  },
  influencePayoff: {
    feeling:
      "\"They didn't try to force me, and now that I've thought about it, that actually makes sense.\"",
    principle:
      "Removing the demand for an instant yes lowers defensive pride so a clear idea can settle in on its own merits.",
    gains: [
      "Avoids pointless pride-driven arguments on the spot.",
      "Respects how long real minds actually take to shift.",
      "Leaves good ideas on the shelf ready for when timing opens.",
      "Shows calm confidence instead of needy pushing.",
    ],
    whyMostFail: [
      "They drop cryptic, passive-aggressive hints instead of plain honest thoughts.",
      "They say 'no need to decide today' and then keep arguing for ten minutes.",
      "They try to plant a seed on something urgent that needed a direct talk today.",
      "They keep checking 'Have you thought about it yet?' every single day.",
    ],
  },
  fieldTip: {
    headline: "Say it once plainly, then let go of today.",
    body: "When people feel pushed for an instant answer, pride makes them dig in. Drop one clear, honest thought, explicitly take today's decision off the table, and change the subject warmly. If the idea has legs, it works better in quiet than in a tug-of-war.",
    example:
      '"Zero need to call this in today\'s meeting, just worth wondering if a two-week trial answers both worries."',
    dont: "Drop cryptic snarky remarks or ask 'So what do you reckon?' three times.",
    do: '"I\'ve said my bit, sleep on it for a couple of days and see how it feels."',
  },
  method: [
    {
      step: "1",
      title: "Boil it to one calm sentence",
      body: "Say the honest thought plainly, with zero sarcasm or mystery.",
    },
    {
      step: "2",
      title: "Take today's decision off the table",
      body: "Make clear no reply or agreement is needed right now.",
      examples: [
        {
          label: "Remove pressure",
          text: '"No need to answer now, just putting it on your radar."',
        },
      ],
    },
    {
      step: "3",
      title: "Move on cleanly",
      body: "Shift to the next topic or wrap up warmly—don't bring it back up in the same conversation.",
    },
    {
      step: "4",
      title: "Let it sit",
      body: "Leave it alone for a few days unless they raise it. Seeds need time, not follow-up.",
    },
    {
      step: "5",
      title: "Welcome it if it comes back",
      body: "If they raise it later, respond warmly and let them set the pace, without claiming credit for the idea.",
    },
  ],
  liveThreadClues: [
    "Someone has strong pride or views and digs in whenever debated.",
    "A decision isn't actually due for days or weeks.",
    "You catch yourself pushing harder while the other person shuts down.",
    "A friend isn't ready for advice right now, yet one gentle angle might help later.",
    "You've already made the point twice and they've gone quiet.",
    "The decision is weeks away but the conversation feels tense today.",
  ],
  depthDial: [
    {
      depth: "Light float",
      useWhen: "quick casual thought with zero stakes today",
      phrase: "Just a thought for later, no need to decide today.",
    },
    {
      depth: "Question to mull on",
      useWhen: "inviting quiet reflection without debate",
      phrase:
        "Something to chew on over the weekend, what if we tried it smaller first?",
    },
    {
      depth: "Pause and revisit",
      useWhen: "a work decision doesn't need an instant call",
      phrase:
        "Leave that with you to mull over, happy to revisit next Tuesday.",
    },
    {
      depth: "Step back after pushing",
      useWhen: "you caught yourself pushing too hard",
      phrase:
        "Actually, no need to decide this right now. Think it over for a few days and we'll pick it up later.",
    },
  ],
  commonMistakes: [
    {
      mistake: "Passive-aggressive hinting",
      soundsLike: '"Just interesting how some people always turn up late..."',
      better:
        "Speak directly with TC140 or TC074 when an actual boundary is crossed.",
    },
    {
      mistake: "Saying 'no rush' then pushing",
      soundsLike:
        '"Think about it later... though really, wouldn\'t it be great right now?"',
      better: "Stop talking about it the moment you release it.",
    },
    {
      mistake: "Waiting on something urgent",
      soundsLike:
        "Planting a gentle seed when a safety or deadline issue happens today.",
      better: "Make a clear direct ask with TC013 or TC044.",
    },
    {
      mistake: "Nagging tomorrow",
      soundsLike: '"So did you think about my seed yet?"',
      better: "Give real space unless a genuine revisit date was agreed.",
    },
    {
      mistake: "Planting it and then watching",
      soundsLike:
        'Searching their face and asking "So what do you reckon?" straight after.',
      better: "Change the subject and let it be.",
    },
    {
      mistake: "Dressing a complaint up as a seed",
      soundsLike: '"Just a thought, maybe some people should do their share."',
      better: "Say the real issue plainly with TC074 if it matters.",
    },
    {
      mistake: "Making it too vague",
      soundsLike: '"Maybe have a think about, you know, things."',
      better: '"Maybe think about trialling the smaller option next month."',
    },
  ],
  recoveryPhrases: [
    "Actually, no need to decide this right now. Think it over for a few days and we'll pick it up later.",
    "Actually, I'm pushing for an answer today when you don't need to decide yet. Leave it with you.",
    "Forget answering me now, let it stew for a few days and tell me next week.",
    "I'm rushing you when this doesn't even start till next month. Mull it over.",
    "Sorry, I kept bringing that up, I'll leave it in your court now.",
    "I'll stop there, that's enough from me on it for today.",
    "Sorry, I keep circling back. Let's leave it for now.",
  ],
  bestRecoveryLine:
    "Actually, no need to decide this right now. Think it over for a few days and we'll pick it up later.",
  chains: [
    {
      label: "Seed then graceful exit",
      sequence: "TC137 Planting a seed, then TC108 Graceful exit",
      example: [
        '"Just one angle to keep in mind when budgets open next quarter."',
        '"Anyway, good seeing you, I\'ll let you get to your next catch-up."',
      ],
    },
    {
      label: "Pause advice and plant a seed",
      sequence: "TC015 Premature advice restraint, then TC137 Planting a seed",
      example: [
        '"Sounds like a lot, so I won\'t throw fixes at you today."',
        '"Only floating it once: happy to help look at options next week if you ever want a hand."',
      ],
    },
    {
      label: "Autonomy release then seed",
      sequence: "TC021 Autonomy release, then TC137 Planting a seed",
      example: [
        '"Totally your call whether we keep the current plan."',
        '"Just keep a two-week pilot in the back pocket if the workload spikes again."',
      ],
    },
    {
      label: "Seed then specific ask later",
      sequence:
        "TC137 Planting a seed, then (a few days later) TC068 Specific ask",
      example: [
        '"No need to decide, just something to keep in mind for next month."',
        '"If you\'re still keen, could we look at it together on Thursday?"',
      ],
    },
  ],
  relatedTechniques: [
    {
      id: "TC021",
      reason:
        "Autonomy release removes pressure around an active ask you need an answer to; TC137 takes the decision off today's table completely.",
    },
    {
      id: "TC015",
      reason:
        "Premature advice restraint holds back unsolicited fixing; TC137 drops one brief optional thought when timing isn't right for a full pitch.",
    },
    {
      id: "TC130",
      reason:
        "Spoken rhythm and contrast makes the single sentence you plant easy to remember later.",
    },
    {
      id: "TC108",
      reason:
        "Graceful exit closes the conversation cleanly right after planting a seed so you don't linger and nag.",
    },
    {
      id: "TC079",
      reason:
        "Permission to disagree makes it easy for them to say what they actually think of your idea.",
    },
    {
      id: "TC072",
      reason:
        "Low-pressure invitation pairs well when the seed is a suggestion to do something together.",
    },
  ],
};
